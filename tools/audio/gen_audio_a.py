"""照 reference/audio-build.md 的 c.py 重現 a 課做法。
用法：python gen_audio_a.py 課 word1 word2 ...　（寫進 app/public/audio/課/字.mp3）
已經有的音檔不覆寫（可能修過雜音），要重做加 --force。
kokoro-onnx + af_heart + 速度 0.85，輸入「Listen. ... 單字.」的音標，只剪出最後一段停頓後的單字。
不做音量調整、不剪雜音。"""
import sys, os, json, base64
import numpy as np
import lameenc
from kokoro_onnx import Kokoro

MODEL = os.path.expanduser('~/tts-kokoro')
_k = None


def engine():
    global _k
    _k = _k or Kokoro(f'{MODEL}/kokoro-v1.0.onnx', f'{MODEL}/voices-v1.0.bin')
    return _k


def make(w, speed=0.85, min_gap=20):
    """回傳 (波形, 取樣率, 單字片段秒數)；找不到停頓回傳 None。"""
    k = engine()
    ph = k.tokenizer.phonemize('Listen.', 'en-us') + ' ... ' + k.tokenizer.phonemize(w + '.', 'en-us')
    s, r = k.create(ph, voice='af_heart', speed=speed, is_phonemes=True, trim=False)
    n = r // 100
    loud = np.array([np.abs(s[i:i+n]).max() for i in range(0, len(s)-n, n)]) > 0.015
    idx = np.flatnonzero(loud)
    gaps = [(idx[i], idx[i+1]) for i in range(len(idx)-1) if idx[i+1]-idx[i] >= min_gap]
    if not gaps:
        return None
    a = max(0, (gaps[-1][1]-3)*n)
    b = min(len(s), (idx[-1]+8)*n)
    x = s[a:b].copy()
    f = r // 100
    x[:f] *= np.linspace(0, 1, f)
    x[-f:] *= np.linspace(1, 0, f)
    return np.concatenate([np.zeros(r//5), x, np.zeros(r//5)]), r, (b-a)/r


def mp3(x, r):
    enc = lameenc.Encoder()
    enc.set_bit_rate(64); enc.set_in_sample_rate(r); enc.set_channels(1); enc.set_quality(2)
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()
    return base64.b64encode(enc.encode(pcm) + enc.flush()).decode()


if __name__ == '__main__':
    from appdata import APP, lesson_id
    args = [a for a in sys.argv[1:] if a != '--force']
    out = APP / 'public/audio' / lesson_id(args[0])
    out.mkdir(parents=True, exist_ok=True)
    done, fail = 0, []
    for w in args[1:]:
        path = out / f'{w}.mp3'
        if path.exists() and '--force' not in sys.argv:
            print(f'{w} 已經有音檔，略過（要重做加 --force）'); continue
        for sp in (0.85, 0.83, 0.87, 0.8, 0.9, 0.78, 0.75, 0.95, 0.82, 0.88, 0.92, 1.0):   # 找不到停頓時換鄰近速度
            res = make(w, sp)
            if res is not None:
                if sp != 0.85:
                    print(f'{w} 改用速度 {sp}')
                break
        if res is None:                                  # 最後手段：停頓門檻放寬到 100ms
            res = make(w, 0.85, 10)
            if res is not None:
                print(f'{w} 放寬停頓門檻')
        if res is None:
            fail.append(w); continue
        x, r, sec = res
        path.write_bytes(base64.b64decode(mp3(x, r)))
        done += 1
        print(f'{w} {sec:.2f}s', flush=True)
    print('寫入', done, '個；失敗', fail)
