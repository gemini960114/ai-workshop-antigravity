# Unit 08: Make Animated Videos with Code — Remotion

> 🌐 **Language**: English | [繁體中文](README.zh-TW.md)

Earlier units produced web pages, Excel workbooks, and slides. This unit goes one step further: you ask the AI to turn text and data into animated videos with **[Remotion](https://www.remotion.dev/)**. Remotion makes videos the way you build web pages. Every frame is drawn by code, so numbers are exact, text can be changed at any time, and a new data file gives you a new video.

> 📥 **Unit Slides**: [Download 08-remotion.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/08-remotion.pptx) (16 slides, with speaker notes; Chinese only, no English version yet)

> 🎬 **Tutorial Video**: [Unit 08 | Make Animated Videos with Remotion](https://youtu.be/KW6RUEg_Eok) (YouTube, 5 min 18 sec, English narration with English subtitles; [Chinese version](https://youtu.be/Zr0-bcUNFyE))

| Step | Content | Est. Time |
| :--- | :--- | :---: |
| **Step 1** | [Install the official Remotion skill](#step-1-install-the-official-remotion-skill) | 3 min |
| **Step 2** | [Create a video project and open the preview](#step-2-create-a-video-project-and-open-the-preview) | 10 min |
| **Step 3.1** | [Make a 10-second intro and preview it](#step-31-make-the-intro-and-preview-it) | 10 min |
| **Step 3.2** | [Export the intro as MP4](#step-32-export-mp4) | 2 min |
| **Step 4** | [Turn the CSV into a data animation](#step-4-turn-the-csv-into-a-data-animation) | 18 min |
| **Challenge A** | [Turn slides into a video (optional)](#challenge-a-turn-slides-into-a-video-optional) | 20 min |
| **Challenge B** | [Narrate with local Windows voices (optional)](#challenge-b-narrate-with-local-windows-voices-optional) | 10 min |
| **Supplement** | [Narrate videos with Gemini TTS (optional)](#supplement-narrate-videos-with-gemini-tts-optional) | 10 min |

> [!IMPORTANT]
> Use Antigravity's **Open Folder** to open the `08-ai-workshop-remotion` folder. Do not open the outer `ai-workshop-antigravity` folder.

## Before You Start

- **Node.js 20.19 or later** (or 22.13 or later). If you are not sure, ask the AI: "Tell me my node version. Remotion needs 20.19 or later." If it is too old, ask the AI to update it the same way as in Unit 01.
- **Network and disk space**: each video project takes about 700 MB once installed. The packages are about 400 MB, and the first time you export a video Remotion also downloads a browser it uses for rendering, about 280 MB. Downloads are slow when the whole class does this at once, so classroom computers should create a project once in advance.

### Tools You Need

| Tool | What it does | When you need it |
| :--- | :--- | :--- |
| **Node.js 20.19 or later** (with npm) | Runs Remotion and installs skills | Required |
| **Remotion packages** (`remotion`, `@remotion/cli`, and others) | Animation, preview, and export | **No need to install yourself**: in Step 2 the AI installs them with npm inside `video/` |
| **Rendering browser** (Chrome Headless Shell) | Draws every frame | **No need to install yourself**: downloaded automatically the first time you export |
| **ffmpeg** (with ffprobe) | Checks video length and size, joins videos, converts files | Recommended; required for the Gemini TTS supplement (MP3 encoding and mixing audio into video). Remotion does not need it to export MP4 |
| **Chinese font** (Noto Sans TC) | Chinese text on screen | Recommended if you use Chinese text. Otherwise ask the AI to load it with `@remotion/google-fonts` |
| **LibreOffice** | Converts slides to PDF | Challenge A |
| **Poppler** (`pdftoppm`) | Turns each PDF page into an image | Challenge A. If it will not install, the AI can use uv to install PyMuPDF instead |
| **uv** | Runs Python programs, such as reading speaker notes from slides and calling Gemini TTS | Challenge A, Supplement (Gemini TTS) |

As in Unit 01, you do not need to look up how to install them. Just ask the AI.

**Classroom computers** already have the tools; just check:

```text
Tell me the versions of node, npm, ffmpeg, ffprobe, LibreOffice (soffice), pdftoppm, and uv on this computer, and check whether the Noto Sans TC font is installed. Remotion needs Node.js 20.19 or later. List anything that is missing, but do not install anything yet.
```

**Your own computer**: ask the AI to install what is missing:

```text
In this unit I will make videos with Remotion. Please install the tools I am missing: ffmpeg, LibreOffice, Poppler (pdftoppm), and the Noto Sans TC font; if Node.js is older than 20.19, update it too. Skip anything already installed, explain each command in plain language before running it, tell me why anything fails, and list the version of each tool at the end.
```

- When the installs finish, **close Antigravity and open it again** so it can find the new tools.
- You do not install the Remotion packages or the rendering browser here; they go into the project folder automatically when you make a project.
- Cloud AI voice-over (see [Supplement: Narrate Videos with Gemini TTS](#supplement-narrate-videos-with-gemini-tts-optional) below) also needs a Google AI Studio API key and `uv`; the main workflow does not require it.

> [!WARNING]
> **Remotion does not use a typical free open-source license.** Individuals, companies of up to 3 people, and non-profit organizations can use it for free, and you can also try it for free while evaluating whether it fits (before using it commercially). Companies with 4 or more people need to buy a license, and government bodies, public-sector organizations, and educational institutions need written permission from Remotion first. Before using it at work, read the [license](https://www.remotion.dev/license) and the [license FAQ](https://www.remotion.dev/docs/license/faq). After installing the skill, you can also ask the AI: "Does my organization need to pay to use Remotion?"

## Why Make Videos with Code

Some AI tools can now generate a video straight from a sentence. The two approaches suit different jobs:

| | AI-generated video | Remotion (the AI writes code that makes the video) |
| --- | --- | --- |
| Numbers and text | Not guaranteed to be correct; text may be distorted | Shown exactly as in the data |
| Changes | Regenerate, and you get a different result each time | Change only what you want; everything else stays |
| New data | Start over | Same template, new data, new video |
| Good for | Atmospheric shots, real-world scenes | Data, teaching, slides, intros |

---

## Step 1: Install the Official Remotion Skill

Open a terminal in Antigravity (make sure you are in this unit's folder) and run:

```bash
npx skills add remotion-dev/skills@remotion-best-practices -a antigravity -a claude-code --copy -y
```

- **Purpose**: An official skill maintained by Remotion. It teaches the AI how to create a Remotion project, lay out text, animate, open the preview, and export the video. `remotion-best-practices` is the entry point and already includes the instructions of the other Remotion skills, so this one is enough.
- After installing, **start a new AI Agent conversation** so the skill takes effect.

> [!TIP]
> This skill's description is only "Router for all Remotion skills", so write "Remotion" in your prompt to help the AI think of loading it.

---

## Step 2: Create a Video Project and Open the Preview

```text
Use Remotion to create a new video project in video/ inside this folder (blank template, no Tailwind). When it is installed, start Remotion Studio and give me the preview URL.
```

- **Expected Behavior**: The AI runs `npx create-video@latest --yes --blank --no-tailwind video` to create the project and install its packages, which takes from 30 seconds to a few minutes. It then runs `npx remotion studio` to start the preview, usually at `http://localhost:3000`.
- **Remotion Studio** is a video preview tool in your browser. You can drag the timeline at the bottom to any frame, and when the AI changes the code, the picture updates right away. The video is still empty; you add content in the next step.
- **Studio was closed**: ask the AI to "start Remotion Studio again".

---

## Step 3: Make a 10-Second Intro

### Step 3.1: Make the Intro and Preview It

```text
Use Remotion to make a 10-second intro, 1920×1080 at 30 frames per second:
1. A dark background with a slowly shifting gradient.
2. The title "Put AI Agents to Work" appears one word at a time, and at 3 seconds the subtitle "Unit 08: Make Animated Videos with Code" appears.
3. The whole picture fades out in the last 2 seconds.
Text must be clear and easy to read. Preview it for me in Remotion Studio when it is done.
```

- **Expected Behavior**: A new video appears on the left of Studio. Press play to see the title appear word by word, then the subtitle, then the fade-out.
- If you don't like something, just say so, for example:

  ```text
  Make the title a bit larger and slower to appear, and have the subtitle slide in from below.
  ```

  The picture updates as soon as the change is made; you don't need to reopen the preview.
- **What to Check**: Drag the timeline to 0, 3, and 9 seconds and confirm things appear in the order the prompt asked for.
- **Chinese text shows as boxes** (if you use Chinese titles): the computer is missing a Chinese font. Ask the AI to "load Noto Sans TC with @remotion/google-fonts".

> [!TIP]
> To start only the preview without any window popping up, say: "Start Remotion Studio in the background without opening the browser, and give me the URL." The AI will use `npx remotion studio --no-open`.

### Step 3.2: Export MP4

Skip the preview and export the intro straight to a video file:

```text
Render Intro to MP4 in the background, save it as output/intro.mp4, and do not switch my window. When done, tell me the length and file size of the video.
```

- **Expected Behavior**: The AI runs `npx remotion render <video name> <output path>`. Remotion renders in the background with a headless browser (a browser with no window). If no compatible browser is there on the first render, it downloads one automatically, which needs a network connection.
- **What to Check**: Open the MP4 in a player and confirm it is 10 seconds long, the text displays correctly, and the animation matches the Studio preview.

---

## Step 4: Turn the CSV into a Data Animation

The data in `example/` is the same as in Unit 03: monthly Taiwan Purchasing Managers' Index (PMI) and Non-Manufacturing Index (NMI) from 2012/07 to 2026/09.

```text
Use Remotion to turn example/臺灣採購經理人指數(pmi及nmi).csv into a 30-second data animation, 1920×1080:
1. First compute the annual average PMI and NMI from the CSV with code. Treat months where NMI is "-" as missing, not 0. 2012 and 2026 are partial years and must be labeled as such. Show me the table of annual averages first, and make the video only after I confirm it.
2. Draw the two lines slowly from left to right, with a dashed line at 50 labeled "Expansion/contraction line".
3. Mark the years with the highest and lowest PMI and show their values.
4. In the last 5 seconds, summarize the recent trend in one sentence.
Read the numbers in the video from the CSV; do not hard-code them.
When it is done, do not open a preview. Render it straight to output/pmi.mp4 in the background without switching my window, then tell me the length and file size.
```

- **Expected Behavior**: The AI shows you the annual averages first and makes the video only after you confirm, then exports it to `output/pmi.mp4`. A 30-second video takes roughly one to several minutes, depending on the computer. It may copy the CSV into `video/public/` so the video can read the data.
- **What to Check**:
  - Open the MP4 in a player and confirm it is 30 seconds long and the text displays correctly.
  - Pick two years, open the CSV in Excel and compute the averages yourself (or compare with `pmi.xlsx` from Unit 03). The numbers must match. **Numbers in a video can be wrong too**, so check them against the source data, just as in Unit 04.
  - The NMI line starts in 2014; it does not shoot up from 0.
  - 2012 and 2026 are labeled as partial years.
  - Ask the AI: "Are the numbers in the video read from the CSV, or hard-coded in the program?" Reading them from the data file is what lets you make a new video from a new CSV.

> [!TIP]
> Want one complete video? Ask the AI to "put the intro in front of the data animation and export it as output/full.mp4".

---

## Challenge A: Turn Slides into a Video (Optional)

Copy `output/pmi.pptx` from Unit 03 (or your own slides) into this folder as `example/pmi.pptx`, then say:

```text
/plan Use Remotion to turn example/pmi.pptx into an explainer video in the style of 3M Post-it notes: put the key points of each slide on sticky notes, stick them onto the screen one at a time, and explain them with on-screen text.
Show me the plan first and start only after I approve it. Export the result as output/slides.mp4.
```

- **Expected Behavior**: The AI shows a plan first: which key points it will take from each slide, how the sticky notes are laid out, and how long each page stays. After you approve, it reads the slide content and speaker notes and builds an explainer video in the sticky-note style.
- **What to Check**: The key points on the notes are the AI's summary, so compare them with the original slides: the text and numbers must be correct and nothing important missing. If there is too much to read, ask the AI to "keep only one point on each note".
- **Narration**: Reading the speaker notes aloud with an AI voice needs an API key for a speech service and may cost money, so this unit does not require it.

## Challenge B: Narrate with Local Windows Voices (Optional)

Continuing from Challenge A, have the local voices built into Windows read the speaker notes aloud. There is no API key or fee, and the text is not sent over the network. You need a Windows computer. Check that "Settings → Time & language → Speech" lists a voice for your language, then say:

```text
Use the local voices built into this Windows computer (for example Zira or David) to narrate each slide's speaker notes in output/slides.mp4. Do not use any cloud speech service. Match how long each page stays to the length of its narration, and export the result as output/slides-voice.mp4.
```

- **Expected Behavior**: The AI turns each page's notes into an audio file with a local voice, adds it to the video, and adjusts how long each page stays to match the narration.
- **What to Check**: Listen to the whole video once. The voice on each page must match the picture, no sentence may be cut off, and names and numbers must be read correctly.
- **For a more natural voice**: Windows Narrator can download "**Natural voices**", which work offline once downloaded. However, a program written by the AI cannot use them directly. Cloud speech services sound more natural too, but need an API key and may cost money.

## Supplement: Narrate Videos with Gemini TTS (Optional)

If you want a more natural narration voice than local OS voices, install the **`gemini-tts` skill** to call Google's **`gemini-3.8-flash-tts`** model for text-to-speech (WAV/MP3) and mix narration onto existing videos. The default voice is **Kira** (`en-us-kira`, female, medium pitch, calm and confident), and the skill can query 2,150+ available voices live from the API.

### 1. Get an API Key

1. Create or copy a Gemini API key at [Google AI Studio API Keys](https://aistudio.google.com/api-keys).
2. Create a `.env` file inside `08-ai-workshop-remotion/` containing:

   ```text
   GEMINI_API_KEY=your_api_key_here
   ```

   (Alternatively, create a plain-text `apikey` file containing only the key; both filenames are git-ignored in this unit.)

> [!WARNING]
> Never paste your API key into the chat, hard-code it in source files, or commit it to GitHub.

### 2. Install the `gemini-tts` Skill

Open a terminal inside `08-ai-workshop-remotion` and run:

```bash
npx skills add gemini960114/skills --skill gemini-tts -a claude-code -a antigravity --copy -y
```

- **Antigravity**: After installing, **start a new conversation** so the skill loads, then describe what you want in plain language (for example, "Use gemini-tts to read this aloud").
- **Claude Code**: Type `/gemini-tts` followed by your request, or just ask in plain language.
- **On first use**, tell the AI: `My API key is in .env in this folder` (or `apikey` if you used a single-line key file).

### 3. How to Use It: Just Ask

No need to memorize CLI commands—ask naturally:

| Goal | What to Say |
| --- | --- |
| Text to speech (default: Kira) | `Use gemini-tts to read this aloud: Hello everyone, welcome!` |
| Choose a specific voice | `Read this with ja-jp-training-1: こんにちは` |
| Set speaking style | `Read this in a lively, upbeat tone` |
| Read a whole script file | `Turn script.txt into output/narration.mp3` |
| List all voices & language counts (uses no TTS quota) | `Use gemini-tts to show total available voices, counts by language/country, and the 30 classic voices` |
| Filter by country/accent & gender | `List British English (en-GB) voices` / `List Japanese female voices` / `List Mandarin and Cantonese voices` |
| Filter by style/persona & pitch | `List medium-pitched female voices for training/host or storyteller style` / `List calm or podcast-style low-pitched male voices` |
| Compare audition clips | `Generate audition clips of kore, puck, and en-us-kira with the same sentence` |
| Add narration to a video | `Add this narration to output/pmi.mp4, duck the original audio, and save as output/pmi-voice.mp4` |

> [!TIP]
> When browsing voices, `gemini-tts` runs `list_voices.py` to query the **live API catalog** (2,150+ voices across 50+ language/region codes), filtering by country/language, gender, pitch, and style keywords—with **zero TTS quota used**.

You can also narrate the video you exported in Step 4:

```text
Use gemini-tts to add a narration track to output/pmi.mp4 and save it as output/pmi-voice.mp4 without overwriting the original:
- My API key is in .env in this folder.
- Draft a short script sized to the video length first, and generate TTS only after I approve it.
- Use the default Kira voice with a calm, confident presenter style.
```

**Tip — Tuning Taiwan Mandarin accent & lead-in silence** (the live voice catalog does not currently include a native `zh-TW` prebuilt voice; steering `en-us-kira` with a style description usually sounds more natural for Taiwanese audiences than using a `zh-CN` voice):

```text
Use gemini-tts to regenerate the Traditional Chinese narration for output/pmi.mp4 and save it as output/pmi-voice-tw.mp4 without overwriting the original:
- My API key is in .env in this folder.
- Start with en-us-kira (optionally also generate an audition clip with zh-cn-concierge-1 to compare).
- Use this style description: "台灣國語口音，親切自然、語調柔和不誇張，咬字清楚但不過度捲舌、不要兒化音，像台灣財經 Podcast 主持人一樣沉穩自信。"
- Reuse the script from the previous take and add a 0.8-second pause at the beginning.
```

**Reusable style prompt for Taiwan Mandarin** (works with any Chinese script):

```text
台灣國語口音，親切自然、語調柔和不誇張，咬字清楚但不過度捲舌、不要兒化音，像台灣財經 Podcast 主持人一樣沉穩自信。
```

### 4. Notes & Choosing the Right Skill

- **Daily quota**: Each generated audio file uses one TTS API call, which has a daily limit. Stop retrying on a daily-quota 429 error. **Listing available voices does not consume TTS quota.**
- **Style & consistency**: `gemini-tts` places style directions in `speech_metadata.style` so they are not spoken aloud. Generate the entire script in one call to keep voice timbre and pace consistent.
- **Always listen once**: Verify names, numbers, and pronunciation; spell tricky acronyms phonetically in the script (e.g., `G P U`). Always save outputs under a new filename instead of overwriting the original video.
- **When to use another skill**:
  - Standalone text-to-speech or adding narration to an existing video → **`gemini-tts`**
  - Full animated explainer videos with scenes and `.srt` subtitles from slides/PDFs/recordings → **`explainer-video`**
  - Taiwanese Hokkien speech → **`taigi-tts`**

---

## Troubleshooting

First paste the whole error message to the AI and ask it to explain the cause in plain language and fix it. Some common cases:

| Problem | Ask the AI to |
| :--- | :--- |
| Chinese text shows as boxes | "Load Noto Sans TC with @remotion/google-fonts" |
| Remotion Studio was closed | "Start Remotion Studio again" |
| A warning that Remotion package versions do not match | "Set every remotion and @remotion/ package in video/ to the same version" |
| `npx remotion` says Permission denied | "Run the same command with node node_modules/@remotion/cli/remotion-cli.js instead" |
| The first export takes a long time | Normal: the first export downloads the rendering browser (about 280 MB) |
| On Linux, `GLIBC_2.35 not found` when using video clips | "Turn the video clip into a sequence of images with ffmpeg first, then use them in Remotion" |
| ffmpeg, soffice, or pdftoppm not found | Ask the AI to install them as in [Tools You Need](#tools-you-need), then restart Antigravity |

---

## What You Learned

- Remotion draws every frame with code: numbers are exact, text can be changed, and a new data file makes a new video.
- Remotion Studio previews instantly, so you can ask the AI for changes in plain words and see them right away.
- Numbers in a video need checking too: read them from the data file instead of hard-coding them, and spot-check a few.
- Check Remotion's license before using it at work.

## Next Step

Unit 09 is a team project: build a system that "hears where a sound came from" using a few phones. The target scenario is a pig barn: when a cough is heard, find which pen the coughing pig is in.
