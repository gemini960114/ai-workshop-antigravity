# Unit 07: Understand and Use Someone Else's Code — MarkItDown

> 🌐 **Language**: English | [繁體中文](README.zh-TW.md)

GitHub is full of useful open-source tools, but their READMEs are usually written for programmers and the installation steps can be long. In this unit, the AI downloads a real open-source project for you. You first understand it, then install it following its README, convert files with it, and finally build a small tool of your own on top of it.

The project is Microsoft's **[MarkItDown](https://github.com/microsoft/markitdown)**. It turns PDF, Word, PowerPoint, Excel, and other files into Markdown text that is easy to hand to an AI. It uses the MIT license, so you are free to use it.

> 📥 **Unit Slides**: [Download 07-codebase.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/07-codebase.pptx) (11 slides, with speaker notes; Chinese only, no English version yet)

> 🎬 **Tutorial Video**: [Unit 07 | Understand and Use Someone Else's Code](https://youtu.be/2aQK5H-qPf0) (YouTube, 4 min 29 sec, English narration with English subtitles; [Chinese version](https://youtu.be/JWwgXe90UF4))

| Step | Content | Est. Time |
| :--- | :--- | :---: |
| **Step 1** | [Download the Project and Understand It](#step-1-download-the-project-and-understand-it) | 5 min |
| **Step 2** | [Install It by Following the README](#step-2-install-it-by-following-the-readme) | 5 min |
| **Step 3** | [Try It on the Test Files](#step-3-try-it-on-the-test-files) | 5 min |
| **Step 4** | [Understand a Piece of the Code](#step-4-understand-a-piece-of-the-code) | 5 min |
| **Step 5** | [Build Your Own Small Tool with It](#step-5-build-your-own-small-tool-with-it) | 10 min |
| **Challenge** | [Run the Project's Own Tests (Optional)](#challenge-run-the-projects-own-tests-optional) | 10 min |

> [!IMPORTANT]
> This unit does not work inside the course folder. Create an empty folder named `codebase-practice` in `Documents` and open it with **Open Folder**.

## Before You Start

- Git and uv, installed in Unit 01 (uv sets up Python by itself, so you don't need to install Python separately).
- An internet connection: installation downloads quite a few packages and takes a few minutes.

> [!TIP]
> **Choose a project you can trust.** Check three things first: a clear license, recent maintenance, and plenty of users. MarkItDown meets all three. Never run code from an unknown source.

---

## Step 1: Download the Project and Understand It

```text
Use git clone to download https://github.com/microsoft/markitdown into this folder. Don't install or run anything yet. Read the README and the folder structure, then explain in plain language:
1. What this tool does and who it is for.
2. Which folder holds the main code, and roughly what each part of it does.
3. What installing it requires (Python version, optional packages), and what its license is.
```

- **Expected Behavior**: A `markitdown` folder appears on the left. The AI explains that it turns PDF, Word, PowerPoint, Excel, HTML, images, and other files into Markdown. The main code is in `packages/markitdown/src/markitdown/`, with one converter per format in `converters/`. It needs Python 3.10–3.14 and uses the MIT license.
- **Ask about anything unclear**, for example "What is Markdown, and why is it easier for an AI to read?" or "Why are there several folders under `packages`?"

---

## Step 2: Install It by Following the README

```text
Install markitdown the way its README describes for installing from source: use uv to create a Python 3.12 virtual environment named .venv inside the markitdown folder, then use uv pip install to install packages/markitdown with the [all] option. Explain what each command does before running it, and when done run markitdown --version to confirm.
```

- **Expected Behavior**: The AI runs `uv venv --python=3.12 .venv` and `uv pip install -e 'packages/markitdown[all]'`, then shows the version number.
- **Why a virtual environment (`.venv`)**: the packages are installed only inside this folder and don't affect other Python programs on your computer. To remove everything, just delete the folder.
- **If installation fails**: ask the AI to "read the error message, explain the cause in plain language, and propose a fix", and let it fix it once you agree.

---

## Step 3: Try It on the Test Files

The project comes with a set of test files in `packages/markitdown/tests/test_files/`, which are the easiest way to try it out.

```text
Use the markitdown command you just installed to convert test.pdf, test.docx, test.pptx, and test.xlsx from markitdown/packages/markitdown/tests/test_files/ into Markdown, saving them to output/ in this folder while keeping the original extension in the filename (e.g. test.pdf.md, test.docx.md, so files with the same base name don't overwrite each other; do not save inside the markitdown folder). Then give me a table: roughly what each file contains, whether tables and headings survived, which format converted best, and which one lost something.
```

- **Expected Behavior**: Four `.md` files appear in `output/`, and the AI adds a comparison table. Open one or two of the `.md` files and compare them with the originals.
- **Try your own file**: use **`+` → Files** to attach the paper from Unit 00, `measuring-how-ai-agents-handle-wet-lab-science.pdf`, or a PDF of your own, then say "Use markitdown to convert the attached file to Markdown and save it to output/."

---

## Step 4: Understand a Piece of the Code

```text
How does markitdown turn a PDF into text? Find the file that converts PDFs and explain in plain language: which packages it uses, how it handles tables, and what kind of PDF converts poorly (for example, scanned files). Read only; don't change anything. Include file names and line numbers in your explanation.
```

- **Expected Behavior**: The AI finds `converters/_pdf_converter.py` and explains that it uses pdfminer.six and pdfplumber to extract text and tables. A scanned PDF contains only images, not text, so nothing comes out unless you run OCR (text recognition) first. That is why, for the scanned invoices in Unit 04, the AI read the images directly.
- Click the file names and line numbers the AI gives to jump straight to that code.

---

## Step 5: Build Your Own Small Tool with It

Once you understand it, you can use its Python interface to put together a tool that fits your own needs:

```text
/plan Using markitdown's Python interface (from markitdown import MarkItDown), write batch_convert.py in this folder, not inside the markitdown folder:
1. Convert every PDF, Word, PowerPoint, and Excel file in a given folder into Markdown in output/, keeping the original extension in the filename (e.g. test.pdf -> test.pdf.md) so files with the same base name don't overwrite each other.
2. If a file fails to convert, note it and move on to the next one.
3. At the end, print the lists of files that succeeded and failed.
Show me the plan first and write it only after I agree. When it's written, run it with the .venv in the markitdown folder on markitdown/packages/markitdown/tests/test_files/.
```

- **Expected Behavior**: The AI shows a plan first. Once you agree, it writes `batch_convert.py`, runs it, and reports which files succeeded and which failed.
- Next time you need to convert a whole folder of papers or handouts, just ask the AI to use this script.

> [!TIP]
> Want to reuse it with a single sentence? Save the workflow as your own skill, as you did in Unit 04.

---

## Challenge: Run the Project's Own Tests (Optional)

Open-source projects usually come with automated tests that check nothing broke after a change.

```text
Following the markitdown project's own settings, run the tests that come with packages/markitdown, and tell me how many passed, failed, and were skipped. For any failures, only explain the cause; don't change any file in the project.
```

- **Expected Behavior**: The AI finds the test settings and required packages in `pyproject.toml`, installs them, runs the tests, and reports the results. Some tests need a network connection or cloud services, so some may be skipped or fail. What matters is understanding why.

---

## What You Learned

- Ask the AI to explain the README and folder structure before installing; never run code from an unknown source.
- Installing into a virtual environment keeps other programs on your computer untouched.
- A project's own test files are the fastest way to learn what a tool can and can't do.
- Once you understand a tool, you can use its Python interface to build tools of your own.

## Next Step

In Unit 08, the AI uses Remotion to turn text and data into animated videos: the numbers are exact, a sentence is enough to change something, and a new data file makes a new video.
