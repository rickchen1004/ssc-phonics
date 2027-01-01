# 音檔工具

規則見 `.kiro/steering/audio-generation.md`，做法來源 `reference/audio-build.md`。
正本是 `app/public/audio/` 的 MP3。覆寫前會自動備份到 `~/tts-kokoro/backup/app-audio/`。

環境（只需建一次，裝在專案外）：

```bash
uv venv --python 3.11 ~/tts-kokoro/.venv
uv pip install --python ~/tts-kokoro/.venv/bin/python kokoro-onnx soundfile lameenc pypinyin
cd ~/tts-kokoro
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
curl -sSfLO $B/kokoro-v1.0.onnx && curl -sSfLO $B/voices-v1.0.bin
```

用法（`P=~/tts-kokoro/.venv/bin/python`）：

```bash
$P tools/audio/gen_audio_a.py short-e bed pen   # 產生
$P tools/audio/onset.py long-a rain             # 看字首波形
$P tools/audio/fix_onset.py long-a rain 0.345 0.025
$P tools/audio/fix_tail.py long-u tube 0.735 0.025
```
