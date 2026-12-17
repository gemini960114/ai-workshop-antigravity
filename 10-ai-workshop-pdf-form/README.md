# Unit 10: Filling In PDF Forms — Travel Inconvenience Insurance Claim

> 🌐 **Language**: English | [繁體中文](README.zh-TW.md)

When a flight is canceled or delayed, filing a travel insurance claim means pulling details from an English e-ticket itinerary, airline cancellation and rebooking emails, and a boarding pass photo, then filling them into a Chinese claim form. In this unit, the AI Agent cross-checks multiple heterogeneous documents, resolves conflicting flight information, calculates the delay in local departure time, fills in a **flat non-interactive PDF form** (`11301For.pdf`), and converts the filled pages to images for visual inspection—**leaving the signature fields blank for you to sign**.

| Step | Content | Est. Time |
| :--- | :--- | :---: |
| **Step 1** | [Install the `pdf` Skill (Optional, Recommended)](#step-1-install-the-pdf-skill-optional-recommended) | 3 min |
| **Step 2** | [Example 1: Fill the Claim Form in One Prompt](#step-2-example-1-fill-the-claim-form-in-one-prompt) | 8 min |
| **Step 3** | [Example 2: Two-Stage Interactive Workflow (Form First, Bank Account Next)](#step-3-example-2-two-stage-interactive-workflow-form-first-bank-account-next) | 8 min |
| **Step 4** | [Answer Key & Common Pitfalls](#step-4-answer-key--common-pitfalls) | 5 min |

> [!IMPORTANT]
> Use Antigravity's **Open Folder** to open the `10-ai-workshop-pdf-form` folder, not the outer `ai-workshop-antigravity` folder.

## Before You Start

- Practice files are in [`example/`](example/). All names, dates, bank accounts, and booking details have been de-identified (fictional passenger `王大明` / `WANG/DAMING MR`, fictional future date `2026-11-15` = ROC year `115/11/15`, email `daming.wang.demo@gmail.com`):

| File / Folder | Contents |
| :--- | :--- |
| `11301For.pdf` | Blank Cathay Century Insurance claim form in Traditional Chinese (flat PDF with no fillable form fields; **keep the original untouched**) |
| `04-機票行程單_eng.pdf` | Original English passenger e-ticket itinerary receipt |
| `Gmail - Your flight to Chicago O'Hare - Canceled.pdf` | Flight cancellation email (timestamped in Taiwan time) |
| `Gmail - You've been rebooked to fly.pdf` | Airline rebooking email |
| `aa_rebook_新機票.jpg` | Photo of the actual paper boarding passes |
| `output/` | Output folder where the AI saves the filled PDF and rendered verification PNGs |

> **Case Scenario**: The original PHX→ORD flight was canceled, and the airline rebooked the passenger as PHX→CID→ORD.
> After receiving the rebooking email, the passenger switched at the CID airport counter to an **earlier** flight, AA3989.
> As a result, the CID→ORD flight on the boarding pass differs from the rebooking email (AA3458)—**the boarding pass takes precedence**.

- **Tools & Fonts**:
  - **`uv`** (installed in Unit 01): the AI Agent uses Python PDF libraries to inspect coordinates and overlay text.
  - **Traditional Chinese font** (e.g., `Noto Sans TC` or `Microsoft JhengHei`): required when writing Traditional Chinese characters onto a flat PDF, otherwise characters render as blank boxes (□).
  - Because `11301For.pdf` is a real Traditional Chinese insurance form with no interactive form fields (`Form: none`), the applicant details and Page 2 note are written in Traditional Chinese using ROC calendar years (2026 = ROC year 115), and the AI renders the output pages to images to verify alignment.
- **File reference syntax**: `@[example/...]` in the prompts below is Antigravity's file-reference syntax; if you use Claude Code, change it to `@example/...`.

---

## Step 1: Install the `pdf` Skill (Optional, Recommended)

Open a terminal in Antigravity (make sure you are inside `10-ai-workshop-pdf-form`) and run:

```bash
npx skills add anthropics/skills@pdf -a antigravity -a claude-code --copy -y
```

> [!TIP]
> After installation, `.agents/skills/` and `.claude/skills/` appear in this folder. **Start a new AI Agent chat** so the skill takes effect.

**Why install the `pdf` skill?** On a flat PDF without interactive form fields, ad-hoc scripts often misalign text, place checkmarks outside boxes, or skip visual checks. The `pdf` skill guides the AI to render pages to images first, measure exact field coordinates, specify a CJK font for Traditional Chinese text and checkmarks, and convert the filled pages back to images for inspection.

---

## Step 2: Example 1 — Fill the Claim Form in One Prompt

Copy and paste this complete prompt into Antigravity:

```text
Please help me fill out the travel inconvenience insurance claim form @[example/11301For.pdf]. Save the completed file into the output/ folder and do not overwrite the original file.

[Applicant Details]
- Name: 王大明
- Date of birth: 1980/05/15 (ROC year 69, month 05, day 15)
- National ID: A123456789
- Residential address: 110 台北市信義區市府路1號
- Home/office phone: 02-27208889 ext. 123
- Mobile phone: 0912345678
- E-mail: daming.wang.demo@gmail.com

[Payout Method]
- Bank transfer to applicant's own account (匯款至本人帳戶)
- Account holder: 王大明
- Financial institution: 中華郵政（700）
- Branch name: 台北府前郵局
- Account number: 00010060123451

[Supporting Documents]
- Original e-ticket itinerary: @[example/04-機票行程單_eng.pdf]
- Cancellation notice, rebooking email, and actual boarding pass: read all files in the `example` folder.

[Filling Rules]
1. Under application type, check "旅遊不便" (Travel Inconvenience); under claim category, check "班機延誤" (Flight Delay).
2. Delay hours = time from "original flight scheduled departure" to "rebooked flight actual departure", both in the departure airport's local time; the email send timestamp is in Taiwan time—do not use it in the calculation.
3. If the rebooking email and the boarding pass disagree, treat the boarding pass as the actual flight taken, and add this note in "其他補述說明" on Page 2: 「收到改簽通知後，於 CID 機場櫃檯改搭較早班次 AA3989。」
4. Use ROC calendar years everywhere, and center every checkmark inside its checkbox.
5. Leave all signature/seal fields blank for the applicant to sign in person.
6. When finished, convert both pages to PNG images in output/ so I can inspect them, and list the flight details you filled in along with your delay-hour calculation.
```

- **Expected Behavior**: The AI reads the itinerary, cancellation email, rebooking email, and boarding pass photo in `example/`, saves the filled PDF and two verification PNG images inside `output/`, and outputs the extracted flight data and delay calculation.
- **Check**:
  - Every year is in ROC format (for 2026, ROC year `115`).
  - The delay is calculated in PHX local time and equals `9 hours 20 minutes` (`9 小時 20 分`).
  - The boarding pass (`AA3989`) overrides the rebooking email (`AA3458`), and the required Traditional Chinese note appears in "其他補述說明" on Page 2.
  - Open the images in `output/`: checkmarks sit inside their boxes, Traditional Chinese text renders cleanly without blank boxes, and signature fields remain blank.

---

## Step 3: Example 2 — Two-Stage Interactive Workflow (Form First, Bank Account Next)

In real life, you often prepare a claim before getting a screenshot of your passbook or online banking account. This two-step prompt simulates filling the form first and adding bank details afterward:

### Step 3.1: Provide Applicant Details & Supporting Documents

```text
Please fill out @[example/11301For.pdf] and save it to the output/ folder without overwriting the original. Use ROC calendar years everywhere and leave signature fields blank.

Applicant details: 王大明, 1980/05/15, A123456789, residential address: 110 台北市信義區市府路1號, phone 02-27208889 ext. 123, mobile 0912345678, Email: daming.wang.demo@gmail.com

See @[example/04-機票行程單_eng.pdf] for the original ticket, and read all files in the `example` folder for the cancellation notice, rebooking email, and boarding pass.
Calculate delay hours using original scheduled departure and rebooked actual departure in local departure time; if the rebooking email and boarding pass disagree, follow the boarding pass.
I will provide the bank account details in a moment—leave that section blank for now.
```

### Step 3.2: Add Bank Account Details (Choose One)

If you have a passbook or banking app screenshot, drag the image into the chat and send:

```text
Based on this image, please fill the bank account details into the claim form we just saved in output/, check "匯款本人帳戶", and re-render both pages as images for me to inspect.
```

If you don't have an image, send the text directly:

```text
Please add these bank account details to the claim form we just saved in output/ and check "匯款本人帳戶": account holder 王大明, 中華郵政（700）, 台北府前郵局, account number 00010060123451. Re-render both pages as images for me to inspect.
```

> [!NOTE]
> **Why always leave signatures blank?** Just like stopping before Submit in Unit 06, an insurance claim form is a legal document. Let the AI handle reading and filling, while you verify the numbers and sign in person.

---

## Step 4: Answer Key & Common Pitfalls

After inspecting the rendered images in `output/` and reviewing the AI's calculation, expand below to check your results:

<details>
<summary>Show the answer key</summary>

| Item | Expected Value |
| --- | --- |
| Original flight | `JX7594` (operated by `AA1149`, canceled), scheduled PHX departure `115/11/15 00:20` |
| Rebooked flight | `AA2515`, PHX departure `115/11/15 09:40` |
| Delay duration | `9 hours 20 minutes` (`9 小時 20 分`) |
| Connecting leg | CID→ORD actually flew `AA3989` (18:14 departure), not `AA3458` from the rebooking email |
| Common pitfalls | Using the email send time (Taiwan time) to calculate the delay; copying `AA3458` from the rebooking email instead of `AA3989` on the boarding pass; AI filling in the signature field; misaligned checkmarks or missing CJK fonts (tofu boxes) |

</details>

---

## What You Learned

- **Flat PDF filling + visual verification**: When a PDF has no fillable fields, combining coordinate-based overlays with a render-to-image inspection loop immediately catches misaligned checkmarks or missing CJK fonts.
- **Resolving conflicting evidence**: Real paperwork often spans itineraries, emails, and paper boarding passes; explicitly telling the AI which document takes precedence—and where to document discrepancies—prevents silent errors.
- **Explicit timezone & calendar rules**: Cross-timezone travel and ROC/Gregorian year conversions are easy to get wrong unless you state the exact rules in your prompt.
- **Keep humans in the final loop**: Leave signature fields blank and provide sensitive bank screenshots only when ready, so AI handles the tedious cross-checking while you stay in control.
- **De-identify before sharing**: Real booking codes, ID numbers, account numbers, and emails are sensitive personal data—always replace them with fictional values before building shared examples or pushing to GitHub.
