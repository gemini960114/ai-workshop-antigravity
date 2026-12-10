# 單元 09：分組專題 — 聽聲辨位：哪一欄的豬在咳嗽？

> 🌐 **語言**：[English](README.md) | 繁體中文

前面每個單元都有步驟和預期結果，這個單元沒有。各組用幾支手機和一台筆電，自己設計並做出一套「聽聲辨位」系統：聽到咳嗽聲，就說出是哪一欄。這份手冊提供情境、論文、線索和注意事項；用什麼方法、做到哪一關，由你們決定。

> 📥 **本單元上課簡報**：[下載 09-sound-localization.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/09-sound-localization.pptx)（15 頁，含講者備註）

> 🎬 **本單元教學影片**：[單元 09｜分組專題：聽聲辨位](https://youtu.be/g_-fL8TNlGk)（YouTube，4 分 24 秒，附繁體中文字幕；[英文版](https://youtu.be/1ZrlVmRaub8)）

> 📝 本單元是開放式專題，沒有標準答案。參考時間：半天（約 3 小時）可以做到關卡 1–2，一整天可以挑戰關卡 3–4。

| 內容 | 說明 |
| :--- | :--- |
| [情境：豬舍裡的咳嗽聲](#情境豬舍裡的咳嗽聲) | 為什麼要找出是哪一欄在咳嗽 |
| [課堂版任務與驗收](#課堂版任務與驗收) | 在教室地板貼出豬欄，怎麼測試 |
| [分組、器材與分工](#分組器材與分工) | 要準備什麼、誰做什麼 |
| [先讀這些](#先讀這些) | 一篇論文、一個參考實作 |
| [建議的關卡](#建議的關卡) | 從最簡單的做起，一關一關往上 |
| [起手 prompt](#起手-prompt) | 讀論文、釐清需求、約定介面、模擬、分析紀錄 |
| [線索：卡關時再打開](#線索卡關時再打開) | 前人踩過的坑 |
| [注意事項](#注意事項) | 防疫、隱私、音量、授權 |
| [參考資料](#參考資料) | 論文、工具、聲音素材 |

> [!IMPORTANT]
> 請用 Antigravity 的 **Open Folder** 開啟 `09-ai-workshop-sound-localization` 這個資料夾。各組的程式寫在這個資料夾裡的 `project/`，文件寫在 `docs/`。

## 為什麼這題 AI 不能代勞

AI 可以幫你寫程式，但它不知道教室裡的聲音是從哪裡來的。答案只存在真實世界，要靠你們的手機去量。這個專題裡，**AI 負責寫程式，你們負責設計實驗、收集資料、判斷對錯**。

---

## 情境：豬舍裡的咳嗽聲

呼吸道疾病是養豬場常見的問題，咳嗽是早期徵兆之一。但豬舍很大、豬很多，沒有人能整天守在旁邊聽。

- 比利時魯汶大學（KU Leuven）等團隊從 2000 年代起，就在豬舍裡裝麥克風，讓電腦自動辨識咳嗽聲。
- 有些研究更進一步，用多支麥克風收到同一聲咳嗽的**時間差**，算出咳嗽從哪裡來。目的是只處理那一欄的豬，不必整舍一起用藥。
- 2007 年的一篇研究，用 7 支吊在 1.2 公尺高的麥克風定位咳嗽，平均誤差在豬舍長邊約 ±61 公分、短邊約 ±34 公分。作者認為這樣就夠用了，因為**重要的是找出病豬在哪一欄，不一定要找出是哪一頭豬**。
- 這類研究已經發展成商用系統，例如 [SoundTalks](https://www.soundtalks.com/en)。國內也有臺大團隊用巡檢車結合影像和聲音，辨識豬隻的咳嗽（[iThome 報導](https://www.ithome.com.tw/news/147250)）。

---

## 課堂版任務與驗收

**場地**：教室地板用紙膠帶貼出 6 個「豬欄」，例如 2 排 × 3 欄、每欄 1.5 公尺 × 1.5 公尺，編號 A1–A3、B1–B3。

**系統**：

- **一支手機當「咳嗽的豬」**：放進某一欄，播放咳嗽聲。多久咳一次、播什麼聲音，自己設計。
- **其他手機當麥克風**：擺在豬欄周圍或上方，位置自己決定。
- **筆電**：跑伺服器並顯示結果，至少要顯示「哪一欄在咳嗽」。

**建議的驗收方式**（講師可以調整）：

1. **定位測試**：講師或別組把「咳嗽的豬」隨機放進一欄，系統回答欄位。測 10 次，記錄答對幾次。
2. **干擾測試**（做到關卡 4 才需要）：有人說話、拍手、關門時，系統不應該把它當成咳嗽。
3. **3 分鐘報告**：系統怎麼運作、最常錯在哪裡、為什麼。想挑戰的組，可以用單元 08 的 Remotion 把成果做成 1 分鐘影片。

---

## 分組、器材與分工

**每組 4–5 人**，準備：

- 每人一支手機，iPhone 和 Android 混用沒關係。手機要能上網，最好接著充電。
- 一台筆電：跑伺服器、顯示結果，也用來操作 Antigravity。
- 捲尺、紙膠帶；可以加上手機架或紙杯，讓手機立穩。
- 咳嗽聲：[`example/`](example/) 已附 4 段 5 秒的真實豬場咳嗽音檔（`pig_cough_01.wav`–`pig_cough_04.wav`，節錄自 aSwine，見 [`example/README.md`](example/README.md)），也可以先用人的咳嗽聲測試、自己錄，或下載[參考資料](#參考資料)裡的公開資料集。定位方法和咳嗽的是人還是豬無關。

**分工建議**：

| 角色 | 負責 |
| --- | --- |
| 手機端 | 打開麥克風、持續收音、偵測聲音事件，回報時間和音量 |
| 伺服器 | 讓手機加入，收集各手機的回報，把「同一個聲音」的回報配對起來 |
| 定位 | 從時間差或音量算出位置，換算成欄位 |
| 畫面與實驗 | 豬欄地圖、結果顯示、量位置、填寫實驗紀錄 |

每個人用自己的 AI 做自己的部分。**動手之前，全組先約定好手機和伺服器之間傳什麼訊息**（寫成 `docs/protocol.md`），大家照同一份約定做，最後才接得起來。想多人同時改同一個專案，可以照單元 05 的方式放上 GitHub（建議在 `project/` 裡或課程資料夾外另建新資料夾初始化 git，避免被本資料夾的 `.gitignore` 忽略）：一人建 repo，其他人 clone，每個人只改自己負責的資料夾。

---

## 先讀這些

1. **BeepBeep 論文**（[PDF](https://www.cs.purdue.edu/homes/chunyi/pubs/sensys106-beepbeep.pdf)）：兩支手機沒有對時，也能用聲音量出彼此的距離，十公尺內誤差約 1–2 公分。這是整個專題最關鍵的想法。
2. **beep-locator**（[文章](https://simonwillison.net/2026/nov/9/mysterious-beeps)、[GitHub](https://github.com/simonw/beep-locator)）：Simon Willison 用 AI coding agent 做出的完整系統，用來找出家裡一個神秘嗶聲的來源。手機和筆電掃 QR code 加入，互相嗶一聲就畫出彼此的位置，再用時間差定位嗶聲，誤差約 40 公分。
   - 可以讀、也可以借用它的程式（Apache-2.0 授權，要保留授權聲明並註明出處）。
   - 但目標不同：它找的是固定頻率的嗶聲；你們要找的是每次都不一樣的咳嗽，而且要回答「哪一欄」。
3. **豬咳嗽定位研究**：見[參考資料](#參考資料)的 Silva 等人（2008）和 Exadaktylos 等人（2007、2008）。

---

## 建議的關卡

過關條件是建議值，各組可以和講師討論調整。

| 關卡 | 目標 | 過關條件 |
| --- | --- | --- |
| **0. 起步** | 手機掃 QR code 加入，筆電上看到每支手機的即時音量 | 每支手機的麥克風都有反應 |
| **1. 最大聲的那欄** | 先用 3 欄、每欄放一支手機，誰收到的聲音最大就是那一欄 | 測 10 次，答對 8 次 |
| **2. 量距離** | 照 BeepBeep 量兩支手機之間的距離 | 和捲尺量的差 10 公分以內 |
| **3. 用時間差定位** | 6 欄、麥克風比欄位少，用到達時間差算出位置，再換算成欄位 | 測 10 次，答對 7 次 |
| **4. 只聽咳嗽** | 分辨咳嗽和說話、拍手、關門，只對咳嗽定位，統計每欄咳嗽次數 | 干擾聲不會被當成咳嗽 |
| **加分** | 不用捲尺、自動算出手機位置；咳嗽熱點圖；用 Remotion 做成果影片 | 自由發揮 |

> [!TIP]
> 關卡 1 是很實在的做法：真的豬舍也可以「每欄一支麥克風」，只是欄位一多，麥克風和線路就跟著變多。關卡 3 要回答的問題是：**能不能用更少的麥克風做到一樣的事？**

---

## 起手 prompt

不用照抄，改成你們這組的情況再用。

**讀懂論文**

```text
請把 https://www.cs.purdue.edu/homes/chunyi/pubs/sensys106-beepbeep.pdf 下載到 papers/，讀完後用白話說明：
1. 兩支手機沒有對時，為什麼還能量出距離？請畫一張時間線圖說明它的公式。
2. 如果要「找出咳嗽聲來自哪一欄」，這個方法哪些地方可以直接用、哪些地方要改？
先不要寫程式。
```

**讀懂參考實作**（用單元 07 的方法）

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

## 線索：卡關時再打開

先自己試，卡住了再點開。每一條都是前人（或 BeepBeep、beep-locator 的作者）踩過的坑。

### 手機與瀏覽器

<details>
<summary>手機打不開麥克風？</summary>

- 瀏覽器只允許 HTTPS 網頁使用麥克風（自己電腦上的 `localhost` 除外），所以手機連筆電的 `http://192.168.x.x` 會被擋。
- 最簡單的做法是 Cloudflare 的 Quick Tunnel：在筆電執行 `cloudflared tunnel --url http://localhost:8000`（埠號換成你們伺服器的），會得到一個 `https://….trycloudflare.com` 網址，做成 QR code 讓手機掃。
- Quick Tunnel 不用註冊帳號，但只適合測試：每次啟動網址都不同，知道網址的人都連得到。
- 先確認教室網路沒有擋 Cloudflare。

</details>

<details>
<summary>錄到的聲音怪怪的，嗶聲好像被消掉了？</summary>

- 瀏覽器預設會為了視訊通話，幫你「消除回音、降低雜音、自動調整音量」，這些處理會破壞定位需要的訊號。
- 打開麥克風時要關掉：`echoCancellation: false`、`noiseSuppression: false`、`autoGainControl: false`。
- 用 AudioWorklet 拿到原始的聲音樣本。

</details>

<details>
<summary>iPhone 的地雷</summary>

- 使用者要先點一下按鈕，網頁才能開始播放或收音。
- 螢幕一關，網頁就停止收音。用 Screen Wake Lock 讓螢幕保持亮著；切到別的 App 再回來時，要重新要求一次。
- 取樣率可能是 44.1 kHz 或 48 kHz：每支手機用自己的取樣率換算時間。
- 一支手機只當一支麥克風就好：手機雖然有好幾個麥克風，但瀏覽器通常只給一個聲道。

</details>

### 時間與距離

<details>
<summary>為什麼不能用手機的時鐘來算時間？</summary>

- 聲音每秒走約 343 公尺：時間差 1 毫秒，距離就差 34 公分。
- 手機之間透過網路對時，誤差常是幾毫秒到幾十毫秒，換算成距離就是好幾公尺。
- 所以聲音的到達時間，要用「這支手機自己錄音裡的第幾個樣本」來算，不要用 `Date.now()` 或伺服器收到訊息的時間。48 kHz 的一個樣本約 0.7 公分，精度很夠。

</details>

<details>
<summary>BeepBeep 的公式</summary>

A 先嗶、B 再嗶，兩支手機全程收音。每支手機只看自己的錄音：

- A 量：從聽到自己的嗶聲，到聽到 B 的嗶聲，隔了 ΔA。
- B 量：從聽到 A 的嗶聲，到聽到自己的嗶聲，隔了 ΔB。
- **距離 ≈ 聲速 × (ΔA − ΔB) ÷ 2**，再加上兩支手機各自喇叭到麥克風距離的平均（約幾公分）。

兩支手機時鐘的差距、播放的延遲都會互相抵銷。這是論文的第 7 式。

</details>

<details>
<summary>不同手機的錄音怎麼對齊？</summary>

- 定位咳嗽，要比較同一個聲音到達各支手機的時間，但每支手機的樣本編號起點都不同。
- 想法：校正時每支手機輪流嗶一聲，大家都錄到。既然知道（或量到）手機之間的距離，就能反推出各支手機錄音之間的時間差。
- 每支手機的時鐘快慢略有不同，幾分鐘後會累積出幾十公分的誤差，所以要定期重新校正。任何一支手機移動過，也要重新校正。

</details>

### 聲音訊號

<details>
<summary>怎麼找出嗶聲和咳嗽在錄音裡的位置？</summary>

- **校正用的嗶聲**：用掃頻聲（chirp，BeepBeep 用 2–6 kHz），把錄音和原本的訊號做互相關（cross-correlation），最高點就是到達時間。這比單純看音量準很多。
- **咳嗽**：每次都不一樣，沒有範本可以比對。可以先用「音量突然升高」找出事件，再把兩支手機錄到的片段做 GCC-PHAT，求出時間差。
- **回音**：教室回音很強，最高點不一定是最早到的聲音，要找「第一個夠高的點」。

</details>

<details>
<summary>怎麼排除錯誤的結果？</summary>

- **物理檢查**：同一個聲音到兩支手機的距離差，不可能大於這兩支手機之間的距離。超過的話，就是回音或配錯了聲音，丟掉。
- **多一支麥克風**：用多出來的那支，檢查答案前後一不一致。
- **多數決**：同一頭「豬」咳好幾聲，取最多次的答案。

</details>

<details>
<summary>用音量判斷要注意什麼？</summary>

- 距離加倍，音量大約少 6 dB（在空曠的地方；室內的回音會讓差距變小）。
- 每支手機麥克風的靈敏度不同，不能直接比較兩支手機的分貝數。要比較同一支手機的變化，或先用同一個聲音校正每支手機。
- 手機朝哪個方向、有沒有被手或桌子擋住，也會影響音量。研究也發現，豬舍裡每支麥克風聽到的咳嗽聲都不太一樣，要分開調整。

</details>

<details>
<summary>怎麼分辨咳嗽和其他聲音？</summary>

- Google 的 MediaPipe Audio Classifier（YAMNet 模型）可以在瀏覽器裡辨識 521 種聲音，包含「Cough」（咳嗽）、「Pig」（豬）、「Oink」（豬叫聲）。
- 注意：它的「Cough」主要是用人的咳嗽訓練的，拿來聽豬咳嗽，準不準要自己驗證。
- 也可以先用簡單的規則：咳嗽聲短而突然、頻率範圍寬，和說話的連續聲音不同。

</details>

### 擺位與教室

<details>
<summary>手機要怎麼擺？</summary>

- 在平面上定位，至少要 3 支麥克風，建議 4 支（多一支可以排除錯誤）。
- 不要排成一直線。聲源在麥克風圍起來的範圍內最準，在範圍外誤差會變很大。
- 手機之間距離 1–3 公尺，用捲尺量好位置，當作「標準答案」。
- 豬欄寬 1.5 公尺時，定位誤差小於半欄（約 75 公分），通常就能答對欄位。

</details>

<details>
<summary>很多組在同一間教室，聲音互相干擾怎麼辦？</summary>

- 每組分配一個頻段給校正用的嗶聲（例如第 1 組 2–3 kHz、第 2 組 3.5–4.5 kHz），偵測時只認自己的頻段。
- 咳嗽聲沒辦法分頻段：正式測試時各組輪流，或分散到教室角落和走廊。
- 音量不要開到最大。

</details>

### 測試與除錯

<details>
<summary>沒有手機也能先測試演算法嗎？</summary>

- 可以用 Python 的 pyroomacoustics 模擬教室的回音、麥克風和聲源的位置，產生「每支麥克風收到的聲音」，先在電腦上驗證定位程式。
- 也可以把一次測試的錄音存成檔案（只存在自己組的電腦），在電腦上反覆分析同一份資料，不必每改一次程式就重新測一次。

</details>

<details>
<summary>每次測試都要記錄</summary>

- 實驗紀錄表：時間、實際欄位、系統回答、麥克風位置、當時的狀況（有人說話？手機移動過？）。
- 一次只改一個地方再測，才知道是哪個改動有效。

</details>

---

## 注意事項

- **防疫**：不要為了錄音進入真的豬舍。養豬場有嚴格的防疫規定（例如防範非洲豬瘟），外人進出可能把病原帶進去。用公開資料集或自己錄的咳嗽聲就好。
- **隱私**：手機麥克風會收到教室裡的說話聲。只錄需要的片段，不上傳到外部服務，練習結束後刪除；開始收音前，先告訴周圍的人。
- **連線網址**：Quick Tunnel 的網址只要知道就連得到，只給組員；下課後關掉。
- **音量與聽力**：嗶聲不要開到最大，也不要對著耳朵播放。很高頻（15 kHz 以上）的聲音有些人聽得到，而且很刺耳，避免使用。
- **授權**：ESC-50 是 CC BY-NC 3.0、aSwine（[`example/`](example/) 內的豬咳嗽音檔）是 CC BY-NC 4.0（皆不能商用、要標示出處，詳見 [`example/README.md`](example/README.md)）；借用 beep-locator 的程式要保留 Apache-2.0 授權聲明。
- **這是學習專題**：豬隻的健康狀況，請交給獸醫判斷。

---

## 參考資料

### 論文

- Peng, C., Shen, G., Zhang, Y., Li, Y., & Tan, K. (2007). BeepBeep: A High Accuracy Acoustic Ranging System using COTS Mobile Devices. *ACM SenSys '07*. [DOI](https://doi.org/10.1145/1322263.1322265) · [PDF](https://www.cs.purdue.edu/homes/chunyi/pubs/sensys106-beepbeep.pdf)
- Silva, M., Ferrari, S., Costa, A., Aerts, J.-M., Guarino, M., & Berckmans, D. (2008). Cough localization for the detection of respiratory diseases in pig houses. *Computers and Electronics in Agriculture*, 64(2), 286–292. [DOI](https://doi.org/10.1016/j.compag.2008.05.024)
- Exadaktylos, V., Silva, M., Aerts, J.-M., Taylor, C. J., Ferrari, S., Guarino, M., & Berckmans, D. (2007). Online recognition and localisation of sick pig cough sounds. *ISAH 2007*, 615–620. [PDF](https://www.isah-soc.org/userfiles/downloads/proceedings/Proc_ISAH_2007_Volume_II/111_Exadaktylos.pdf)
- Exadaktylos, V., Silva, M., Ferrari, S., Guarino, M., Taylor, C. J., Aerts, J.-M., & Berckmans, D. (2008). Time-series analysis for online recognition and localization of sick pig (*Sus scrofa*) cough sounds. *The Journal of the Acoustical Society of America*, 124(6), 3803–3809. [DOI](https://doi.org/10.1121/1.2998780)
- Exadaktylos, V., Silva, M., Aerts, J.-M., Taylor, C. J., & Berckmans, D. (2008). Real-time recognition of sick pig cough sounds. *Computers and Electronics in Agriculture*, 63(2), 207–214. [DOI](https://doi.org/10.1016/j.compag.2008.02.010)
- Guarino, M., Jans, P., Costa, A., Aerts, J.-M., & Berckmans, D. (2008). Field test of algorithm for automatic cough detection in pig houses. *Computers and Electronics in Agriculture*, 62(1), 22–28. [DOI](https://doi.org/10.1016/j.compag.2007.08.016)
- Lagua, E. B., et al. (2023). Artificial Intelligence for Automatic Monitoring of Respiratory Health Conditions in Smart Swine Farming. *Animals*, 13(11), 1860. [DOI](https://doi.org/10.3390/ani13111860)（開放取用的文獻回顧）
- Knapp, C., & Carter, G. (1976). The generalized correlation method for estimation of time delay. *IEEE Transactions on Acoustics, Speech, and Signal Processing*, 24(4), 320–327. [DOI](https://doi.org/10.1109/TASSP.1976.1162830)（GCC-PHAT 的原始論文）

### 實作參考

- Simon Willison：[Locating the source of a mysterious beep with Claude](https://simonwillison.net/2026/nov/9/mysterious-beeps) · [beep-locator（GitHub）](https://github.com/simonw/beep-locator)
- MDN：[getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) · [MediaTrackConstraints](https://developer.mozilla.org/en-US/docs/Web/API/MediaTrackConstraints) · [AudioWorklet](https://developer.mozilla.org/en-US/docs/Web/API/AudioWorklet) · [Screen Wake Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API)
- [Cloudflare Quick Tunnels](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/)
- [MediaPipe Audio Classifier（Web）](https://developers.google.com/edge/mediapipe/solutions/audio/audio_classifier)
- [pyroomacoustics](https://pyroomacoustics.readthedocs.io/en/pypi-release/)（MIT 授權）

### 聲音素材

- [aSwine Audio Dataset](https://github.com/andremsouza/aswine)：巴西聖保羅大學（USP）約 15 小時的真實豬舍錄音（16 kHz `.wav`）與標註，包含「TosseEspirro」（咳嗽／打噴嚏），CC BY-NC 4.0，可直接下載；本單元的 [`example/`](example/) 已節錄其中 4 段 5 秒片段供課堂測試。
- [ESC-50](https://github.com/karolpiczak/ESC-50)：2,000 段 5 秒的環境聲音，包含「Pig」（豬叫聲）和「Coughing」（人的咳嗽），CC BY-NC 3.0。
- [AudioSet](https://research.google.com/audioset/)：Google 的聲音分類體系，有「Cough」、「Pig」、「Oink」等類別；YAMNet 就是用它訓練的。
- [Pig Cough Audio Recordings and Annotations（Zenodo）](https://doi.org/10.5281/zenodo.23767171)：100 段豬咳嗽錄音和標註，CC BY 4.0；檔案需要登入申請才能下載。

### 產業與新聞

- [SoundTalks](https://www.soundtalks.com/en)：魯汶大學研究衍生的豬隻呼吸健康監測系統。
- Farmers Weekly（2024）[報導](https://fwi.co.uk/livestock/pigs/pig-tech-promises-5-day-advantage-detecting-coughs)：SoundTalks 每個監測器有麥克風和溫濕度感測器，涵蓋半徑約 10 公尺；廠商宣稱能提早最多 5 天發現問題。
- iThome（2021）[報導](https://www.ithome.com.tw/news/147250)：臺大團隊用巡檢車結合影像和聲音，辨識豬隻咳嗽。

---

## 這個專題要練的事

- 真實世界的答案只能靠量測：AI 寫程式，你們設計實驗、收集資料、判斷對錯。
- 先讀論文找方法，再請 AI 實作；看不懂就追問。
- 多人合作要先約定介面，每個人的 AI 才能分頭做，最後接得起來。
- 失敗也是資料：記錄下來，一次只改一個地方，再測一次。

## 下一步

這是最後一個單元。整門課的 prompt 都整理在提示詞速查表。
