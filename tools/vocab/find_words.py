"""用法：python find_words.py 母音或拼法 [--other]
從基本 1,200 字找出含該拼法的字；加 --other 也列出其他常用 800 字（備用）。
例：python find_words.py e   → 三字母 CVC 短母音 e 候選
    python find_words.py ee  → 含 ee 的字
標 (括號) 的字只出現在字表的括號裡（例如 do (does, did, done) 的 did），
多半是變化形，依選字規則不使用；同義詞（例如 bicycle (bike) 的 bike）要個別判斷。"""
import json, re, sys
v = json.load(open(__file__.rsplit('/', 1)[0] + '/vocab2000.json'))
key = sys.argv[1]
C = 'bcdfghjklmnpqrstvwxyz'
pat = re.compile(rf'^[{C}]{key}[{C}]$') if len(key) == 1 else re.compile(re.escape(key))
for name in ['basic_1200'] + (['other_800'] if '--other' in sys.argv else []):
    paren = set(v.get(name + '_in_parens', []))
    ws = sorted({w.lower() for w in v[name] if ' ' not in w and pat.search(w.lower())})
    shown = [w + ('(括號)' if w in paren else '') for w in ws]
    print(f'{name} ({len(ws)}):', ', '.join(shown))
print('注意：拼法符合不代表發音符合（例如 few、key 不是短 e），要逐字確認。')
