# Guided Learning Class Lessons (Phases 1–2) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace one-chapter-per-label Guided Learn lessons with shared, guess-first drug-class lessons (Goal → Prototype → Why this shape → Relatives → Transfer check), assembled per module with an optional module focus layer. Rewrite Heart Failure as the first set of authored classes, then stop for user review.

**Architecture:**
- A drug-keyed map assigns every drug to one `classId`.
- `assembleModuleLesson(module)` groups a module's drugs by class. For each class it uses the authored `ClassLesson` if present, otherwise one produced by `generateClassLesson`. It applies any `ModuleClassFocus` and module intro / comparison sections.
- `GuidedLearningView` renders the assembled lesson with new chapter components. A pure reducer drives the guess interaction on top of `SmilesCanvas` interactive regions.

**Tech Stack:** React 19 + TypeScript, `@rdkit/rdkit` WASM (Node tests + browser via `SmilesCanvas`), `tsx` script tests with `node:assert`, `react-dom/server` for render tests, localStorage.

**Spec:** `docs/superpowers/specs/2026-12-10-guided-learning-class-lessons-design.md`

## Global Constraints

- Generated lessons display the badge text exactly: **"basic auto-generated lesson"**.
- Piece order inside a lesson: binding (PD) → ADME (PK) → TOXICITY / PRODRUG; `CORE` last.
- Guessing is on by default. The answer is revealed after the **2nd** miss. The "Just show me" preference persists in localStorage.
- Binding theory panel is collapsed by default.
- Progress storage key prefix: `medchem_guided_progress_v2_`. Progress is per class. Module-only focus pieces are tracked per `moduleId + classId`. The v1 key is not migrated.
- Each drug has exactly one primary class. Second mechanisms use `alsoSee`. Combination products map each component to its own class.
- Authored lessons apply to any module by drug match, including imported and user-edited modules.
- No copyrighted textbook text, tables or figures. All lesson prose is original. Uncertain claims go in `flaggedClaims`.
- Exam Mode behavior unchanged (Guided Learn tab stays disabled while `examStatus === 'active'`).
- Every new test file is appended to the `test:guided` script in `package.json`.
- Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Git identity isn't configured on this machine: ask the user before the first commit.

## Review Focus

1. **Drug with no SMILES (biologics, e.g. alteplase) or SMILES that won't parse.** The chapter renders Goal/text with no guess pieces, and no crash. Pinned in Task 4 and Task 8.
2. **Imported module naming drugs differently** ("Lopressor (metoprolol tartrate)" with no generic field, "METOPROLOL", salt suffixes). It still resolves to the authored class via parenthetical contents and salt stripping. Pinned in Task 1.
3. **Piece SMARTS that doesn't match the rendered molecule** (e.g. a salt form in the module). That piece degrades to a reveal-only step (explanation shown with a "Reveal" button), never a stuck guess. Pinned in Task 6 and Task 8.
4. **localStorage missing, full or corrupt.** Progress and the "Just show me" preference default to empty/off, with no throw. Pinned in Task 5.
5. **Class whose prototype isn't in the module** (e.g. only amiodarone in Thyroid, vericiguat absent from HF structures). The prototype still shows from the lesson's own SMILES, and the module's drug is highlighted in Relatives. Pinned in Task 4.

---

## File Structure

| File | Responsibility |
|---|---|
| `src/types/classLesson.ts` (create) | `ClassLesson`, `PharmacophorePiece`, `ModuleClassFocus`, `ModuleIntro`, `ComparisonSection`, `AssembledModuleLesson`, `AssembledClassChapter` |
| `src/data/classLessons/drugKey.ts` (create) | `normalizeDrugKey` |
| `src/data/classLessons/drugClassMap.ts` (create) | `DRUG_CLASS_MAP`, `CLASS_META`, `resolveClassId` |
| `src/data/classLessons/heartFailure/*.ts` (create) | 9 authored HF class lessons |
| `src/data/classLessons/moduleIntros.ts` (create) | `MODULE_INTROS` (HF intro + comparison sections) |
| `src/data/classLessons/moduleFocus.ts` (create) | `MODULE_CLASS_FOCUS` (empty in this plan except a test fixture path) |
| `src/data/classLessons/index.ts` (create) | `CLASS_LESSONS_BY_ID` |
| `src/utils/classLessonValidation.ts` (create) | `validateClassLesson` (schema + RDKit) |
| `src/utils/classLessonGenerator.ts` (create) | `generateClassLesson` |
| `src/utils/moduleLessonAssembly.ts` (create) | `assembleModuleLesson`, `applyModuleFocus` |
| `src/utils/guidedProgressStorage.ts` (modify) | v2 per-class progress + Just-show-me pref |
| `src/utils/guessPieceReducer.ts` (create) | pure guess state machine |
| `src/components/SmilesCanvas.tsx` (modify) | `onUnmatchedAtomClick` callback |
| `src/components/guided/class/*.tsx` (create) | `ClassLessonChapter`, `GoalPanel`, `GuessPieceStep`, `BindingTheoryPanel`, `RelativesPanel`, `TransferCheckStep`, `ModuleIntroPanel` |
| `src/components/GuidedLearningView.tsx` (modify) | render `AssembledModuleLesson` |
| `src/data/guidedLessons/index.ts`, `heartFailureGuidedLesson.ts` (modify/delete) | retire old curated path (Task 9) |
| `scripts/guidedAuthoringReport.ts` (create) | authored vs generated report |
| `tests/classLessons*.test.ts`, `tests/drugClassMap.test.ts`, `tests/moduleLessonAssembly.test.ts`, `tests/guessPieceReducer.test.ts`, `tests/classLessonView.test.ts` (create) | tests |

---

### Task 1: Types, drug keys and the class-map lookup

**Files:**
- Create: `src/types/classLesson.ts`, `src/data/classLessons/drugKey.ts`, `src/data/classLessons/drugClassMap.ts` (lookup + a handful of HF entries only)
- Test: `tests/drugClassMap.test.ts`

**Interfaces:**
- Produces:
  - Types:
    - `ClassLesson`, `PharmacophorePiece` and `ModuleClassFocus`, exactly as spec §6.1 and §6.4 item 6.
    - `ClassLesson` adds `alsoSee?: string[]`.
    - `ClassMeta = { classId: string; title: string }`.
    - `ModuleIntro = { moduleId: string; clinicalProblem: string; whyTheseClasses: string; extraClassIds?: string[]; comparisonSections?: ComparisonSection[] }`.
    - `ComparisonSection = { id: string; afterClassIds: string[]; blocks: GuidedChapterBlock[] }`.
    - `AssembledClassChapter = { lesson: ClassLesson; moduleDrugKeys: string[]; focus?: ModuleClassFocus; modulePieceIds: string[] }`.
    - `AssembledModuleLesson = { moduleId: string; title: string; intro?: ModuleIntro; fallbackDescription: string; items: Array<{ kind: 'class'; chapter: AssembledClassChapter } | { kind: 'comparison'; section: ComparisonSection }> }`.
  - Functions:
    - `normalizeDrugKey(name: string): string`: lowercase; strips parenthetical brand names, trailing salt words (`hydrochloride|hcl|sodium|potassium|calcium|tartrate|succinate|besylate|maleate|mesylate|lactate|fumarate`), whitespace and punctuation. Keeps the stereo-prefixes `lev`, `es`, `dex` and the `(R)-`/`(S)-` forms as text.
    - `resolveClassId(struct: Pick<ChemicalStructure,'name'|'genericName'|'tradeName'|'brandNames'>): string | undefined`: tries the generic name, then the name, then text inside any parentheses in the name, then the trade/brand names, against `DRUG_CLASS_MAP: Record<string, string>`.
    - `CLASS_META: Record<string, ClassMeta>`.

- [ ] **Step 1: Write the failing test** `tests/drugClassMap.test.ts`:
```ts
assert.strictEqual(normalizeDrugKey('Metoprolol Tartrate'), 'metoprolol');
assert.strictEqual(normalizeDrugKey('Lopressor (metoprolol)'), 'lopressor');
assert.strictEqual(normalizeDrugKey('Levalbuterol'), 'levalbuterol');
assert.strictEqual(resolveClassId({ name: 'Lopressor (metoprolol tartrate)', genericName: 'Metoprolol' }), 'beta_blockers');
assert.strictEqual(resolveClassId({ name: 'METOPROLOL' }), 'beta_blockers');
assert.strictEqual(resolveClassId({ name: 'Lopressor (metoprolol tartrate)' }), 'beta_blockers'); // generic only inside parentheses
assert.strictEqual(resolveClassId({ name: 'sacubitril' }), 'neprilysin_inhibitors');
assert.strictEqual(resolveClassId({ name: 'valsartan' }), 'arbs');
assert.strictEqual(resolveClassId({ name: 'Unknownazole' }), undefined);
```
- [ ] **Step 2: Run** `npx tsx tests/drugClassMap.test.ts`. Expected: FAIL (module not found).
- [ ] **Step 3: Implement** the types and the two functions. Seed `DRUG_CLASS_MAP` with the 13 HF drugs plus vericiguat:
  - `cardiac_glycosides`: digoxin
  - `catecholamine_inotropes`: dobutamine, dopamine
  - `beta_blockers`: metoprolol, carvedilol
  - `arbs`: losartan, valsartan
  - `neprilysin_inhibitors`: sacubitril
  - `ace_inhibitors`: captopril, lisinopril, fosinopril
  - `if_channel_blockers`: ivabradine
  - `pde3_inhibitors`: milrinone
  - `sgc_stimulators`: vericiguat
- [ ] **Step 4: Run** the test. Expected: PASS.
- [ ] **Step 5: Commit** `feat(guided): class lesson types and drug-to-class lookup`

### Task 2: Complete drug-to-class map for all built-in drugs

**Files:**
- Modify: `src/data/classLessons/drugClassMap.ts`
- Test: `tests/drugClassMap.test.ts` (extend)

**Interfaces:**
- Consumes: `resolveClassId`, `CLASS_META` (Task 1); `extractStructures` (`src/utils/guidedLessonFallback.ts`); `BUILT_IN_MODULES`.

- [ ] **Step 1: Add the failing coverage test:**
```ts
const unmapped: string[] = [];
for (const [id, factory] of Object.entries(BUILT_IN_MODULES))
  for (const s of extractStructures(factory()))
    if (!resolveClassId(s)) unmapped.push(`${id}: ${s.genericName || s.name}`);
assert.deepStrictEqual(unmapped, []);
for (const classId of new Set(Object.values(DRUG_CLASS_MAP))) assert.ok(CLASS_META[classId], `missing CLASS_META for ${classId}`);
assert.ok(Object.keys(CLASS_META).length >= 40 && Object.keys(CLASS_META).length <= 110);
```
- [ ] **Step 2: Run** it. Expected: FAIL, listing the unmapped drugs (~235 names).
- [ ] **Step 3: Fill the map** for every unmapped drug (249 unique drugs, 435 entries). Rules:
  - Spec rule: **one class = shared pharmacophore + primary target**.
  - Metabolites map to their parent's class.
  - Combination entries map per component.
  - Dual-mechanism drugs (carvedilol, labetalol, spironolactone, amiodarone) get one primary class.
  - Add each new class to `CLASS_META` with a readable title.
  - Build a scratch listing script outside the repo to get the names; it is not committed.
- [ ] **Step 4: Run** it. Expected: PASS.
- [ ] **Step 5: Commit** `feat(guided): map all built-in drugs to teaching classes`

### Task 3: Lesson validation (schema + RDKit chemistry)

**Files:**
- Create: `src/utils/classLessonValidation.ts`
- Test: `tests/classLessonValidation.test.ts`

**Interfaces:**
- Produces:
  - `validateClassLesson(lesson: ClassLesson, rdkit: RDKitModule, focus?: ModuleClassFocus[]): string[]`: returns a list of problems; empty means valid.
  - `pieceAtomSet(rdkit, smiles: string, smarts: string): number[] | null`: `null` if the SMILES or SMARTS fails to parse, `[]` if there's no match.

Checks:
- `goal.*`, `prototype.smiles` and `pharmacophoreSummary` are non-empty.
- There is ≥1 piece.
- Each piece has a non-empty `question`, `hint`, `wrongClickNote`, `explanation` and `whyItMustBeThere`.
- Pieces are sorted by role order (Global Constraints).
- Each piece SMARTS parses and matches the prototype.
- No two pieces have identical atom sets.
- `relatives[].changedSmarts`, when present, matches that relative.
- `transferCheck.answerSmarts` matches the transfer drug.
- Focus `extraPieces` match the prototype or a relative.
- Focus `pieceOrder` and `pieceOverrides` ids exist.

- [ ] **Step 1: Write the failing test.** Use one valid fixture lesson: prototype propranolol `CC(C)NCC(O)COc1cccc2ccccc12`, with PD piece `OCC(O)CN` (aryloxypropanolamine side chain) and PK piece `c1ccc2ccccc2c1` (naphthalene). Transfer drug: atenolol `CC(C)NCC(O)COc1ccc(CC(N)=O)cc1`, with `answerSmarts` `OCC(O)CN`., and assert `validateClassLesson(valid, rdkit)` deep-equals `[]`. Then assert each mutant yields a problem whose message contains, respectively:
  - `'does not match prototype'` (SMARTS `C#N`);
  - `'identical atom set'` (duplicate piece);
  - `'role order'` (PK before PD);
  - `'empty hint'`;
  - `'transfer'` (answerSmarts not in atenolol).
- [ ] **Step 2: Run** it. Expected: FAIL.
- [ ] **Step 3: Implement**, using `get_mol`/`get_qmol`/`get_substruct_match` like `tests/smartsDictionary.test.ts`.
- [ ] **Step 4: Run** it. Expected: PASS.
- [ ] **Step 5: Commit** `feat(guided): class lesson validator`

### Task 4: Generator and module assembly

**Files:**
- Create: `src/utils/classLessonGenerator.ts`, `src/utils/moduleLessonAssembly.ts`, `src/data/classLessons/index.ts` (`CLASS_LESSONS_BY_ID = {}` for now), `moduleIntros.ts` (`MODULE_INTROS = {}`), `moduleFocus.ts` (`MODULE_CLASS_FOCUS = {}`)
- Test: `tests/moduleLessonAssembly.test.ts`

**Interfaces:**
- Consumes: Task 1 types/lookup; `extractStructures`, `mapCategoryToRoleType`; `getPharmacophoresForStructure`; `getCorrectedSmarts`; `findTargetInteraction`; `findPrototypeContrast`.
- Produces:
  - `generateClassLesson(classId: string, structures: ChemicalStructure[]): ClassLesson`:
    - `status: 'generated'`.
    - Prototype = `findPrototypeContrast` prototype if it's among the structures, else the first structure with SMILES.
    - Pieces come from that structure's pharmacophores with SMARTS, sorted by role order. Questions use the templates `Click the part of ${name} responsible for: ${label}.` and hint `Look for the ${label}.`.
    - `bindingTheory` comes from `targetInteraction` when found, with `breaksIf` = its `examTrap`. If no `examTrap`, omit `bindingTheory`.
    - `transferCheck` only when a second structure matches the first PD piece's SMARTS.
    - A class with no SMILES gives `pieces: []`.
  - `applyModuleFocus(lesson: ClassLesson, focus?: ModuleClassFocus): ClassLesson`: returns a new object and never mutates its input.
  - `assembleModuleLesson(module: ReviewModule, registry = CLASS_LESSONS_BY_ID, intros = MODULE_INTROS, focus = MODULE_CLASS_FOCUS): AssembledModuleLesson`:
    - Class order = first appearance in `extractStructures` order, then `intro.extraClassIds` appended (authored lessons only).
    - Unmapped drugs are grouped by a normalized `pharmacologicalClass` key (lowercase; strip parentheticals; collapse "adrenergic"/"receptor"/"antagonist|blocker" synonyms). The generated `classId` is `label_<slug>`.
    - Comparison sections are inserted after the last of their `afterClassIds`, and only when all of those classes are present.
    - `fallbackDescription` = module subtitle/description.

- [ ] **Step 1: Write the failing tests:**
```ts
// a) HF module with empty registry → every chapter generated, ≤ 9 class chapters, no duplicate classIds
// b) Sympatholytics: 'Cardioselective Beta-1 Adrenergic Blocker' and 'Cardioselective Beta-1 Blocker' drugs land in ONE chapter (beta_blockers)
// c) registry with a fixture authored beta_blockers lesson → Sympatholytics, Antiarrhythmics and final_exam_mcp2 chapters for beta_blockers all have lesson.status==='authored' and deepStrictEqual lesson content
// d) focus fixture {moduleId:'exam4_submodule_thyroid', classId:<amiodarone class>, focusNote:'Iodine', pieceOrder:[...], extraPieces:[iodine piece]} → chapter.lesson.pieces[0].id === iodine piece id; registry lesson object unchanged (deepStrictEqual against a structuredClone taken before)
// e) module containing only alteplase → chapter exists, lesson.pieces.length === 0, no throw
// f) module containing only 'atenolol' with authored beta_blockers (prototype propranolol) → chapter.lesson.prototype.name === 'Propranolol', chapter.moduleDrugKeys deep-equals ['atenolol']
// g) comparison section afterClassIds ['ace_inhibitors','arbs'] appears right after whichever comes later; omitted for a module lacking arbs
// h) for every BUILT_IN_MODULE: assembleModuleLesson does not throw, items.length ≥ 1, and validateClassLesson passes for every *authored* chapter
```
- [ ] **Step 2: Run** `npx tsx tests/moduleLessonAssembly.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** the generator, `applyModuleFocus` and `assembleModuleLesson`.
- [ ] **Step 4: Run** it. Expected: PASS. Also run `npm run test:guided`. Expected: existing suites still PASS; the old path is untouched until Task 9.
- [ ] **Step 5: Commit** `feat(guided): class lesson generator and module assembly`

### Task 5: Progress v2 and Just-show-me preference

**Files:**
- Modify: `src/utils/guidedProgressStorage.ts` (keep v1 exports until Task 9 removes their callers)
- Test: `tests/guidedProgressV2.test.ts`

**Interfaces:**
- Produces:
  - `loadClassProgress(classId: string): ClassProgress`, where `ClassProgress = { revealedPieceIds: string[]; transferDone: boolean }`.
  - `markPieceRevealed(classId: string, pieceId: string, moduleId?: string): void`. When `moduleId` is given, write under `${prefix}${moduleId}__${classId}` (used for focus `extraPieces`).
  - `loadModuleFocusProgress(moduleId: string, classId: string): string[]`.
  - `markTransferDone(classId: string): void`.
  - `isChapterComplete(chapter: AssembledClassChapter): boolean`: all shared pieces + module-only pieces revealed, and the transfer is done when a `transferCheck` exists.
  - `loadJustShowMe(): boolean` / `saveJustShowMe(v: boolean): void` (key `medchem_guided_just_show_me_v1`).

- [ ] **Step 1: Write the failing tests:**
  - Marking a piece in classId `beta_blockers` is visible via `loadClassProgress` regardless of module.
  - A module-only piece is visible only under its module.
  - `isChapterComplete` is true only after all pieces + transfer.
  - With `globalThis.localStorage = undefined` and with a corrupt JSON value: loaders return empty/false and nothing throws.
  - `loadJustShowMe()` defaults to `false`.
- [ ] **Step 2: Run** it. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** it. Expected: PASS.
- [ ] **Step 5: Commit** `feat(guided): per-class progress v2`

### Task 6: Guess state machine

**Files:**
- Create: `src/utils/guessPieceReducer.ts`
- Test: `tests/guessPieceReducer.test.ts`

**Interfaces:**
- Produces:
  - `GuessState = { status: 'asking' | 'hinted' | 'correct' | 'revealed'; misses: number; lastFeedback?: { kind: 'other-piece'; pieceId: string } | { kind: 'scaffold' } }`.
  - `GuessAction = { type: 'click-piece'; pieceId: string } | { type: 'click-scaffold' } | { type: 'reveal' }`.
  - `guessPieceReducer(state: GuessState, action: GuessAction, targetPieceId: string): GuessState`.
  - `initialGuessState(opts: { justShowMe: boolean; smartsMatched: boolean }): GuessState`: returns `revealed` when either flag is set (`smartsMatched: false` → reveal-only).

- [ ] **Step 1: Write the failing tests:**
  - Click the target → `correct`.
  - Click another piece → `hinted`, `misses 1`, feedback `other-piece`.
  - A second wrong click (piece or scaffold) → `revealed`, `misses 2`.
  - Clicking after `correct`/`revealed` is a no-op.
  - `reveal` → `revealed`.
  - `initialGuessState({justShowMe:true,smartsMatched:true}).status === 'revealed'`.
  - `initialGuessState({justShowMe:false,smartsMatched:false}).status === 'revealed'`.
- [ ] **Step 2: Run** it. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** it. Expected: PASS.
- [ ] **Step 5: Commit** `feat(guided): guess-first piece reducer`

### Task 7: SmilesCanvas unmatched-atom click

**Files:**
- Modify: `src/components/SmilesCanvas.tsx` (props near line 141; click handling where `onRegionClick` fires)
- Test: extend `tests/guidedLearningBlocks.test.ts`, or add a focused test of the exported helper

**Interfaces:**
- Produces:
  - Prop `onUnmatchedAtomClick?: () => void`. It fires when a click lands on a rendered atom that belongs to no `interactiveRegions` entry.
  - Exported pure helper `resolveClickedRegionId(atomIndex: number, regionAtomSets: Record<string, number[]>): string | null`: smallest region wins when regions overlap.
  - Region-atom mapping reuses the existing per-region atom sets.
  - Clicks are hit-tested to the nearest atom within the rendered bond-length radius, so a near-miss still selects (Anti-Goal: no pixel-hunting).

- [ ] **Step 1: Write the failing test** for `resolveClickedRegionId`:
  - atom in one region → that id;
  - atom in two overlapping regions → the one with fewer atoms;
  - atom in none → `null`.
- [ ] **Step 2: Run** it. Expected: FAIL.
- [ ] **Step 3: Implement** the helper and wire the prop.
- [ ] **Step 4: Run** `npm run test:guided`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(canvas): unmatched-atom click callback`

### Task 8: Class lesson UI

**Files:**
- Create: `src/components/guided/class/ClassLessonChapter.tsx`, `GoalPanel.tsx`, `GuessPieceStep.tsx`, `BindingTheoryPanel.tsx`, `RelativesPanel.tsx`, `TransferCheckStep.tsx`, `ModuleIntroPanel.tsx`
- Modify: `src/components/GuidedLearningView.tsx` (use `assembleModuleLesson`; sidebar lists class chapters + comparison sections; completion via `isChapterComplete`; `ComparisonSection.blocks` and `lesson.extraBlocks` render through the existing `renderChapterBlock`)
- Test: `tests/classLessonView.test.ts` (`renderToStaticMarkup`)

**Interfaces:**
- Consumes: Tasks 4–7.
- Produces:
  - `ClassLessonChapter` props: `{ chapter: AssembledClassChapter; moduleId: string }`.
  - Sections render in the order Goal → Prototype → Why this shape → Relatives → Transfer → extraBlocks.
  - `GuessPieceStep` shows one piece at a time, with a "piece N of M" counter and a "Just show me" toggle.
    - Wrong-click feedback text = the clicked piece's `wrongClickNote` + the target's `hint`.
    - Scaffold feedback = `That part is scaffold. ${hint}`.
  - `BindingTheoryPanel` is collapsed by default. It shows interaction type, partner, theory, `keyNumber`, and "Breaks if: …". A "See it in 3D" button dispatches `new CustomEvent('app-open-3d-lab', { detail: { drugName } })`, matching `ClinicalReferenceToolbar.tsx:73`. It is shown only when the drug is in `drug3dCatalog`.
  - The chapter header shows "basic auto-generated lesson" when `lesson.status === 'generated'`.
  - The focus `focusNote` renders as an "In this module" banner above Goal.
  - Relatives in `moduleDrugKeys` render first. Others go under a collapsed "Other drugs in this class". `alsoSee` renders as "Also see: <CLASS_META title>" links that select that chapter if it's present in the module.
  - `TransferCheckStep` uses `GuessPieceStep` mechanics against `answerSmarts` on the transfer drug. It calls `markTransferDone` on correct or reveal.
  - `ModuleIntroPanel` shows `clinicalProblem`, `whyTheseClasses` and a linked class list. Without an intro, it shows `fallbackDescription` + the class list.

- [ ] **Step 1: Write the failing render tests:**
  - An authored fixture chapter's markup contains the Goal text, "piece 1 of", and the first piece's `question`, but not its `explanation` (guess-first).
  - With `loadJustShowMe` returning true, the first piece's `explanation` is present.
  - A generated chapter contains "basic auto-generated lesson".
  - A focus chapter contains "In this module" and the `focusNote`.
  - A chapter with `pieces: []` renders the Goal with no throw.
  - A fixture with `transferCheck` contains its `prompt` but not its `explanation`.
  - A module with no intro renders `fallbackDescription` and the class titles.
  - Binding theory content is absent in the initial markup (collapsed).
  - `GuidedLearningView` for `heart_failure_mcp2` renders without throwing.
- [ ] **Step 2: Run** it. Expected: FAIL.
- [ ] **Step 3: Implement** the components and view wiring. Keep the existing `hidden md:flex` navbar behavior and the exam-mode guard untouched. The view stays responsive on narrow screens.
- [ ] **Step 4: Run** `npm run test:guided` and `npx tsc --noEmit`. Expected: PASS / no errors.
- [ ] **Step 5: Manual check**: `npm run dev`, open Guided Learn on Sympatholytics. Confirm:
  - one β-blocker chapter;
  - guess → wrong → hint → second miss → reveal;
  - "Just show me" persists across reload;
  - the 3D button opens 3D Lab.
- [ ] **Step 6: Commit** `feat(guided): guess-first class lesson UI`

### Task 9: Heart Failure authored class lessons (Phase 2) and old-path retirement

**Files:**
- Create: `src/data/classLessons/heartFailure/{cardiacGlycosides,catecholamineInotropes,betaBlockers,aceInhibitors,arbs,neprilysinInhibitors,ifChannelBlockers,pde3Inhibitors,sgcStimulators}.ts`
- Modify: `src/data/classLessons/index.ts`, `moduleIntros.ts` (HF intro + comparison sections)
- Delete: `src/data/guidedLessons/heartFailureGuidedLesson.ts` and the curated branch in `src/data/guidedLessons/index.ts` (keep `getGuidedLessonForModule` only if other callers remain; otherwise remove it and the v1 progress exports)
- Modify/retire tests: `tests/heartFailureGuidedLesson.test.ts` becomes `tests/classLessonsHeartFailure.test.ts`; update `guidedLearningView`/`guidedLearningIntegration` tests that assert the old shape
- Test: `tests/classLessonsHeartFailure.test.ts`

**Interfaces:**
- Consumes: everything above.
- Content requirements (spec §5.2):
  - Each lesson has `status: 'authored'`, `reviewStatus: 'draft'`.
  - **Goal:** target, intended effect, problem solved.
  - **Pieces:** PD → PK → TOX. Each has `bindingTheory` for PD pieces (interaction type, partner, why it's strong or weak with one number where useful, "breaks if").
  - **Relatives:** each with `whatChanged` / `whatItBuys`.
  - **Transfer check:** whenever the class has ≥2 drugs.
  - `flaggedClaims` lists anything uncertain.
- Port the existing HF blocks as follows:
  - digoxin perturbation lab, steroid trap check and digoxin/digitoxin table → `cardiac_glycosides.extraBlocks`;
  - milrinone salt perturbation lab → `pde3_inhibitors.extraBlocks`;
  - the β₁-agonist/β-blocker/ivabradine tradeoff matrix and table → HF `comparisonSections` (`afterClassIds: ['catecholamine_inotropes','beta_blockers','if_channel_blockers']`);
  - the ACEi/ARB/ARNI matrix and table → `comparisonSections` (`afterClassIds: ['ace_inhibitors','arbs','neprilysin_inhibitors']`).
- HF intro: rewrite the three cascade stages as `clinicalProblem` / `whyTheseClasses` prose. `extraClassIds: ['sgc_stimulators']` (vericiguat isn't in the module's structures).
- Carvedilol is a relative in `beta_blockers` with `alsoSee` noting α₁. The sacubitril/valsartan combination is a relative in both `neprilysin_inhibitors` and `arbs`.

- [ ] **Step 1: Write the failing test:**
  - All 9 classIds exist in `CLASS_LESSONS_BY_ID` with `status 'authored'`.
  - `validateClassLesson` returns `[]` for each.
  - `assembleModuleLesson(HF)` yields 9 class chapters, all authored, plus 2 comparison sections placed per their `afterClassIds`.
  - Every class with ≥2 module drugs has a `transferCheck`.
  - Every PD piece has `bindingTheory`.
  - No lesson prose field exceeds 600 characters (keeps the steps bite-sized).
  - `renderToStaticMarkup(GuidedLearningView)` for HF contains the intro's `clinicalProblem` text and no `"Targets key pathophysiological pathways"` string.
- [ ] **Step 2: Run** it. Expected: FAIL.
- [ ] **Step 3: Author** the 9 lessons + HF intro. Verify every numeric claim (pKa, half-life, logP) against PubChem / module data; anything unverified goes in `flaggedClaims`.
- [ ] **Step 4: Run** `npm run test:guided`, `npx tsc --noEmit` and `npm test` (if defined). Expected: all PASS.
- [ ] **Step 5: Commit** `feat(guided): author Heart Failure class lessons and retire per-module curated lesson`

### Task 10: Authoring report and stop for review

**Files:**
- Create: `scripts/guidedAuthoringReport.ts`; add `"report:guided": "tsx scripts/guidedAuthoringReport.ts"` to `package.json`

**Interfaces:**
- Consumes: `assembleModuleLesson`, `BUILT_IN_MODULES`.
- Output: one line per module: `moduleId  authored/total classes  focus layers  flaggedClaims`. Then a total line.

- [ ] **Step 1: Implement and run** `npm run report:guided`. Expected: `heart_failure_mcp2  9/9 …`. Other modules show their authored β-blocker/ACEi/ARB counts where shared (e.g. Sympatholytics ≥1 authored). The total line prints.
- [ ] **Step 2: Final verification:** run `npm run test:guided` and `npx tsc --noEmit`. Expected: both pass.
- [ ] **Step 3: Commit** `chore(guided): authoring progress report`
- [ ] **Step 4: STOP.** Hand the user the HF lessons for review (spec §8). List every `flaggedClaims` entry. Do not start Phase 3.
