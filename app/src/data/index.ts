import type { Lesson } from '../lib/lesson';
import longA from './long-a.json';
import longE from './long-e.json';
import longI from './long-i.json';
import longMix from './long-mix.json';
import longO from './long-o.json';
import longU from './long-u.json';
import shortA from './short-a.json';
import shortE from './short-e.json';
import shortI from './short-i.json';
import shortMix from './short-mix.json';
import shortO from './short-o.json';
import shortU from './short-u.json';

/*
 * 這些 JSON 是單字的正本（音檔在 public/audio）。改完跑 npm run check。
 * 大挑戰的 words 只寫單字，內容取自各課，同一個字只有一份。
 */
const lessons = [shortA, shortE, shortI, shortO, shortU, longA, longE, longI, longO, longU] as unknown as Lesson[];

/* 長母音課的短音對照字不算本課單字 */
const own = lessons.flatMap((l) => l.words.filter((w) => !(l.kind === 'long' && l.shorts.includes(w.word))));
const byWord = new Map(own.map((w) => [w.word, w]));

function mixLesson(data: typeof shortMix | typeof longMix): Lesson {
  return { ...data, words: data.words.map((w) => byWord.get(w)!) } as unknown as Lesson;
}

export const LESSONS: Record<string, Lesson> = Object.fromEntries(
  [...lessons, mixLesson(shortMix), mixLesson(longMix)].map((l) => [l.id, l]),
);
