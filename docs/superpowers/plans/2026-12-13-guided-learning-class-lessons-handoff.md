# Guided Learning Class Lessons — Phase 3 Handoff Implementation Plan

> **For agentic workers:** Work the tasks in order, top to bottom, ticking each `- [ ]` as you go. If you have the superpowers skills, use superpowers:executing-plans. Steps use checkbox syntax for tracking.

**Goal:** Close out the Guided Learning class-lesson authoring work. 71 of 72 classes are authored and all gates are green; this plan covers the one blocked class, the cross-lesson inconsistencies that were flagged but not resolved, and the review scaffolding for 518 flagged claims.

**Architecture:** React 19 + TypeScript + Vite medicinal-chemistry study app.
- **Lesson model.** Guided Learn teaches each drug class from one shared `ClassLesson`. A lesson is either authored by hand (`src/data/classLessons/<area>/<name>.ts`) or generated (`src/utils/classLessonGenerator.ts`). Authored lessons are registered by `classId` in `src/data/classLessons/index.ts`.
- **Assembly.** `src/utils/moduleLessonAssembly.ts` turns each module's drugs into chapters. A class authored once is shared by every module that teaches it, which is why 71 classes fill 159 of 160 per-module chapter slots.
- **Structure checks.** RDKit (`@rdkit/rdkit`, WASM) parses SMILES and matches SMARTS, in the browser and in the Node tests alike.
- **Authoring contract.** `tests/classLessonsAuthored.test.ts` enforces the invariants on *every* registered lesson. A new class is covered the moment it is registered; you do not write a per-class test file.

**Tech Stack:** TypeScript, React 19, tsx test scripts using `node:assert`, `@rdkit/rdkit`.

**Spec:** `docs/superpowers/specs/2026-12-10-guided-learning-class-lessons-design.md`. Read it before Task 1. The verification method and its traps are recorded in `docs/superpowers/2026-12-12-residue-verification.md` — read that too, it is short and it will save you from repeating a mistake.

## Where the previous worker stopped

Repo: `y:\Users\Ironi\Downloads\Downloads\mcp-review--main\mcp-review-`. Branch: `main`. Work directly on main. Do not create branches.

Working tree is clean except for `implementation_plan.md`, which is untracked and **must stay untracked** — do not stage, edit or delete it.

Fourteen commits, `c63438d` through `e908e47`, all with gates green:

| Commit | Scope |
|---|---|
| `c63438d` | Authoring-contract test + renin inhibitors |
| `0d14b64` | antihypertensives_2 (3 classes) |
| `450694c` | thyroid submodule (3) |
| `893c5c1` | corticoids submodule (3) |
| `7a9cdbf` | diuretics (5) |
| `c4aa249` | KATP openers, vaptans, neurohypophyseal peptides (3) |
| `9f572de` | antiarrhythmics (5) |
| `db6a231` | vasodilators (4) |
| `4637fb7` | antiplatelets (6) |
| `16ded84` | anticoagulants (4 of 5) |
| `bc693f4` | antihyperlipidemics (7) |
| `708e743` | respiratory (6) |
| `f9d9e42` | sex-steroid receptors (6) |
| `e908e47` | HPG/gonadal enzymes, GnRH, NK3 (6) |

Current state from `npm run report:guided`:

- **71 of 72 unique classes authored.** 15 of 16 modules complete, including `final_exam_mcp2` at 47/47. `anticoagulants_mcp2` is 4/5.
- **518 flagged claims** across the 71 lessons.
- **42 lessons cite at least one PDB entry** by ID. **21 lessons deliberately name no residue** because no co-structure exists for the drug on its target.
- **`focus` is 0 in every module.** The spec allows a module-specific focus layer on top of a shared lesson; none has ever been written. That decision is still open and is Task 5.
- The nine Heart Failure lessons show no inline PDB IDs because their residue verification lives in `docs/superpowers/2026-12-12-residue-verification.md` instead.

## Global Constraints

- **Never write a structure from memory.** Every SMILES must be fetched from PubChem and used verbatim. Seven SMILES written from memory during the previous run were wrong or unverifiable and had to be corrected — formoterol (built by a string `.replace()`, which is indefensible), glycopyrrolate (cyclohexyl where the drug has cyclopentyl), methazolamide and dorzolamide (sulfone misplaced), abiraterone acetate, and an invented cholestyramine CID. If you cannot fetch it, do not assert it.
- **Structures are checked by RDKit canonical-SMILES equality against PubChem connectivity, never by molecular weight.** Earlier on this branch, eight wrong structures were all MW-neutral isomers.
- **Residue claims are verified against UniProt annotations and PDB co-crystal distances, never against a textbook.** Textbooks propagate residue numbers between each other and omit isoform and species, which is exactly the ambiguity these claims are about.
- **Copyright.** Do not copy textbook text, tables or figures. Write explanations in your own words.
- **Git staging.** Commit only files you changed: `git add <paths>`, never `git add -A` or `git add .`.
- **Git history.** No amend, rebase, reset, revert or force operations. No other branches. Do not edit git config, CI or `.claude/`. **Do not push and do not merge.**
- **Commit messages.** Use the `feat(guided):` / `fix(guided):` style in `git log`. Do **not** add a `Co-Authored-By: Claude …` trailer — this work is not Claude's.
- **package.json.** Edit it only to append a new test file to `test:guided`. Prefer extending the existing test files.
- **Dev server.** One may be running on port 3000 for the user. Do not stop it and do not start another on 3000.
- **Gates after every task** — all four must pass, and the first three are exit-code gates:
  - `npm run test:guided` exits 0
  - `npm run test:decks` exits 0
  - `npx tsc --noEmit` exits 0 and prints **no** errors. (An earlier handoff recorded 47 pre-existing errors; they are gone. Do not reintroduce any.)
  - `npm run test:all` prints `124/124 passed, 0 failed.`
- **PubChem access.** PUG REST by curl, at most 5 requests per second.
  - By name: `curl -s -A "research-client" "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/<url-encoded>/property/ConnectivitySMILES,MolecularFormula/JSON"`
  - By CID: swap `name/<x>` for `cid/<CID>`. For a CID alone: `.../name/<x>/cids/JSON`.
  - If a name returns several CIDs, pick the parent compound and say which and why.
- **UniProt / PDB access.**
  - `curl -s "https://rest.uniprot.org/uniprotkb/<ACC>.txt"` then grep `^FT   (BINDING|ACT_SITE|SITE|MOD_RES)`; `.fasta` to confirm residue identity at a position.
  - `curl -s "https://files.rcsb.org/download/<ID>.cif"` for coordinates.
  - Ligand component by name: POST `https://search.rcsb.org/rcsbsearch/v2/query` with `service: text_chem`, `attribute: chem_comp.name`. Entries containing a component: `https://www.ebi.ac.uk/pdbe/api/pdb/compound/in_pdb/<COMP>`.
  - Entry contents: `https://www.ebi.ac.uk/pdbe/api/pdb/entry/molecules/<id>` — always check what protein and what organism before trusting an entry.
- **Report.** Write `.superpowers/sdd/2026-12-10-guided-learning-class-lessons/phase3-handoff-report.md` (gitignored), filling it in as you go: per task, what changed with `file:line`, the RED output where a test was written first, the commit hash, how each structure or residue was verified, anything you declined with evidence, and anything left for the user.

## The authoring contract (read before touching any lesson)

`tests/classLessonsAuthored.test.ts` enforces all of this on every registered lesson. It will catch you; these notes tell you why it is catching you.

1. **Registry key must equal `classId`,** and the `classId` must exist in `CLASS_META` (`src/data/classLessons/drugClassMap.ts`). A lesson filed under the wrong key is silently never shown.
2. **`status: 'authored'`** and **`reviewStatus`** set to `'draft'` or `'user-verified'`.
3. **Piece role order is PD → PK → TOXICITY/PRODRUG → CORE.** This bit the previous worker four times. If a prodrug feature is also the pharmacodynamic warhead once unmasked, label it `PD` and carry the prodrug chemistry in the prose — do not put a `PRODRUG` piece first.
4. **Every piece SMARTS must match the prototype SMILES,** no two pieces may have identical atom sets, and no piece may be unclickable (every atom claimed by a smaller piece).
5. **Every PD piece needs `bindingTheory`** with non-empty `partner`, `theory` and `breaksIf`.
6. **At least one PD piece, at least one relative, and a `transferCheck`.** Each relative needs `whatChanged` and `whatItBuys`; `changedSmarts` must match that relative's SMILES.
7. **Every prose field ≤ 600 characters.** This caught three overlong `transfer.explanation` fields. Trim the prose; do not raise the limit.
8. **`alsoSee` entries must be real `classId`s** and must not point at the lesson itself.
9. **`MODULES_FULLY_AUTHORED`** at the bottom of the test lists modules with no auto-generated chapter left. Adding a module id there before writing its lessons is how you get a meaningful RED.

## Traps catalogue

Every one of these cost real time or produced a wrong claim before being caught. Check each before asserting a residue.

- **Atom names lie; derive connectivity from bond distances.** In the tirofiban structure the atom deposited as `OH` is bonded to two carbons and is a bridging **ether**, not a hydroxyl. In aldosterone and spironolactone the ligand atom names are not steroid numbering at all.
- **Numbering frames differ and are not interconvertible by arithmetic.** ACE's N- and C-domains are internally homologous, so an offset scan finds a spurious `+7` that lands on the wrong domain; the true C-domain offset is `+605`. Renin's `2V0Z` uses pepsin numbering, where UniProt annotates the same aspartates as 104 and 292 of preprorenin. Thrombin and factor Xa use chymotrypsin numbering. COX-1 Ser529 is human; the literature's Ser530 is ovine.
- **Fusion constructs inflate residue numbers.** `9UVY` chain A spans residues 35–699 for a 371-residue V2 receptor, so contacts numbered in the 640s could not be attributed to the receptor and were left unattributed. `6MXT` numbers the β2 receptor with a **+1000 offset** (Asp1113 = Asp113).
- **Use the co-crystal of the drug you are teaching.** Checking neprilysin against the phosphoramidon structure instead of sacubitrilat's makes a correct lesson look wrong.
- **Check the organism and the isoform.** `8FHO` is zebrafish NCC. `6JPB` is rabbit Cav1.1, the skeletal isoform, not the cardiac Cav1.2 the drugs act on. `6MVX` is a bacterial sodium channel.
- **Check what the entry actually contains.** Several promising hits were complexes with the drug's antibody reversal agent (ticagrelor in `5ALB`, dabigatran in `4YHM`), with an unrelated protein (`1OXR` is a phospholipase with aspirin), or with a GFP fusion construct (ranolazine in `8F6P`).
- **RDKit aromatises more than you expect.** Methimazole canonicalises to `Cn1cc[nH]c1=S`, warfarin's coumarin to `oc1=O`, theophylline's xanthine likewise — so aliphatic SMARTS fail. Perchlorate canonicalises with a formally **+3** chlorine and four equivalent `[O-]`.
- **An absence is weaker evidence than a presence, and must be labelled as such.** Four claims in these lessons rest on a contact *not* being made. Each states the resolution of the structure and the alternative it cannot exclude.

## Review Focus

Failure modes most likely to reach a student that no existing test covers. Each names the task that addresses it.

1. **A fabricated structure presented as a drug.** The thrombolytics class currently carries invented tripeptide SMILES. Expected: no student is ever shown a structure that is not the drug. Task 1.
2. **Two lessons in the same project naming different residues for the same contact.** The β2 asparagine is one such case. Expected: the project does not contradict itself. Task 2.
3. **A residue number quoted in the wrong frame.** Expected: every residue claim states its numbering frame, or is traceable to a structure that does. Task 3.
4. **A clinical figure that is simply wrong.** 518 flagged claims include label figures nobody has checked. Expected: the ones a student would carry into an exam are checked. Task 4.
5. **A module that reads oddly because it has no focus layer.** Expected: a decision is recorded either way. Task 5.

---

### Task 1: Thrombolytics — resolve the fabricated structures, then author or formally decline

**Files:**
- Investigate: `src/data/anticoagulantsQuizData.ts:275` is the alteplase record, with the fabricated string in **both** `smiles` and `canonical_smiles`. The other four are nearby. Trace every consumer before changing them — do not assume Guided Learn is the only one.
- Possibly create: `src/data/classLessons/anticoagulants/thrombolytics.ts`
- Modify: `src/data/classLessons/index.ts`, `tests/classLessonsAuthored.test.ts`
- Report: the decision and its evidence

**Interfaces:**
- Consumes: `ClassLesson` from `src/types/classLesson.ts`; the authoring contract above.
- Produces: either a registered `THROMBOLYTICS_LESSON`, or a written decision that the class stays generated.

**The problem.** `anticoagulants_mcp2` is 4/5 because `thrombolytics` was deliberately not authored. Its five drugs — alteplase, reteplase, tenecteplase, streptokinase, urokinase — are recombinant proteins, and the module currently stores **short tripeptides as stand-in SMILES for them**, for example alteplase as `CC(=O)NCC(=O)NC(CC1=CC=C(C=C1)O)C(=O)NC(CC(=O)N)C(=O)O` (Ac-Gly-Tyr-Asn-OH). These are not fragments of the real sequences in any meaningful sense. They are also presumably feeding the flashcards and the generated lesson, so the blast radius is wider than Guided Learn.

- [ ] **Step 1: Find every place those SMILES are stored and consumed.**

Run: `grep -rn "alteplase\|Alteplase" --include=*.ts src/ | head -40`, then trace the structure records. Report the file and line for each, and every component that renders them.

- [ ] **Step 2: Write a failing test that pins the problem**

Extend `tests/anticoagulantsThrombolytics.test.ts`. Assert that no thrombolytic structure record carries a SMILES shorter than, say, 60 heavy atoms while being labelled as the protein drug — or whatever assertion best expresses "this is not the molecule". Paste the RED output into the report verbatim.

- [ ] **Step 3: Run it to confirm it fails**

Run: `npx tsx tests/anticoagulantsThrombolytics.test.ts`
Expected: FAIL, naming the fabricated records.

- [ ] **Step 4: Decide the representation, and do not invent one**

Three defensible options. Pick one, justify it in the report, and **ask the user before implementing if you are not confident** — this is a content-truth decision, not a coding one.
  - **(a) Remove the fake SMILES** and let these drugs render as name-only cards, the way biologics already do elsewhere in the app (see the `notYetWrittenUp` handling in `moduleLessonAssembly.ts` and the pharmacophore-tags-and-biologics design doc).
  - **(b) Keep a structure but label it honestly** as a representative catalytic-domain fragment, only if you can source a real one. `1RTF` is human two-chain tissue plasminogen activator and was verified during this handoff, so it is a real starting point — but a protein chain is not a SMILES, and turning one into a clickable pharmacophore is a separate design problem the spec does not cover. Do not attempt it without asking.
  - **(c) Leave the class generated** and record why, which is what the previous worker did, but fix the fake SMILES regardless.

Precedent for honest substitution exists in two lessons and you should follow it: `heparins` depicts **fondaparinux** for unfractionated heparin and says so in the pharmacophore summary, in a piece and in the transfer check; `bile_acid_sequestrants` depicts cholestyramine's **repeat unit** and says so in the same three places.

- [ ] **Step 5: Implement, and if authoring, register and add the module to `MODULES_FULLY_AUTHORED`**

- [ ] **Step 6: Run the gates**

Run: `npm run test:guided && npm run test:decks && npx tsc --noEmit && npm run test:all`
Expected: all exit 0; `test:all` prints `124/124 passed, 0 failed.` (or a higher denominator if you added a test file).

- [ ] **Step 7: Commit**

```bash
git add src/data/classLessons/anticoagulants/thrombolytics.ts src/data/classLessons/index.ts tests/anticoagulantsThrombolytics.test.ts tests/classLessonsAuthored.test.ts
git commit -F <message file>
```

---

### Task 2: Resolve the flagged cross-lesson inconsistencies

**Files:**
- `src/data/classLessons/respiratory/beta2Agonists.ts`
- `src/data/classLessons/heartFailure/catecholamineInotropes.ts`
- `src/data/classLessons/heartFailure/betaBlockers.ts`
- any other lesson a grep turns up

**Interfaces:** consumes the UniProt and PDB access patterns above; produces corrected residue claims and shortened `flaggedClaims` lists.

These are inconsistencies the previous worker found, flagged, and explicitly did not resolve. They are the highest-value items in the whole review because the project currently contradicts itself.

- [ ] **Step 1: The β2 asparagine.** `beta2_agonists` quotes **Asn312** because that is what was measured in `6MXT` (salmeterol). `catecholamine_inotropes` and `beta_blockers` quote **Asn293** for the β-hydroxyl contact, from UniProt P07550 BINDING annotations. Both are real β2 asparagines. Determine which contacts what, by measuring `6MXT` yourself and re-reading the P07550 features, and make the three lessons agree. Remember the +1000 offset in `6MXT`.

- [ ] **Step 2: The β2 serine cluster.** `catecholamine_inotropes` names Ser203/204/207; `6MXT` measurements implicate Ser203 and Ser207. Confirm which serines the structure actually contacts and reconcile.

- [ ] **Step 3: Grep for any other residue named in two lessons** and check that both state the same number and frame.

Run: `grep -rhno "\(Asp\|Ser\|Asn\|Arg\|Gln\|Thr\|Tyr\|His\|Glu\|Lys\|Phe\|Met\|Cys\|Gly\)[0-9]\{2,4\}" src/data/classLessons/ | sort | uniq -c | sort -rn | head -40`

Then for any residue appearing in more than one lesson, verify the two lessons do not disagree.

- [ ] **Step 4: Update the affected `flaggedClaims`,** removing the ones you have now resolved and leaving a note in the report of what each resolved to.

- [ ] **Step 5: Gates, then commit.**

---

### Task 3: Residue-frame audit

**Files:** all 42 lessons that cite a PDB entry.

Every residue claim in this project should be traceable to a structure and a numbering frame. Most are; the audit is to prove it.

- [ ] **Step 1: Extract every PDB ID cited and confirm it is the entry the lesson describes.**

A script in the report is fine. For each ID: fetch `https://www.ebi.ac.uk/pdbe/api/pdb/entry/molecules/<id>`, confirm the protein, the organism and the ligand match what the lesson claims. The previous worker found four entries that were not what a search suggested; assume there are more.

- [ ] **Step 2: Flag any lesson that names a residue with no cited structure and no "no residue is named" disclaimer.** There should be none, but prove it.

- [ ] **Step 3: Report the table.** No commit needed unless you find and fix an error.

---

### Task 4: Build the flagged-claims review scaffold

**Files:** create `.superpowers/sdd/2026-12-10-guided-learning-class-lessons/flagged-claims-review.md` (gitignored).

518 flagged claims is too many to read linearly. Group them so the user can review by kind, which is how the Heart Failure review was done.

- [ ] **Step 1: Generate the checklist, grouped by claim type, not by class.** Write a tsx script that reads `CLASS_LESSONS_BY_ID` and buckets each claim by regex into at least: structural/residue, species or isoform caveat, congener-stand-in, numbering frame, flat-SMILES/stereochemistry, label-derived clinical figure, trial result from memory, mechanism stated as standard teaching, and deliberate abstention. Emit `- [ ]` items with the class id and the claim text.

- [ ] **Step 2: Close the ones that are objectively checkable and are yours to close.** Anything resolvable from PubChem, UniProt or the PDB is yours: structure identity, residue identity, numbering frame, stereocentre counts. Fix the lesson and delete the claim.

- [ ] **Step 3: Leave clinical judgment to the user.** Half-lives, bioavailabilities, trial results, dosing and adverse-effect incidences are **not** yours to close from memory. Several claims say explicitly "summarised from memory of the trial rather than read from the publication" — that is an honest marker and must stay until someone reads the publication. Do not convert a flagged claim into an unflagged assertion without a source.

- [ ] **Step 4: Report counts** before and after, with the bucket breakdown.

---

### Task 5: Decide the module focus layer

**Files:** `src/data/classLessons/moduleFocus.ts`, the spec.

`focus` is 0 in all 16 modules. The spec defines `ModuleClassFocus` — a per-module banner, piece reordering, piece overrides and extra pieces on top of a shared lesson — and nothing has ever used it.

- [ ] **Step 1: Ask the user to decide,** presenting the trade plainly. Keeping it means up to 160 module-specific focus notes to write on top of 71 lessons. Dropping it means deleting dead configuration and simplifying `moduleLessonAssembly.ts` and the validator's focus branch.

- [ ] **Step 2: If kept,** write one focus as a worked example for a class that appears in several modules with genuinely different emphasis — `beta_blockers` across heart failure, antiarrhythmics and antihypertensives_2 is the obvious candidate — and let the user judge whether it earns its keep.

- [ ] **Step 3: If dropped,** remove the field, the assembly branch and the validator's focus checks, keeping the tests green. `tests/classLessonValidation.test.ts` has focus assertions that would need deleting.

---

### Task 6: The two items only the user can do

Do not attempt these. Report them as outstanding at the end.

- [ ] **Browser check 5 — the RDKit viewer-failure message.** In Chrome DevTools, open Network request blocking, block the pattern `*RDKit_minimal*`, hard-reload `localhost:3000`, then open any Heart Failure chapter in Guided Learn. The guess step should read "The structure viewer couldn't load — use Reveal to read this piece" with a Reveal button (`GuessPieceStep.tsx:217`). The other four checks passed in the user's browser in an earlier session.
- [ ] **The pharmacology content review.** The user reviews the lessons themselves. Task 4 exists to make that tractable.

## Known cosmetic issues (reported, not fixed)

Found during browser testing, none blocking:

- On a revisit, every saved piece is labelled "Answer", including ones the student got right, which previously said "Correct" — the record of what was earned is lost.
- The page scrolls sideways at about 1020 px wide (scrollWidth 1283 vs clientWidth 1013) because the top-bar AI Tutor, PubChem and Colors buttons overflow.
- The aspirin flashcard shows XLOGP as "–"; the value is missing from its data.

## What "done" looks like

- `npm run report:guided` shows 72/72 unique classes and 16/16 modules complete, **or** a written, user-approved decision that `thrombolytics` stays generated.
- No two lessons name different residues for the same contact.
- Every residue claim is traceable to a cited structure, or the lesson says no residue is named.
- The flagged-claims checklist exists, the objectively checkable claims are closed, and the rest are grouped for the user.
- A decision is recorded on the focus layer.
- All four gates green. Nothing pushed, nothing merged.
