"""音檔工具共用：以 app/ 的單字資料和 MP3 為正本。"""
import json, os, shutil, subprocess, tempfile, time, wave
from pathlib import Path
import numpy as np

APP = Path(os.environ.get('PHONICS_APP', Path(__file__).resolve().parents[2] / 'app'))
BACKUP = Path.home() / 'tts-kokoro/backup/app-audio'


def lesson_id(name):
    return name if '-' in name else f'short-{name}'


def mp3_path(lesson, word):
    data = json.loads((APP / f'src/data/{lesson_id(lesson)}.json').read_text())
    for w in data['words']:
        if isinstance(w, dict) and w['word'] == word:
            return APP / 'public/audio' / w['audio']
    raise SystemExit(f'{lesson} 沒有 {word}（大挑戰的字請寫它所屬的課）')


def load(path):
    """回傳 (int16 波形, 取樣率)。macOS 用 afconvert 解碼。"""
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16', str(path), f'{tmp}/s.wav'], check=True)
        f = wave.open(f'{tmp}/s.wav')
        return np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16), f.getframerate()


def save(path, samples, rate):
    """覆寫前先備份。"""
    import lameenc
    dest = BACKUP / time.strftime('%Y%m%d-%H%M%S') / path.parent.name
    dest.mkdir(parents=True, exist_ok=True)
    shutil.copy2(path, dest / path.name)
    enc = lameenc.Encoder()
    enc.set_bit_rate(64); enc.set_in_sample_rate(rate); enc.set_channels(1); enc.set_quality(2)
    path.write_bytes(enc.encode(np.clip(samples, -32768, 32767).astype(np.int16).tobytes()) + enc.flush())
    print('備份在', dest / path.name)
