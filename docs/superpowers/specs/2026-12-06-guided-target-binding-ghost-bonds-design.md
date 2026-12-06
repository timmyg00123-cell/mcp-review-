# Guided Learning Mechanistic Target-Binding, Exam Traps & Ghost-Bond Overlay — Design Spec

**Date:** 2026-12-06
**Status:** Approved for Planning

---

## 1. Problem Statement

In the **Guided Learning** tab (`MoietyRoleCard`), many pharmacophore tags currently show generic or duplicated summaries (e.g., `"Strong electron-withdrawing group essential for potent natriuretic and diuretic efficacy"` repeated in both `summary` and `clinicalImpact`) and occasionally receive off-topic `whyItMatters` sentences from `sarNotes` (e.g., `"Long-term antihypertensive efficacy is mediated by reduction of peripheral vascular resistance"` attributed to `6-Chloro Group` on Hydrochlorothiazide).

Students need **mechanistic receptor-binding explanations**, **pKa/ionization state clarity**, **exam-trap alerts** (e.g., Hydrochlorothiazide's neutral C7 `-SO₂NH₂` H-bonding Asn148/226/358 at NCC vs. Carbonic Anhydrase Inhibitors' deprotonated `-SO₂NH⁻` coordinating `Zn²⁺`), and a **2D visual cue** showing how each moiety interacts with its target without altering the underlying 2D chemical structure.

---

## 2. Goals & Non-Goals

### Goals
- Add structured `targetInteraction` metadata (`type`, `partnerLabel`, `ionizationState`, `mechanismSummary`, `examTrap`) to `MoietyRoleBlock['moieties'][number]`.
- Create `src/utils/targetInteractionRegistry.ts` providing verified mechanistic binding & exam-trap entries for high-yield drugs across Renal/Diuretics, Cardiovascular, and Respiratory modules, and enrich HCTZ/Renal entries in `CURATED_PHARMACOPHORES` (`src/utils/pharmacophoreData.ts`).
- Deduplicate `summary` vs. `clinicalImpact` in `MoietyRoleCard.tsx` and tighten `attributeSentencesToMoieties` in `guidedLessonFallback.ts` so generic clinical words don't cause false sentence attribution.
- Add an optional **"Target Binding"** toggle in `MoietyRoleCard.tsx` and a translucent **SVG ghost-bond + target-partner pill** overlay in `SmilesCanvas.tsx` anchored to the matched SMARTS atom centroids.

### Non-Goals
- Mutating the RDKit SMILES or drawing protein residues inside RDKit's WASM SVG.
- Replacing the 3D Lab's `TwoDPocketFallbackView`.

---

## 3. Architecture & Data Flow

### 3.1 Schema & Target-Interaction Registry
1. **`src/types/guidedLesson.ts`**:
   Add optional `targetInteraction` to `MoietyRoleBlock['moieties'][number]`:
   ```ts
   export type TargetInteractionType =
     | 'hydrogen-bond'
     | 'ionic'
     | 'hydrophobic'
     | 'pi-stacking'
     | 'covalent'
     | 'coordination'
     | 'steric-mimic';

   export interface MoietyTargetInteraction {
     type: TargetInteractionType;
     partnerLabel: string;
     ionizationState?: string;
     mechanismSummary: string;
     examTrap?: string;
   }
   ```
2. **`src/utils/targetInteractionRegistry.ts`**:
   - Synchronous lookup `findTargetInteraction(structure: ChemicalStructure, moietyLabel: string): MoietyTargetInteraction | undefined`.
   - Seeded with verified mechanistic entries for:
     - **Renal / Diuretics:** Hydrochlorothiazide (`6-Chloro` → `Cl⁻ pocket (NCC)`, `7-Sulfonamide` → `Asn148 / Asn226 / Asn358` with `Neutral -SO₂NH₂ (pKa ≈ 9.2)` and CAI `Zn²⁺` Exam Trap, `Ring -NH- (N2)` / `Benzothiadiazine Core` → `OAT secretion (pKa ≈ 7.9)`), Chlorthalidone, Acetazolamide (`-SO₂NH⁻ → Zn²⁺`), Furosemide (`-COO⁻` / `Cl⁻` mimic / `5-Sulfonamide`), Spironolactone, Amiloride.
     - **Cardiovascular:** Captopril & Enalaprilat (`Zn²⁺` coordination), Losartan (`Tetrazole` / `AT1 Arg167`), Clopidogrel (`Reactive thiol → P2Y12 Cys97`), Rivaroxaban (`FXa S1/S4`).
     - **Respiratory:** Epinephrine & Albuterol (`Basic amine → Asp113`, `Catechol/Saligenin → Ser203/204/207`), Ipratropium (`Quaternary N⁺ → M3 Asp147`).

### 3.2 Attribution & Deduplication Fixes
1. **`src/utils/guidedLessonFallback.ts`**:
   - Expand `GENERIC_CLINICAL_STOPWORDS` in `attributeSentencesToMoieties` (`efficacy`, `potent`, `potency`, `resistance`, `hypertension`, `antihypertensive`, `diuretic`, `natriuretic`, `therapy`, `therapeutic`, `clinical`, `long-term`, `mediated`, `reduction`, `peripheral`, `vascular`) so general `sarNotes` sentences do not falsely attach to a specific substituent.
   - Populate `targetInteraction: findTargetInteraction(struct, label)` on resolved moieties.
2. **`src/components/guided/MoietyRoleCard.tsx`**:
   - Omit the `"Clinical impact:"` paragraph when `clinicalImpact.trim().toLowerCase() === summary.trim().toLowerCase()`.
   - When `moiety.targetInteraction` is present:
     - Show a compact interaction badge (`partnerLabel` + optional `ionizationState`) on the collapsed card.
     - When `isSelected` is `true`, render **`Mechanism:`** (`mechanismSummary`) and, if present, an amber **`Exam Trap:`** callout (`examTrap`).
   - Add a **"Target Binding"** toggle button next to `Show All Highlights` whenever any moiety in the block has `targetInteraction`, passing `showTargetBindings` to `SmilesCanvas`.

### 3.3 Translucent Ghost-Bond Overlay (`SmilesCanvas.tsx`)
- Extend `InteractiveRegion` with optional `targetInteraction?: { type: TargetInteractionType; partnerLabel: string; ionizationState?: string }`.
- Add optional prop `showTargetBindings?: boolean` (default `false`) to `SmilesCanvasProps`.
- Reuse the existing SVG atom-centroid `hotspots` computation:
  - When `showTargetBindings` is `true`, or when a region with `targetInteraction` is active/hovered, compute an outward vector from `(50%, 50%)` through `(leftPct, topPct)` (clamped within `[8%, 92%]`), and render a translucent `<svg>` overlay with:
    - A dashed `<line strokeDasharray="4 3">` colored by `targetInteraction.type` (cyan = H-bond, blue = coordination, amber = steric-mimic/hydrophobic, fuchsia = ionic, rose = covalent, emerald = pi-stacking).
    - A compact translucent pill at the tip displaying `partnerLabel` (and `ionizationState` if provided).

---

## 4. Verification Plan
1. Unit tests in `tests/guidedLessonFallback.test.ts` verifying:
   - HCTZ `6-Chloro` does NOT receive `"Long-term antihypertensive efficacy..."` as `whyItMatters`.
   - HCTZ `7-Sulfonamide` and `6-Chloro` receive their `targetInteraction` entries (including `examTrap` for CAIs vs. NCC).
2. Component/helper tests in `tests/guidedLearningBlocks.test.ts` verifying:
   - Duplicate `summary` / `clinicalImpact` omits the redundant `"Clinical impact:"` line.
   - `"Target Binding"` toggle renders when `targetInteraction` is present; selected card expands `Mechanism:` and `Exam Trap:`.
   - Pure ghost-bond geometry helper (`computeGhostBondAnchors`) returns clamped outward coordinates for any centroid.
3. Run `npm run test:guided` and `.\node_modules\.bin\tsc --noEmit` (0 errors in `src/` and `tests/`).
