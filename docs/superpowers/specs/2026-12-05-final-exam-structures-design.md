# Final Exam Structures Review & Blind Drill Suite — Design Specification

**Date:** 2026-12-05  
**Source Material:** *Prototypes & Chemical Structures — MCP II Fall 2026* (39-slide cumulative review PDF by Rami A. Al-Horani, Ph.D.)  
**Selected Approach:** Approach 1 — Single Canonical 39-Slide Dataset + Native Integration

---

## 1. Intent & Goals

Transform Dr. Al-Horani's 39-slide *"Prototypes & Chemical Structures"* cumulative PDF into an interactive Final Exam preparation suite inside `medchem-review-platform`, combining:

1. **Primary Goal — Dedicated Final Exam Mode (`final_exam`):**
   - A 5th exam entry in the main Exam Switcher (`Final`), backed by a canonical 39-page `ReviewModule` (`final_exam_mcp2`) mapped 1-to-1 to PDF slides 1–39, with full structure resolution, PubChem-verified SMILES, chemical/pharmacological classes, prototype/prodrug flags, and SAR/PK/metabolism pearls.
   - A dedicated **Blind Structure & Compare Drill** tab (`blind-drill`) in `PracticeLabView` offering both **Active Recall (Self-Grade)** and **Quick Match / MCQ** modes over the exact 39-slide dataset, plus cross-exam aggregation in `Practice Test` and `Structure Flashcards`.
2. **Side Focus 1 — Coverage Audit of Exams 1–4:**
   - Cross-reference all 39 PDF slides against existing Exam 1–4 modules and backfill any missing structures, SAR analogs, or prompt variants into the respective exam catalogs without breaking existing IDs or test suites.
3. **Side Focus 2 — Printable & Exportable Final Exam Cheat-Sheet:**
   - A print-ready Cheat-Sheet modal (`FinalExamCheatSheetModal`) supporting grouping by PDF Slide Order or Exam 1–4 / Drug Class, filtering (`All`, `Prototypes Only`, `Prodrugs Only`), an optional **Hide Drug Names (Blind Worksheet)** print toggle, `@media print` styling, and `.md` export.

### Non-Goals
- Replacing or altering existing built-in module IDs or breaking existing Exam 1–4 progress/answers in IndexedDB/`localStorage`.
- Depending on live runtime PubChem or Gemini API calls to render structures or run drills (all structures ship with offline-ready canonical SMILES / MOL blocks / local SVGs).
- Cropping static raster images from the PDF as a substitute for vector `SmilesCanvas` rendering (except where a complex pathway diagram such as Slide 35 Thyroid Biosynthesis uses SVG).

---

## 2. Canonical 39-Slide Map (PDF → App)

Every `ReviewPage` in `finalExamReviewModule.ts` corresponds 1-to-1 to `pageNumber: 1..39` of the PDF:

| Slides | PDF Section | Key Prototypes, Structures & Prompt Types | Exam Scope |
| :--- | :--- | :--- | :--- |
| **1** | Title & Map | *Prototypes & Chemical Structures — MCP II Fall 2026* index & exam blueprint | All |
| **2–4** | Respiratory Drugs I–III | Slide 2: Corticosteroids `I–VI` (incl. Beclomethasone dipropionate, Fluticasone propionate, Hydrocortisone sodium phosphate, Ciclesonide, etc.). Slide 3: Hydrocortisone prototype + lung/liver activation & blood inactivation schemes. Slide 4: 3 paired `Drug A vs Drug B` comparisons (Theophylline/Roflumilast, Tiotropium/Pirbuterol, Beclomethasone dipropionate/Hydrocortisone sodium succinate). | `exam_1` |
| **5–8** | Diuretics I–IV | Slide 5: Chlorothiazide (*Prototype*), Metolazone, Indapamide. Slide 6: Triamterene, Furosemide (*Prototype*), Polythiazide. Slide 7: Acetazolamide (*Prototype*) vs Mannitol (*Prototype*) 5-point Compare & Contrast. Slide 8: Aldosterone, Spironolactone, Triamterene, Ethacrynic acid. | `exam_2` |
| **9–10, 30** | Sympatholytics I–III | Slide 9–10: Propranolol (*Prototype*), Norepinephrine, Ranolazine, Acebutolol, Esmolol, Pindolol, and remaining β-blocker congeners (`III` on Slide 9, `II` on Slide 10). Slide 30: Clonidine (*Prototype*) & Methyldopa. | `exam_2` |
| **11–13** | Vasodilators I–III | Slide 11: Minoxidil, Hydralazine. Slide 12: Nifedipine (*Prototype*). Slide 13: Isosorbide dinitrate, Hydralazine, Clevidipine, Riociguat. | `exam_2` |
| **14–15, 32–33** | RAAS Modifiers | Slide 14: Benazepril, Lisinopril, Captopril (*Prototype*), Fosinopril. Slide 15: Losartan (*Prototype*), Candesartan cilexetil, Irbesartan, Eprosartan. Slides 32–33: 6-structure matrix (`I–VI`: Valsartan, Losartan, Lisinopril, Captopril, Fosinopril, Olmesartan medoxomil) mapped to the 8-item *"Identify each of the following..."* checklist. | `exam_2` |
| **16** | Antihyperlipidemics I | Atorvastatin sodium, Colesevelam, Ezetimibe, Fenofibrate. | `exam_2` |
| **17–18, 31** | Antiplatelets I–III | Slide 17: Aspirin, Ticlopidine, Tirofiban (5-bullet *Consider...* battery). Slide 31: Clopidogrel (5-bullet *Consider...* battery). Slide 18: Ticagrelor, Cangrelor (3-bullet *Compare and contrast...*). | `exam_3` |
| **19–22** | Anticoagulants I–IV | Slide 19: UFH pentasaccharide D–E–F–G–H (3-O-sulfate on unit F) + 4 prompts. Slide 20: LMWH fractionation (5 prompts) & Fondaparinux (3 prompts). Slide 21: R/S-Warfarin metabolism pathways. Slide 22: Dabigatran vs Rivaroxaban (3-bullet *Compare and contrast...*). | `exam_3` |
| **23–25** | Antiarrhythmics I–III | Slide 23: Quinidine (*Prototype*, Class IA) 6-question card. Slide 24: Propafenone, Lidocaine, Disopyramide cardiac Na+ channel affinity ranking. Slide 25: Amiodarone 4-bullet *Consider...* card. | `exam_3` |
| **26–29** | Heart Failure I–III | Slide 26: Digoxin (*Prototype*) 4-question card. Slides 27–28: Metoprolol vs Dopamine + 8 True/False statements. Slide 29: Ivabradine vs Milrinone (4-bullet *Compare and contrast...*). | `exam_3` |
| **34–39** | Endocrine Structures | Slide 34: Corticosteroids/MRAs `A–E` (Hydrocortisone, Spironolactone, Eplerenone, Aldosterone, Fludrocortisone). Slide 35: Thyroid biosynthesis pathway (`a–g` labels, reusing `public/diagrams/exam4/q21_thyroid_biosynthesis.svg`). Slide 36: Estrogens `A–D` & Androgens/Progestins `A–D`. Slide 37: Progestins/Pregnenolone `A–F`. Slide 38: Mixed 4-steroid identification set. Slide 39: Thyroid hormones & 3'-substituted thyronine SAR series `A–E` (T4, T3, 3'-NO2, 3'-Me, 3'-Et analogs). | `exam_4` |

> **Atom-Exact Verification Rule:** During implementation, every unlabeled structure (`I–VI`, `A–F`, Slide 38) is verified bond-by-bond against the PDF screenshots and existing `exam1`–`exam4` SMILES before finalizing `finalExamStructures.ts`.

---

## 3. Section 1: Data Architecture & `final_exam` Integration

### Files Created / Modified
- **`src/types/examTypes.ts` (Modify):**
  - Append 5th `ExamDefinition` to `EXAM_DEFINITIONS`:
    - `id: 'final_exam'`
    - `code: 'Final'`
    - `title: 'Final Exam: Cumulative Prototypes & Structures'`
    - `shortTitle: 'Final Exam Structures'`
    - `description: 'All 39 cumulative structure & prototype slides spanning Exams 1–4.'`
    - `chapters: 'Slides 1–39 (All Exams)'`
    - `builtInModuleIds: ['final_exam_mcp2']`
    - `defaultModuleId: 'final_exam_mcp2'`
    - `isAvailable: true`
  - Update `getModuleExamId()` to return `'final_exam'` when `module.id === 'final_exam_mcp2'`, `module.id.startsWith('final_exam')`, or `module.code === 'Final'`.
- **`src/utils/moduleStorage.ts` (Modify):**
  - Add `'final_exam_mcp2'` to `ALL_BUILTIN_MODULE_IDS` and `BUILT_IN_MODULES` (`final_exam_mcp2: getDefaultFinalExamModule`).
- **`src/utils/cumulativeStructureHarvester.ts` (Modify):**
  - Add explicit fallbacks in `harvestCumulativeFlashcards()` for `targetExamId === 'exam_4'` (using `EXAM4_ALL_MODULES`) and `targetExamId === 'final_exam'` (using `[getDefaultFinalExamModule()]`), ensuring non-empty flashcard harvesting even before storage hydration.
- **`src/data/finalExamStructures.ts` (Create):**
  - Defines a `FINAL_EXAM_STRUCTURES` registry indexed by canonical ID.
  - Reuses existing verified `ChemicalStructure` definitions from `exam1`, `exam2`, `exam4`, `respiratoryReviewModuleData`, `antiplateletQuizData`, `anticoagulantsQuizData`, `heartFailureModuleData`, and `antiarrhythmicModuleData` via a small helper that overrides only slide-local presentation metadata (`document_label`, `sourcePageNumber`, `sourcePageNumbers`) without mutating upstream module objects.
  - Defines complete PubChem/RDKit-verified `ChemicalStructure` objects (with SMILES, chemical/pharmacological class, target, `drug_state`, `pkPdHighlights`, `sarNotes`, `moa_summary`, `majorToxicityOrLimitation`) for any structure absent from Exams 1–4.
- **`src/data/finalExamReviewModule.ts` (Create):**
  - Exports `getDefaultFinalExamModule(): ReviewModule` with `id: 'final_exam_mcp2'`, `examId: 'final_exam'`, and `pages` of length **39** (`pageNumber: 1..39`).
  - Each page contains a `ReviewSection` holding the slide's exact structures (`local_structures`), prototype/source-exam summary metadata, and `AntiplateletQuestion[]` covering all explicit PDF prompts (True/False, Matching, Ranking, Compare & Contrast) plus high-yield identification/SAR checks for unlabeled slides.
  - Slide 35 attaches `diagramUrl: '/diagrams/exam4/q21_thyroid_biosynthesis.svg'` and matching targets for labels `"a"`–`"g"`.

---

## 4. Section 2: Practice Lab — Blind Structure & Compare Drill

### Files Created / Modified
- **`src/data/cumulativeQuizData.ts` (Modify):**
  - Update `getCumulativeQuestionBank(examId)` to handle `'final_exam'`, returning a deduplicated union of Exam 1–3 cumulative questions plus cross-exam Final Exam synthesis questions (e.g., sulfa hypersensitivity across acetazolamide/thiazides/furosemide vs. non-sulfa ethacrynic acid; prodrug vs. active-drug comparison across ACEIs, ARBs, antiplatelets, and corticosteroids; contraindicated combinations across cardiovascular and endocrine agents).
- **`src/utils/finalExamDrillBuilder.ts` (Create):**
  - Pure, unit-testable builder transforming `getDefaultFinalExamModule()` into typed `FinalExamDrillCard` items (one per slide or per sub-prompt on multi-prompt slides, preserving `slideNumber`, `examScope`, `hasPrototype`, `structures`, `promptText`, `recallAnswerSummary`, and `quickCheck`).
  - Generates two deterministic representations for every drill card:
    1. **Active Recall view:** Masked structure(s) + `document_label` + prompt -> Reveal card with Name, Brand, Chemical Class, Pharmacological Class, `drug_state`, Prototype badge, Target/MOA, and SAR/PK/Toxicity bullets.
    2. **Quick Match / MCQ view:**
       - For unlabeled multi-structure slides (`I–VI`, `A–F`), builds structure-to-name / structure-to-class matching pairs (using `MatchingTarget[]`).
       - For ranking slides (Slide 24), builds ordering items.
       - For True/False slides (Slide 28), builds 8-statement True/False checks.
       - For checklist/diagram slides (Slides 33 & 35), builds label-to-answer matching.
       - For single-structure "Consider" slides (Slides 12, 23, 25, 26, 31) and pairwise "Compare" slides (Slides 4, 7, 18, 22, 29), generates targeted 4-option MCQ checks grounded in the slide's questions.
- **`src/components/FinalExamBlindDrill.tsx` (Create):**
  - Interactive workspace rendered inside `PracticeLabView` when `activeTab === 'blind-drill'`.
  - **Controls:**
    - Mode toggle: **Active Recall** ↔ **Quick Match / MCQ** (persisted in `localStorage` under `mcp_final_drill_mode`, with safe fallback).
    - Scope pills: **All Slides (2–39)** | **Exam 1** | **Exam 2** | **Exam 3** | **Exam 4** | **Prototypes Only** | **Missed Only (N)**.
    - Order toggle: **PDF Order** ↔ **Shuffled** + optional **Pace Timer** + **Cheat-Sheet / Print** button.
  - **Card Canvas:** Renders structures via `SmilesCanvas` with `hideNames={true}` prior to reveal/submission; records self-graded **Got It** / **Needs Review** (Active Recall) or graded check outcomes (Quick Match / MCQ) in `mcp_final_drill_missed_v1` so the student can immediately drill missed slides.
- **`src/components/PracticeLabView.tsx` (Modify):**
  - Extend `PracticeLabTab` with `'blind-drill'` (`"Blind Structure Drill"`), render the tab in the Practice Lab sub-nav (defaulting `initialTab` or auto-switching cleanly when launching Practice Lab under `final_exam` unless a `targetCardId` overrides it), and mount `FinalExamBlindDrill` alongside an action to open `FinalExamCheatSheetModal`.

---

## 5. Section 3: Side Focus — Printable & Quick-Drill Cheat-Sheet

### Files Created / Modified
- **`src/components/FinalExamCheatSheetModal.tsx` (Create):**
  - Full-screen / wide printable modal accessible from `FinalExamBlindDrill.tsx` and from a **"Cheat-Sheet / Print"** button rendered in `src/App.tsx`'s Document Review header when `activeModule.id === 'final_exam_mcp2'`.
  - **Controls (hidden on print):**
    - Grouping toggle: **By PDF Slide (1–39)** vs **By Drug Class / Exam 1–4**.
    - Filter toggle: **All Drugs** | **Prototypes Only** | **Prodrugs Only**.
    - **Hide Drug Names (Printable Blind Worksheet)** checkbox — replaces drug names with blank fill-in lines (`________________`) while keeping 2D `SmilesCanvas` structures, slide numbers, and labels (`I`, `II`, `A–F`).
    - **Print / Save as PDF** (`window.print()`) and **Download Markdown (`.md`)** buttons.
  - **Print Body:**
    - Renders clean, high-contrast structure cards (`SmilesCanvas` SVG/canvas), Prototype/Prodrug badges, Chemical & Pharmacological Class, MOA/Target, and condensed SAR/PK/Toxicity pearls.
    - Includes a dedicated **"Compare, Identify & Pathway Key"** appendix summarizing Slide 7, 17–23, 25–29, 31, 33, and 35 answers (automatically omitted or blanked when *Hide Drug Names* is checked).
- **`src/index.css` (Modify):**
  - Add scoped `@media print` utility rules (`@page` margin, `.print-hide` hiding app chrome/navbars/modals behind the sheet, `.print-sheet-root` full-width light-background layout, `break-inside: avoid` on cheat-sheet cards) so browser Print-to-PDF produces clean multi-page study sheets.

---

## 6. Section 4: Side Focus — Exam 1–4 Coverage Audit, Resilience & Testing

### Audit Scope & Backfills
- Write a deterministic audit helper/test (`tests/finalExamCoverageAudit.test.ts`) comparing every canonical drug/analog and explicit slide prompt in `finalExamReviewModule.ts` against the structures and questions in Exam 1 (`renalReviewModuleData`, `respiratoryReviewModuleData`, `exam1Structures`), Exam 2 (`exam2Structures`, Exam 2 modules), Exam 3 (`antiplateletQuizData`, `anticoagulantsQuizData`, `heartFailureModuleData`, `antiarrhythmicModuleData`), and Exam 4 (`exam4Structures`, `exam4MasterModule`, Exam 4 submodules).
- Any structure or SAR analog present on the PDF that is missing from its corresponding Exam 1–4 dataset (e.g., Clevidipine or Celiprolol in Exam 2, Pregnenolone or Slide 39 C–E 3'-substituted thyronine analogs in Exam 4, or missing Respiratory I/III corticosteroid variants in Exam 1) is added cleanly to that exam's structure list and surfaced in its module/practice items without changing any existing structure IDs or question counts expected by existing tests.

### Error Handling & Resilience
- **Offline rendering:** Every structure uses embedded canonical SMILES (plus `pubchemMolBlock` for complex macrocycles/polysaccharides like Heparin pentasaccharide and Digoxin, and static SVG for Slide 35); no live PubChem fetch is required at runtime.
- **Storage resilience:** All new `localStorage` reads/writes (`mcp_final_drill_mode`, `mcp_final_drill_missed_v1`) are wrapped in `try/catch` with in-memory fallback, consistent with `examTypes.ts` and `moduleStorage.ts`.
- **Existing test preservation:** All existing `tests/*.test.ts` assertions on Exam 1–4 module IDs, page counts, and question IDs remain untouched unless strictly additive structure entries are added to structure catalogs.

### Verification Plan
1. **`tests/finalExamReviewModule.test.ts`:**
   - Verifies `final_exam` registration in `EXAM_DEFINITIONS`, `getModuleExamId`, and `BUILT_IN_MODULES`.
   - Verifies `getDefaultFinalExamModule().pages` contains exactly 39 pages (`pageNumber: 1..39`), every non-biologic structure has a non-empty `smiles` / `canonicalSmiles`, `document_label` is preserved, and `harvestCumulativeFlashcards` returns the full Final Exam deck.
2. **`tests/finalExamBlindDrill.test.ts`:**
   - Verifies `buildFinalExamDrillCards()` produces drill items for slides 2–39 with both `recall` and `quickCheck` payloads, validates `Exam 1`–`Exam 4` scope filtering, `Prototypes Only` filtering, and `Missed Only` filtering.
3. **`tests/finalExamCoverageAudit.test.ts`:**
   - Asserts that every non-title slide (2–39) maps cleanly to its source exam and that every structure in `finalExamStructures.ts` is represented in both `final_exam_mcp2` and its corresponding Exam 1–4 catalog.
4. **TypeScript & Existing Suite Checks:**
   - Run `npm run lint` (`tsc --noEmit`), `npm run build`, the 3 new `npx tsx tests/...` test files, and regression checks on existing Exam 1–4 tests (`exam1Modules.test.ts`, `exam2Modules.test.ts`, `multiExamScaffolding.test.ts`, `PracticeLabView.test.ts`, `NavbarNavigation.test.ts`).
