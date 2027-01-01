"""單字開頭後製（reference/audio-build.md 第 6 節）：某時間點前靜音，再淡入。
用法：python fix_onset.py 課 單字 靜音到秒數 淡入秒數　例：python fix_onset.py short-e hen 0.265 0.05
每個字只能套用一次；要改剪點先從備份還原。"""
import sys
import numpy as np
from appdata import load, mp3_path, save

path = mp3_path(sys.argv[1], sys.argv[2])
t, d = float(sys.argv[3]), float(sys.argv[4])
pcm, rate = load(path)
save(path, pcm * np.clip((np.arange(len(pcm)) / rate - t) / d, 0, 1), rate)
print('已修正字首', sys.argv[2])
