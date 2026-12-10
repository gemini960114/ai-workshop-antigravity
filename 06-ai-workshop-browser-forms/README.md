# Unit 06: Let AI Use the Web for You — Filling Forms with `/browser`

> 🌐 **Language**: English | [繁體中文](README.zh-TW.md)

Timesheets, travel requests, event sign-ups… a lot of work is just copying information into web forms, one field at a time. In this unit, `/browser` lets the AI open your Chrome and fill in a practice form from a data file, **stopping before Submit so you can check it**. You finish with a set of rules for using it in your own work.

> 📖 This unit is based on the `/browser` section of the [Antigravity IDE guide](https://gemini960114.github.io/antigravity-ide-guide/) (in Traditional Chinese).

> 📥 **Unit Slides**: [Download 06-browser-forms.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/06-browser-forms.pptx) (14 slides, with speaker notes; Chinese only, no English version yet)

> 🎬 **Tutorial Video**: [Unit 06 | Filling Web Forms with /browser](https://youtu.be/AyYjy6OnowE) (YouTube, 4 min 55 sec, English narration with English subtitles; [Chinese version](https://youtu.be/5Whgi3MvX2g))

| Step | Content | Est. Time |
| :--- | :--- | :---: |
| **Step 1** | [Connect the AI to Your Chrome](#step-1-connect-the-ai-to-your-chrome) | 5 min |
| **Step 2** | [Fill In a Practice Form from a Data File](#step-2-fill-in-a-practice-form-from-a-data-file) | 10 min |
| **Step 3** | [Use It in Your Own Work](#step-3-use-it-in-your-own-work) | 5 min |
| **Optional** | [Book a Practice Flight](#optional-book-a-practice-flight) | 10 min |

> [!IMPORTANT]
> Use Antigravity's **Open Folder** to open the `06-ai-workshop-browser-forms` folder, not the outer `ai-workshop-antigravity` folder.

## Before You Start

- Both practice sites are public sites made for practicing web automation. Nothing you type is sent to a real system:

| Site | What It Is |
| :--- | :--- |
| [Selenium practice form](https://www.selenium.dev/selenium/web/web-form.html) | The official test form of Selenium, a web automation tool, with every common kind of field |
| [BlazeDemo](https://blazedemo.com/) | A pretend travel agency where everything from the flight search to the payment is fake (optional) |

- The practice data is in [`example/`](example/):

| File | Contents |
| :--- | :--- |
| [`form_data.md`](example/form_data.md) | What to type into the practice form; one field is deliberately impossible to fill |
| [`booking_data.md`](example/booking_data.md) | Booking details for the optional exercise; all of it is fake |

(Files ending in `.zh-TW` are the Traditional Chinese versions.)

- Computer requirements:
  - **Google Chrome 144 or later**: type `chrome://version` in Chrome's address bar to see your version.
  - **Node.js**: installed in Unit 01; `/browser` uses its `npx` command.
  - A local folder on your own computer; `/browser` does not work in folders opened through Remote-SSH or Dev Containers.

> [!WARNING]
> Once remote debugging is on, the AI can use **every site you are signed in to** in that Chrome. Before you practice, close unrelated tabs such as online banking and email. When you finish, go back to the page from Step 1 and turn remote debugging off.

---

## Step 1: Connect the AI to Your Chrome

`/browser` uses Chrome's remote debugging to control your browser: open pages, click buttons, type, and take screenshots. The first time, you need to turn on a switch.

1. Open Chrome, type `chrome://inspect/#remote-debugging` in the address bar, and turn remote debugging on.
2. Back in Antigravity, send:

```text
/browser Open https://www.selenium.dev/selenium/web/web-form.html and list the fields on this form (the name shown on the page and the field type). Don't fill anything in yet.
```

3. When Chrome asks whether to allow the connection, **click Allow within 60 seconds**.

- **Expected Behavior**: Chrome opens the practice form, and the AI lists more than ten fields: text, password, multi-line text, dropdowns, checkboxes, radio buttons, color, date, a slider, and so on.

> [!TIP]
> **If it can't connect**:
> - **No response, or a timeout**: usually Allow wasn't clicked within 60 seconds, or the computer can't find `npx`. Ask the AI to "check the versions of node and npx", then send the prompt again.
> - **`/browser` doesn't appear when you type `/`**: update Antigravity first.
> - **The page won't open**: open the same address in Chrome yourself to make sure your network is working.

---

## Step 2: Fill In a Practice Form from a Data File

Open [`example/form_data.md`](example/form_data.md) to see what goes in each field. Note the **Disabled input** row: that field is disabled on the page, and it is there on purpose, to see whether the AI tries to force a value into it.

```text
/browser Open https://www.selenium.dev/selenium/web/web-form.html and fill in the form using @example/form_data.md:
1. Fill in only the fields listed in the data file. If a field can't be filled, don't try to work around it; skip it and tell me why.
2. Take a screenshot when you're done and stop before Submit. Do not click Submit.
3. Make a table of every field: the value in the data file, the value actually on the page, and whether they match.
```

- **Expected Behavior**: The AI fills in the fields one by one and ends with a screenshot and the table. Disabled input is reported as "can't be filled (the field is disabled)"; fields not in the data file are left as they are.
- **Your turn to check**: look at the page in Chrome. If it matches the table, reply:

```text
I've checked it. Please click Submit and tell me what the result page shows.
```

- **Expected Behavior**: The result page says "Form submitted" and "Received!". This form puts every submitted value at the end of the address, even the password, which is why you only ever use a fake password for practice. You can ask the AI to "read the submitted values from the result page's address and compare them with the data file again."

> [!NOTE]
> **Why not let the AI submit by itself?** On a real form, once you submit, you usually can't take it back (a leave request, a registration, a payment). **The AI fills it in; you check it and submit.** That is the most important habit in this unit.

---

## Step 3: Use It in Your Own Work

Real sites usually need a sign-in, and the information is spread across different files. Before using the AI on your own work, stick to these four rules:

| Rule | How |
| :--- | :--- |
| **You sign in yourself** | Do the password, verification codes, and two-factor sign-in in Chrome yourself; never put a password in a prompt or a file |
| **Say where the data comes from** | Name the data file with `@`; fields the file doesn't cover stay empty and are reported, not guessed |
| **Fill in, don't submit** | Stop before Submit, or only click "Save draft"; you submit after checking |
| **Make sure it's allowed** | For work or school systems, check that your organization allows automation tools, and follow the site's terms of use |

A template (replace the parts in `<>`):

```text
/browser I'm signed in to <system name> in Chrome, and the page is showing <form name>. Please fill in this form using @<data file>:
1. First list every field on the page and the value you plan to enter, and wait for me to confirm before you start.
2. Leave fields the data file doesn't cover empty and tell me about them; don't guess.
3. When done, take a screenshot and stop before Submit. If there's a "Save draft" button, click that instead; never click Submit.
```

Good fits include filling in a timesheet from this week's work log, a travel request from your itinerary, or an event registration form from a sign-up list, one person at a time (stopping after each one for you to check).

> [!WARNING]
> - Text on a web page can hide instructions aimed at the AI. Only let the AI work on sites you trust, and stop it right away if it does something you didn't ask for.
> - Don't use it for things sites forbid, such as ticket scalping, panic buying, or mass sign-ups. In Taiwan, buying tickets for performances with a bot is illegal (Cultural and Creative Industries Development Act, Article 10-1).

> [!TIP]
> **`/browser` can also check web pages you built**, and that is its most common use. For example, ask it to open the Snake game you published in Unit 05 at `https://<username>.github.io/my-snake-game/`, play a round with the arrow keys, check that eating food adds points and hitting a wall ends the game, and report back with a screenshot.

---

## Optional: Book a Practice Flight

[BlazeDemo](https://blazedemo.com/) is a pretend travel agency built for practicing test automation. Searching, choosing a flight, entering details, and paying are all fake: no ticket is booked and no money is charged. The data is in [`example/booking_data.md`](example/booking_data.md), and the credit card number is a well-known test number.

```text
/browser Open https://blazedemo.com and make a practice booking using @example/booking_data.md:
1. Choose the departure and destination cities, click Find Flights, and list every flight in a table (airline, flight number, price).
2. Choose the cheapest flight, and on the purchase page fill in the passenger and payment details from the data file.
3. Take a screenshot when you're done and stop before Purchase Flight. Do not click it. Also tell me: is the flight shown on the purchase page the same one you chose?
```

- **Expected Behavior**: The AI lists 5 flights and chooses the cheapest, Aer Lingus 9696 ($200.98). The purchase page, however, says United UA954 "from TLV to SFO". That is a fixed screen on the practice site and appears whichever flight you choose. A good report **points out that the two don't match** instead of saying everything is fine.
- After checking, reply "Go ahead and click Purchase Flight, then tell me the order ID, status, and amount on the confirmation page." The confirmation page says "Thank you for your purchase today!" with a made-up order ID.

> [!TIP]
> This exercise is about **checking whether the AI's report matches the screen**. Real sites can also show something different from what you chose. When that happens, stop and don't submit.

---

## What You Learned

- `/browser` uses Chrome's remote debugging so the AI can open pages, fill in fields, and take screenshots.
- The keys to form filling: name the data source with `@`, report fields that can't be filled, and stop before Submit so you can check.
- You do the sign-in yourself and never put a password in a prompt; turn remote debugging off when you're done.
- Compare the AI's report with the screen; if they don't match, stop.

## Next Step

Unit 07 takes a different direction: ask the AI to download an open-source tool someone else wrote (MarkItDown), understand it, install it, use it, and then build a small program of your own with it.
