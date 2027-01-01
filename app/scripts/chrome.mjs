// 無頭 Chrome 的小工具（Chrome DevTools Protocol）
import { spawn } from 'node:child_process';
import fs from 'node:fs';

export const sleep = (t) => new Promise((r) => setTimeout(r, t));
export const APP = 'http://localhost:4173/';

export async function chrome(port) {
  const proc = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=/tmp/cdp-${port}-${Date.now()}`, '--autoplay-policy=no-user-gesture-required', '--allow-file-access-from-files', 'about:blank']);
  let page;
  for (let i = 0; i < 40 && !page; i++) {
    await sleep(250);
    try { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page'); } catch { /* 還沒開好 */ }
  }
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = {};
  const errors = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id) pending[m.id](m.result);
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
  };
  const send = (method, params = {}) => new Promise((r) => { pending[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  const ev = async (x) => {
    const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception.description + ' in ' + x);
    return r.result.value;
  };
  await send('Runtime.enable');
  await send('Page.enable');
  return {
    send, ev, errors,
    size: (w, h) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: true }),
    go: async (url, wait = 900) => { await send('Page.navigate', { url: 'about:blank' }); await send('Page.navigate', { url }); await sleep(wait); },
    shot: async (name) => fs.writeFileSync(`/tmp/app_${name}.png`, Buffer.from((await send('Page.captureScreenshot')).data, 'base64')),
    close: () => { ws.close(); proc.kill(); },
  };
}
