// 檢查出題：每一輪的組成、按鍵夠不夠、整個題庫輪完才重複、洗牌平均。不需要瀏覽器。
import { createServer } from 'vite';

const store = {};
globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } };
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { LESSONS } = await server.ssrLoadModule('/src/data/index.ts');
const { makeQuestions } = await server.ssrLoadModule('/src/quiz/questions.ts');
const { mix } = await server.ssrLoadModule('/src/lib/lesson.ts');
const problems = [];
const ROUNDS = 3000;

for (const lesson of Object.values(LESSONS)) {
  const seen = {};
  let previous = [];
  let repeats = 0;
  const pairSeen = {};
  for (let r = 0; r < ROUNDS; r++) {
    const list = makeQuestions(lesson);
    const words = list.map((q) => q.word);
    if (list.length !== 5 || new Set(words).size !== 5 || words.some((w) => !w)) problems.push(`${lesson.id} 題目組成 ${words}`);
    for (const q of list) {
      if (q.mode === 'choose') { if (!q.choices.includes(q.answer)) problems.push(`${lesson.id} ${q.word} 沒有正確選項`); }
      else { const keys = q.keys(); if (q.holes.some((h) => !keys.includes(q.word[h]))) problems.push(`${lesson.id} ${q.word} 缺按鍵`); }
    }
    for (const q of list.filter((q) => q.layout === 'pair')) pairSeen[q.word] = (pairSeen[q.word] ?? 0) + 1;
    /* 長短音對照題的題庫較小，另外統計 */
    const counted = list.filter((q) => q.layout !== 'pair').map((q) => q.word);
    repeats += counted.some((w) => previous.includes(w));
    previous = counted;
    for (const w of counted) seen[w] = (seen[w] ?? 0) + 1;
  }
  const counts = Object.values(seen);
  if (lesson.kind === 'long') {
    const c = Object.values(pairSeen);
    console.log(lesson.id.padEnd(10), '對照', Object.keys(lesson.pairs).length, '組，考到', c.length, '個字', '次數', Math.min(...c), '~', Math.max(...c));
  }
  console.log(lesson.id.padEnd(10), '考到', counts.length, '個字', '次數', Math.min(...counts), '~', Math.max(...counts), '和上一輪重複', repeats);
}
const first = {};
for (let i = 0; i < 100000; i++) { const v = mix(['a', 'e', 'i', 'o', 'u'])[4]; first[v] = (first[v] ?? 0) + 1; }
console.log('洗牌最後一格 %', Object.fromEntries(Object.entries(first).sort().map(([k, v]) => [k, +(v / 1000).toFixed(1)])));
console.log('problems', problems.slice(0, 8), problems.length);
await server.close();
process.exit(problems.length ? 1 : 0);
