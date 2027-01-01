/** 學習進度。目前存在本機；之後要接帳號只改這個檔案。 */
const KEY = 'phonics-book-done-v1';

export function loadDone(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[]);
  } catch {
    return new Set();
  }
}

export function saveDone(done: Set<string>) {
  try {
    localStorage.setItem(KEY, JSON.stringify([...done]));
  } catch {
    // 私密瀏覽等情況存不了，不影響練習
  }
}
