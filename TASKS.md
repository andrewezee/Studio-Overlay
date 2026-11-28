# Autonomous Overnight Agent Instructions

## 0. Execution Loop (Follow Strictly Every Cycle)

1. **Check Git State:** Run `git status`. Ensure you are NOT on `main` or `master`. If there are uncommitted changes from a crashed run, run `git reset --hard HEAD` and `git clean -fd` before starting.
2. **Select Task:** Pick the single highest-priority unchecked (`- [ ]`) task, working strictly in order: **Priority: High** -> **Priority: Medium** -> **Priority: Low**.
3. **Plan Briefly:** State in 2–3 sentences which 1–3 files you will read/modify and how you will verify the change.
4. **Implement & Verify:** Make the edit, then run the **Test Command** and **Build/Lint Command** (piping output to `| tail -n 40`).
5. **3-Strike Failure Protocol:** If tests or builds fail, fix the error and re-run. If it still fails after **3 attempts**, immediately run `git reset --hard HEAD && git clean -fd`, change `- [ ]` to `- [!] BLOCKED (reason)` in `TASKS.md`, commit `TASKS.md`, and move to the next task.
6. **Commit & Log:** Once tests and build pass:
   - Mark the task `- [x]` in `TASKS.md`.
   - Append a 1-line summary under **Completed Log** at the bottom.
   - Run `git add -A && git commit -m "ai: <short description of task>"`.
7. **Brainstorming & Replenish Rule:** When the list of unchecked (`- [ ]`) tasks is empty (or fewer than 2 remain), inspect the current state of the codebase and brainstorm 1–2 small, concrete improvement ideas or refactors. Append them under **Priority: Medium** or **Priority: Low** before starting the next cycle.

---

## 1. Hard Safety & Context Guardrails

- **Never hang on interactive commands:** Always pass non-interactive flags (e.g., `CI=true`, `--yes`, `--watchAll=false`, `--run`). Never start dev servers (`node server.js`, `npm start`, `npm run dev`) that block the terminal.

- **Never modify forbidden files:** Do NOT edit `.env`, lockfiles (`package-lock.json`, `yarn.lock`), CI/CD workflows, or delete existing tests to make a suite pass.

- **Never install packages:** Do not run `npm install` or `yarn add`. Work strictly with Node's built-in test runner (`node --test`) or dependencies already listed in `package.json`.

- **Protect context window:**
  - Never read full files over 300 lines; read specific line ranges (`start_line` to `end_line`).
  - Never read `node_modules/`, `dist/`, `build/`, `.git/`, or logs.
  - Always truncate terminal output (`| tail -n 40`).

- **Anti-Loop Rule:** Never pick a task marked `[!] BLOCKED`, and never generate a new task that duplicates a `[x]` or `[!]` item.

- **Scope Lock:** Touch at most **1–3 files** per task. If a task requires more (such as adding custom themes or multi-language support), break it down into smaller `- [ ]` subtasks in `TASKS.md` first before coding.

---

## 2. Project Context (Verify Commands Before Sleeping)

- **Tech Stack:** Node.js, Vanilla JavaScript (`roamies/core.js`, `sfx.js`), HTML/CSS Canvas UI
- **Non-Interactive Test Command:** `CI=true npm test` *(or `node --test` if using built-in Node test runner)*
- **Build / Lint Command:** `npm run lint` *(update or remove if no build/lint script exists in `package.json`)*

---

## 3. Task List

### Priority: High

- [ ] Setup comprehensive unit tests for `roamies/core.js` logic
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
-
