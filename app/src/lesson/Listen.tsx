import { useState } from 'react';
import { Z } from '../components/Z';
import { findWord, type Lesson } from '../lib/lesson';
import { Coach, NextButton, Red, Tile } from './parts';

export function Listen({ lesson, say, error, onNext }: { lesson: Lesson; say: (w: string) => void; error: string; onNext: () => void }) {
  const [on, setOn] = useState('');
  const tap = (w: string) => () => { setOn(w); say(w); };

  const tiles = lesson.kind === 'short'
    ? lesson.learnWords.map((word, i) => {
        const w = findWord(lesson, word);
        return <Tile key={word} w={w} on={on === word} color={i * 2} onClick={tap(word)} big={word} sub={<span><Z>{w.zh}</Z></span>} />;
      })
    : lesson.kind === 'long'
      ? lesson.pats.map(([pat, , word], i) => (
          <Tile key={word} w={findWord(lesson, word)} on={on === word} color={i * 2} onClick={tap(word)} big={<Red w={findWord(lesson, word)} />} sub={<span className="pt">{pat}</span>} />
        ))
      : lesson.show.map(([, word, sub], i) => (
          <Tile key={word} w={findWord(lesson, word)} on={on === word} color={i} onClick={tap(word)} big={<Red w={findWord(lesson, word)} />}
            sub={<span className={lesson.kind === 'long-mix' ? 'pt' : undefined}><Z>{sub}</Z></span>} />
        ));

  const hint = lesson.kind === 'short' || lesson.kind === 'long' ? '聽完跟著唸三次。' : '聽完跟著唸。';
  const next = lesson.kind === 'short' || lesson.kind === 'long' ? '下一步：拼一拼' : '下一步：選母音';

  return (
    <>
      <Coach html={lesson.coach} />
      <div className={lesson.kind === 'long' ? `tiles n${lesson.pats.length}` : 'tiles'}>{tiles}</div>
      <p id="msg" aria-live="polite"><Z>{error || hint}</Z></p>
      {lesson.kind === 'long' && (
        <ul className="rules">{lesson.pats.map(([pat, rule]) => <li key={pat}><b>{pat}</b><Z>{`：${rule}`}</Z></li>)}</ul>
      )}
      <div id="n"><NextButton className="go wide" onClick={onNext}>{next}</NextButton></div>
    </>
  );
}
