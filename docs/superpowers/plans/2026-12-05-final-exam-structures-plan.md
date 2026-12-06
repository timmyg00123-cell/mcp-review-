# Final Exam Structures Review & Blind Drill Suite Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a dedicated 39-slide Final Exam review mode (`final_exam`), a Practice Lab Blind Structure & Compare Drill (`blind-drill` with Active Recall + Quick Match/MCQ), a printable/exportable Cheat-Sheet modal, and complete Exam 1–4 coverage backfills mapped to Dr. Al-Horani's *Prototypes & Chemical Structures — MCP II Fall 2026* PDF.

**Architecture:** One canonical dataset (`finalExamStructures.ts` + `finalExamReviewModule.ts`) powers Document Review (`final_exam_mcp2` under `final_exam`), `PracticeLabView`'s Blind Drill (`finalExamDrillBuilder.ts` + `FinalExamBlindDrill.tsx`), and `FinalExamCheatSheetModal.tsx`. Existing verified `ChemicalStructure` objects from Exam 1–4 files are reused via a non-mutating slide-label helper, with PubChem/RDKit-verified SMILES authored for all gap structures and cross-checked by an automated coverage audit test.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4, `@rdkit/rdkit` (`SmilesCanvas`), Lucide React, `node:assert/strict` + `tsx` tests, Vite + Express.

## Global Constraints

- **Offline-ready structures:** Every chemical structure uses embedded canonical SMILES (plus `pubchemMolBlock` where needed, or local SVG `/diagrams/exam4/q21_thyroid_biosynthesis.svg` for Slide 35); zero runtime dependency on live PubChem or Gemini API calls.
- **Storage resilience:** All `localStorage` reads/writes (`mcp_final_drill_mode`, `mcp_final_drill_missed_v1`) must wrap access in `try/catch` with in-memory fallback.
- **Non-breaking Exam 1–4 preservation:** Do not rename or delete existing Exam 1–4 module IDs, existing question IDs, or existing `respiratory_review_mcp2` `chemicalStructures` counts (`41` structures, `52` Exam 1 harvested flashcards) expected by existing tests.
- **Git binary on Windows:** If `git` is not on the default shell `PATH`, invoke `"C:\Users\Ironi\AppData\Local\GitHubDesktop\app-3.7.0\resources\app\git\cmd\git.exe"`.
- **Dependencies prerequisite:** Before running the first test or `npm run lint`, ensure `node_modules` is installed (`npm install` if missing).

---

## File Structure Map

| File | Action | Responsibility |
| :--- | :--- | :--- |
| `src/types/examTypes.ts` | Modify | Register 5th `ExamDefinition` (`id: 'final_exam'`, `code: 'Final'`) and map `final_exam_mcp2` in `getModuleExamId()`. |
| `src/utils/moduleStorage.ts` | Modify | Register `'final_exam_mcp2'` in `ALL_BUILTIN_MODULE_IDS` and `BUILT_IN_MODULES`. |
| `src/utils/cumulativeStructureHarvester.ts` | Modify | Add `exam_4` and `final_exam` fallback branches in `harvestCumulativeFlashcards()`. |
| `src/data/finalExamStructures.ts` | Create | Canonical registry of all PDF slide structures (`FINAL_EXAM_STRUCTURES`) reusing Exam 1–4 records + newly authored PubChem-verified structures (`betamethasone_17_propionate`, `atenolol_acid`, `acebutolol`, `celiprolol`, `eprosartan`, `riociguat`, `dopamine`, `pregnenolone`, `methyl_6alpha_norethindrone`, `flugestone`, `nitro_3p_diiodothyronine`, `methyl_3p_diiodothyronine`, `ethyl_3p_diiodothyronine`, `heparin_pentasaccharide`). |
| `src/data/finalExamReviewModule.ts` | Create | Canonical 39-page `ReviewModule` (`final_exam_mcp2`, `pages` 1–39) matching PDF slides 1–39 verbatim prompts, labels, prototype badges, and structured SAR/PK takeaways. |
| `src/data/cumulativeQuizData.ts` | Modify | Support `'final_exam'` in `getCumulativeQuestionBank()` by aggregating Exam 1–3 cumulative banks plus cross-exam Final synthesis questions. |
| `src/utils/finalExamDrillBuilder.ts` | Create | Pure transform converting `finalExamReviewModule` pages 2–39 into `FinalExamDrillCard` items with both Active Recall and Quick Match/MCQ representations, plus scope filters (`exam_1`..`exam_4`, `prototypes`, `missed`). |
| `src/components/FinalExamBlindDrill.tsx` | Create | Practice Lab Blind Structure & Compare Drill UI (`Active Recall` ↔ `Quick Match / MCQ`, scope pills, shuffle/PDF order, pace timer, missed-card persistence, Cheat-Sheet launcher). |
| `src/components/FinalExamCheatSheetModal.tsx` | Create | Printable/exportable Final Exam Cheat-Sheet modal (slide vs class grouping, `Prototypes`/`Prodrugs` filter, `Hide Drug Names` blind worksheet toggle, `window.print()`, Markdown `.md` download). |
| `src/components/PracticeLabView.tsx` | Modify | Add `'blind-drill'` to `PracticeLabTab`, mount `FinalExamBlindDrill`, and default `activeTab` cleanly for `final_exam` launches. |
| `src/App.tsx` | Modify | Surface `"Cheat-Sheet / Print"` button in Document Review header when `activeModule.id === 'final_exam_mcp2'` and mount `FinalExamCheatSheetModal`. |
| `src/index.css` | Modify | Add `@media print` styles (`.print-hide`, `.print-sheet-root`, `@page`, `break-inside: avoid`) for clean multi-page PDF printing. |
| `src/data/exam1/exam1Structures.ts`, `src/data/exam1/exam1CumulativeQuizData.ts`, `src/data/exam2/exam2Structures.ts`, `src/data/exam2/exam2CumulativeQuizData.ts`, `src/data/exam4/exam4Structures.ts`, `src/data/exam4/exam4MasterModule.ts` | Modify | Backfill verified PDF gap structures & prompts (`betamethasone_17_propionate` in Exam 1; `atenolol_acid`, `acebutolol`, `celiprolol`, `eprosartan`, `riociguat` in Exam 2; `dopamine` + Metoprolol-vs-Dopamine T/F in Exam 3 `heartFailureModuleData.ts`; `pregnenolone`, `methyl_6alpha_norethindrone`, `flugestone`, 3'-substituted thyronines in Exam 4). |
| `tests/multiExamScaffolding.test.ts`, `tests/exam1ReviewRegistration.test.ts` | Modify | Update legacy counts (`5` exams, `16` built-in modules) alongside `final_exam` registration. |
| `tests/finalExamReviewModule.test.ts`, `tests/finalExamBlindDrill.test.ts`, `tests/finalExamCoverageAudit.test.ts` | Create | Automated test coverage for 39-slide integrity, Blind Drill builder/filters, and Exam 1–4 coverage audit. |

---

### Task 0: Workspace Dependency Check (`node_modules` & Baseline Verification)

**Files:**
- Verify: `package.json`

- [ ] **Step 1: Install dependencies if `node_modules` is missing and verify `tsc` and `tsx` run**

Run in PowerShell:
```powershell
if (-not (Test-Path node_modules)) { npm install }
npm run lint
npx tsx tests/PracticeLabView.test.ts
```
Expected: `npm run lint` exits 0 (`tsc --noEmit`), and `PracticeLabView.test.ts` prints `✓ PracticeLabView component contracts verified.`

---

### Task 1: Canonical Final Exam Structure Registry (`src/data/finalExamStructures.ts`)

**Files:**
- Create: `src/data/finalExamStructures.ts`
- Test: `tests/finalExamReviewModule.test.ts` (initial structure-registry test)

**Interfaces:**
- Consumes: `ChemicalStructure` from `../types/reviewModule`, verified exports from `./respiratoryReviewModuleData`, `./exam1/exam1Structures`, `./exam2/exam2Structures`, `./antiplateletQuizData`, `./anticoagulantsQuizData`, `./heartFailureModuleData`, `./antiarrhythmicModuleData`, `./exam4/exam4Structures`.
- Produces:
  - `export function withSlideMeta(base: ChemicalStructure, overrides: Partial<ChemicalStructure>): ChemicalStructure`
  - `export const FINAL_EXAM_STRUCTURES: Record<string, ChemicalStructure>`
  - `export function getFinalExamStructure(id: string, overrides?: Partial<ChemicalStructure>): ChemicalStructure`

- [ ] **Step 1: Write the failing test for `FINAL_EXAM_STRUCTURES` completeness and valid SMILES**

Create `tests/finalExamReviewModule.test.ts` with initial assertions for `FINAL_EXAM_STRUCTURES`:

```ts
import assert from 'node:assert/strict';
import { FINAL_EXAM_STRUCTURES, getFinalExamStructure } from '../src/data/finalExamStructures';

console.log('Testing Final Exam Structures Registry...');

const requiredIds = [
  // Respiratory (Slides 2-4)
  'betamethasone_17_propionate', 'beclomethasone_dipropionate', 'fluticasone_propionate',
  'hydrocortisone_sodium_phosphate', 'ciclesonide', 'clobetasol_propionate',
  'hydrocortisone', 'prednisone', 'theophylline', 'roflumilast',
  'tiotropium', 'pirbuterol', 'hydrocortisone_sodium_succinate',
  // Diuretics (Slides 5-8)
  'chlorothiazide', 'metolazone', 'indapamide', 'triamterene', 'furosemide', 'polythiazide',
  'acetazolamide', 'mannitol', 'aldosterone', 'spironolactone', 'ethacrynic_acid',
  // Sympatholytics (Slides 9-10, 30)
  'ranolazine', 'norepinephrine', 'atenolol_acid', 'acebutolol',
  'propranolol', 'celiprolol', 'esmolol', 'pindolol', 'clonidine', 'methyldopa',
  // Vasodilators (Slides 11-13)
  'minoxidil', 'hydralazine', 'nifedipine', 'isosorbide_dinitrate', 'clevidipine', 'riociguat',
  // RAAS (Slides 14-15, 32-33)
  'benazepril', 'lisinopril', 'captopril', 'fosinopril',
  'losartan', 'candesartan_cilexetil', 'irbesartan', 'eprosartan',
  'valsartan', 'olmesartan_medoxomil',
  // Lipids (Slide 16)
  'atorvastatin', 'colesevelam', 'ezetimibe', 'fenofibrate',
  // Antiplatelets (Slides 17-18, 31)
  'aspirin', 'ticlopidine', 'tirofiban', 'ticagrelor', 'cangrelor', 'clopidogrel',
  // Anticoagulants (Slides 19-22)
  'heparin_pentasaccharide', 'fondaparinux', 'warfarin', 'dabigatran', 'rivaroxaban',
  // Antiarrhythmics (Slides 23-25)
  'quinidine', 'propafenone', 'lidocaine', 'disopyramide', 'amiodarone',
  // Heart Failure (Slides 26-29)
  'digoxin', 'metoprolol', 'dopamine', 'ivabradine', 'milrinone',
  // Endocrine (Slides 34, 36-39)
  'eplerenone', 'fludrocortisone',
  'estradiol_3_sulfate', 'estriol', 'estrone', 'estradiol',
  'dimethisterone', 'testosterone', 'dihydrotestosterone', 'androstenedione',
  'methyl_6alpha_norethindrone', 'pregnenolone', 'drospirenone', 'norgestimate', 'medroxyprogesterone_acetate',
  'ethinyl_estradiol', 'progesterone', 'flugestone',
  'levothyroxine', 'liothyronine', 'nitro_3p_diiodothyronine', 'methyl_3p_diiodothyronine', 'ethyl_3p_diiodothyronine',
];

for (const id of requiredIds) {
  const st = FINAL_EXAM_STRUCTURES[id];
  assert.ok(st, `Missing structure in FINAL_EXAM_STRUCTURES: ${id}`);
  assert.ok(st.name.trim().length > 0, `Empty name for ${id}`);
  assert.ok(st.chemicalClass.trim().length > 0, `Empty chemicalClass for ${id}`);
  assert.ok(st.pharmacologicalClass.trim().length > 0, `Empty pharmacologicalClass for ${id}`);
  if (!st.isBiologic) {
    const sm = st.canonicalSmiles || st.canonical_smiles || st.smiles;
    assert.ok(sm && sm.trim().length > 0, `Missing SMILES for ${id}`);
  }
}

const clone = getFinalExamStructure('captopril', { document_label: 'III (Prototype)' });
assert.equal(clone.document_label, 'III (Prototype)');
assert.notEqual(clone, FINAL_EXAM_STRUCTURES['captopril'], 'withSlideMeta must not mutate source');

console.log(`✓ Verified ${requiredIds.length} Final Exam structures.`);
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx tests/finalExamReviewModule.test.ts`
Expected: FAIL (`Cannot find module '../src/data/finalExamStructures'`).

- [ ] **Step 3: Implement `src/data/finalExamStructures.ts`**

Create `src/data/finalExamStructures.ts`:
- Implement `withSlideMeta(base, overrides)` cloning `base` cleanly (`{ ...base, ...overrides, pkPdHighlights: { ...base.pkPdHighlights, ...(overrides.pkPdHighlights || {}) } }`).
- Import existing structures from:
  - `./respiratoryReviewModuleData` (`BECLOMETHASONE_DIPROPIONATE_STRUCTURE`, `FLUTICASONE_PROPIONATE_STRUCTURE`, `HYDROCORTISONE_SODIUM_PHOSPHATE_STRUCTURE`, `CICLESONIDE_STRUCTURE`, `CLOBETASOL_PROPIONATE_STRUCTURE`, `HYDROCORTISONE_STRUCTURE`, `PREDNISONE_STRUCTURE`, `THEOPHYLLINE_STRUCTURE`, `ROFLUMILAST_STRUCTURE`, `TIOTROPIUM_STRUCTURE` / `EXAM_1_STRUCTURES['tiotropium']`, `PIRBUTEROL_STRUCTURE`, `HYDROCORTISONE_SODIUM_SUCCINATE_STRUCTURE`)
  - `./exam1/exam1Structures` (`EXAM_1_STRUCTURES['triamterene']`, `EXAM_1_STRUCTURES['tiotropium']`, etc.)
  - `./exam2/exam2Structures` (`EXAM_2_STRUCTURES` for Diuretics, Sympatholytics, Vasodilators, RAAS, Lipids — note `clevidipine`, `valsartan`, `olmesartan_medoxomil`, `candesartan_cilexetil`, `irbesartan`, `benazepril`, `lisinopril`, `captopril`, `fosinopril`, `losartan`, `metolazone`, `indapamide`, `polythiazide`, `furosemide`, `chlorothiazide`, `acetazolamide`, `mannitol`, `aldosterone`, `spironolactone`, `ethacrynic_acid`, `ranolazine`, `propranolol`, `esmolol`, `pindolol`, `clonidine`, `methyldopa`, `minoxidil`, `hydralazine`, `nifedipine`, `isosorbide_dinitrate`, `atorvastatin`, `colesevelam`, `ezetimibe`, `fenofibrate`)
  - `./antiplateletQuizData` (`antiplateletStructures`: `aspirin`, `ticlopidine`, `tirofiban`, `ticagrelor`, `cangrelor`, `clopidogrel`)
  - `./anticoagulantsQuizData` (`FONDAPARINUX_STRUCTURE`, `WARFARIN_STRUCTURE`, `DABIGATRAN_STRUCTURE`, `RIVAROXABAN_STRUCTURE`)
  - `./antiarrhythmicModuleData` (`QUINIDINE_STRUCTURE`, `PROPAFENONE_STRUCTURE`, `LIDOCAINE_STRUCTURE`, `DISOPYRAMIDE_STRUCTURE`, `AMIODARONE_STRUCTURE`)
  - `./heartFailureModuleData` (`heartFailureStructures`: `digoxin`, `metoprolol`, `ivabradine`, `milrinone`)
  - `./exam4/exam4Structures` (`getExam4StructureById` for `eplerenone`, `fludrocortisone`, `estradiol_3_sulfate`, `estriol`, `estrone`, `estradiol`, `dimethisterone`, `testosterone`, `dihydrotestosterone`, `androstenedione`, `drospirenone`, `norgestimate`, `medroxyprogesterone_acetate`, `ethinyl_estradiol`, `progesterone`, `levothyroxine`, `liothyronine`, plus `norepinephrine` from `./respiratoryReviewModuleData`)
- Author the verified missing/PDF-specific structures directly in `FINAL_EXAM_STRUCTURES` with full metadata (`chemicalClass`, `pharmacologicalClass`, `target`, `drug_state`, `route`, `keyFunctionalGroups`, `pkPdHighlights`, `sarNotes`, `moa_summary`, `majorToxicityOrLimitation`):
  - `betamethasone_17_propionate` (CID `93007`, SMILES `'CCC(=O)O[C@@]1([C@@H](C)C[C@H]2[C@@H]3CCC4=CC(=O)C=C[C@]4(C)[C@@]3(F)[C@@H](O)C[C@]12C)C(=O)CO'`, mw `448.52`, `"17alpha-Propionate Fluorinated Corticosteroid"`, `"Topical / Inhaled Glucocorticoid (Active 17-Monoester)"`)
  - `atenolol_acid` (CID `62936`, SMILES `'O=C(O)Cc1ccc(OCC(O)CNC(C)C)cc1'`, mw `267.32`, `"Aryloxypropanolamine Phenylacetic Acid"`, `"Inactive Hydrophilic Carboxylic Acid Metabolite / Analog"`)
  - `acebutolol` (CID `1978`, SMILES `'CCCC(=O)Nc1ccc(OCC(O)CNC(C)C)c(C(C)=O)c1'`, mw `336.43`, `"Acyl-substituted Aryloxypropanolamine"`, `"Cardioselective Beta-1 Blocker with ISA"`)
  - `celiprolol` (CID `2663`, SMILES `'CCN(CC)C(=O)Nc1ccc(OCC(O)CNC(C)(C)C)c(C(C)=O)c1'`, mw `379.50`, `"Urea-substituted Aryloxypropanolamine"`, `"Cardioselective Beta-1 Antagonist with Beta-2 Partial Agonism (Vasodilatory ISA)"`)
  - `eprosartan` (CID `60879`, SMILES `'CCCCC1=NC=C(N1CC2=CC=C(C=C2)C(=O)O)/C=C(\\CC3=CC=CS3)/C(=O)O'`, mw `424.51`, `"Non-biphenyl Thienyl-acrylic Imidazole ARB"`, `"Angiotensin II Type 1 (AT1) Receptor Antagonist"`)
  - `riociguat` (CID `11304743`, SMILES `'CN(C1=C(N=C(N=C1N)C2=NN(C3=C2C=CC=N3)CC4=CC=CC=C4F)N)C(=O)OC'`, mw `422.42`, `"Pyrazolopyridine Pyrimidinyl Carbamate"`, `"Direct Soluble Guanylate Cyclase (sGC) Stimulator"`)
  - `heparin_pentasaccharide` (CID `5282448` / DEFGH sequence with `id: 'heparin_pentasaccharide'`, SMILES `FONDAPARINUX_STRUCTURE.smiles`, highlighting UFH's essential DEFGH ATIII-binding sequence & Unit F 3-O-sulfate, `"Heterogeneous Sulfated Glycosaminoglycan (DEFGH Pentasaccharide Core)"`, `"Indirect Anticoagulant (ATIII Activator of Factor Xa & Thrombin)"`)
  - `dopamine` (CID `681`, SMILES `'NCCc1ccc(O)c(O)c1'`, mw `153.18`, `"Catecholethylamine (Phenylethylamine; lacks beta-OH)"`, `"Endogenous Catecholamine Vasopressor / D1-Beta1-Alpha1 Agonist"`)
  - `methyl_6alpha_norethindrone` (SMILES `'C[C@]12CC[C@@H]3[C@H]([C@@H]1CC[C@]2(C#C)O)C[C@@H](C4=CC(=O)CC[C@H]34)C'`, mw `312.45`, `"6alpha-Methyl 19-Norandrostane Progestin"`, `"Synthetic 19-Nor Progestin SAR Analog"`)
  - `pregnenolone` (CID `8955`, SMILES `'CC(=O)[C@H]1CC[C@@H]2[C@@]1(CC[C@H]3[C@H]2CC=C4[C@@]3(CC[C@@H](C4)O)C)C'`, mw `316.48`, `"C21 Delta-5-3beta-Hydroxysteroid"`, `"Endogenous Neurosteroid & Universal Steroidogenesis Precursor"`)
  - `flugestone` (CID `68788`, SMILES `'CC(=O)[C@]1(CC[C@@H]2[C@@]1(C[C@@H]([C@]3([C@H]2CCC4=CC(=O)CC[C@@]43C)F)O)C)O'`, mw `364.45`, `"9alpha-Fluoro-11beta,17alpha-dihydroxypregn-4-ene-3,20-dione"`, `"Halogenated Synthetic Progestin"`)
  - `nitro_3p_diiodothyronine` (SMILES `'N[C@@H](Cc1cc(I)c(Oc2cc([N+](=O)[O-])c(O)cc2)c(I)c1)C(O)=O'`, mw `570.07`, `"3'-Nitro-3,5-diiodo-L-thyronine SAR Analog"`, `"Thyroid Hormone Receptor (TR) SAR Probe"`)
  - `methyl_3p_diiodothyronine` (SMILES `'N[C@@H](Cc1cc(I)c(Oc2cc(C)c(O)cc2)c(I)c1)C(O)=O'`, mw `539.11`, `"3'-Methyl-3,5-diiodo-L-thyronine SAR Analog"`, `"Lipophilic Alkyl Thyromimetic SAR Probe"`)
  - `ethyl_3p_diiodothyronine` (SMILES `'N[C@@H](Cc1cc(I)c(Oc2cc(CC)c(O)cc2)c(I)c1)C(O)=O'`, mw `553.13`, `"3'-Ethyl-3,5-diiodo-L-thyronine SAR Analog"`, `"Potent Lipophilic 3'-Alkyl Thyromimetic SAR Probe"`)

- [ ] **Step 4: Run test to verify it passes**

Run: `npx tsx tests/finalExamReviewModule.test.ts`
Expected: PASS (`✓ Verified ... Final Exam structures.`).

- [ ] **Step 5: Commit**

```powershell
$git = "C:\Users\Ironi\AppData\Local\GitHubDesktop\app-3.7.0\resources\app\git\cmd\git.exe"
& $git add src/data/finalExamStructures.ts tests/finalExamReviewModule.test.ts
& $git commit -m "feat: add canonical Final Exam structures registry"
```

---

### Task 2: Canonical 39-Slide Final Exam Module (`src/data/finalExamReviewModule.ts`) & Exam Registration

**Files:**
- Create: `src/data/finalExamReviewModule.ts`
- Modify: `src/types/examTypes.ts:15-79,115-185`
- Modify: `src/utils/moduleStorage.ts:22-75`
- Modify: `src/utils/cumulativeStructureHarvester.ts:1-8,325-343`
- Modify: `tests/multiExamScaffolding.test.ts:15-45`
- Modify: `tests/exam1ReviewRegistration.test.ts:72-79`
- Test: `tests/finalExamReviewModule.test.ts`

**Interfaces:**
- Consumes: `FINAL_EXAM_STRUCTURES`, `getFinalExamStructure` from `./finalExamStructures`, `ReviewModule`, `ReviewPage`, `AntiplateletQuestion` from `../types/reviewModule`.
- Produces:
  - `export const FINAL_EXAM_SLIDE_METADATA: FinalExamSlideMeta[]` (slide 1–39 exam scope, topic label, prototype flags, PDF prompts)
  - `export function getDefaultFinalExamModule(): ReviewModule` (39 pages, `id: 'final_exam_mcp2'`, `examId: 'final_exam'`, `code: 'Final'`)

- [ ] **Step 1: Extend `tests/finalExamReviewModule.test.ts` to assert all 39 slides and `final_exam` registration**

Append assertions to `tests/finalExamReviewModule.test.ts`:
```ts
import { EXAM_DEFINITIONS, getModuleExamId, getExamDefinition } from '../src/types/examTypes';
import { ALL_BUILTIN_MODULE_IDS, getBuiltInModule, loadAllReviewModules, getModulesForExam } from '../src/utils/moduleStorage';
import { harvestCumulativeFlashcards } from '../src/utils/cumulativeStructureHarvester';
import { getDefaultFinalExamModule, FINAL_EXAM_SLIDE_METADATA } from '../src/data/finalExamReviewModule';

const finalExamDef = EXAM_DEFINITIONS.find((e) => e.id === 'final_exam');
assert.ok(finalExamDef, 'EXAM_DEFINITIONS must include final_exam');
assert.equal(finalExamDef.code, 'Final');
assert.equal(getExamDefinition('final_exam').id, 'final_exam');
assert.ok((ALL_BUILTIN_MODULE_IDS as readonly string[]).includes('final_exam_mcp2'));

const mod = getDefaultFinalExamModule();
assert.equal(mod.id, 'final_exam_mcp2');
assert.equal(getModuleExamId(mod), 'final_exam');
assert.equal(mod.pages.length, 39, 'Final exam module must contain exactly 39 pages matching PDF slides 1-39');

for (let i = 0; i < 39; i++) {
  const page = mod.pages[i];
  assert.equal(page.pageNumber, i + 1, `Page index ${i} must have pageNumber ${i + 1}`);
  assert.ok(page.sections.length >= 1, `Slide ${i + 1} must have at least one section`);
  const qs = page.sections.flatMap((s) => s.questions);
  assert.ok(qs.length >= 1, `Slide ${i + 1} must have at least one question`);
}

assert.equal(FINAL_EXAM_SLIDE_METADATA.length, 39);
const builtIn = getBuiltInModule('final_exam_mcp2');
assert.ok(builtIn && builtIn.pages.length === 39);

const finalCards = harvestCumulativeFlashcards('final_exam');
assert.ok(finalCards.length >= 75, `Expected 75+ unique Final Exam flashcards, got ${finalCards.length}`);

const exam4Cards = harvestCumulativeFlashcards('exam_4');
assert.ok(exam4Cards.length >= 25, `Expected 25+ Exam 4 flashcards, got ${exam4Cards.length}`);

const finalMods = getModulesForExam('final_exam', loadAllReviewModules());
assert.equal(finalMods.length, 1);
assert.equal(finalMods[0].id, 'final_exam_mcp2');
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx tests/finalExamReviewModule.test.ts`
Expected: FAIL (`Cannot find module '../src/data/finalExamReviewModule'`).

- [ ] **Step 3: Implement `src/data/finalExamReviewModule.ts` and register `final_exam`**

1. Create `src/data/finalExamReviewModule.ts` containing all **39 slides** (`pageNumber: 1..39`), faithfully mapping every PDF slide's exact structures (`document_label` set to PDF label `I`–`VI`, `A`–`F`, `Drug A`/`Drug B`, or `"Prototype"`), `FINAL_EXAM_SLIDE_METADATA` (`slideNumber`, `sourceExamId: 'exam_1' | 'exam_2' | 'exam_3' | 'exam_4' | 'all'`, `category`, `hasPrototype`, `prototypeNames`, `pdfPrompts`), and interactive questions:
   - **Slide 1:** Course Blueprint & Prototype Index (10 high-yield prototype recognition MCQs across Exams 1–4).
   - **Slides 2–4 (Exam 1 — Respiratory):** Slide 2 (`I` Betamethasone 17-propionate, `II` Beclomethasone dipropionate, `III` Fluticasone propionate, `IV` Hydrocortisone sodium phosphate, `V` Ciclesonide, `VI` Clobetasol propionate — identification + formulation/prodrug matching); Slide 3 (Hydrocortisone prototype + Beclomethasone dipropionate lung activation / Prednisone liver 11β-HSD1 activation / Fluticasone propionate blood inactivation); Slide 4 (3 paired Drug A vs Drug B: Theophylline/Roflumilast, Tiotropium/Pirbuterol, Beclomethasone dipropionate/Hydrocortisone sodium succinate).
   - **Slides 5–8 (Exam 2 — Diuretics):** Slide 5 (`I` Chlorothiazide *Prototype*, `II` Metolazone, `III` Indapamide); Slide 6 (`I` Triamterene, `II` Furosemide *Prototype*, `III` Polythiazide); Slide 7 (Acetazolamide *Prototype* vs Mannitol *Prototype* 5-bullet Compare & Contrast); Slide 8 (`I` Aldosterone, `II` Spironolactone, `III` Triamterene, `IV` Ethacrynic acid).
   - **Slides 9–10, 30 (Exam 2 — Sympatholytics):** Slide 9 (`I` Ranolazine lookalike trap, `II` Norepinephrine, `III` Atenolol acid metabolite, `IV` Acebutolol); Slide 10 (`I` Propranolol *Prototype*, `II` Celiprolol, `III` Esmolol, `IV` Pindolol); Slide 30 (Clonidine *Prototype* & Methyldopa).
   - **Slides 11–13 (Exam 2 — Vasodilators):** Slide 11 (`I` Minoxidil, `II` Hydralazine); Slide 12 (Nifedipine *Prototype* SAR); Slide 13 (Isosorbide dinitrate, Hydralazine, Clevidipine, Riociguat).
   - **Slides 14–15, 32–33 (Exam 2 — RAAS):** Slide 14 (`I` Benazepril, `II` Lisinopril, `III` Captopril *Prototype*, `IV` Fosinopril); Slide 15 (`I` Losartan *Prototype*, `II` Candesartan cilexetil, `III` Irbesartan, `IV` Eprosartan); Slides 32–33 (`I` Valsartan, `II` Losartan, `III` Lisinopril, `IV` Captopril, `V` Fosinopril, `VI` Olmesartan medoxomil + 8-item *"Identify each of the following..."* matching & checklist questions).
   - **Slide 16 (Exam 2 — Antihyperlipidemics):** `I` Atorvastatin sodium, `II` Colesevelam, `III` Ezetimibe, `IV` Fenofibrate.
   - **Slides 17–18, 31 (Exam 3 — Antiplatelets):** Slide 17 (`I` Aspirin, `II` Ticlopidine, `III` Tirofiban + 5-bullet *Consider...*); Slide 18 (`I` Ticagrelor, `II` Cangrelor + 3-bullet *Compare and contrast...*); Slide 31 (Clopidogrel + 5-bullet *Consider...*).
   - **Slides 19–22 (Exam 3 — Anticoagulants):** Slide 19 (Heparin DEFGH pentasaccharide + 4 UFH questions, noting 3-O-sulfate on Unit F); Slide 20 (LMWH fractionation 5 questions + Fondaparinux 3 questions); Slide 21 (R/S-Warfarin metabolism pathways); Slide 22 (`I` Dabigatran active form vs `II` Rivaroxaban + 3-bullet *Compare and contrast...*).
   - **Slides 23–25 (Exam 3 — Antiarrhythmics):** Slide 23 (Quinidine *Prototype* 6 questions); Slide 24 (`I` Propafenone, `II` Lidocaine, `III` Disopyramide Na+ channel affinity ranking `I > III > II`); Slide 25 (Amiodarone 4-bullet *Consider...*).
   - **Slides 26–29 (Exam 3 — Heart Failure):** Slide 26 (Digoxin *Prototype* 4 questions); Slides 27–28 (`I` Metoprolol vs `II` Dopamine + verbatim 8-statement True/False battery); Slide 29 (`I` Ivabradine vs `II` Milrinone + 4-bullet *Compare and contrast...*).
   - **Slides 34–39 (Exam 4 — Endocrine):** Slide 34 (`A` Hydrocortisone, `B` Spironolactone, `C` Eplerenone, `D` Aldosterone, `E` Fludrocortisone); Slide 35 (Thyroid biosynthesis pathway diagram `/diagrams/exam4/q21_thyroid_biosynthesis.svg` matching `"a"`–`"g"`); Slide 36 (Estrogens `A` Estradiol-3-sulfate, `B` Estriol, `C` Estrone, `D` 17β-Estradiol; Androgens/Progestins `A` Dimethisterone, `B` Testosterone, `C` DHT, `D` Androstenedione); Slide 37 (`A` 6α-Methylnorethindrone, `B` Dimethisterone, `C` Pregnenolone, `D` Drospirenone, `E` Norgestimate, `F` Medroxyprogesterone acetate); Slide 38 (Ethinyl estradiol, 6α-Methylnorethindrone, Progesterone, Flugestone); Slide 39 (`A` Levothyroxine T4, `B` Liothyronine T3, `C` 3'-Nitro-3,5-diiodothyronine, `D` 3'-Methyl-3,5-diiodothyronine, `E` 3'-Ethyl-3,5-diiodothyronine).

2. Update `src/types/examTypes.ts`: append `final_exam` to `EXAM_DEFINITIONS` and update `getModuleExamId()` for `'final_exam_mcp2'` / `'final_exam'` / `'Final'`.
3. Update `src/utils/moduleStorage.ts`: register `'final_exam_mcp2'` in `ALL_BUILTIN_MODULE_IDS` and `BUILT_IN_MODULES`.
4. Update `src/utils/cumulativeStructureHarvester.ts`: import `EXAM4_ALL_MODULES` and `getDefaultFinalExamModule`, and handle `targetExamId === 'exam_4'` and `targetExamId === 'final_exam'` in the empty-filter fallback block.
5. Update outdated legacy counts in `tests/multiExamScaffolding.test.ts` (`EXAM_DEFINITIONS.length === 5`, `builtIns.length === 16`) and `tests/exam1ReviewRegistration.test.ts` (`allBuiltIns.length === 16`).

- [ ] **Step 4: Run tests to verify they pass**

Run:
```powershell
npx tsx tests/finalExamReviewModule.test.ts
npx tsx tests/multiExamScaffolding.test.ts
npx tsx tests/exam1ReviewRegistration.test.ts
```
Expected: All 3 pass cleanly.

- [ ] **Step 5: Commit**

```powershell
$git = "C:\Users\Ironi\AppData\Local\GitHubDesktop\app-3.7.0\resources\app\git\cmd\git.exe"
& $git add src/data/finalExamReviewModule.ts src/types/examTypes.ts src/utils/moduleStorage.ts src/utils/cumulativeStructureHarvester.ts tests/finalExamReviewModule.test.ts tests/multiExamScaffolding.test.ts tests/exam1ReviewRegistration.test.ts
& $git commit -m "feat: add 39-slide Final Exam review module and exam registration"
```

---

### Task 3: Final Exam Cumulative Question Bank & Blind Drill Builder (`src/utils/finalExamDrillBuilder.ts`)

**Files:**
- Modify: `src/data/cumulativeQuizData.ts:511-538`
- Create: `src/utils/finalExamDrillBuilder.ts`
- Test: `tests/finalExamBlindDrill.test.ts`

**Interfaces:**
- Consumes: `getDefaultFinalExamModule`, `FINAL_EXAM_SLIDE_METADATA` from `../data/finalExamReviewModule`, `ReviewPage`, `ChemicalStructure`, `AntiplateletQuestion` from `../types/reviewModule`.
- Produces:
  - `export type DrillExamScope = 'all' | 'exam_1' | 'exam_2' | 'exam_3' | 'exam_4';`
  - `export type DrillInteractionMode = 'recall' | 'quick-check';`
  - `export interface FinalExamDrillQuickCheck { kind: 'matching' | 'sub-statements' | 'ranking' | 'mcq'; prompt: string; question: AntiplateletQuestion; }`
  - `export interface FinalExamDrillCard { id: string; slideNumber: number; title: string; subtitle: string; category: string; examScope: Exclude<DrillExamScope, 'all'>; hasPrototype: boolean; prototypeNames: string[]; structures: ChemicalStructure[]; diagramUrl?: string; promptHighlights: string[]; recallSummary: string[]; quickCheck: FinalExamDrillQuickCheck; }`
  - `export function buildFinalExamDrillCards(mod?: ReviewModule): FinalExamDrillCard[]`
  - `export function filterFinalExamDrillCards(cards: FinalExamDrillCard[], opts: { scope: DrillExamScope; prototypesOnly: boolean; missedOnly: boolean; missedIds: Set<string> }): FinalExamDrillCard[]`

- [ ] **Step 1: Write the failing test `tests/finalExamBlindDrill.test.ts`**

```ts
import assert from 'node:assert/strict';
import {
  buildFinalExamDrillCards,
  filterFinalExamDrillCards,
} from '../src/utils/finalExamDrillBuilder';
import { getCumulativeQuestionBank } from '../src/data/cumulativeQuizData';

console.log('Testing Final Exam Blind Drill Builder & Cumulative Bank...');

const cards = buildFinalExamDrillCards();
assert.equal(cards.length, 38, 'Must generate 38 drill cards covering PDF slides 2 through 39');
assert.equal(cards[0].slideNumber, 2);
assert.equal(cards[cards.length - 1].slideNumber, 39);

for (const card of cards) {
  assert.ok(card.id.length > 0);
  assert.ok(card.structures.length > 0 || Boolean(card.diagramUrl), `Slide ${card.slideNumber} must display structure(s) or diagram`);
  assert.ok(card.recallSummary.length > 0, `Slide ${card.slideNumber} must have recallSummary`);
  assert.ok(card.quickCheck && card.quickCheck.prompt.length > 0, `Slide ${card.slideNumber} must have quickCheck`);
}

// Scope filters
const exam1 = filterFinalExamDrillCards(cards, { scope: 'exam_1', prototypesOnly: false, missedOnly: false, missedIds: new Set() });
const exam2 = filterFinalExamDrillCards(cards, { scope: 'exam_2', prototypesOnly: false, missedOnly: false, missedIds: new Set() });
const exam3 = filterFinalExamDrillCards(cards, { scope: 'exam_3', prototypesOnly: false, missedOnly: false, missedIds: new Set() });
const exam4 = filterFinalExamDrillCards(cards, { scope: 'exam_4', prototypesOnly: false, missedOnly: false, missedIds: new Set() });
assert.equal(exam1.length + exam2.length + exam3.length + exam4.length, 38);

// Prototypes filter
const proto = filterFinalExamDrillCards(cards, { scope: 'all', prototypesOnly: true, missedOnly: false, missedIds: new Set() });
assert.ok(proto.length >= 10, 'Must identify at least 10 prototype-bearing slides');
assert.ok(proto.every((c) => c.hasPrototype));

// Missed filter
const missed = filterFinalExamDrillCards(cards, {
  scope: 'all',
  prototypesOnly: false,
  missedOnly: true,
  missedIds: new Set([cards[0].id, cards[5].id]),
});
assert.equal(missed.length, 2);

// Cumulative bank aggregation for final_exam
const finalBank = getCumulativeQuestionBank('final_exam');
assert.ok(finalBank.length >= 20, `Final exam cumulative bank must aggregate Exam 1-3 + synthesis questions, found ${finalBank.length}`);

console.log('✓ Final Exam Blind Drill Builder & Cumulative Bank passed.');
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx tests/finalExamBlindDrill.test.ts`
Expected: FAIL (`Cannot find module '../src/utils/finalExamDrillBuilder'`).

- [ ] **Step 3: Implement `src/utils/finalExamDrillBuilder.ts` and update `src/data/cumulativeQuizData.ts`**

1. In `src/utils/finalExamDrillBuilder.ts`:
   - Iterate `pages.filter((p) => p.pageNumber >= 2)` (slides 2–39 -> **38 cards**).
   - Pull `FINAL_EXAM_SLIDE_METADATA` by `pageNumber`, collect `local_structures` (deduplicated per slide by `id`), extract `recallSummary` bullets from each structure (`[label] Name (Brand) — Chemical Class · drug_state · sarNotes`), and build `quickCheck` choosing the slide's primary interactive question (`matching`, `sub-statements`, `ranking`, or `multiple-choice`) — falling back cleanly to a generated 4-option or label-matching question if a section's primary question is omitted.
   - Export `filterFinalExamDrillCards()`.
2. In `src/data/cumulativeQuizData.ts`:
   - Add `FINAL_EXAM_SYNTHESIS_QUESTIONS: CumulativeQuestion[]` (at least 4 cross-exam questions: sulfa hypersensitivity across acetazolamide/thiazides/furosemide vs ethacrynic acid; prodrugs vs active drugs across enalapril/fosinopril/candesartan cilexetil/clopidogrel/beclomethasone; dual-mechanism/soft drugs across fluticasone/esmolol/clevidipine; renal contraindications across fondaparinux/dabigatran/sotalol/lisinopril).
   - Update `getCumulativeQuestionBank(examId)` to return `[...EXAM_1_QUESTIONS, ...EXAM_2_QUESTIONS, ...CUMULATIVE_QUESTIONS_EXAM_3, ...FINAL_EXAM_SYNTHESIS_QUESTIONS]` deduplicated by `id` when `examId === 'final_exam'`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx tsx tests/finalExamBlindDrill.test.ts`
Expected: PASS (`✓ Final Exam Blind Drill Builder & Cumulative Bank passed.`).

- [ ] **Step 5: Commit**

```powershell
$git = "C:\Users\Ironi\AppData\Local\GitHubDesktop\app-3.7.0\resources\app\git\cmd\git.exe"
& $git add src/utils/finalExamDrillBuilder.ts src/data/cumulativeQuizData.ts tests/finalExamBlindDrill.test.ts
& $git commit -m "feat: add Final Exam blind drill builder and cumulative bank aggregation"
```

---

### Task 4: Printable Cheat-Sheet Modal (`src/components/FinalExamCheatSheetModal.tsx`) & Print CSS

**Files:**
- Create: `src/components/FinalExamCheatSheetModal.tsx`
- Modify: `src/index.css:121-163`
- Test: `tests/finalExamBlindDrill.test.ts` (append pure Markdown export helper assertions)

**Interfaces:**
- Consumes: `getDefaultFinalExamModule`, `FINAL_EXAM_SLIDE_METADATA` from `../data/finalExamReviewModule`, `SmilesCanvas` from `./SmilesCanvas`.
- Produces:
  - `export type CheatSheetGrouping = 'slide' | 'class';`
  - `export type CheatSheetFilter = 'all' | 'prototypes' | 'prodrugs';`
  - `export function buildCheatSheetMarkdown(opts: { grouping: CheatSheetGrouping; filter: CheatSheetFilter; hideDrugNames: boolean }): string`
  - `export const FinalExamCheatSheetModal: React.FC<{ isOpen: boolean; onClose: () => void }>`

- [ ] **Step 1: Add failing test assertions for `buildCheatSheetMarkdown` in `tests/finalExamBlindDrill.test.ts`**

Append to `tests/finalExamBlindDrill.test.ts`:
```ts
import { buildCheatSheetMarkdown } from '../src/components/FinalExamCheatSheetModal';

const mdAll = buildCheatSheetMarkdown({ grouping: 'slide', filter: 'all', hideDrugNames: false });
assert.ok(mdAll.includes('Prototypes & Chemical Structures'), 'Markdown must include header');
assert.ok(mdAll.includes('Chlorothiazide'), 'Markdown must include Chlorothiazide');
assert.ok(mdAll.includes('Levothyroxine'), 'Markdown must include Levothyroxine');

const mdPrototypes = buildCheatSheetMarkdown({ grouping: 'class', filter: 'prototypes', hideDrugNames: false });
assert.ok(mdPrototypes.includes('Captopril'), 'Prototypes filter must include Captopril');

const mdBlind = buildCheatSheetMarkdown({ grouping: 'slide', filter: 'all', hideDrugNames: true });
assert.ok(mdBlind.includes('________________'), 'Blind worksheet mode must mask drug names with blanks');
assert.ok(!mdBlind.includes('Chlorothiazide'), 'Blind worksheet must not reveal masked drug name');
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx tests/finalExamBlindDrill.test.ts`
Expected: FAIL (`Cannot find module '../src/components/FinalExamCheatSheetModal'`).

- [ ] **Step 3: Implement `src/components/FinalExamCheatSheetModal.tsx` and print CSS in `src/index.css`**

1. In `src/index.css`, append clean `@media print` rules:
   - `@page { margin: 0.45in; }`
   - Hide `.print-hide` and `#root > header, #root > nav` when `body.printing-final-cheatsheet` is set on body during print, while showing `.print-sheet-root` full-width in crisp black-on-white with `break-inside: avoid` on `.print-card`.
2. Create `src/components/FinalExamCheatSheetModal.tsx`:
   - Export pure `buildCheatSheetMarkdown()` generating clean Markdown grouped by either PDF Slide (`Slide 2..39`) or Drug Class (`Respiratory`, `Diuretics`, `Sympatholytics`, `Vasodilators`, `RAAS Modifiers`, `Antihyperlipidemics`, `Antiplatelets`, `Anticoagulants`, `Antiarrhythmics`, `Heart Failure`, `Endocrine`), obeying `filter` (`all`, `prototypes`, `prodrugs`) and `hideDrugNames`.
   - Render interactive modal with controls (`print-hide`) for grouping, filter, `Hide Drug Names (Printable Blind Worksheet)` toggle, `Download .md`, and `Print / Save PDF` (toggles `body.printing-final-cheatsheet`, calls `window.print()`, cleans up on `afterprint`).
   - Render `.print-sheet-root` grid of compact `SmilesCanvas` cards (140×100px) + Prototype/Prodrug pill + Chemical Class + MOA + 1–2 line SAR/PK pearl + condensed Compare & Contrast / Checklist key appendix (hidden/blanked when `hideDrugNames` is active).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx tsx tests/finalExamBlindDrill.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
$git = "C:\Users\Ironi\AppData\Local\GitHubDesktop\app-3.7.0\resources\app\git\cmd\git.exe"
& $git add src/components/FinalExamCheatSheetModal.tsx src/index.css tests/finalExamBlindDrill.test.ts
& $git commit -m "feat: add printable Final Exam Cheat-Sheet modal and Markdown export"
```

---

### Task 5: Blind Structure & Compare Drill UI (`src/components/FinalExamBlindDrill.tsx`) + Practice Lab & App Wiring

**Files:**
- Create: `src/components/FinalExamBlindDrill.tsx`
- Modify: `src/components/PracticeLabView.tsx:45-85,355-485,720-773`
- Modify: `src/App.tsx:1605-1665` (Document Review header button + Cheat-Sheet modal mount)
- Test: `tests/PracticeLabView.test.ts`

**Interfaces:**
- Consumes: `buildFinalExamDrillCards`, `filterFinalExamDrillCards`, `DrillExamScope`, `DrillInteractionMode` from `../utils/finalExamDrillBuilder`, `FinalExamCheatSheetModal` from `./FinalExamCheatSheetModal`, `SmilesCanvas` from `./SmilesCanvas`, `DocumentQuestionItem` from `./DocumentQuestionItem` (or inline clean Quick Match/MCQ renderer).
- Produces:
  - `export const FinalExamBlindDrill: React.FC<{ onOpenCheatSheet?: () => void }>`
  - Extended `PracticeLabTab = 'practice-test' | 'flashcards' | 'diagnostics' | 'blind-drill'`

- [ ] **Step 1: Add failing contract check to `tests/PracticeLabView.test.ts`**

Append to `tests/PracticeLabView.test.ts`:
```ts
assert.ok(content.includes('blind-drill'), 'Must support blind-drill sub-tab');
assert.ok(content.includes('FinalExamBlindDrill'), 'Must integrate FinalExamBlindDrill');
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx tests/PracticeLabView.test.ts`
Expected: FAIL (`Must support blind-drill sub-tab`).

- [ ] **Step 3: Implement `FinalExamBlindDrill.tsx`, update `PracticeLabView.tsx` and `App.tsx`**

1. Create `src/components/FinalExamBlindDrill.tsx`:
   - Top control bar:
     - Mode toggle (`Active Recall` ↔ `Quick Match / MCQ`), persisted in `localStorage` (`mcp_final_drill_mode`) inside `try/catch`.
     - Scope pills: `All Slides (2–39)`, `Exam 1`, `Exam 2`, `Exam 3`, `Exam 4`, `Prototypes Only`, `Missed Only (N)`.
     - Action controls: `PDF Order` ↔ `Shuffled`, optional `Timer` toggle (`mm:ss` counter), `Cheat-Sheet / Print` button (opens embedded `FinalExamCheatSheetModal` or delegates to `onOpenCheatSheet`).
   - Card stage:
     - Header displays `Slide {card.slideNumber} of 39`, source exam badge, category, and prototype indicator (without leaking masked drug names when unflipped!).
     - Renders all structures on the slide side-by-side via `SmilesCanvas` (`width={240} height={175}`), showing ONLY `st.document_label` (or Roman numeral / letter) before reveal/check, plus `card.diagramUrl` (`<img src={card.diagramUrl} ... />`) on Slide 35.
     - **Active Recall mode:** Shows slide prompt (`card.promptHighlights`), `Reveal Answer` button; upon reveal shows full drug names, brand names, Chemical & Pharmacological Class, `drug_state` badge, MOA/Target, and `recallSummary` SAR/PK bullets, plus `Got It` (removes from missed set) and `Needs Review` (adds to `mcp_final_drill_missed_v1` in `localStorage` inside `try/catch`) buttons and Previous/Next navigation.
     - **Quick Match / MCQ mode:** Renders interactive question (`multiple-choice`, `sub-statements`, `matching`, `ranking`) directly via `DocumentQuestionItem` (with `hideDrugNames={true}` before check/answer, or controlled checked state) and automatically flags missed slides into `mcp_final_drill_missed_v1`.
2. Update `src/components/PracticeLabView.tsx`:
   - Update `PracticeLabTab = 'practice-test' | 'flashcards' | 'diagnostics' | 'blind-drill'`.
   - When `activeExamId === 'final_exam'` and no `targetCardId` or explicit `initialTab` override was passed, default `activeTab` to `'blind-drill'` (and place `Blind Structure Drill` tab cleanly in `tabs` with `badge: '38 Slides'`).
   - Render `<FinalExamBlindDrill onOpenCheatSheet={() => setIsCheatSheetOpen(true)} />` when `activeTab === 'blind-drill'` along with `<FinalExamCheatSheetModal isOpen={isCheatSheetOpen} onClose={() => setIsCheatSheetOpen(false)} />`.
3. Update `src/App.tsx`:
   - Lazy-import `FinalExamCheatSheetModal`, manage `isCheatSheetOpen` state, and display a **"Cheat-Sheet / Print"** button in the Document Review header bar when `activeModule.id === 'final_exam_mcp2'`.

- [ ] **Step 4: Run `tests/PracticeLabView.test.ts`, `tests/NavbarNavigation.test.ts`, and `npm run lint`**

Run:
```powershell
npx tsx tests/PracticeLabView.test.ts
npx tsx tests/NavbarNavigation.test.ts
npm run lint
```
Expected: All pass cleanly (`tsc --noEmit` exits 0).

- [ ] **Step 5: Commit**

```powershell
$git = "C:\Users\Ironi\AppData\Local\GitHubDesktop\app-3.7.0\resources\app\git\cmd\git.exe"
& $git add src/components/FinalExamBlindDrill.tsx src/components/PracticeLabView.tsx src/App.tsx tests/PracticeLabView.test.ts
& $git commit -m "feat: integrate Final Exam Blind Drill into Practice Lab and wire Cheat-Sheet modal"
```

---

### Task 6: Side Focus — Exam 1–4 Coverage Audit & Backfills

**Files:**
- Modify: `src/data/exam1/exam1Structures.ts`, `src/data/exam1/exam1CumulativeQuizData.ts`
- Modify: `src/data/exam2/exam2Structures.ts`, `src/data/exam2/exam2CumulativeQuizData.ts`
- Modify: `src/data/heartFailureModuleData.ts`
- Modify: `src/data/exam4/exam4Structures.ts`, `src/data/exam4/exam4MasterModule.ts`
- Create: `tests/finalExamCoverageAudit.test.ts`

**Interfaces:**
- Consumes: `FINAL_EXAM_STRUCTURES`, `FINAL_EXAM_SLIDE_METADATA`, `getDefaultFinalExamModule` from `../src/data/finalExamReviewModule`, plus Exam 1–4 structure catalogs and modules.
- Produces: Zero-gap parity between all 39 PDF slides and Exam 1–4 catalogs, verified by `tests/finalExamCoverageAudit.test.ts`.

- [ ] **Step 1: Write the failing coverage audit test `tests/finalExamCoverageAudit.test.ts`**

```ts
import assert from 'node:assert/strict';
import { getDefaultFinalExamModule, FINAL_EXAM_SLIDE_METADATA } from '../src/data/finalExamReviewModule';
import { EXAM_1_STRUCTURES } from '../src/data/exam1/exam1Structures';
import { EXAM_2_STRUCTURES } from '../src/data/exam2/exam2Structures';
import { getDefaultRespiratoryReviewModule } from '../src/data/respiratoryReviewModuleData';
import { getDefaultRenalReviewModule } from '../src/data/renalReviewModuleData';
import { getDefaultAntiplateletModule } from '../src/utils/moduleStorage';
import { getDefaultAnticoagulantsModule } from '../src/data/anticoagulantsQuizData';
import { getDefaultHeartFailureModule, heartFailureStructures } from '../src/data/heartFailureModuleData';
import { getDefaultAntiarrhythmicModule } from '../src/data/antiarrhythmicModuleData';
import { EXAM4_STRUCTURES } from '../src/data/exam4/exam4Structures';

console.log('Running Final Exam <-> Exams 1-4 Coverage Audit...');

function collectNames(mods: Array<{ pages: any[]; chemicalStructures?: any[] }>): Set<string> {
  const names = new Set<string>();
  const add = (st: any) => {
    if (!st) return;
    if (st.id) names.add(String(st.id).toLowerCase());
    if (st.name) names.add(String(st.name).toLowerCase());
    if (st.genericName) names.add(String(st.genericName).toLowerCase());
  };
  for (const m of mods) {
    m.chemicalStructures?.forEach(add);
    for (const p of m.pages || []) {
      for (const sec of p.sections || []) {
        sec.structures?.forEach(add);
        sec.local_structures?.forEach(add);
        for (const q of sec.questions || []) {
          q.structuresDisplayed?.forEach(add);
        }
      }
    }
  }
  return names;
}

const exam1Set = collectNames([getDefaultRespiratoryReviewModule(), getDefaultRenalReviewModule()]);
Object.values(EXAM_1_STRUCTURES).forEach((s) => {
  exam1Set.add(s.id.toLowerCase());
  exam1Set.add(s.name.toLowerCase());
});

const exam2Set = new Set<string>();
Object.values(EXAM_2_STRUCTURES).forEach((s) => {
  exam2Set.add(s.id.toLowerCase());
  exam2Set.add(s.name.toLowerCase());
});

const exam3Set = collectNames([
  getDefaultAntiplateletModule(),
  getDefaultAnticoagulantsModule(),
  getDefaultHeartFailureModule(),
  getDefaultAntiarrhythmicModule(),
]);
Object.values(heartFailureStructures).forEach((s) => {
  exam3Set.add(s.id.toLowerCase());
  exam3Set.add(s.name.toLowerCase());
});

const exam4Set = new Set<string>();
EXAM4_STRUCTURES.forEach((s) => {
  exam4Set.add(s.id.toLowerCase());
  exam4Set.add(s.name.toLowerCase());
});

const scopeMap: Record<string, Set<string>> = {
  exam_1: exam1Set,
  exam_2: exam2Set,
  exam_3: exam3Set,
  exam_4: exam4Set,
};

const finalMod = getDefaultFinalExamModule();
const gaps: string[] = [];

for (const meta of FINAL_EXAM_SLIDE_METADATA) {
  if (meta.slideNumber === 1 || meta.sourceExamId === 'all') continue;
  const targetSet = scopeMap[meta.sourceExamId];
  const page = finalMod.pages.find((p) => p.pageNumber === meta.slideNumber)!;
  const pageStructs = page.sections.flatMap((s) => [...(s.local_structures || []), ...(s.structures || [])]);
  for (const st of pageStructs) {
    const idKey = st.id.toLowerCase();
    const nameKey = st.name.toLowerCase();
    if (!targetSet.has(idKey) && !targetSet.has(nameKey)) {
      gaps.push(`Slide ${meta.slideNumber} (${meta.sourceExamId}): ${st.name} [${st.id}]`);
    }
  }
}

assert.deepEqual(gaps, [], `Found uncovered PDF structures in Exams 1-4:\n${gaps.join('\n')}`);
console.log('✓ 100% of PDF structures (Slides 2-39) verified in Exams 1-4 catalogs.');
```

- [ ] **Step 2: Run audit test to surface current gaps**

Run: `npx tsx tests/finalExamCoverageAudit.test.ts`
Expected: FAIL listing exact uncovered PDF structures in Exams 1–4 (`betamethasone_17_propionate` in Exam 1; `atenolol_acid`, `acebutolol`, `celiprolol`, `eprosartan`, `riociguat` in Exam 2; `dopamine`, `heparin_pentasaccharide` in Exam 3; `pregnenolone`, `methyl_6alpha_norethindrone`, `flugestone`, 3'-substituted thyronines in Exam 4).

- [ ] **Step 3: Backfill missing PDF structures & prompts cleanly into Exam 1–4**

Add only additive structure entries (preserving existing module counts where asserted by legacy tests) and high-yield practice items:
1. **Exam 1 (`src/data/exam1/exam1Structures.ts`, `src/data/exam1/exam1CumulativeQuizData.ts`):**
   - Add `betamethasone_17_propionate` to `EXAM_1_STRUCTURES` and add a cumulative comparison item contrasting `betamethasone_17_propionate` (`21-OH`) vs `clobetasol_propionate` (`21-Cl`). (Do NOT alter `respiratoryReviewModuleData.ts` `chemicalStructures` length `41` or `exam1Cards` count `52`.)
2. **Exam 2 (`src/data/exam2/exam2Structures.ts`, `src/data/exam2/exam2CumulativeQuizData.ts`):**
   - Add `atenolol_acid`, `acebutolol`, `celiprolol`, `eprosartan`, and `riociguat` to `EXAM_2_STRUCTURES` (and include `acebutolol` & `celiprolol` in `SYMPATHOLYTICS_STRUCTURES`, `riociguat` in `VASODILATORS_STRUCTURES`, `eprosartan` in `RAAS_STRUCTURES`), plus cumulative Exam 2 questions covering Celiprolol/Acebutolol ISA & Riociguat sGC stimulation.
3. **Exam 3 (`src/data/heartFailureModuleData.ts`, `src/data/anticoagulantsQuizData.ts`):**
   - Add `dopamine` to `heartFailureStructures` and append the Slide 28 Metoprolol-vs-Dopamine 8-statement True/False battery into `heartFailurePages` (as a dedicated section on Page 2 or new Page 4 without altering existing Q1–Q11 IDs), and export/register `heparin_pentasaccharide` in `anticoagulantsChemicalStructures`.
4. **Exam 4 (`src/data/exam4/exam4Structures.ts`, `src/data/exam4/exam4MasterModule.ts`):**
   - Add `pregnenolone`, `methyl_6alpha_norethindrone`, `flugestone`, `nitro_3p_diiodothyronine`, `methyl_3p_diiodothyronine`, and `ethyl_3p_diiodothyronine` to `EXAM4_STRUCTURES`, and surface the Slide 39 3'-substituted thyronine SAR comparison in `exam4MasterModule.ts`'s `structuresDisplayed` / summary pearls.

- [ ] **Step 4: Run audit test and all Exam 1–4 regression tests**

Run:
```powershell
npx tsx tests/finalExamCoverageAudit.test.ts
npx tsx tests/exam1Modules.test.ts
npx tsx tests/exam2Modules.test.ts
npx tsx tests/anticoagulantsModule.test.ts
```
Expected: All pass cleanly (`✓ 100% of PDF structures (Slides 2-39) verified in Exams 1-4 catalogs.`).

- [ ] **Step 5: Commit**

```powershell
$git = "C:\Users\Ironi\AppData\Local\GitHubDesktop\app-3.7.0\resources\app\git\cmd\git.exe"
& $git add src/data/exam1/ src/data/exam2/ src/data/heartFailureModuleData.ts src/data/anticoagulantsQuizData.ts src/data/exam4/ tests/finalExamCoverageAudit.test.ts
& $git commit -m "feat: backfill PDF structure and prompt coverage across Exams 1-4"
```

---

### Task 7: Final Verification Gate (`tsc --noEmit`, `vite build`, Full Test Pass)

**Files:**
- Verify all created and modified files

- [ ] **Step 1: Run full TypeScript check, production build, and all relevant test suites**

Run:
```powershell
npm run lint
npm run build
npx tsx tests/finalExamReviewModule.test.ts
npx tsx tests/finalExamBlindDrill.test.ts
npx tsx tests/finalExamCoverageAudit.test.ts
npx tsx tests/multiExamScaffolding.test.ts
npx tsx tests/exam1ReviewRegistration.test.ts
npx tsx tests/PracticeLabView.test.ts
npx tsx tests/NavbarNavigation.test.ts
npx tsx tests/cumulativeQuizData.test.ts
npx tsx tests/cumulativeStructureHarvester.test.ts
```
Expected: Every command exits `0` with zero TypeScript errors, clean `dist/` production bundle, and 100% passing test assertions.

- [ ] **Step 2: Check `git status` and ensure no untracked artifacts or `.env` leaks**

Run:
```powershell
$git = "C:\Users\Ironi\AppData\Local\GitHubDesktop\app-3.7.0\resources\app\git\cmd\git.exe"
& $git status --short
```
Expected: Clean working tree.
