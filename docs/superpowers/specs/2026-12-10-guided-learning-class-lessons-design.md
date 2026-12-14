# Guided Learning: Shared Class Lessons with Guess-First Pharmacophore Teaching (Design Spec)

**Date:** 2026-12-10
**Status:** Awaiting user approval
**Approach selected:** C. Hand-authored lessons per drug class, shared across modules, with an upgraded generator as backup

---

## 1. Intent & Why

The user found Guided Learn bland and thin on useful information in most modules. Even the one hand-written lesson (Heart Failure) doesn't teach pharmacophores step by step well enough.

A measurement of all 16 built-in modules (2026-12-10) shows why:

- **15 of 16 lessons are auto-built** by `buildFallbackGuidedLesson` (`src/utils/guidedLessonFallback.ts`). It makes **one chapter per `pharmacologicalClass` label**, and those labels are messy: 249 drugs carry 225 distinct labels. The result is one-drug chapters (Sympatholytics 20 chapters, Exam 4 Master 70, Final Exam 89) and near-duplicate chapters ("Cardioselective Beta-1 Adrenergic Blocker" vs. "Cardioselective Beta-1 Blocker").
- **The pathophysiology "cascade" is fake** in auto-built lessons. Each stage is a class name plus the template line "Targets key pathophysiological pathways managed by X."
- **No exercises.** There are zero perturbation labs outside Heart Failure. Only about a third of moieties carry a `whyItMatters` explanation.
- **The underlying drug facts are generally solid.** The problem is organization and teaching, not errors.

What the user wants each drug class to do (their words, then refined together):

1. Introduce the **intended effect / mechanism of action**: the job the drug is designed to do.
2. Introduce the **prototype and its pharmacophore** as the answer to that job.
3. Explain **how and why the structure is what it is**, piece by piece, with the student **guessing first**.
4. Offer an **expandable explanation of the theory behind the binding**.

## 2. Goals, Non-Goals, Anti-Goals

### Goals
- Every drug class teaches in one consistent order: **Goal → Prototype → Why this shape (guess-first pieces) → Relatives → Transfer check**.
- A class is written **once** and appears in every module that contains its drugs. This includes topic modules, Exam 4 Master and the Final Exam.
- Any class not yet authored still gets a lesson in the **same new format** from an upgraded generator. Nothing regresses while authoring proceeds. Authored lessons are matched by drug, so user-imported modules and user-edited copies of built-in modules also receive authored lessons for any drug they contain. Only unmatched drugs fall to the generator.
- Each module opens with a short, **real** module introduction (the disease problem and why these drug classes exist). It replaces the template cascade.
- The Heart Failure lesson is rewritten into the new format. Its good existing blocks (perturbation labs, contrast checks, comparison tables) are kept.

### Non-Goals
- Scoring, grading, or feeding guesses into Exam Mode or quiz statistics. Guided Learn stays low-stakes.
- Using AI to generate lesson text at runtime or from uploaded documents.
- Hand-authoring lessons for user-imported modules. They get the generator.
- Changing Review Deck, Practice Lab, MedChem Matrix or 3D Lab beyond receiving the existing 3D Lab link event.

### Anti-Goals (failure even if it "works")
- **Template text presented as teaching.** Generated lessons must look visibly different from authored ones (a "basic auto-generated lesson" badge). They must never pretend to be authored.
- **Pixel-hunting.** A guess must never fail because the student missed an atom by a few pixels.
- **Copying copyrighted text.** No textbook passages, tables or figures are reproduced. All explanations are original writing.
- **Leaking exam answers / breaking Exam Mode.** The Guided Learn tab stays disabled during active exams, as today.
- **Losing duplicated content in sync.** The same class must not exist as separately edited copies in multiple modules.

## 3. Constraints
- Must reuse the existing rendering stack: `SmilesCanvas` (RDKit WASM, SMARTS highlighting, `InteractiveRegion` + `onRegionClick`), the existing guided block cards, and the `app-open-3d-lab` window event.
- Must work offline/client-side, like the rest of the app.
- Content sources, in order of authority:
  1. **The course lectures**, as already captured in each module's data (what is taught and tested, and in what order).
  2. **PubChem / RDKit** (and optionally ChEMBL) for checkable numbers: SMILES, pKa, logP, MW.
  3. **Original explanations** written by the author (Claude), with uncertain claims flagged for the user to confirm.
- Exam Mode behavior is unchanged.

## 4. Approaches Considered

| Approach | Summary | Trade-offs | Verdict |
|---|---|---|---|
| **A. Hand-write per module** | New format; every module's lesson written by hand. | Best quality, but Final Exam / Exam 4 Master repeat topic-module classes, so content is written 2–3× and drifts. Imported modules stay bland. | Rejected |
| **B. Upgrade the generator only** | Auto-build guess steps and binding panels from existing registries. | Fast, total coverage, but prompts and hints become templates, which is the same blandness with more clicks. | Rejected |
| **C. Shared class lessons + generator backup** | One hand-written lesson per drug class (~60–80 classes), reused by every module containing that class. The generator emits the same format for unauthored classes and imported modules. | More up-front engineering than A, and authoring remains a long job. No duplication, incremental rollout, no regressions. | **Selected by user** |

## 5. The Learner Experience (decided with the user)

### 5.1 Module opening
A short authored intro per module: the clinical problem, why these drug classes exist, and links to each class chapter. If a module has no authored intro, show the module's own description and a class list. Never show template "pathophysiology" stages.

### 5.2 Class chapter, in order

**1. Goal.** What problem the drug solves, its target, and what happens when the target is hit. Example: "Block β₁ in the heart → ↓ heart rate, ↓ renin release."

**2. Prototype.** The prototype structure, introduced as the answer to the goal, with one sentence naming its pharmacophore.

**3. Why this shape (guess-first).** The pieces of the structure, taught one at a time in this order: **binding (PD) pieces → ADME/half-life (PK) pieces → safety/toxicity pieces** (and prodrug handles where relevant). For each piece:
1. A **question** tied to the goal is shown over the unhighlighted structure. Example: "Propranolol must mimic norepinephrine to bind β₁. Click the part that does this."
2. The student **clicks the structure**. A click anywhere on a group selects the whole group. Clicking any atom belonging to any defined piece counts as choosing that piece.
3. **Right:** the piece highlights and the explanation appears: what it does and why it must be there.
   **Wrong:** feedback names what the clicked group actually is/does ("That's the naphthalene ring, a lipophilic anchor; we'll get to it in piece 3"), plus a hint. Clicking an atom that belongs to no defined piece gets a neutral "that part is scaffold; look for…" hint.
   **After a second miss**, the answer is revealed.
4. **Binding theory (expandable, collapsed by default).** Interaction type (H-bond, ionic, π-stacking, hydrophobic, coordination, covalent, steric) and target partner (e.g. "β₁ Asp113, TM3"). Also *why* it is strong or weak here: charge at pH 7.4 from pKa, H-bond geometry, ring planarity for stacking, desolvation cost. Include one number or equation where it helps (e.g. "pKa 9.5 → ~99% protonated at pH 7.4"). It closes with **"Breaks if…"**: the modification that kills the interaction. Plus a **"See it in 3D"** link via `app-open-3d-lab` when the drug exists in the 3D catalog.

A **"Just show me"** toggle skips guessing and reveals pieces in sequence, for fast review. Guessing is on by default.

**4. Relatives.** Other drugs in the class, each described as *what changed from the prototype* (highlighted on its structure) and *what that change buys*. Example: metoprolol's para-substituent → β₁ selectivity; esmolol's ester → ~9 min half-life.

**5. Transfer check.** A class member the student hasn't walked through is shown unhighlighted, with a prompt like "Find the part that binds β₁." It uses the same guess/hint/reveal mechanics. This tests whether the reasoning carries over to a new drug.

**Optional extra blocks.** A class lesson may append existing block types (perturbation lab, contrast/trap check, comparison table, radial map) where they teach something extra. This is how Heart Failure's existing blocks survive.

### 5.3 Text mockup

```
┌ β-Blockers ─────────────────────────────── authored ✓ ┐
│ 1 GOAL   Block β₁ → ↓HR, ↓renin                        │
│ 2 PROTOTYPE  Propranolol  [structure]                  │
│ 3 WHY THIS SHAPE   piece 2 of 4       [Just show me]   │
│   ? Which part mimics norepinephrine's side chain      │
│     to bind β₁?  (click the structure)                 │
│   ✗ That's the naphthalene ring (lipophilic anchor).   │
│     Hint: look for the OH and the N.                   │
│   ── after correct ──                                  │
│   ✓ Secondary amine + β-OH: anchors to β₁ Asp113       │
│   ▸ Binding theory                                     │
│     Ionic + H-bond · pKa 9.5 → ~99% charged            │
│     Breaks if: N-acylated (no charge)    [See it in 3D]│
│ 4 RELATIVES  Metoprolol: para-group → β₁ selective     │
│ 5 TRANSFER   Find the β₁-binding part of atenolol      │
└────────────────────────────────────────────────────────┘
```

## 6. Architecture

### 6.1 Class lesson format (new, `src/types/classLesson.ts`)

Illustrative shape; the builder may adjust names.

```ts
export interface ClassLesson {
  classId: string;                 // e.g. 'beta_blockers'
  title: string;                   // 'β-Adrenergic Blockers'
  status: 'authored' | 'generated';
  reviewStatus?: 'draft' | 'user-verified';
  goal: { target: string; intendedEffect: string; problemSolved: string };
  prototype: { drugKey: string; name: string; smiles: string; cid?: number; pharmacophoreSummary: string };
  pieces: PharmacophorePiece[];     // ordered PD → PK → TOX/PRODRUG
  relatives: Array<{ drugKey: string; name: string; smiles: string;
                     changedSmarts?: string; whatChanged: string; whatItBuys: string }>;
  transferCheck?: { drugKey: string; name: string; smiles: string; prompt: string;
                    answerSmarts: string; explanation: string; hint: string };
  extraBlocks?: GuidedChapterBlock[];   // reuse existing block types
  flaggedClaims?: string[];              // claims the author is unsure of, for user review
}

export interface PharmacophorePiece {
  id: string;
  label: string;
  roleType: 'PD' | 'PK' | 'PRODRUG' | 'TOXICITY' | 'CORE';
  smarts: string;                   // must match the prototype
  question: string;                 // guess prompt, tied to the goal
  hint: string;
  wrongClickNote: string;           // shown when another piece's group is clicked
  explanation: string;              // what it does
  whyItMustBeThere: string;
  bindingTheory?: {
    interactionType: TargetInteractionType;
    partner: string;
    theory: string;
    keyNumber?: string;
    breaksIf: string;
  };
}
```

### 6.2 Drug-to-class map
A single registry (`src/data/classLessons/drugClassMap.ts`) maps a normalized drug key to a `classId`. Matching follows the existing enantiomer-safe name normalization in `guidedLessonFallback.ts`.

- The map is **keyed by drug, not by the messy `pharmacologicalClass` label**.
- Rule for drawing class boundaries: **one class = drugs that share a pharmacophore and a primary target.** Expect ~60–80 classes for the 249 built-in drugs.
- Drugs with no map entry fall back to label-based grouping. Labels are normalized aggressively so near-duplicates merge.
- **Each drug has exactly one primary class** (author's call). A drug with a second mechanism (carvedilol and labetalol: β + α₁; spironolactone: MR antagonist on a steroid scaffold) appears as a relative in its primary class. Its other class carries an optional `alsoSee: classId[]` cross-link. **Combination products** (e.g. sacubitril/valsartan) map each component to its own class. The combination appears as a relative in both, with its `whatItBuys` explaining the pairing.

### 6.3 Content files
One file per authored class under `src/data/classLessons/`, plus `moduleIntros.ts` for per-module openings. An index exports `CLASS_LESSONS_BY_ID`.

### 6.4 Assembling a module's lesson
`getGuidedLessonForModule(module)` becomes:
1. Collect the module's structures (existing `extractStructures`).
2. Map each drug → `classId`, and group them, preserving first-appearance order.
3. For each class: use the authored `ClassLesson` if one exists, otherwise generate one (6.5).
4. Relatives: show those present in this module first. Others in the class go under a collapsed "Other drugs in this class" section.
5. Prepend the module intro.
6. **Module focus layer (user decision).** The class lesson is shared, but a module may supply an optional `ModuleClassFocus` for any class it teaches from a different angle. Examples: amiodarone in the Thyroid submodule (iodine content, thyroid toxicity), and spironolactone in Corticoids/HPG (steroid scaffold, anti-androgen effects). It contains:
   - `focusNote`: a short "In this module" banner shown above the Goal;
   - `pieceOrder?`: piece ids to bring forward, so the module-relevant pieces come first;
   - `pieceOverrides?`: per-piece `question` / `hint` replacements for this module only;
   - `extraPieces?`: module-only pieces (e.g. the iodine atoms), with the full `PharmacophorePiece` shape;
   - `transferCheckOverride?`.

   Focus layers live in `src/data/classLessons/moduleFocus.ts`, keyed by `moduleId` + `classId`. They are authored only where a module genuinely has a different angle. Assembly applies the focus on top of the shared lesson and never mutates the shared object.
   - Progress stays per class.
   - Module-only extra pieces are tracked per module + class, so finishing amiodarone in Antiarrhythmics doesn't mark the Thyroid-only iodine piece as done.
   - When a module contains only one drug from a class and it isn't the prototype, the full class lesson still shows (prototype first, since it teaches the pharmacophore), with that drug highlighted in Relatives.
7. **Cross-class comparisons** (author's call): blocks that compare several classes are attached to the module intro data as `comparisonSections`, not to any one class. Examples are HF's "β₁-agonists vs β-blockers vs If blocker" contrast matrix and "ACEi vs ARB vs ARNI" table. Each has `afterClassIds: string[]` and renders right after the last of those classes appears in the module. A comparison section renders only if all its classes are present in the module.

### 6.5 Upgraded generator (backup)
It emits a `ClassLesson` with `status: 'generated'` from existing data: `getPharmacophoresForStructure`, `getCorrectedSmarts`, `targetInteractionRegistry`, `prototypeContrastRegistry`.

- The prototype is chosen by the existing prototype contrast registry, otherwise the first drug.
- Questions use plain templated wording. Binding theory appears only where target-interaction data exists.
- No transfer check unless a class has ≥2 drugs with matching SMARTS.
- The UI shows a "basic auto-generated lesson" badge.

### 6.6 UI
- `GuidedLearningView` renders module intro + class chapters.
- New `ClassLessonChapter` component with sub-parts for Goal, Prototype, GuessPiece (built on `SmilesCanvas` `interactiveRegions` + `onRegionClick`), BindingTheoryPanel, Relatives, TransferCheck.
- Clicks on atoms outside any region need a small `SmilesCanvas` addition, e.g. an `onBackgroundAtomClick` or "no region" callback.
- Existing block cards render `extraBlocks`.
- The "Just show me" preference persists in localStorage.

### 6.7 Progress
- Progress is stored **per class**, so a class finished in one module shows as done everywhere it appears. New key: `medchem_guided_progress_v2_`.
- Granularity: per piece revealed + transfer check done; chapter complete = all pieces + transfer.
- Old v1 per-module chapter progress is not migrated (chapter IDs change). Accepted loss (§9).

## 7. Testing & Quality Gates
Added to `npm run test:guided`:
- **Schema test:** every authored class lesson has goal, prototype, ≥1 piece, and non-empty question/hint/explanation for each piece.
- **Chemistry test (RDKit WASM in Node, as existing audits do):**
  - every piece SMARTS parses and matches the prototype;
  - no two pieces cover the identical atom set;
  - `changedSmarts` matches its relative;
  - `answerSmarts` matches the transfer drug.
- **Coverage test:** every drug in all 16 `BUILT_IN_MODULES` resolves to a class (authored or generated), and every module produces ≥1 chapter.
- **Assembly test:** for an authored class with no focus layer, Final Exam and Exam 4 Master chapters render the same lesson content as the topic module. With a focus layer, the shared lesson object is unchanged after assembly, and the focus fields are applied. Focus `extraPieces` SMARTS must match the prototype or the focused drug.
- **Report:** a script prints authored vs. generated class counts per module, to track authoring progress.
- **Content review:** each authored class starts `reviewStatus: 'draft'`, and `flaggedClaims` lists anything the author is unsure of. The user reviews and flips it to `user-verified`.

## 8. Rollout
1. **Phase 1 (engine):** new types, drug-to-class map, assembly, upgraded generator, new UI, progress v2, tests.
2. **Phase 2 (reference content):** rewrite Heart Failure into class lessons. The user reviews these as the quality bar before more authoring.
3. **Phase 3 (authoring):** remaining classes, module by module in curriculum order. Exam 4 Master and Final Exam fill in automatically.

**Scope of the first implementation plan:** Phases 1–2 only, plus the complete drug-to-class map for all built-in drugs. The plan **stops for the user's review** of the Heart Failure lessons. Phase 3 authoring is planned separately afterward, in batches (one module's classes per batch, each batch reviewed by the user).

### 8.1 Amendments for the Phase 3 plan (from the Phase 1–2 final review)

The Phase 3 plan inherits these. They were found in the whole-branch review of Phases 1–2 and deliberately not fixed there.

1. **Combination products are not split per component.** §6.2 requires each component of a combination to map to its own class, but `resolveClassId` returns at most one id and nothing splits "Sacubitril/Valsartan" or "A + B". No built-in module ships a combination record, so there is no effect today; an imported combination lands in a `label_*` chapter. Phase 3: split on `/` and `+` in `resolveDrugKey`, return the first mapped component, surface the rest via `alsoSee`.
2. **Generated class lessons are not actually shared.** `generateClassLesson(classId, structures)` is fed only the current module's drugs, so 16 of 63 generated classes teach different content in different modules (e.g. `statins` is lovastatin in Antihyperlipidemics and atorvastatin in the Final Exam). This breaks §2's "written once, appears everywhere" goal for unauthored classes. Progress is keyed by `classId` and piece ids differ, so there is no false completion. Phase 3: build the generator's structure pool from every built-in occurrence of the class's drugs and cache per `classId`. Each authored class removes one instance anyway.
3. **Before authoring starts, run the validator and the clickability guard over generated chapters**, not just authored ones.
4. **Every authored lesson needs PubChem-pinned structures** for its prototype, relatives and transfer drug (the Phase 1–2 fix wave added this for Heart Failure). Eight structures in Phases 1–2 were wrong, none detectable by molecular weight.

### 8.2 Amendment for Phase 3 (2026-12-13): structure-free lessons

The thrombolytics forced a decision the original spec did not cover: five drugs that
are recombinant or purified proteins. The fix wave removed the stand-in tripeptide
SMILES that had masqueraded as them; the user chose to author the class anyway, in a
deliberately structure-free format rather than leave it to the generator.

- `ClassLesson.structureFree: true` marks a lesson whose target and prototype are
  macromolecules. `prototype.smiles` is empty **by design**; pieces carry no SMARTS;
  a piece's `bindingTheory` is optional (its pieces describe domain architecture and
  catalysis, not a ligand-pocket interaction a bindingTheory block would have to
  fake); the transfer `answerSmarts` is empty for the same reason.
- The chapter keeps the guess-first pedagogy without a canvas: each piece shows its
  question with "answer it in your head, then reveal", a Reveal button, then the
  answer — so "no structure to click" is stated as fact, never papered over.
- The validator exempts structure-free lessons from the SMARTS/piece/transfer match
  rules but keeps everything else: prose completeness, role order (PD → PK →
  TOXICITY/PRODRUG → CORE), drugKey normalisation, alsoSee integrity.
- The authoring contract's clickability rule and its "every PD piece needs
  bindingTheory" rule skip structure-free lessons; the "at least one PD piece, at
  least one relative, a transferCheck, non-empty prose on every piece" rules still
  apply.
- **Nothing may ever be depicted as a small-molecule structure of a protein drug.**
  If a depiction is ever added, it must be an honestly labelled fragment or model,
  named as such wherever it appears (the heparins and bile-acid-sequestrant
  lessons' honest-substitution pattern, in all three places).

## 9. Calls Made by the Author (user should check)
- PD → PK → TOX piece order.
- Reveal after the 2nd miss; "Just show me" toggle exists, guessing on by default.
- Binding theory collapsed by default.
- Generated lessons visibly badged.
- Progress per class, shared across modules; old progress not migrated.
- Relatives in the current module shown first; others collapsed.
- Class boundary rule: shared pharmacophore + primary target.
- One primary class per drug, with `alsoSee` cross-links; combination products split by component.
- Cross-class comparison blocks live at module level, after the classes they compare.
- Authored lessons apply to imported and user-edited modules by drug match.
- First implementation plan = Phases 1–2 + full drug-to-class map, then stop for review.

**Decided by the user:** approach C; the Goal → Prototype → guess-first pieces order; guessing on; expandable binding theory; module focus layer on top of shared lessons.

## 10. Left to the Builder
- Exact component split, styling, animations.
- Precise field names in the types above.
- How wrong-click detection is implemented inside `SmilesCanvas`.
- Generator prototype-selection details beyond the stated rule.
