# Class PK/PD Comparison Tables & Active-Recall Quiz Mode Plan

> **For agentic workers:** Execute task-by-task with TDD, `sdd-implementer`, and `sdd-reviewer`.

**Goal:** Add professor-style quantitative PK/PD drug comparison tables (with highlighted exam-trap columns/cells, "Why?" structure-reason tooltips, and a "Quiz / Hide Exam Cells" active-recall mode) across `PerturbationLabCard`, `RadialMapCard`, and a reusable standalone `ComparisonTableCard` block, plus populate them in the Heart Failure guided lesson.

**Architecture:**
- Extend `src/types/guidedLesson.ts` with `ComparisonTableColumn`, `ComparisonTableCell`, `ComparisonTableRow`, `ClassComparisonTableData`, and `ComparisonTableBlock`, plus optional `comparisonTable?: ClassComparisonTableData` on `PerturbationLabBlock` and `RadialMapBlock`.
- Build a shared reusable `ClassComparisonTable.tsx` component supporting dynamic columns, green/red professor-style exam highlights, interactive "Why?" structure-link popovers, bidirectional row selection (`selectedLinkedId` / `onRowSelect`), and a **"Quiz Exam Cells"** toggle that masks exam-critical cells with click-to-reveal + revealed counter.
- Integrate into `PerturbationLabCard` (live "Baseline → Active" metric delta strip + collapsible "Compare All States" table), `RadialMapCard` (synchronized Class Comparison Table below the hub-and-spoke diagram), and `ComparisonTableCard` (standalone block wired into `GuidedLearningView.tsx`).

---

### Task 1: Schema & Shared `ClassComparisonTable` + `ComparisonTableCard` Component

**Files:**
- Modify: `src/types/guidedLesson.ts`
- Create: `src/components/guided/ClassComparisonTable.tsx`
- Create: `src/components/guided/ComparisonTableCard.tsx`
- Create: `tests/classComparisonTable.test.ts`

**Interfaces:**
- `ComparisonTableColumn`: `{ key: string; label: string; unit?: string; emphasis?: 'exam' | 'default' }`
- `ComparisonTableCell`: `{ value: string; tone?: 'exam' | 'positive' | 'warning' | 'negative' | 'neutral'; structureReason?: string }`
- `ComparisonTableRow`: `{ id: string; drugName: string; tradeName?: string; linkedId?: string; isPrototype?: boolean; cells: Record<string, ComparisonTableCell> }`
- `ClassComparisonTableData`: `{ title?: string; caption?: string; columns: ComparisonTableColumn[]; rows: ComparisonTableRow[] }`
- `ComparisonTableBlock`: `{ type: 'comparison-table'; id: string; title: string; caption?: string; columns: ComparisonTableColumn[]; rows: ComparisonTableRow[]; takeaway?: string }`
- Export pure helper `isExamQuizCell(column: ComparisonTableColumn, cell?: ComparisonTableCell): boolean` from `ClassComparisonTable.tsx` so quiz-masking rules are unit-tested deterministically.

**Steps (TDD):**
1. Write `tests/classComparisonTable.test.ts` testing:
   - `isExamQuizCell` returns `true` for `emphasis: 'exam'` columns, `tone: 'exam' | 'warning' | 'negative'` cells, or cells with `structureReason`, and `false` for plain neutral cells.
   - SSR `renderToStaticMarkup` of `ClassComparisonTable` renders dynamic column headers (with units), drug & trade names, `"Quiz Exam Cells"` toggle button, `"Why?"` triggers for cells with `structureReason`, and `defaultQuizMode={true}` masks exam cells with `"Reveal"` buttons instead of leaking the hidden value.
   - SSR `renderToStaticMarkup` of `ComparisonTableCard` renders title, table, and takeaway callout.
2. Run `npx tsx tests/classComparisonTable.test.ts` to verify failure.
3. Implement `src/types/guidedLesson.ts`, `src/components/guided/ClassComparisonTable.tsx`, and `src/components/guided/ComparisonTableCard.tsx`.
4. Run `npx tsx tests/classComparisonTable.test.ts` and `npm run lint`.
5. Commit: `feat(guided-learning): add ClassComparisonTable with exam quiz mode and ComparisonTableCard`

---

### Task 2: Integrate into `PerturbationLabCard`, `RadialMapCard`, and `GuidedLearningView`

**Files:**
- Modify: `src/components/guided/PerturbationLabCard.tsx`
- Modify: `src/components/guided/RadialMapCard.tsx`
- Modify: `src/components/GuidedLearningView.tsx`
- Modify: `tests/guidedLearningBlocks.test.ts`

**Steps (TDD):**
1. Extend `tests/guidedLearningBlocks.test.ts` to assert:
   - `PerturbationLabCard` renders the live baseline-vs-active metric delta strip (or baseline badge when on baseline) and a `"Compare All States"` toggle button (plus auto-derived state comparison table when expanded or when `block.comparisonTable` is passed).
   - `RadialMapCard` renders a synchronized `ClassComparisonTable` when `block.comparisonTable` is provided (including `"Quiz Exam Cells"` toggle and row labels).
2. Run `npx tsx tests/guidedLearningBlocks.test.ts` to verify failure.
3. Implement:
   - **`PerturbationLabCard.tsx`:**
     - Add a pure helper `buildStateComparisonTable(block: PerturbationLabBlock): ClassComparisonTableData` that builds a clean comparison table directly from `block.states` + `states[].metrics` when `block.comparisonTable` is not explicitly supplied.
     - Render a **Live Baseline → Active Delta Strip** above the metrics whenever the active state differs from `baselineState` (showing `baselineValue → activeValue` for changed metrics).
     - Add a collapsible **"Compare All States"** button that toggles an inline `<ClassComparisonTable />` synced with `activeStateId` (`selectedLinkedId={activeState.id}`, `onRowSelect={setActiveStateId}`).
   - **`RadialMapCard.tsx`:**
     - When `block.comparisonTable` is provided, render `<ClassComparisonTable />` below the selected-analog inspection drawer, bidirectionally synced (`selectedLinkedId={selectedBranchId}`, `onRowSelect={(linkedId) => { if (block.branches.some(b => b.id === linkedId)) setSelectedBranchId(linkedId); }}`).
   - **`GuidedLearningView.tsx`:**
     - Add `case 'comparison-table': return <ComparisonTableCard key={block.id} block={block} />;` to `renderChapterBlock`.
4. Run `npx tsx tests/guidedLearningBlocks.test.ts`, `npx tsx tests/guidedLearningView.test.ts`, and `npm run lint`.
5. Commit: `feat(guided-learning): integrate comparison tables into PerturbationLabCard, RadialMapCard, and GuidedLearningView`

---

### Task 3: Populate Heart Failure PK/PD Comparison Tables & Full Verification

**Files:**
- Modify: `src/data/guidedLessons/heartFailureGuidedLesson.ts`
- Modify: `tests/heartFailureGuidedLesson.test.ts`

**Steps (TDD):**
1. Extend `tests/heartFailureGuidedLesson.test.ts` to verify `comparison-table` blocks in the Heart Failure lesson have valid columns, non-empty rows, and at least one exam-highlighted cell or `structureReason` per table.
2. Add high-yield, clinically accurate professor-style `comparison-table` blocks to `src/data/guidedLessons/heartFailureGuidedLesson.ts`:
   - **Chapter 2 (Cardiac Glycosides):** Digoxin vs. Digitoxin PK/PD Comparison (`C12-OH Group`, `LogP / Lipophilicity`, `Oral Bioavailability`, `T1/2`, `Primary Elimination`, with exam highlights on C12-OH polarity, 36–48 h vs 5–7 day $t_{1/2}$, and renal vs hepatic elimination + `structureReason` links).
   - **Chapter 4 (Autonomic & If Blockade):** Metoprolol vs. Carvedilol vs. Ivabradine (`Primary Target`, `LogP / CNS Entry`, `Oral F%`, `T1/2 (hrs)`, `Metabolism / CYP`, `Key Hemodynamic Effect`).
   - **Chapter 5 (RAAS & Entresto):** Captopril vs. Losartan vs. Sacubitril/Valsartan (`Prodrug / Active Metabolite`, `Oral F%`, `T1/2 (hrs)`, `Elimination`, `Key Clinical / SAR Distinction`).
3. Run the FULL verification suite (all 9 test files + `npm run lint` + `npm run build`).
4. Commit: `feat(guided-learning): add professor-style PK/PD comparison tables to Heart Failure lesson`
