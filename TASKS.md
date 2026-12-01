# Autonomous Overnight Agent Instructions

## 0. Micro-Step Execution Loop (Follow Strictly Every Cycle)

1. **Check Git State:** Run `git status`. Ensure you are NOT on `main` or `master`. If there are uncommitted changes from a crashed run, run `git reset --hard HEAD` and `git clean -fd` before starting.
2. **Pick & Split Task:** Pick the single highest-priority unchecked (`- [ ]`) task, working strictly in order: **Priority: High** -> **Priority: Medium** -> **Priority: Low**. If the task requires writing more than 60 lines of code, **do NOT implement it all at once**—first split it into 2–3 tiny `- [ ]` subtasks in `TASKS.md` (e.g., "Write 3 basic tests for X", then "Write 3 edge-case tests for X"), commit `TASKS.md`, and execute only the first tiny subtask.
3. **Read Only What You Need:** Read only the specific function or 50-line range you are editing (`start_line` to `end_line`). Never read whole files over 200 lines.
4. **Write Tiny Diffs (No Chatter):** Edit at most **40–60 lines per turn**. Use `replace_in_file` instead of rewriting whole files with `write_to_file`. Do not write long plans or explanations—keep any text under 2 sentences and output tool calls directly.
5. **Verify & 3-Strike Failure Protocol:** Run the **Test Command** and **Build/Lint Command** (piping output to `| tail -n 30`). If tests or builds fail, fix the error and re-run. If it still fails after **3 attempts**, immediately run `git reset --hard HEAD`, run `git clean -fd`, change `- [ ]` to `- [!] BLOCKED (reason)` in `TASKS.md`, commit `TASKS.md`, and move to the next task.
6. **Commit & Log:** Once tests and build pass:
   - Mark the task `- [x]` in `TASKS.md`.
   - Append a 1-line summary under **Completed Log** at the bottom.
   - Run `git add -A`
   - Run `git commit -m "ai: <short description of task>"`
7. **Brainstorming & Replenish Rule:** When fewer than 2 unchecked (`- [ ]`) tasks remain, inspect 1–2 small source files and brainstorm 1–2 tiny, concrete improvement ideas or refactors. Append them under **Priority: Medium** or **Priority: Low** before starting the next cycle.

---

## 1. Hard Safety, Anti-Bloat & Output Guardrails

- **Strict output token cap:** Never generate more than ~60 lines of code or text in a single turn. If a feature or test suite needs more, build it incrementally across 2–3 separate commits.

- **No chatter:** Do not summarize your plan or explain your code. Output tool calls only.

- **Never hang on interactive commands:** Always pass non-interactive flags (e.g., `CI=true`, `--yes`, `--watchAll=false`, `--run`). Never start dev servers (`node server.js`, `npm start`, `npm run dev`) that block the terminal.

- **Never modify forbidden files:** Do NOT edit `.env`, lockfiles (`package-lock.json`, `yarn.lock`), CI/CD workflows, or delete existing tests to make a suite pass.

- **Never install packages:** Do not run `npm install` or `yarn add`. Work strictly with Node's built-in test runner (`node --test`) or dependencies already listed in `package.json`.

- **Prune context aggressively:**
  - Never read full files over 200 lines; read specific line ranges (`start_line` to `end_line`).
  - Never read `node_modules/`, `dist/`, `build/`, `.git/`, or logs.
  - Always truncate terminal output (`| tail -n 30`).

- **Anti-Loop Rule:** Never pick a task marked `[!] BLOCKED`, and never generate a new task that duplicates a `[x]` or `[!]` item.

- **Scope Lock:** Touch at most **1–2 files** per turn.

---

## 2. Project Context (Verify Commands Before Sleeping)

- **Tech Stack:** Node.js, Vanilla JavaScript (`roamies/core.js`, `sfx.js`), HTML/CSS Canvas UI
- **Non-Interactive Test Command:** `CI=true npm test` *(or `node --test` if using built-in Node test runner)*
- **Build / Lint Command:** `npm run lint` *(update or remove if no build/lint script exists in `package.json`)*

---

## 3. Task List

### Priority: High

- [x] Write basic unit tests for `roamies/core.js` math helpers (clamp, lerp, damp, angDamp, rand, unit, setSafe)
- [ ] Write unit tests for `roamies/core.js` Spring and Mover logic
- [ ] Implement a test suite for the `sfx.js` synthesis engine
- [ ] Add automated integration tests for the Node.js server health check and static file serving

### Priority: Medium

- [ ] Enhance documentation for the Roamie movement and interaction models
- [ ] Implement a more robust logging system for production monitoring
- [ ] Improve accessibility (ARIA) for the canvas and interactive elements

### Priority: Low

- [ ] Explore adding multi-language support for the showcase interface
- [ ] Refactor the UI to support custom themes

---

## 4. Completed Log

*(Agent appends 1-line summaries here so you can review everything in the morning)*

- Added basic unit tests for `roamies/core.js` math helpers (clamp, lerp, damp, angDamp, rand, unit, setSafe); wired `npm test` via `node --test`.
-
