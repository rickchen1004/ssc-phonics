"""列出某字開頭每 10ms 的時間、音量(%)、頻譜重心(Hz)。
用法：python onset.py 課 字 [字 ...]　例：python onset.py long-a rain（短母音課可只寫 e）"""
import sys
import numpy as np
from appdata import load, mp3_path

for word in sys.argv[2:]:
    pcm, rate = load(mp3_path(sys.argv[1], word))
    x = pcm / 32768
    h = rate // 100
    e = np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0, len(x)-h, h)])
    start = np.where(e > .01 * e.max())[0][0]
    print(word, f'總長 {len(x)/rate:.2f}s')
    for i in range(start, min(start + 30, len(e))):
        seg = x[i*h:i*h+h] * np.hanning(h)
        S = np.abs(np.fft.rfft(seg, 1024)); fr = np.fft.rfftfreq(1024, 1/rate)
        print(f'  {i*0.01:.2f}s  vol {e[i]/e.max()*100:3.0f}  centroid {(S*fr).sum()/max(S.sum(),1e-9):5.0f}')
