// 長母音大挑戰：實際玩很多輪，檢查題型組成、每題都能答對、版面放得下。預覽伺服器要開著。
import fs from 'node:fs';
import { APP, chrome, sleep } from './chrome.mjs';
const read = (id) => JSON.parse(fs.readFileSync(new URL(`../src/data/${id}.json`, import.meta.url)));
const mixData = read('long-mix');
const all = ['a', 'e', 'i', 'o', 'u'].flatMap((v) => read(`long-${v}`).words);
const data = { vowelOf: mixData.vowelOf, words: mixData.words.map((w) => all.find((x) => x.word === w)) };
const print = (u) => u.length + ':' + u.reduce((h, x) => (h * 31 + x) >>> 0, 0);
const words = Object.fromEntries(data.words.map((w) => [print(fs.readFileSync(new URL('../public/audio/' + w.audio, import.meta.url))), w]));
const b = await chrome(9345);
await b.send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__played = []; const d = AudioContext.prototype.decodeAudioData;
  AudioContext.prototype.decodeAudioData = function (buf, ...a) { const u = new Uint8Array(buf); window.__played.push(u.length + ':' + u.reduce((h, x) => (h * 31 + x) >>> 0, 0)); return d.call(this, buf, ...a); };` });
const press = (t) => b.ev(`[...document.querySelectorAll('#k button')].find((x) => { const c = x.cloneNode(true); c.querySelectorAll('zy-z').forEach((y) => y.remove()); return c.textContent === ${JSON.stringify(t)} && !x.disabled; }).click()`);
const problems = [];
const kinds = {};
for (const [width, height, rounds] of [[375, 667, 30], [320, 568, 6], [390, 844, 6]]) {
  await b.size(width, height);
  await b.go(`${APP}#lesson/long-mix`, 900);
  for (let r = 0; r < rounds; r++) {
    await b.ev(`window.__played.splice(0); document.querySelectorAll('#tabs button')[2].click()`);
    const layout = [];
    const vowels = [];
    for (let q = 0; q < 5; q++) {
      let w;
      for (let i = 0; i < 40 && !w; i++) { await sleep(25); w = words[await b.ev('window.__played.at(-1)')]; }
      const v = data.vowelOf[w.word];
      const pattern = w.parts[3] ? `${w.parts[1]}_${w.parts[3]}` : w.parts[1];
      const choices = await b.ev(`[...document.querySelectorAll('#k button')].map((x) => x.textContent)`);
      const kind = choices.join('') === 'aeiou' ? 'vowel' : choices.includes(pattern) ? 'pattern' : 'spell';
      layout.push(kind);
      vowels.push(v);
      kinds[pattern] = (kinds[pattern] ?? 0) + (kind === 'pattern');
      if (r === 0) {
        const over = await b.ev(`(() => { const s = document.querySelector('.host'); return [s.scrollHeight - s.clientHeight, s.scrollWidth - s.clientWidth]; })()`);
        if (over[0] > 0 || over[1] > 0) problems.push(`${width} ${kind} overflow ${over}`);
        if (kind === 'pattern') await b.shot(`mix-pat-${width}`);
      }
      if (kind === 'spell') for (const l of w.word) await press(l);
      else {
        const answer = kind === 'vowel' ? v : pattern;
        const wrong = choices.find((c) => c !== answer);
        await press(wrong);
        if (!(await b.ev(`!!document.querySelector('#k button:disabled') && !document.querySelector('.card.yes')`))) problems.push('wrong choice accepted ' + w.word);
        await press(answer);
      }
      await sleep(30);
      if (!(await b.ev(`!!document.querySelector('.card.yes')`))) { problems.push(`unsolved ${kind} ${w.word}`); break; }
      await b.ev(`window.__played.splice(0); document.querySelector('#n button').click()`);
    }
    if (layout.join() !== 'vowel,vowel,pattern,pattern,spell') problems.push('layout ' + layout);
    if (new Set(vowels).size !== 5) problems.push('vowels ' + vowels);
    if (!(await b.ev(`!!document.querySelector('.done')`))) problems.push('no result screen');
  }
  console.log(width, height, 'rounds', rounds, 'done');
}
console.log('pattern answers seen', kinds);
console.log('problems', problems.slice(0, 8), '| errors', b.errors.slice(0, 3));
b.close();
process.exit(problems.length ? 1 : 0);
