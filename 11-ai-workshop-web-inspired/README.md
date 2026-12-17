# Unit 11: Build Your Own Interactive Web App Inspired by a Reference Site

> 🌐 **Language**: English | [繁體中文](README.zh-TW.md)

You don't have to design an interactive website from a blank slate. When you find a live site whose layout and interaction style you admire, you can have the AI Agent study how it works, **borrow only the interaction patterns without copying its code or assets**, swap in your own theme backed by a clean JSON data file ([`example/campus-island.en.json`](example/campus-island.en.json)), build a lightweight **2D interactive island map (SVG/Canvas)** in one session, refine the UX by looking at the screen, practice updating events in JSON without touching code, and add an automated data validation script.

| Step | Content | Est. Time |
| :--- | :--- | :---: |
| **Step 1** | [Study the Reference Site & Break Down Its Architecture with `/plan`](#step-1-study-the-reference-site--break-down-its-architecture-with-plan) | 5 min |
| **Step 2** | [Switch to Your Own Theme & Build a 2D Interactive Map](#step-2-switch-to-your-own-theme--build-a-2d-interactive-map) | 10 min |
| **Step 3** | [Iterate by Looking at the Screen (Cleaner Hero, Mobile Layout, Synth Audio)](#step-3-iterate-by-looking-at-the-screen-cleaner-hero-mobile-layout-synth-audio) | 8 min |
| **Step 4** | [Separate Data from Code (Update JSON to Simulate Live Events)](#step-4-separate-data-from-code-update-json-to-simulate-live-events) | 7 min |
| **Step 5** | [Add an Automated Data Check Script (`npm run check`)](#step-5-add-an-automated-data-check-script-npm-run-check) | 5 min |
| **Stretch Goals** | [Publish Online, Make a Video, or Upgrade to 3D](#stretch-goals-optional) | Optional |

> [!IMPORTANT]
> Use Antigravity's **Open Folder** to open the `11-ai-workshop-web-inspired` folder, not the outer `ai-workshop-antigravity` folder.

## Before You Start

- **Reference website (open it in your browser first)**:

| Link | Purpose |
| :--- | :--- |
| [Taiwan Series Baseball Island (Live Demo)](https://gemini960114.github.io/taiwan-series-island/) | Live interactive island layout for inspiration: island map, floating landmark labels, sidebar index list, weather/time toggle, and detail cards |
| [taiwan-series-island (GitHub Repository)](https://github.com/gemini960114/taiwan-series-island) | Real 15-commit development and maintenance history for case-study reference |

- **Starter sample data**: located in [`example/`](example/), providing a clean fictional JSON dataset so data and code stay strictly separated and validation scripts are easy to write:

| File | Contents |
| :--- | :--- |
| [`example/campus-island.en.json`](example/campus-island.en.json) | Fictional English "Science Park Open House — Explorer Island" dataset (6 landmarks, 4 scheduled events, 3 fictional mascots) |
| [`example/campus-island.json`](example/campus-island.json) | Traditional Chinese version with the exact same JSON schema |

- **Default target is a 2D interactive map (SVG/Canvas)**: building a full Vite + Three.js 3D island from scratch takes too long for a single workshop session. Here you complete the entire workflow with a fast 2D map first, and leave 3D as an optional stretch challenge.

> [!WARNING]
> **Copyright, Licensing, and Likeness Rules**
> - **Borrow layout and interaction ideas—never copy source code or media assets.**
> - This unit intentionally does **not** copy any audio files, source code, or character illustrations from the reference repository. Use fictional character names, Emoji or self-drawn SVG graphics, and **Web Audio API synthesized sound effects** (or your own / explicitly license-free CC0 assets)—never real-person likenesses or uncredited music.
> - If you later ask the AI to search the web for real public information (such as event hours or venue notes), always require **source URLs** and verify every fact yourself before saving it to JSON.

### Case Study: How `taiwan-series-island` Was Built (15 Commits, 2026/10/22–10/26)

Here is the actual git timeline of the reference baseball island project so you can see how the real build unfolded:

- **`aef1059` (Oct 22)**: The very first commit created the Vite + Three.js ballpark, centralized team/schedule/cheer data in `src/data.js`, and already included the validation script `scripts/check-avatars.mjs` and GitHub Actions workflow `.github/workflows/deploy.yml`.
- **`0b55377` (Oct 22)**: Added team cheer songs that switch on half-inning changes.
- **`112f3a9`, `5824644`, `9701c37` (Oct 23)**: Three UX polish iterations after viewing the app—simplifying the initial screen, adding a mobile layout, giving controls dedicated buttons, and removing the intro card to open straight onto the ballpark.
- **`0a54d7c` (Oct 23)**: Added `README.md`.
- **`8b6abe7`, `c8de2e2`, `8d4ee12` (Oct 23)**: Rescheduled Games 5–7 after the second rainout; switched a cheer song, raised the length limit, and trimmed 1 extra second off the track start.
- **`6c27bec`, `5a68249`, `df5224f` (Oct 25–26)**: Updated G5 (dry weather, no default rain, 4:3 result) and G6 (Wei Chuan Dragons 6:0 championship win) lineups and scores.
- **`1848536`, `31ae428`, `b7c4974` (Oct 24–26)**: Embedded YouTube team intro videos recorded from the site into the README.

> [!NOTE]
> In the real repository, the author generated the 3D prototype and check script in the initial commit and then updated it across five days of real games. Steps 1–5 below are intentionally reordered for a 35–45 minute workshop so you plan first, ship a 2D map, iterate on UX, practice a JSON-only update, and add an automated check script.

---

## Step 1: Study the Reference Site & Break Down Its Architecture with `/plan`

Open [Taiwan Series Baseball Island](https://gemini960114.github.io/taiwan-series-island/) in your browser for a minute and explore its interactions: floating labels on the island, the index list, weather/time switches, and detail cards.

Then return to Antigravity and use `/plan` so the AI analyzes the architecture before writing any code:

```text
/plan First, analyze the layout and interaction architecture of this reference website: https://gemini960114.github.io/taiwan-series-island/

We want to borrow its interaction concepts (an island map + floating landmark labels + sidebar index list + time/weather toggle + click-to-open detail card), while **copying zero code, themes, images, or audio files from it**. Instead, we will build a lightweight **2D interactive explorer island web app (HTML/CSS/JS + SVG or Canvas)** inside app/, reading all content from a single JSON file (data/island.json).

Read @[example/campus-island.en.json] to understand our data schema, then propose a plan covering:
1. Screen layout and user interaction flow (desktop and mobile).
2. File organization inside app/ (how HTML, CSS, JS, and data/island.json stay separated).
3. Which core features to build first and which refinements to save for the next iteration.

Show me the plan first and wait for my approval before writing any code.
```

- **Expected Behavior**: The AI summarizes the reference site's interaction building blocks, inspects `example/campus-island.en.json`, and returns a concise 2D implementation plan for you to approve (or customize to your own topic).

---

## Step 2: Switch to Your Own Theme & Build a 2D Interactive Map

Once you approve the plan (feel free to tell the AI to swap in your own theme—like a campus food map or music festival guide—as long as it keeps the same JSON schema), send:

```text
The plan looks good. Please build the first version inside app/:
1. Copy @[example/campus-island.en.json] to app/data/island.json (or swap in my chosen theme using the exact same JSON schema).
2. Build a 2D interactive island map (using Vite or plain HTML/CSS/JS) with SVG or Canvas for the island terrain, coastline, and paths, placing every landmark from JSON (using x, y percentages, icon, and name) as a clickable floating pin/label.
3. Keep data strictly separated from code: landmarks, schedule items, weather options, and mascots must all be loaded dynamically from app/data/island.json with no hardcoded content in HTML or JS.
4. Add a sidebar (or tabbed panel) with "Spots", "Schedule", and "Mascots" so clicking either the map or the list highlights the spot and opens its detail card.
5. Show every spot's and schedule item's status as a badge: read the badge text from statusLabels in the JSON, and give open, scheduled, delayed, and closed each a distinct color (even if the current data only uses some of them).
6. Add a weather/time toggle (sunny, sunset, rain) that changes the 2D island's palette and visual weather effects (such as raindrops or sunset glow).
7. Use Emoji and custom-drawn vector shapes only—do not copy any external images or audio files.

Start the local dev server when done and give me the URL to preview in my browser.
```

- **Expected Behavior**: The AI creates the 2D interactive map in `app/` and gives you a local URL. Opening it shows your island, 6 landmarks with status badges, interactive list, and weather switcher—all driven by `app/data/island.json`.

---

## Step 3: Iterate by Looking at the Screen (Cleaner Hero, Mobile Layout, Synth Audio)

After previewing the first build, mirror the rapid UX iterations (`112f3a9`, `5824644`, `9701c37`) by describing concrete visual and usability improvements in plain English:

```text
I checked the first version in the browser. Please do one UX polish round without changing app/data/island.json's schema:
1. Simplify the first screen: open straight onto the 2D interactive island with no full-screen splash overlay or blocking intro modal; keep the title and controls compact along the top bar.
2. Add a responsive phone layout: below 768px width, move the sidebar into a bottom sheet or collapsible drawer, and ensure landmark labels do not overlap badly.
3. Add an optional sound toggle (muted by default or clearly toggleable) using pure Web Audio API synthesized chimes when clicking landmarks or switching weather—no external MP3 files.
4. Tidy the top control buttons and add a compact Help modal.

Check that there are no console or layout errors, then let me refresh and inspect.
```

- **Expected Behavior**: The app opens straight onto the map, adapts cleanly to narrow mobile viewports, and plays crisp browser-synthesized chimes when sound is enabled—zero third-party audio needed.

---

## Step 4: Separate Data from Code (Update JSON to Simulate Live Events)

The 2026 Taiwan Series ended in October, so we can't track live games anymore. Instead, simulate a sudden event change by having the AI edit **only `app/data/island.json`** without touching a single line of HTML, CSS, or JavaScript:

```text
Let's simulate sudden rain on event day: the outdoor stage show has to move indoors. Please **edit only app/data/island.json** and do not modify any HTML, CSS, or JavaScript files:
1. Change defaultWeather from "sunny" to "rain".
2. Add a 7th landmark to spots, "Grand Auditorium" (the rain venue), with a unique id, x/y coordinates, icon, hours, and summary.
3. Move the outdoor event at "Breeze Lawn Stage" (green-lawn) in schedule to the auditorium: set its spotId to the auditorium's id, set its status to "delayed", push its time back by 30 minutes, and append "(Moved to Grand Auditorium)" to its title.

Tell me which lines changed so I can refresh the browser and verify that the rainy default, delayed badge, and 7th landmark appear automatically.
```

> [!TIP]
> **Want to test AI web research too?** Follow up with: "Search the web for 3 real nearby landmarks or public events, list a source URL for each fact so I can verify it, and once I approve, replace the spots in `app/data/island.json`." This builds the habit of **verifying sources before committing data**.

- **Expected Behavior**: Refreshing the browser immediately reflects the rainy default, the delayed event status, and the new 7th landmark—proving your UI works cleanly from external JSON data.

---

## Step 5: Add an Automated Data Check Script (`npm run check`)

Hand-editing JSON makes typos easy—a mismatched `spotId`, out-of-bounds coordinate, or trailing comma. Inspired by `scripts/check-avatars.mjs` in `taiwan-series-island`, ask the AI to write a fast validation script:

```text
Please add an automated data check script at app/scripts/check-data.mjs (and create or update app/package.json with "check": "node scripts/check-data.mjs"):
Verify app/data/island.json for:
1. Valid JSON syntax with required top-level fields: title, defaultWeather, weatherOptions, statusLabels, spots, schedule, mascotTeam.
2. Unique spot.id values, with x and y coordinates between 0 and 100.
3. Every schedule item's spotId matches an existing spot.id.
4. defaultWeather exists inside weatherOptions.
5. Every status in spots and schedule is a key defined in statusLabels.
Print a concise summary and exit 0 when valid, or list every error clearly and exit non-zero on failure.

Run npm run check once to show it passes. Then temporarily break one spotId to verify the script catches the mistake, and restore it afterward.
```

- **Expected Behavior**: `npm run check` passes cleanly, catches the intentional broken `spotId` with a clear error message, and passes again once restored.

---

## Stretch Goals (Optional)

- **Deploy to GitHub Pages**: Follow [Unit 05: `/swarm` and GitHub Pages](../05-ai-workshop-swarm-pages/) to publish your site with `gh` or GitHub Actions—and add `npm run check` as a step before `build` so broken JSON never deploys.
- **Let the AI film an intro video (no manual screen recording)**: First ask the AI to add URL parameters to your app, such as `#spot-id` to open a detail card directly and `?weather=rain` to switch the weather. Then ask the AI to write a script that drives the page step by step in a headless browser and records the screen. If a plain recording is all you need, you're done; to add an intro, title cards, narration, or subtitles, follow [Unit 08: Make Animated Videos with Code](../08-ai-workshop-remotion/) and composite it with Remotion. The full prompt is in "Let the AI Film an Intro Video" below.
- **Advanced challenge — Upgrade to a low-poly 3D island (Three.js)**: In a new chat, ask the AI: "**Keep `app/data/island.json` unchanged**, and replace the 2D SVG/Canvas map in `app/` with a Vite + Three.js low-poly 3D island reading the exact same JSON file." Experience swapping the entire visual layer without touching the data layer.
- **Pick your own real-world topic**: Try a "Campus Food Island", "Festival Stage Map", or "Research Lab Showcase Island".

### Let the AI Film an Intro Video

After finishing Steps 1–5, send:

```text
I'd like a 30–40 second intro video of the finished app in app/. Do not change app/data/island.json:
1. First add URL parameters to the page: #<spot id> opens that spot's detail card directly, and ?weather=sunny, sunset, or rain switches the weather.
2. Install Playwright in app/ (Chromium only), write app/scripts/record-video.mjs, and add "video": "node scripts/record-video.mjs" to app/package.json.
3. The script opens the local page in a headless browser at 1280×720 (start the local server for me first if it isn't running), waits until the page has loaded, and then films in order: the whole island for 3 seconds → each spot's detail card for 3 seconds → sunny, sunset, and rain for 3 seconds each → back to the whole island for 3 seconds.
4. When recording finishes, convert it to MP4 with ffmpeg and save it as app/output/intro.mp4.

When you're done, run npm run video and tell me where the video is and how long it is, so I can open it myself.
```

- **Expected Behavior**: The AI adds the URL parameters, writes and runs the recording script, and produces a silent 30–40 second video at `app/output/intro.mp4` showing the whole island, each spot's detail card, and the three weather modes. The first Playwright install downloads one to two hundred MB of Chromium, so allow a few minutes.
- To add an intro, title cards, narration, or subtitles, hand `intro.mp4` to Remotion as in [Unit 08](../08-ai-workshop-remotion/).

---

## What You Learned

- **Borrow patterns, never copy assets**: Study a live site's layout and interactions, break them down with `/plan`, and build your own implementation with original code, fictional/safe graphics, and synthesized audio.
- **Strict JSON data/code separation**: Keeping lists, schedules, and statuses in `data/island.json` lets you update live content safely—or even swap 2D for 3D—without rewriting UI logic.
- **Iterate after seeing the screen**: Ship a working 2D baseline first, then polish the opening view, mobile drawer, and sound effects one clear round at a time.
- **Automate sanity checks**: A small `npm run check` script catches broken IDs and bad coordinates before anything reaches production.
- **Respect copyright, likeness, and sources**: Avoid uncredited music and real-person portraits, and always check source URLs before putting AI-searched facts into your app.
