// 檢查課程資料：音檔都在、大挑戰的字在各課裡有、中文都有注音、沒有多餘的音檔。
import fs from 'node:fs';
const root = new URL('../', import.meta.url);
const json = (p) => JSON.parse(fs.readFileSync(new URL(p, root), 'utf8'));
const problems = [];
const used = new Set();
const own = new Map();
const files = fs.readdirSync(new URL('src/data/', root)).filter((f) => f.endsWith('.json') && f !== 'zhuyin.json');
const lessons = files.map((f) => json(`src/data/${f}`));
for (const l of lessons.filter((l) => !l.kind.endsWith('-mix'))) {
  for (const w of l.words) {
    for (const k of ['word', 'zh', 'emoji', 'phon', 'parts', 'audio']) if (!w[k]) problems.push(`${l.id} ${w.word} 缺 ${k}`);
    if (!fs.existsSync(new URL(`public/audio/${w.audio}`, root))) problems.push(`${l.id} ${w.word} 找不到音檔 ${w.audio}`);
    used.add(w.audio);
    if (!(l.kind === 'long' && l.shorts.includes(w.word))) own.set(w.word, l.id);
  }
  if (l.kind === 'long') for (const w of l.words) if (!l.shorts.includes(w.word) && !l.pat[w.word] && !Object.values(l.pairs).includes(w.word)) problems.push(`${l.id} ${w.word} 沒有寫在 pat`);
}
for (const l of lessons.filter((l) => l.kind.endsWith('-mix'))) {
  for (const w of l.words) if (!own.has(w)) problems.push(`${l.id} 的 ${w} 在各課找不到`);
}
for (const dir of fs.readdirSync(new URL('public/audio/', root), { withFileTypes: true }).filter((d) => d.isDirectory())) {
  for (const f of fs.readdirSync(new URL(`public/audio/${dir.name}/`, root))) if (!used.has(`${dir.name}/${f}`)) problems.push(`沒有用到的音檔 ${dir.name}/${f}`);
}
const zhuyin = json('src/data/zhuyin.json');
const sources = fs.readdirSync(new URL('src/', root), { recursive: true }).filter((f) => /\.(tsx?|json)$/.test(f) && !f.endsWith('zhuyin.json'));
const missing = new Set(sources.flatMap((f) => fs.readFileSync(new URL(`src/${f}`, root), 'utf8').match(/[\u4e00-\u9fff]+/g) ?? []).filter((r) => !zhuyin[r]));
if (missing.size) console.log(`提醒：${missing.size} 段中文沒有注音，請跑 npm run zhuyin`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`資料檢查通過：${lessons.length} 課、${own.size} 個單字、${used.size} 個音檔`);
