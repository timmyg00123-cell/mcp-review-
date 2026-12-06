# Review Decks Engine, Bias Fix & Question-Structure Audit Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Eliminate the all-`A` MCQ bias, fix ungradable `correctAnswer`-only MCQs, ensure every Review Deck question in a structure-backed section displays relevant drug structures (`<= 8`), and enforce quality across all 16 `BUILT_IN_MODULES` with `npm run test:decks`.

**Architecture:** Extract pure `resolveCorrectOptionIndex`, `shuffleMcqOptions`, and `resolveQuestionStructures` helpers into `src/utils/questionNormalization.ts`, wire them into `DocumentQuestionItem.tsx`, normalize broken `correctIndex` entries in data files, and add `tests/reviewDecksAudit.test.ts` + `"test:decks"`.

**Tech Stack:** TypeScript, React 19, `tsx` + `node:assert`.

## Global Constraints
- `shuffleMcqOptions` must be 100% deterministic for a given `question` and never shuffle options containing positional references (`all of the above`, `none of the above`, `both a and b`, etc.).
- `resolveQuestionStructures` must cap fallback section structures at `8`.
- `npm run test:decks`, `npm run test:guided`, and `.\node_modules\.bin\tsc --noEmit` (0 errors in `src/` and `tests/`) must pass.

---

### Task 1: Create `src/utils/questionNormalization.ts` & Wire into `DocumentQuestionItem.tsx`

**Files:**
- Create: `src/utils/questionNormalization.ts`
- Modify: `src/components/DocumentQuestionItem.tsx`
- Modify: `tests/questionViewIntegration.test.ts` (or `tests/reviewDecksAudit.test.ts`)

- [ ] **Step 1:** Implement `resolveCorrectOptionIndex`, `shuffleMcqOptions`, and `resolveQuestionStructures` (including Roman-range `I–VII` expansion, `prompt`/`options`/`subStatements` scanning, and `allSectionStructures.slice(0, 8)` fallback) in `src/utils/questionNormalization.ts`.
- [ ] **Step 2:** Wire `shuffleMcqOptions` and `resolveQuestionStructures` into `src/components/DocumentQuestionItem.tsx` (replacing inline `question.correctIndex` checks with the normalized shuffled `correctIndex` and `structuresToAnalyze` with `resolveQuestionStructures`).
- [ ] **Step 3:** Run `.\node_modules\.bin\tsc --noEmit` (0 errors in `src/`) and `.\node_modules\.bin\tsx tests/questionViewIntegration.test.ts`.

---

### Task 2: Audit & Fix All 16 `BUILT_IN_MODULES` Data + Add `tests/reviewDecksAudit.test.ts` & `"test:decks"`

**Files:**
- Create: `tests/reviewDecksAudit.test.ts`
- Modify: `package.json` (add `"test:decks"`)
- Modify: any data files flagged by the audit (e.g., `antiarrhythmicModuleData.ts`, `anticoagulantsQuizData.ts`, `antihyperlipidemicsModuleData.ts`, `raasModuleData.ts`, `renalReviewModuleData.ts`, `respiratoryReviewModuleData.ts`, etc.) for missing `correctIndex`, missing explanations, or formatting issues.

- [ ] **Step 1:** Create `tests/reviewDecksAudit.test.ts` auditing all 16 `BUILT_IN_MODULES` for valid MCQ `resolveCorrectOptionIndex`, post-shuffle `<= 55%` single-letter distribution, non-empty stems & explanations, and `1..8` resolved structures when section structures exist.
- [ ] **Step 2:** Run `.\node_modules\.bin\tsx tests/reviewDecksAudit.test.ts` to list every data failure across all 16 modules.
- [ ] **Step 3:** Fix all flagged data issues (missing `correctIndex` on `correctAnswer`-only MCQs, missing explanations in `renalReviewModuleData.ts`, etc.) until `tests/reviewDecksAudit.test.ts` passes with 0 failures.
- [ ] **Step 4:** Add `"test:decks"` to `package.json` and run `npm run test:decks`, `npm run test:guided`, and `.\node_modules\.bin\tsc --noEmit`.
