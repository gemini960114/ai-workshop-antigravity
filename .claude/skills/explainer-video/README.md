# explainer-video — 安裝與環境說明

這是一個 project skill。在含有 `.claude/skills/explainer-video/`（Claude Code）或 `.agents/skills/explainer-video/`（Antigravity）的
專案中開啟 agent 即可使用。直接說「把這份簡報做成介紹影片」「這支影片配中文」，或輸入 `/explainer-video`。

流程：旁白稿 → Gemini TTS 整稿一次生成（預設聲音 Kira）→ 切段與逐段校對 → Remotion 動畫 → 輸出 → 混音（低通 + 響度正規化）→ SRT 字幕。

這個 skill 不綁定特定機器或目錄：

- 腳本一律用 `<SKILL_DIR>/scripts/run.sh` 執行，可以在任何工作目錄下跑。
- venv 和暫存檔放在 `$EXPLAINER_WORK`。
- 影片專案放在使用者指定的位置。

`<SKILL_DIR>` 指的是本 skill 所在的目錄：Claude Code 是 `.claude/skills/explainer-video`，Antigravity 是 `.agents/skills/explainer-video`。

---

## 1. 相依套件

完整清單（版本、用途、安裝方式）見 **[DEPENDENCIES.md](DEPENDENCIES.md)**。重點如下：

- **必要**：Node.js（`^20.19` / `^22.13` / `≥ 24`）、ffmpeg / ffprobe ≥ 6、uv、Gemini API key
- **Python**（[`requirements.txt`](requirements.txt)）：`google-genai>=2,<3`、`numpy`，以及選用的 `fonttools`、`brotli`
- **npm**（[`assets/template/package.json`](assets/template/package.json)）：Remotion 4.0.540 全家、React 19、TypeScript 5.9
- **選用**：poppler（PDF）、LibreOffice（PPTX）、Noto Sans TC 字型（畫面上有中文時）

## 2. 安裝步驟

```bash
# (0) 選用：把 venv 和暫存檔放到大容量磁碟（預設 ~/.cache/explainer-video）
export EXPLAINER_WORK=/path/to/big/disk/explainer-video      # 建議寫進 ~/.bashrc

# (1) API key：複製範本後，自己用編輯器填入 GEMINI_API_KEY
cp <SKILL_DIR>/.env.example .env

# (2) 檢查工具，並建立（或重用）Python 3.11 venv、安裝 requirements.txt。可重複執行
<SKILL_DIR>/scripts/setup.sh

# (3) 每個影片專案：複製範本後安裝 Remotion
cp -r <SKILL_DIR>/assets/template <影片專案目錄>
cd <影片專案目錄> && npm i
node node_modules/@remotion/cli/remotion-cli.js versions

# (4) 執行腳本（自動使用 venv，需要時自動帶入 API key）
<SKILL_DIR>/scripts/run.sh tts_full.py segments.json "$EXPLAINER_WORK/<name>/takes" --style "..." --takes 3
```

## 3. API key

- **建議用 `.env`**：把 skill 附的 [`.env.example`](.env.example) 複製成 repo 根目錄（或目前目錄）的 `.env`，
  填入 `GEMINI_API_KEY=你的金鑰`：
  ```bash
  cp <SKILL_DIR>/.env.example .env     # repo 已有 .env.example 的話，用 cp .env.example .env
  ```
  **`.gitignore` 必須有 `.env`**（`setup.sh` 會檢查）。`.env.example` 會 commit，只能留空，不要填真的金鑰。
- `run.sh` 依序尋找（實作見 `scripts/key.sh`）：`$GEMINI_API_KEY` → `$EXPLAINER_APIKEY_FILE` → `./.env`
  → `<git 根目錄>/.env` → `./apikey`、`<git 根目錄>/apikey`（舊的一行式檔案，仍然支援）→ `~/.config/explainer-video/.env`。
- `.env` 只會被解析 `GEMINI_API_KEY=` 這一行，不會被當成 shell 腳本執行；值可以加引號，也可以在後面寫 `# 註解`。
- key 只會傳給子程序，不印出、不寫進任何檔案或 commit。完成後要用 grep 檢查所有產出檔案中沒有 key（SKILL.md 第 6 步）。
- 使用模型：TTS 用 `gemini-3.8-flash-tts`，轉寫校對用 `gemini-3.8-flash`。

## 4. 已知環境問題（遇到時的處理方式）

| 症狀 | 原因 | 處理方式 |
|---|---|---|
| `npx remotion` 出現 Permission denied | `node_modules/.bin/*` 沒有執行權限（某些檔案系統或 ACL） | 改用 `node node_modules/@remotion/cli/remotion-cli.js …`、`node node_modules/typescript/bin/tsc` |
| 影片片段無法輸出（`GLIBC_2.35 not found`） | 系統 glibc < 2.35，Remotion 的影格擷取器需要 2.35（`setup.sh` 會顯示 glibc 版本） | 原片片段用 `scripts/extract_clip.py` 轉成 JPEG 圖片序列，以 `<ClipFrame>` 播放（任何系統都能用，skill 預設就這樣做） |
| Chrome Headless Shell 啟動失敗 | Linux 缺系統函式庫 | 依錯誤訊息補裝（例如 `libnss3`、`libgbm1`、`libasound2`） |
| 沒有 ImageMagick | — | 裁圖、拼圖一律用 ffmpeg（`crop`、`hstack` / `vstack`、`drawgrid`） |
| `while read` 迴圈裡的 ffmpeg 吃掉輸入 | ffmpeg 預設讀 stdin | 一律加 `-nostdin` |
| 系統 Python 3.9 只能裝到 google-genai 1.47 | 新版需要 Python ≥ 3.10 | `setup.sh` 用 uv 建立 3.11 venv |
| 中文字變成方塊 | 找不到 Noto Sans TC | 安裝字型，或設定 `EXPLAINER_CJK_FONT`（見 DEPENDENCIES.md） |

## 5. 目錄結構

```
explainer-video/
├── SKILL.md              # 流程與問答（agent 讀的主檔）
├── README.md             # 本說明（安裝與環境）
├── DEPENDENCIES.md       # 完整相依套件清單
├── .env.example          # API key 範本（複製成 .env 後填入）
├── requirements.txt      # Python 套件
├── references/           # 聲音目錄、風格與轉場、TTS 流程、Remotion 注意事項、字幕與 YouTube
├── scripts/              # setup.sh（檢查與 venv）/ run.sh（執行入口）/
│                         # key.sh（找 API key）/ scan_key.sh（檢查有沒有外洩）/
│                         # tts_full / split_full / qa_pieces / hf_bursts / declick / voice_samples /
│                         # extract_clip / phrases / build_segments_final / make_srt_plain / make_srt_zh /
│                         # subset_font / build_vo_track / finalize.sh / check_audio
└── assets/template/      # Remotion 專案範本（4 種主題、5 種轉場、時間對齊、片段播放、章節列、示範場景）
```

## 6. 預設值（可在問答中更改）

- 聲音 Kira（Cool and confident · 中音），冷靜自信的主持人風格，整稿一次生成
- 主題 `broadcast`、轉場 `fade`
- 1920×1080、30 fps、H.264 CRF 18、AAC 192k、−16 LUFS、10 kHz 低通
- 字幕：英文每行 ≤ 42 字元，中文每行 ≤ 20 字
- 每次輸出新的版本號，不覆寫舊檔
