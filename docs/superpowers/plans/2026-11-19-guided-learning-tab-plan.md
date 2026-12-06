# Guided Learning Tab (Phase 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a dedicated `'guided-learning'` (**Guided Learn**) tab with the `GuidedModuleLesson` schema, adaptive PD/PK & perturbation UI blocks, `ReviewModule` auto-summary fallback, and the flagship Heart Failure guided lesson modeled on Dr. Al-Horani's 19-slide deck and lecture.

**Architecture:** A typed `GuidedModuleLesson` registry (`src/data/guidedLessons/index.ts`) maps `moduleId` to curated lessons and falls back to `buildFallbackGuidedLesson(module)` for any unauthored or user-uploaded `ReviewModule`. `GuidedLearningView` orchestrates a top pathophysiology cascade bar, a persisted chapter stepper, and four modular block renderers (`MoietyRoleCard`, `PerturbationLabCard`, `ContrastCheckCard`, `RadialMapCard`) backed by `SmilesCanvas` RDKit SMARTS highlighting and `app-open-3d-lab` cross-tab handoff.

**Tech Stack:** React 19, TypeScript (`tsc --noEmit`), Vite 8, Tailwind CSS v4, `@rdkit/rdkit` (WASM), `lucide-react`, Node `tsx` test runner.

**Spec:** [docs/superpowers/specs/2026-11-18-guided-learning-tab-design.md](../specs/2026-11-18-guided-learning-tab-design.md)

## Global Constraints

- Only Phase 1 is in scope (platform, fallback, and `heart_failure_mcp2` flagship lesson); Phase 2 (remaining 10 modules) is a follow-up after Phase 1 browser verification.
- Reuse `SmilesCanvas` for 2D rendering/SMARTS highlighting and `app-open-3d-lab` for 3D Lab handoff; no freeform chemical drawing or combinatorial R-group engine.
- Preserve `Navbar.tsx` `hidden md:flex` desktop/tablet tab-strip visibility and `tests/NavbarNavigation.test.ts` ordering (`dashboard` → `guided-learning` → `document-review` → `practice-lab` → `matrix` → `3d-lab`).
- Lock `'guided-learning'` when `examStatus === 'active'` (`disabled={examStatus === 'active'}` in `Navbar.tsx`) and redirect to `'document-review'` if `handleStartExam` starts while on `'guided-learning'`.
- Do not modify `Exam Mode` blinding in `ReviewDeck` or `QuizSessionProgress` scoring.
- `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) must pass with zero errors.

## Review Focus

1. **Salt SMILES stripping (`SmilesCanvas`):** Disconnected counterions like Milrinone lactate are stripped by `stripSimpleCounterions` unless `preserveCounterion: true` is passed through from `MoietyRoleCard` / `PerturbationLabCard` to `SmilesCanvas`. (Pinned in Task 2 & Task 4)
2. **Invalid or mismatched SMARTS/SMILES in curated lessons:** Every SMILES in `heartFailureGuidedLesson.ts` must parse in `@rdkit/rdkit` and every non-empty `smarts` / `highlightSmarts` must match ≥ 1 atom in its target molecule. (Pinned in Task 3)
3. **Exam Mode leak or stuck tab:** Starting `Exam Mode` while on `'guided-learning'` must switch to `'document-review'`, and the `Guided Learn` button must be disabled while `examStatus === 'active'`. (Pinned in Task 6)
4. **Empty or unauthored `ReviewModule` fallback:** Modules with zero `structures` or missing `pharmacophores` must still render a valid `GuidedModuleLesson` without crashing. (Pinned in Task 1 & Task 5)
5. **Corrupt or unavailable `localStorage` for chapter completion:** Reading/writing `medchem_guided_progress_v1_<moduleId>` must degrade gracefully to empty completion state when `localStorage` is absent or contains invalid JSON. (Pinned in Task 5)

---

### Task 1: Guided Lesson Schema, Registry & `ReviewModule` Fallback Adapter

**Files:**
- Create: `src/types/guidedLesson.ts`
- Create: `src/utils/guidedLessonFallback.ts`
- Create: `src/data/guidedLessons/index.ts`
- Test: `tests/guidedLessonFallback.test.ts`

**Interfaces:**
- Consumes: `ReviewModule`, `ChemicalStructure`, `PharmacophoreGroup` from `src/types/reviewModule.ts`.
- Produces:
  - Types in `src/types/guidedLesson.ts`: `GuidedModuleLesson`, `CascadeStage`, `GuidedChapter`, `GuidedChapterBlock`, `MoietyRoleBlock`, `PerturbationLabBlock`, `ContrastCheckBlock`, `RadialMapBlock`.
  - `buildFallbackGuidedLesson(module: ReviewModule): GuidedModuleLesson` in `src/utils/guidedLessonFallback.ts`.
  - `GUIDED_LESSONS_BY_MODULE_ID: Record<string, GuidedModuleLesson>` and `getGuidedLessonForModule(module: ReviewModule): { lesson: GuidedModuleLesson; isCurated: boolean }` in `src/data/guidedLessons/index.ts`.

- [ ] **Step 1: Write the failing test**

```ts
import assert from 'node:assert';
import { buildFallbackGuidedLesson } from '../src/utils/guidedLessonFallback';
import { getGuidedLessonForModule } from '../src/data/guidedLessons';
import type { ReviewModule } from '../src/types/reviewModule';

const emptyModule: ReviewModule = {
  id: 'custom_empty',
  title: 'Custom Empty Deck',
  subtitle: 'Test',
  course: 'MCP II',
  semester: 'Fall 2026',
  code: 'Test',
  pages: [],
  structures: [],
};

const emptyResult = buildFallbackGuidedLesson(emptyModule);
assert.strictEqual(emptyResult.moduleId, 'custom_empty');
assert.strictEqual(emptyResult.chapters.length, 0);

const populatedModule: ReviewModule = {
  ...emptyModule,
  id: 'custom_pop',
  structures: [
    {
      id: 'drug_a',
      name: 'Drug A',
      smiles: 'CCO',
      chemicalClass: 'Alcohol',
      pharmacologicalClass: 'Class X',
      target: 'Target Y',
      reversibility: 'Reversible',
      route: 'Oral',
      keyFunctionalGroups: ['Hydroxyl'],
      pkPdHighlights: { onset: '1h', duration: '4h', halfLife: '2h', elimination: 'Renal' },
      sarNotes: 'Primary alcohol.',
      pharmacophores: [{ id: 'oh', name: 'Hydroxyl', purpose: 'H-bonding', category: 'binding', smarts: '[OX2H]' }],
    },
  ],
};

const fallback = getGuidedLessonForModule(populatedModule);
assert.strictEqual(fallback.isCurated, false);
assert.strictEqual(fallback.lesson.chapters.length, 1);
assert.strictEqual(fallback.lesson.chapters[0].blocks[0].type, 'moiety-role');
console.log('✓ Guided lesson fallback & registry verified.');
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx tests/guidedLessonFallback.test.ts`
Expected: FAIL with module-not-found error for `../src/utils/guidedLessonFallback`.

- [ ] **Step 3: Create `src/types/guidedLesson.ts`**

Define `GuidedModuleLesson`, `CascadeStage`, `GuidedChapter`, `GuidedChapterBlock`, `MoietyRoleBlock`, `PerturbationLabBlock`, `ContrastCheckBlock`, and `RadialMapBlock` matching Section 4.2 of the design spec verbatim.

- [ ] **Step 4: Implement `buildFallbackGuidedLesson` in `src/utils/guidedLessonFallback.ts` and registry in `src/data/guidedLessons/index.ts`**

Group `module.structures` by `pharmacologicalClass || 'General Class'`, mapping each structure with `smiles` into a `MoietyRoleBlock` (mapping `PharmacophoreGroup.category` to `'PD' | 'PK' | 'PRODRUG' | 'CORE'`). Export `GUIDED_LESSONS_BY_MODULE_ID` (initially `{}`) and `getGuidedLessonForModule`.

- [ ] **Step 5: Run test to verify it passes**

Run: `npx tsx tests/guidedLessonFallback.test.ts`
Expected: PASS (`✓ Guided lesson fallback & registry verified.`).

- [ ] **Step 6: Commit**

```bash
git add src/types/guidedLesson.ts src/utils/guidedLessonFallback.ts src/data/guidedLessons/index.ts tests/guidedLessonFallback.test.ts
git commit -m "feat(guided-learning): add guided lesson schema, registry, and ReviewModule fallback"
```

---

### Task 2: `SmilesCanvas` `preserveCounterion` Prop

**Files:**
- Modify: `src/components/SmilesCanvas.tsx:19-35,355-375`
- Test: `tests/smilesCanvasCounterion.test.ts`

**Interfaces:**
- Produces:
  - `SmilesCanvasProps.preserveCounterion?: boolean` (defaults to `false`, preserving existing `stripSimpleCounterions` behavior everywhere else).
  - `resolveRenderableSmiles(smiles: string, preserveCounterion?: boolean): string` exported helper in `src/components/SmilesCanvas.tsx`.

- [ ] **Step 1: Write the failing test**

```ts
import assert from 'node:assert';
import { resolveRenderableSmiles } from '../src/components/SmilesCanvas';

const milrinoneLactate = 'CC1=C(C=C(C(=O)N1)C#N)C2=CC=NC=C2.CC(C(=O)O)O';
const stripped = resolveRenderableSmiles(milrinoneLactate, false);
const preserved = resolveRenderableSmiles(milrinoneLactate, true);

assert.strictEqual(stripped.includes('.'), false, 'Default mode should strip disconnected counterion');
assert.strictEqual(preserved, milrinoneLactate, 'preserveCounterion=true should keep full salt SMILES');
console.log('✓ SmilesCanvas preserveCounterion helper verified.');
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx tests/smilesCanvasCounterion.test.ts`
Expected: FAIL because `resolveRenderableSmiles` is not exported.

- [ ] **Step 3: Add `resolveRenderableSmiles` and `preserveCounterion?: boolean` to `src/components/SmilesCanvas.tsx`**

Export `resolveRenderableSmiles(smiles: string, preserveCounterion = false): string` (returns `smiles.trim()` when `preserveCounterion` is `true`, otherwise `stripSimpleCounterions(smiles)`), add `preserveCounterion?: boolean` to `SmilesCanvasProps` and destructured props, and use `resolveRenderableSmiles(smiles, preserveCounterion)` in the RDKit render effect (adding `preserveCounterion` to its dependency array).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx tsx tests/smilesCanvasCounterion.test.ts`
Expected: PASS (`✓ SmilesCanvas preserveCounterion helper verified.`).

- [ ] **Step 5: Commit**

```bash
git add src/components/SmilesCanvas.tsx tests/smilesCanvasCounterion.test.ts
git commit -m "feat(smiles): support preserveCounterion prop on SmilesCanvas"
```

---

### Task 3: Flagship Heart Failure Guided Lesson (`heartFailureGuidedLesson.ts`)

**Files:**
- Create: `src/data/guidedLessons/heartFailureGuidedLesson.ts`
- Modify: `src/data/guidedLessons/index.ts`
- Test: `tests/heartFailureGuidedLesson.test.ts`

**Interfaces:**
- Consumes: `GuidedModuleLesson` (`src/types/guidedLesson.ts`), existing verified SMILES from `src/data/heartFailureModuleData.ts` & `src/data/heartFailureWorkbenchData.ts`, plus PubChem-verified SMILES for *Vericiguat*, *bufadienolide* scaffold, C17 saturated/nitrile Digoxin analogs, 6 non-inotropic steroids (*Cholesterol*, *Chenodeoxycholic acid*, *Spironolactone*, *Corticosterone*, *Aldosterone*, *Estradiol*), *Milrinone lactate*, *Ivabradine*, *Captopril*, *Losartan*, *Sacubitril*, and *Valsartan*.
- Produces: `HEART_FAILURE_GUIDED_LESSON: GuidedModuleLesson` (`moduleId: 'heart_failure_mcp2'`) registered in `GUIDED_LESSONS_BY_MODULE_ID`.

- [ ] **Step 1: Write the failing RDKit SMILES/SMARTS validation test**

```ts
import assert from 'node:assert';
import initRDKitModule from '@rdkit/rdkit';
import { HEART_FAILURE_GUIDED_LESSON } from '../src/data/guidedLessons/heartFailureGuidedLesson';

async function main() {
  const RDKit = await initRDKitModule();
  assert.strictEqual(HEART_FAILURE_GUIDED_LESSON.moduleId, 'heart_failure_mcp2');
  assert.ok(HEART_FAILURE_GUIDED_LESSON.cascadeIntro.stages.length >= 3);
  assert.strictEqual(HEART_FAILURE_GUIDED_LESSON.chapters.length, 5);

  const assertSmilesAndSmarts = (smiles: string, smarts: string | undefined, ctx: string) => {
    const mol = RDKit.get_mol(smiles);
    assert.ok(mol && mol.is_valid(), `Invalid SMILES in ${ctx}: ${smiles}`);
    if (smarts) {
      const qmol = RDKit.get_qmol(smarts);
      assert.ok(qmol && qmol.is_valid(), `Invalid SMARTS in ${ctx}: ${smarts}`);
      const match = JSON.parse(mol.get_substruct_match(qmol) || '{}');
      qmol.delete();
      assert.ok(Array.isArray(match.atoms) && match.atoms.length > 0, `SMARTS "${smarts}" matched 0 atoms in ${ctx}`);
    }
    mol.delete();
  };

  for (const ch of HEART_FAILURE_GUIDED_LESSON.chapters) {
    for (const block of ch.blocks) {
      if (block.type === 'moiety-role') {
        for (const m of block.moieties) assertSmilesAndSmarts(block.smiles, m.smarts, `${ch.id}/${m.id}`);
      } else if (block.type === 'perturbation-lab') {
        for (const s of block.states) assertSmilesAndSmarts(s.smiles, s.highlightSmarts, `${ch.id}/${s.id}`);
      } else if (block.type === 'contrast-check') {
        for (const it of block.items) if (it.smiles) assertSmilesAndSmarts(it.smiles, it.highlightSmarts, `${ch.id}/${it.id}`);
      }
    }
  }
  console.log('✓ Heart Failure guided lesson SMILES/SMARTS verified with RDKit.');
}
main();
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx tests/heartFailureGuidedLesson.test.ts`
Expected: FAIL because `heartFailureGuidedLesson.ts` does not exist yet.

- [ ] **Step 3: Author `src/data/guidedLessons/heartFailureGuidedLesson.ts` and register it in `src/data/guidedLessons/index.ts`**

Author the 5 chapters matching Section 6 (Phase 1) of the spec:
1. `hf-ch1-vasodilators-vericiguat` (`concise-single-drug`): Vericiguat `MoietyRoleBlock` (pyrazolo-pyridine core, diamino-pyrimidinyl, methylcarbamate `N`-glucuronidation + embryo-fetal warning).
2. `hf-ch2-cardiac-glycosides-digoxin` (`full-sar`): Digoxin `MoietyRoleBlock` (glycone PK vs. `cis/trans/cis` U-shape aglycone PD + C17 lactone), `PerturbationLabBlock` (intact `α,β`-unsaturated lactone vs. saturated lactone vs. `-CH=CH-CN` nitrile + `bufadienolide` 6-membered ring + hypokalemia/hyperkalemia competition), and `ContrastCheckBlock` (`trap-picker` with the 6 non-inotropic steroids).
3. `hf-ch3-pde3-milrinone` (`full-sar`): Milrinone `PerturbationLabBlock` (free base vs. lactate salt `preserveCounterion: true`, `pKa 5.25`, `cLogP -0.03`, IV acute `t1/2 ~2h`, renal unchanged clearance).
4. `hf-ch4-autonomic-ivabradine` (`contrast-pair`): `ContrastCheckBlock` (`tradeoff-matrix` comparing Dopamine/Dobutamine catechol-ethylamines vs. Metoprolol/Carvedilol aryl-oxypropanolamines vs. Ivabradine `If` blocker) + Ivabradine `MoietyRoleBlock`.
5. `hf-ch5-raas-entresto` (`contrast-pair`): RAAS cascade anchor + `Sacubitril/Valsartan` `MoietyRoleBlock` & `PerturbationLabBlock` (Sacubitril ester prodrug activation vs. active neprilysin inhibitor + `6:6:18 Na+` co-crystal).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx tsx tests/heartFailureGuidedLesson.test.ts`
Expected: PASS (`✓ Heart Failure guided lesson SMILES/SMARTS verified with RDKit.`).

- [ ] **Step 5: Commit**

```bash
git add src/data/guidedLessons/heartFailureGuidedLesson.ts src/data/guidedLessons/index.ts tests/heartFailureGuidedLesson.test.ts
git commit -m "feat(guided-learning): author flagship Heart Failure guided lesson"
```

---

### Task 4: Adaptive Guided Learning Block Components

**Files:**
- Create: `src/components/guided/CascadeSpineBar.tsx`
- Create: `src/components/guided/MoietyRoleCard.tsx`
- Create: `src/components/guided/PerturbationLabCard.tsx`
- Create: `src/components/guided/ContrastCheckCard.tsx`
- Create: `src/components/guided/RadialMapCard.tsx`
- Test: `tests/guidedLearningBlocks.test.ts`

**Interfaces:**
- Consumes: `CascadeStage`, `MoietyRoleBlock`, `PerturbationLabBlock`, `ContrastCheckBlock`, `RadialMapBlock` (`src/types/guidedLesson.ts`) and `SmilesCanvas` (`src/components/SmilesCanvas.tsx`).
- Produces:
  - `CascadeSpineBar({ clinicalProblem, pathophysiologySummary, stages, activeChapterId, onSelectChapter })`
  - `MoietyRoleCard({ block })` (includes `"All" | "PD" | "PK"` filter pills, multi-color `SmilesCanvas` highlight, passes `preserveCounterion={block.preserveCounterion}`)
  - `PerturbationLabCard({ block })` (segmented state toggles, `SmilesCanvas` with `highlightSmarts` & `preserveCounterion={activeState.preserveCounterion}`, metric tone pills, mechanistic explanation)
  - `ContrastCheckCard({ block })` (`trap-picker` selection + Reveal Check vs. `tradeoff-matrix` aligned comparison)
  - `RadialMapCard({ block })` (hub `SmilesCanvas` + clickable radial branch cards)

- [ ] **Step 1: Write the failing component-rendering test**

```ts
import assert from 'node:assert';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CascadeSpineBar } from '../src/components/guided/CascadeSpineBar';
import { MoietyRoleCard } from '../src/components/guided/MoietyRoleCard';
import { PerturbationLabCard } from '../src/components/guided/PerturbationLabCard';
import { ContrastCheckCard } from '../src/components/guided/ContrastCheckCard';
import { RadialMapCard } from '../src/components/guided/RadialMapCard';
import { HEART_FAILURE_GUIDED_LESSON } from '../src/data/guidedLessons/heartFailureGuidedLesson';

const cascadeHtml = renderToStaticMarkup(
  React.createElement(CascadeSpineBar, {
    clinicalProblem: HEART_FAILURE_GUIDED_LESSON.cascadeIntro.clinicalProblem,
    pathophysiologySummary: HEART_FAILURE_GUIDED_LESSON.cascadeIntro.pathophysiologySummary,
    stages: HEART_FAILURE_GUIDED_LESSON.cascadeIntro.stages,
    activeChapterId: HEART_FAILURE_GUIDED_LESSON.chapters[0].id,
    onSelectChapter: () => {},
  })
);
assert.ok(cascadeHtml.includes(HEART_FAILURE_GUIDED_LESSON.cascadeIntro.stages[0].title));

const digoxinCh = HEART_FAILURE_GUIDED_LESSON.chapters[1];
for (const b of digoxinCh.blocks) {
  if (b.type === 'moiety-role') assert.ok(renderToStaticMarkup(React.createElement(MoietyRoleCard, { block: b })).includes(b.drugName));
  if (b.type === 'perturbation-lab') assert.ok(renderToStaticMarkup(React.createElement(PerturbationLabCard, { block: b })).includes(b.states[0].label));
  if (b.type === 'contrast-check') assert.ok(renderToStaticMarkup(React.createElement(ContrastCheckCard, { block: b })).includes(b.title));
}
const radialHtml = renderToStaticMarkup(
  React.createElement(RadialMapCard, {
    block: {
      type: 'radial-map',
      id: 'r1',
      title: 'Test Radial',
      centerLabel: 'Prototype',
      centerSmiles: 'CCO',
      centerRole: 'Core',
      branches: [{ id: 'b1', arrowLabel: '+Me', targetName: 'Analog', targetSmiles: 'CCCO', effectSummary: 'Longer chain' }],
    },
  })
);
assert.ok(radialHtml.includes('Analog'));
console.log('✓ Guided learning block components SSR-render verified.');
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx tests/guidedLearningBlocks.test.ts`
Expected: FAIL because `src/components/guided/*` files do not exist yet.

- [ ] **Step 3: Implement the 5 block components in `src/components/guided/`**

Follow the Tailwind light/dark styling conventions of `PracticeLabView` / `ReviewDeck`. Ensure `MoietyRoleCard` and `PerturbationLabCard` forward `preserveCounterion` to `SmilesCanvas`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx tsx tests/guidedLearningBlocks.test.ts`
Expected: PASS (`✓ Guided learning block components SSR-render verified.`).

- [ ] **Step 5: Commit**

```bash
git add src/components/guided/ tests/guidedLearningBlocks.test.ts
git commit -m "feat(guided-learning): add adaptive lesson block components"
```

---

### Task 5: `GuidedLearningView` Container & Chapter Progress Persistence

**Files:**
- Create: `src/utils/guidedProgressStorage.ts`
- Create: `src/components/GuidedLearningView.tsx`
- Test: `tests/guidedLearningView.test.ts`

**Interfaces:**
- Consumes: `ReviewModule` (`src/types/reviewModule.ts`), `getGuidedLessonForModule` (`src/data/guidedLessons`), and the 5 components in `src/components/guided/`.
- Produces:
  - `loadCompletedChapters(moduleId: string): string[]` and `toggleCompletedChapter(moduleId: string, chapterId: string): string[]` in `src/utils/guidedProgressStorage.ts` (key `medchem_guided_progress_v1_<moduleId>`, safe against missing/corrupt `localStorage`).
  - `GuidedLearningView({ activeModule, onNavigateToReview, onNavigateToPracticeLab, onOpenIn3DLab })` in `src/components/GuidedLearningView.tsx`, where `onOpenIn3DLab?: (structure: ChemicalStructure) => void` falls back to dispatching `window.dispatchEvent(new CustomEvent('app-open-3d-lab', { detail: { structure, drugName: structure.name } }))`.

- [ ] **Step 1: Write the failing test**

```ts
import assert from 'node:assert';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { loadCompletedChapters, toggleCompletedChapter } from '../src/utils/guidedProgressStorage';
import { GuidedLearningView } from '../src/components/GuidedLearningView';
import { getDefaultHeartFailureModule } from '../src/data/heartFailureModuleData';

// Corrupt localStorage resilience
(globalThis as any).localStorage = {
  getItem: () => '{bad json',
  setItem: () => {},
};
assert.deepStrictEqual(loadCompletedChapters('heart_failure_mcp2'), []);

// Valid toggle persistence
const store: Record<string, string> = {};
(globalThis as any).localStorage = {
  getItem: (k: string) => store[k] ?? null,
  setItem: (k: string, v: string) => { store[k] = v; },
};
assert.deepStrictEqual(toggleCompletedChapter('heart_failure_mcp2', 'hf-ch1'), ['hf-ch1']);
assert.deepStrictEqual(toggleCompletedChapter('heart_failure_mcp2', 'hf-ch1'), []);

const html = renderToStaticMarkup(
  React.createElement(GuidedLearningView, {
    activeModule: getDefaultHeartFailureModule(),
    onNavigateToReview: () => {},
    onNavigateToPracticeLab: () => {},
    onOpenIn3DLab: () => {},
  })
);
assert.ok(html.includes('Heart Failure') || html.includes('Cardiac Glycosides'));
console.log('✓ GuidedLearningView & progress storage verified.');
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx tests/guidedLearningView.test.ts`
Expected: FAIL because `guidedProgressStorage.ts` and `GuidedLearningView.tsx` do not exist yet.

- [ ] **Step 3: Implement `src/utils/guidedProgressStorage.ts` and `src/components/GuidedLearningView.tsx`**

Include: responsive chapter stepper sidebar/pill bar, `"Auto-derived overview"` badge when `!isCurated`, empty-state message when `lesson.chapters.length === 0`, `Previous Chapter` / `Mark Complete & Next` controls, `"Open in 3D Lab"` handoff for matching `prototypeDrugIds`, and end-of-lesson CTAs to `Review Deck` and `Practice Lab`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx tsx tests/guidedLearningView.test.ts`
Expected: PASS (`✓ GuidedLearningView & progress storage verified.`).

- [ ] **Step 5: Commit**

```bash
git add src/utils/guidedProgressStorage.ts src/components/GuidedLearningView.tsx tests/guidedLearningView.test.ts
git commit -m "feat(guided-learning): add GuidedLearningView and chapter progress storage"
```

---

### Task 6: `Navbar`, `App.tsx`, and `Dashboard.tsx` Tab Integration + Exam Mode Guard

**Files:**
- Modify: `src/components/Navbar.tsx:49-50,444-476`
- Modify: `src/App.tsx:83-90,146,951-956,1902-1913`
- Modify: `src/components/Dashboard.tsx:33,240-255,370-380`
- Create: `tests/guidedLearningIntegration.test.ts`

**Interfaces:**
- Consumes: `GuidedLearningView` (`src/components/GuidedLearningView.tsx`) lazy-loaded in `src/App.tsx`.
- Produces: `'guided-learning'` tab in `AppTab`, `NavbarProps['activeTab']`, `DashboardProps['onNavigateToTab']`, and Exam Mode redirect guard.

- [ ] **Step 1: Write the failing integration test**

```ts
import assert from 'node:assert';
import fs from 'node:fs';

const appSrc = fs.readFileSync('src/App.tsx', 'utf-8');
const navbarSrc = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');
const dashSrc = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

assert.ok(appSrc.includes("'guided-learning'"), "App.tsx must include 'guided-learning' in AppTab");
assert.ok(appSrc.includes("activeTab === 'practice-lab' || activeTab === 'guided-learning'"), 'handleStartExam must redirect away from guided-learning');
assert.ok(navbarSrc.includes("onSelectTab('guided-learning')"), 'Navbar must include Guided Learn button');
const dashIdx = navbarSrc.indexOf("onSelectTab('dashboard')");
const guidedIdx = navbarSrc.indexOf("onSelectTab('guided-learning')");
const reviewIdx = navbarSrc.indexOf("onSelectTab('document-review')");
assert.ok(guidedIdx > dashIdx && guidedIdx < reviewIdx, 'Guided Learn must sit between Dashboard and Review Deck');
assert.ok(dashSrc.includes("'guided-learning'"), 'Dashboard must support navigating to guided-learning');
console.log('✓ Guided Learning tab integration & Exam Mode guard verified.');
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx tests/guidedLearningIntegration.test.ts`
Expected: FAIL because `'guided-learning'` is not wired yet.

- [ ] **Step 3: Update `Navbar.tsx`, `App.tsx`, and `Dashboard.tsx`**

1. In `src/components/Navbar.tsx`: add `'guided-learning'` to `activeTab`/`onSelectTab`, and render the **Guided Learn** button (`Compass` icon, `disabled={examStatus === 'active'}`) between `Dashboard` and `Review Deck`.
2. In `src/App.tsx`: add `'guided-learning'` to `AppTab`, lazy-import `GuidedLearningView`, update `handleStartExam` to redirect if `activeTab === 'practice-lab' || activeTab === 'guided-learning'`, and render the `'guided-learning'` tab panel (`hidden` when `examStatus === 'active'`).
3. In `src/components/Dashboard.tsx`: extend `onNavigateToTab` union to include `'guided-learning'` and add a `"Guided Lesson"` quick-action button on module cards.

- [ ] **Step 4: Run all relevant tests, TypeScript check, and production build**

Run: `npx tsx tests/guidedLearningIntegration.test.ts && npx tsx tests/NavbarNavigation.test.ts && npm run lint && npm run build`
Expected: All tests PASS, `tsc --noEmit` exits 0, `vite build` succeeds.

- [ ] **Step 5: Commit**

```bash
git add src/components/Navbar.tsx src/App.tsx src/components/Dashboard.tsx tests/guidedLearningIntegration.test.ts
git commit -m "feat(guided-learning): wire Guided Learn tab into Navbar, App, and Dashboard"
```
