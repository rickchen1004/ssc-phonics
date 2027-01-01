/** 單字：畫面要用的東西在匯入時就算好 */
export interface Word {
  word: string;
  zh: string;
  emoji: string;
  svg?: string;
  /** KK 音標 */
  phon: string;
  /** [前面, 母音拼法, 後面, 不發音的字母] */
  parts: [string, string, string, string];
  /** public/audio 底下的檔名 */
  audio: string;
}

interface Base { id: string; title: string; coach: string; words: Word[] }

/** 短母音課：換前後子音拼字 */
export interface ShortLesson extends Base {
  kind: 'short';
  vowel: string;
  learnWords: string[];
  start: { front: string; back: string };
  fronts: string[];
  backs: string[];
  letters: string[];
}

/** 長母音課：多種拼法、長短音聽辨 */
export interface LongLesson extends Base {
  kind: 'long';
  vowels: string[];
  /** [拼法, 規則, 例字] */
  pats: [string, string, string][];
  /** 長音字 -> 拼法 */
  pat: Record<string, string>;
  /** 短音對照字 */
  shorts: string[];
  /** 短音字 -> 長音字 */
  pairs: Record<string, string>;
  /** 某拼法有兩種唸法時：[唸法, 單字] */
  bySound: Record<string, [string, string[]][]>;
}

/** 大挑戰：聽聲音選母音 */
export interface MixLesson extends Base {
  kind: 'short-mix' | 'long-mix';
  /** 單字 -> 母音 */
  vowelOf: Record<string, string>;
  /** 聽一聽的卡片：[母音, 單字, 小字] */
  show: [string, string, string][];
}

export type Lesson = ShortLesson | LongLesson | MixLesson;

export const findWord = (lesson: Lesson, w: string) => lesson.words.find((x) => x.word === w)!;
export const hasWord = (lesson: Lesson, w: string) => lesson.words.some((x) => x.word === w);
export const pick = <T,>(a: T[]) => a[(Math.random() * a.length) | 0];
/** Fisher–Yates：每種順序機率相同。不要改用 sort(() => Math.random() - 0.5)，那樣會偏 */
export const mix = <T,>(a: T[]) => {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};
export const tile = (i: number) => ({ '--cc': `var(--c${i % 6})` }) as React.CSSProperties;
