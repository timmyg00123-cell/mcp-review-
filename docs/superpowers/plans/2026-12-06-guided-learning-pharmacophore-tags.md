# Guided Learning Interactive Pharmacophore Tags & Prototype Contrast Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Enable interactive, SMARTS-backed pharmacophore tags, "Why It Matters" / `vsPrototype` callouts, and chapter-level prototype contrast blocks across all 16 built-in modules and user-imported modules in the Guided Learning tab.

**Architecture:** Upgrade `buildFallbackGuidedLesson` (`src/utils/guidedLessonFallback.ts`) to deterministically merge module structures, resolve pharmacophores synchronously via `getPharmacophoresForStructure` + `getCorrectedSmarts`, attach `whyItMatters` / `vsPrototype` via a dedicated `prototypeContrastRegistry.ts` and abbreviation-safe sentence matcher, and render them cleanly in `MoietyRoleCard.tsx` + `SmilesCanvas.tsx` with `preserveSmarts` and decoupled paint ordering.

**Tech Stack:** TypeScript, React 19, `@rdkit/rdkit` (WASM), `tsx` + `node:assert` test runner.

## Global Constraints

- `buildFallbackGuidedLesson` MUST remain 100% synchronous with zero RDKit WASM calls.
- Never pass `struct.smiles` as the second (`aiSmarts`) argument to `getCorrectedSmarts(name, '')`.
- Non-SMARTS / conceptual moieties render as static non-clickable `div` cards labeled `"Conceptual / Domain"`.
- Full `whyItMatters` and `vsPrototype` callouts expand strictly when `isSelected` is `true` (not on `showAllHighlights`).
- `tests/guidedLessonFallback.test.ts` must wrap every `rdkit.get_mol` and `rdkit.get_qmol` in `try { ... } finally { qmol?.delete(); mol?.delete(); }`.
- Phase 1 Exit Gate: `npm run test:guided` and `npx tsc --noEmit` 100% green (with `guidedLessonFallback.test.ts` defaulting to the 3 Respiratory modules).
- Phase 2 Exit Gate: `npm run test:guided` and `npx tsc --noEmit` 100% green across all 16 `BUILT_IN_MODULES`.

---

### Task 1: Harden `smartsDictionary.ts` (Negative-Clause Stripping, Alkyl Precision, Respiratory Patterns)

**Files:**
- Modify: `src/utils/smartsDictionary.ts`
- Test: `tests/smartsDictionary.test.ts`

**Interfaces:**
- Produces: `getCorrectedSmarts(name?: string, aiSmarts?: string): string` with negative-clause stripping, tightened `'methyl'` (`'[CH3]'`) and `'ethyl'` (`'[CH2][CH3]'`), and Respiratory/Phase 1 SMARTS patterns.

- [ ] **Step 1: Write failing tests in `tests/smartsDictionary.test.ts`**
  Update lines 33–36 for tightened `[CH3]` / `[CH2][CH3]` and add assertions for negative-clause stripping and Respiratory patterns:
```ts
// Tighten alkyl SMARTS
assert.strictEqual(getCorrectedSmarts('Methyl group', ''), '[CH3]');
assert.strictEqual(getCorrectedSmarts('16-beta-methyl group', ''), '[CH3]');
assert.strictEqual(getCorrectedSmarts('Alpha-methyl substituent', ''), '[CH3]');
assert.strictEqual(getCorrectedSmarts('6α-methyl group', ''), '[CH3]');
assert.strictEqual(getCorrectedSmarts('2-Carbon ethyl linker', ''), '[CH2][CH3]');

// Negative-clause stripping
assert.strictEqual(getCorrectedSmarts('Lack of 17-alpha-OH', ''), '');
assert.strictEqual(getCorrectedSmarts('Absence of catechol hydroxyls', ''), '');
assert.strictEqual(getCorrectedSmarts('Pure eutomer single enantiomer', ''), '');
assert.strictEqual(
  getCorrectedSmarts('4-Carboxybenzyl group (non-biphenyl, non-tetrazole)', ''),
  getCorrectedSmarts('4-Carboxybenzyl group', '')
);
```

- [ ] **Step 2: Run `.\node_modules\.bin\tsx tests/smartsDictionary.test.ts` to verify failure**
  Expected: FAIL on `[CH3]`, `[CH2][CH3]`, and negative-clause assertions.

- [ ] **Step 3: Implement negative-clause stripping, alkyl tightening, and missing Respiratory patterns in `src/utils/smartsDictionary.ts`**
  1. Update `'methyl': '[CH3]'`, `'methyl group': '[CH3]'`, `'ethyl': '[CH2][CH3]'`, `'ethyl group': '[CH2][CH3]'` in `SMARTS_OVERRIDE_DICT`.
  2. Add missing Respiratory & common patterns (e.g., `'saligenin': 'c1ccc(O)c(CO)c1'`, `'3-hydroxymethyl-4-hydroxyphenol': 'c1ccc(O)c(CO)c1'`, `'resorcinol': 'Oc1cccc(O)c1'`, `'formanilide': 'O=CNc1ccccc1'`, `'xanthine': 'O=c1[nH]c(=O)c2[nH]cnc2[nH]1'`, `'cromone': 'O=c1ccoc2ccccc12'`, `'carbostyril': 'O=c1ccc2ccccc2[nH]1'`, `'8-hydroxyquinolin-2(1h)-one': 'O=c1ccc2c(O)cccc2[nH]1'`).
  3. Add helper `stripNegativeClauses(raw: string): string` called at the start of `getCorrectedSmarts`:
     - Strip parenthetical or standalone negative phrases: `/\b(?:non-[a-z0-9-]+|lack(?:ing)?\s+of\s+[^,;()]+|absence\s+of\s+[^,;()]+|without\s+[^,;()]+|free\s+of\s+[^,;()]+|no\s+[a-z0-9-]+\s+(?:group|ring|hydroxyl|moiety|substituent))\b/gi`.
     - Strip non-structural qualifier-only labels (`eutomer`, `enantiomer`, `racemate`, `zwitterionic`, `amphoteric`, `single enantiomer`, `pure eutomer`).
     - If remaining stripped string has no alphanumeric content (or only noise words), return `''`.

- [ ] **Step 4: Run `.\node_modules\.bin\tsx tests/smartsDictionary.test.ts`**
  Expected: PASS.

---

### Task 2: Add `hasCuratedPharmacophores` & Enrich Respiratory Curated Pharmacophores in `pharmacophoreData.ts`

**Files:**
- Modify: `src/utils/pharmacophoreData.ts`
- Modify: `src/utils/knownDrugSmiles.ts` (add missing Phase 1 prototypes: `epinephrine`, `albuterol`, `atropine`, `hydrocortisone`)
- Test: `tests/smartsDictionary.test.ts`

**Interfaces:**
- Produces: `export function hasCuratedPharmacophores(structure: ChemicalStructure): boolean`
- Produces: Curated `CURATED_PHARMACOPHORES` entries for Respiratory prototype/derivative structures (`epinephrine`, `norepinephrine`, `albuterol`, `levalbuterol`, `pirbuterol`, `salmeterol`, `formoterol`, `indacaterol`, `ipratropium`, `tiotropium`, `fluticasone`, `budesonide`, `montelukast`, `theophylline`, `cromolyn`) with neighborhood-anchored SMARTS eliminating atom-set collisions.

- [ ] **Step 1: Add `epinephrine`, `albuterol`, `atropine`, `hydrocortisone` SMILES to `src/utils/knownDrugSmiles.ts`**
  Ensure every Phase 1 prototype parses cleanly in `rdkit.get_mol` (verified automatically by `tests/smartsDictionary.test.ts`).

- [ ] **Step 2: Export `hasCuratedPharmacophores(structure: ChemicalStructure): boolean` in `src/utils/pharmacophoreData.ts`**
  ```ts
  export function hasCuratedPharmacophores(structure: ChemicalStructure): boolean {
    const key = normalizeDrugKey(structure);
    return Boolean(CURATED_PHARMACOPHORES[key]);
  }
  ```

- [ ] **Step 3: Add/enrich `CURATED_PHARMACOPHORES` for Respiratory drugs in `src/utils/pharmacophoreData.ts`**
  For `pirbuterol`, `indacaterol`, `levalbuterol`, `albuterol`, `epinephrine`, `salmeterol`, `formoterol`, `ipratropium`, `tiotropium`, `fluticasone`, `budesonide`, `montelukast`, `theophylline`:
  - Provide distinct neighborhood-anchored SMARTS for every moiety (e.g., for Pirbuterol: `3-Hydroxymethyl` → `'[OX2H][CH2]c1cnccc1O'`, `4-Pyridinol` → `'[OX2H]c1ccncc1CO'`; for Indacaterol: `Carbostyril` → `'O=c1ccc2c(O)cccc2[nH]1'`, `(R)-beta-hydroxyl` → `'[OX2H][CH]([CH2]N)c1'`).
  - Consolidate synonymous labels on `levalbuterol` so there is no duplicate atom-set collision.

- [ ] **Step 4: Run `.\node_modules\.bin\tsx tests/smartsDictionary.test.ts`**
  Expected: PASS.

---

### Task 3: Extend `guidedLesson.ts` Types & Create `prototypeContrastRegistry.ts` (Phase 1 Respiratory)

**Files:**
- Modify: `src/types/guidedLesson.ts`
- Create: `src/utils/prototypeContrastRegistry.ts`

**Interfaces:**
- Produces in `src/types/guidedLesson.ts`:
  ```ts
  whyItMatters?: string;
  vsPrototype?: {
    prototypeName: string;
    difference: string;
  };
  preserveSmarts?: boolean;
  isConceptual?: boolean;
  ```
- Produces in `src/utils/prototypeContrastRegistry.ts`:
  `export interface PrototypeContrastEntry { drugKeys: string[]; prototypeName: string; prototypeSmiles: string; summaryDifference: string; moietyContrasts?: Record<string, { whyItMatters: string; difference?: string }>; attributes?: Array<{ label: string; value: string }>; }`
  `export function findPrototypeContrast(structure: ChemicalStructure): PrototypeContrastEntry | undefined`

- [ ] **Step 1: Update `MoietyRoleBlock` in `src/types/guidedLesson.ts`**
  Add `whyItMatters?`, `vsPrototype?`, `preserveSmarts?`, and `isConceptual?` to `MoietyRoleBlock['moieties'][number]`.

- [ ] **Step 2: Create `src/utils/prototypeContrastRegistry.ts`**
  Populate Phase 1 Respiratory prototype contrasts using `getKnownDrugSmiles`:
  - `albuterol` / `levalbuterol` / `salmeterol` / `formoterol` / `indacaterol` → prototype `Epinephrine` (saligenin/resorcinol/carbostyril/formanilide avoids COMT 3-O-methylation; bulky *N*-tert-butyl or lipophilic tail confers β2-selectivity and oral/long duration).
  - `pirbuterol` → prototype `Albuterol` (pyridine isostere of saligenin ring).
  - `ipratropium` / `tiotropium` → prototype `Atropine` (quaternary ammonium prevents BBB penetration and systemic anticholinergic toxicity).
  - `fluticasone` / `budesonide` / `beclomethasone` / `mometasone` → prototype `Hydrocortisone` (lipophilic 17α/16α esters + C1-C2 double bond + 6α/9α fluorination maximize lung GR affinity and hepatic first-pass inactivation).

- [ ] **Step 3: Run `npx tsc --noEmit`**
  Expected: PASS with 0 errors.

---

### Task 4: Upgrade `guidedLessonFallback.ts` (Merge, SMARTS Resolution, Role Mapping, Sentence Matcher, Contrast Blocks)

**Files:**
- Modify: `src/utils/guidedLessonFallback.ts`
- Test: `tests/guidedLessonFallback.test.ts`

**Interfaces:**
- Consumes: `getPharmacophoresForStructure`, `hasCuratedPharmacophores`, `getCorrectedSmarts`, `isBiologicOrMacromolecule`, `findPrototypeContrast`.
- Produces: `buildFallbackGuidedLesson(module: ReviewModule): GuidedModuleLesson` (100% synchronous) and exported pure helpers `extractStructures`, `attributeSentencesToMoieties`, `mapCategoryToRoleType` for direct unit testing.

- [ ] **Step 1: Write failing unit tests in `tests/guidedLessonFallback.test.ts`**
  Add tests for:
  1. Enantiomer-safe merging: `Albuterol` and `Levalbuterol` with same flat SMILES and distinct names are NOT merged; duplicate entries for the same `id`/`cid` merge preferring chiral SMILES + matching `pubchemMolBlock`.
  2. `mapCategoryToRoleType('stability') === 'PK'`, `'binding' === 'PD'`, `'prodrug' === 'PRODRUG'`, and negating toxicity (`"avoids cardiac toxicity"`) does NOT map to `'TOXICITY'`.
  3. Sentence-to-moiety golden-pair test: `Albuterol` `sarNotes` sentence mentioning `saligenin` and `COMT` attributes to the saligenin moiety (not `N-tert-butyl`), and stopword-only `"ring"` does not falsely match.
  4. Respiratory module audit (when `AUDIT_SCOPE !== 'all'`, defaults to the 3 Respiratory modules; when `AUDIT_SCOPE === 'all'`, audits all 16 `BUILT_IN_MODULES`) enforcing all 7 RDKit WASM rules from the spec.

- [ ] **Step 2: Run `.\node_modules\.bin\tsx tests/guidedLessonFallback.test.ts` to verify failure**
  Expected: FAIL.

- [ ] **Step 3: Implement the upgraded `src/utils/guidedLessonFallback.ts`**
  Implement:
  1. `extractStructures(module)` with canonical merge precedence (`id` → `cid` → normalized `genericName || name` preserving stereoprefixes → `smiles` only when one lacks a name) and atomic `(smiles, pubchemMolBlock)` tie-breaking.
  2. Synchronous `getPharmacophoresForStructure(struct)` + `getCorrectedSmarts(ph.name, '')` resolution with `preserveSmarts: hasCuratedPharmacophores(struct) && Boolean(ph.smarts)`.
  3. `mapCategoryToRoleType(category, name, purpose)` fixing `'stability' -> 'PK'` and guarded `'TOXICITY'`.
  4. Abbreviation-safe sentence splitter + chemical stopword filter + exclusive 1-sentence-to-1-moiety attribution + PK/prodrug fallback gating.
  5. `findPrototypeContrast(struct)` + strict `vsPrototype` eligibility + chapter-level `contrast-check` (`tradeoff-matrix`) and `comparison-table` (50% density threshold across `['route', 'onset', 'duration', 'halfLife', 'elimination']`).

- [ ] **Step 4: Run `.\node_modules\.bin\tsx tests/guidedLessonFallback.test.ts`**
  Expected: PASS for all 3 Respiratory modules!

---

### Task 5: Update `SmilesCanvas.tsx` and `MoietyRoleCard.tsx` + Add `"test:guided"` Gate

**Files:**
- Modify: `src/components/SmilesCanvas.tsx`
- Modify: `src/components/guided/MoietyRoleCard.tsx`
- Modify: `package.json` (add `"test:guided"` script)
- Test: `tests/guidedLearningBlocks.test.ts`, `tests/guidedLearningView.test.ts`

**Interfaces:**
- `InteractiveRegion` & `ResolvedHighlight` in `SmilesCanvas.tsx`: add optional `preserveSmarts?: boolean` and `roleType?: 'PD' | 'PK' | 'PRODRUG' | 'TOXICITY' | 'CORE'`.
- `MoietyRoleCard.tsx`: export `isInteractiveMoiety` and `shouldExpandMoietyDetails` helpers for clean unit testing.

- [ ] **Step 1: Write failing tests in `tests/guidedLearningBlocks.test.ts`**
  Verify:
  - `isInteractiveMoiety({ smarts: undefined }) === false` and `renderToStaticMarkup` renders `"Conceptual / Domain"` inside a `<div>` (not `<button>`).
  - `shouldExpandMoietyDetails({ isSelected: false, showAllHighlights: true }) === false` and `shouldExpandMoietyDetails({ isSelected: true, showAllHighlights: false }) === true`.
  - `whyItMatters` and `vsPrototype` callouts appear when selected.

- [ ] **Step 2: Run `.\node_modules\.bin\tsx tests/guidedLearningBlocks.test.ts` to verify failure**
  Expected: FAIL.

- [ ] **Step 3: Update `src/components/SmilesCanvas.tsx`**
  1. Add `preserveSmarts?: boolean` and `roleType?: string` to `InteractiveRegion` and `ResolvedHighlight`.
  2. Sort `resolvedHighlights` internally before painting so `CORE` paints first, `PD`/`PK`/`PRODRUG`/`TOXICITY` paint on top, and `isHovered` paints last.
  3. Respect `preserveSmarts`: when `true`, try `rawFallbackSmarts` first and fall back to `correctedSmarts` only if `get_qmol` fails or returns 0 matches.

- [ ] **Step 4: Update `src/components/guided/MoietyRoleCard.tsx`**
  1. Pass `preserveSmarts: m.preserveSmarts` and `roleType: m.roleType` in `interactiveRegions`.
  2. Render moieties with empty/undefined `smarts` (or `isConceptual`) as static `<div>` cards with `"Conceptual / Domain"` badge and no color dot or selection ring.
  3. Show compact `vs. <prototypeName>` badge when collapsed; expand full `whyItMatters` and `vsPrototype.difference` callouts strictly when `isSelected` is `true`.

- [ ] **Step 5: Add `"test:guided"` to `package.json`**
  ```json
  "test:guided": "tsx tests/smartsDictionary.test.ts && tsx tests/heartFailureGuidedLesson.test.ts && tsx tests/guidedLessonFallback.test.ts && tsx tests/guidedLearningBlocks.test.ts && tsx tests/guidedLearningView.test.ts"
  ```
  (Note: on Windows npm runs scripts via `cmd.exe` where `&&` is supported.)

- [ ] **Step 6: Run `npm run test:guided` and `npx tsc --noEmit`**
  Expected: **Phase 1 Exit Gate PASS** — 100% green!

---

### Task 6: Phase 2 — Audit & Fix All 16 Built-In Modules + Expand `prototypeContrastRegistry.ts`

**Files:**
- Modify: `src/utils/smartsDictionary.ts`
- Modify: `src/utils/pharmacophoreData.ts`
- Modify: `src/utils/knownDrugSmiles.ts`
- Modify: `src/utils/prototypeContrastRegistry.ts`
- Modify: `tests/guidedLessonFallback.test.ts` (flip default `AUDIT_SCOPE` to all 16 `BUILT_IN_MODULES`)

- [ ] **Step 1: Run `AUDIT_SCOPE=all .\node_modules\.bin\tsx tests/guidedLessonFallback.test.ts`**
  Capture the exact remaining failures across the 13 non-Respiratory modules (invalid SMARTS, 0-atom misses, atom-set collisions, ≥85% over-matches).

- [ ] **Step 2: Fix remaining SMARTS & curated pharmacophores**
  - Fix the 3 invalid SMARTS (e.g. `CC(C)c1` → `CC(C)c1ccccc1` or `CC(C)[c]`).
  - Add neighborhood-anchored SMARTS in `CURATED_PHARMACOPHORES` for positional substituents (`acebutolol`, `celiprolol`, `clevidipine`, `nitroglycerin`, `enalaprilat`, `medroxyprogesterone`, `levonorgestrel`, `desogestrel`, `dimethisterone`, `exemestane`, etc.).
  - Consolidate synonymous moiety labels (`indapamide`, `isosorbide`, `colesevelam`, `lomitapide`, `ethacrynic acid`).
  - Mark legitimate whole-scaffold drugs (`mannitol`, `diazoxide`, `glyoxal`) as `roleType: 'CORE'` or `category: 'stability'`/`CORE`.
  - Add Phase 2 `KNOWN_DRUG_SMILES` (`captopril`, `losartan`, `propranolol`, `furosemide`) and `prototypeContrastRegistry.ts` entries for ACE inhibitors, ARBs, statins, β-blockers, diuretics, P2Y12 inhibitors, and DOACs.

- [ ] **Step 3: Flip `tests/guidedLessonFallback.test.ts` default to all 16 `BUILT_IN_MODULES`**

- [ ] **Step 4: Run `npm run test:guided` and `npx tsc --noEmit`**
  Expected: **Phase 2 Exit Gate PASS** — 100% green across all 16 built-in modules!
