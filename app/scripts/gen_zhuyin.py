"""掃描 app/src 的中文產生注音表。改了中文後重跑：npm run zhuyin
讀音由 pypinyin 產生，台灣讀音與多音字寫在 zhuyin_fixes.py。用法加 list 只列出來校對。"""
import json, re, sys
from pathlib import Path

from pypinyin import Style, pinyin

from zhuyin_fixes import FIX

APP = Path(__file__).resolve().parents[1]


def zhuyin(run):
    z = [p[0] for p in pinyin(run, style=Style.BOPOMOFO)]
    for word, fix in FIX.items():
        for m in re.finditer(word, run):
            z[m.start():m.end()] = fix.split()
    return z


runs = {}
for f in sorted((APP / 'src').rglob('*')):
    if f.suffix in {'.ts', '.tsx', '.json'} and f.name != 'zhuyin.json':
        for r in re.findall(r'[\u4e00-\u9fff]+', f.read_text()):
            runs.setdefault(r, zhuyin(r))
if sys.argv[1:] == ['list']:
    print('  '.join(f'{r}[{" ".join(z)}]' for r, z in runs.items()))
else:
    (APP / 'src/data/zhuyin.json').write_text(json.dumps(runs, ensure_ascii=False) + '\n')
    print(len(runs), 'runs')
