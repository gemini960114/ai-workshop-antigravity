---
name: review-triage
description: Judge code-review findings pasted from another agent or expert. Verify each one against the actual code, decide adopt, modify or reject with reasons, then fix the adopted ones with tests. Use when the user pastes a review and asks which points to take ("你看看那些要採納那些要捨棄", "專家的回饋你評估一下"), or invokes /review-triage.
---

# Triage of an external review

A reviewer's findings arrive in the same confident tone whether they are right
or wrong. Check every one in the code before agreeing or disagreeing.

## Usage

```
/review-triage
<paste the reviewer's whole report>
```
Verify every finding and report the table (sections 1–2). Then **wait** for the
user to choose what to fix.

```
/review-triage 屬實的直接修
<paste the reviewer's whole report>
```
Any words after the command that ask for fixes ("屬實的直接修", "直接修",
"apply", "fix the valid ones") mean: report the table, then go straight on to
section 3 and fix every finding judged 屬實 or 部分屬實. Use your own fix when
the reviewer's has side effects, and say so. Leave 不屬實 and accepted
limitations untouched.

In both modes, ask before committing, unless the words also ask for a commit
("修完 commit").

## 1. Verify each finding

- Open the cited file and line in the checkout that was reviewed. It may be a worktree, and line numbers may have moved since.
- Follow the scenario through the code: the inputs, the state, then the result. When it is cheap, reproduce it with a quick test or a snippet.
- Classify it:
  - 屬實
  - 部分屬實
  - 不屬實 (explain why the code is right)
  - 已知、已接受的限制 (point to where that was decided)
- Judge the suggested fix separately. A finding can be right while its fix is wrong or has side effects. Then propose a smaller or safer fix and explain the difference.

## 2. Report to the user (in their language)

- A table: #, the finding in one line, your judgment, the action.
- Below it, a short reason for every rejected or modified item, and any side effect you avoided.
- Say what the reviewer did not cover (for example a later commit), and offer a follow-up review (`/review-prompt`).

## 3. Apply the adopted fixes (after the user agrees, or right away in the "直接修" mode above)

- Never edit a folder that a live service loads code or pages from. Check the project docs and memory. Use the development worktree or branch instead.
- Give each fix a test that fails without it. Check that it does.
- Run the project's checks (lint, unit tests, headless page checks after page changes) and, where the project requires it, the full validation (for example the GPU validation job).
- Update the design doc or ops docs when a rule changed.
- Commit only if the user asked (see Usage). Keep review fixes in their own commit, with a message that lists them.
- Report what was fixed, what was verified (with real numbers), and what was not done.
