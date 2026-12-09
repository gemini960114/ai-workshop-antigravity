---
name: review-prompt
description: Write a ready-to-paste prompt asking another LLM agent to review code changes read-only, in the user's language. Use when the user wants a prompt or brief for an external reviewer ("請另外 agent 審查", "給我審查用的 prompt", "請專家再審一次"), or invokes /review-prompt [commit | range | branch | path].
---

# Review prompt for another agent

## Usage

| Command | Scope |
|---|---|
| `/review-prompt` | the current branch against `main`, plus uncommitted files |
| `/review-prompt 64fba4a` | one commit |
| `/review-prompt fe5d3e0..64fba4a` | a range of commits |
| `/review-prompt capacity` | a branch, against `main` |
| `/review-prompt whisperlivekit/rooms.py` | the changes to one file or folder |

The output is text in the chat. Nothing is sent anywhere. The user copies it to
the other agent, then brings the report back with `/review-triage`.

The user hands this prompt to a separate agent, which knows nothing of this
conversation, and pastes its findings back (then use the `review-triage`
skill). The prompt is the reviewer's only context: it must be complete,
factual and safe.

## 1. Scope

From the arguments: a commit, a range (`a..b`), a branch, a path, or nothing.
With nothing, use the current branch against `main`, plus uncommitted files.
Find the checkout that holds the code, which may be a git worktree.
Before writing the restrictions, check the project docs and memory: does a
live service load code from that folder?

## 2. Gather facts. Do not guess.

- `git log --oneline` and `git show --stat` / `git diff --stat` for the scope. List untracked files separately, because they are not in a diff.
- Read the diff. Write one line per changed file saying what it does and why.
- Read the project rules (CLAUDE.md, AGENTS.md or similar). Collect:
  - the secret files and paths the reviewer must never read;
  - the test commands that are safe to run read-only (pytest with `-p no:cacheprovider` and `PYTHONDONTWRITEBYTECODE=1`, plus any headless page checks).
- "Already verified": include only checks actually run (in this conversation or in job logs), with their real numbers.
- "Known, accepted limitations": take them from the design doc and from the user's decisions in this conversation.
- If an earlier commit in the range was already reviewed, say so and exclude it. Still ask the reviewer to report interactions with it.

## 3. Write the prompt with these sections, in this order

1. **任務**: one sentence. Read-only review. Report bugs and risks, and also what the reviewer confirmed is correct.
2. **限制**:
   - no edits;
   - no git commands that change state;
   - no starting or stopping services or jobs (name the project's scripts);
   - never read the named secret paths;
   - the allowed commands, written out exactly.
   - If a live service loads this folder, say so first.
3. **位置與範圍**: the absolute path; the exact `git` command that shows the change; what not to review.
4. **先讀**: CLAUDE.md, AGENTS.md and the design doc, with what each one is for.
5. **背景**: why the change exists, with the measurements behind it.
6. **改動內容**: grouped into backend, frontend, deploy, and tests/docs, with names and key functions.
7. **已經驗證過的**: real results only.
8. **請特別檢查**: 5–8 concrete areas taken from this diff. Typical ones: concurrency and locks, lifecycle and cleanup, permissions and data exposure (including CSRF/CORS for cookie-authenticated endpoints), edge inputs, UI state and timers, config and deploy side effects, tests that do not test what they claim. Ask questions about specific functions. Do not ask "is it good?".
9. **已知、已接受的限制（不用回報）**.
10. **回報格式**: in the user's language.
    - total verdict;
    - findings ordered by severity (錯誤 / 風險 / 小問題), each with file:line, a concrete failure scenario (inputs or state → wrong result) and a suggested fix;
    - only confident findings, with uncertain ones marked 待確認;
    - a list of the areas checked and found fine.

Give the reviewer the code and the facts, not your conclusions about correctness.
State design decisions as decisions, so they are not reported as bugs.

## 4. Deliver

- First line: who it is written for (e.g. "寫給：負責審查程式碼的另一個 LLM agent。").
- The prompt in one fenced block marked `text`. Use four backticks if the prompt itself contains fences.
- After the block, one line: paste the reviewer's report back and it will be checked against the code (`/review-triage`).
- Do not save the prompt to a file unless asked.
- Never include passwords, keys, tokens, `config.env` values or personal details.
