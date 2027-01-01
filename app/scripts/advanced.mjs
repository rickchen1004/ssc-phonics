// 進階挑戰：實際在瀏覽器裡玩。預覽伺服器要開著（npm run build && npm run preview）。
import fs from 'node:fs';
import { APP, chrome, sleep } from './chrome.mjs';
const ids = ['short-a', 'short-e', 'short-i', 'short-o', 'short-u', 'short-mix', 'long-a', 'long-e', 'long-i', 'long-o', 'long-u', 'long-mix'];
const banned = new Set(fs.readFileSync(new URL('../src/quiz/homophones.ts', import.meta.url), 'utf8').split('new Set([')[1].match(/'(\w+)'/g).map((s) => s.slice(1, -1)));
const print = (u) => u.length + ':' + u.reduce((h, x) => (h * 31 + x) >>> 0, 0);
const byPrint = {};
const chapter = {};
for (const dir of fs.readdirSync(new URL('../public/audio/', import.meta.url))) {
  for (const f of fs.readdirSync(new URL(`../public/audio/${dir}/`, import.meta.url))) byPrint[print(fs.readFileSync(new URL(`../public/audio/${dir}/${f}`, import.meta.url)))] = f.replace('.mp3', '');
}
const b = await chrome(9352);
await b.send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__played = []; const d = AudioContext.prototype.decodeAudioData;
  AudioContext.prototype.decodeAudioData = function (buf, ...a) { const u = new Uint8Array(buf); window.__played.push(u.length + ':' + u.reduce((h, x) => (h * 31 + x) >>> 0, 0)); return d.call(this, buf, ...a); };` });
const txt = `const txt = (e) => { if (!e) return ''; const c = e.cloneNode(true); c.querySelectorAll('zy-z,svg,.sr').forEach((x) => x.remove()); return c.textContent.trim(); };`;
const q = (x) => b.ev(`(() => { ${txt} return ${x}; })()`);
const problems = [];
const click = async (label) => { await q(`[...document.querySelectorAll('#view button')].find((x) => txt(x) === ${JSON.stringify(label)}).click()`); await sleep(40); };
const typeWord = async (w) => { for (const l of w) await click(l); };
const word = async () => { for (let i = 0; i < 40; i++) { const w = byPrint[await b.ev('window.__played.at(-1)')]; if (w) return w; await sleep(25); } throw new Error('沒聽到聲音'); };
const over = () => b.ev(`(() => { const s = document.querySelector('.host'); return [s.scrollHeight - s.clientHeight, s.scrollWidth - s.clientWidth]; })()`);
const check = async (where) => { const [y, x] = await over(); if (y > 0 || x > 0) problems.push(`${where} 超出 ${y}/${x}`); };

async function enter(id) {
  await b.go(`${APP}#lesson/${id}`, 500);
  await b.ev(`window.__played.splice(0); document.querySelectorAll('#tabs button')[2].click()`);
  await sleep(100);
  /* 先把一般挑戰的 5 題答完：選擇題逐一試，打字題照聽到的字填空格 */
  for (let n = 0; n < 5; n++) {
    const w = await word();
    const holes = await b.ev(`[...document.querySelector('#q #ans').childNodes].flatMap((c, i) => c.classList?.contains('slot') ? [i] : [])`);
    const choose = await b.ev(`!!document.querySelector('#k.two, #k.five, #k.n2, #k.n3, #k.n4')`);
    if (choose) {
      const count = await b.ev(`document.querySelectorAll('#k button').length`);
      for (let i = 0; i < count && !(await b.ev(`!!document.querySelector('.card.yes')`)); i++) { await b.ev(`document.querySelectorAll('#k button')[${i}]?.click()`); await sleep(20); }
    } else {
      for (const h of holes) await click(w[h]);
    }
    if (!(await b.ev(`!!document.querySelector('.card.yes')`))) throw new Error(`${id} 一般題答不出 ${w}`);
    await b.ev(`window.__played.splice(0); document.querySelector('#n button').click()`); await sleep(30);
  }
  await b.ev(`window.__played.splice(0)`);
  await check(`${id} 成績畫面`);
  await click('進階挑戰');
}

await b.size(375, 667);
await b.go(APP, 500); await b.ev('localStorage.clear()');
for (const id of ids) {
  await enter(id);
  const asked = [];
  for (let n = 0; n < 5; n++) {
    const w = await word();
    asked.push(w);
    const hints = await q(`[...document.querySelectorAll('#q .pic, #q .kk, #q .slot')].length`);
    if (hints) problems.push(`${id} ${w} 一開始就有提示`);
    if (n === 0) await check(`${id} 進階題`);
    await typeWord(w);
    await click('確定');
    if (!(await b.ev(`!!document.querySelector('.card.yes')`))) { problems.push(`${id} ${w} 打對了卻沒過`); break; }
    await b.ev(`window.__played.splice(0); document.querySelector('#n button').click()`); await sleep(30);
  }
  if (new Set(asked).size !== 5) problems.push(`${id} 題目重複 ${asked}`);
  if (asked.some((w) => banned.has(w))) problems.push(`${id} 出了同音字 ${asked}`);
  const note = await q(`txt(document.querySelector('.crown-note'))`);
  if (!note.includes('拿到金色皇冠')) problems.push(`${id} 全對沒有皇冠 ${note}`);
  await check(`${id} 進階成績`);
  console.log(id, asked.join(' '));
}
await b.go(`${APP}#toc`, 600);
console.log('crowns on contents', await b.ev(`document.querySelectorAll('.les .crown').length`), 'stored', await b.ev(`JSON.parse(localStorage.getItem('phonics-crown-v1')).length`), 'stars', await b.ev(`localStorage.getItem('phonics-book-done-v1')`));
await b.shot('adv-toc');

/* 答錯的提示順序、全錯不給皇冠、實體鍵盤、各尺寸 */
for (const [w0, h0] of [[375, 667], [320, 568], [390, 844]]) {
  await b.size(w0, h0); await b.ev('localStorage.clear()');
  await enter('long-u');
  for (let n = 0; n < 5; n++) {
    const w = await word();
    const steps = [];
    for (let miss = 1; miss <= 3; miss++) {
      await typeWord('zz'); await click('確定');
      steps.push(await q(`txt(document.querySelector('#msg')) + '|' + !!document.querySelector('#q .kk')`));
      await check(`${w0} 答錯${miss} ${w}`);
      if (n === 0 && miss === 2) await b.shot(`adv-hint-${w0}`);
    }
    const expect = [`再聽一次。|false`, `看看中文，再試一次。|true`, `答案是 ${w}，照著打一次。|true`];
    if (steps.join() !== expect.join()) problems.push(`提示順序 ${steps}`);
    if (n === 0) {
      /* 實體鍵盤：打字、刪除、Enter */
      for (const key of [...w, 'q', 'Backspace', 'Enter']) await b.ev(`dispatchEvent(new KeyboardEvent('keydown', { key: ${JSON.stringify(key)}, bubbles: true }))`);
      await sleep(80);
    } else { await typeWord(w); await click('確定'); }
    if (!(await b.ev(`!!document.querySelector('.card.yes')`))) { problems.push(`${w} 照打沒過`); break; }
    await check(`${w0} 答對 ${w}`);
    await b.ev(`window.__played.splice(0); document.querySelector('#n button').click()`); await sleep(30);
  }
  console.log(w0, 'wrong-path note', await q(`txt(document.querySelector('.crown-note'))`), 'crown', await b.ev(`localStorage.getItem('phonics-crown-v1')`));
  await check(`${w0} 沒過的成績`);
  await b.shot(`adv-end-${w0}`);
  await b.size(w0, h0); await click('回到一般挑戰');
  if (await b.ev(`!!document.querySelector('.qwerty')`)) problems.push('回不到一般挑戰');
}
/* 不用先做完一般挑戰，切換鈕可以直接進進階 */
for (const [w0, h0] of [[375, 667], [320, 568], [390, 844]]) {
  await b.size(w0, h0); await b.ev('localStorage.clear()');
  for (const id of ids) {
    await b.go(`${APP}#lesson/${id}`, 300);
    await b.ev(`document.querySelectorAll('#tabs button')[2].click()`); await sleep(60);
    await check(`${w0} ${id} 一般題`);
    const gap = await b.ev(`(() => { const bs = [...document.querySelectorAll('#view .keys button')].map((x) => x.getBoundingClientRect()); let m = 99; for (const a of bs) for (const c of bs) if (a !== c && a.left < c.right - 1 && c.left < a.right - 1 && c.top >= a.bottom - 1) m = Math.min(m, c.top - a.bottom); return m; })()`);
    if (gap < 8) problems.push(`${w0} ${id} 按鍵間距 ${gap}`);
    if (id === 'short-o') await b.shot(`adv-normal-${w0}`);
    await b.ev(`document.querySelectorAll('.modes button')[1].click()`); await sleep(60);
    if (!(await b.ev(`!!document.querySelector('.qwerty')`))) problems.push(`${id} 切換沒進進階`);
    await check(`${w0} ${id} 切換後進階`);
    if (id === 'short-o') await b.shot(`adv-switch-${w0}`);
    await b.ev(`document.querySelectorAll('.modes button')[0].click()`); await sleep(40);
    if (await b.ev(`!!document.querySelector('.qwerty')`)) problems.push(`${id} 切不回一般`);
  }
}
await b.size(375, 667); await b.ev('localStorage.clear()'); await enter('short-a'); await b.shot('adv-q-375');
await b.size(320, 568); await enter('long-mix'); await typeWord('barbecuexx'); await check('320 長字');
if (await b.ev(`document.querySelector('.typed').getBoundingClientRect().height > 50`)) problems.push('320 長字折行'); await b.shot('adv-q-320');
await b.ev(`document.documentElement.classList.add('zhuyin')`); await sleep(300); console.log('zhuyin 320 overflow x/y', await over()); await b.shot('adv-zy');
/* 一般挑戰的刪除鍵：拼整個字的題目打錯可以改，單一字母的題目沒有刪除鍵 */
await b.size(375, 667);
for (const id of ids) {
  await b.go(`${APP}#lesson/${id}`, 300);
  await b.ev(`window.__played.splice(0); document.querySelectorAll('#tabs button')[2].click()`); await sleep(80);
  let tested = false;
  for (let n = 0; n < 5; n++) {
    const w = await word();
    const holes = await b.ev(`[...document.querySelector('#q #ans').childNodes].flatMap((c, i) => c.classList?.contains('slot') ? [i] : [])`);
    const choose = await b.ev(`!!document.querySelector('#k.two, #k.five, #k.n2, #k.n3, #k.n4')`);
    const hasErase = await b.ev(`!!document.querySelector('#k .erase')`);
    if (!choose && hasErase !== holes.length > 1) problems.push(`${id} 刪除鍵 ${hasErase} 但空格 ${holes.length}`);
    if (choose) {
      const count = await b.ev(`document.querySelectorAll('#k button').length`);
      for (let i = 0; i < count && !(await b.ev(`!!document.querySelector('.card.yes')`)); i++) { await b.ev(`document.querySelectorAll('#k button')[${i}]?.click()`); await sleep(20); }
    } else {
      if (hasErase) {
        tested = true;
        await check(`${id} 有刪除鍵`);
        if (id === 'long-a') await b.shot('erase');
        const wrong = await b.ev(`[...document.querySelectorAll('#k button:not(.erase)')].map((x) => x.textContent).find((l) => l !== ${JSON.stringify(w[holes[0]])})`);
        await click(wrong);
        await b.ev(`document.querySelector('#k .erase').click()`); await sleep(30);
        if (await b.ev(`[...document.querySelectorAll('#ans .slot')].some((x) => x.textContent.trim())`)) problems.push(`${id} 刪不掉`);
      }
      for (const h of holes) await click(w[h]);
    }
    if (!(await b.ev(`!!document.querySelector('.card.yes')`))) { problems.push(`${id} 改完仍答不出 ${w}`); break; }
    await b.ev(`window.__played.splice(0); document.querySelector('#n button').click()`); await sleep(30);
  }
  console.log(id, 'erase tested', tested);
}
console.log('problems', problems, problems.length, '| errors', b.errors.filter((e) => !String(e).includes('chrome-extension')).slice(0, 3));
b.close();
process.exit(problems.length ? 1 : 0);
