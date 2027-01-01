import { useEffect, useState } from 'react';
import { Z } from '../components/Z';
import { Crown } from '../shell/icons';
import { play, preload } from '../lib/audio';
import { findWord, pick, type Lesson } from '../lib/lesson';
import { Quiz } from '../quiz/Quiz';
import { makeAdvanced, makeQuestions, VOWELS, wordsOfVowel, type Question } from '../quiz/questions';
import { Listen } from './Listen';
import { LongBuild } from './LongBuild';
import { PickVowel } from './PickVowel';
import { ShortBuild } from './ShortBuild';

/** run 每次切換分頁都加一，讓分頁從頭開始 */
type Screen = { run: number } & ({ tab: 0 } | { tab: 1 } | { tab: 2; list: Question[] });

const startWord = (lesson: Lesson) => lesson.kind === 'short'
  ? lesson.start.front + lesson.vowel + lesson.start.back
  : lesson.kind === 'long' ? Object.keys(lesson.pat)[0] : '';

/** 第 2 步進場時要唸哪個字 */
function nextWord(lesson: Lesson, current: string) {
  if (lesson.kind === 'short') return pick(lesson.words.map((w) => w.word).filter((w) => w !== current));
  if (lesson.kind === 'long') return pick(Object.keys(lesson.pat).filter((w) => w !== current));
  let w: string;
  do { w = pick(wordsOfVowel(lesson, pick(VOWELS))); } while (w === current);
  return w;
}

export function LessonView({ lesson, crowned, onCrown }: { lesson: Lesson; crowned: boolean; onCrown: () => void }) {
  const [screen, setScreen] = useState<Screen>({ tab: 0, run: 0 });
  const [word, setWord] = useState(() => startWord(lesson));
  const [error, setError] = useState('');
  const isMix = lesson.kind === 'short-mix' || lesson.kind === 'long-mix';

  const url = (audio: string) => `${import.meta.env.BASE_URL}audio/${audio}`;
  const say = (w: string) => { void play(url(findWord(lesson, w).audio), setError); };
  useEffect(() => { preload(lesson.words.map((w) => url(w.audio))); }, [lesson]);

  const choose = (w: string) => { setError(''); setWord(w); say(w); };

  const open = (tab: number) => {
    const run = screen.run + 1;
    setError('');
    if (tab === 0) return setScreen({ tab: 0, run });
    if (tab === 1) {
      choose(nextWord(lesson, word));
      return setScreen({ tab: 1, run });
    }
    challenge(false);
  };

  const challenge = (advanced: boolean) => {
    setError('');
    const list = advanced ? makeAdvanced(lesson) : makeQuestions(lesson);
    setScreen({ tab: 2, run: screen.run + 1, list });
    say(list[0].word);
  };

  const advanced = screen.tab === 2 && screen.list[0].mode === 'free';
  const tabs = ['聽一聽', isMix ? '選母音' : '拼一拼', '挑戰'];
  const build = screen.tab === 1 && !isMix;

  return (
    <div className={`lesson-root ${lesson.kind}`}>
      <h1 className="sr">{lesson.title}</h1>
      <nav className="row" id="tabs" aria-label="練習步驟">
        {tabs.map((t, i) => (
          <button key={t} type="button" aria-pressed={screen.tab === i} onClick={() => open(i)}><b>{i + 1}</b><Z>{t}</Z></button>
        ))}
      </nav>
      <div id="view" className={build ? 'build' : screen.tab === 2 ? 'challenge' : undefined} key={screen.run}>
        {screen.tab === 2 && (
          <div className="modes" role="group" aria-label="挑戰難度">
            <button type="button" aria-pressed={!advanced} onClick={() => advanced && challenge(false)}><Z>一般挑戰</Z></button>
            <button type="button" aria-pressed={advanced} onClick={() => !advanced && challenge(true)}>
              <Z>進階挑戰</Z>{crowned && <><Crown /><span className="sr">已拿到皇冠</span></>}
            </button>
          </div>
        )}
        {screen.tab === 0 && <Listen lesson={lesson} say={say} error={error} onNext={() => open(1)} />}
        {screen.tab === 1 && lesson.kind === 'short' && <ShortBuild lesson={lesson} word={word} say={say} error={error} onPick={choose} onNext={() => open(2)} />}
        {screen.tab === 1 && lesson.kind === 'long' && <LongBuild lesson={lesson} word={word} say={say} error={error} onPick={choose} onNext={() => open(2)} />}
        {screen.tab === 1 && (lesson.kind === 'short-mix' || lesson.kind === 'long-mix') && (
          <PickVowel key={word} lesson={lesson} word={word} say={say} error={error} onAgain={() => choose(nextWord(lesson, word))} onNext={() => open(2)} />
        )}
        {screen.tab === 2 && <Quiz lesson={lesson} list={screen.list} say={say} error={error} onRestart={challenge} onCrown={onCrown} />}
      </div>
    </div>
  );
}
