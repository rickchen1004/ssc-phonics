import { Z } from '../components/Z';
import { findWord, tile, type LongLesson } from '../lib/lesson';
import { NextButton, Red, SayButton, WordCard } from './parts';

/** 先選拼法，再換前後子音；有兩種唸法的拼法改成直接列出整個字 */
export function LongBuild({ lesson, word, say, error, onPick, onNext }: {
  lesson: LongLesson; word: string; say: (w: string) => void; error: string; onPick: (w: string) => void; onNext: () => void;
}) {
  const words = Object.keys(lesson.pat);
  const onset = (w: string) => findWord(lesson, w).parts[0];
  const coda = (w: string) => findWord(lesson, w).parts[2];
  const pat = lesson.pat[word];
  const bySound = lesson.bySound[pat];
  const group = words.filter((w) => lesson.pat[w] === pat);
  const onsets = [...new Set(group.map(onset))].sort();
  const codas = [...new Set(group.map(coda))].sort();

  return (
    <>
      <div className={`keys n${lesson.pats.length}`} id="p" role="group" aria-label="拼法">
        {lesson.pats.map(([p], i) => (
          <button key={p} type="button" aria-pressed={p === pat} style={tile(i * 2)} onClick={() => onPick(words.find((w) => lesson.pat[w] === p)!)}>{p}</button>
        ))}
      </div>
      <div id="c"><WordCard key={word} lesson={lesson} word={word}><SayButton onClick={() => say(word)} /></WordCard></div>
      <p id="msg" aria-live="polite"><Z>{error}</Z></p>
      {bySound ? (
        bySound.map(([sound, list]) => (
          <div key={sound} className="group" role="group" aria-label={`唸 ${sound}`}>
            <p className="label"><Z>{`唸 [${sound}]`}</Z></p>
            <div className="words">
              {list.map((w) => (
                <button key={w} type="button" aria-pressed={w === word} onClick={() => onPick(w)}><span><Red w={findWord(lesson, w)} /></span></button>
              ))}
            </div>
          </div>
        ))
      ) : (
        <>
          <p className="label"><Z>前面</Z></p>
          <div className="keys" id="o">
            {onsets.map((l, i) => (
              <button key={l} type="button" aria-pressed={l === onset(word)} style={tile(i)}
                onClick={() => { const m = group.filter((w) => onset(w) === l); onPick(m.find((w) => coda(w) === coda(word)) ?? m[0]); }}><Z>{l || '無'}</Z></button>
            ))}
          </div>
          {codas.some((c) => c) && (
            <>
              <p className="label"><Z>後面</Z></p>
              <div className="keys" id="e">
                {codas.map((l, i) => {
                  const target = group.find((w) => onset(w) === onset(word) && coda(w) === l);
                  return (
                    <button key={l} type="button" aria-pressed={l === coda(word)} style={tile(i + 3)} disabled={!target}
                      onClick={() => target && onPick(target)}><Z>{l || '無'}</Z></button>
                  );
                })}
              </div>
            </>
          )}
        </>
      )}
      <div id="n"><NextButton className="hot wide" onClick={onNext}>下一步：挑戰 5 題</NextButton></div>
    </>
  );
}
