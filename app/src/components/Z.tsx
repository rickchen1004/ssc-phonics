import table from '../data/zhuyin.json';

const map = table as Record<string, string[]>;
const chars: Record<string, string> = {};
for (const [run, z] of Object.entries(map)) [...run].forEach((c, i) => { chars[c] ??= z[i]; });

function Char({ c, z }: { c: string; z: string }) {
  const light = z.includes('˙');
  const tone = z.match(/[ˊˇˋ]/)?.[0];
  const body = [...z.replace(/[˙ˊˇˋ]/g, '')];
  return (
    <span className="zy">
      {c}
      <zy-z aria-hidden="true">
        {light && <zy-s class="dot">˙</zy-s>}
        {body.map((b, i) => (
          <zy-s key={i}>{b}{tone && i === body.length - 1 && <zy-t>{tone}</zy-t>}</zy-s>
        ))}
      </zy-z>
    </span>
  );
}

/** 顯示中文，開啟注音時在字右側直排注音。 */
export function Z({ children }: { children: string }) {
  const parts = children.split(/([\u4e00-\u9fff]+)/);
  return (
    <span className="zyw">
      {parts.map((part, i) => {
        if (i % 2 === 0) return part;
        const z = map[part];
        return [...part].map((c, k) => {
          const reading = z?.[k] ?? chars[c];
          return reading ? <Char key={`${i}-${k}`} c={c} z={reading} /> : c;
        });
      })}
    </span>
  );
}
