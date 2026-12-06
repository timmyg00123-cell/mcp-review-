# Guided Learning Mechanistic Target-Binding & Ghost-Bond Overlay Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add mechanistic target-binding explanations, ionization/pKa state badges, Exam Trap callouts, and an optional translucent SVG ghost-bond overlay to Guided Learning's `MoietyRoleCard` and `SmilesCanvas`, while fixing duplicate `Clinical impact` text and off-topic `sarNotes` attribution.

**Architecture:** Define `MoietyTargetInteraction` in `guidedLesson.ts`, populate high-yield mechanisms in a synchronous `targetInteractionRegistry.ts`, tighten stopword filtering in `guidedLessonFallback.ts`, deduplicate and render `Mechanism:` / `Exam Trap:` in `MoietyRoleCard.tsx`, and render outward-projected dashed ghost bonds in `SmilesCanvas.tsx` from existing RDKit atom centroids.

**Tech Stack:** TypeScript, React 19, `@rdkit/rdkit`, `tsx` + `node:assert`.

## Global Constraints
- `targetInteractionRegistry.ts` and `buildFallbackGuidedLesson` must remain 100% synchronous.
- Never mutate the underlying SMILES or RDKit molecule to draw ghost bonds; render them in a non-blocking SVG/HTML overlay.
- `npm run test:guided` and `.\node_modules\.bin\tsc --noEmit` (0 errors in `src/` and `tests/`) must pass.

---

### Task 1: Schema, `targetInteractionRegistry.ts`, & `pharmacophoreData.ts` HCTZ Enrichment

**Files:**
- Modify: `src/types/guidedLesson.ts`
- Create: `src/utils/targetInteractionRegistry.ts`
- Modify: `src/utils/pharmacophoreData.ts` (enrich HCTZ `CURATED_PHARMACOPHORES` if needed so `6-Chloro` and `7-Sulfonamide` have mechanistic `purpose` text and valid SMARTS)

- [ ] **Step 1:** Add `TargetInteractionType` and `MoietyTargetInteraction` to `src/types/guidedLesson.ts`, and `targetInteraction?: MoietyTargetInteraction` on `MoietyRoleBlock['moieties'][number]`.
- [ ] **Step 2:** Create `src/utils/targetInteractionRegistry.ts` exporting `findTargetInteraction(structure: ChemicalStructure, moietyLabel: string): MoietyTargetInteraction | undefined` with verified entries for HCTZ, Chlorthalidone, Acetazolamide, Furosemide, Spironolactone, Amiloride, Captopril, Enalaprilat, Losartan, Clopidogrel, Rivaroxaban, Epinephrine, Albuterol, and Ipratropium.
- [ ] **Step 3:** Run `.\node_modules\.bin\tsc --noEmit` (0 errors in `src/`).

---

### Task 2: Tighten `guidedLessonFallback.ts` Attribution & Wire `targetInteraction`

**Files:**
- Modify: `src/utils/guidedLessonFallback.ts`
- Modify: `tests/guidedLessonFallback.test.ts`

- [ ] **Step 1:** Write failing test in `tests/guidedLessonFallback.test.ts` asserting:
  - HCTZ `6-Chloro` does NOT receive `"Long-term antihypertensive efficacy is mediated by reduction of peripheral vascular resistance"` as `whyItMatters`.
  - HCTZ `7-Sulfonamide` and `6-Chloro` receive `targetInteraction` with `partnerLabel` and `examTrap`.
- [ ] **Step 2:** Expand `STOPWORDS` in `src/utils/guidedLessonFallback.ts` with generic clinical/efficacy terms (`efficacy`, `potent`, `potency`, `resistance`, `hypertension`, `antihypertensive`, `diuretic`, `natriuretic`, `therapy`, `therapeutic`, `clinical`, `long-term`, `mediated`, `reduction`, `peripheral`, `vascular`) and attach `targetInteraction: findTargetInteraction(struct, label)` in `buildFallbackGuidedLesson`.
- [ ] **Step 3:** Run `.\node_modules\.bin\tsx tests/guidedLessonFallback.test.ts` (PASS).

---

### Task 3: Ghost-Bond Overlay in `SmilesCanvas.tsx` & Mechanistic `MoietyRoleCard.tsx`

**Files:**
- Modify: `src/components/SmilesCanvas.tsx`
- Modify: `src/components/guided/MoietyRoleCard.tsx`
- Modify: `tests/guidedLearningBlocks.test.ts`

- [ ] **Step 1:** Export pure `computeGhostBondAnchor(leftPct: number, topPct: number)` from `src/components/SmilesCanvas.tsx`, extend `InteractiveRegion` with `targetInteraction?: MoietyTargetInteraction`, add `showTargetBindings?: boolean`, and render the translucent dashed SVG `<line>` + target-partner pill overlay when `showTargetBindings` is true or a region with `targetInteraction` is active/hovered.
- [ ] **Step 2:** Update `src/components/guided/MoietyRoleCard.tsx` to:
  - Omit `"Clinical impact:"` when `clinicalImpact.trim().toLowerCase() === summary.trim().toLowerCase()`.
  - Render compact interaction + ionization badges when `targetInteraction` is present, and expand `Mechanism:` + amber `Exam Trap:` callouts when `isSelected` is true.
  - Add `"Target Binding"` toggle button when at least one moiety has `targetInteraction`, passing `showTargetBindings` and `targetInteraction` to `SmilesCanvas`.
- [ ] **Step 3:** Add tests in `tests/guidedLearningBlocks.test.ts` for deduplicated `Clinical impact`, `Target Binding` toggle, `Mechanism:`/`Exam Trap:` expansion, and `computeGhostBondAnchor`.
- [ ] **Step 4:** Run `npm run test:guided` and `.\node_modules\.bin\tsc --noEmit` (exit 0 on `test:guided`, 0 errors in `src/` and `tests/`).
