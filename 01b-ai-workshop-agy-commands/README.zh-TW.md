# 單元 01 補充：Antigravity 常用指令與內建 Skills

> 🌐 **語言**：[English](README.md) | 繁體中文

學會每天都會用到的幾個 Antigravity 指令：輸入框的三個符號、讓 AI 先規劃、先發問或自己做到完的斜線指令，以及不用安裝就有的內建 skill。後面每個單元都會用到。

> 📖 本單元從〈[Antigravity IDE 實戰導覽](https://gemini960114.github.io/antigravity-ide-guide/)〉挑出最常用的部分；想看每個指令的完整說明，可以到那裡查。

> 📥 **本單元上課簡報**：[下載 01b-agy-commands.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/01b-agy-commands.pptx)（16 頁，含講者備註）

> 🎬 **本單元教學影片**：[單元 01 補充｜Antigravity 常用指令與內建 Skills](https://youtu.be/KugWeuQGfqY)（YouTube，4 分 26 秒，附繁體中文字幕；[英文版](https://youtu.be/XtWJV4g-83o)）

| 步驟 | 內容 | 預估時間 |
| :--- | :--- | :---: |
| **Step 1** | [輸入框的三個符號：`+` `@` `/`](#step-1輸入框的三個符號) | 5 分鐘 |
| **Step 2** | [三個日常斜線指令：`/plan` `/grill-me` `/goal`](#step-2三個日常斜線指令) | 10 分鐘 |
| **Step 3** | [內建 Skills（不用安裝）](#step-3內建-skills不用安裝) | 5 分鐘 |
| **Step 4** | [用 `/learn` 存一條規則](#step-4用-learn-存一條規則) | 3 分鐘 |

> [!IMPORTANT]
> 請用 Antigravity 的 **Open Folder** 開啟 `01b-ai-workshop-agy-commands` 這個資料夾，不要開外層的 `ai-workshop-antigravity`。

## 開始之前

- 依單元 01 裝好並登入 Antigravity。
- 練習檔在 [`example/`](example/)：

| 檔案 | 內容 |
| :--- | :--- |
| [`lab_meeting_notes.zh-TW.md`](example/lab_meeting_notes.zh-TW.md) | 實驗室週會紀錄，有 4 項待辦；刻意漏了 1 個負責人和 1 個截止日 |
| [`summary_rules.zh-TW.md`](example/summary_rules.zh-TW.md) | 實驗室寫週報摘要的規則 |

（沒有 `.zh-TW` 的同名檔是英文版。）

指令和內建 skill 可能隨 Antigravity 版本調整。輸入 `/` 後找不到某個指令時，先更新 Antigravity；或者拿掉指令，直接用白話描述你要做的事。

---

## Step 1：輸入框的三個符號

輸入框裡的三個符號，分別決定 AI **看什麼**和**怎麼做**：

| 符號 | 作用 | 什麼時候用 |
| :--- | :--- | :--- |
| `+` | 附加檔案：點 **`+` → Files**，從電腦任何位置挑檔案、圖片或 PDF | 給 AI 看截圖、PDF，或不在目前資料夾裡的檔案 |
| `@` | 在句子裡點名目前資料夾的檔案、資料夾，或之前的對話（`@conversation`） | 指定要用哪幾個檔案，或接續昨天討論的結論 |
| `/` | 打在句子最前面，選一個指令（見 Step 2）或 skill | 改變 AI 這一回合的做事方式 |

**① 用 `+` 附加檔案**：點 **`+` → Files**，選 `example/lab_meeting_notes.zh-TW.md`，輸入框出現檔案標籤後送出：

```text
請把附上的會議紀錄整理成待辦清單。沒寫負責人或截止日的，直接標「未註明」，不要自己猜。
```

- **預期行為**：列出 4 項待辦，第 2 項的截止日、第 3 項的負責人標「未註明」。

**② 用 `@` 點名檔案**：在句子裡打 `@`，從跳出的選單挑檔案：

```text
請依照 @example/summary_rules.zh-TW.md 的規則，檢查 @example/lab_meeting_notes.zh-TW.md 哪些待辦缺少摘要需要的資訊，條列出來就好，不要修改任何檔案。
```

- **預期行為**：AI 讀完兩個檔案，指出第 2、3 項，不會動到任何檔案。

> [!TIP]
> `@` 只找得到用 **Open Folder** 開啟的資料夾裡的檔案。檔案放在別處（例如「下載」資料夾）時，請改用 `+ → Files`。

---

## Step 2：三個日常斜線指令

指令放在句子最前面，後面照平常說話的方式寫就好。

### `/plan`：先看計畫，再動手

AI 先讀相關檔案、提出打算怎麼做，**等你同意才改檔**。只要「改錯會很麻煩」，就在前面加 `/plan`。

```text
/plan 我想把 @example/lab_meeting_notes.zh-TW.md 做成一頁 HTML 任務看板，存成 output/board.html：每項待辦一張卡片，缺少的資訊用紅字標出。請先給我看計畫，還不要建立任何檔案。
```

- **預期行為**：AI 回覆計畫（要建哪些檔案、版面、配色），左側檔案總管不會多出檔案。回覆「可以，開始做」，做完後用瀏覽器打開 `output/board.html`。

### `/grill-me`：讓 AI 一題一題問你

腦中有點子、細節還沒想清楚時，讓 AI 當顧問，**一次只問一題**，每題附建議答案。

```text
/grill-me 我想做一個簡單的網頁，讓實驗室成員看到這週誰在做什麼，但還沒想好要顯示哪些資訊。請一次問我一個問題。
```

- **預期行為**：一次一題，每題附建議選項可以直接選。課堂上時間有限，問兩三題後可以說「剩下的都用你的建議」。
- **疊加使用**：`/plan /grill-me` 會先訪談，再交一份計畫給你確認，而不是問完就直接開工。

### `/goal`：寫清楚完成條件，讓 AI 做到完

AI 會一路做到底，結束前自己檢查結果。**關鍵是寫清楚「怎樣才算完成」**。

```text
/goal 請依照 @example/summary_rules.zh-TW.md，把 @example/lab_meeting_notes.zh-TW.md 寫成週報摘要，存成 output/weekly_summary.md。
完成條件：三節依規定順序排列、每項待辦都有負責人和截止日或寫「未註明」、全文不超過 400 字。請逐條自行檢查，最後列出檢查結果。
```

- **預期行為**：AI 寫好檔案後逐條對照條件檢查，不合格就自己修，最後附上檢查清單。「風險」一節應列出第 1、3 項（5 天內到期，第 3 項也沒有負責人）。

> [!TIP]
> **`/btw`：順口問個小問題。** AI 正在跑長任務時，輸入 `/btw` 加上問題（例如 `/btw 週會日期寫在哪個檔案？`），它會直接回答，不會打斷主任務，也不會寫進對話紀錄。只拿來問問題，不要叫它改檔。

---

## Step 3：內建 Skills（不用安裝）

Skill 是寫給 AI Agent 的工作說明書，告訴它某一類任務該怎麼做。Antigravity 本身就**內建了一些 skill**，不用安裝，也不用點名，描述任務就會自動載入。（單元 02 會教你自己安裝 skill。）

**先看看有哪些**：

```text
你現在可以使用哪些 Skills？請分成「內建」和「這個資料夾安裝的」兩類，每個用一句話說明用途。
```

- **預期行為**：列出內建 skill；這個資料夾沒有安裝 skill，第二類會是空的（除非你的使用者目錄裝了全域 skill）。實際清單可能隨版本略有不同。

值得認識的 4 個內建 skill：

| Skill | 用途 | 可以這樣問 |
| :--- | :--- | :--- |
| `antigravity-guide` | 依官方文件回答 Antigravity 本身的操作問題 | 「Antigravity 的專案規則存在哪裡？和全域規則有什麼不同？」 |
| `document_deliverables` | 產出 Word、Excel、PowerPoint、PDF，並檢查版面 | 「把 output/weekly_summary.md 轉成 output/weekly_summary.docx，檢查表格有沒有被切到。」 |
| `agy-customizations` | 說明自己的 Rule 和 Skill 怎麼寫、放在哪裡 | 「我想做一個整理週會紀錄的 skill，要放在哪裡、內容寫什麼？」 |
| `conversations` | 列出、重新命名、封存之前的對話 | 「列出最近 10 個對話，找出標題有『測試』的，等我確認再封存。」 |

挑一個試試看，再問：

```text
在這個 Case 你使用了哪些 Skills
```

> [!NOTE]
> 只做一份簡單文件，內建的 `document_deliverables` 就夠用。單元 03 會安裝 docx、pdf、pptx、xlsx 四個專門的 Office skill，把一份 CSV 一路做成 Excel、動畫簡報、Word 報告和 PDF 講義。

---

## Step 4：用 /learn 存一條規則

每開一個新對話就要重講一次同樣的要求？`/learn` 會把它存成一條 **Rule**，以後在這個資料夾都會遵守。

```text
/learn 在這個資料夾裡，整理會議紀錄時，缺少負責人或截止日一律寫「未註明」，不要猜。存檔前先讓我看規則內容。
```

- **預期行為**：AI 先列出規則內容和存放位置（通常是這個資料夾的 `.agents/rules/`），你同意後才存檔。
- **驗收**：開一個**新對話**，輸入 `請整理 @example/lab_meeting_notes.zh-TW.md 的待辦事項。`，不用再提醒，AI 也會寫「未註明」。

| 存成 | 適合 | 怎麼做 |
| :--- | :--- | :--- |
| **Rule** | 一句話說得完、要一直記得的事（「回覆用繁體中文」、「不要改 data/ 資料夾」） | 用 `/learn` 一句話存起來 |
| **Skill** | 多步驟的標準流程，附帶規則和腳本 | 單元 04：把驗證過的流程存成自己的 skill |

---

## 其他指令（本單元不實作）

| 指令 | 用途 | 為什麼這裡不做 |
| :--- | :--- | :--- |
| `/swarm` | 派一組 AI 小幫手同時工作，各管各的檔案 | 單元 05 會實作 |
| `/browser` | 打開本機 Chrome 實際點按網頁、填表單、截圖檢查 | 單元 06 會實作 |
| `/boost` | 針對單一難題做多輪深度推理 | 限付費方案 |
| `/teamwork` | 派一支 AI 團隊做跨日的大型專案 | 限付費方案 |
| `/schedule` | 在指定時間（例如「10 分鐘後」）回到這個對話，檢查長時間任務 | 進階用法，之後需要時再用 |
| `/run-workflow` | 寫一支 Python 腳本，平行對大量檔案做同樣的檢查 | 檔案很多時才划算 |

每個指令的完整說明請看〈[Antigravity IDE 實戰導覽](https://gemini960114.github.io/antigravity-ide-guide/)〉。

---

## 學到的事

- `+` 附加電腦任何位置的檔案；`@` 點名目前資料夾的檔案；`/` 放在句首，改變 AI 做事的方式。
- `/plan` 先給計畫再動手；`/grill-me` 一題一題問到需求清楚；`/goal` 做到你寫的完成條件為止，所以條件一定要寫清楚。
- Antigravity 內建了一些 skill，和自己安裝的 skill 一樣，任務對得上就會自動載入。
- `/learn` 把一句話的規矩存成 Rule，之後這個資料夾的每個新對話都會遵守；完整的流程則要存成 Skill（單元 04）。

## 下一步

單元 02 自己安裝第一個 skill：frontend-design，做一個品牌網頁，再做一次單元 01 的記憶翻牌，比較兩者的差別。
