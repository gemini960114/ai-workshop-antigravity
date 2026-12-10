# Unit 05: A Team of AI Helpers and Publishing — `/swarm` and GitHub Pages

> 🌐 **Language**: English | [繁體中文](README.zh-TW.md)

Send a small team of AI helpers to build a Snake game with `/swarm`, then install GitHub CLI (`gh`) and publish the game to GitHub Pages so anyone can play it from a link.

> 📖 This unit is based on the [Antigravity IDE guide](https://gemini960114.github.io/antigravity-ide-guide/) (in Traditional Chinese), which explains `/swarm` and the other multi-agent modes in detail.

> 📥 **Unit Slides**: [Download 05-swarm-pages.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/05-swarm-pages.pptx) (12 slides, with speaker notes; Chinese only, no English version yet)

> 🎬 **Tutorial Video**: [Unit 05 | /swarm and GitHub Pages](https://youtu.be/qDTxW0jUAQY) (YouTube, 4 min 20 sec, English narration with English subtitles; [Chinese version](https://youtu.be/TO8hLFYpBo0))

| Step | Content | Est. Time |
| :--- | :--- | :---: |
| **Step 1** | [Build a Snake Game with `/swarm`](#step-1-build-a-snake-game-with-swarm) | 10 min |
| **Step 2** | [Install GitHub CLI and Sign In](#step-2-install-github-cli-and-sign-in) | 5 min |
| **Step 3** | [Publish the Game to GitHub Pages](#step-3-publish-the-game-to-github-pages) | 5 min |
| **Challenge** | [Extend a Finished Flight Game (Optional)](#challenge-extend-a-finished-flight-game-optional) | 15 min |

> [!IMPORTANT]
> This unit does not work inside the course folder: the game becomes its own GitHub repository, so it needs its own folder **outside the course folder** (see Step 1).

## Before You Start

- The tools installed in Unit 01 (Git and Node.js).
- A free GitHub account. If you don't have one yet, sign up at <https://github.com/signup> before class.
- The slash commands from the Unit 01 Supplement: `/swarm` works the same way—type it at the very start of the message.

---

## Step 1: Build a Snake Game with /swarm

`/swarm` sends **a team of AI helpers** to work at the same time. A coordinator splits the work into named roles, **each role edits only its own files** so they don't overwrite each other, and a `@verifier` checks the result before anything is reported back.

Create an empty folder named `my-snake-game` in `Documents` and open it with **Open Folder**.

```text
/swarm In this folder, build a "Snake" game with plain HTML, CSS, and JavaScript: no npm, no Vite, no external CDN. It must open by double-clicking index.html, so use regular <script> tags, not ES modules.
Arrow keys or WASD steer the snake; eating food makes it longer and adds to the score; hitting a wall or itself ends the game. Show the score, the best score (saved in the browser), and a "Play Again" button.

Split the work into named roles; each role may edit only its own files:
1. @logic: only snake.js (movement, food, collisions, score; no drawing code). At the end of the file, also export the functions for Node so they can be tested.
2. @ui: only index.html, style.css, and main.js (drawing on a canvas, keyboard and on-screen arrow buttons, score display).
3. @verifier: only tests/snake.test.js. Read the other files without changing them, write tests with node:test, and run node --test tests/snake.test.js until every test passes.
The coordinator only splits the work and checks the final result. When done, list the files and the test results.
```

- **Expected Behavior**: The AI shows the roles it created and their progress. When they finish, `@verifier` reports the test results and the coordinator lists the files.
- **Play a round**: double-click `index.html`. Check that the snake turns with the arrow keys, grows when it eats, and stops when it hits a wall or itself; that the best score is still there after you refresh; and that "Play Again" starts a new game. If something is wrong, describe what you see and ask the AI to fix it.

> [!NOTE]
> `/swarm` is a **Preview** feature and uses your quota faster than a normal conversation. Google's documentation lists it for the Antigravity app and CLI; in a test on 2026-12-09 it also ran in the standalone Antigravity IDE. If `/swarm` doesn't appear when you type `/`, delete `/swarm` from the start of the prompt and send the rest: a single AI will build the same game on its own.

---

## Step 2: Install GitHub CLI and Sign In

**GitHub CLI (`gh`)** is GitHub's official command-line tool. The AI uses it to sign you in to GitHub, create a repository, and turn on GitHub Pages. If you ran Prompt 2 in Unit 01, it is already installed and the AI will just report its version.

**Install `gh`**:

```text
Check whether git and GitHub CLI (gh) are installed on this computer. If gh is missing, install it (winget on Windows, Homebrew on macOS). Explain what each command does before running it, and finally show me the version of each tool.
```

> [!IMPORTANT]
> If `gh` was just installed, **close Antigravity completely and reopen it** so the new tool can be found.

**Sign in to GitHub** (no Personal Access Token needed):

```text
Please sign me in to GitHub with GitHub CLI, without using a Personal Access Token:
1. Run gh auth login --hostname github.com --git-protocol https --web in the background, show me the one-time code and the link, and wait until I finish signing in in the browser.
2. Then run gh auth status to confirm, and run gh auth setup-git so that git push uses the same sign-in.
3. Use gh api user to look up my GitHub ID and username, and set git's user.name and user.email to <ID>+<username>@users.noreply.github.com (do not guess them). Report the result.
```

- **Expected Behavior**: The AI shows a one-time code (like `ABCD-1234`) and the link `https://github.com/login/device`. Open the link, enter the code, and approve; the AI then confirms that you are signed in.

---

## Step 3: Publish the Game to GitHub Pages

**GitHub Pages** hosts a website for free, straight from a GitHub repository. The Snake game is plain HTML with no build step, so the folder can be published as it is.

```text
Please publish the Snake game in this folder as a public GitHub Pages site so I can share it with a link:
1. Run gh auth status first; if I'm not signed in, stop and tell me.
2. Initialize git and make the first commit.
3. Create a public repository named my-snake-game with gh repo create and push to it (ask me to confirm the name first).
4. Turn on GitHub Pages for the main branch (root folder) using gh api, then give me the URL https://<username>.github.io/my-snake-game/ and remind me that it takes 1–2 minutes to go live.
```

- **Expected Behavior**: The AI creates the repository, pushes the files, turns on Pages, and gives you the link. Wait a minute or two, open it, and share it with a friend.
- **Update the game later**: ask for a change (for example, "Make the snake speed up every 5 points"), then say "Commit and push the change." The site updates within a minute or two.

> [!WARNING]
> - On a free GitHub account, Pages requires a **public** repository: anyone can see every file in it. Never put passwords, keys, or private data in this folder.
> - On a **classroom or shared computer**, sign out when you are done by asking the AI to run `gh auth logout`.

> [!TIP]
> **Want to publish the Memory Match game from Unit 01 instead?** It is a Vite project, so it has to be built first. Open `my-second-project` with Open Folder, use the same prompt (with `my-snake-game` changed to something like `my-memory-game`), and add one more line: "This is a Vite project: set the base path to the repository name, build it, and publish it with GitHub Actions."

---

## Challenge: Extend a Finished Flight Game (Optional)

**Sky Glider** is a flight game made for practicing `/swarm`. Four roles each own their own files (`@world` for the terrain and sky, `@physics` for the glider, `@gameplay` for crystals and the HUD, and `@verifier` for the tests), and it needs no npm packages. [Play it online](https://gemini960114.github.io/antigravity-ide-guide/samples/swarm-sky-glider/) first.

1. Open <https://github.com/gemini960114/antigravity-ide-guide>, click **Code → Download ZIP**, and unzip it.
2. Use **Open Folder** to open the whole `antigravity-ide-guide` folder.
3. Send this prompt; the four roles add one feature each, without touching each other's files:

```text
/swarm Based on the current architecture in @samples/swarm-sky-glider/, add three features to the Sky Glider game without any external packages. Keep the file ownership of the four roles strictly (the coordinator only splits the work and checks the result; it does not edit the game files):
1. @world (only src/terrain_math.js and src/world.js): add a fourth sky theme, "Aurora", for night flying (stars and aurora bands), and provide the coordinates of updraft zones high in the sky, with particles that show where they are.
2. @physics (only src/player.js): flying into an updraft zone gives extra lift and a slight sideways wind.
3. @gameplay (only src/gameplay.js, src/main.js, and index.html): add a timed challenge with a top-3 best-time leaderboard saved in the browser; a run counts when all 8 crystals are collected and the glider lands safely.
4. @verifier (only tests/world_math.test.mjs; read the other files without changing them): extend the tests to cover the four-theme cycle, the updraft zones, and the safe heights of the terrain and crystals. Report only after node --test tests/world_math.test.mjs passes.
```

4. To play, ask: "Start a local web server in this folder and give me the URL for samples/swarm-sky-glider/." The game uses ES modules, so it must be opened through a web server rather than by double-clicking.

---

## What You Learned

- `/swarm` splits a job among helpers who each own different files, with a verifier checking the result before anything is reported back.
- `gh` lets the AI sign you in to GitHub, create a repository, and turn on GitHub Pages in a few sentences.
- A plain HTML project can be published as it is; a Vite project has to be built first.
- A public repository is visible to everyone: keep private data out of it.

## Next Step

In Unit 06, `/browser` lets the AI open your Chrome and fill in a web form from a data file, stopping before Submit so you can check it.
