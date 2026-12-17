# 讓 AI Agent 動手幫你做事

> 🌐 **語言**：[English](README.md) | 繁體中文

**從第一次對話，到建立 Skill、分工協作與操作網頁。**

把 AI Agent 請進你的電腦和你的資料夾：在 Antigravity 用中文對話，請它讀論文、做網頁、把資料整理成 Office 文件，再把做對的流程存成自己的 Skill，下次一句話就能重複使用。接著更進一步：派一組 AI 小幫手分工、請 AI 幫你填網頁表單，並帶你讀懂、使用別人寫的開源程式。最後用程式做動畫影片，再分組用手機做一套聽聲辨位系統。

> 📖 **線上課程網站**：<https://gemini960114.github.io/ai-workshop-antigravity/zh-TW/>（含各單元簡報下載與教學影片）

## 下載課程

```bash
git clone https://github.com/gemini960114/ai-workshop-antigravity.git
```

> [!IMPORTANT]
> **每個單元都要用 Antigravity 的 Open Folder 打開「該單元的資料夾」**，例如 `04-ai-workshop-voucher-ocr`，**不要打開外層的 `ai-workshop-antigravity`**。
> AI Agent 只會讀取打開的那個資料夾裡的 skill 和設定，打開外層會找不到。

## 單元

| 單元 | 內容 | 你會學到 |
| --- | --- | --- |
| [00 雲端 vs 地端](00-ai-workshop-openai/README.zh-TW.md) | 同一篇論文、同樣三個問題，交給 ChatGPT 網頁和地端 AI 編輯器，再換 Gemini 檢核 | 地端 AI Agent 能直接讀寫你的檔案、換模型互相檢核 |
| [01 Antigravity 入門](01-ai-workshop-agy/README.zh-TW.md) | 安裝 Antigravity 與工具，做第一個網頁和記憶翻牌遊戲 | 跟 AI Agent 對話、請 AI 安裝工具 |
| [01 補充 Antigravity 常用指令與內建 Skills](01b-ai-workshop-agy-commands/README.zh-TW.md) | `+` `@` `/` 三個符號、`/plan` `/grill-me` `/goal` `/learn`、Antigravity 內建的 skill | 讓 AI 先規劃、先發問、自己做到完的日常指令 |
| [02 前端設計](02-ai-workshop-frontend-design/README.zh-TW.md) | 安裝 frontend-design skill，做品牌網頁，再做一次記憶翻牌 | 什麼是 skill、怎麼安裝；比較有無 skill 的差別 |
| [03 Office 文件處理](03-ai-workshop-office-skills/README.zh-TW.md) | CSV → Excel → 簡報、Word 報告 → PDF 講義 | 用 docx、pdf、pptx、xlsx skill 產出可用的文件 |
| [04 核銷憑證登錄 Excel](04-ai-workshop-voucher-ocr/README.zh-TW.md) | 看懂掃描發票 PDF → 填進 Excel → 把做法存成 skill | **建立自己的 Skill**，一句話重複使用；換另一家 AI 互相覆核 |
| [05 `/swarm` 與 GitHub Pages](05-ai-workshop-swarm-pages/README.zh-TW.md) | 派一組 AI 小幫手分工做貪食蛇，再用 `gh` 發布到 GitHub Pages | 讓 AI 小幫手各管各的檔案分工；把作品放上網 |
| [06 用 `/browser` 填網頁表單](06-ai-workshop-browser-forms/README.zh-TW.md) | 讓 AI 打開 Chrome，照資料檔填練習表單並停在送出前；選做：模擬訂機票 | 讓 AI 安全地操作網頁：你登入、它填寫、你核對後送出 |
| [07 讀懂並使用別人的程式碼](07-ai-workshop-codebase/README.zh-TW.md) | 下載 Microsoft 的 MarkItDown，看懂、安裝、轉檔，再寫一支批次轉檔工具 | 請 AI 帶你讀懂開源專案，變成自己的工具 |
| [08 用程式做動畫影片](08-ai-workshop-remotion/README.zh-TW.md) | 安裝 Remotion skill，做片頭、把 CSV 做成數據動畫，輸出 MP4 | 用程式做影片：數字精準、說一句就改、換資料就是新影片 |
| [09 分組專題：聽聲辨位](09-ai-workshop-sound-localization/README.zh-TW.md) | 分組用幾支手機做一套聲源定位系統，找出豬舍裡是哪一欄的豬在咳嗽 | 讀論文找方法、先約定介面再分工；AI 寫程式，人用實驗驗證 |
| [10 填寫 PDF 申請表](10-ai-workshop-pdf-form/README.zh-TW.md) | 讀機票行程單、航班取消／改簽信與登機證照片，填寫空白旅遊不便險理賠 PDF | 多文件交叉比對與衝突判斷、填寫無互動欄位的平面 PDF、轉圖驗收與簽章留白 |
| [11 參考現有網站做自己的互動網頁](11-ai-workshop-web-inspired/README.zh-TW.md) | 觀察棒球島範例網站的互動架構，改用自己的 JSON 資料做出 2D 互動探索島，再迭代改版並加上資料檢查腳本 | 借鏡架構不抄襲素材、JSON 資料與程式分離、逐步迭代改版與自動化檢查 |


> 📋 **提示詞速查表**：十三個單元會用到的 prompt 都整理在 [`tutorial.zh-TW.md`](tutorial.zh-TW.md)，上課時照順序複製貼上即可。

## 上課簡報與影片

各單元 README 開頭有簡報下載與教學影片連結；簡報檔在 [`PPTX/`](PPTX/)，影片放在 YouTube（附繁體中文字幕）：

| 單元 | 簡報 | 影片 |
| --- | --- | --- |
| 00 | [00-cloud-vs-local.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/00-cloud-vs-local.pptx) | [YouTube](https://youtu.be/QkUmEnTtMl4) |
| 01 | [01-antigravity.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/01-antigravity.pptx) | [YouTube](https://youtu.be/PQEkjWiNC5o) |
| 01 補充 | [01b-agy-commands.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/01b-agy-commands.pptx) | [YouTube](https://youtu.be/KugWeuQGfqY) |
| 02 | [02-frontend-design.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/02-frontend-design.pptx) | [YouTube](https://youtu.be/qVPdYf5CD2A) |
| 03 | [03-office-skills.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/03-office-skills.pptx) | [YouTube](https://youtu.be/FwIpKAJ2-vk) |
| 04 | [04-voucher-ocr.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/04-voucher-ocr.pptx) | [YouTube](https://youtu.be/XOs_Pf7QyjA) |
| 05 | [05-swarm-pages.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/05-swarm-pages.pptx) | [YouTube](https://youtu.be/TO8hLFYpBo0) |
| 06 | [06-browser-forms.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/06-browser-forms.pptx) | [YouTube](https://youtu.be/5Whgi3MvX2g) |
| 07 | [07-codebase.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/07-codebase.pptx) | [YouTube](https://youtu.be/JWwgXe90UF4) |
| 08 | [08-remotion.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/08-remotion.pptx) | [YouTube](https://youtu.be/Zr0-bcUNFyE) |
| 09 | [09-sound-localization.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/09-sound-localization.pptx) | [YouTube](https://youtu.be/g_-fL8TNlGk) |

單元 01 補充和單元 05–09 的簡報只有中文版；單元 00–09 皆有中文和英文的教學影片（單元 10–11 尚未製作簡報與影片）。


## 事前準備

- 課堂電腦已經裝好 Antigravity 和需要的工具（Git、Node.js、uv、LibreOffice、ffmpeg）。在自己的電腦上使用時，可以照 01 的步驟安裝。
- **05** 需要一個免費的 GitHub 帳號。
- **06** 需要 Google Chrome 144 以上。
- **08** 需要 Node.js 20.19 以上，每個影片專案約佔 700 MB；用在工作上之前請先確認 Remotion 的授權。
- **09** 每組需要 3–5 支有麥克風和喇叭的手機（每人用自己的即可）、一台筆電、捲尺和紙膠帶。

## 注意事項

- AI 每次產生的內容可能略有不同，和教材的範例結果不完全一樣是正常的。
- **AI 寫的東西也會出錯。** AI 寫進報告或試算表的數字，一律回到原始檔案確認（見 04）。
- 06 的 `/browser` 會操作你自己的 Chrome：練習前關掉不相關的分頁，練習完把遠端除錯關掉。
- 04 的公開版只附去識別化的練習憑證；真實憑證與帳務資料不放在 GitHub。
- 09 會用手機麥克風收音：只錄需要的片段，不上傳到外部服務，練習結束後刪除；也不要為了錄音進入真的豬舍（養豬場有嚴格的防疫規定）。
- 10 的公開版只附去識別化的模擬行程、信件與登機證樣本；真實保單與個人資料不放在 GitHub。
- 11 的練習請勿複製範例網站的原始碼、音檔或人物圖片，一律使用虛構資料、自有／無版權素材或 Web Audio 合成音效。
