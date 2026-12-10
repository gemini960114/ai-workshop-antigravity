# 單元 07：讀懂並使用別人的程式碼 — 以 MarkItDown 為例

> 🌐 **語言**：[English](README.md) | 繁體中文

GitHub 上有很多好用的開源工具，但 README 多半寫給工程師看，安裝步驟又長。這個單元請 AI 幫你下載一個真實的開源專案：先看懂它，再照 README 安裝、拿來轉檔，最後用它寫一支自己的小工具。

練習的專案是 Microsoft 的 **[MarkItDown](https://github.com/microsoft/markitdown)**：把 PDF、Word、PowerPoint、Excel 等檔案轉成 Markdown 純文字，方便交給 AI 閱讀。它採用 MIT 授權，可以自由使用。

> 📥 **本單元上課簡報**：[下載 07-codebase.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/07-codebase.pptx)（11 頁，含講者備註）

> 🎬 **本單元教學影片**：[單元 07｜讀懂並使用別人的程式碼](https://youtu.be/JWwgXe90UF4)（YouTube，3 分 51 秒，附繁體中文字幕；[英文版](https://youtu.be/2aQK5H-qPf0)）

| 步驟 | 內容 | 預估時間 |
| :--- | :--- | :---: |
| **Step 1** | [下載並看懂專案](#step-1下載並看懂專案) | 5 分鐘 |
| **Step 2** | [照 README 安裝](#step-2照-readme-安裝) | 5 分鐘 |
| **Step 3** | [拿測試檔試轉](#step-3拿測試檔試轉) | 5 分鐘 |
| **Step 4** | [看懂一段程式](#step-4看懂一段程式) | 5 分鐘 |
| **Step 5** | [用它寫自己的小工具](#step-5用它寫自己的小工具) | 10 分鐘 |
| **挑戰** | [跑專案自己的測試（選做）](#挑戰跑專案自己的測試選做) | 10 分鐘 |

> [!IMPORTANT]
> 本單元不在課程資料夾裡操作：請在「文件」裡建一個空資料夾 `codebase-practice`，用 **Open Folder** 開啟。

## 開始之前

- 單元 01 裝好的 Git 和 uv（uv 會自己準備 Python，不用另外安裝）。
- 網路連線：安裝時會下載不少套件，需要幾分鐘。

> [!TIP]
> **挑一個可以放心用的專案**，先看三件事：有沒有清楚的授權（License）、最近有沒有人維護、使用的人多不多。MarkItDown 三項都符合。來路不明的程式碼不要執行。

---

## Step 1：下載並看懂專案

```text
請用 git clone 把 https://github.com/microsoft/markitdown 下載到這個資料夾。先不要安裝或執行任何程式，讀完 README 和資料夾結構後，用白話告訴我：
1. 這個工具能做什麼、適合誰用。
2. 主要的程式碼在哪個資料夾，裡面各部分大概負責什麼。
3. 安裝需要什麼（Python 版本、選用套件），授權是什麼。
```

- **預期行為**：左側多出 `markitdown` 資料夾。AI 說明它能把 PDF、Word、PowerPoint、Excel、HTML、圖片等檔案轉成 Markdown；主程式在 `packages/markitdown/src/markitdown/`，每種格式各有一個轉換器，放在 `converters/`；需要 Python 3.10–3.14；MIT 授權。
- **看不懂就追問**，例如「Markdown 是什麼？為什麼 AI 比較好讀？」、「`packages` 底下為什麼有好幾個資料夾？」

---

## Step 2：照 README 安裝

```text
請照 markitdown 的 README 裡「從原始碼安裝」的方式安裝：用 uv 在 markitdown 資料夾裡建立 Python 3.12 的虛擬環境 .venv，再用 uv pip install 安裝 packages/markitdown，並加上 [all] 選項。執行每個指令前先用白話說明用途；裝好後執行 markitdown --version 確認。
```

- **預期行為**：AI 執行 `uv venv --python=3.12 .venv` 和 `uv pip install -e 'packages/markitdown[all]'`，最後顯示版本號。
- **為什麼要用虛擬環境（`.venv`）**：套件只裝在這個資料夾裡，不影響電腦上其他 Python 程式；不想要了，整個資料夾刪掉就乾淨了。
- **安裝失敗時**：請 AI「讀錯誤訊息，用白話說明原因，再提出修正方法」，同意後再讓它修。

---

## Step 3：拿測試檔試轉

專案自己附了一批測試用的檔案，放在 `packages/markitdown/tests/test_files/`，拿來試用最方便。

```text
請用剛裝好的 markitdown 指令，把 markitdown/packages/markitdown/tests/test_files/ 裡的 test.pdf、test.docx、test.pptx、test.xlsx 各轉成 Markdown，保留原副檔名存到這個資料夾的 output/（例如 test.pdf.md、test.docx.md，避免同名覆蓋，也不要存進 markitdown 資料夾）。轉完用表格告訴我：每個檔案的內容大概是什麼、表格和標題有沒有保留、哪一種格式轉得最好、哪一種掉了東西。
```

- **預期行為**：`output/` 多出 4 個 `.md` 檔，AI 附上比較表。打開一兩個 `.md`，和原始檔對照看看。
- **換成自己的檔案**：用 **`+` → Files** 附加單元 00 的論文 `measuring-how-ai-agents-handle-wet-lab-science.pdf`，或你自己的 PDF，再說「用 markitdown 把附上的檔案轉成 Markdown，存到 output/」。

---

## Step 4：看懂一段程式

```text
markitdown 是怎麼把 PDF 轉成文字的？請找出負責轉換 PDF 的程式檔，用白話說明：用了哪些套件、表格怎麼處理、什麼樣的 PDF 會轉不好（例如掃描檔）。只讀不改，說明時附上檔名和行號。
```

- **預期行為**：AI 找到 `converters/_pdf_converter.py`，說明它用 pdfminer.six 和 pdfplumber 抽出文字和表格。掃描的 PDF 只有圖片、沒有文字，所以轉不出內容，要另外做 OCR（文字辨識）。單元 04 的掃描發票，就是請 AI 直接看圖辨識的。
- 點 AI 附上的檔名和行號，可以直接跳到那段程式。

---

## Step 5：用它寫自己的小工具

讀懂之後，就能用它的 Python 寫法，組出符合自己需求的小工具：

```text
/plan 請用 markitdown 的 Python 寫法（from markitdown import MarkItDown）寫一支 batch_convert.py，放在這個資料夾，不要放進 markitdown 資料夾：
1. 把指定資料夾裡所有 PDF、Word、PowerPoint、Excel 檔轉成 Markdown 存到 output/，檔名保留原副檔名（例如 test.pdf → test.pdf.md），避免主檔名相同時互相覆蓋。
2. 某個檔案轉換失敗就記下來，繼續轉下一個。
3. 最後印出成功和失敗的檔案清單。
先給我看計畫，我同意後再寫。寫完用 markitdown 資料夾裡的 .venv 執行，拿 markitdown/packages/markitdown/tests/test_files/ 實際跑一次。
```

- **預期行為**：AI 先交計畫；你同意後，它寫好 `batch_convert.py`，實際跑一次，回報成功和失敗的清單。
- 以後要整批轉換論文或講義，請 AI 用這支程式轉就好。

> [!TIP]
> 想下次一句話就能用？照單元 04 的做法，把這個流程存成自己的 skill。

---

## 挑戰：跑專案自己的測試（選做）

開源專案通常附有自動測試，用來確認程式改了之後沒有壞掉。

```text
請照 markitdown 專案的設定，執行 packages/markitdown 自己附的測試，告訴我通過、失敗、略過各幾個。失敗的只解釋原因，不要修改專案的任何檔案。
```

- **預期行為**：AI 從 `pyproject.toml` 找出測試的設定和需要的套件，安裝後執行，最後回報結果。有些測試需要網路或雲端服務，被略過或失敗都可能發生，重點是看懂原因。

---

## 學到的事

- 先請 AI 讀懂 README 和資料夾結構，再安裝；來路不明的程式碼不執行。
- 用虛擬環境安裝，不會弄亂電腦上其他程式。
- 專案附的測試檔，是了解工具能做什麼、做不到什麼最快的方法。
- 讀懂之後，就能用它的 Python 寫法組出自己的小工具。

## 下一步

單元 08 請 AI 用 Remotion 把文字和資料做成動畫影片：數字精準、說一句就能改，換一份資料就是一支新影片。
