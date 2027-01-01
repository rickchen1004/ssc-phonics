import { useEffect, useRef, useState } from 'react';
import { Z } from '../components/Z';
import { ArrowRight } from './icons';
import { mascot, MOUTH } from './mascot';
import { ZhuyinButton } from './ZhuyinButton';

const VOWELS = [['a', '#eedcb4', '[æ]'], ['e', '#bccba6', '[ɛ]'], ['i', '#d3c3ae', '[ɪ]'], ['o', '#e5bd8e', '[ɑ]'], ['u', '#abc3b8', '[ʌ]']];

export function Cover({ zhuyin, toggleZhuyin, onStart }: { zhuyin: boolean; toggleZhuyin: () => void; onStart: () => void }) {
  const [shown, setShown] = useState('a');
  /* hop 每次加一，讓同一顆按鈕能重播跳動 */
  const [hop, setHop] = useState({ vowel: '', n: 0 });
  const turn = useRef(0);
  const holdUntil = useRef(0);

  const bounce = (v: string) => { setShown(v); setHop((h) => ({ vowel: v, n: h.n + 1 })); };

  const tap = (i: number) => {
    turn.current = i + 1;
    holdUntil.current = Date.now() + 2500; // 暫停輪播，讓嘴型停住
    bounce(VOWELS[i][0]);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      if (document.hidden || Date.now() < holdUntil.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      bounce(VOWELS[turn.current++ % VOWELS.length][0]);
    }, 800);
    return () => clearInterval(timer);
  }, []);

  /* 4 秒沒動靜回到 a */
  useEffect(() => {
    const timer = setTimeout(() => setShown('a'), 4000);
    return () => clearTimeout(timer);
  }, [hop]);

  const sound = VOWELS.find((v) => v[0] === shown)![2];

  return (
    <section className="page in" id="cover" aria-labelledby="t-cover">
      <ZhuyinButton on={zhuyin} toggle={toggleZhuyin} />
      <img className="logo" src={`${import.meta.env.BASE_URL}logo-logo.png`} alt="SSC Academy" />
      <span className="tag"><Z>國小・國中　自己就能練習</Z></span>
      <div className="hero">
        <span className="say" aria-hidden="true">{sound}~</span>
        <span className="art" dangerouslySetInnerHTML={{ __html: mascot(true, MOUTH[shown]) }} />
      </div>
      <div>
        <h1 id="t-cover" tabIndex={-1}><Z>自然發音</Z><b><Z>拼拼書</Z></b></h1>
        <p className="sub">Phonics Book</p>
      </div>
      <div className="vow" role="group" aria-label="五個母音，點一點會跳">
        {VOWELS.map(([v, bg], i) => (
          <button key={hop.vowel === v ? `${v}${hop.n}` : v} type="button" className={hop.vowel === v ? 'hop' : undefined}
            style={{ background: bg }} aria-label={`母音 ${v}`} onClick={() => tap(i)}>{v}</button>
        ))}
      </div>
      <button className="btn hot big" type="button" onClick={onStart}><Z>翻開來玩！</Z><ArrowRight /></button>
    </section>
  );
}
