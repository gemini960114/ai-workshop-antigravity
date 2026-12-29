# 單元 08：用程式做動畫影片 — Remotion

> 🌐 **語言**：[English](README.md) | 繁體中文

前面的單元做出了網頁、Excel 和簡報。這個單元再往前一步：請 AI 用 **[Remotion](https://www.remotion.dev/)** 把文字和資料做成動畫影片。Remotion 用寫網頁的方式做影片，每一格畫面都是程式畫出來的，所以數字精準、文字隨時可以改，換一份資料就能做出一支新影片。

> 📥 **本單元上課簡報**：[下載 08-remotion.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/08-remotion.pptx)（16 頁，含講者備註）

> 🎬 **本單元教學影片**：[單元 08｜用 Remotion 做動畫影片](https://youtu.be/Zr0-bcUNFyE)（YouTube，4 分 34 秒，附繁體中文字幕；[英文版](https://youtu.be/KW6RUEg_Eok)）

| 步驟 | 內容 | 預估時間 |
| :--- | :--- | :---: |
| **Step 1** | [安裝 Remotion 官方 skill](#step-1安裝-remotion-官方-skill) | 3 分鐘 |
| **Step 2** | [建立影片專案、打開預覽](#step-2建立影片專案打開預覽) | 10 分鐘 |
| **Step 3.1** | [做一支 10 秒片頭並預覽](#step-31做片頭並預覽) | 10 分鐘 |
| **Step 3.2** | [把片頭輸出成 MP4](#step-32輸出-mp4) | 2 分鐘 |
| **Step 4** | [把 CSV 做成數據動畫](#step-4把-csv-做成數據動畫) | 18 分鐘 |
| **挑戰 A** | [把簡報做成影片（選做）](#挑戰-a把簡報做成影片選做) | 20 分鐘 |
| **挑戰 B** | [用 Windows 地端語音配音（選做）](#挑戰-b用-windows-地端語音配音選做) | 10 分鐘 |
| **補充** | [用 Gemini TTS 幫影片配音（選做）](#補充用-gemini-tts-幫影片配音選做) | 10 分鐘 |

> [!IMPORTANT]
> 請用 Antigravity 的 **Open Folder** 開啟 `08-ai-workshop-remotion` 這個資料夾，不要開外層的 `ai-workshop-antigravity`。

## 開始之前

- **Node.js 20.19 以上**（或 22.13 以上）。不確定的話問 AI：「請告訴我 node 的版本，Remotion 需要 20.19 以上」。版本太舊時，請 AI 照單元 01 的方式更新。
- **網路和硬碟空間**：每個影片專案裝好約 700 MB。安裝套件約 400 MB；第一次輸出影片時，還會下載一個算圖用的瀏覽器，約 280 MB。全班同時下載會很慢，課堂電腦最好事先建好一次專案。

### 需要的工具

| 工具 | 用途 | 什麼時候需要 |
| :--- | :--- | :--- |
| **Node.js 20.19 以上**（含 npm） | 執行 Remotion、安裝 skill | 必要 |
| **Remotion 套件**（`remotion`、`@remotion/cli` 等） | 做動畫、開預覽、輸出影片 | **不用自己裝**：Step 2 建立專案時，AI 用 npm 裝在 `video/` 裡 |
| **算圖用的瀏覽器**（Chrome Headless Shell） | 把每一格畫面畫出來 | **不用自己裝**：第一次輸出時自動下載 |
| **ffmpeg**（含 ffprobe） | 查影片長度和大小、把幾支影片接起來、轉檔 | 建議；補充（Gemini TTS 轉 mp3 與加到影片）需要。Remotion 輸出 MP4 不需要它 |
| **中文字型**（Noto Sans TC） | 畫面上的中文 | 建議。沒有的話，請 AI 用 `@remotion/google-fonts` 載入 |
| **LibreOffice** | 把簡報轉成 PDF | 挑戰 A |
| **Poppler**（`pdftoppm`） | 把 PDF 每一頁轉成圖片 | 挑戰 A。裝不起來時，AI 可以改用 uv 安裝 PyMuPDF 轉圖 |
| **uv** | 執行 Python 程式，例如讀出簡報的講者備註、呼叫 Gemini TTS | 挑戰 A、補充（Gemini TTS） |

和單元 01 一樣，不用自己查安裝方法，直接請 AI 處理。

**課堂電腦**：工具已經裝好，只要確認：

```text
請告訴我這台電腦上 node、npm、ffmpeg、ffprobe、LibreOffice（soffice）、pdftoppm 和 uv 的版本，也確認有沒有安裝 Noto Sans TC 中文字型。Remotion 需要 Node.js 20.19 以上。找不到的請列出來，先不要安裝。
```

**自己的電腦**：缺什麼就請 AI 補裝：

```text
這個單元要用 Remotion 做影片。請幫我安裝缺少的工具：ffmpeg、LibreOffice、Poppler（pdftoppm）和 Noto Sans TC 中文字型；Node.js 低於 20.19 的話也幫我更新。已經裝好的就跳過，執行每個指令前先用白話說明用途，有失敗的告訴我原因，最後列出每個工具的版本。
```

- 裝完請**關掉 Antigravity 再重新打開**，剛裝好的工具才找得到。
- Remotion 套件和算圖用的瀏覽器不用在這裡裝，做專案時會自動裝進專案資料夾。
- AI 雲端配音（見下方〈[補充：用 Gemini TTS 幫影片配音](#補充用-gemini-tts-幫影片配音選做)〉）另外需要 Google AI Studio 的 API 金鑰與 `uv`，本單元主流程不要求。

> [!WARNING]
> **Remotion 不是一般的免費開源授權。** 個人、3 人以下的公司、非營利組織可以免費使用，評估是否適用（還沒用在商業用途）時也可以免費試用；4 人以上的公司要購買授權，政府機關、公部門和教育機構需要先取得 Remotion 的書面同意。回到工作上使用前，請先看[授權說明](https://www.remotion.dev/license)和[常見問題](https://www.remotion.dev/docs/license/faq)，也可以在裝好 skill 後問 AI：「我的單位使用 Remotion 需要付費嗎？」

## 為什麼用程式做影片

現在也有 AI 可以從一句話直接生成影片。兩者適合的用途不同：

| | AI 直接生成影片 | Remotion（AI 寫程式做影片） |
| --- | --- | --- |
| 數字和文字 | 不保證正確，中文字可能變形 | 照資料呈現，數字精準 |
| 修改 | 重新生成，每次結果都不一樣 | 只改要改的地方，其他不變 |
| 換一份資料 | 從頭再來 | 同一個範本，換資料就是新影片 |
| 適合 | 意境畫面、真實場景 | 數據、教學、簡報、片頭 |

---

## Step 1：安裝 Remotion 官方 skill

在 Antigravity 開啟終端機（確認目前位置是本資料夾），執行：

```bash
npx skills add remotion-dev/skills@remotion-best-practices -a antigravity -a claude-code --copy -y
```

- **用途**：Remotion 官方維護的 skill，教 AI 怎麼建立 Remotion 專案、排版文字、做動畫、開預覽和輸出影片。`remotion-best-practices` 是總入口，裡面已經附上其他 Remotion skill 的說明，裝這一個就夠了。
- 裝好後**重新開啟 AI Agent 的對話**，skill 才會生效。

> [!TIP]
> 這個 skill 的說明只有一句「Router for all Remotion skills」，所以 prompt 裡要寫出「Remotion」，AI 才比較容易想到要載入它。

---

## Step 2：建立影片專案、打開預覽

```text
請用 Remotion 在這個資料夾的 video/ 建立一個新的影片專案（空白範本，不要 Tailwind）。裝好後啟動 Remotion Studio，給我預覽的網址。
```

- **預期行為**：AI 執行 `npx create-video@latest --yes --blank --no-tailwind video` 建立專案並安裝套件，需要 30 秒到幾分鐘；接著執行 `npx remotion studio` 啟動預覽，網址通常是 `http://localhost:3000`。
- **Remotion Studio** 是瀏覽器裡的影片預覽工具。下方的時間軸可以拖到任何一格畫面；AI 改了程式，畫面會立刻更新。現在還是空白的影片，下一步才開始做內容。
- **Studio 關掉了**：請 AI「再啟動一次 Remotion Studio」。

---

## Step 3：做一支 10 秒片頭

### Step 3.1：做片頭並預覽

```text
用 Remotion 做一支 10 秒的片頭，1920×1080、每秒 30 格：
1. 深色背景，加上慢慢變化的漸層。
2. 標題「讓 AI Agent 動手幫你做事」一個字一個字出現，第 3 秒出現副標題「單元 08：用程式做動畫影片」。
3. 最後 2 秒整個畫面淡出。
中文要清楚好讀，不能出現方框。做好後在 Remotion Studio 讓我預覽。
```

- **預期行為**：Studio 左側多出一支新的影片，按播放就能看到標題逐字出現、副標題接著出現、最後淡出。
- 不滿意就直接用說的，例如：

  ```text
  標題再大一點，出現的速度慢一點；副標題改成從下往上滑入。
  ```

  改完畫面立刻更新，不必重新開預覽。
- **檢查重點**：把時間軸拖到第 0、3、9 秒，看畫面是不是照 prompt 的順序出現。
- **中文變成方框**：代表電腦上缺少中文字型，請 AI「用 @remotion/google-fonts 載入 Noto Sans TC」。

> [!TIP]
> 只想啟動預覽、不要跳出視窗時，可以說：「在背景啟動 Remotion Studio，不要開瀏覽器，給我網址。」AI 會用 `npx remotion studio --no-open`。

### Step 3.2：輸出 MP4

不開預覽，直接把片頭輸出成影片檔：

```text
在背景把 Intro 渲染成 MP4，存到 output/intro.mp4，不要切換我的視窗。輸出完告訴我影片的長度和檔案大小。
```

- **預期行為**：AI 執行 `npx remotion render <影片名稱> <輸出路徑>`。Remotion 用無頭瀏覽器（沒有視窗的瀏覽器）在背景算圖；第一次輸出時如果缺少相容的瀏覽器，會自動下載，這一步需要網路。
- **檢查重點**：用播放器打開 MP4，確認長度是 10 秒、中文正常、動畫和 Studio 預覽一樣。

---

## Step 4：把 CSV 做成數據動畫

`example/` 裡的資料和單元 03 一樣：2012/07–2026/09 每月的臺灣採購經理人指數（PMI）與非製造業經理人指數（NMI）。

```text
用 Remotion 把 example/臺灣採購經理人指數(pmi及nmi).csv 做成一支 30 秒的數據動畫，1920×1080：
1. 先用程式從 CSV 算出每年的 PMI、NMI 平均。NMI 是「-」的月份當成沒有資料，不要當成 0；2012 和 2026 不是完整年度，要標註。算好後先把年度平均表格給我看，我確認後再做影片。
2. 兩條折線從左到右慢慢畫出來，在 50 的地方畫一條虛線，標上「榮枯線」。
3. 標出 PMI 最高和最低的年份，並顯示數值。
4. 最後 5 秒用一句話總結近年的走勢。
影片裡的數字要從 CSV 讀出來，不要寫死在程式裡。
做好後不用開預覽，直接在背景渲染成 output/pmi.mp4，不要切換我的視窗。輸出完告訴我影片的長度和檔案大小。
```

- **預期行為**：AI 先給你年度平均表，等你確認後才做影片，做完直接輸出 `output/pmi.mp4`；一支 30 秒的影片，依電腦速度大約需要一到數分鐘。它可能會把 CSV 複製到 `video/public/`，讓影片讀得到資料。
- **檢查重點**：
  - 用播放器打開 MP4，確認長度是 30 秒、中文正常。
  - 抽兩個年份，用 Excel 打開 CSV 自己算平均（或對照單元 03 的 `pmi.xlsx`），數字要對得上。**影片裡的數字也會錯**，和單元 04 一樣要回到原始資料核對。
  - NMI 的線從 2014 年才開始，不是從 0 往上衝。
  - 2012、2026 有標註不完整年度。
  - 問 AI：「影片裡的數字是從 CSV 讀出來的，還是寫死在程式裡？」數字從資料檔讀取，下次換一份 CSV 才能直接做出新影片。

> [!TIP]
> 想接成一支完整的影片？請 AI「把片頭接在數據動畫前面，輸出成 output/full.mp4」。

---

## 挑戰 A：把簡報做成影片（選做）

把單元 03 做的 `output/pmi.pptx`（或你自己的簡報）複製到本資料夾的 `example/pmi.pptx`，再說：

```text
/plan 請用 Remotion 把 example/pmi.pptx 做成一支解說影片，採用 3M Post-it 便利貼風格：把每頁的重點整理在便利貼上，一張一張貼上畫面，搭配文字解說。
先給我看計畫，我同意後再做。最後輸出成 output/slides.mp4。
```

- **預期行為**：AI 先交計畫，說明每一頁要整理哪些重點、便利貼怎麼排、每頁停多久；你同意後，它讀出簡報內容和講者備註，做成便利貼風格的解說影片。
- **檢查重點**：便利貼上的重點是 AI 整理的，請對照原簡報，確認文字和數字沒有錯、重要內容沒有漏掉。字太多看不完時，請 AI「每張便利貼只留一個重點」。
- **配音**：用 AI 語音朗讀講者備註，需要另外申請語音服務的 API 金鑰，也可能產生費用，本單元不要求。

## 挑戰 B：用 Windows 地端語音配音（選做）

接著挑戰 A，用 Windows 內建的地端語音朗讀講者備註。不用 API 金鑰、不用付費，文字也不會傳到網路上。需要 Windows 電腦，先確認「設定 → 時間與語言 → 語音」裡有中文（繁體，台灣）的語音，再說：

```text
請用這台 Windows 電腦內建的地端語音（繁體中文，例如 Yating、Hanhan 或 Zhiwei），把 output/slides.mp4 影片每頁的講者備註配成旁白，不要使用雲端語音服務。每頁停留的時間配合旁白長度，輸出成 output/slides-voice.mp4。
```

- **預期行為**：AI 用本機的語音把每頁備註轉成聲音檔，再放進影片，每頁停留的時間跟著旁白長短調整。
- **檢查重點**：完整聽一次，確認每頁的聲音和畫面對得上、句子沒有被切掉，專有名詞和數字唸得正確。
- **想要更自然的聲音**：Windows「朗讀程式」可以下載「**自然語音**」(Natural voices)，下載後能離線使用。但[官方清單](https://support.microsoft.com/en-us/accessibility/windows/narrator/appendix-a-supported-languages-and-voices)沒有列出台灣中文的自然語音，AI 寫的程式也無法直接使用它。雲端語音服務的聲音比較自然，但需要 API 金鑰，也可能產生費用。

## 補充：用 Gemini TTS 幫影片配音（選做）

想要比地端語音更自然的解說聲音，可以安裝 **`gemini-tts` skill**，呼叫 Google 的 **`gemini-3.8-flash-tts`** 模型把文字轉成語音（WAV／MP3），也能直接把配音加到做好的影片上。預設聲音是 **Kira**（`en-us-kira`，女聲、中音、沉穩自信），也支援即時向 API 查詢超過 2,150 個預設聲音。

### 1. 準備 API Key

1. 前往 [Google AI Studio API Keys](https://aistudio.google.com/api-keys) 建立或複製你的 Gemini API key。
2. 在本單元資料夾 `08-ai-workshop-remotion/` 裡建立 `.env` 檔案，內容寫入：

   ```text
   GEMINI_API_KEY=你的金鑰
   ```

   （也可以改用只放金鑰那一行的純文字 `apikey` 檔；兩個檔名都已經寫進本單元的 `.gitignore`。）

> [!WARNING]
> API 金鑰不要直接貼在 AI 對話框裡、不要寫死在程式碼中，也絕對不要 commit 或上傳到 GitHub。

### 2. 安裝 `gemini-tts` skill

在 Antigravity 開啟終端機（確認目前位置是 `08-ai-workshop-remotion`），執行：

```bash
npx skills add gemini960114/skills --skill gemini-tts -a claude-code -a antigravity --copy -y
```

- **Antigravity**：裝好後**重新開啟一個新對話**，skill 才會生效；之後直接用中文說即可，例如「用 gemini-tts 把這段唸出來」。
- **Claude Code**：裝好後可直接輸入 `/gemini-tts` 加上要做的事，也可以直接用說的。
- **第一次使用時**，順便告訴 AI：「API key 在這個資料夾的 `.env`」（若用純文字檔就說 `apikey`）。

### 3. 怎麼用：直接用說的就好

不需要自己背指令，照想做的事直接說：

| 想做什麼 | 這樣說 |
| --- | --- |
| 文字轉語音（預設 Kira） | `用 gemini-tts 把這段唸出來：大家好，歡迎收看` |
| 指定聲音 | `用 ja-jp-training-1 唸：こんにちは` |
| 指定語氣 | `用活潑一點的口氣唸這段` |
| 唸整個文字檔 | `把 script.txt 做成 output/narration.mp3` |
| 查目前所有聲音與語言分布（不耗 TTS 額度） | `用 gemini-tts 列出目前可用的聲音總數、各語言／國家數量，以及 30 個經典聲音` |
| 依國家／口音與性別篩選 | `列出英式英文（en-GB）的聲音` ／ `列出日文女聲` ／ `列出中文和粵語的聲音` |
| 依風格／用途與音高篩選 | `列出教學主持（training / host）或說故事（storyteller）風格的中音女聲` ／ `列出沉穩（calm）或 Podcast 風格的低音男聲` |
| 試聽比較 | `試聽 kore、puck、en-us-kira，用同一句話` |
| 加到現有影片 | `幫 output/pmi.mp4 加這段解說，原聲壓低，存成 output/pmi-voice.mp4` |

> [!TIP]
> 查詢時 `gemini-tts` 會呼叫 `list_voices.py` **即時向 API 取得清單**（目前有 2,150 個以上聲音、橫跨 50 多個語言／地區代碼），可依國家／語言、性別、音高與英文風格關鍵字篩選，而且**不會消耗每日 TTS 額度**。

也可以直接接著 Step 4 的成果試試看：

```text
請用 gemini-tts 幫 output/pmi.mp4 加上繁體中文解說旁白，另存成 output/pmi-voice.mp4，不要覆蓋原片：
- API key 在這個資料夾的 .env。
- 先依影片長度幫我草擬一段簡短解說稿，我確認後再呼叫 TTS 產生配音。
- 聲音用預設 Kira，語氣用「沉穩自信的主持人口吻，親切、不誇張」。
```

**進階微調：調出台灣口音與開頭留白**（API 預設清單目前沒有 `zh-TW` 原生聲音；用 `en-us-kira` 搭配語氣描述調出台灣口音，通常比直接選 `zh-CN` 聲音更自然）：

```text
請用 gemini-tts 幫 output/pmi.mp4 重新產生繁體中文配音，另存成 output/pmi-voice-tw.mp4，不要覆蓋原片：
- API key 在這個資料夾的 .env。
- 聲音先用 en-us-kira（如果你想比對，也可以另外幫我試聽一版 zh-cn-concierge-1）。
- 語氣請用：「台灣國語口音，親切自然、語調柔和不誇張，咬字清楚但不過度捲舌、不要兒化音，像台灣財經 Podcast 主持人一樣沉穩自信。」
- 講稿沿用上一版內容，開頭留白 0.8 秒。
```

**可單獨複製的台灣口音語氣描述**（套用在任何中文講稿都可以）：

```text
台灣國語口音，親切自然、語調柔和不誇張，咬字清楚但不過度捲舌、不要兒化音，像台灣財經 Podcast 主持人一樣沉穩自信。
```

### 4. 注意事項與其他 skill 選擇

- **每日次數上限**：每產生一個聲音檔就呼叫一次 TTS，有每日額度限制；遇到每日上限（429 錯誤）就停止，不要一直重試。**查詢聲音清單不會消耗 TTS 次數。**
- **語氣與一致性**：`gemini-tts` 會把語氣指示放在 `speech_metadata.style`（不會被唸出來）；整篇稿子一次產生，音色和語速才一致。
- **產生後務必聽一次**：確認人名、數字、多音字沒有唸錯；英文縮寫在稿子裡可直接寫成唸法（例如 `G P U`）。輸出請一律另存新檔，不要覆蓋原片。
- **需要別種影片或語言時**：
  - 單純文字轉語音、或幫現有影片加解說 → **`gemini-tts`**
  - 從簡報／PDF／錄影做含動畫場景與 `.srt` 字幕的完整解說影片 → **`explainer-video`**
  - 台語配音 → **`taigi-tts`**

---

## 遇到問題怎麼辦

先把錯誤訊息整段貼給 AI，請它用白話說明原因再修。幾個常見狀況：

| 狀況 | 請 AI 這樣做 |
| :--- | :--- |
| 中文變成方框 | 「用 @remotion/google-fonts 載入 Noto Sans TC」 |
| Remotion Studio 關掉了 | 「再啟動一次 Remotion Studio」 |
| 出現 remotion 套件版本不一致的警告 | 「把 video/ 裡所有 remotion 和 @remotion/ 開頭的套件改成同一個版本」 |
| `npx remotion` 出現 Permission denied | 「改用 node node_modules/@remotion/cli/remotion-cli.js 執行同一個指令」 |
| 第一次輸出很久 | 正常：第一次要先下載算圖用的瀏覽器（約 280 MB） |
| Linux 上放進影片片段時，出現 `GLIBC_2.35 not found` | 「先用 ffmpeg 把影片片段轉成一張張圖片，再放進 Remotion」 |
| 找不到 ffmpeg、soffice 或 pdftoppm | 照〈[需要的工具](#需要的工具)〉請 AI 安裝，裝完重開 Antigravity |

---

## 學到的事

- Remotion 用程式畫出每一格畫面：數字精準、文字可以改，換一份資料就是一支新影片。
- Remotion Studio 可以即時預覽，直接用說的請 AI 修改，畫面馬上更新。
- 影片裡的數字也要核對：從資料檔讀取、不寫死，並抽查幾個數字。
- 用在工作上之前，先確認 Remotion 的授權。

## 下一步

單元 09 是分組專題：用幾支手機做一套「聽聲辨位」系統。目標情境是豬舍：聽到咳嗽聲時，找出是哪一欄的豬在咳嗽。
