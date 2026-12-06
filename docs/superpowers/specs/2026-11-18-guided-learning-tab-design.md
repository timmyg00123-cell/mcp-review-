# Guided Learning Tab & Curriculum Authoring Design

**Date:** 2026-11-18  
**Status:** Ready for User Approval  
**Approach Selected:** Approach A (Dedicated `GuidedModuleLesson` Schema + Adaptive Block View, with `ReviewModule` Auto-Summary Fallback)
**Immediate Scope:** Phase 1 First (Platform + Flagship Heart Failure Lesson), followed by Phase 2 (Authoring the remaining 10 built-in modules after Phase 1 browser verification)

---

## 1. Intent & Why

The app currently excels at **reference inspection** (`Review Deck`, `MedChem Matrix`, `3D Lab`) and **assessment** (`Practice Lab`, `Exam Mode`), but lacks a **teaching-first guided mode** that walks students through *why* chemical structures behave the way they do before testing them.

Analysis of Dr. Rami A. Al-Horani’s 19-slide *Drugs Used in Heart Failure* deck and ~62-minute lecture recording revealed four consistent pedagogical patterns that any guided learning tab must preserve:

1. **Pathophysiology → Drug Class Spine:** Lectures start from the physiological defect (e.g., Systolic HFrEF weak contractility vs. Diastolic HFpEF stiff filling) and compensatory cascade (SNS + RAAS → tachycardia, vasoconstriction, volume overload, remodeling), mapping each drug class to the exact problem it targets.
2. **Color-Coded PD vs. PK Moiety Split:** Key molecules are dissected visually by domain job—separating **pharmacodynamic (PD)** binding/stereochemical features (e.g., Digoxin's `cis/trans/cis` U-shaped aglycone + C17 lactone) from **pharmacokinetic (PK)** handles (e.g., Digoxin's 3-sugar glycone governing two-compartment distribution and renal clearance; Milrinone's bipyridine lactate salt governing IV water solubility).
3. **"Prove It by Breaking the Molecule" Perturbations:** Core SAR rules are taught via targeted 2-to-3-state comparisons (e.g., saturating Digoxin's C17 lactone → weak activity vs. ring-opening to `-CH=CH-CN` → retains activity; catechol-ethylamine β₁-agonist vs. aryl-oxypropanolamine β-blocker; free base vs. lactate salt; normokalemia vs. hypokalemia/hyperkalemia competition).
4. **Adaptive Depth + Look-Alike Trap Checks:** Single-drug classes (`Vericiguat`, `Ivabradine`) stay concise (mechanism + key ADME/warning), while complex classes include look-alike traps (e.g., identifying why 6 common steroids lack positive inotropic activity due to missing `cis/trans/cis` fusion). Radial maps are reserved strictly for tight congeneric series or metabolism hubs (such as Montelukast-style radial maps).

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Add a dedicated **Guided Learn** (`'guided-learning'`) tab in the top navigation bar, synced to the currently active exam/module switcher.
- Teach pharmacophore and SAR concepts through a structured **Hybrid** flow: module pathophysiology cascade → stepped drug-class chapters → adaptive interactive blocks (*PD/PK Moiety Inspector*, *What-If Perturbation Lab*, *Contrast / Trap Check*, and optional *Radial Analog/Metabolism Map*).
- Reuse existing RDKit WASM SMARTS highlighting (`SmilesCanvas`) and 3D Lab handoff (`app-open-3d-lab`) without duplicating cheminformatics infrastructure.
- Ship **Phase 1** with the complete flagship **Heart Failure (`heart_failure_mcp2`)** guided lesson + automatic fallback summary for unauthored/user-uploaded modules.
- Execute **Phase 2** using the validated schema to author the remaining **10 built-in MCP II review modules** into full guided learning lessons.

### Non-Goals
- Freeform chemical drawing or combinatorial multi-slot R-group synthesis across arbitrary attachment points (out of scope; violates Approach A's curated chemistry guarantee).
- Replacing `Review Deck`, `Practice Lab`, or `3D Lab`.
- Extending `DualSourceIngestionStudio` LLM prompts to auto-generate `GuidedModuleLesson` payloads from uploaded PDFs/videos (can be layered on later using the Phase 1 schema).
- Interactive grading/scoring tied into `Exam Mode` or `QuizSessionProgress` (Guided Learning is a low-stakes study mode; `Exam Mode` disables switching to it, matching `Practice Lab`).

### Anti-Goals
- **Do not** force unrelated drug classes into a Montelukast-style radial prototype map when scaffolds differ.
- **Do not** turn the tab into another static slide viewer or duplicate the existing `MedChem Matrix` table.
- **Do not** break `Exam Mode` drug-name blinding in `Review Deck` or leak exam answers.

---

## 3. Approaches Considered

| Approach | Summary | Tradeoffs | Verdict |
|---|---|---|---|
| **A: Dedicated `GuidedModuleLesson` Schema + Adaptive Block View** | New `'guided-learning'` tab driven by a curated lesson schema (`cascadeIntro`, `chapters[]`, typed interactive blocks) keyed by `moduleId`, with a lightweight fallback derived from `ReviewModule` when unauthored. | Requires authoring lesson files per module, but captures pathophysiology cascades, "broken-molecule" perturbation SMILES, and trap checks cleanly without disturbing quiz logic. | **Selected** |
| **B: Auto-Derived Walkthrough from `ReviewModule`** | Group existing `ReviewModule.structures` by `pharmacologicalClass` with zero new lesson schema. | Fast across all modules, but lacks cascade storytelling, mutated SAR SMILES pairs, and trap checks—feeling like another reference card list. | Rejected |
| **C: Multi-Slot Combinatorial R-Group Sandbox** | Rules engine letting students swap multiple R-groups simultaneously on a scaffold and compute live PK/PD meters. | Great for tight congeneric series, but brittle chemistry rules and unusable for multi-scaffold classes like Heart Failure. | Rejected |

---

## 4. Architecture & Data Model

### 4.1 Tab Integration & Exam Mode Behavior
- **Tab Type (`AppTab`):** Extend `AppTab` in `src/App.tsx` and `Navbar.tsx` to include `'guided-learning'`.
- **Navbar Placement:** Position **Guided Learn** between **Dashboard** and **Review Deck** in the centered segmented tab bar (`Compass` or `GraduationCap` icon) so the natural student flow reads `Dashboard → Guided Learn → Review Deck → Practice Lab → MedChem Matrix → 3D Lab` and preserves `tests/NavbarNavigation.test.ts`'s `document-review → practice-lab → matrix` relative ordering.
- **Mobile Navigation (Builder Call):** Keep `Navbar.tsx`'s existing `hidden md:flex` segmented tab-bar visibility unchanged (no global mobile navbar rewrite), while making `GuidedLearningView` itself and `Dashboard.tsx` module quick-actions responsive on narrow screens.
- **Exam Mode Guard:** Match `practice-lab`: disable the `Guided Learn` tab button (`disabled={examStatus === 'active'}`) while `examStatus === 'active'`, and redirect to `'document-review'` if `handleStartExam` starts while on `'guided-learning'`.
- **Module Sync:** Uses `activeModule` directly. Changing the active module in `Navbar` or `Dashboard` updates `GuidedLearningView` automatically.
- **Dashboard Entry Point:** Add a secondary quick-action ("Guided Lesson") alongside "Review Deck" on module cards in `Dashboard.tsx`.

### 4.2 TypeScript Schema (`src/types/guidedLesson.ts`)
Each curated lesson maps 1-to-1 to a `ReviewModule.id`:

```ts
export interface GuidedModuleLesson {
  moduleId: string; // e.g., 'heart_failure_mcp2'
  title: string;
  subtitle: string;
  authorNote?: string; // e.g., 'Modeled on MCP II Fall 2026 Lecture'
  cascadeIntro: {
    clinicalProblem: string;
    pathophysiologySummary: string;
    stages: CascadeStage[];
  };
  chapters: GuidedChapter[];
}

export interface CascadeStage {
  id: string;
  stepNumber: number;
  title: string; // e.g., 'Low Cardiac Output' -> 'SNS + RAAS Compensation' -> 'Chronic Overload'
  description: string;
  consequences: string[]; // e.g., ['Tachycardia', 'Vasoconstriction', 'Na+ & fluid retention']
  targetChapterIds: string[]; // Clicking highlights/jumps to chapters addressing this stage
}

export interface GuidedChapter {
  id: string;
  title: string; // e.g., '3a) Positive Inotropes: Cardiac Glycosides (Digoxin)'
  drugClassLabel: string;
  learningGoal: string;
  depthMode: 'full-sar' | 'concise-single-drug' | 'contrast-pair';
  addressedStageIds: string[];
  cascadeAnchorNote: string; // 1-2 sentences tying class back to cascade
  prototypeDrugIds: string[]; // Optional links to ChemicalStructure.id in ReviewModule
  moaMechanismSummary: string;
  clinicalTakeaways: string[];
  blocks: GuidedChapterBlock[];
}

export type GuidedChapterBlock =
  | MoietyRoleBlock
  | PerturbationLabBlock
  | ContrastCheckBlock
  | RadialMapBlock;
```

#### Block 1: `MoietyRoleBlock` (Color-Coded PD vs. PK Dissection)
```ts
export interface MoietyRoleBlock {
  type: 'moiety-role';
  id: string;
  title: string;
  drugName: string;
  smiles: string;
  molBlock?: string;
  cid?: number;
  preserveCounterion?: boolean; // Set true when salt form itself is part of the lesson (e.g., Milrinone lactate)
  moieties: Array<{
    id: string;
    label: string;
    roleType: 'PD' | 'PK' | 'PRODRUG' | 'TOXICITY' | 'CORE';
    colorHex: string;
    smarts?: string; // Highlighted via SmilesCanvas
    summary: string; // Plain-language + med-chem role
    clinicalImpact: string;
  }>;
}
```
*Technical Call — `SmilesCanvas` Salt Handling:* `stripSimpleCounterions` in `src/components/SmilesCanvas.tsx` currently strips disconnected fragments like lactate (`CC(O)C(=O)[O-]`). When `preserveCounterion` is `true` (e.g., Milrinone lactate vs. Milrinone free base), `SmilesCanvas` will accept an optional `preserveCounterion?: boolean` prop to skip `stripSimpleCounterions` so both the active drug and counterion render visibly.

#### Block 2: `PerturbationLabBlock` ("What Happens If We Change This?")
```ts
export interface PerturbationLabBlock {
  type: 'perturbation-lab';
  id: string;
  title: string; // e.g., 'Test the C17 Lactone & Ring Fusion Rules'
  prompt: string;
  baselineStateId: string;
  states: Array<{
    id: string;
    label: string; // Toggle button text, e.g. 'Intact α,β-Unsaturated Lactone'
    badge?: string; // e.g. 'Reference', 'SAR Break', 'Hypokalemia'
    category: 'structural' | 'salt-form' | 'physiological';
    smiles: string;
    highlightSmarts?: string;
    highlightColor?: string;
    preserveCounterion?: boolean;
    metrics: Array<{
      label: string; // e.g. 'Target Binding', 'Route', 'Renal Clearance', 'Toxicity Risk'
      value: string; // e.g. 'Active', 'Very Weak (<<<<<)', 'IV Acute (t1/2 ~2h)'
      tone: 'positive' | 'warning' | 'negative' | 'neutral';
    }>;
    explanation: string; // Direct cause-and-effect rationale
  }>;
}
```

#### Block 3: `ContrastCheckBlock` (Compare/Contrast & Look-Alike Trap Checks)
```ts
export interface ContrastCheckBlock {
  type: 'contrast-check';
  id: string;
  title: string;
  mode: 'trap-picker' | 'tradeoff-matrix';
  questionOrPrompt: string;
  items: Array<{
    id: string;
    title: string; // e.g. 'Spironolactone' or 'Dobutamine (β1-Agonist)'
    subtitle?: string;
    smiles?: string;
    highlightSmarts?: string;
    highlightColor?: string;
    verdictLabel: string; // e.g. 'Not Inotropic', '↓ HR + ↑ Survival, ↓ Contractility'
    isTargetMatch?: boolean; // Used by trap-picker interactive check
    rationale: string;
    attributes?: Array<{ label: string; value: string }>; // Used by tradeoff-matrix
  }>;
  revealTakeaway: string;
}
```

#### Block 4: `RadialMapBlock` (Selective Use for Tight Analog Series / Metabolism Hubs)
```ts
export interface RadialMapBlock {
  type: 'radial-map';
  id: string;
  title: string;
  centerLabel: string;
  centerSmiles: string;
  centerRole: string;
  branches: Array<{
    id: string;
    arrowLabel: string; // e.g. 'Esterase (CES1) vs CYP2C19' or '+Phenylpropyl tail'
    targetName: string;
    targetSmiles: string;
    highlightSmarts?: string;
    highlightColor?: string;
    effectSummary: string;
  }>;
}
```

### 4.3 Lesson Registry & Fallback Strategy
- **Registry (`src/data/guidedLessons/index.ts`):** Exports `GUIDED_LESSONS_BY_MODULE_ID: Record<string, GuidedModuleLesson>` and `getGuidedLessonForModule(module: ReviewModule): { lesson: GuidedModuleLesson; isCurated: boolean }`.
- **Fallback Adapter (`src/utils/guidedLessonFallback.ts`):** For any custom-imported or not-yet-authored `ReviewModule`, automatically groups `module.structures` by `pharmacologicalClass` into a clean baseline `GuidedModuleLesson` (`MoietyRoleBlock` derived from existing `pharmacophores` + `pkPdHighlights` + `sarNotes`), marked with a subtle `"Auto-derived overview"` badge.

---

## 5. UI Layout & Interaction (`src/components/GuidedLearningView.tsx`)

1. **Top Cascade Spine Bar:** Compact horizontal stepper showing the module's physiological problem → compensatory cascade → therapeutic targets. Clicking any stage highlights which chapters address it (and lets students jump directly to a chapter).
2. **Chapter Navigator + Progress Bar:** Left sidebar on desktop (collapsible drawer/pill bar on mobile) listing the chapters in lecture order, with a check toggle saved in `localStorage` (`medchem_guided_progress_v1_<moduleId>`) so students track which classes they've mastered.
3. **Adaptive Chapter Stage:**
   - **Header:** Chapter title, depth badge (`Full SAR Lab` / `Focused Drug Spotlight` / `Compare & Contrast`), cascade anchor callout, and quick **"Open in 3D Lab"** pill (when a prototype has a 3D catalog/canonical entry).
   - **Moiety PD/PK Inspector:** Split card with `SmilesCanvas` on the left (supporting multi-select + hover highlight, plus `"Show PD Only" / "Show PK Only" / "Show All"` filter pills) and clickable moiety cards on the right.
   - **What-If Perturbation Lab:** Interactive segmented state selector across curated perturbations; clicking a state updates the structure, highlights the altered region in RDKit, animates the status metric pills, and reveals the mechanistic "Why" box.
   - **Contrast / Trap Check:** In `trap-picker` mode (like Slide 9's 6 steroids), students select which structure(s) satisfy the pharmacophore rule before revealing the explanation; in `tradeoff-matrix` mode (like Catechol-ethylamines vs. Aryl-oxypropanolamines vs. `Ivabradine`), aligned cards compare scaffold similarity, receptor action, route, HR, and contractility side by side.
   - **Radial Map (when included):** Clean SVG/flexbox hub-and-spoke layout around a centered `SmilesCanvas`, where clicking a spoke inspects the modified analog or metabolite.
4. **Bottom Chapter Navigation + Review Handoff:** `Previous Chapter` / `Mark Complete & Next Chapter`, plus at the end of the lesson a clear CTA to open **Review Deck** or **Practice Lab** for that same module.

---

## 6. Two-Phase Delivery Plan & Content Sourcing

### Phase 1 (Immediate Build): Guided Learning Platform + Flagship Heart Failure Lesson
1. Core types (`src/types/guidedLesson.ts`), registry (`src/data/guidedLessons/index.ts`), and fallback generator (`src/utils/guidedLessonFallback.ts`).
2. `SmilesCanvas.tsx` enhancement: optional `preserveCounterion?: boolean` prop.
3. UI components (`GuidedLearningView.tsx` and modular subcomponents for the Cascade Header, `MoietyRoleCard`, `PerturbationLabCard`, `ContrastCheckCard`, and `RadialMapCard`).
4. `Navbar.tsx` + `App.tsx` + `Dashboard.tsx` integration (`'guided-learning'` tab, Exam Mode lock).
5. **Flagship Lesson (`heartFailureGuidedLesson.ts`):** Authored directly from Dr. Al-Horani's 19-slide HF PDF and ~62-minute lecture recording analyzed in this session. Any structures/SMILES/PK values not already present in `src/data/heartFailureModuleData.ts` or `src/data/heartFailureWorkbenchData.ts` (e.g., *Vericiguat*, *bufadienolide* scaffold, the 6 non-inotropic steroids for Slide 9's trap check, *Milrinone lactate*, and *Sacubitril/Valsartan*) are sourced and verified via PubChem + RDKit during implementation:
   - *Cascade Intro:* Systolic HFrEF vs. Diastolic HFpEF → Low CO → SNS + RAAS compensation → Tachycardia, Vasoconstriction, Fluid Retention, Remodeling.
   - *Chapter 1 — Diuretics & Vasodilators (Spotlight on Vericiguat):* Quick class anchor + Vericiguat color-coded moiety dissection (pyrazolo-pyridine, diamino-pyrimidinyl, methylcarbamate), sGC → cGMP mechanism, `N`-glucuronidation, embryo-fetal warning.
   - *Chapter 2 — Cardiac Glycosides (Digoxin):* Glycone (PK, 2-compartment `Vd ~ 450 L`, 80% renal unchanged) vs. Aglycone (`cis/trans/cis` U-shape PD); Perturbation Lab (`Intact α,β-unsaturated C17 lactone` vs. `Saturated lactone` vs. `α,β-unsaturated nitrile -CH=CH-CN` + `Normokalemia vs. Hypokalemia/Hyperkalemia` K⁺ competition); Trap Check (`6 Non-Inotropic Steroids`: Cholesterol, Chenodeoxycholic acid, Spironolactone, Corticosterone, Aldosterone, Estradiol — why none works); Plants (`cardenolides`, 5-ring) vs. Animals (`bufadienolides`, 6-ring).
   - *Chapter 3 — PDE3 Inhibitors (Milrinone):* Bipyridine + lactate salt (`pKa 5.25`, `cLogP -0.03`) perturbation toggle (`Free Base vs. Lactate Salt`), IV acute HF (`t1/2 ~2 h`), unchanged renal elimination (liver vs. renal dysfunction check), cAMP → SR/L-type Ca²⁺ mechanism.
   - *Chapter 4 — β₁-Agonists vs. β-Blockers vs. Funny Channel Blocker (Ivabradine):* Contrast Matrix (`Dopamine`/`Dobutamine` catechol-ethylamines vs. `Metoprolol`/`Carvedilol` aryl-oxypropanolamines vs. `Ivabradine` benzoazepin-2-one), highlighting why β-blockers reduce both HR and contractility whereas `Ivabradine` isolates SA-node `If` current (plus N-demethylation active vs. O-demethylation inactive).
   - *Chapter 5 — RAAS Modifiers & Entresto Supramolecular Complex:* Angiotensinogen → Ang I → Ang II cascade anchor, prototype bridge (`Captopril`, `Losartan`), and `Sacubitril/Valsartan` moiety/prodrug toggle (mono-acidic ester prodrug activation + di-acidic ARB + `6:6:18 Na+` co-crystal).

### Phase 2 (Follow-Up After Phase 1 Browser Verification): Authoring the Remaining 10 Built-In MCP II Review Modules
Since lecture recordings are not needed/provided for the other 10 modules, Phase 2 authors full `GuidedModuleLesson` modules directly from the existing slide-based review modules in `src/data/` (plus any slide decks optionally provided later) and verified PubChem/RDKit medicinal chemistry references across all 3 exams:

- **Exam 1 (`exam_1`):**
  1. `renal_review_mcp2` — Diuretics nephron site, acid/base/neutral ionization, sulfa allergy, loop vs. thiazide vs. CAi vs. osmotic Perturbation Lab + Trap Check.
  2. `respiratory_review_mcp2` — Catecholamine → Salmeterol/Indacaterol/Olodaterol/Pirbuterol Perturbation Lab (COMT resistance + lipophilic exo-site duration) + LAMA/LABA/ICS synergy + Montelukast-style radial metabolism/analog view if applicable.
- **Exam 2 (`exam_2`):**
  3. `antihypertensives_1_mcp2` — Pharmacophore & prototype rules + Thiazide/Benzothiadiazine SAR Perturbation Lab (C6 `-Cl`/`-CF3` potency, 3,4-saturation 10× gain, lipophilic C3 duration).
  4. `antihypertensives_2_mcp2` — Sympatholytics & β-blocker aryloxypropanolamine SAR Perturbation Lab (aromatic ring, chiral secondary alcohol, `para`-substituent β₁ selectivity, α₁/β mixed ligands like Carvedilol/Labetalol).
  5. `antihypertensives_3_mcp2` — 1,4-DHP CCB SAR Perturbation Lab (`1,4-DHP` → inactive oxidized pyridine trap check; `Clevidipine` double-ester ultra-short blood esterase clearance vs. `Amlodipine` basic aminoethoxy long `t1/2`).
  6. `antihypertensives_4_mcp2` — RAAS cascade + `Aliskiren` transition-state mimetic + ACEI Zn²⁺-binding & ester prodrug Perturbation Lab (`Captopril` vs. `Enalaprilat`/`Enalapril` vs. `Fosinopril`) + ARB acid bioisostere contrast (`Losartan` vs. `Valsartan`/`Candesartan`).
  7. `antihyperlipidemics_mcp2` — HMG-CoA transition-state mimic + Fungal lactone prodrug (`Simvastatin`/`Lovastatin`) vs. open-acid synthetic (`Atorvastatin`/`Rosuvastatin`) Perturbation Lab + hepatoselectivity (`cLogP` / OATP1B1) check.
- **Exam 3 (`exam_3`):**
  8. `antiplatelets_mcp2` — Thienopyridine bioactivation/esterase shunt (`Clopidogrel` vs. `Prasugrel` vs. `Ticlopidine` Radial Map + Perturbation Lab), Reversible P2Y₁₂ nucleotide vs. nucleoside (`Cangrelor` IV vs. `Ticagrelor` oral), `Aspirin` irreversible COX-1 acetylation, `Tirofiban` RGD peptidomimetic.
  9. `anticoagulants_mcp2` — Direct Thrombin (`Dabigatran` double prodrug activation Perturbation Lab vs. `Argatroban`) & Factor Xa (`Rivaroxaban`/`Apixaban`), Heparin `D–E–F–G–H` pentasaccharide & `<18 vs. ≥18` saccharide chain-length switch (anti-Xa vs. anti-IIa), `Warfarin` S/R stereochemistry & VKORC1/CYP2C9.
  10. `antiarrhythmics_mcp2` — Vaughan-Williams Classes I–IV AP-phase cascade, `Procainamide` vs. `Lidocaine` amide/ester & N-acetylation Perturbation Lab, `Amiodarone` vs. `Dronedarone` diiodo/methanesulfonamide toxicity/PK toggle, stereochemical pairs.

---

## 7. Verification & Quality Standards

- **Type Safety & Build:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) must pass with zero errors after Phase 1 and after Phase 2.
- **Cheminformatics Validation Script (Builder-Added):** A lightweight Node/Vitest or `tsx` verification script using `@rdkit/rdkit` (or existing validation helpers) checking that every curated `smiles` parses cleanly and every non-empty `smarts` pattern matches at least one atom in its target molecule.
- **Visual/Browser Check:** Verify light & dark themes, mobile responsive layout, `SmilesCanvas` multi-color pharmacophore highlighting, and `Exam Mode` lock behavior.

---

## 8. Left to the Builder

- Exact Tailwind utility styling, spacing, and subtle motion transitions consistent with existing `PracticeLabView` / `ReviewDeck` cards.
- Exact `localStorage` persistence wrapper for chapter completion checkmarks.
- Splitting `GuidedLearningView` into clean subcomponents under `src/components/guided/` (or `src/components/`) and splitting Phase 2 lessons cleanly by exam under `src/data/guidedLessons/`.
