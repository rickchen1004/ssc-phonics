import { useEffect, useRef, useState } from 'react';
import { confetti } from './lib/confetti';
import { loadCrowns, loadDone, saveCrowns, saveDone } from './lib/progress';
import { Cover } from './shell/Cover';
import { LessonPage } from './shell/LessonPage';
import { Toc } from './shell/Toc';
import { useRoute } from './shell/useRoute';

const readZhuyin = () => { try { return localStorage.getItem('zhuyin') === '1'; } catch { return false; } };

export function App() {
  const [route, go] = useRoute();
  const [zhuyin, setZhuyin] = useState(readZhuyin);
  const [done, setDone] = useState(loadDone);
  const [crowns, setCrowns] = useState(loadCrowns);
  const crown = (id: string) => {
    const next = new Set(crowns).add(id);
    saveCrowns(next);
    setCrowns(next);
  };
  const toggleZhuyin = () => setZhuyin((z) => !z);
  const open = (id: string) => go(`lesson/${id}`);

  useEffect(() => {
    document.documentElement.classList.toggle('zhuyin', zhuyin);
    try { localStorage.setItem('zhuyin', zhuyin ? '1' : '0'); } catch { /* 存不了就只在這次生效 */ }
  }, [zhuyin]);

  const page = route.page === 'lesson' ? route.id : route.page;
  const first = useRef(true);
  useEffect(() => {
    const heading = document.querySelector<HTMLElement>('.page [tabindex="-1"]');
    const title = heading?.dataset.title;
    document.title = title ? `${title}｜SSC Phonics` : 'SSC Phonics';
    if (first.current) first.current = false;
    else heading?.focus({ preventScroll: true });
  }, [page]);

  const toggleDone = (id: string) => {
    const finished = done.has(id);
    if (finished && !confirm('確定要取消這一課的星星嗎？')) return;
    const next = new Set(done);
    if (finished) next.delete(id);
    else { next.add(id); confetti(); }
    saveDone(next);
    setDone(next);
  };

  return (
    <div className="backdrop">
      <i className="blob b1" /><i className="blob b2" /><i className="blob b3" /><i className="blob b4" />
      <main className="book">
        {route.page === 'cover' && <Cover zhuyin={zhuyin} toggleZhuyin={toggleZhuyin} onStart={() => go('toc')} />}
        {route.page === 'toc' && <Toc done={done} crowns={crowns} zhuyin={zhuyin} toggleZhuyin={toggleZhuyin} onCover={() => go('cover')} onOpen={open} />}
        {route.page === 'lesson' && (
          <LessonPage id={route.id} done={done.has(route.id)} crowned={crowns.has(route.id)} zhuyin={zhuyin} toggleZhuyin={toggleZhuyin}
            onCrown={() => crown(route.id)} toggleDone={() => toggleDone(route.id)} onToc={() => go('toc')} onOpen={open} />
        )}
      </main>
    </div>
  );
}
