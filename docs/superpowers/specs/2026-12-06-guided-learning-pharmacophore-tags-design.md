# Guided Learning Interactive Pharmacophore Tags & Prototype Contrast — Design Spec

**Date:** 2026-12-06
**Status:** Finalized — Ready for Phase 1 Implementation

---

## 1. Problem Statement

In the **Guided Learning** tab (`src/components/GuidedLearningView.tsx`), only the Heart Failure module (`heart_failure_mcp2`) has a hand-curated lesson (`src/data/guidedLessons/heartFailureGuidedLesson.ts`). All other 15 built-in modules—plus user-imported modules—fall back to `buildFallbackGuidedLesson` (`src/utils/guidedLessonFallback.ts`).

Currently, `buildFallbackGuidedLesson`:
1. Reads only `struct.pharmacophores || []`, ignoring `getPharmacophoresForStructure(struct)` (`src/utils/pharmacophoreData.ts`) and `getCorrectedSmarts(...)` (`src/utils/smartsDictionary.ts`).
2. Reads only the first non-empty structure array (`module.structures` vs. `module.chemicalStructures` vs. `module.pages[].sections[]`), silently dropping structures or richer metadata when duplicates exist across arrays.
3. Maps `stability` to `'CORE'` instead of `'PK'`, hiding stability-related moieties under the `PK` filter pill in `MoietyRoleCard`.
4. Provides no `whyItMatters` or `vsPrototype` context explaining why a structural modification matters (e.g., how **Albuterol**'s saligenin ring avoids **COMT** metabolism compared to **Epinephrine**'s catechol ring).

Because `MoietyRoleCard` (`src/components/guided/MoietyRoleCard.tsx`) only creates clickable 2D `SmilesCanvas` highlights when `moiety.smarts` is non-empty, structures without explicit `pharmacophores[].smarts` render with zero interactive pharmacophore tags.

### Baseline RDKit Audit (16 Built-In Modules, 255 Unique Structures with SMILES)
| Metric | Baseline Count | Root Cause |
| --- | --- | --- |
| `default_core` (`[*;R]`) fallbacks | 0 | — |
| Moieties with no SMARTS | 17 | All 17 are fibrinolytic biologics (Alteplase, Reteplase, Tenecteplase, Streptokinase, Urokinase) |
| Invalid SMARTS (`get_qmol` failed) | 3 | Malformed patterns |
| 0-atom substructure misses | 42 | Includes negative-phrase false hits (e.g., "non-tetrazole" matching tetrazole) and missing dictionary patterns |
| Structures with identical atom-set collisions | 42 | Broad dictionary SMARTS, synonymous moiety labels on the same drug, and negative-phrase hits |
| Over-matching moieties (≥ 85% heavy atoms) | 32 | Bare `'C'` for `'methyl'` in `SMARTS_OVERRIDE_DICT`, whole-molecule SMILES fallback misuse, and a few true whole-scaffold `CORE` drugs |

---

## 2. Goals & Non-Goals

### Goals
- Ensure every small-molecule structure across all 16 built-in modules and user-imported modules displays accurate, interactive, SMARTS-backed pharmacophore tags on `SmilesCanvas` in Guided Learning.
- Surface `whyItMatters` and `vsPrototype` callouts in `MoietyRoleCard` and emit chapter-level `contrast-check` or `comparison-table` blocks for prototype-derivative and multi-drug class chapters.
- Audit and harden `SMARTS_OVERRIDE_DICT` (`src/utils/smartsDictionary.ts`) and `CURATED_PHARMACOPHORES` (`src/utils/pharmacophoreData.ts`) across all 16 built-in modules in two gated phases.
- Enforce 100% built-in module coverage with a deterministic RDKit WASM Node audit wired into `npm run test:guided`.

### Non-Goals
- Rewriting `heartFailureGuidedLesson.ts` or replacing curated lessons with fallback generation.
- Authoring full-length hand-curated `GuidedModuleLesson` files for every built-in module.
- Restyling non-Guided tag components (`PharmacophoreTagList` inside `InteractiveStructureViewer` or `StructureFlashcardCardFace`), which already double as inline purpose-guide chips.

---

## 3. Architecture & Data Flow

### 3.1 Complete Structure Extraction & Deterministic Merging (`src/utils/guidedLessonFallback.ts`)
`extractStructures` collects structures across `module.structures`, `module.chemicalStructures`, and `module.pages[].sections[].structures` / `local_structures`, preserving first-seen `Map` insertion order so generated `chapter_<slug>_<index>` IDs remain backward-compatible with persisted progress in `src/utils/guidedProgressStorage.ts`.

**Canonical Merge Key Precedence (Enantiomer-Safe):**
1. Exact `id` match (when `id` is a real drug slug, not a positional index like `'I'` or `'II'`).
2. Exact numeric `cid` match (when both entries define `cid`).
3. Normalized `genericName || name` match (lowercase, trimmed, stripping punctuation/whitespace while preserving stereoprefixes such as `lev-`, `es-`, `dex-`, `(R)-`, `(S)-`).
4. Normalized `smiles` match only if at least one entry lacks a name. Two entries with distinct non-empty names (e.g., Albuterol vs. Levalbuterol) are never merged by SMILES alone, preventing flat-SMILES racemate/eutomer collisions.

**Field-Level Merge Tie-Breakers:**
- `smiles` + `pubchemMolBlock` (atomic pair):
  - Isomeric/chiral SMILES (contains `@`, `@@`, `/`, or `\`) beats flat SMILES.
  - Free-base SMILES (no `.` counterion fragment) beats salt-form SMILES when chirality is equal.
  - Longer non-empty string breaks remaining ties.
  - `pubchemMolBlock` is taken strictly from the entry whose `smiles` won (even if undefined, letting RDKit generate clean 2D coordinates from the winning chiral SMILES). Inherit the other entry's `pubchemMolBlock` only when `A.smiles === B.smiles`.
- `pharmacophores`: Prefer the array with more SMARTS-backed (or non-empty purpose) entries, breaking ties by array length.
- `keyFunctionalGroups` / `clinicalIndications`: Prefer the non-empty or longer array.
- Scalar text (`sarNotes`, `moa_summary`, `pharmacologicalClass`, `structural_differences`): Prefer the longer non-empty string.
- `pkPdHighlights`: Merge property-by-property (`onset`, `duration`, `halfLife`, `elimination`, `bioactivation`), preserving all non-empty values.

### 3.2 Synchronous Pharmacophore & SMARTS Resolution
Because `GuidedLearningView.tsx` invokes `getGuidedLessonForModule(activeModule)` inside `useMemo`, `buildFallbackGuidedLesson` must remain 100% synchronous with zero RDKit WASM calls.

- **Curated Provenance Helper (`src/utils/pharmacophoreData.ts`):**
  - Export `hasCuratedPharmacophores(struct)` (wrapping the existing `Boolean(CURATED_PHARMACOPHORES[key])` check) without altering the `PharmacophoreGroup` interface or serialization paths.
- **Pharmacophore & SMARTS Resolution (`src/utils/guidedLessonFallback.ts`):**
  - Replace `(struct.pharmacophores || [])` with `getPharmacophoresForStructure(struct)`.
  - Always call `getCorrectedSmarts(ph.name, '')` — never pass `struct.smiles` as the second (`aiSmarts`) argument.
- **Negative-Clause Stripping (`src/utils/smartsDictionary.ts`):**
  - Before keyword matching in `getCorrectedSmarts`, strip negative clauses (`non-\w+`, `lack of ...`, `absence of ...`, `without ...`).
  - If no positive functional group text remains (or only non-structural qualifiers such as `eutomer`, `enantiomer`, `zwitterionic`, `amphoteric`), return `""`.
  - Hybrid labels (e.g., `"4-Carboxybenzyl group (non-biphenyl, non-tetrazole)"`) strip down to `"4-Carboxybenzyl group"` and resolve normally.
- **SMARTS Precedence & `preserveSmarts`:**
  - When `hasCuratedPharmacophores(struct)` is true and `ph.smarts` is non-empty, keep `ph.smarts` verbatim and set `preserveSmarts: true`.
  - For non-curated and user-imported structures, prefer `dictSmarts = getCorrectedSmarts(ph.name, '')` when non-empty (falling back to `ph.smarts` only when non-empty, non-wildcard, and not equal to `struct.smiles`), with `preserveSmarts: false`. This prevents hallucinated LLM SMARTS from shadowing valid dictionary patterns.
- **Role Type Mapping (`mapCategoryToRoleType`):**
  - `'binding'` → `'PD'`
  - `'pk'` | `'solubility'` | `'stability'` → `'PK'`
  - `'prodrug'` → `'PRODRUG'`
  - `'TOXICITY'` → mapped only when the moiety name matches a known toxicophore/structural alert (`toxicophore`, `structural alert`, `reactive metabolite`, `quinone imine`, `epoxide`, `hydrazine`, `michael acceptor`) or a toxicity term appears in `purpose` without a preceding protective/negating verb (`reduces`, `avoids`, `prevents`, `minimizes`, `eliminates`, `lacks`).
  - Fallback → `'CORE'`.

### 3.3 Prototype Contrast & "Why It Matters" Model

**Schema Extension (`src/types/guidedLesson.ts`):**
Extend `MoietyRoleBlock['moieties'][number]` with optional fields:
```ts
whyItMatters?: string;
vsPrototype?: {
  prototypeName: string;
  difference: string;
};
preserveSmarts?: boolean;
```

**Explicit Prototype Registry (`src/utils/prototypeContrastRegistry.ts`):**
- Self-contained registry keyed by normalized drug ID/name/class, backed by `KNOWN_DRUG_SMILES` for prototype SMILES.
- Because `ContrastCheckCard` and `ComparisonTableCard` render strictly from their block props, cross-chapter and absent prototypes render self-contained even when the prototype is not listed in the active module.
- **Strict `vsPrototype` Eligibility:** Generate `vsPrototype` only when the drug matches `prototypeContrastRegistry.ts` or sits in a non-`'General Class'` chapter containing an explicitly flagged `isPrototype: true` drug. Never use "first structure in chapter" on `'General Class'`, and do not use heuristic `target`/`chemicalClass` pairing.
- **Phased Registry Scope:**
  - **Phase 1:** Respiratory (SABA/LABA arylethanolamines → Epinephrine, Pirbuterol → Albuterol, Ipratropium/Tiotropium → Atropine, inhaled corticosteroids → Hydrocortisone).
  - **Phase 2:** High-yield prototype-derivative classes (ACE inhibitors, ARBs, statins, β-blockers, diuretics, P2Y12 inhibitors, DOACs).

**Deterministic Sentence-to-Moiety Attribution (`src/utils/guidedLessonFallback.ts`):**
- **Abbreviation-Safe Splitting:** Protect abbreviations (`vs.`, `e.g.`, `i.e.`, `approx.`, `ca.`) and decimals (`pKa 8.5`, `3.5-fold`) before splitting `sarNotes` / `structural_differences` / `unique_differentiator`.
- **Chemical Stopword Filter:** Exclude generic standalone structural nouns/modifiers (`ring`, `group`, `moiety`, `core`, `scaffold`, `linker`, `spacer`, `substituent`, `position`, `alpha`, `beta`, `para`, `ortho`, `meta`, `primary`, `secondary`, `tertiary`, `ester`, `amide`, `amine`, `acid`, `methyl`, `ethyl`, `hydroxyl`, `carbon`) from single-token scoring so they only contribute inside specific compound tokens (e.g., `saligenin`, `catechol`, `n-tert-butyl`, `tetrazole`).
- **Exclusive Assignment & Tie-Breaking:** Require at least 1 non-stopword token match against normalized moiety label tokens (including parenthetical aliases). Assign each sentence to at most 1 moiety (the highest scorer); if two moieties tie, assign to neither. Unmatched general sentences are omitted from moiety buttons.
- **PK/Prodrug Gating:** Attach `pkPdHighlights` (`elimination`, `bioactivation`, `halfLife`) only to `PK` or `PRODRUG` moieties that did not already receive a specific sentence match, at most once per structure.

**Chapter-Level Contrast Block Selection:**
- **Prototype + 1 derivative (2 drugs):** Emit a `contrast-check` block (`mode: 'tradeoff-matrix'`) comparing prototype and derivative side-by-side with 2D structures and key PK/PD deltas.
- **Prototype + 2 or more derivatives (3+ drugs), or multi-drug non-prototype class chapters:** Emit a `comparison-table` block if at least 2 structured columns from `['route', 'onset', 'duration', 'halfLife', 'elimination']` are populated for at least 50% of chapter drugs.
  - Include only columns meeting the 50% density threshold; render `'—'` for individual missing cells.
  - Populate cells strictly from `route` and `pkPdHighlights` (first clause, capped at 60 characters); place the 1-sentence structural explanation in `block.takeaway` or `cell.structureReason` rather than raw `sarNotes`.
  - If density is below threshold and a prototype exists, fall back to `contrast-check` (`tradeoff-matrix`).

### 3.4 UI & Canvas Rendering

**`MoietyRoleCard.tsx`:**
- **Non-SMARTS / Conceptual Moieties:** Render moieties with empty/undefined `smarts` (biologic domains or purely negative/conceptual SAR notes) as static non-clickable `div` cards without hover/selection ring styles or 2D color dots, labeled `"Conceptual / Domain"`.
- **Controlled Vertical Density:**
  - Keep `moiety.summary` always visible.
  - Show a compact `vs. Prototype` badge when collapsed.
  - Expand full `whyItMatters` and `vsPrototype` callouts strictly when `isSelected` is true — not on `showAllHighlights` (which controls `SmilesCanvas` atom colors only).
- **Filter Pills & Pedagogical Ordering:**
  - Keep `filteredMoieties` rendered in pedagogical order (`PD`/`PK`/`PRODRUG`/`TOXICITY` above `CORE`).
  - Keep existing `selectedIds` intersection with `visibleIds` so hiding a selected moiety clears its highlight cleanly without jumping selection.

**`SmilesCanvas.tsx`:**
- **Decoupled Paint Order:** Sort rendered highlight regions internally so `CORE` scaffolds paint first, specific `PD`/`PK`/`PRODRUG`/`TOXICITY` substituents paint on top, and `hoveredRegionId` paints last — preventing core scaffolds from overwriting shared attachment-carbon colors without altering UI button order.
- **`preserveSmarts` Flag:** Add optional `preserveSmarts?: boolean` (default `false`) to `InteractiveRegion` and `ResolvedHighlight`.
  - When `false` (all existing non-Guided callers and uncurated fallback moieties), keep existing `correctedSmarts || rawFallbackSmarts` behavior.
  - When `true` (curated moieties from `MoietyRoleCard`), attempt `rawFallbackSmarts` first and fall back to `correctedSmarts` only if `get_qmol` fails or returns 0 matches.

---

## 4. SMARTS & Curated Pharmacophore Audit

- **`src/utils/smartsDictionary.ts`:**
  - Implement negative-clause stripping before keyword lookup.
  - Tighten `'methyl'` from `'C'` to `'[CH3]'` and `'ethyl'` to `'[CH2][CH3]'`.
  - Add missing specialty group patterns (saligenin/hydroxymethylphenol, resorcinol, formanilide, xanthine, cromone, leukotriene antagonist scaffolds, inhaled corticosteroid esters).
- **`src/utils/pharmacophoreData.ts`:**
  - Author neighborhood-anchored SMARTS in `CURATED_PHARMACOPHORES` for positional substituents on poly-methyl and multi-ester drugs (e.g., steroid 6α-methyl vs. C18/C19, clevidipine C3 vs. C5 esters, acebutolol ortho-acetyl vs. para-butyramide).
  - Consolidate synonymous overlapping moiety labels on the same drug (e.g., Indapamide, Levalbuterol, Isosorbide).
  - Enrich curated entries with verified `whyItMatters` and `vsPrototype` metadata.

---

## 5. Phased Rollout & Verification Plan

### Single Regression Gate (`package.json`)
Add a `"test:guided"` script executing all five standalone `tsx` + `node:assert` suites sequentially:
1. `tests/smartsDictionary.test.ts` (including negative-clause stripping and `getCorrectedSmarts('6α-methyl group', '')`)
2. `tests/heartFailureGuidedLesson.test.ts` (confirming zero regressions on curated lessons)
3. `tests/guidedLessonFallback.test.ts` (RDKit WASM audit + sentence-matcher golden-pair tests + merge tie-breaker tests)
4. `tests/guidedLearningBlocks.test.ts` (`isInteractiveMoiety` / `shouldExpandMoietyDetails` helpers + `renderToStaticMarkup` checks for conceptual `div` vs. interactive `button` and collapsed vs. expanded callouts)
5. `tests/guidedLearningView.test.ts`

### Strict RDKit WASM Audit Rules (`tests/guidedLessonFallback.test.ts`)
Wrap every `rdkit.get_mol` and `rdkit.get_qmol` call in `try { ... } finally { qmol?.delete(); mol?.delete(); }`. Skip small-molecule SMARTS assertions on biologics via `isBiologicOrMacromolecule` / `isFibrinolyticBiologic`. For every audited small-molecule structure, assert:
1. **No Fallback Wildcards:** `moiety.id !== 'default_core'`, `!moiety.id.startsWith('default_')`, and `moiety.smarts !== '[*;R]'`.
2. **No Unflagged Missing SMARTS:** `smarts: undefined` is permitted only when `isConceptual: true` or when negative-clause stripping leaves no positive functional group text.
3. **Full Substructure Validity & Minimum Floor:** Every moiety claiming a `smarts` parses cleanly via `rdkit.get_qmol` and returns at least 1 substructure match; every small molecule resolves at least 1 genuine SMARTS moiety (and at least 2 when `keyFunctionalGroups.length` or `pharmacophores.length` is at least 2).
4. **Atom-Set Uniqueness:** The sorted union of matched atom indices must be distinct across all moieties on the same drug.
5. **Coverage Ceiling:** Non-`CORE` moieties on multi-moiety drugs must match less than 85% of the molecule's heavy atoms.
6. **Singular-Locant Cap:** Moieties specifying a singular positional locant (`6α-`, `17α-`, `C20-`, `3-`, `5-`, `ortho-`, `para-`, excluding plural labels) must match at most 1 distinct sorted atom-index set (at most 2 for explicit tautomers), deduplicating symmetry permutations.
7. **Prototype SMILES Validity:** Every `prototypeContrastRegistry` prototype SMILES and every generated `ContrastCheckBlock.items[].smiles` parses cleanly via `rdkit.get_mol`.

### Phase Gates
- **Phase 1 Exit Gate (Engine + UI + Respiratory):** Implement `smartsDictionary.ts`, `pharmacophoreData.ts` (Respiratory + `hasCuratedPharmacophores`), `prototypeContrastRegistry.ts` (Respiratory), `guidedLesson.ts`, `guidedLessonFallback.ts`, `SmilesCanvas.tsx`, `MoietyRoleCard.tsx`, and `"test:guided"`. `tests/guidedLessonFallback.test.ts` defaults to the 3 Respiratory modules (with `AUDIT_SCOPE=all` available for full inspection). Exit requires 100% green `npm run test:guided` and `npx tsc --noEmit`.
- **Phase 2 Exit Gate (All 16 Built-In Modules):** Resolve all remaining invalid SMARTS, 0-atom misses, atom-set collisions, and ≥ 85% over-matches across the remaining 13 built-in modules; expand `prototypeContrastRegistry.ts` to priority drug classes; flip `tests/guidedLessonFallback.test.ts` default to all 16 `BUILT_IN_MODULES`; pass `npm run test:guided` and `npx tsc --noEmit` with zero regressions.
