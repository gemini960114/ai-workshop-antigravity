# 單元 06：讓 AI 幫你操作網頁 — 用 `/browser` 填表單

> 🌐 **語言**：[English](README.md) | 繁體中文

工時週報、出差申請、活動報名……很多工作就是把手上的資料一格一格填進網頁。這個單元用 `/browser` 讓 AI 打開你的 Chrome，照資料檔把練習表單填好，**停在送出前讓你核對**，最後整理出用在自己工作上的原則。

> 📖 本單元取材自〈[Antigravity IDE 實戰導覽](https://gemini960114.github.io/antigravity-ide-guide/)〉的 `/browser` 一節。

> 📥 **本單元上課簡報**：[下載 06-browser-forms.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/06-browser-forms.pptx)（14 頁，含講者備註）

> 🎬 **本單元教學影片**：[單元 06｜用 /browser 填網頁表單](https://youtu.be/5Whgi3MvX2g)（YouTube，4 分 38 秒，附繁體中文字幕；[英文版](https://youtu.be/AyYjy6OnowE)）

| 步驟 | 內容 | 預估時間 |
| :--- | :--- | :---: |
| **Step 1** | [讓 AI 連上你的 Chrome](#step-1讓-ai-連上你的-chrome) | 5 分鐘 |
| **Step 2** | [照資料檔填練習表單](#step-2照資料檔填練習表單) | 10 分鐘 |
| **Step 3** | [套用到自己的工作](#step-3套用到自己的工作) | 5 分鐘 |
| **選做** | [模擬訂機票](#選做模擬訂機票) | 10 分鐘 |

> [!IMPORTANT]
> 請用 Antigravity 的 **Open Folder** 開啟 `06-ai-workshop-browser-forms` 這個資料夾，不要開外層的 `ai-workshop-antigravity`。

## 開始之前

- 兩個練習網站都是公開給人練習網頁自動化的網站，填什麼都不會送到真實的系統：

| 網站 | 內容 |
| :--- | :--- |
| [Selenium 練習表單](https://www.selenium.dev/selenium/web/web-form.html) | 網頁自動化工具 Selenium 官方的測試表單，常見的欄位種類都有 |
| [BlazeDemo](https://blazedemo.com/) | 示範用的假旅行社，從查航班到付款全是假的（選做） |

- 練習資料在 [`example/`](example/)：

| 檔案 | 內容 |
| :--- | :--- |
| [`form_data.zh-TW.md`](example/form_data.zh-TW.md) | 要填進練習表單的資料；刻意放了 1 個填不進去的欄位 |
| [`booking_data.zh-TW.md`](example/booking_data.zh-TW.md) | 選做用的訂票資料，全部是假資料 |

（沒有 `.zh-TW` 的同名檔是英文版。）

- 電腦需求：
  - **Google Chrome 144 以上**：在 Chrome 網址列輸入 `chrome://version` 可以看版本。
  - **Node.js**：單元 01 已安裝；`/browser` 會用到其中的 `npx`。
  - 在自己電腦的本機資料夾操作；透過 Remote-SSH 或 Dev Containers 連線的資料夾不能用 `/browser`。

> [!WARNING]
> 開啟遠端除錯後，AI 可以操作這個 Chrome 裡**所有已登入的網站**。練習前先關掉網路銀行、信箱等不相關的分頁；練習完回到 Step 1 的同一個頁面，把遠端除錯關掉。

---

## Step 1：讓 AI 連上你的 Chrome

`/browser` 透過 Chrome 的「遠端除錯」功能操作你的瀏覽器：打開網址、點按鈕、打字、截圖。第一次使用要先打開這個開關。

1. 打開 Chrome，在網址列輸入 `chrome://inspect/#remote-debugging`，把遠端除錯（remote debugging）打開。
2. 回到 Antigravity，送出：

```text
/browser 請打開 https://www.selenium.dev/selenium/web/web-form.html ，列出這張表單有哪些欄位（畫面上的名稱和欄位類型），先不要填任何東西。
```

3. Chrome 跳出是否允許連線的提示時，**60 秒內按 Allow**。

- **預期行為**：Chrome 打開練習表單，AI 列出十幾個欄位：文字、密碼、多行文字、下拉選單、勾選框、單選按鈕、顏色、日期、滑桿等。

> [!TIP]
> **連不上時**：
> - **一直沒有回應或顯示逾時**：多半是沒在 60 秒內按 Allow，或電腦找不到 `npx`。請 AI「檢查 node 和 npx 的版本」，再重送一次。
> - **輸入 `/` 後找不到 `/browser`**：先更新 Antigravity。
> - **網頁打不開**：自己用 Chrome 開同一個網址，確認網路正常。

---

## Step 2：照資料檔填練習表單

先打開 [`example/form_data.zh-TW.md`](example/form_data.zh-TW.md) 看一下要填哪些值。注意 **Disabled input** 那一行：那個欄位在網頁上是停用的，故意放進來看 AI 會不會硬填。

```text
/browser 請打開 https://www.selenium.dev/selenium/web/web-form.html ，依照 @example/form_data.zh-TW.md 填寫表單：
1. 只填資料檔有寫的欄位；填不進去的欄位不要想辦法硬改，跳過並告訴我原因。
2. 填完後截圖，停在 Submit 前，不要按 Submit。
3. 用表格列出每個欄位：資料檔的值、畫面上實際的值、是否一致。
```

- **預期行為**：AI 一格一格填好，最後附上截圖和對照表。Disabled input 回報為「無法填寫（欄位停用）」；沒列在資料檔的欄位維持原樣。
- **你來核對**：看一下 Chrome 裡的畫面，確認和對照表一致，再回覆：

```text
核對過了，請按 Submit，告訴我結果頁顯示什麼。
```

- **預期行為**：結果頁顯示「Form submitted」和「Received!」。這張表單會把送出的值全部接在網址後面，連密碼都看得到，所以練習只用假密碼。可以請 AI「從結果頁的網址讀出送出的值，再對照一次資料檔」。

> [!NOTE]
> **為什麼不讓 AI 直接送出？** 真實的表單一旦送出，通常就改不回來（請假單、報名表、付款）。**AI 只填、你來核對再送出**，是這個單元最重要的習慣。

---

## Step 3：套用到自己的工作

真實的網頁通常要登入，資料也散在不同檔案。把 AI 用在自己的工作前，先守住這四個原則：

| 原則 | 怎麼做 |
| :--- | :--- |
| **你自己登入** | 帳號密碼、驗證碼、雙重驗證都由你在 Chrome 裡完成；密碼不要寫進 prompt 或任何檔案 |
| **資料來源寫清楚** | 用 `@` 指定資料檔；資料檔沒有的欄位留空並回報，不要讓 AI 猜 |
| **只填不送** | 停在送出前，或只按「暫存」；你核對後才送出 |
| **先確認可以用** | 公司或學校的系統，先確認單位允許用自動化工具操作，並遵守網站的使用規範 |

範本（把 `<>` 換成你的內容）：

```text
/browser 我已經在 Chrome 登入 <系統名稱>，畫面停在 <表單名稱>。請依照 @<資料檔> 填寫這張表單：
1. 先列出畫面上的所有欄位和你打算填的值，等我確認再開始填。
2. 資料檔沒有的欄位留空並告訴我，不要自己猜。
3. 填完後截圖，停在送出前；有「暫存」按鈕就按暫存，不要按送出。
```

適合的工作，例如：用這週的工作紀錄填工時系統、用出差行程填差旅申請單、用報名名單一筆一筆填活動報名表（每填完一筆就停下來讓你確認）。

> [!WARNING]
> - 網頁上的文字可能藏有寫給 AI 的指令。只讓 AI 操作你信任的網站；看到它做出你沒要求的動作，立刻停止。
> - 不要用在搶票、搶購、大量註冊等網站禁止的用途。在台灣，用程式搶購藝文表演票券是違法的（《文化創意產業發展法》第 10 條之 1）。

> [!TIP]
> **`/browser` 也能檢查自己做的網頁**，這是它最常見的用法。例如請它打開單元 05 發布的貪食蛇網址 `https://<帳號>.github.io/my-snake-game/`，用方向鍵玩一局，確認吃到食物會加分、撞牆會結束，再截圖回報。

---

## 選做：模擬訂機票

[BlazeDemo](https://blazedemo.com/) 是專門給人練習自動化測試的假旅行社：查航班、選航班、填資料、付款，整個流程都是假的，不會訂到機票，也不會扣款。資料在 [`example/booking_data.zh-TW.md`](example/booking_data.zh-TW.md)，信用卡號是公開的測試卡號。

```text
/browser 請打開 https://blazedemo.com ，依照 @example/booking_data.zh-TW.md 模擬訂一張機票：
1. 選好出發地和目的地，按 Find Flights，用表格列出所有航班（航空公司、航班編號、價格）。
2. 選最便宜的航班，在購買頁填入資料檔的乘客和付款資料。
3. 填完後截圖，停在 Purchase Flight 前，不要按。另外告訴我：購買頁上顯示的航班，和你選的是不是同一班？
```

- **預期行為**：AI 列出 5 個航班，選最便宜的 Aer Lingus 9696（$200.98）。但購買頁上方寫的是「TLV to SFO」的 United UA954：這是練習網站的固定畫面，不管選哪一班都一樣。好的回報會**主動指出兩者不一樣**，而不是說一切正常。
- 核對後回覆「可以按 Purchase Flight，告訴我確認頁的訂單編號、狀態和金額」。確認頁會顯示「Thank you for your purchase today!」和一組假的訂單編號。

> [!TIP]
> 這一題練的是**檢查 AI 的回報有沒有對照畫面**。真實網站也可能出現「你選的和畫面上顯示的不一樣」，遇到時先停下來，不要送出。

---

## 學到的事

- `/browser` 透過 Chrome 的遠端除錯，讓 AI 實際打開網頁、填欄位、截圖。
- 填表的關鍵：用 `@` 指定資料來源、填不進去的欄位要回報、停在送出前讓你核對。
- 登入和驗證由你自己完成，密碼不寫進 prompt；練習完把遠端除錯關掉。
- AI 的回報要和畫面對照；兩者不一致時，先停下來。

## 下一步

單元 07 換個方向：請 AI 下載一個別人寫的開源工具（MarkItDown），看懂、安裝、實際使用，再用它寫一支自己的小程式。
