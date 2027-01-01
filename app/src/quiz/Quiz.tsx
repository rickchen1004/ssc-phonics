import { useState } from 'react';
import { MASCOT } from '../components/art';
import { Z } from '../components/Z';
import { NextButton, Stars } from '../lesson/parts';
import { confetti } from '../lib/confetti';
import type { Lesson } from '../lib/lesson';
import { FreeQuestion } from './FreeQuestion';
import { QuestionView } from './QuestionView';
import type { Question } from './questions';

/** 進階挑戰答對幾題可以拿皇冠 */
export const CROWN_AT = 4;

export function Quiz({ lesson, list, say, error, onRestart, onCrown }: {
  lesson: Lesson; list: Question[]; say: (w: string) => void; error: string;
  onRestart: (advanced: boolean) => void; onCrown: () => void;
}) {
  const advanced = list[0].mode === 'free';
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
        {advanced && <p className="crown-note"><Z>{n >= CROWN_AT ? '拿到金色皇冠了！' : `答對 ${CROWN_AT} 題就能拿皇冠，再試試！`}</Z></p>}
        <div id="n">
          <NextButton className="hot wide" onClick={() => onRestart(advanced)}>再玩一次</NextButton>
          <NextButton className={advanced ? 'wide' : 'go wide'} onClick={() => onRestart(!advanced)}>{advanced ? '回到一般挑戰' : '進階挑戰'}</NextButton>
        </div>
      </>
    );
  }

  const q = list[no];

  const next = () => {
    const upcoming = list[no + 1];
    setAt({ no: no + 1, keys: upcoming?.mode === 'type' ? upcoming.keys() : [] });
    if (upcoming) {
      say(upcoming.word);
    } else {
      confetti();
      if (advanced && got.filter(Boolean).length >= CROWN_AT) onCrown();
    }
  };

  const solved = (first: boolean) => setGot((g) => { const copy = [...g]; copy[no] = first; return copy; });
  const nextButton = <NextButton className="hot wide" onClick={next}>{no === list.length - 1 ? '看成績' : '下一題'}</NextButton>;

  return (
    <>
      <Stars no={no} got={got} />
      {q.mode === 'free' ? (
        <>
          <p className="label"><Z>聽聽看，拼出整個字</Z></p>
          <FreeQuestion key={no} lesson={lesson} word={q.word} say={say} error={error} onSolved={solved}>{nextButton}</FreeQuestion>
        </>
      ) : (
        <>
          <p className="label"><Z>{q.label}</Z></p>
          <QuestionView key={no} lesson={lesson} q={q} typeKeys={at.keys} say={say} error={error}
            message={(misses) => (misses ? '答對了！' : '答對了！拿到一顆星！')} onSolved={solved}>
            {nextButton}
          </QuestionView>
        </>
      )}
    </>
  );
}
