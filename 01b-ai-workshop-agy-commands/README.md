# Unit 01 Supplement: Antigravity Commands & Built-in Skills

> 🌐 **Language**: English | [繁體中文](README.zh-TW.md)

Learn the handful of Antigravity commands you will use every day: three symbols in the chat box, slash commands that make the AI plan first, ask you questions, or keep going until the job is done, and the skills that come built in. You will use them in every unit that follows.

> 📖 This unit is a short selection from the [Antigravity IDE guide](https://gemini960114.github.io/antigravity-ide-guide/) (in Traditional Chinese), which explains every command in detail.

> 📥 **Unit Slides**: [Download 01b-agy-commands.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/01b-agy-commands.pptx) (16 slides, with speaker notes; Chinese only, no English version yet)

> 🎬 **Tutorial Video**: [Unit 01 Supplement | Antigravity Commands & Built-in Skills](https://youtu.be/XtWJV4g-83o) (YouTube, 4 min 40 sec, English narration with English subtitles; [Chinese version](https://youtu.be/KugWeuQGfqY))

| Step | Content | Est. Time |
| :--- | :--- | :---: |
| **Step 1** | [Three Symbols in the Chat Box: `+` `@` `/`](#step-1-three-symbols-in-the-chat-box) | 5 min |
| **Step 2** | [Three Everyday Slash Commands: `/plan` `/grill-me` `/goal`](#step-2-three-everyday-slash-commands) | 10 min |
| **Step 3** | [Built-in Skills (No Installation Needed)](#step-3-built-in-skills-no-installation-needed) | 5 min |
| **Step 4** | [Save a Rule with `/learn`](#step-4-save-a-rule-with-learn) | 3 min |

> [!IMPORTANT]
> Use Antigravity's **Open Folder** to open the `01b-ai-workshop-agy-commands` folder directly—do not open the outer `ai-workshop-antigravity` folder.

## Before You Start

- Antigravity installed and signed in (Unit 01).
- The practice files in [`example/`](example/):

| File | Content |
| :--- | :--- |
| [`lab_meeting_notes.md`](example/lab_meeting_notes.md) | Notes from a lab's weekly meeting with four to-do items; one has no owner and one has no due date, on purpose |
| [`summary_rules.md`](example/summary_rules.md) | The lab's rules for writing a weekly summary |

(The `.zh-TW.md` files are the Chinese versions used by the Chinese guide.)

Commands and built-in skills can change between Antigravity versions. If a command doesn't appear when you type `/`, update Antigravity, or leave the command out and describe what you want in plain words.

---

## Step 1: Three Symbols in the Chat Box

Three symbols in the chat box tell the AI **what to look at** and **how to work**:

| Symbol | What It Does | When to Use It |
| :--- | :--- | :--- |
| `+` | Attach files: click **`+` → Files** and pick a file, image, or PDF from anywhere on your computer | Show the AI a screenshot, a PDF, or a file outside the open folder |
| `@` | Mention a file or folder inside the open folder, or an earlier conversation (`@conversation`), right in your sentence | Point to exactly which files to use, or continue yesterday's discussion |
| `/` | Type it at the very start of a message to pick a command (Step 2) or a skill | Change how the AI works this turn |

**① Attach a file with `+`**: click **`+` → Files**, choose `example/lab_meeting_notes.md`, and once the file tag appears in the chat box, send:

```text
Turn the attached meeting notes into a to-do list. If an item has no owner or due date, write "Not specified". Do not guess.
```

- **Expected Behavior**: Four to-do items, with "Not specified" for the due date of item 2 and the owner of item 3.

**② Mention files with `@`**: type `@` and pick the files from the menu that pops up:

```text
Following the rules in @example/summary_rules.md, check @example/lab_meeting_notes.md and list which to-do items are missing information the summary needs. Do not change any files.
```

- **Expected Behavior**: The AI reads both files, names items 2 and 3, and changes nothing.

> [!TIP]
> `@` only finds files inside the folder you opened with **Open Folder**. For a file somewhere else (for example in `Downloads`), use `+ → Files`.

---

## Step 2: Three Everyday Slash Commands

Put the command at the very start of the message, then write the rest in plain words.

### `/plan`: See the Plan Before Anything Changes

The AI reads the relevant files and proposes what it will do, but **does not change anything until you approve**. Use it whenever a mistake would be annoying to undo.

```text
/plan I want to turn @example/lab_meeting_notes.md into a one-page HTML task board saved as output/board.html, with one card per to-do item and any missing information shown in red. Show me your plan first; do not create any files yet.
```

- **Expected Behavior**: You get a plan (files to create, layout, colors), and no new file appears in Explorer. Reply "Looks good, go ahead", then open `output/board.html` in your browser.

### `/grill-me`: Let the AI Ask You Questions

When you have an idea but haven't worked out the details, the AI interviews you **one question at a time**, each with a suggested answer.

```text
/grill-me I want a simple page where my lab can see who is doing what this week, but I haven't decided what it should show. Ask me one question at a time.
```

- **Expected Behavior**: One question at a time, each with suggested options you can simply pick. To save time in class, after two or three questions say "Use your suggestions for the rest."
- **Combine them**: `/plan /grill-me` interviews you first and then gives you a plan to approve, instead of starting to build right after the questions.

### `/goal`: Keep Going Until It's Done

The AI works through the whole task and checks its own result before it stops. **The key is to say what "done" means.**

```text
/goal Following @example/summary_rules.md, write a weekly summary of @example/lab_meeting_notes.md and save it as output/weekly_summary.md.
It is done only when: the three sections are in the required order, every to-do item has an owner and a due date or says "Not specified", and the summary is under 200 words. Check each condition yourself and list the results at the end.
```

- **Expected Behavior**: The AI writes the file, checks it against each condition, fixes anything that fails, and ends with a checklist. Under "Risks" it should list items 1 and 3 (due within 5 days; item 3 also has no owner).

> [!TIP]
> **`/btw`: a quick side question.** While the AI is busy with a long task, type `/btw` and your question (for example, `/btw Which file has the meeting date?`). It answers without interrupting the main task or adding to the conversation. Use it only for questions, not for changes.

---

## Step 3: Built-in Skills (No Installation Needed)

A Skill is an operating manual for the AI Agent: it tells the agent how to handle one kind of task. Antigravity **comes with some skills built in**, so there is nothing to install, and you don't need to name them: describe the task, and the matching skill loads automatically. (In Unit 02 you will install a skill yourself.)

**See what is available**:

```text
Which Skills can you use right now? Split them into built-in skills and skills installed in this folder, with one line on what each is for.
```

- **Expected Behavior**: A list of built-in skills. This folder has no installed skills, so the second group is empty (unless you have global skills in your home folder). The exact list can differ between Antigravity versions.

Four built-in skills worth knowing:

| Skill | What It Does | Try Saying |
| :--- | :--- | :--- |
| `antigravity-guide` | Answers questions about Antigravity itself, based on its official documentation | "Where does Antigravity keep project rules, and how are they different from global rules?" |
| `document_deliverables` | Makes Word, Excel, PowerPoint, or PDF files and checks their layout | "Turn output/weekly_summary.md into output/weekly_summary.docx and check that the table isn't cut off." |
| `agy-customizations` | Explains how to write your own Rules and Skills, and where to put them | "I want a skill that formats our weekly meeting notes. Where should it go and what should it contain?" |
| `conversations` | Lists, renames, and archives your past conversations | "List my 10 most recent conversations and find the ones with 'test' in the title. Don't archive anything until I confirm." |

Pick one and try it, then ask:

```text
Which Skills did you use in this case?
```

> [!NOTE]
> For a single quick document, the built-in `document_deliverables` is enough. Unit 03 installs four specialized Office skills (`docx`, `pdf`, `pptx`, `xlsx`) for a full chain: CSV → Excel → animated slides → Word report → PDF handout.

---

## Step 4: Save a Rule with /learn

Tired of repeating the same instruction in every new conversation? `/learn` turns it into a **Rule** that the AI follows from then on in this folder.

```text
/learn In this folder, whenever you summarize meeting notes, write "Not specified" for a missing owner or due date and never guess. Show me the rule before you save it.
```

- **Expected Behavior**: The AI shows the proposed rule and where it will save it (usually in this folder's `.agents/rules/`), and saves it only after you approve.
- **Test it**: open a **new conversation** and send `Summarize the to-do items in @example/lab_meeting_notes.md.` The AI should write "Not specified" without being told.

| Save As | Best For | How |
| :--- | :--- | :--- |
| **Rule** | One thing to always remember ("reply in English", "never edit the data/ folder") | `/learn` in one sentence |
| **Skill** | A multi-step procedure with its own rules and scripts | Unit 04: save a verified workflow as your own skill |

---

## More Commands (Not Covered in This Unit)

| Command | What It Does | Why It's Not Covered Here |
| :--- | :--- | :--- |
| `/swarm` | Sends a team of AI helpers to work at the same time, each on its own files | Covered in Unit 05 |
| `/browser` | Opens your local Chrome to click through a page, fill in forms, and take screenshots | Covered in Unit 06 |
| `/boost` | Several rounds of deep reasoning on one hard problem | Paid plans only |
| `/teamwork` | A team of agents for multi-day projects | Paid plans only |
| `/schedule` | Comes back to this conversation at a set time (for example, "in 10 minutes") to check on a long job | An advanced option for later |
| `/run-workflow` | Writes a Python script that runs the same check on many files in parallel | Only pays off with many files |

For details on every command, see the [Antigravity IDE guide](https://gemini960114.github.io/antigravity-ide-guide/) (in Traditional Chinese).

---

## What You Learned

- `+` attaches files from anywhere on your computer; `@` points to files inside the open folder; `/` at the start of a message changes how the AI works.
- `/plan` shows the plan before anything changes; `/grill-me` asks you questions until the task is clear; `/goal` keeps working until the conditions you wrote are met, so write them down.
- Antigravity comes with built-in skills; like the skills you install, they load automatically when your task matches.
- `/learn` saves a one-sentence rule for every future conversation in this folder; a full procedure belongs in a Skill (Unit 04).

## Next Step

In Unit 02, you will install your first skill yourself, `frontend-design`, build a brand landing page, and remake the Memory Match game from Unit 01 to compare the results.
