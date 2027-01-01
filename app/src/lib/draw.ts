import { mix } from './lesson';

/**
 * 出題抽字：記住每個題庫裡各字考過幾次，永遠先抽考得最少的，
 * 所以整個題庫輪完一遍才會重複。紀錄存在本機。
 */
const KEY = 'phonics-drawn-v1';
type Pool = { counts: Record<string, number>; last: string[] };

let memory: Record<string, Pool> | undefined;

function load(): Record<string, Pool> {
  if (!memory) {
    try {
      memory = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, Pool>;
    } catch {
      memory = {};
    }
  }
  return memory;
}

/** 從 pool 抽 n 個不同的字；avoid 是這一輪已經用掉或不適合的字 */
export function draw(key: string, pool: string[], n = 1, avoid: string[] = []): string[] {
  const all = load();
  const { counts, last } = all[key] ?? { counts: {}, last: [] };
  /* 次數相同時隨機；剛考過的排後面，避免新一輪開頭就重複 */
  const rank = (w: string) => (counts[w] ?? 0) * 2 + (last.includes(w) ? 1 : 0);
  const taken = mix(pool.filter((w) => !avoid.includes(w))).sort((a, b) => rank(a) - rank(b)).slice(0, n);
  for (const w of taken) counts[w] = (counts[w] ?? 0) + 1;
  all[key] = { counts, last: [...last, ...taken].slice(-5) };
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    // 存不了就只記在這次開啟期間
  }
  return taken;
}
