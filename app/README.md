# 自然發音拼拼書

封面、目錄、短母音與長母音共 12 課。

- `npm run dev`：開發（同一個 Wi-Fi 的手機可連）
- `npm run build && npm run preview`：正式版本預覽（port 4173）
- `npm run check`：檢查單字資料和音檔對得上（build 會自動跑）
- `npm run zhuyin`：改了中文後重做注音表
- `node scripts/site.mjs`、`node scripts/long-mix.mjs`、`node scripts/advanced.mjs`：預覽開著時的自動檢查
- `node scripts/quiz.mjs`：檢查出題（組成、不重複、機率平均）

## 離線使用

打包時 `offline-plugin.ts` 用 `sw-template.js` 產生 `dist/sw.js`，把整個網站（含音檔）存到手機。只在 https 或 localhost 生效。內容有改時版本號會變，手機下次連網開啟後重新下載。

## 改內容

正本在這個資料夾：單字在 `src/data/<課>.json`，音檔在 `public/audio/`。舊版 HTML 已刪除，需要時看 git 標籤 `legacy-final`。

加一個字到某課：

1. 在 `src/data/<課>.json` 的 `words` 加一筆（`word`、`zh`、`emoji`、`phon`、`parts`、`audio`，要自繪圖示再加 `svg`，圖示畫在 `tools/icons/icons.py`）。長母音課另外寫進 `pat`。
2. 產生音檔：`~/tts-kokoro/.venv/bin/python ../tools/audio/gen_audio_a.py <課> <字>`，再照音檔規則檢查字首。
3. 要放進大挑戰就在 `short-mix.json`／`long-mix.json` 的 `words`、`vowelOf` 寫上這個字。
4. `npm run zhuyin && npm run build`。
