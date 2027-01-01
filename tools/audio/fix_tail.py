"""單字結尾後製：在淡出秒數內淡到 0，指定時間點之後靜音。
用法：python fix_tail.py 課 單字 靜音起點秒數 淡出秒數　例：python fix_tail.py long-u tube 0.735 0.025
每個字只能套用一次；要改剪點先從備份還原。"""
import sys
import numpy as np
from appdata import load, mp3_path, save

path = mp3_path(sys.argv[1], sys.argv[2])
t, d = float(sys.argv[3]), float(sys.argv[4])
pcm, rate = load(path)
save(path, pcm * np.clip((t - np.arange(len(pcm)) / rate) / d, 0, 1), rate)
print('已修正字尾', sys.argv[2])
