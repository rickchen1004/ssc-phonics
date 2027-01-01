import { useEffect, useRef, type CSSProperties } from 'react';
import { Z } from '../components/Z';
import { CHAPTERS, OPEN } from '../data/chapters';
import { Crown, Home, Lock, Play, Star } from './icons';
import { mascot, MOUTH } from './mascot';
import { ZhuyinButton } from './ZhuyinButton';

const TOTAL = CHAPTERS.reduce((n, c) => n + c.lessons.length, 0);

export function Toc({ done, crowns, zhuyin, toggleZhuyin, onCover, onOpen }: {
  done: Set<string>; crowns: Set<string>; zhuyin: boolean; toggleZhuyin: () => void; onCover: () => void; onOpen: (id: string) => void;
}) {
  const n = OPEN.filter((l) => done.has(l.id)).length;
  const say = n === 0 ? '點亮粉紅色的那一課，開始吧！' : n < OPEN.length ? '太棒了，繼續拿星星！' : '全部完成！下一章還在製作中。';
  let page = 3;
  /* 回到目錄時停在下一個還沒完成的課，不用每次從頭捲 */
  const next = OPEN.find((l) => !done.has(l.id))?.id;
  const nextRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const item = nextRef.current;
    const list = item?.closest<HTMLElement>('.toc');
    if (!item || !list || next === OPEN[0].id) return;
    /* 只捲清單本身；scrollIntoView 會連外框一起捲，頂欄會不見 */
    list.style.scrollBehavior = 'auto';
    list.scrollTop += item.getBoundingClientRect().top - list.getBoundingClientRect().top - (list.clientHeight - item.clientHeight) / 2;
    list.style.scrollBehavior = '';
  }, []);
  return (
    <section className="page in" id="toc" aria-labelledby="t-toc">
      <div className="head">
        <img className="mark" src={`${import.meta.env.BASE_URL}logo-mark.png`} alt="SSC Academy" />
        <h2 id="t-toc" tabIndex={-1} data-title="目錄"><Z>目錄</Z><small>CONTENTS</small></h2>
        <ZhuyinButton on={zhuyin} toggle={toggleZhuyin} />
        <button className="btn" type="button" onClick={onCover}><Home /><Z>封面</Z></button>
      </div>
      <div className="prog">
        <span className="art" dangerouslySetInnerHTML={{ __html: mascot(false, MOUTH.a, 'mini') }} />
        <div>
          <div className="stars"><Star /><span>{n} / {OPEN.length}</span></div>
          <p><Z>{say}</Z></p>
          <p style={{ fontSize: '.9rem', color: 'var(--mut)', fontWeight: 600 }}><Z>{`全書 ${TOTAL} 課，已開放 ${OPEN.length} 課，持續新增中`}</Z></p>
        </div>
      </div>
      <div className="toc">
        {CHAPTERS.map((ch, ci) => (
          <section key={ch.title} className="ch" style={{ '--cc': `var(--c${ci % 6})` } as CSSProperties}>
            <h3><span className="num">{ci + 1}</span><span><Z>{ch.title}</Z> <small>{ch.en}</small></span></h3>
            <ul>
              {ch.lessons.map((l) => {
                const open = !!l.id;
                const finished = !!l.id && done.has(l.id);
                return (
                  <li key={l.chip + l.name}>
                    <button type="button" ref={l.id === next ? nextRef : undefined} className={`les${open ? ' open' : ''}${finished ? ' done' : ''}`} disabled={!open} onClick={() => l.id && onOpen(l.id)}>
                      <span className="chip">{l.chip}</span>
                      <span className="nm"><Z>{l.name}</Z>{l.sound && <> <i>{l.sound}</i></>}</span>
                      <span className="dots" />
                      <span className="pg">p.{page++}</span>
                      {l.id && crowns.has(l.id) && <span className="crown"><Crown /><span className="sr">進階挑戰過關</span></span>}
                      <span className="st">
                        {finished ? <><Star /><span className="sr">已完成</span></> : open ? <><Play /><span className="sr">開始</span></> : <><Lock /><span className="sr">製作中</span></>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
