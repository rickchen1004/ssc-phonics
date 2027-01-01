import { useState, type ReactNode } from 'react';
import { Z } from '../components/Z';
import { longClass, Picture, Red, SayButton, WordCard } from '../lesson/parts';
import { findWord, tile, type Lesson } from '../lib/lesson';
import type { Question } from './questions';

type Turn = { solved: boolean; typed: string[]; misses: number; shake: boolean; tried: string[] };
const fresh: Turn = { solved: false, typed: [], misses: 0, shake: false, tried: [] };

/**
 * 顯示一題並判定。typeKeys 由呼叫端在事件裡算好（含亂數），畫面重繪時不會換。
 * 每題用不同的 key 掛載，狀態就會重來。
 */
export function QuestionView({ lesson, q, typeKeys, say, error, message, onSolved, children }: {
  lesson: Lesson; q: Exclude<Question, { mode: 'free' }>; typeKeys: string[]; say: (w: string) => void; error: string;
  /** 答對時的訊息 */
  message: (misses: number) => string;
  onSolved?: (firstTry: boolean) => void;
  /** 答對後顯示的按鈕 */
  children: ReactNode;
}) {
  const [turn, setTurn] = useState(fresh);
  const w = findWord(lesson, q.word);

  const solve = () => { setTurn({ ...turn, solved: true }); onSolved?.(!turn.misses); say(q.word); };
  const miss = (next: Partial<Turn>) => setTurn({ ...turn, ...next, misses: turn.misses + 1, shake: true });

  const type = (letter: string) => {
    if (q.mode !== 'type') return;
    const typed = [...(turn.typed.length === q.holes.length ? [] : turn.typed), letter];
    if (typed.length < q.holes.length) return setTurn({ ...turn, typed, shake: false });
    if (q.holes.every((h, i) => q.word[h] === typed[i])) return solve();
    miss({ typed });
    if (q.replay) say(q.word);
  };

  /* 刪掉最後一個字母；答錯後格子是滿的，也可以只改最後幾個 */
  const erase = () => setTurn({ ...turn, typed: turn.typed.slice(0, -1), shake: false });

  const choose = (choice: string) => {
    if (q.mode !== 'choose') return;
    if (choice === q.answer) return solve();
    miss({ tried: [...turn.tried, choice] });
    say(q.word);
  };

  let msg = '';
  if (turn.solved) msg = message(turn.misses);
  else if (q.mode === 'choose') msg = turn.misses ? q.wrong : '';
  else if (turn.shake) msg = turn.misses < 2 ? '再聽一次，重新點字母。' : `答案是 ${q.word}，照著點一次。`;

  /* 題目卡上顯示的字：已知字母照常顯示，未知的畫底線 */
  let shown: ReactNode;
  if (q.mode === 'type') {
    let k = 0;
    shown = [...q.word].map((c, i) => q.holes.includes(i) ? <span key={i} className="slot">{turn.typed[k++] ?? '\u00a0'}</span> : c);
  } else if (q.layout === 'pat') {
    shown = <>{w.parts[0]}<span className="slot">{'\u00a0'}</span>{w.parts[2]}</>;
  } else if (q.layout === 'vowel' && lesson.kind === 'short-mix') {
    shown = <>{q.word[0]}<span className="slot">{'\u00a0'}</span>{q.word[2]}</>;
  } else {
    shown = <span className="slot">{'\u00a0'}</span>;
  }
  const clue = q.mode === 'type' ? q.hint : q.layout === 'pat';

  const keyClass = q.mode === 'type' ? 'keys'
    : q.layout === 'pair' ? 'keys two'
    : q.layout === 'vowel' ? 'keys five'
    : `keys n${q.choices.length}`;

  return (
    <>
      <div id="out">
        {turn.solved ? (
          <WordCard lesson={lesson} word={q.word} right={!!onSolved} />
        ) : (
          /* key：每答錯一次重建，晃動動畫才會重播 */
          <div key={turn.misses} className={`card${turn.shake ? ' no' : ''}`} id="q">
            {clue && <div className="pic"><Picture w={w} /></div>}
            <div className={longClass(q.word)} id="ans">{shown}</div>
            {clue && <div className="kk"><Z>{w.zh}</Z></div>}
            <SayButton onClick={() => say(q.word)} />
          </div>
        )}
      </div>
      <p id="msg" aria-live="polite"><Z>{error || msg}</Z></p>
      {!turn.solved && (
        <div className={keyClass} id="k">
          {q.mode === 'type'
            ? <>
              {typeKeys.map((l, i) => <button key={l} type="button" style={tile(i)} onClick={() => type(l)}>{l}</button>)}
              {/* 只缺一個字母時按下就判定，不需要刪除 */}
              {q.holes.length > 1 && <button type="button" className="erase" aria-label="刪除一個字母" disabled={!turn.typed.length} onClick={erase}>⌫</button>}
            </>
            : q.choices.map((c, i) => (
              <button key={c} type="button" disabled={turn.tried.includes(c)} onClick={() => choose(c)}
                style={tile(q.layout === 'pair' ? i * 3 : q.layout === 'pat' ? i * 2 : i)}>
                {q.layout === 'pair'
                  ? <><span><Red w={findWord(lesson, c)} /></span><small><Z>{lesson.kind === 'long' && lesson.shorts.includes(c) ? '短音' : '長音'}</Z></small></>
                  : c}
              </button>
            ))}
        </div>
      )}
      <div id="n">{turn.solved && children}</div>
    </>
  );
}
