# Review Decks Engine, Bias Fix & Question-Structure Audit — Design Spec

**Date:** 2026-12-06
**Status:** Approved for Planning

---

## 1. Problem Statement

An empirical audit of all 16 `BUILT_IN_MODULES` surfaced three systemic issues in the **Review Deck** experience (`DocumentQuestionItem.tsx` + module quiz data):
1. **All-`A` (`correctIndex: 0`) Answer Bias:** Six modules have 100% or ~90% `A` answers (`respiratory_review_mcp2`: 20/20 A, `antihypertensives_1_mcp2`: 24/24 A, `antihyperlipidemics_mcp2`: 22/25 A, and all three `exam4_submodule_*` modules).
2. **Broken `correctAnswer`-Only MCQs:** `DocumentQuestionItem.tsx` grades strictly against `question.correctIndex`, leaving 44+ MCQs across `antiarrhythmics_mcp2` (30), `antihypertensives_4_mcp2` (6), `anticoagulants_mcp2` (5), `antihyperlipidemics_mcp2` (3), and `antihypertensives_3_mcp2` (2) unable to be marked correct when only string `correctAnswer` is set.
3. **Missing Drug Structure Display Above Questions:** `structuresToAnalyze` in `DocumentQuestionItem.tsx` only scans `title + questionStem` (ignoring `prompt`, `options`, `subStatements`, and explanations), fails to expand Roman-numeral ranges like `"Structures I–VII"`, and does not fall back to `allSectionStructures` for non-matching questions.

---

## 2. Architecture & Data Flow

### 2.1 MCQ Grading Normalization & Trap-Safe Deterministic Shuffling (`src/utils/questionNormalization.ts`)
- **`resolveCorrectOptionIndex(question)`**:
  - Returns `question.correctIndex` when it is an integer within `[0, options.length - 1]`.
  - Otherwise resolves `question.correctAnswer` (numeric index, exact/trimmed/case-insensitive match against `options`, or `'A'`–`'F'` letter).
- **`shuffleMcqOptions(question)`**:
  - Deterministically permutes `options` and paired `optionExplanations` using a seeded PRNG from `question.id + questionStem` so `A/B/C/D` answers are balanced across every module.
  - **Positional Meta-Option Guard:** Skips shuffling when any option contains positional cross-references (`all of the above`, `none of the above`, `both a and b`, `a and b`, `all the above`, `neither a nor b`).
  - Returns `{ options, optionExplanations, correctIndex, indexMap }`.
- **Static Data Normalization:**
  - Populate numeric `correctIndex` on all `correctAnswer`-only MCQs across `antiarrhythmicModuleData.ts`, `anticoagulantsQuizData.ts`, `antihyperlipidemicsModuleData.ts`, `raasModuleData.ts`, `vasodilatorsModuleData.ts`, `renalReviewModuleData.ts`, etc.

### 2.2 Per-Question Drug Structure Resolution (`src/utils/questionNormalization.ts` + `DocumentQuestionItem.tsx`)
- Extract `resolveQuestionStructures(question, allSectionStructures, allModuleStructures)` into `src/utils/questionNormalization.ts` so it is unit-testable outside React:
  1. Keep existing `referenced_structures` and `structuresDisplayed` priority.
  2. Scan `title`, `questionStem`, `prompt`, `options`, `subStatements[].statement/text`, `explanation`, and `overallExplanation`.
  3. Expand Roman-numeral ranges (e.g. `I–VII`, `I-IV`, `1–4`) and match against `document_label`, `id`, `name`, `tradeName`, and `brandNames`.
  4. When no explicit match is found for a non-matching question in a section with structures, fall back to `allSectionStructures.slice(0, 8)`.

### 2.3 Explanation Completeness & Regression Gate (`npm run test:decks`)
- Ensure `DocumentQuestionItem.tsx` uses `resolveCorrectOptionIndex` + `shuffleMcqOptions` consistently for grading, styling, and answer-key display.
- Create `tests/reviewDecksAudit.test.ts` and wire `"test:decks"` in `package.json` auditing all 16 `BUILT_IN_MODULES`:
  1. Every MCQ has `>= 2` options and a valid `resolveCorrectOptionIndex(q)` in `[0, options.length - 1]`.
  2. After `shuffleMcqOptions(q)`, no module with `>= 5` MCQs has `> 55%` of answers on the same letter.
  3. Every question has non-empty `questionStem || prompt` and non-empty `explanation || overallExplanation || subStatements[].explanation`.
  4. Every non-matching question in a section with structures resolves `1..8` structures via `resolveQuestionStructures`.
