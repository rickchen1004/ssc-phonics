/** 學習進度。目前存在本機；之後要接帳號只改這個檔案。 */
const DONE = 'phonics-book-done-v1';
const CROWNS = 'phonics-crown-v1';

function load(key: string): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(key) ?? '[]') as string[]);
  } catch {
    return new Set();
  }
}

function save(key: string, ids: Set<string>) {
  try {
    localStorage.setItem(key, JSON.stringify([...ids]));
  } catch {
    // 私密瀏覽等情況存不了，不影響練習
  }
}

/* 學完了（星星）和進階挑戰過關（皇冠） */
export const loadDone = () => load(DONE);
export const saveDone = (ids: Set<string>) => save(DONE, ids);
export const loadCrowns = () => load(CROWNS);
export const saveCrowns = (ids: Set<string>) => save(CROWNS, ids);
