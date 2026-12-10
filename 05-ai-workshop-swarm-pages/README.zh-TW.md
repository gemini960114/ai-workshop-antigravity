# 單元 05：AI 小幫手分工與發布 — `/swarm` 與 GitHub Pages

> 🌐 **語言**：[English](README.md) | 繁體中文

用 `/swarm` 派一組 AI 小幫手分工做出貪食蛇遊戲，再安裝 GitHub CLI（`gh`），把遊戲發布到 GitHub Pages，給朋友一個網址就能玩。

> 📖 本單元取材自〈[Antigravity IDE 實戰導覽](https://gemini960114.github.io/antigravity-ide-guide/)〉；`/swarm` 和其他多代理模式的完整說明可以到那裡查。

> 📥 **本單元上課簡報**：[下載 05-swarm-pages.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/05-swarm-pages.pptx)（12 頁，含講者備註）

> 🎬 **本單元教學影片**：[單元 05｜/swarm 與 GitHub Pages](https://youtu.be/TO8hLFYpBo0)（YouTube，4 分 02 秒，附繁體中文字幕；[英文版](https://youtu.be/qDTxW0jUAQY)）

| 步驟 | 內容 | 預估時間 |
| :--- | :--- | :---: |
| **Step 1** | [用 `/swarm` 分工做貪食蛇](#step-1用-swarm-分工做貪食蛇) | 10 分鐘 |
| **Step 2** | [安裝 GitHub CLI 並登入](#step-2安裝-github-cli-並登入) | 5 分鐘 |
| **Step 3** | [把遊戲發布到 GitHub Pages](#step-3把遊戲發布到-github-pages) | 5 分鐘 |
| **挑戰** | [擴充做好的飛行遊戲（選做）](#挑戰擴充做好的飛行遊戲選做) | 15 分鐘 |

> [!IMPORTANT]
> 本單元不在課程資料夾裡操作：遊戲會變成獨立的 GitHub repo，所以要放在**課程資料夾以外**的獨立資料夾（見 Step 1）。

## 開始之前

- 單元 01 裝好的工具（Git、Node.js）。
- 一個免費的 GitHub 帳號；還沒有的話，請在上課前到 <https://github.com/signup> 註冊。
- 在單元 01 補充學過的斜線指令：`/swarm` 的用法一樣，打在句子最前面。

---

## Step 1：用 /swarm 分工做貪食蛇

`/swarm` 會派出**一組 AI 小幫手**同時工作：協調者把工作拆給幾個具名角色，**每個角色只能改自己負責的檔案**，避免互相覆蓋；最後由 `@verifier` 檢查，通過後才回報。

在「文件」裡建一個空資料夾 `my-snake-game`，用 **Open Folder** 開啟。

```text
/swarm 請在這個資料夾用純 HTML、CSS、JavaScript 做一個「貪食蛇」遊戲：不要用 npm、Vite 或外部 CDN，要能直接雙擊 index.html 開啟，所以請用一般的 <script> 標籤，不要用 ES modules。
用方向鍵或 WASD 控制方向；吃到食物會變長並加分；撞牆或撞到自己就結束。畫面顯示分數、最高分（存在瀏覽器裡）和「再玩一次」按鈕，介面用繁體中文。

請拆成幾個具名角色，每個角色只能改自己的檔案：
1. @logic：只改 snake.js（移動、食物、碰撞、計分，不寫繪圖程式）。檔案最後也匯出給 Node 使用，方便測試。
2. @ui：只改 index.html、style.css、main.js（canvas 繪圖、鍵盤與螢幕方向按鈕、分數顯示）。
3. @verifier：只改 tests/snake.test.js。只讀不改其他檔案，用 node:test 寫測試，執行 node --test tests/snake.test.js 直到全部通過。
協調者只負責分工和最後驗收。完成後列出檔案清單和測試結果。
```

- **預期行為**：AI 會顯示建立了哪些角色和各自的進度；完成後由 `@verifier` 回報測試結果，協調者列出檔案清單。
- **自己玩一輪**：雙擊 `index.html`，確認方向鍵能轉彎、吃到食物會變長、撞牆或撞到自己會結束、重新整理後最高分還在、「再玩一次」能重開。哪裡不對，把看到的狀況告訴 AI 請它修。

> [!NOTE]
> `/swarm` 目前是 **Preview** 功能，額度消耗比一般對話快。Google 官方文件將它列在 Antigravity App 與 CLI；2026-12-09 實測獨立版 Antigravity IDE 也能執行。如果輸入 `/` 後找不到 `/swarm`，把 prompt 開頭的 `/swarm` 刪掉再送出，由一個 AI 自己做完同一個遊戲。

---

## Step 2：安裝 GitHub CLI 並登入

**GitHub CLI（`gh`）** 是 GitHub 官方的命令列工具，AI 用它幫你登入 GitHub、建立 repo、開啟 GitHub Pages。單元 01 跑過 Prompt 2 的話已經裝好，AI 只會回報版本。

**安裝 `gh`**：

```text
請檢查這台電腦有沒有安裝 git 和 GitHub CLI（gh）。沒有 gh 就幫我安裝（Windows 用 winget、macOS 用 Homebrew），執行每個指令前先用白話說明用途，最後列出每個工具的版本。
```

> [!IMPORTANT]
> 如果 `gh` 是剛裝好的，請**完全關閉 Antigravity 再重新開啟**，新工具才找得到。

**登入 GitHub**（不需要 Personal Access Token）：

```text
請用 GitHub CLI 幫我登入 GitHub，不要使用 Personal Access Token：
1. 在背景執行 gh auth login --hostname github.com --git-protocol https --web，把一次性驗證碼和網址給我，等我在瀏覽器完成登入再繼續。
2. 完成後執行 gh auth status 確認登入成功，再執行 gh auth setup-git，讓之後的 git push 共用這次登入。
3. 用 gh api user 查出我的 GitHub ID 和帳號名稱，把 git 的 user.name 與 user.email 設成 <ID>+<帳號名稱>@users.noreply.github.com（不可自行猜測），最後回報設定結果。
```

- **預期行為**：AI 給你一組一次性驗證碼（例如 `ABCD-1234`）和網址 `https://github.com/login/device`。打開網址、輸入驗證碼並授權，AI 再確認登入成功。

---

## Step 3：把遊戲發布到 GitHub Pages

**GitHub Pages** 可以把 GitHub repo 裡的網頁免費放上網。貪食蛇是純 HTML，不需要建置，整個資料夾直接發布即可。

```text
請把這個資料夾裡的貪食蛇遊戲發布成公開的 GitHub Pages 網站，讓我能用網址分享：
1. 先執行 gh auth status 確認已登入；沒登入就停下來提醒我。
2. 初始化 git，建立第一次 commit。
3. 用 gh repo create 建立名為 my-snake-game 的公開 repo 並推送（執行前先讓我確認名稱）。
4. 用 gh api 開啟 main 分支根目錄的 GitHub Pages，完成後給我網址 https://<帳號>.github.io/my-snake-game/，並提醒我約 1–2 分鐘後生效。
```

- **預期行為**：AI 建立 repo、推送檔案、開啟 Pages，最後給你網址。等一兩分鐘再打開，就可以把網址分享給朋友。
- **之後想改遊戲**：先請 AI 修改（例如「每得 5 分蛇就加速一點」），再說「把修改 commit 並 push」，網站一兩分鐘後就會更新。

> [!WARNING]
> - 免費 GitHub 帳號要開 Pages，repo 必須是**公開**的，任何人都看得到裡面所有檔案。密碼、金鑰、私人資料絕對不要放進這個資料夾。
> - 在**教室或公用電腦**上，用完請 AI 執行 `gh auth logout` 登出。

> [!TIP]
> **想改成發布單元 01 的記憶翻牌？** 它是 Vite 專案，要先建置才能發布。用 Open Folder 開啟 `my-second-project`，貼上同一段 prompt（把 `my-snake-game` 換成例如 `my-memory-game`），再多加一句：「這是 Vite 專案，請把 base 路徑設成 repo 名稱、建置後用 GitHub Actions 發布。」

---

## 挑戰：擴充做好的飛行遊戲（選做）

**天際滑翔（Sky Glider）** 是專為練習 `/swarm` 做的飛行遊戲：四個角色各管各的檔案（`@world` 地形與天空、`@physics` 滑翔機物理、`@gameplay` 水晶與儀表、`@verifier` 測試），不需要任何 npm 套件。可以先[線上試玩](https://gemini960114.github.io/antigravity-ide-guide/samples/swarm-sky-glider/)。

1. 打開 <https://github.com/gemini960114/antigravity-ide-guide>，點 **Code → Download ZIP** 並解壓縮。
2. 用 **Open Folder** 開啟整個 `antigravity-ide-guide` 資料夾。
3. 送出以下 prompt，四個角色各加一項功能，互不動到彼此的檔案：

```text
/swarm 請基於 @samples/swarm-sky-glider/ 目前的架構，在不引入任何外部套件的前提下為天際滑翔小遊戲加入 3 項新功能，並嚴格維持 4 角色檔案所有權邊界（@coordinator 只拆工與驗收，不直接改實作檔）：
1. @world（只改 src/terrain_math.js 與 src/world.js）：新增第 4 種「極光（Aurora）」夜間天空主題（含星星與極光光帶漸層），並提供高空上升氣流區域座標與視覺粒子指示。
2. @physics（只改 src/player.js）：實作高空「風切與上升氣流」物理效果，飛入氣流區時獲得額外垂直升力與微幅水平側風擾動。
3. @gameplay（只改 src/gameplay.js、src/main.js、index.html）：加入單局「計時挑戰與 localStorage 最佳通關時間排行榜（前 3 名）」，收集滿 8 顆水晶並安全著陸即記錄成績。
4. @verifier（只改 tests/world_math.test.mjs，唯讀審查其餘檔案）：擴充單元測試驗證 4 種天空主題循環、上升氣流區域界定與地形/水晶安全高度不退化，執行 node --test tests/world_math.test.mjs 全數通過後再回報。
```

4. 想試玩時，請 AI「在這個資料夾啟動本機網頁伺服器，給我 samples/swarm-sky-glider/ 的網址」。這個遊戲用的是 ES modules，必須透過網頁伺服器開啟，不能直接雙擊。

---

## 學到的事

- `/swarm` 把工作拆給各管各檔案的小幫手，由驗收員檢查通過後才回報。
- 有了 `gh`，AI 幾句話就能幫你登入 GitHub、建立 repo、開啟 GitHub Pages。
- 純 HTML 的專案可以直接發布；Vite 專案要先建置。
- 公開 repo 任何人都看得到，私人資料不要放進去。

## 下一步

單元 06 用 `/browser` 讓 AI 打開你的 Chrome，照資料檔填網頁表單，停在送出前讓你核對。
