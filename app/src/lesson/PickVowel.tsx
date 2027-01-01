import { Z } from '../components/Z';
import type { MixLesson } from '../lib/lesson';
import { QuestionView } from '../quiz/QuestionView';
import { vowelQuestion } from '../quiz/questions';
import { NextButton } from './parts';

/** 大挑戰第 2 步：聽聲音選母音，一題接一題 */
export function PickVowel({ lesson, word, say, error, onAgain, onNext }: {
  lesson: MixLesson; word: string; say: (w: string) => void; error: string; onAgain: () => void; onNext: () => void;
}) {
  const q = vowelQuestion(lesson, word);
  return (
    <>
      <p className="label"><Z>{q.label}</Z></p>
      <QuestionView lesson={lesson} q={q} typeKeys={[]} say={say} error={error} message={() => '答對了！'}>
        <NextButton className="go wide" onClick={onAgain}>再來一題</NextButton>
        <NextButton className="hot wide" onClick={onNext}>下一步：挑戰 5 題</NextButton>
      </QuestionView>
    </>
  );
}
