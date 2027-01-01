import { draw } from '../lib/draw';
import { HOMOPHONES } from './homophones';
import { findWord, mix, pick, type Lesson, type LongLesson, type MixLesson } from '../lib/lesson';

export const VOWELS = ['a', 'e', 'i', 'o', 'u'];

/**
 * 一題挑戰：
 * - type：按字母填格子，填滿後對答案（填字母、整字拼寫）
 * - choose：按一次就判定，答錯的選項停用（長短音、選拼法、選母音）
 * - free：進階挑戰，只聽聲音、用完整鍵盤拼整個字
 */
export type Question =
  | { mode: 'free'; word: string }
  | { mode: 'type'; word: string; label: string; holes: number[]; keys: () => string[]; hint: boolean; replay: boolean }
  | { mode: 'choose'; word: string; label: string; choices: string[]; answer: string; layout: 'pair' | 'pat' | 'vowel'; wrong: string };

const all = (w: string) => [...w].map((_, i) => i);
const extraLetters = (pool: string, used: Set<string>) => mix([...pool].filter((l) => !used.has(l)));

/** 短母音大挑戰的拼字鍵：答案子音、五個母音、再補 5 個干擾子音 */
function shortMixKeys(w: string) {
  const extra = mix([...'bdghmnpst'].filter((l) => !w.includes(l))).slice(0, 5);
  return [...new Set([...VOWELS, w[0], w[2], ...extra])].sort();
}

function twelveKeys(w: string, vowels: string[]) {
  const base = new Set([...w, ...vowels]);
  const extra = extraLetters('bcdfghlmnprstw', base).slice(0, Math.max(0, 12 - base.size));
  return [...base, ...extra].sort();
}

export const vowelQuestion = (lesson: MixLesson, word: string): Exclude<Question, { mode: 'free' }> => ({
  mode: 'choose', word, layout: 'vowel', choices: VOWELS, answer: lesson.vowelOf[word], wrong: '再聽一次。',
  label: lesson.kind === 'short-mix' ? '聽聽看，中間是哪個母音？' : '聽聽看，是哪個長母音？',
});

export const wordsOfVowel = (lesson: MixLesson, v: string) => Object.keys(lesson.vowelOf).filter((w) => lesson.vowelOf[w] === v);

/** 單字用的拼法：不發音 e 的寫成 a_e */
function patternOf(lesson: MixLesson, word: string) {
  const [, vowel, , silent] = findWord(lesson, word).parts;
  return silent ? `${vowel}_${silent}` : vowel;
}

/** 看圖和中文、聽聲音，從同一個長音的幾種拼法裡選一個 */
function patternQuestion(lesson: MixLesson, word: string): Question {
  const choices = [...new Set(wordsOfVowel(lesson, lesson.vowelOf[word]).map((w) => patternOf(lesson, w)))];
  return { mode: 'choose', word, layout: 'pat', choices, answer: patternOf(lesson, word), wrong: '換一個拼法試試。', label: '聽聽看，選出正確的拼法' };
}

/** 2 題聽長短音、2 題選拼法、1 題拼整個字 */
function longQuestions(lesson: LongLesson): Question[] {
  const words = Object.keys(lesson.pat);
  /* 對照組輪著出；同一組的短音字、長音字也輪著問 */
  const pairs = draw(`${lesson.id}:pair`, Object.keys(lesson.pairs), 2).map((short) => {
    const pair: [string, string] = [short, lesson.pairs[short]];
    return { pair, word: draw(`${lesson.id}:${short}`, pair)[0] };
  });
  const used = pairs.flatMap((q) => q.pair);
  const [first] = draw(lesson.id, words, 1, used);
  const [second] = draw(lesson.id, words, 1, [...used, ...words.filter((w) => lesson.pat[w] === lesson.pat[first])]);
  const pats = [first, second];
  const [spell] = draw(lesson.id, words, 1, [...used, ...pats]);
  return [
    ...pairs.map(({ pair, word }): Question => ({ mode: 'choose', word, layout: 'pair', choices: pair, answer: word, wrong: '再聽一次。', label: '聽聽看，是短音還是長音？' })),
    ...pats.map((word): Question => ({ mode: 'choose', word, layout: 'pat', choices: lesson.pats.map((p) => p[0]), answer: lesson.pat[word], wrong: '換一個拼法試試。', label: '聽聽看，選出正確的拼法' })),
    { mode: 'type', word: spell, label: '按喇叭聽，拼出整個字', holes: all(spell), keys: () => twelveKeys(spell, lesson.vowels), hint: true, replay: true },
  ];
}

export function makeQuestions(lesson: Lesson): Question[] {
  if (lesson.kind === 'long') return longQuestions(lesson);
  if (lesson.kind === 'short') {
    /* 第 1–2 題填開頭、3–4 題填結尾、第 5 題拼整個字 */
    const holes = [[0], [0], [2], [2], [0, 1, 2]];
    return draw(lesson.id, lesson.words.map((w) => w.word), 5).map((word, i) => ({
      mode: 'type', word, label: '按喇叭聽，再點缺的字母', holes: holes[i], keys: () => lesson.letters, hint: false, replay: false,
    }));
  }
  /* 大挑戰：五個母音各一題。
     短母音：3 題選母音、2 題拼整個字。長母音：2 題選母音、2 題選拼法、1 題拼整個字 */
  const long = lesson.kind === 'long-mix';
  return mix(VOWELS).map((v) => draw(`${lesson.id}:${v}`, wordsOfVowel(lesson, v))[0]).map((word, i): Question => i < (long ? 2 : 3)
    ? vowelQuestion(lesson, word)
    : long && i < 4 ? patternQuestion(lesson, word) : {
        mode: 'type', word, holes: all(word), hint: long, replay: true,
        label: long ? '看圖、聽聲音，拼出整個字' : '按喇叭聽，拼出整個字',
        keys: () => long ? twelveKeys(findWord(lesson, word).word, VOWELS) : shortMixKeys(word),
      });
}

/** 進階挑戰可以出的字：本課（大挑戰則是整章）的字，排除同音字 */
export function advancedPool(lesson: Lesson): string[] {
  const words = lesson.kind === 'long' ? Object.keys(lesson.pat) : lesson.words.map((w) => w.word);
  return words.filter((w) => !HOMOPHONES.has(w));
}

export function makeAdvanced(lesson: Lesson): Question[] {
  const pool = advancedPool(lesson);
  const words = lesson.kind === 'short-mix' || lesson.kind === 'long-mix'
    ? mix(VOWELS).map((v) => draw(`${lesson.id}:adv:${v}`, pool.filter((w) => lesson.vowelOf[w] === v))[0])
    : draw(`${lesson.id}:adv`, pool, 5);
  return words.map((word) => ({ mode: 'free', word }));
}
