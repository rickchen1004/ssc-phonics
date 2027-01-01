import type { ReactNode } from 'react';
import { MASCOT, SPEAKER, STAR } from '../components/art';
import { Z } from '../components/Z';
import { findWord, tile, type Lesson, type Word } from '../lib/lesson';

export function Red({ w }: { w: Word }) {
  const [a, v, c, e] = w.parts;
  return <>{a}<b>{v}</b>{c}{e && <i>{e}</i>}</>;
}

export function Picture({ w }: { w: Word }) {
  return w.svg ? <span className="art" dangerouslySetInnerHTML={{ __html: w.svg }} /> : <>{w.emoji}</>;
}

export function SayButton({ onClick }: { onClick: () => void }) {
  return <button type="button" className="go say" aria-label="再聽一次" onClick={onClick}>{SPEAKER}</button>;
}

export const longClass = (w: string) => (w.length > 5 ? 'word long' : 'word');

export function WordCard({ lesson, word, right, children }: { lesson: Lesson; word: string; right?: boolean; children?: ReactNode }) {
  const w = findWord(lesson, word);
  return (
    <div className={`card pop${right ? ' yes' : ''}`}>
      <div className="pic"><Picture w={w} /></div>
      <div className={longClass(word)}><Red w={w} /></div>
      <div className="kk">[{w.phon}]　<Z>{w.zh}</Z></div>
      {children}
    </div>
  );
}

/** 資料裡的簡單標記：只認得 <b> 和 <br> */
export function Rich({ html }: { html: string }) {
  return (
    <>
      {html.split(/(<br>|<b>.*?<\/b>)/).map((part, i) => {
        if (part === '<br>') return <br key={i} />;
        if (part.startsWith('<b>')) return <b key={i}><Z>{part.slice(3, -4)}</Z></b>;
        return <Z key={i}>{part}</Z>;
      })}
    </>
  );
}

export function Coach({ html }: { html: string }) {
  return <div className="coach">{MASCOT}<div className="bubble"><Rich html={html} /></div></div>;
}

export function Tile({ w, on, color, onClick, big, sub }: {
  w: Word; on: boolean; color: number; onClick: () => void; big: ReactNode; sub: ReactNode;
}) {
  return (
    <button type="button" className={`tile${on ? ' on' : ''}`} style={tile(color)} onClick={onClick}>
      <span className="em"><Picture w={w} /></span>
      <span className="en">{big}</span>
      {sub}
      {SPEAKER}
    </button>
  );
}

export function NextButton({ className, onClick, children }: { className: string; onClick: () => void; children: string }) {
  return <button type="button" className={className} onClick={onClick}><Z>{children}</Z></button>;
}

export function Stars({ no, got }: { no: number; got: boolean[] }) {
  return (
    <div className="stars" role="img" aria-label={`第 ${Math.min(no + 1, 5)} 題，共 5 題，拿到 ${got.filter(Boolean).length} 顆星`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className={`${got[i] ? 'got' : ''}${i === no ? ' now' : ''}`}><path d={STAR} /></svg>
      ))}
    </div>
  );
}
