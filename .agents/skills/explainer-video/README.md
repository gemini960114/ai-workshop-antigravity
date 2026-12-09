# explainer-video — 安裝與環境說明

這是本專案的 local skill（位於 `.claude/skills/explainer-video/`），在此專案目錄開啟 Claude Code 即可使用：
直接說「把這份簡報做成介紹影片」「這支影片配中文」，或輸入 `/explainer-video`。

流程：旁白稿 → Gemini TTS 整稿一次生成（預設聲音 Kira）→ 切段與逐段校對 → Remotion 動畫 → 輸出 → 混音（低通 + 響度正規化）→ SRT 字幕。

---

## 1. 需要安裝的套件

| 類別 | 套件 | 版本 | 用途 | 本機目前狀態 |
|---|---|---|---|---|
| 系統 | **Node.js** + npm | Node ≥ 20.19（或 ≥ 22.13） | 執行 Remotion | v20.19.2 ✓ |
| 系統 | **ffmpeg / ffprobe** | ≥ 6（建議 7） | 切片段、測長度、找停頓、混音、響度正規化 | 7.0.2 static ✓ |
| 系統 | **uv** | 任意新版 | 建立 Python 3.11 虛擬環境 | 0.12.17 ✓ |
| 系統 | **Python** | ≥ 3.10（用 uv 安裝 3.11） | 執行 `scripts/` | 系統 3.9 不夠，需 3.11 venv |
| Python | `google-genai` | ≥ 2.0 | Gemini TTS（`SpeechMetadata` 需 2.x）與轉寫校對 | 見下方安裝 |
| Python | `numpy` | ≥ 1.24 | 切段、爆音偵測、音高與音訊檢查 | 見下方安裝 |
| Python（選用） | `fonttools`、`brotli` | 最新 | 畫面上有中文時，裁切中文字型 | 見下方安裝 |
| npm（範本內） | `remotion`、`@remotion/cli`、`@remotion/media`、`@remotion/google-fonts` | 4.0.540（全部同版本） | 動畫與輸出；Inter / IBM Plex Mono / Caveat 字型 | 每個影片專案 `npm i` |
| npm（範本內） | `react`、`react-dom`、`typescript` | 範本 package.json 所列 | — | 同上 |
| 字型（選用） | Noto Sans TC（`NotoSansTC-Regular.ttf`，可變字重） | — | 中文畫面文字 | `~/.local/share/fonts/` ✓ |
| 選用工具 | poppler（`pdftoppm`） | — | PDF 頁面轉圖片 | `/work/c00cjz00/tools/bin` ✓ |

Remotion 第一次輸出時會自動下載 Chrome Headless Shell，不需手動安裝。

## 2. 安裝步驟

```bash
# (1) Python 3.11 虛擬環境（放在暫存目錄，不要放進 repo）
uv venv -p 3.11 /path/to/scratch/venv311
VIRTUAL_ENV=/path/to/scratch/venv311 uv pip install -r .claude/skills/explainer-video/requirements.txt

# (2) 每個影片專案：從範本複製後安裝 Remotion
cp -r .claude/skills/explainer-video/assets/template youtube/<name>-video
cd youtube/<name>-video && npm i

# (3) 確認
node node_modules/@remotion/cli/remotion-cli.js versions
/path/to/scratch/venv311/bin/python -c "from google.genai import types; print(hasattr(types, 'SpeechMetadata'))"   # 應印出 True
ffmpeg -version | head -1
```

## 3. API key

- 把 Gemini API key 放在 repo 根目錄的 `apikey` 檔（單行）。**確認 `.gitignore` 有 `apikey`**（本專案已有）。
- 只在執行當下讀入環境變數，不印出、不寫進任何檔案或 commit：
  ```bash
  GEMINI_API_KEY="$(tr -d '\r\n ' < apikey)" /path/to/venv311/bin/python .claude/skills/explainer-video/scripts/tts_full.py ...
  ```
- 完成後用 grep 檢查所有產出檔案中沒有 key（SKILL.md 第 6 步）。
- 使用模型：TTS `gemini-3.8-flash-tts`，轉寫校對 `gemini-3.8-flash`。

## 4. 本機環境的已知限制（skill 已處理）

| 問題 | 原因 | 處理方式 |
|---|---|---|
| `npx remotion` 出現 Permission denied | `node_modules/.bin/*` 沒有執行權限 | 一律用 `node node_modules/@remotion/cli/remotion-cli.js …`、`node node_modules/typescript/bin/tsc` |
| 影片片段無法輸出（`GLIBC_2.35 not found`） | 系統 glibc 2.34，Remotion 的影格擷取器需要 2.35 | 原片片段一律用 `scripts/extract_clip.py` 轉成 JPEG 圖片序列，以 `<ClipFrame>` 播放 |
| 沒有 ImageMagick | — | 裁圖、拼圖一律用 ffmpeg（`crop`、`hstack`/`vstack`、`drawgrid`） |
| `while read` 迴圈裡的 ffmpeg 吃掉輸入 | ffmpeg 預設讀 stdin | 一律加 `-nostdin` |
| Python 3.9 只能裝到 google-genai 1.47 | 新版需要 Python ≥ 3.10 | 用 uv 建立 3.11 venv |

## 5. 目錄結構

```
explainer-video/
├── SKILL.md              # 流程與問答（Claude 讀的主檔）
├── README.md             # 本說明（安裝與環境）
├── requirements.txt      # Python 套件
├── references/           # 聲音目錄、風格與轉場、TTS 流程、Remotion 注意事項、字幕與 YouTube
├── scripts/              # tts_full / split_full / qa_pieces / hf_bursts / declick / voice_samples /
│                         # extract_clip / phrases / build_segments_final / make_srt_plain / make_srt_zh /
│                         # subset_font / build_vo_track / finalize.sh / check_audio
└── assets/template/      # Remotion 專案範本（4 種主題、5 種轉場、時間對齊、片段播放、章節列、示範場景）
```

## 6. 預設值（可在問答中更改）

聲音 Kira（Cool and confident · 中音）；冷靜自信的主持人風格；整稿一次生成；主題 `broadcast`、轉場 `fade`；
1920×1080、30 fps、H.264 CRF 18、AAC 192k、−16 LUFS、10 kHz 低通；英文字幕每行 ≤ 42 字元、中文每行 ≤ 20 字；
每次輸出新版本號，不覆寫舊檔。
