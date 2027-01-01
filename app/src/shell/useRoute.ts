import { useEffect, useState } from 'react';
import { OPEN } from '../data/chapters';

export type Route = { page: 'cover' } | { page: 'toc' } | { page: 'lesson'; id: string };

/** 網址沿用舊版：#cover、#toc、#lesson/short-a */
function parse(hash: string): Route {
  const [page, id] = hash.slice(1).split('/');
  if (page === 'toc') return { page: 'toc' };
  if (page === 'lesson') return OPEN.some((l) => l.id === id) ? { page: 'lesson', id } : { page: 'toc' };
  return { page: 'cover' };
}

export function useRoute() {
  const [route, setRoute] = useState(() => parse(location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parse(location.hash));
    addEventListener('hashchange', onChange);
    return () => removeEventListener('hashchange', onChange);
  }, []);
  return [route, (hash: string) => { location.hash = hash; }] as const;
}
