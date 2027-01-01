import { Z } from '../components/Z';
import { OPEN } from '../data/chapters';
import { LESSONS } from '../data';
import { LessonView } from '../lesson/LessonView';
import { Back, Forward, Star } from './icons';
import { ZhuyinButton } from './ZhuyinButton';

export function LessonPage({ id, done, crowned, zhuyin, toggleZhuyin, toggleDone, onToc, onOpen, onCrown }: {
  id: string; done: boolean; crowned: boolean; onCrown: () => void; zhuyin: boolean; toggleZhuyin: () => void; toggleDone: () => void; onToc: () => void; onOpen: (id: string) => void;
}) {
  const i = OPEN.findIndex((l) => l.id === id);
  const entry = OPEN[i];
  const last = i === OPEN.length - 1;
  return (
    <section className="page in" id="lesson" aria-labelledby="t-lesson">
      <div className="bar">
        <button className="btn" type="button" onClick={onToc}><Back /><span className="backlabel"><Z>目錄</Z></span></button>
        <h2 id="t-lesson" tabIndex={-1} data-title={entry.name}><Z>{entry.sound ? `${entry.name} ${entry.sound}` : entry.name}</Z></h2>
        <ZhuyinButton on={zhuyin} toggle={toggleZhuyin} />
        <img className="mark" src={`${import.meta.env.BASE_URL}logo-mark.png`} alt="SSC Academy" />
      </div>
      <div className="host"><LessonView key={id} lesson={LESSONS[id]} crowned={crowned} onCrown={onCrown} /></div>
      <nav className="foot" aria-label="換課">
        <button className="btn side" type="button" aria-label="上一課" disabled={i === 0} onClick={() => onOpen(OPEN[i - 1].id)}><Back /></button>
        <button id="finish" className={done ? 'btn go finished' : 'btn hot go'} type="button" onClick={toggleDone}>
          <Star /><Z>{done ? '已拿到星星' : '我學完了！'}</Z>
        </button>
        <button className={done ? 'btn side hot' : 'btn side'} type="button" onClick={() => (last ? onToc() : onOpen(OPEN[i + 1].id))}>
          <Z>{last ? '回目錄' : '下一課'}</Z><Forward />
        </button>
      </nav>
    </section>
  );
}
