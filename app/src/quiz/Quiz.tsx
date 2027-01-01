import { useState } from 'react';
import { MASCOT } from '../components/art';
import { Z } from '../components/Z';
import { NextButton, Stars } from '../lesson/parts';
import { confetti } from '../lib/confetti';
import type { Lesson } from '../lib/lesson';
import { QuestionView } from './QuestionView';
import type { Question } from './questions';

export function Quiz({ lesson, list, say, error, onRestart }: {
  lesson: Lesson; list: Question[]; say: (w: string) => void; error: string; onRestart: () => void;
}) {
  const [at, setAt] = useState(() => ({ no: 0, keys: list[0].mode === 'type' ? list[0].keys() : ([] as string[]) }));
  const [got, setGot] = useState<boolean[]>([]);
  const { no } = at;

  if (no === list.length) {
    const n = got.filter(Boolean).length;
    return (
      <>
        <div className="done">{MASCOT}<h2><Z>{n === 5 ? '滿分！太厲害了！' : n >= 3 ? '做得很好！' : '再練一次會更好！'}</Z></h2></div>
        <Stars no={no} got={got} />
        <p><Z>{`第一次就答對 ${n} / 5 題`}</Z></p>
        <div id="n"><NextButton className="hot wide" onClick={onRestart}>再玩一次</NextButton></div>
      </>
    );
  }

  const q = list[no];

  const next = () => {
    const upcoming = list[no + 1];
    setAt({ no: no + 1, keys: upcoming?.mode === 'type' ? upcoming.keys() : [] });
    if (upcoming) say(upcoming.word);
    else confetti();
  };

  return (
    <>
      <Stars no={no} got={got} />
      <p className="label"><Z>{q.label}</Z></p>
      <QuestionView key={no} lesson={lesson} q={q} typeKeys={at.keys} say={say} error={error}
        message={(misses) => (misses ? '答對了！' : '答對了！拿到一顆星！')}
        onSolved={(first) => setGot((g) => { const copy = [...g]; copy[no] = first; return copy; })}>
        <NextButton className="hot wide" onClick={next}>{no === list.length - 1 ? '看成績' : '下一題'}</NextButton>
      </QuestionView>
    </>
  );
}
