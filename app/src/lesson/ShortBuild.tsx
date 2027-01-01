import { Z } from '../components/Z';
import { hasWord, tile, type ShortLesson } from '../lib/lesson';
import { NextButton, SayButton, WordCard } from './parts';

export function ShortBuild({ lesson, word, say, error, onPick, onNext }: {
  lesson: ShortLesson; word: string; say: (w: string) => void; error: string; onPick: (w: string) => void; onNext: () => void;
}) {
  const front = word[0];
  const back = word[2];
  const make = (f: string, b: string) => f + lesson.vowel + b;
  const has = (f: string, b: string) => hasWord(lesson, make(f, b));
  return (
    <>
      <div id="c"><WordCard key={word} lesson={lesson} word={word}><SayButton onClick={() => say(word)} /></WordCard></div>
      <p id="msg" aria-live="polite"><Z>{error}</Z></p>
      <p className="label"><Z>前面</Z></p>
      <div className="keys" id="o">
        {lesson.fronts.map((l, i) => (
          <button key={l} type="button" aria-pressed={l === front} style={tile(i)}
            onClick={() => onPick(make(l, has(l, back) ? back : lesson.backs.find((b) => has(l, b))!))}>{l}</button>
        ))}
      </div>
      <p className="label"><Z>後面</Z></p>
      <div className="keys" id="e">
        {lesson.backs.map((l, i) => (
          <button key={l} type="button" aria-pressed={l === back} style={tile(i + 3)} disabled={!has(front, l)}
            onClick={() => onPick(make(front, l))}>{l}</button>
        ))}
      </div>
      <div id="n"><NextButton className="hot wide" onClick={onNext}>下一步：挑戰 5 題</NextButton></div>
    </>
  );
}
