# Implementation Steps 8-13 Handoff (Muse Ember 1.1, opencode)

> **For the implementer:** you have no context from earlier conversations. Read this whole file, then `implementation_plan.md` at the repo root (the user-approved plan), then the source files named in each task before you touch anything. Work task by task. Commit each task on its own.

**Goal:** Finish the last six steps of `implementation_plan.md` (steps 8-13): fair clicks on shared atoms, revisit behaviour with "Practice again", PD pieces for generated lessons, a root error boundary, test tooling, and the README.

**Architecture:** React 19 + TypeScript + Vite app for medicinal-chemistry study. Guided Learn teaches each drug class from one `ClassLesson` (`src/types/classLesson.ts`). Click handling for structures lives in `src/components/SmilesCanvas.tsx`; the guess flow is `src/components/guided/class/GuessPieceStep.tsx` driven by the pure reducer `src/utils/guessPieceReducer.ts`; progress is saved in `src/utils/guidedProgressStorage.ts`.

**Tech stack:** TypeScript, React 19, Vite, Tailwind v4, Express (`server.ts`), `@rdkit/rdkit` (WASM). Tests are `tsx` scripts using `node:assert` (no test framework).

## Current state (verified before this handoff)

- Steps 0-7 are done and committed (see `docs/superpowers/plans/2026-12-12-final-review-fix-wave-handoff.md` and `.superpowers/sdd/2026-12-10-guided-learning-class-lessons/final-fix-report.md`). Last commit: `e57d851`.
- `npx tsc --noEmit` reports **0** errors. This is the gate.
- None of steps 8-13 has any code yet. Confirmed missing: `src/components/AppErrorBoundary.tsx`, `scripts/testAll.ts`, `resolveGuessClick`, `resolveClickAtoms`, `clearClassProgress`, `onAtomClick`, `practiceMode`.
- `src/main.tsx` renders `<App />` directly, with no boundary.
- `README.md` exists (one commit, `2227f75`, from the initial import).
- `implementation_plan.md` is **untracked on purpose**. Do not commit it, delete it or edit it.
- Dev server on port 3000 is running for the user. **Do not stop it and do not start another on that port.**

## Global constraints

- Commit only files you changed. Never `git add -A` or `git add .`. Stage by explicit path.
- No `git commit --amend`, rebase, reset, revert, or `git stash` that drops work. No new branches. No `git config` edits. No CI or `.claude/` edits.
- **No push, no merge.**
- **No co-author trailer** on commit messages. The approved plan says so.
- Test first. Capture each RED failure verbatim in the report. A RED claim with no output is not evidence.
- Structures are checked by RDKit canonical-SMILES equality against PubChem connectivity, never by molecular weight.
- No copied textbook text. Write explanations in your own words.
- Do not start Phase 3 authoring of new class lessons.

## Gates (run after every task)

- `npm run test:guided` exits 0
- `npm run test:decks` exits 0
- `npx tsc --noEmit` reports 0 errors
- `npm run report:guided` runs

Paste the tail of each output into the report.

---

### Task 8 (plan step 8): fair clicks on atoms shared by two pieces

**Problem.** `SmilesCanvas` gives a click on a shared atom to the smallest region only (`resolveClickedRegionId`). A student who clicks a correct atom that also belongs to a smaller piece is marked wrong. Expected: a click on *any* atom of the target piece counts as correct.

**Files:**
- Modify: `src/components/SmilesCanvas.tsx`: add the optional prop `onAtomClick?: (info: CanvasAtomClickInfo) => void`, export `CanvasAtomClickInfo { atomIndices: number[]; regionId: string | null }`, export `resolveClickAtoms(className: string): number[]` (pure: returns the `atom-N` indices on the clicked element). Call `onAtomClick` alongside the existing `onRegionClick`; keep `onRegionClick` unchanged so nothing else breaks.
- Modify: `src/utils/guessPieceReducer.ts`: add the pure function `resolveGuessClick(info: CanvasAtomClickInfo, targetId: string, targetAtoms: number[]): GuessAction`. Rules, in order:
  1. If any `info.atomIndices` entry is in `targetAtoms`, the result is the correct-answer action (the same action the reducer already uses for a correct region click).
  2. Otherwise, if `info.regionId` is set, the result is the wrong-answer action for that region (the same action used today).
  3. Otherwise, the scaffold action (the same action used today for a click on nothing).
  Read the reducer first and reuse its existing action types. Do not invent new ones.
- Modify: `src/components/guided/class/GuessPieceStep.tsx`: accept the target's atom set, and pass a click handler that calls `resolveGuessClick`. The target atom set comes from `pieceAtomSet` in `src/utils/classLessonValidation.ts`, the same function the generator uses.
- Test: `tests/guessPieceReducer.test.ts` and `tests/guidedLearningBlocks.test.ts`.

**Tests to write first (names and assertions):**
- `resolveClickAtoms('bond-3 atom-4 atom-7')` returns `[4, 7]`; for a class string with no `atom-` token it returns `[]`.
- `resolveGuessClick` with `atomIndices: [4, 7]`, `targetAtoms: [4, 5, 6]` is correct, even when `regionId` points to a smaller piece.
- `resolveGuessClick` with `atomIndices: [9]`, `targetAtoms: [4, 5, 6]`, `regionId: 'other'` gives the wrong-answer action for `other`.
- `resolveGuessClick` with `atomIndices: []`, `regionId: null` gives the scaffold action.

**Interfaces:** `resolveGuessClick` is consumed only by `GuessPieceStep`. `resolveClickAtoms` is consumed only by `SmilesCanvas`.

**Commit:** `fix(guided): a click on any atom of the target piece counts, even when shared`

---

### Task 9 (plan step 9): revisit behaviour and "Practice again"

**Problem.** Returning to a finished chapter should show the answers already given, and the student should be able to restart it. Today there is no way to clear progress.

**Files:**
- Modify: `src/utils/guidedProgressStorage.ts`: add `clearClassProgress(classId: string, moduleId?: string): void`. It removes the saved revealed-piece ids and the transfer-done flag for that class. If `moduleId` is given, it also clears the module-focus progress for that class. Read the existing save functions first and use the same storage key pattern.
- Modify: `src/components/guided/class/ClassLessonChapter.tsx`: add `practiceMode` state. Seed `resolvedIds` from `loadClassProgress` when the chapter mounts, so a revisit shows answers already given. Add a "Practice again" button that calls `clearClassProgress(lesson.classId, moduleId)` and resets `resolvedIds` and `practiceMode`.
- Modify: `src/components/guided/class/TransferCheckStep.tsx`: accept `alreadyResolved?: boolean` and pass it through to `GuessPieceStep` (the prop is already on `GuessPieceStep`).
- Test: `tests/guidedProgressV2.test.ts` (storage) and `tests/classLessonView.test.ts` (render).

**Tests to write first:**
- After `markPieceRevealed('c', 'p1', 'm')` and `markTransferDone('c')`, `clearClassProgress('c', 'm')` leaves `loadClassProgress('c')` as `{ revealedPieceIds: [], transferDone: false }`.
- `clearClassProgress` for one class does not touch another class's saved progress.
- Render check: with progress seeded for a class, the chapter shows the revealed piece as resolved on first render (not "Loading…" and not a guess prompt).

**Commit:** `feat(guided): revisits show saved answers, with Practice again`

---

### Task 10 (plan step 10): PD pieces for generated lessons

**Problem.** Generated lessons (`src/utils/classLessonGenerator.ts`) label pharmacophore groups as the wrong role. Module-level pharmacophore categories `'pharmacophore'` and `'metabolism'` (added to the type in the wave) are not mapped, so those pieces fall back to a non-PD role.

**Files:**
- Modify: `src/utils/guidedLessonFallback.ts`: `mapCategoryToRoleType` maps `'pharmacophore'` to `PD` and `'metabolism'` to `PK`. Keep the existing mappings unchanged. Read the current function first.
- Test: `tests/guidedLessonFallback.test.ts`.

**Required before/after coverage numbers.** Before changing code, run `npm run report:guided` and count how many generated pieces have each role. Record the numbers in the report. After the change, run it again and record the new numbers. Include both in the commit body.

**Tests to write first:**
- `mapCategoryToRoleType('pharmacophore')` returns `'PD'`.
- `mapCategoryToRoleType('metabolism')` returns `'PK'`.
- Every existing category keeps its current result (write a table test of the current mapping first, so the change is visible).

**Commit:** `feat(guided): map pharmacophore and metabolism groups to PD and PK pieces`

---

### Task 11 (plan step 11): root error boundary

**Problem.** One render error currently blanks the whole app.

**Files:**
- Create: `src/components/AppErrorBoundary.tsx`: a class component with `componentDidCatch` and a fallback that says the page failed and offers a Reload button (`window.location.reload()`). Use the existing Tailwind classes used in the rest of the app.
- Modify: `src/main.tsx`: wrap `<App />` in `<AppErrorBoundary>`.
- Test: a new file `tests/appErrorBoundary.test.ts` only if the repo already has a render-test pattern; otherwise add the test to `tests/structureFlashcardRender.test.ts` style (SSR render with `react-dom/server`). Check the existing `tests/structureFlashcardRender.test.ts` for the pattern.

**Tests to write first:**
- Rendering a child that throws, inside `AppErrorBoundary`, produces the fallback text and does not throw out of the render.
- Rendering a child that does not throw renders the child.

If `react-dom/server` cannot render an error boundary's `componentDidCatch` (it cannot, by design), test only the `getDerivedStateFromError` static method directly. Say in the report which path you took.

**Commit:** `feat(app): root error boundary with a reload fallback`

---

### Task 12 (plan step 12): test tooling and the stale Navbar assertion

**Problem.** `npm test` does not exist. The test files are spread across `test:guided` and `test:decks`. `tests/guidedLearningIntegration.test.ts` checks `src/components/Navbar.tsx` for the text `Compass`, which the 2026-12-05 Navbar redesign removed, so that test is stale.

**Files:**
- Modify: `package.json`:
  - add `"test": "npm run test:guided && npm run test:decks"`
  - add `"test:all": "tsx scripts/testAll.ts"`
- Create: `scripts/testAll.ts`: a census. It lists every `tests/*.test.ts` file, runs each with `tsx`, and prints a table of file, pass or fail, and the first failing line. It exits non-zero if any file fails. Use `node:child_process` `spawnSync`, with the file path passed as an argument, not shell-interpolated.
- Modify: `tests/guidedLearningIntegration.test.ts`: replace the stale `Compass` assertion with an assertion against what the current `Navbar.tsx` actually contains. Read `Navbar.tsx` first and assert on a string that is really there. Do not just delete the check.

**Triage rule for `test:all`.** Many files in `tests/` may not be wired into any script. Do not add all of them to `test:guided` silently. In the report, list each file that fails under `test:all`, with the first error line, and classify it as: (a) fixed in this step, (b) stale and fixed, or (c) left failing and why. Do not hide failures.

**Tests to write first:** the stale assertion should fail first, showing the current Navbar string is not `Compass` (RED output recorded). Then fix it.

**Commit:** `chore(tests): npm test, a test census script, and a fixed Navbar assertion`

---

### Task 13 (plan step 13): README, final gates and build

**Files:**
- Modify: `README.md`. Keep it short and factual. Include: what the app is; how to install (`npm install`); how to run (`npm run dev`, which starts `server.ts` on port 3000); `npm test`; `npm run test:all`; `npm run build`; `npm run report:guided`; where Guided Learn content lives (`src/data/classLessons/`) and how to add a class lesson. Do not claim features that are not in the code. Check each command in the file actually runs.

**Final gates, in this order:**
1. `npm test` exits 0
2. `npm run test:all` runs; record the census table in the report
3. `npx tsc --noEmit` reports 0 errors
4. `npm run build` exits 0
5. `npm run report:guided` runs

**Commit:** `docs(readme): setup, test commands and where guided content lives`

---

## Manual checks for the user (do not do these yourself; list them in the report)

On localhost:3000:
1. Flip a structure flashcard. No crash.
2. Heart Failure chapter: guess, then hint, then reveal.
3. Leave the chapter and come back: answers are shown, and "Practice again" works.
4. While hunting the fluorobenzyl arm, click the benzyl fluorine: counts as correct.
5. With the network blocked, the honest viewer-failure copy appears.

## Report

Write `.superpowers/sdd/2026-12-10-guided-learning-class-lessons/student-gaps-report.md` (gitignored). For each task: what changed (file:line), the RED output verbatim, the commit hash, and the gate tails. Include the Task 10 before/after coverage numbers and the Task 12 census table. List anything declined, and anything left for the user.

## Stop

After Task 13 and the final gates, write the report and stop. Do not push, merge, deploy, or start the review yourself. The controller runs the review.

## Not in this plan (do NOT implement)

Combination products (sacubitril/valsartan split into components); module-specific generated lessons; `MODULE_CLASS_FOCUS` authoring and the remaining class lessons; `cid` on the step-2d candidates; the user's review of the 60 Heart Failure `flaggedClaims`; making "Just show me" reveal the transfer check.
