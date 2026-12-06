# Guided Learning Interactive & Wide-Viewport Upgrade Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the Guided Learning tab into a wide (`max-w-[1600px]`), directly interactive 2D structure workspace where RDKit SVG atoms/bonds respond to hover and click, Approach 1–3 visual interactions work seamlessly, and working structure toolbar actions (Zoom/Compare Lightbox, Clinical Info Dossier, 3D Lab, Copy SMILES) are embedded.

**Architecture:** Extend `SmilesCanvas.tsx` with a pure `mapAtomsAndBondsToRegions` SMARTS hit-mapping layer + hover-priority fix + SVG hotspot centroid overlay; upgrade `MoietyRoleCard`, `PerturbationLabCard`, and `RadialMapCard` to use large `520×360` interactive canvases; widen `<main>` for `'guided-learning'` in `App.tsx` and add a collapsible chapter sidebar + structure lookup in `GuidedLearningView.tsx`.

**Tech Stack:** React 19, TypeScript (`tsc --noEmit`), Vite 8, Tailwind CSS v4, `@rdkit/rdkit` (WASM), `lucide-react`, Node `tsx` test runner.

**Spec:** [docs/superpowers/specs/2026-11-19-guided-learning-interactive-upgrade-design.md](../specs/2026-11-19-guided-learning-interactive-upgrade-design.md)

## Global Constraints

- Preserve all existing `SmilesCanvas` callers (`StructureComparator`, `ChemicalStructureCard`, `ReviewDeck`, `StructuralWorkbenchQuestion`) with zero visual regressions when new optional props are omitted.
- Preserve `max-w-5xl` in `App.tsx` for all non-`'guided-learning'` tabs.
- Preserve `tests/NavbarNavigation.test.ts` and `tests/guidedLearningIntegration.test.ts` passing.
- `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) must pass with zero errors.

## Review Focus

1. **Hover priority in `SmilesCanvas.tsx`:** `hoveredPharmacophore` and `hoveredRegionId` must still highlight even when `activePharmacophores` is non-empty (fixing the early return on line 276). (Pinned in Task 1)
2. **SVG hit-target accuracy & zero crashes under SSR/Node:** `getBBox()` / DOM queries for hotspot centroids must only run inside `useEffect` in browser environments (`typeof document !== 'undefined'`). (Pinned in Task 1)
3. **Working modal integration without breaking SSR:** `StructureLightboxModal` and `ClinicalDossierModal` inside `MoietyRoleCard` must be lazy-loaded and only mounted when opened, so SSR tests (`renderToStaticMarkup`) stay fast and clean. (Pinned in Task 2)
4. **Wide layout scoping:** Widening `<main>` in `App.tsx` must be conditioned strictly on `activeTab === 'guided-learning'`. (Pinned in Task 4)

---

### Task 1: Native RDKit Interactive SVG Layer & Hover Merge Fix (`SmilesCanvas.tsx`)

**Files:**
- Modify: `src/components/SmilesCanvas.tsx`
- Create: `tests/smilesCanvasInteractive.test.ts`

**Interfaces:**
- Produces:
  - `InteractiveRegion` interface exported from `src/components/SmilesCanvas.tsx`: `{ id: string; label: string; smarts: string; color: string; hint?: string }`.
  - `mergeActiveAndHoveredHighlights(...)` and `mapElementClassToRegionId(className: string, atomToRegion: Record<number, string>, bondToRegion: Record<number, string>): string | null` exported pure helpers in `src/components/SmilesCanvas.tsx`.
  - Optional props on `SmilesCanvasProps`: `interactiveRegions`, `activeRegionIds`, `hoveredRegionId`, `onRegionHover`, `onRegionClick`, `showRegionHotspots`.

- [ ] **Step 1: Write the failing test (`tests/smilesCanvasInteractive.test.ts`)**

Test:
1. `mergeActiveAndHoveredHighlights` includes `hoveredPharmacophore` on top even when `activePharmacophoresProp` is non-empty.
2. `mapElementClassToRegionId('bond-3 atom-4 atom-5', { 4: 'lactone' }, { 3: 'lactone' })` returns `'lactone'`, and returns `null` for unmatched atoms/bonds.

- [ ] **Step 2: Run test to verify it fails**
Run: `npx tsx tests/smilesCanvasInteractive.test.ts`

- [ ] **Step 3: Implement in `src/components/SmilesCanvas.tsx`**
1. Export `InteractiveRegion`, `mergeActiveAndHoveredHighlights`, and `mapElementClassToRegionId`.
2. Fix `activePharmacophores` memo to merge `activePharmacophoresProp`, `highlightSmarts`, `interactiveRegions` (filtered to `activeRegionIds` + `hoveredRegionId`), and `hoveredPharmacophore` (always placing hovered item last with higher alpha so it stands out).
3. Inside the RDKit render `useEffect`, match every `interactiveRegion.smarts` against `mol` to populate `atomToRegion` and `bondToRegion` maps (stored in state/ref).
4. Attach delegated `onMouseMove`, `onMouseLeave`, and `onClick` handlers on the SVG wrapper div that walk up from `e.target` to find any element with `atom-N` or `bond-N` class, resolving its `regionId` via `mapElementClassToRegionId` and firing `onRegionHover` / `onRegionClick`.
5. When `showRegionHotspots` is `true` (browser `useEffect`), compute each matched region's bounding centroid from its `atom-N` / `bond-N` SVG elements (`getBBox()` relative to SVG `viewBox`) and render clickable pulsing hotspot buttons right on the molecule with tooltips (`region.hint || region.label`).

- [ ] **Step 4: Run tests & lint**
Run: `npx tsx tests/smilesCanvasInteractive.test.ts`, `npx tsx tests/smilesCanvasCounterion.test.ts`, `npm run lint`

- [ ] **Step 5: Commit**
`git commit -m "feat(smiles): add native RDKit atom/bond interactive regions and fix hover merge"`

---

### Task 2: Approach 1 Upgrade (`MoietyRoleCard.tsx`, `guidedLesson.ts`, `heartFailureGuidedLesson.ts`)

**Files:**
- Modify: `src/types/guidedLesson.ts`
- Modify: `src/data/guidedLessons/heartFailureGuidedLesson.ts`
- Modify: `src/components/guided/MoietyRoleCard.tsx`
- Modify: `tests/guidedLearningBlocks.test.ts`

**Interfaces:**
- `MoietyRoleBlock['moieties'][number]` gains optional `exampleDrugs?: string[]`.
- `MoietyRoleCardProps` gains optional `matchedStructure?: ChemicalStructure`, `comparisonPool?: ChemicalStructure[]`, `onOpenIn3DLab?: (structure: ChemicalStructure) => void`.

- [ ] **Step 1: Update `tests/guidedLearningBlocks.test.ts` to assert `"Show All Highlights"` toggle, `Copy SMILES` action, and `exampleDrugs` rendering**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement**
  1. Add `exampleDrugs?: string[]` to `src/types/guidedLesson.ts` and populate real drug examples across chapters in `src/data/guidedLessons/heartFailureGuidedLesson.ts`.
  2. Update `MoietyRoleCard.tsx`:
     - Clean default state (`selectedIds = []`, `showAllHighlights = false`) with a `"Show All Highlights"` toggle pill alongside `All | PD | PK`.
     - Larger canvas (`width={520} height={360}`, `lg:col-span-6` / `lg:col-span-6`) with `interactiveRegions`, `activeRegionIds`, `hoveredRegionId`, `onRegionHover={setHoveredId}`, `onRegionClick={toggleMoiety}`, and `showRegionHotspots={true}`.
     - Working Structure Action Bar: **Zoom / Compare** (lazy `StructureLightboxModal`), **Clinical Info** (lazy `ClinicalDossierModal` when `matchedStructure` is provided), **3D Lab** button, and **Copy SMILES** button.
     - Render `moiety.exampleDrugs` chips (`"Drugs using this logic:"`) on each moiety card.
- [ ] **Step 4: Run tests & lint**
Run: `npx tsx tests/guidedLearningBlocks.test.ts`, `npx tsx tests/heartFailureGuidedLesson.test.ts`, `npm run lint`
- [ ] **Step 5: Commit**
`git commit -m "feat(guided-learning): make MoietyRoleCard directly clickable with structure toolbar and drug examples"`

---

### Task 3: Approach 2 On-Molecule Prototype Modifier (`PerturbationLabCard.tsx`) & Approach 3 Hub-and-Spoke Radial Map (`RadialMapCard.tsx`)

**Files:**
- Modify: `src/components/guided/PerturbationLabCard.tsx`
- Modify: `src/components/guided/RadialMapCard.tsx`
- Modify: `tests/guidedLearningBlocks.test.ts`

- [ ] **Step 1: Extend `tests/guidedLearningBlocks.test.ts` to assert on-molecule hotspot prompt in `PerturbationLabCard` and SVG hub-and-spoke arrows in `RadialMapCard`**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement**
  1. `PerturbationLabCard.tsx`:
     - Upgrade to wide `lg:col-span-6` / `lg:col-span-6` layout with `SmilesCanvas` `width={520} height={340}`.
     - Build `interactiveRegions` from `activeState.highlightSmarts` with `showRegionHotspots={true}`.
     - Clicking the highlighted group **directly on the molecule** opens an inline **"Modify This Group"** popover right over the canvas (listing all curated modification states with badges & instant swap, plus a quick "Next Modification" cycle button) so students can click the structure itself to morph it in place.
  2. `RadialMapCard.tsx`:
     - Build a true **Montelukast-style hub-and-spoke layout** on desktop (`lg:`): central prototype `SmilesCanvas` card surrounded by radial branch cards arranged on left/right (or 4-quadrant ring) with crisp SVG connector lines + directional arrowheads + pill arrow labels pointing from center hub to each analog, plus an enlarged selected-analog inspection drawer below.
- [ ] **Step 4: Run tests & lint**
Run: `npx tsx tests/guidedLearningBlocks.test.ts`, `npm run lint`
- [ ] **Step 5: Commit**
`git commit -m "feat(guided-learning): add on-molecule prototype modifier and true hub-and-spoke RadialMapCard"`

---

### Task 4: Full-Width Guided Workspace (`App.tsx` & `GuidedLearningView.tsx`)

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/GuidedLearningView.tsx`
- Modify: `tests/guidedLearningView.test.ts`
- Modify: `tests/guidedLearningIntegration.test.ts`

- [ ] **Step 1: Extend `tests/guidedLearningIntegration.test.ts` and `tests/guidedLearningView.test.ts` to verify wide `<main>` width for `'guided-learning'` and collapsible chapter sidebar**
- [ ] **Step 2: Run tests to verify failure**
- [ ] **Step 3: Implement**
  1. `src/App.tsx`: Change `<main className={...}>` so `activeTab === 'guided-learning'` uses `max-w-[1600px] mx-auto px-3 sm:px-6 py-5 flex-1 w-full space-y-5` while all other tabs remain `max-w-5xl mx-auto px-3 sm:px-6 py-6 flex-1 w-full space-y-6`.
  2. `src/components/GuidedLearningView.tsx`:
     - Remove redundant `max-w-7xl` / heavy outer padding so it fills the `1600px` workspace cleanly.
     - Make the desktop chapter sidebar compact (`lg:w-60`) with a collapse/expand button (`Hide Chapters` / `Chapters`) so students can expand the lesson canvas even further.
     - Match `MoietyRoleBlock.drugName` (or chapter `prototypeDrugIds`) against `moduleStructuresById` and pass `matchedStructure`, `comparisonPool`, and `onOpenIn3DLab` into `MoietyRoleCard`.
- [ ] **Step 4: Run full verification suite**
Run all 8 test files + `npm run lint` + `npm run build` and verify exit code 0.
- [ ] **Step 5: Commit**
`git commit -m "feat(guided-learning): widen Guided Learning workspace and wire structure toolbar context"`
