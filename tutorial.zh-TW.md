# 提示詞速查表

> 🌐 **語言**：[English](tutorial.md) | 繁體中文

十三個單元會用到的自然語言 prompt，照上課順序排好，直接複製貼給 AI Agent 即可。
詳細說明與預期結果請看各單元的 README。

> 每個單元都要用 **Open Folder** 打開「該單元的資料夾」，不要打開外層的 `ai-workshop-antigravity`。

---

## 00 雲端 vs 地端

資料夾：`00-ai-workshop-openai/`

**三個問題**（雲端、地端都問同樣的問題）

```text
這篇論文標題寫的『wet-lab science（濕式實驗室科學）』是什麼意思？AI 為什麼要去處理實驗室的事？
```

```text
裡面說考了 AI 100 道實驗室題目，都是考些什麼？是考選擇題還是看圖題？請做成簡單的表格給我看。
```

```text
我是一個剛進生物實驗室的研究生，我應該怎麼安全地用 AI 幫我檢查實驗數據，才不會被它誤導？
```

**存成 Word 報告**

```text
幫我整理上述的討論問題與回覆內容, 存成一份word 報告 report.docx
```

**換 Gemini 檢核**

```text
report.docx是 ai agent 根據 measuring-how-ai-agents-handle-wet-lab-science.pdf 的問題與回覆內容, 請確認是否正確
```

```text
根據您的建議進行修改 另儲存為新檔名
```

---

## 01 Antigravity 入門

資料夾：自己新建的空資料夾，例如 `my-first-project`

**安裝必要工具**（裝完要關掉 Antigravity 再重開）

```text
請幫我安裝 Git、uv 和 Node.js。已經裝好的就跳過，有失敗的告訴我原因，最後列出每個工具的版本。
```

**安裝建議工具**

```text
請幫我安裝 GitHub CLI、LibreOffice 和 ffmpeg。已經裝好的就跳過，有失敗的告訴我原因，最後列出每個工具的版本。
```

**課堂電腦：只確認、不安裝**

```text
請告訴我這台電腦上 git、gh、uv、node、npm、ffmpeg 和 LibreOffice（soffice）的版本。
找不到的請列出來，先不要安裝。
```

**第一個網頁**

```text
在這個資料夾建立一個 hello.html，用大字顯示「Hello Antigravity」和今天的日期，然後幫我用瀏覽器打開。
```

**記憶翻牌遊戲**（另開資料夾 `my-second-project`）

```text
在這個資料夾幫我用最簡單的 Vite + JS 做一個「記憶翻牌」遊戲：
總共 16 張牌隨機排列，翻到相同的兩張就消除，上方顯示步數和計時。
全部消除後顯示「恭喜完成」和「重新開始」按鈕，介面用繁體中文。
做完後直接幫我把網頁跑起來，給我網址讓我可以點開玩。
```

**想多玩一點**：「牌面改成水果圖案」「加一個最佳紀錄」「改成 20 張牌」；不玩了就說「停止開發伺服器」。

**附錄：其他工具（選用）**

```text
請幫我安裝 pandoc、ripgrep、jq、ImageMagick，再用 uv 安裝 yt-dlp。
已經裝好的就跳過，有失敗的告訴我原因，最後列出每個工具的版本。
```

---

## 01 補充 Antigravity 常用指令與內建 Skills

資料夾：`01b-ai-workshop-agy-commands/`

**Step 1：用 `+` 附加檔案**（先點 `+` → Files，選 `example/lab_meeting_notes.zh-TW.md`）

```text
請把附上的會議紀錄整理成待辦清單。沒寫負責人或截止日的，直接標「未註明」，不要自己猜。
```

**Step 1：用 `@` 點名檔案**

```text
請依照 @example/summary_rules.zh-TW.md 的規則，檢查 @example/lab_meeting_notes.zh-TW.md 哪些待辦缺少摘要需要的資訊，條列出來就好，不要修改任何檔案。
```

**Step 2：`/plan` 先看計畫**（回覆「可以，開始做」才會動手）

```text
/plan 我想把 @example/lab_meeting_notes.zh-TW.md 做成一頁 HTML 任務看板，存成 output/board.html：每項待辦一張卡片，缺少的資訊用紅字標出。請先給我看計畫，還不要建立任何檔案。
```

**Step 2：`/grill-me` 讓 AI 一題一題問你**

```text
/grill-me 我想做一個簡單的網頁，讓實驗室成員看到這週誰在做什麼，但還沒想好要顯示哪些資訊。請一次問我一個問題。
```

**Step 2：`/goal` 寫清楚完成條件，讓 AI 做到完**

```text
/goal 請依照 @example/summary_rules.zh-TW.md，把 @example/lab_meeting_notes.zh-TW.md 寫成週報摘要，存成 output/weekly_summary.md。
完成條件：三節依規定順序排列、每項待辦都有負責人和截止日或寫「未註明」、全文不超過 400 字。請逐條自行檢查，最後列出檢查結果。
```

**Step 3：列出內建 Skills**

```text
你現在可以使用哪些 Skills？請分成「內建」和「這個資料夾安裝的」兩類，每個用一句話說明用途。
```

**Step 3：確認有沒有用到 skill**（先試過單元 README 表格裡的任一個內建 skill）

```text
在這個 Case 你使用了哪些 Skills
```

**Step 4：用 `/learn` 存一條規則**（存好後開新對話驗收）

```text
/learn 在這個資料夾裡，整理會議紀錄時，缺少負責人或截止日一律寫「未註明」，不要猜。存檔前先讓我看規則內容。
```

---

## 02 前端設計

資料夾：`02-ai-workshop-frontend-design/`
開始前先在終端機安裝 skill，裝好後重新開啟 AI 對話（指令見單元 README）。

**範例 1：品牌產品頁**

```text
在目錄 output/case01/ 中，幫我做一個台灣手工茶葉品牌「山嵐茶研所」的單頁官網（HTML + CSS），主頁面存成 output/case01/index.html。
受眾是 30–50 歲重視產地與職人精神的消費者。
需要：品牌故事、三款茶品介紹、產地地圖區、訂購按鈕。
不要用常見的 SaaS 模板風格，請先提出 2 個美學方向讓我選。
```

**範例 2：記憶翻牌，和單元 01 比一比**

```text
在目錄 output/case02/ 幫我用最簡單的 Vite + JS 做一個「記憶翻牌」遊戲：
總共 16 張牌隨機排列，翻到相同的兩張就消除，上方顯示步數和計時。
全部消除後顯示「恭喜完成」和「重新開始」按鈕，介面用繁體中文。
做完後直接幫我把網頁跑起來，給我網址讓我可以點開玩。
```

**確認有沒有用到 skill**（每個範例做完都可以問）

```text
在這個 Case 你使用了哪些 Skills
```

---

## 03 Office 文件處理

資料夾：`03-ai-workshop-office-skills/`
開始前先在終端機安裝 docx、pdf、pptx、xlsx 四個 skill（指令見單元 README）。四個範例要依序做，前一個的產出是下一個的輸入。

**範例 1（xlsx）：CSV → Excel**

```text
把 example/臺灣採購經理人指數(pmi及nmi).csv 做成 Excel，存成 output/pmi.xlsx：
第一個工作表放原始資料，第二個工作表算出每年的 PMI、NMI 平均，並加上歷年走勢的折線圖。
```

**範例 2（pptx）：Excel → 動畫簡報**

```text
根據 output/pmi.xlsx 做一份 5 頁的簡報，存成 output/pmi.pptx，說明臺灣採購經理人指數的意義、近年走勢與重點觀察，要有圖表。

文字都要能在 PowerPoint 裡編輯（不要做成圖片）。

每頁內容用卡片（圓角方塊）排版，標題直接顯示。卡片依序逐一出現。每按一下，只讓下一張卡片以淡入效果出現；播放開始時卡片先隱藏。背景與裝飾元素不需動畫。

換頁用淡入效果，慢一點。要講者備註。
```

**範例 3（docx）：Excel → Word 報告**

```text
根據 output/pmi.xlsx 寫一份 Word 分析報告，存成 output/pmi-report.docx：
要有封面、自動目錄，章節分成「指標說明」「歷年走勢」「近一年觀察」「結論」，
「歷年走勢」放年度平均的表格與折線圖。
```

**範例 4（pdf）：Word → 上課講義 PDF**

```text
把 output/pmi-report.docx 用 LibreOffice 轉成 PDF，存成 output/pmi-report.pdf：
每頁下方加上頁碼，並加上淡灰色「課堂講義」浮水印。
```

（沒有 LibreOffice 時，把「用 LibreOffice」改成「用 Word」。）

---

## 04 核銷憑證登錄 Excel：建立自己的 Skill

資料夾：`04-ai-workshop-voucher-ocr/`
想從頭體驗 Step 1–5，先把 `.claude/skills/voucher-to-excel` 移到別處，或在每句話前加「先不要使用任何 skill」。

**Step 1：先讓 AI 看懂要做什麼**

```text
先把 record.example.xlsx 複製成 record.xlsx。example_deid 資料夾有五份發票的 PDF，你先看一下 Excel 要填哪些東西，PDF 裡面找得到嗎？
```

**Step 2：先約定標示規則**

```text
缺少的資料還是要保留欄位，找不到的請用黃色螢光標示，你不確定的請用藍色螢光背景，並在儲存格加註解說明原因。也請在 Excel 最上方找個合適的地方，註解這兩種顏色代表的意義。
```

**Step 3：先做一筆**

```text
先做第一張 example_deid/SKM_650i25101515330_deid.pdf 就好，我要確認是否正確。
```

**Step 4：填入其餘四張**

```text
第一筆我核對過沒問題，請把剩下的四張 PDF 也照同樣的規則填入 record.xlsx，填完後列出結果，並說明每個黃色、藍色格子的原因。
```

**Step 5：把流程做成 skill**

```text
之後我會再上傳新的 PDF 發票和收據，希望我只要說「請幫我把這幾筆資料填入 excel」，你就能照今天的流程自動處理。請把今天確認過的做法整理成一個 skill，包括每個欄位要從 PDF 哪裡讀、黃色和藍色的標示規則、怎麼核對金額。也請幫這個 skill 取個名字，並給我幾個平常可以怎麼跟你說的使用範例。
```

**Step 6：開新對話，一句話搞定**（先刪掉 `record.xlsx`）

```text
example_deid 裡有五張新的發票 PDF，幫我把這幾筆資料填入 excel
```

其他說法：

- 「新的收據來了，先做一筆讓我確認，沒問題再做剩下的」
- 「把 example_deid 裡還沒登錄的 PDF 都填進去」
- 直接輸入 `/voucher-to-excel`

**用對話校正規則**

```text
為什麼發票抬頭都標藍？這批練習資料的買受人是財團法人未來科技研究院智慧雲端運算中心，統編 81924865，請把它也加進 skill 的規則，之後不用再標藍。
```

```text
藍色的區塊我看都是正確的，你為何沒有把握？
```

**加碼：一個做、一個審**（先刪掉 `record.xlsx`）

Gemini 負責做：

```text
幫我辨識 example_deid/SKM_650i25101515330_deid.pdf example_deid/SKM_650i25101515331_deid.pdf example_deid/SKM_650i25101515340_deid.pdf example_deid/SKM_650i25101515341_deid.pdf example_deid/SKM_650i25101515350_deid.pdf 填入 record.xlsx
```

Claude 負責審：

```text
我已將 example_deid/ 裡的 SKM_650i25101515330_deid.pdf、SKM_650i25101515331_deid.pdf、SKM_650i25101515340_deid.pdf、SKM_650i25101515341_deid.pdf、SKM_650i25101515350_deid.pdf 的發票內容擷取到 record.xlsx，請幫我比對 PDF 與 Excel，確認是否正確。
```

---

## 05 `/swarm` 與 GitHub Pages

資料夾：課程資料夾以外的新空資料夾 `my-snake-game`

**Step 1：用 `/swarm` 分工做貪食蛇**（先用 Open Folder 開啟課程資料夾以外的空資料夾 `my-snake-game`；找不到 `/swarm` 就刪掉它再送出）

```text
/swarm 請在這個資料夾用純 HTML、CSS、JavaScript 做一個「貪食蛇」遊戲：不要用 npm、Vite 或外部 CDN，要能直接雙擊 index.html 開啟，所以請用一般的 <script> 標籤，不要用 ES modules。
用方向鍵或 WASD 控制方向；吃到食物會變長並加分；撞牆或撞到自己就結束。畫面顯示分數、最高分（存在瀏覽器裡）和「再玩一次」按鈕，介面用繁體中文。

請拆成幾個具名角色，每個角色只能改自己的檔案：
1. @logic：只改 snake.js（移動、食物、碰撞、計分，不寫繪圖程式）。檔案最後也匯出給 Node 使用，方便測試。
2. @ui：只改 index.html、style.css、main.js（canvas 繪圖、鍵盤與螢幕方向按鈕、分數顯示）。
3. @verifier：只改 tests/snake.test.js。只讀不改其他檔案，用 node:test 寫測試，執行 node --test tests/snake.test.js 直到全部通過。
協調者只負責分工和最後驗收。完成後列出檔案清單和測試結果。
```

**Step 2：安裝 GitHub CLI**（`gh` 剛裝好的話，完全關閉 Antigravity 再重開）

```text
請檢查這台電腦有沒有安裝 git 和 GitHub CLI（gh）。沒有 gh 就幫我安裝（Windows 用 winget、macOS 用 Homebrew），執行每個指令前先用白話說明用途，最後列出每個工具的版本。
```

**Step 2：登入 GitHub**

```text
請用 GitHub CLI 幫我登入 GitHub，不要使用 Personal Access Token：
1. 在背景執行 gh auth login --hostname github.com --git-protocol https --web，把一次性驗證碼和網址給我，等我在瀏覽器完成登入再繼續。
2. 完成後執行 gh auth status 確認登入成功，再執行 gh auth setup-git，讓之後的 git push 共用這次登入。
3. 用 gh api user 查出我的 GitHub ID 和帳號名稱，把 git 的 user.name 與 user.email 設成 <ID>+<帳號名稱>@users.noreply.github.com（不可自行猜測），最後回報設定結果。
```

**Step 3：發布到 GitHub Pages**（公用電腦用完請 AI 執行 `gh auth logout` 登出）

```text
請把這個資料夾裡的貪食蛇遊戲發布成公開的 GitHub Pages 網站，讓我能用網址分享：
1. 先執行 gh auth status 確認已登入；沒登入就停下來提醒我。
2. 初始化 git，建立第一次 commit。
3. 用 gh repo create 建立名為 my-snake-game 的公開 repo 並推送（執行前先讓我確認名稱）。
4. 用 gh api 開啟 main 分支根目錄的 GitHub Pages，完成後給我網址 https://<帳號>.github.io/my-snake-game/，並提醒我約 1–2 分鐘後生效。
```

**挑戰（選做）：擴充天際滑翔**（先下載 `gemini960114/antigravity-ide-guide` 的 ZIP，用 Open Folder 開啟整個 `antigravity-ide-guide` 資料夾）

```text
/swarm 請基於 @samples/swarm-sky-glider/ 目前的架構，在不引入任何外部套件的前提下為天際滑翔小遊戲加入 3 項新功能，並嚴格維持 4 角色檔案所有權邊界（@coordinator 只拆工與驗收，不直接改實作檔）：
1. @world（只改 src/terrain_math.js 與 src/world.js）：新增第 4 種「極光（Aurora）」夜間天空主題（含星星與極光光帶漸層），並提供高空上升氣流區域座標與視覺粒子指示。
2. @physics（只改 src/player.js）：實作高空「風切與上升氣流」物理效果，飛入氣流區時獲得額外垂直升力與微幅水平側風擾動。
3. @gameplay（只改 src/gameplay.js、src/main.js、index.html）：加入單局「計時挑戰與 localStorage 最佳通關時間排行榜（前 3 名）」，收集滿 8 顆水晶並安全著陸即記錄成績。
4. @verifier（只改 tests/world_math.test.mjs，唯讀審查其餘檔案）：擴充單元測試驗證 4 種天空主題循環、上升氣流區域界定與地形/水晶安全高度不退化，執行 node --test tests/world_math.test.mjs 全數通過後再回報。
```

---

## 06 用 `/browser` 填網頁表單

資料夾：`06-ai-workshop-browser-forms/`（先在 Chrome 144 以上的 `chrome://inspect/#remote-debugging` 開啟遠端除錯）

**Step 1：讓 AI 連上你的 Chrome**（60 秒內在 Chrome 按 Allow）

```text
/browser 請打開 https://www.selenium.dev/selenium/web/web-form.html ，列出這張表單有哪些欄位（畫面上的名稱和欄位類型），先不要填任何東西。
```

**Step 2：照資料檔填練習表單**（AI 會停在 Submit 前）

```text
/browser 請打開 https://www.selenium.dev/selenium/web/web-form.html ，依照 @example/form_data.zh-TW.md 填寫表單：
1. 只填資料檔有寫的欄位；填不進去的欄位不要想辦法硬改，跳過並告訴我原因。
2. 填完後截圖，停在 Submit 前，不要按 Submit。
3. 用表格列出每個欄位：資料檔的值、畫面上實際的值、是否一致。
```

**Step 2：核對後送出**

```text
核對過了，請按 Submit，告訴我結果頁顯示什麼。
```

**Step 3：套用到自己工作的範本**（先自己登入；把 `<>` 換成你的內容）

```text
/browser 我已經在 Chrome 登入 <系統名稱>，畫面停在 <表單名稱>。請依照 @<資料檔> 填寫這張表單：
1. 先列出畫面上的所有欄位和你打算填的值，等我確認再開始填。
2. 資料檔沒有的欄位留空並告訴我，不要自己猜。
3. 填完後截圖，停在送出前；有「暫存」按鈕就按暫存，不要按送出。
```

**選做：模擬訂機票**

```text
/browser 請打開 https://blazedemo.com ，依照 @example/booking_data.zh-TW.md 模擬訂一張機票：
1. 選好出發地和目的地，按 Find Flights，用表格列出所有航班（航空公司、航班編號、價格）。
2. 選最便宜的航班，在購買頁填入資料檔的乘客和付款資料。
3. 填完後截圖，停在 Purchase Flight 前，不要按。另外告訴我：購買頁上顯示的航班，和你選的是不是同一班？
```

---

## 07 讀懂並使用別人的程式碼

資料夾：課程資料夾以外的新空資料夾 `codebase-practice`

**Step 1：下載並看懂專案**

```text
請用 git clone 把 https://github.com/microsoft/markitdown 下載到這個資料夾。先不要安裝或執行任何程式，讀完 README 和資料夾結構後，用白話告訴我：
1. 這個工具能做什麼、適合誰用。
2. 主要的程式碼在哪個資料夾，裡面各部分大概負責什麼。
3. 安裝需要什麼（Python 版本、選用套件），授權是什麼。
```

**Step 2：照 README 安裝**

```text
請照 markitdown 的 README 裡「從原始碼安裝」的方式安裝：用 uv 在 markitdown 資料夾裡建立 Python 3.12 的虛擬環境 .venv，再用 uv pip install 安裝 packages/markitdown，並加上 [all] 選項。執行每個指令前先用白話說明用途；裝好後執行 markitdown --version 確認。
```

**Step 3：拿測試檔試轉**

```text
請用剛裝好的 markitdown 指令，把 markitdown/packages/markitdown/tests/test_files/ 裡的 test.pdf、test.docx、test.pptx、test.xlsx 各轉成 Markdown，保留原副檔名存到這個資料夾的 output/（例如 test.pdf.md、test.docx.md，避免同名覆蓋，也不要存進 markitdown 資料夾）。轉完用表格告訴我：每個檔案的內容大概是什麼、表格和標題有沒有保留、哪一種格式轉得最好、哪一種掉了東西。
```

**Step 4：看懂一段程式**

```text
markitdown 是怎麼把 PDF 轉成文字的？請找出負責轉換 PDF 的程式檔，用白話說明：用了哪些套件、表格怎麼處理、什麼樣的 PDF 會轉不好（例如掃描檔）。只讀不改，說明時附上檔名和行號。
```

**Step 5：用它寫自己的小工具**

```text
/plan 請用 markitdown 的 Python 寫法（from markitdown import MarkItDown）寫一支 batch_convert.py，放在這個資料夾，不要放進 markitdown 資料夾：
1. 把指定資料夾裡所有 PDF、Word、PowerPoint、Excel 檔轉成 Markdown 存到 output/，檔名保留原副檔名（例如 test.pdf → test.pdf.md），避免主檔名相同時互相覆蓋。
2. 某個檔案轉換失敗就記下來，繼續轉下一個。
3. 最後印出成功和失敗的檔案清單。
先給我看計畫，我同意後再寫。寫完用 markitdown 資料夾裡的 .venv 執行，拿 markitdown/packages/markitdown/tests/test_files/ 實際跑一次。
```

**挑戰（選做）：跑專案自己的測試**

```text
請照 markitdown 專案的設定，執行 packages/markitdown 自己附的測試，告訴我通過、失敗、略過各幾個。失敗的只解釋原因，不要修改專案的任何檔案。
```

---

## 08 用程式做動畫影片

資料夾：`08-ai-workshop-remotion/`

**開始之前：確認工具**（自己的電腦缺工具時，改用 README〈需要的工具〉的安裝 prompt）

```text
請告訴我這台電腦上 node、npm、ffmpeg、ffprobe、LibreOffice（soffice）、pdftoppm 和 uv 的版本，也確認有沒有安裝 Noto Sans TC 中文字型。Remotion 需要 Node.js 20.19 以上。找不到的請列出來，先不要安裝。
```

**Step 1：安裝 Remotion 官方 skill**（在終端機執行，裝好後重新開啟 AI Agent 的對話）

```bash
npx skills add remotion-dev/skills@remotion-best-practices -a antigravity -a claude-code --copy -y
```

**Step 2：建立影片專案、打開預覽**

```text
請用 Remotion 在這個資料夾的 video/ 建立一個新的影片專案（空白範本，不要 Tailwind）。裝好後啟動 Remotion Studio，給我預覽的網址。
```

**Step 3.1：做一支 10 秒片頭並預覽**

```text
用 Remotion 做一支 10 秒的片頭，1920×1080、每秒 30 格：
1. 深色背景，加上慢慢變化的漸層。
2. 標題「讓 AI Agent 動手幫你做事」一個字一個字出現，第 3 秒出現副標題「單元 08：用程式做動畫影片」。
3. 最後 2 秒整個畫面淡出。
中文要清楚好讀，不能出現方框。做好後在 Remotion Studio 讓我預覽。
```

```text
標題再大一點，出現的速度慢一點；副標題改成從下往上滑入。
```

**Step 3.2：把片頭輸出成 MP4**

```text
在背景把 Intro 渲染成 MP4，存到 output/intro.mp4，不要切換我的視窗。輸出完告訴我影片的長度和檔案大小。
```

**Step 4：把 CSV 做成數據動畫**

```text
用 Remotion 把 example/臺灣採購經理人指數(pmi及nmi).csv 做成一支 30 秒的數據動畫，1920×1080：
1. 先用程式從 CSV 算出每年的 PMI、NMI 平均。NMI 是「-」的月份當成沒有資料，不要當成 0；2012 和 2026 不是完整年度，要標註。算好後先把年度平均表格給我看，我確認後再做影片。
2. 兩條折線從左到右慢慢畫出來，在 50 的地方畫一條虛線，標上「榮枯線」。
3. 標出 PMI 最高和最低的年份，並顯示數值。
4. 最後 5 秒用一句話總結近年的走勢。
影片裡的數字要從 CSV 讀出來，不要寫死在程式裡。
做好後不用開預覽，直接在背景渲染成 output/pmi.mp4，不要切換我的視窗。輸出完告訴我影片的長度和檔案大小。
```

**挑戰 A（選做）：把簡報做成影片**（先把簡報複製成 `example/pmi.pptx`）

```text
/plan 請用 Remotion 把 example/pmi.pptx 做成一支解說影片，採用 3M Post-it 便利貼風格：把每頁的重點整理在便利貼上，一張一張貼上畫面，搭配文字解說。
先給我看計畫，我同意後再做。最後輸出成 output/slides.mp4。
```

**挑戰 B（選做）：用 Windows 地端語音配音**

```text
請用這台 Windows 電腦內建的地端語音（繁體中文，例如 Yating、Hanhan 或 Zhiwei），把 output/slides.mp4 影片每頁的講者備註配成旁白，不要使用雲端語音服務。每頁停留的時間配合旁白長度，輸出成 output/slides-voice.mp4。
```

**補充（選做）：用 Gemini TTS 幫影片配音（`gemini-tts` skill）**

1. 在 `https://aistudio.google.com/api-keys` 申請金鑰，寫進 `08-ai-workshop-remotion/.env`（`GEMINI_API_KEY=你的金鑰`）。
2. 安裝 skill（裝好後開新對話）：

```bash
npx skills add gemini960114/skills --skill gemini-tts -a claude-code -a antigravity --copy -y
```

3. 查聲音與試聽（查聲音不會消耗 TTS 每日額度，可依總覽、國家／口音、風格／用途與音高篩選）：

```text
API key 在這個資料夾的 .env。請用 gemini-tts：
- 列出目前可用的聲音總數、各語言／國家數量，以及 30 個經典聲音
- 列出英式英文（en-GB）或日文女聲
- 列出教學主持（training / host）或說故事（storyteller）風格的中音女聲
```

```text
請用 gemini-tts 試聽 kore、puck、en-us-kira，用同一句話唸出來。
```

4. 幫 `output/pmi.mp4` 加上配音旁白：

```text
請用 gemini-tts 幫 output/pmi.mp4 加上繁體中文解說旁白，另存成 output/pmi-voice.mp4，不要覆蓋原片：
- API key 在這個資料夾的 .env。
- 先依影片長度幫我草擬一段簡短解說稿，我確認後再呼叫 TTS 產生配音。
- 聲音用預設 Kira，語氣用「沉穩自信的主持人口吻，親切、不誇張」。
```

5. 進階微調（調出台灣口音與開頭留白 0.8 秒；可單獨複製下方語氣描述套用到任何中文稿子）：

```text
請用 gemini-tts 幫 output/pmi.mp4 重新產生繁體中文配音，另存成 output/pmi-voice-tw.mp4，不要覆蓋原片：
- API key 在這個資料夾的 .env。
- 聲音先用 en-us-kira（如果你想比對，也可以另外幫我試聽一版 zh-cn-concierge-1）。
- 語氣請用：「台灣國語口音，親切自然、語調柔和不誇張，咬字清楚但不過度捲舌、不要兒化音，像台灣財經 Podcast 主持人一樣沉穩自信。」
- 講稿沿用上一版內容，開頭留白 0.8 秒。
```

```text
台灣國語口音，親切自然、語調柔和不誇張，咬字清楚但不過度捲舌、不要兒化音，像台灣財經 Podcast 主持人一樣沉穩自信。
```

---

## 09 分組專題：聽聲辨位

資料夾：`09-ai-workshop-sound-localization/`（開放式專題，下面的 prompt 要改成你們這組的情況再用）

**讀懂論文**

```text
請把 https://www.cs.purdue.edu/homes/chunyi/pubs/sensys106-beepbeep.pdf 下載到 papers/，讀完後用白話說明：
1. 兩支手機沒有對時，為什麼還能量出距離？請畫一張時間線圖說明它的公式。
2. 如果要「找出咳嗽聲來自哪一欄」，這個方法哪些地方可以直接用、哪些地方要改？
先不要寫程式。
```

**讀懂參考實作**

```text
請用 git clone 把 https://github.com/simonw/beep-locator 下載到 reference/，先不要安裝或執行。讀完後用白話說明：它怎麼算出每支手機的位置、怎麼定位嗶聲、怎麼排除不合理的結果。哪些部分可以用在我們的豬欄專題，哪些要改？
```

**釐清需求**

```text
/grill-me 我們這組要用 4 支手機和一台筆電，做一套找出「哪一欄在咳嗽」的系統：教室地板貼了 6 個豬欄，一支手機播放咳嗽聲，其他手機當麥克風。請一題一題問我問題，幫我們釐清需求和限制，最後整理成 docs/requirements.md。先不要寫程式。
```

**約定介面、分工**

```text
/plan 根據 docs/requirements.md 提出系統架構：手機網頁、伺服器、定位程式各做什麼，彼此之間傳什麼訊息。把訊息格式（附 JSON 範例）寫成 docs/protocol.md，並列出每個人可以分頭做的工作。先給我看計畫，我同意後再寫文件，先不要寫程式。
```

**各做各的**（以手機端為例）

```text
照 docs/protocol.md，只做「手機端」：網頁打開麥克風後持續收音，偵測到聲音事件時，回報這支手機自己錄音裡的樣本編號和音量。程式放在 project/phone/，不要改其他資料夾。做完告訴我怎麼在手機上測試。
```

**先模擬、再實測**

```text
先不用手機：用 Python 和 pyroomacoustics 模擬一間 6 m × 4 m 的教室，6 個豬欄和 4 支麥克風的位置照 docs/requirements.md。在每一欄各播放一次咳嗽聲，用我們的定位程式算出欄位，列出每一欄有沒有答對。
```

**分析實驗紀錄**

```text
這是我們 10 次測試的紀錄（實際欄位、系統回答、麥克風位置、當時的狀況）。請整理成表格、算出答對率，分析最常錯的是哪幾欄、可能的原因，並建議下一步只改哪一個地方。
```

---

## 10 填寫 PDF 申請表（旅遊不便險理賠）

資料夾：`10-ai-workshop-pdf-form/`

**安裝 `pdf` skill（選用，建議安裝）**

```bash
npx skills add anthropics/skills@pdf -a antigravity -a claude-code --copy -y
```

**範例一：單次完整指令**

```text
請幫我填寫 @[example/11301For.pdf] 這份旅遊不便險理賠申請書，填好後另存到 output/ 資料夾，不要覆蓋原檔。

【申請人基本資料】
- 姓名：王大明
- 出生日期：1980/05/15（民國 69 年 05 月 15 日）
- 身分證字號：A123456789
- 居住地址：110 台北市信義區市府路1號
- 聯絡電話：02-27208889 分機 123
- 行動電話：0912345678
- E-mail：daming.wang.demo@gmail.com

【保險金給付方式】
- 匯款至本人帳戶
- 戶名：王大明
- 金融機構：中華郵政（700）
- 分行名：台北府前郵局
- 帳號：00010060123451

【證明文件】
- 原機票行程單：@[example/04-機票行程單_eng.pdf]
- 航班取消通知、改簽通知、實際登機證：請讀取 `example` 資料夾內的所有文件。

【填寫規則】
1. 申請種類勾選「旅遊不便」，理賠類別勾選「班機延誤」。
2. 延誤時數＝「原班機預定起飛時間」到「改搭班機實際起飛時間」，兩者都用起飛地當地時間；Email 的寄送時間是台灣時間，不要拿來計算。
3. 若改簽通知與登機證不一致，以登機證為實際搭乘依據，並在第 2 頁「其他補述說明」註明：「收到改簽通知後，於 CID 機場櫃檯改搭較早班次 AA3989。」
4. 年份一律填民國年，勾選符號要置中於方框內。
5. 簽章欄留白，由本人親簽。
6. 填完後請把兩頁轉成圖片存到 output/ 讓我檢查，並列出你填入的航班資料與延誤時數計算過程。
```

**範例二：分階段互動版 — 步驟 1（先填表）**

```text
請幫我填寫 @[example/11301For.pdf]，填好後另存到 output/ 資料夾，不要覆蓋原檔。年份一律填民國年，簽章欄留白。

基本資料：王大明，1980/05/15，A123456789，居住地址：110 台北市信義區市府路1號，電話 02-27208889 分機 123，手機 0912345678，Email：daming.wang.demo@gmail.com

原機票請看 @[example/04-機票行程單_eng.pdf]，航班取消、改簽通知與登機證請看 `example` 資料夾內的文件。
延誤時數請用原班機預定起飛與改搭班機實際起飛時間（當地時間）計算；改簽信與登機證不一致時，以登機證為準。
匯款帳戶資料我等一下再提供，先空著。
```

**範例二：分階段互動版 — 步驟 2（補匯款帳戶，二選一）**

有存摺或網銀帳戶截圖時（拖曳圖片後送出）：

```text
請依這張圖片，幫我把匯款帳戶資訊補填進剛剛 output/ 裡的申請書，勾選「匯款本人帳戶」，並重新把兩頁轉成圖片讓我檢查。
```

沒有圖片時：

```text
請幫我把匯款帳戶補填進剛剛 output/ 裡的申請書，勾選「匯款本人帳戶」：戶名 王大明，中華郵政（700），台北府前郵局，帳號 00010060123451，並重新把兩頁轉成圖片讓我檢查。
```

---

## 11 參考現有網站做自己的互動網頁

資料夾：`11-ai-workshop-web-inspired/`

**Step 1：觀察參考網站，用 `/plan` 拆解互動架構**（先自己打開 `https://gemini960114.github.io/taiwan-series-island/` 看過一遍）

```text
/plan 請先分析這個參考網站的版面與互動架構：https://gemini960114.github.io/taiwan-series-island/

我們要借鏡它的互動概念（島嶼地圖＋浮動地標名牌＋側邊索引清單＋時段／天氣切換＋點擊展開資訊卡），但**完全不複製它的程式碼、主題、圖片或音檔**，而是改成做一個輕量的 **2D 互動探索島網頁（HTML/CSS/JS + SVG 或 Canvas）**，放在 app/ 資料夾，所有內容改由單一 JSON 檔（data/island.json）讀取。

請先讀取 @[example/campus-island.json] 的資料結構，幫我規劃：
1. 畫面區塊配置與使用者互動流程（桌機版與手機版）。
2. app/ 資料夾內的檔案分工（HTML、CSS、JS、data/island.json 如何分離）。
3. 本回合先做哪些核心功能，哪些留到下一輪迭代再加。

先給我計畫，我確認後再開始寫程式。
```

**Step 2：換成自己的主題，做出 2D 互動地圖初版**

```text
計畫沒問題，請開始在 app/ 資料夾實作第一版：
1. 先把 @[example/campus-island.json] 複製為 app/data/island.json（如果你想換成別的主題也可以先幫我換好，但保持相同的 JSON 結構）。
2. 用純前端（Vite 或直接 HTML/CSS/JS 都可以）做出 2D 互動島嶼地圖：使用 SVG 或 Canvas 繪製島嶼輪廓、海岸線與小徑，並把 JSON 裡的每個地標（x、y 百分比位置、icon、名稱）變成可點擊的浮動地標。
3. 嚴格做到資料與程式分離：地標、活動時程表、天氣選項與吉祥物介紹都要從 app/data/island.json 動態讀取，不要把資料寫死在 HTML 或 JS 裡。
4. 做一個側邊（或標籤分頁）索引清單，含「地標導覽」「活動時程」「吉祥物介紹」，點地圖或點清單都能同步高亮並顯示詳細資訊卡。
5. 每個地標和活動的 status 都要顯示成狀態標籤：標籤文字從 JSON 的 statusLabels 讀取，open／scheduled／delayed／closed 四種狀態要用不同顏色區分（即使目前資料只用到其中幾種）。
6. 加上時段／天氣切換按鈕（sunny、sunset、rain），切換時 2D 島嶼會改變背景色調與天氣效果（例如雨滴或夕陽漸層）。
7. 全部使用 Emoji 與自己繪製的向量圖形，不要複製任何外部圖片或音檔。

做完後幫我啟動本機測試伺服器，給我網址在瀏覽器打開檢查。
```

**Step 3：看畫面迭代改版（精簡首屏、手機版、合成音效）**

```text
我打開畫面看過第一版了，請幫我做這一輪 UX 改版（不用動 app/data/island.json 的結構）：
1. 精簡首屏：一打開網頁就直接進入 2D 互動島嶼，不要放整頁遮罩或跳出介紹卡，標題與控制列精簡貼齊上方即可。
2. 手機版響應式排版：螢幕寬度小於 768px 時，側邊清單自動改為下方抽屜或底部面板，地標名牌不要互相重疊遮擋。
3. 加入可開關的互動音效（預設靜音或提供一鍵開關按鈕）：請用瀏覽器內建的 Web Audio API 程式合成清脆的點擊聲與天氣切換音效，不要使用任何外部 MP3 音檔。
4. 整理上方控制按鈕與簡單的操作說明彈窗（Help）。

改完後請幫我確認畫面和 console 沒有錯誤，再讓我重新整理檢查。
```

**Step 4：體驗資料與程式分離（修改 JSON 模擬事件更新）**

```text
現在模擬活動當天突然下雨，戶外舞台的節目要移到室內。請「只修改 app/data/island.json」，不要改任何 HTML、CSS 或 JavaScript 程式碼：
1. 把 defaultWeather 從 "sunny" 改成 "rain"。
2. 在 spots 陣列新增第 7 個地標「大禮堂」（雨備場地），填入不重複的 id、座標 x/y、icon、開放時間與簡介。
3. 把 schedule 裡原本在「微風草地舞台（green-lawn）」的那場戶外活動移到大禮堂：spotId 改成大禮堂的 id、status 改成 "delayed"、時間延後 30 分鐘，標題加上「（改至大禮堂）」。

改完後告訴我改了哪幾行，我去重新整理網頁確認新地標、延後狀態和雨天預設畫面是否自動生效。
```

**Step 5：加上自動化資料檢查腳本（`npm run check`）**

```text
請幫我在 app/ 加上自動化資料檢查腳本 app/scripts/check-data.mjs（如果 app/ 還沒有 package.json，也請一併建立並設定 "check": "node scripts/check-data.mjs"）：
腳本要檢查 app/data/island.json：
1. 是否為合法 JSON，且包含 title、defaultWeather、weatherOptions、statusLabels、spots、schedule、mascotTeam。
2. spots 裡每個 id 不能重複，且 x、y 座標都必須是 0 到 100 之間的數字。
3. schedule 裡每一筆的 spotId，都必須找得到對應的 spot.id。
4. defaultWeather 必須存在於 weatherOptions 陣列中。
5. spots 和 schedule 裡每一筆的 status，都必須是 statusLabels 裡有定義的狀態。
檢查通過印出摘要並結束（exit code 0），有任何錯誤就列出原因並回傳非零結束碼。

寫完後先跑一次 npm run check 給我看結果；接著請示範故意把一筆 schedule 的 spotId 改錯，跑一次確認腳本抓得到錯誤，然後再改回正確的值。
```

**挑戰（選做）：讓 AI 拍作品介紹影片**（做完 Step 1–5 之後）

```text
我想幫做好的 app/ 拍一支 30～40 秒的介紹影片，請不要改動 app/data/island.json：
1. 先在網頁加上網址參數：#地標id 會直接打開那個地標的資訊卡，?weather=sunny、sunset、rain 會切換天氣。
2. 在 app/ 安裝 Playwright（只裝 Chromium），寫一支 app/scripts/record-video.mjs，並在 app/package.json 加上 "video": "node scripts/record-video.mjs"。
3. 腳本用無頭瀏覽器以 1280×720 開啟本機網頁（如果本機伺服器沒開，請先幫我啟動），等畫面載入完成後依序拍攝：全島畫面 3 秒 → 每個地標的資訊卡各停 3 秒 → 晴天、夕陽、雨天各 3 秒 → 回到全島畫面 3 秒。
4. 錄完用 ffmpeg 轉成 MP4，存到 app/output/intro.mp4。

寫完後執行 npm run video，告訴我影片的位置和長度，我自己打開來看。
```
