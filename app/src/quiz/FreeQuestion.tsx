import { useEffect, useState, type ReactNode } from 'react';
import { Z } from '../components/Z';
import { SayButton, WordCard } from '../lesson/parts';
import { findWord, type Lesson } from '../lib/lesson';

const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
const MAX = 10;

type Turn = { typed: string; misses: number; solved: boolean };

/**
 * 進階挑戰的一題：不給圖、中文、字母和格子數。
 * 答錯第 1 次重播聲音，第 2 次給中文，第 3 次給答案照打。第一次就對才算星星。
 */
export function FreeQuestion({ lesson, word, say, error, onSolved, children }: {
  lesson: Lesson; word: string; say: (w: string) => void; error: string;
  onSolved: (firstTry: boolean) => void; children: ReactNode;
}) {
  const [turn, setTurn] = useState<Turn>({ typed: '', misses: 0, solved: false });
  const w = findWord(lesson, word);

  const type = (letter: string) => setTurn((t) => (t.solved || t.typed.length >= MAX ? t : { ...t, typed: t.typed + letter }));
  const erase = () => setTurn((t) => (t.solved ? t : { ...t, typed: t.typed.slice(0, -1) }));
  const submit = () => {
    if (turn.solved || !turn.typed) return;
    if (turn.typed === word) {
      setTurn({ ...turn, solved: true });
      onSolved(!turn.misses);
    } else {
      setTurn({ typed: '', misses: turn.misses + 1, solved: false });
    }
    say(word);
  };

  /* 電腦上可以直接用實體鍵盤 */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (turn.solved || e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[a-z]$/i.test(e.key)) type(e.key.toLowerCase());
      else if (e.key === 'Backspace') erase();
      else if (e.key === 'Enter') submit();
      else return;
      e.preventDefault();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  let msg = '';
  if (turn.solved) msg = turn.misses ? '答對了！' : '答對了！拿到一顆星！';
  else if (!turn.typed && turn.misses === 1) msg = '再聽一次。';
  else if (!turn.typed && turn.misses === 2) msg = '看看中文，再試一次。';
  else if (turn.misses >= 3) msg = `答案是 ${word}，照著打一次。`;

  return (
    <>
      <div id="out">
        {turn.solved ? (
          <WordCard lesson={lesson} word={word} right />
        ) : (
          /* key：每答錯一次重建，晃動動畫才會重播 */
          <div key={turn.misses} className={`card free${turn.misses ? ' no' : ''}`} id="q">
            <output className={turn.typed.length > 7 ? 'typed long' : 'typed'} id="ans" aria-live="polite" aria-label="你打的字">{turn.typed}<span className="caret" aria-hidden="true" /></output>
            {turn.misses >= 2 && <div className="kk"><Z>{w.zh}</Z></div>}
            <SayButton onClick={() => say(word)} />
          </div>
        )}
      </div>
      <p id="msg" aria-live="polite"><Z>{error || msg}</Z></p>
      {!turn.solved && (
        <>
          <div className="qwerty" role="group" aria-label="字母鍵盤">
            {ROWS.map((row, i) => (
              <div key={row} className="qrow">
                {[...row].map((l) => <button key={l} type="button" onClick={() => type(l)}>{l}</button>)}
                {i === 2 && <button type="button" className="erase" aria-label="刪除一個字母" onClick={erase}>⌫</button>}
              </div>
            ))}
          </div>
          <button type="button" className="go wide submit" disabled={!turn.typed} onClick={submit}><Z>確定</Z></button>
        </>
      )}
      <div id="n">{turn.solved && children}</div>
    </>
  );
}
