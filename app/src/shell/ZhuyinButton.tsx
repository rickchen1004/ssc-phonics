import { Z } from '../components/Z';

export function ZhuyinButton({ on, toggle }: { on: boolean; toggle: () => void }) {
  return <button className="btn zybtn" type="button" aria-pressed={on} aria-label="顯示注音" onClick={toggle}><Z>注音</Z></button>;
}
