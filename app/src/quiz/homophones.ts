/**
 * 進階挑戰只聽聲音拼字，這些字有另一個常見的同音拼法（sea/see、right/write…），
 * 學生拼出另一個也不算聽錯，所以不出。以後加字時檢查有沒有同音字。
 */
export const HOMOPHONES = new Set([
  'tail', 'mail', 'main', 'week', 'sea', 'meat', 'bee', 'tea', 'high', 'right', 'sight', 'night',
  'not', 'nose', 'rose', 'road', 'sun', 'but', 'new', 'blue',
]);
