# explainer-video — 套件相依清單

這份是本 skill 所有相依套件的完整清單，裝好後執行 `scripts/setup.sh` 檢查。
版本以這裡和下面兩個檔案為準：

- Python 套件：[`requirements.txt`](requirements.txt)
- npm 套件：[`assets/template/package.json`](assets/template/package.json)（版本鎖在 `package-lock.json`）

## 1. 系統工具（必要）

| 工具 | 版本 | 用途 | 安裝方式（擇一） |
|---|---|---|---|
| **bash** | ≥ 4 | `run.sh`、`setup.sh`、`finalize.sh` | 系統內建 |
| **Node.js + npm** | `^20.19` 或 `^22.13` 或 `≥ 24`（`package.json` 的 `engines`） | 執行 Remotion | <https://nodejs.org>、`nvm install 22`、`conda install -c conda-forge nodejs` |
| **ffmpeg + ffprobe** | ≥ 6（建議 7；需有 `loudnorm`、`ebur128`、`lowpass`、`silencedetect` 濾鏡） | 切片段、量長度、找停頓、混音、響度正規化、拼圖檢查 | Linux 靜態版 <https://johnvansickle.com/ffmpeg/>、`apt install ffmpeg`、`brew install ffmpeg` |
| **uv** | 任意新版 | 建立 Python 3.11 虛擬環境、安裝套件 | `curl -LsSf https://astral.sh/uv/install.sh \| sh` |
| **Python** | ≥ 3.10（`setup.sh` 用 uv 裝 3.11） | 執行 `scripts/*.py` | 由 uv 自動下載，不需系統 Python |

## 2. Python 套件（`requirements.txt`，裝在 venv）

| 套件 | 版本 | 用途 | 使用的腳本 |
|---|---|---|---|
| `google-genai` | `>=2.0,<3` | Gemini TTS（需要 2.x 才有 `types.SpeechMetadata`）、轉寫校對。3.x 會送出 TTS 端點不接受的欄位，所以設上限 | `tts_full.py`、`voice_samples.py`、`qa_pieces.py` |
| `numpy` | `>=1.24` | 切段、停頓偵測、爆音偵測、音高、音訊檢查 | `split_full.py`、`hf_bursts.py`、`declick.py`、`voice_samples.py`、`build_vo_track.py`、`check_audio.py` 等 |
| `fonttools` | `>=4.50` | 裁切中文字型（只有畫面上有中文時才需要） | `subset_font.py` |
| `brotli` | `>=1.1` | 輸出 woff2 字型 | `subset_font.py` |

其他都是 Python 標準函式庫。
venv 位置：`$EXPLAINER_WORK/venv311`，預設 `~/.cache/explainer-video/venv311`。

## 3. npm 套件（每個影片專案 `npm i` 時安裝）

| 套件 | 版本 | 用途 |
|---|---|---|
| `remotion`、`@remotion/cli` | 4.0.540 | 動畫框架與 CLI（bundle / still / render） |
| `@remotion/media` | 4.0.540 | `<Audio>`、`<Video>` |
| `@remotion/google-fonts` | 4.0.540 | Inter、IBM Plex Mono、Caveat 字型 |
| `react`、`react-dom` | 19.3.1 | — |
| `typescript` | 5.9.3 | 型別檢查（`tsc --noEmit`） |
| `@types/react`、`@types/web` | 19.3.0、0.0.166 | 型別 |
| `eslint`、`@remotion/eslint-config-flat`、`prettier` | 10.12.0、4.0.540、3.8.1 | 程式檢查與格式（選用） |

所有 `@remotion/*` 都必須和 `remotion` 同一個版本。要升級請用 `remotion upgrade`，不要個別改。

## 4. 第一次執行時自動下載

| 項目 | 說明 |
|---|---|
| **Chrome Headless Shell** | Remotion 第一次 still / render 時自動下載，需要網路。Linux 上如果缺系統函式庫（例如 `libnss3`、`libgbm1`、`libasound2`）會無法啟動，請依錯誤訊息補裝 |
| **Google Fonts** | `@remotion/google-fonts` 在 render 時載入字型，需要網路 |

## 5. 選用工具（依素材類型）

| 工具 | 用途 | 安裝方式 |
|---|---|---|
| poppler（`pdftoppm`、`pdfinfo`） | PDF 頁面轉圖片 | `apt install poppler-utils`、`brew install poppler`、`conda install -c conda-forge poppler` |
| LibreOffice（`soffice`） | PPTX 轉 PDF，再轉圖片 | `apt install libreoffice`，或官方 AppImage |
| **Noto Sans TC**（單一字型檔 `.ttf` / `.otf`，例如 `NotoSansTC-[wght].ttf`） | 畫面上的中文字 | 從 <https://fonts.google.com/noto/specimen/Noto+Sans+TC> 下載，放到 `~/.local/share/fonts/` 後執行 `fc-cache -f`；或設定 `EXPLAINER_CJK_FONT=/path/to/font.ttf`。`.ttc` 字型集不支援 |
| fontconfig（`fc-match`） | 自動找中文字型 | 多數 Linux 已內建 |
| git | `run.sh` 會到 git 根目錄找 `.env`；`setup.sh` 會檢查它是否已被 git 忽略 | — |

## 6. 外部服務

| 項目 | 說明 |
|---|---|
| **Gemini API key** | 到 <https://aistudio.google.com/apikey> 申請。把 [`.env.example`](.env.example) 複製成 `.env`，填入 `GEMINI_API_KEY=…`。`run.sh` 依序尋找：`$GEMINI_API_KEY` → `$EXPLAINER_APIKEY_FILE` → `./.env` → `<git 根目錄>/.env` → `apikey`（舊格式）→ `~/.config/explainer-video/.env` |
| 模型 | TTS 用 `gemini-3.8-flash-tts`，轉寫校對用 `gemini-3.8-flash` |
| **Remotion 授權** | 個人、小團隊（≤ 3 人）和非營利單位免費；其他機構使用前請確認授權：<https://remotion.dev/license> |

## 7. 環境變數（全部選用）

| 變數 | 預設 | 用途 |
|---|---|---|
| `EXPLAINER_WORK` | `${XDG_CACHE_HOME:-~/.cache}/explainer-video` | venv、暫存（TTS 候選、bundle、原始 render）。home 空間有限時，請指到大容量磁碟 |
| `EXPLAINER_PYTHON` | `$EXPLAINER_WORK/venv311/bin/python` | 改用其他 Python |
| `EXPLAINER_APIKEY_FILE` | — | 指定 API key 檔案（`.env` 格式或一行式都可以） |
| `EXPLAINER_CJK_FONT` | 自動尋找 | 指定中文字型檔 |
| `UV_CACHE_DIR` | `$EXPLAINER_WORK/uv-cache`（由 `setup.sh` 設定） | uv 套件快取 |
