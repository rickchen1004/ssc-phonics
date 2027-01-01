import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import type { Plugin } from 'vite';

/** 打包完產生 sw.js：列出 dist 裡所有檔案，版本號取自內容，任何檔案改了手機就會重新下載 */
export function offline(): Plugin {
  let out = 'dist';
  return {
    name: 'offline',
    apply: 'build',
    configResolved(config) { out = join(config.root, config.build.outDir); },
    closeBundle() {
      const walk = (dir: string): string[] => readdirSync(dir).flatMap((f) => {
        const p = join(dir, f);
        return statSync(p).isDirectory() ? walk(p) : [p];
      });
      const files = walk(out).filter((p) => !p.endsWith('sw.js') && !p.endsWith('.DS_Store')).sort();
      const hash = createHash('sha256');
      for (const p of files) hash.update(relative(out, p)).update(readFileSync(p));
      const list = ['./', ...files.map((p) => './' + relative(out, p).split('\\').join('/'))];
      const source = readFileSync(new URL('./sw-template.js', import.meta.url), 'utf8');
      writeFileSync(join(out, 'sw.js'), source
        .replace('__VERSION__', hash.digest('hex').slice(0, 12))
        .replace('__FILES__', JSON.stringify(list)));
    },
  };
}
