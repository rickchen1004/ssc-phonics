// 整站檢查：封面、目錄、換課、星星、各尺寸版面是否需要捲動。
import { APP, chrome, sleep } from './chrome.mjs';
const b = await chrome(9342);
const strip = `const txt = (e) => { const c = e.cloneNode(true); c.querySelectorAll('zy-z,svg,.sr').forEach((x) => x.remove()); return c.textContent.replace(/\\s+/g, ''); };`;
const q = (s) => b.ev(`(() => { ${strip} return ${s}; })()`);
const click = async (s) => { await q(`(${s}).click()`); await sleep(500); };

await b.size(375, 740);
const TOC = `[...document.querySelectorAll('.les')].map((x) => [txt(x), x.disabled])`;
await b.go(APP); await b.ev('localStorage.clear()'); await b.go(APP, 1500);
await b.shot('cover');
await click(`[...document.querySelectorAll('.vow button')][3]`);
console.log('cover mouth', await q(`document.querySelector('.hero .say').textContent`));
await click(`document.querySelector('#cover .hot')`);
const entries = await q(TOC);
console.log('toc entries', entries.length, 'open', entries.filter((x) => !x[1]).length);
await b.shot('toc');
await click(`document.querySelector('.les')`);
console.log('prev disabled on first', await q(`document.querySelector('.foot .side').disabled`));
await click(`document.getElementById('finish')`); await sleep(3000); await b.shot('finished');
const seen = [await q(`location.hash`)];
for (let i = 0; i < 11; i++) { await click(`[...document.querySelectorAll('.foot .side')][1]`); seen.push(await q(`location.hash`)); }
console.log('next walks', new Set(seen).size, 'lessons; last button', await q(`txt([...document.querySelectorAll('.foot .side')][1])`));
await click(`[...document.querySelectorAll('.foot .side')][0]`); console.log('prev', await q('location.hash'));
await b.ev('history.back()'); await sleep(500); console.log('back', await q('location.hash'));
await click(`document.querySelector('.bar .zybtn')`);
await b.send('Page.reload'); await sleep(1500);
console.log('after reload: zhuyin', await q(`document.documentElement.classList.contains('zhuyin')`), 'stars stored', await q(`localStorage.getItem('phonics-book-done-v1')`));
await click(`document.querySelector('.bar .zybtn')`);
await b.go(`${APP}#lesson/nope`); console.log('unknown lesson ->', await q(`!!document.querySelector('#toc')`));

const ids = ['short-a', 'short-e', 'short-i', 'short-o', 'short-u', 'short-mix', 'long-a', 'long-e', 'long-i', 'long-o', 'long-u', 'long-mix'];
const SCROLL = `(() => { const e = document.querySelector('.host'); return [e.scrollHeight - e.clientHeight, e.scrollWidth - e.clientWidth]; })()`;
for (const [w, h] of [[375, 667], [320, 568], [390, 844]]) {
  await b.size(w, h);
  const bad = []; let checked = 0;
  for (const id of ids) {
    await b.go(`${APP}#lesson/${id}`, 500);
    for (let t = 0; t < 3; t++) {
      await b.ev(`document.querySelectorAll('#tabs button')[${t}].click()`); await sleep(150);
      const [y, x] = await b.ev(SCROLL);
      checked++;
      if (x > 0 || y > 0) bad.push(`${id} tab${t + 1} ${y}/${x}`);
      if (w === 375) await b.shot(`${id}-${t}`);
    }
  }
  console.log(w, h, 'screens', checked, 'need scrolling', bad.length, bad);
}
console.log('errors', b.errors.slice(0, 5));
b.close();
process.exit(0);
