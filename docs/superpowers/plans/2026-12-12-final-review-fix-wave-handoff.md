# Final-Review Fix Wave (Handoff) Implementation Plan

> **For agentic workers:** If you have the superpowers skills, use superpowers:executing-plans. Otherwise work the tasks in order, top to bottom, ticking each `- [ ]` as you go. Steps use checkbox syntax for tracking.

**Goal:** Finish the fixes from the whole-branch review of the Guided Learning class-lesson work, so the branch can be re-reviewed and merged.

**Architecture:** This is a React 19 + TypeScript + Vite medicinal-chemistry study app.
- **Lesson model.** Guided Learn teaches each drug class from one shared `ClassLesson`. A lesson is either authored by hand (`src/data/classLessons/`) or generated (`src/utils/classLessonGenerator.ts`).
- **Assembly.** `src/utils/moduleLessonAssembly.ts` turns each module's drugs into chapters.
- **Structure checks.** RDKit (`@rdkit/rdkit`, WASM) parses SMILES and matches SMARTS, both in the browser and in the Node tests.

**Tech Stack:** TypeScript, React 19, tsx test scripts using `node:assert`, `@rdkit/rdkit`.

**Spec:** `docs/superpowers/specs/2026-12-10-guided-learning-class-lessons-design.md`. Also read the original fix brief, `.superpowers/sdd/2026-12-10-guided-learning-class-lessons/final-fix-brief.md`. That brief is the source of truth for *what* each item must achieve; this plan adds *where we are* and *how*.

## Where the previous worker stopped

Repo: `y:\Users\Ironi\Downloads\Downloads\mcp-review--main\mcp-review-`. Branch: `main`. Work directly on main. Do not create branches.

| Item | State |
|---|---|
| C1 sGC stimulators heme-dependent | **Done**, commit `9e8b1ae` |
| I4 relative drugKey normalization + validator rule | **Done**, commit `55f66fe` |
| I2 module drugs appended as "not yet written up" + registry clone | **Written, uncommitted, tests green** (Task 1) |
| I3 PubChem connectivity pins for all authored molecules | Not started (Task 2) |
| Minors | Not started (Tasks 3–7) |

Uncommitted files right now:
- `src/types/classLesson.ts`
- `src/utils/moduleLessonAssembly.ts`
- `src/components/guided/class/RelativesPanel.tsx`
- `tests/moduleLessonAssembly.test.ts`
- `tests/classLessonView.test.ts`
- `docs/superpowers/specs/...-design.md`. This file is **not yours**: it holds a §8.1 amendment written by the controller. Never stage it with feature work. Task 8 commits it on its own.

## Global Constraints

- **Test-first.** For every testable item, write or extend the test first. Run it, and paste the failing output (RED) into the report verbatim. A RED claimed without output does not count.
- **Structures.** Check them by RDKit canonical-SMILES equality against PubChem connectivity, **never** by molecular weight. Eight wrong structures on this branch were all MW-neutral isomers.
- **Copyright.** Do not copy textbook text, tables or figures. Write explanations in your own words.
- **Git staging.** Commit only files you changed: `git add <paths>`, never `git add -A` or `git add .`.
- **Git history.** No amend, rebase, reset, revert or force operations. No other branches. Do not edit git config, CI or `.claude/`. **Do not push and do not merge.**
- **Commit messages.** Use the `fix(guided): …` style seen in `git log`. Do not add a `Co-Authored-By: Claude …` trailer, because this work is not Claude's.
- **package.json.** Edit it only to append a *new* test file to `test:guided`. Prefer extending existing test files.
- **Dev server.** One is running on port 3000 (`npm run dev`) for the user. Do not stop it. Do not start another on 3000.
- **Gates after every task:**
  - `npm run test:guided` exits 0.
  - `npm run test:decks` exits 0.
  - `npx tsc --noEmit 2>&1 | grep -c "error TS"` prints exactly **47**. All 47 are pre-existing: 45 in `src/utils/pharmacophoreData.ts`, 1 in `StructureFlashcardCardFace.tsx` and 1 in `server.ts`. None may be in a file you touched.
- **Known failure.** `tests/guidedLearningIntegration.test.ts` has a pre-existing Navbar failure and is not in `test:guided`. Leave it alone.
- **PubChem access.** Use PUG REST with curl, at most 5 requests per second. Do not trust any value you cannot fetch.
  - By CID: `curl -s "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/<CID>/property/Title,ConnectivitySMILES,SMILES/JSON"`
  - By name: `curl -s "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/<url-encoded name>/property/Title,ConnectivitySMILES/JSON"`
  - If a name returns several CIDs, pick the parent compound and say which one you chose and why.
- **Report.** Write `.superpowers/sdd/2026-12-10-guided-learning-class-lessons/final-fix-report.md` (gitignored), filling it in as you go. Sections:
  - Per item: what changed (file:line), RED output and the commit hash.
  - How each structure was verified.
  - Every wrong structure found.
  - The full list of I2-appended drugs per module.
  - Anything you declined, with evidence.
  - Anything left for the user.

## Review Focus

These are the failure modes most likely to reach a user that no existing test covers. Each line names the task whose test pins it.

1. **Appended relative with no SMILES.** A module drug with no SMILES (a biologic) is appended as a relative. Expected: the card shows its name and badge with no broken canvas. Pinned in Task 1.
2. **Salt and free base of one drug.** A module lists the same drug as salt and free base (e.g. olmesartan and olmesartan medoxomil). Expected: no duplicate card for keys that normalize to the same value. Distinct keys stay distinct. Pinned in Task 1.
3. **Release-form suffix at the end of a real name.** A release-form word might be the last word of a real drug name. Expected: only a whole trailing word after a space is stripped, and every existing drug→class mapping stays the same. Pinned in Task 3.
4. **Unclickable generated piece.** A generated piece whose every atom also belongs to a smaller piece. Expected: it is dropped from the chapter and never shown as a step nobody can complete. Pinned in Task 4.
5. **RDKit never loads.** Expected: honest copy, and Reveal still works. Pinned in Task 5.

---

### Task 1: Finish I2: roster every module drug in authored chapters

**Files (already modified, uncommitted):**
- `src/types/classLesson.ts`: `notYetWrittenUp?: boolean` on a relative.
- `src/utils/moduleLessonAssembly.ts`: `structureNote()`, `withModuleOnlyRelatives()`, and `structuredClone` of the registry lesson.
- `src/components/guided/class/RelativesPanel.tsx`: the "Not yet written up" badge.
- Tests: `tests/moduleLessonAssembly.test.ts` (sections c and i) and `tests/classLessonView.test.ts` (section 2b).

**Interfaces:**
- Produces: `ClassLesson['relatives'][number].notYetWrittenUp?: boolean`. Only assembly sets it, never an author. Appended relatives have `drugKey = normalizeDrugKey(structureDrugKey(struct))` and `whatItBuys: ''`.

- [ ] **Step 1: Read the diff.** Run `git diff -- src tests` and confirm it matches the description above. Read `final-fix-brief.md` §I2.
- [ ] **Step 2: Capture RED.** Stash only the source side, run the two tests, then restore:
  ```bash
  git stash push -- src/utils/moduleLessonAssembly.ts src/components/guided/class/RelativesPanel.tsx src/types/classLesson.ts
  npx tsx tests/moduleLessonAssembly.test.ts; npx tsx tests/classLessonView.test.ts
  git stash pop
  ```
  Expected: both fail. In assembly, "module drugs should be appended" or "module drugs absent from their authored chapter". In the view, "the gap is marked with a badge". Paste both outputs into the report. Then confirm `git status` shows the five files modified again.
- [ ] **Step 3: Add the Review Focus #1 test.** In `tests/classLessonView.test.ts`, add section `2c`. Render a chapter whose relatives include `{ drugKey: 'somebiologic', name: 'Somebiologic', smiles: '', whatChanged: '', whatItBuys: '', notYetWrittenUp: true }`. Assert:
  - the HTML includes `'Somebiologic'` and `'Not yet written up'`;
  - rendering does not throw.

  If it throws or renders an empty structure frame, make `RelativeCard` skip the structure when `smiles` is empty. Check how the card already guards that before changing anything.
- [ ] **Step 4: Add the Review Focus #2 test.** In `tests/moduleLessonAssembly.test.ts`, section i, assert that no authored chapter has two relatives with the same `normalizeDrugKey(drugKey)`. Run it. The current `rostered` set should already make it pass. If it fails, fix `withModuleOnlyRelatives`.
- [ ] **Step 5: Record the appended list.** Print every appended relative as `moduleId/classId: drugKey`. You can add a temporary `console.log` of the `appended` array in section i, run it, then remove the log. Put the full list in the report. It should include the brief's 17 examples (labetalol, pindolol, nadolol, nebivolol, quinapril, benazepril, olmesartan, sotalol …). If any of the 17 is missing, find out why before going on.
- [ ] **Step 6: Run the gates** (Global Constraints). All must pass.
- [ ] **Step 7: Commit.** Stage only the five feature files and **not** the spec:
  ```bash
  git add src/types/classLesson.ts src/utils/moduleLessonAssembly.ts src/components/guided/class/RelativesPanel.tsx tests/moduleLessonAssembly.test.ts tests/classLessonView.test.ts
  git commit -m "fix(guided): authored chapters roster every module drug of their class"
  ```
  The commit body names the bug, the "not yet written up" badge, the structuredClone of the registry lesson, and the RED test names.

---

### Task 2: I3: pin every authored molecule to PubChem connectivity

The nine Heart Failure lessons live in `src/data/classLessons/heartFailure/*.ts`. Each one's prototype, every relative and the transfer-check drug carry a SMILES string. There are about 35 molecules in all. Today only 3 prototypes are pinned: `PUBCHEM_CONNECTIVITY` in `tests/classLessonsHeartFailure.test.ts` §7a.

**Files:**
- Modify: `tests/classLessonsHeartFailure.test.ts` (new section 7c after §7a)
- Modify (only where a structure is wrong): `src/data/classLessons/heartFailure/<class>.ts`
- Modify (only for molecules you cannot pin): that lesson's `flaggedClaims`

**Interfaces:**
- Consumes: `CLASS_LESSONS_BY_ID`, and `canonicalSmiles(smiles)` already defined in that test file.
- Produces, both in the test file:
  - `connectivityKey(smiles: string): string`, which strips `@` and the `/` and `\` bond marks, then returns the canonical SMILES of each `.`-separated component, sorted and joined by `.`;
  - `const AUTHORED_PUBCHEM_PINS: Record<string, { cid: number; connectivity: string }>`, keyed `"<classId>/<prototype|relative|transfer>/<drugKey>"`.

- [ ] **Step 1: List the molecules.** Write a throwaway script in the scratch dir, not in the repo. For each of the nine HF class ids (`HF_CLASS_IDS` in the test file), print `classId/role/drugKey name smiles` for the prototype, every relative with a non-empty `smiles`, and `transferCheck`. Save the list. It is your checklist.
- [ ] **Step 2: Write the coverage test first.** Add §7c with:
  - `AUTHORED_PUBCHEM_PINS` (start empty);
  - `const AUTHORED_UNPINNED: Record<string, string> = {}`, mapping a key to the reason it cannot be pinned.

  Then, for every molecule from Step 1:
  - assert its key is in exactly one of the two maps (`missing pin for <key>`);
  - if pinned, assert `connectivityKey(lessonSmiles) === connectivityKey(pin.connectivity)`, with the message `"<key>: connectivity differs from PubChem CID <cid> (same-MW isomer?)"`;
  - if unpinned, assert the lesson's `flaggedClaims` contains a string that mentions that drug's name.

  Run it. Expected RED: `missing pin for …` for every molecule. Paste the output.
- [ ] **Step 3: Fetch PubChem, one molecule at a time.**
  - Look up the CID by name. Then fetch `Title,ConnectivitySMILES` by CID, and check that the Title is the drug you meant.
  - Add the pin with a comment line `// CID <n> — <Title>`, and paste `ConnectivitySMILES` verbatim.
  - **Combination relatives** (`sacubitrilvalsartan` and the like): pin a dot-joined connectivity of the components. Each component needs its own CID, cited in the comment.
  - **Salts or prodrugs** (e.g. `candesartancilexetil`): pin the exact form the lesson draws. If the lesson draws the free acid but names the prodrug, that is a finding: fix the name or the SMILES, and report it.
  - **No clean record** (discontinued compounds or research codes such as `s18982`): put the key in `AUTHORED_UNPINNED` with a reason, and add a `flaggedClaims` entry to that lesson saying the structure is unverified.
- [ ] **Step 4: Fix wrong structures.** For each pin that fails equality:
  1. Confirm on PubChem that you fetched the right compound.
  2. Replace the lesson SMILES with PubChem's isomeric `SMILES` for that CID. Keep the lesson's stereo only if it agrees with PubChem.
  3. Re-run.

  Also check every `changedSmarts` on that relative still matches the new SMILES: `validateClassLesson` runs in the same test file and will tell you. **List every corrected molecule prominently at the top of the report**, with its old SMILES, new SMILES and CID.
- [ ] **Step 5: Run the gates.**
- [ ] **Step 6: Commit** the test and the touched lesson files: `fix(guided): pin every authored Heart Failure molecule to PubChem connectivity`. In the body, list each structure corrected, or say plainly that none were wrong.

---

### Task 3: Strip release-form suffixes in drug keys

`normalizeDrugKey` in `src/data/classLessons/drugKey.ts` strips only trailing salt words, so `"Metoprolol Succinate ER"` becomes `metoprololsuccinateer` and does not resolve. (`src/utils/pharmacophoreData.ts` has a different `normalizeDrugKey`. Do not touch it.)

**Files:** Modify `src/data/classLessons/drugKey.ts`. Test in `tests/drugClassMap.test.ts`.

**Interfaces:** `normalizeDrugKey(name: string): string` keeps its signature. Add `const RELEASE_WORDS = 'er|xr|xl|sr|cr|la|ir|dr|ec|cd|mr|odt|xt'`.

- [ ] **Step 1: Snapshot the mapping before changing anything.** In a throwaway scratch script, record `resolveClassId(struct)` for every structure of every built-in module. The test file shows how to iterate them. Save it as JSON in the scratch dir.
- [ ] **Step 2: Write the failing test.** In `tests/drugClassMap.test.ts`:
  ```ts
  assert.strictEqual(normalizeDrugKey('Metoprolol Succinate ER'), 'metoprolol');
  assert.strictEqual(normalizeDrugKey('Metoprolol ER Succinate'), 'metoprolol');
  assert.strictEqual(normalizeDrugKey('Nifedipine XL'), 'nifedipine');
  assert.strictEqual(normalizeDrugKey('Diltiazem CD'), 'diltiazem');
  assert.strictEqual(normalizeDrugKey('Metoprolol Tartrate'), 'metoprolol');   // unchanged behaviour
  assert.strictEqual(normalizeDrugKey('Carvedilol'), 'carvedilol');           // no false strip
  assert.strictEqual(resolveClassId({ name: 'Metoprolol Succinate ER' }), 'beta_blockers');
  ```
  Adjust the `resolveClassId` argument to the `DrugNameFields` shape. Run it and paste the RED output.
- [ ] **Step 3: Implement.** Replace the single trailing-salt regex with one that strips any trailing run of whitespace-preceded words drawn from `SALT_WORDS|RELEASE_WORDS`. Do this only after parentheses are removed, and keep the `(R)/(S)` handling first.
- [ ] **Step 4: Check for regressions.** Re-run the Step 1 script and diff the JSON. Expected: no changes, except entries that previously mapped to nothing and now map correctly. List any such newly mapped entries in the report. Run the gates.
- [ ] **Step 5: Commit:** `fix(guided): strip release-form suffixes (ER, XL, …) when keying drugs`.

---

### Task 4: Never ship an unclickable piece

The §4b guard in `tests/classLessonsHeartFailure.test.ts` covers only the nine authored lessons. In generated chapters, the review found `bile_acid_sequestrants/col_crosslink` unclickable in `antihyperlipidemics_mcp2` and in `final_exam_mcp2`.

**Files:**
- Modify `src/utils/classLessonValidation.ts`: add the helper.
- Modify `src/utils/classLessonGenerator.ts`: use the helper.
- Modify `tests/classLessonsHeartFailure.test.ts`: §4b calls the helper instead of its inline loop.
- Modify `tests/moduleLessonAssembly.test.ts`: add a new section for generated chapters.

**Interfaces:**
- Produces: `export function unclickablePieceIds(rdkit: RDKitModule, smiles: string, pieces: Array<{ id: string; smarts: string }>): string[]` in `classLessonValidation.ts`.
  - It uses the same rule as §4b today. Each piece's atoms are `pieceAtomSet(...) ?? []`. An atom belongs to the piece with the fewest atoms that contains it; ties go to the first-listed piece.
  - It returns the ids of pieces with no owned atom, in input order.
  - A piece whose `pieceAtomSet` is `null` or empty is **not** reported by this helper. Validation already handles that case.

- [ ] **Step 1: Write the failing tests.**
  1. In `tests/classLessonValidation.test.ts`, check the helper on a small hand case. With smiles `'CC(=O)O'`, pieces `[{id:'big', smarts:'CC(=O)O'}, {id:'acid', smarts:'C(=O)O'}, {id:'me', smarts:'[CH3]'}]`, expect `['big']`.
  2. In `tests/moduleLessonAssembly.test.ts`, assemble every built-in module with the real registries and `rdkit`. For each chapter with `status === 'generated'`, assert `unclickablePieceIds(rdkit, lesson.prototype.smiles, lesson.pieces)` deep-equals `[]`, with a message naming `moduleId/classId/pieceId`.

  Run both. Expected RED: the import is missing, then `col_crosslink` is named for both modules. Paste the output.
- [ ] **Step 2: Implement the helper.** Move §4b's reduce logic into it. Replace §4b's inline loop with `assert.deepStrictEqual(unclickablePieceIds(...), [], ...)`.
- [ ] **Step 3: Use it in the generator.** In `generateClassLesson`, after `buildPieces` and only when a resolved `rdkit` is available, drop every piece the helper returns, then re-run `sortPiecesByRole`. Generation without RDKit is unchanged.
- [ ] **Step 4: Check the summary text.** Make sure `pharmacophoreSummary` is built from the *kept* pieces, so a dropped piece's label does not stay in the summary.
- [ ] **Step 5: Run the gates, then commit:** `fix(guided): drop generated pieces no click can select`.

---

### Task 5: Honest copy when RDKit fails to load

`src/components/GuidedLearningView.tsx` (~:164-176) only `console.error`s when `getRDKitInstance()` rejects. `GuessPieceStep.tsx` (~:196-200) then shows "Loading the structure so you can click it…" forever.

**Files:**
- `src/components/GuidedLearningView.tsx`
- The chapter component that passes `rdkit` to the step: trace it from `GuidedLearningView.tsx:446`, likely `src/components/guided/class/ClassLessonChapter.tsx`.
- `src/components/guided/class/GuessPieceStep.tsx`
- Test in `tests/classLessonView.test.ts`.

**Interfaces:** Add the prop `rdkitFailed?: boolean`, threaded down the same path as `rdkit`. Add `const [rdkitFailed, setRdkitFailed] = useState(false)` in `GuidedLearningView`, set in the `catch` path.

- [ ] **Step 1: Write the failing test.** Render `GuessPieceStep`, or the chapter, with the setup the file already uses for a pending match, plus `rdkitFailed: true`. Assert:
  - the HTML includes `"The structure viewer couldn't load — use Reveal to read this piece"`;
  - the HTML does **not** include `'Loading the structure so you can click it'`;
  - the Reveal button is still rendered.

  Run it and paste the RED output.
- [ ] **Step 2: Implement.** In `GuessPieceStep`: when `match === 'pending' && rdkitFailed`, show the new copy instead of the loading copy. Reveal keeps working.
- [ ] **Step 3: Run the gates, then commit:** `fix(guided): say so when the structure viewer fails to load`.

---

### Task 6: Bond clicks use the smallest-region rule

In `src/components/SmilesCanvas.tsx`, `handleSvgClick` (~:1170-1188) applies `resolveClickedRegionId` (the smallest region wins) to atom elements only. A click on a `bond-N` element resolves through `mapElementClassToRegionId` → `bondToRegion`, where the last write wins. RDKit bond paths carry the class `bond-i atom-a atom-b`.

**Files:** Modify `src/components/SmilesCanvas.tsx`. Test in `tests/guidedLearningBlocks.test.ts`, which holds the existing "SmilesCanvas click helper" tests.

**Interfaces:**
- Produces: `export function resolveClickedBondRegionId(endpointAtoms: number[], regionAtomSets: Record<string, number[]>): string | null`.
  - Among regions containing **all** endpoint atoms, the smallest wins; ties keep the first-listed.
  - If none contains all of them, return the smallest region containing **any** endpoint, using the same tie rule.
  - If nothing contains any endpoint, return `null`.

- [ ] **Step 1: Write the failing tests.** Use `sets = { big: [0,1,2,3], small: [1,2], other: [3,4] }`:
  - `resolveClickedBondRegionId([1,2], sets)` returns `'small'`;
  - `[2,3]` returns `'big'` (only `big` holds both);
  - `[3,4]` returns `'other'`;
  - `[4,9]` returns `'other'` (any-endpoint fallback);
  - `[8,9]` returns `null`.

  Run them and paste the RED output.
- [ ] **Step 2: Implement the helper** next to `resolveClickedRegionId`.
- [ ] **Step 3: Use it in `handleSvgClick`.** When the clicked element's class matches `\bbond-\d+\b` and has no `data-region-id`, parse all the `atom-(\d+)` numbers from the class. If there is at least one, set `regionId = resolveClickedBondRegionId(atoms, regionAtomSets) ?? regionId`. The atom branch is unchanged.
- [ ] **Step 4: Run the gates, then commit:** `fix(guided): bond clicks pick the smallest overlapping region, like atom clicks`.

---

### Task 7: Small data and text corrections

These are independent. Commit them together or in groups, each item with its own test where one is given.

**Files:**
- `src/data/heartFailureWorkbenchData.ts`
- `src/utils/chemicalClassDictionary.ts`
- `src/utils/smartsDictionary.ts`
- `tests/smartsDictionary.test.ts`
- `tests/moduleStructureRecords.test.ts`
- `scripts/guidedAuthoringReport.ts`

- [ ] **7a. Step-2d prompt (~:198).** No candidate shows a nitrile, so remove "or conjugated nitrile bioisostere". New text: `'Select the candidate steroid structure that retains positive inotropic activity (U-shaped cis/trans/cis steroid with an unsaturated C17 lactone).'`. Leave line ~:113's SAR note alone.
- [ ] **7b. Steroid B (~:218-224).**
  - Set `name` and `label` to `'Steroid B: Flat Glucocorticoid Core (Cortisol)'`.
  - Rewrite the rationale so it says: there is no A/B ring-fusion stereocentre, because the Δ⁴-3-ketone makes C5 sp² and flattens the A ring; the B/C and C/D junctions are trans; the result is a nearly flat steroid that cannot take the U shape the Na⁺/K⁺-ATPase pocket needs.
  - Remove "trans/anti/trans" and "trans/trans/trans".
- [ ] **7c. Steroid D (~:253).** Replace "…required for essential hydrogen-bonding interactions with target Gln111 and Glu117." with a generic statement: the conjugated lactone's carbonyl and π-system make the key hydrogen-bonding and electrostatic contacts in the pump's binding cleft, and saturation weakens them. No residue numbers, because `cardiacGlycosides.ts` flaggedClaims say they are unconfirmed.
- [ ] **7d. CID 5462445 (`chemicalClassDictionary.ts` ~:275).**
  1. Fetch the Title for CID 5462445. If it is not enalaprilat, look up enalaprilat by name.
  2. If you can confirm enalaprilat's CID, re-key the entry to it.
  3. If you cannot, delete the entry. Record which, with both Titles, in the report.
  4. grep `src/` for any other use of 5462445. The review says there is none.
- [ ] **7e. D11.2 exact allowlist (`tests/moduleStructureRecords.test.ts` ~:561).** Replace `entry.id.toLowerCase().includes(drugKey)` with an exact map.
  1. First, temporarily log every `(entry.id, drugKey)` pair the current `includes` check accepts, and run it. Copy those pairs into `const INTRO_ENTRY_DRUG: Record<string, string> = { '<entry.id>': '<drugKey>', … }`.
  2. Use `INTRO_ENTRY_DRUG[entry.id] === drugKey` as the match.
  3. After the loop, assert that the number of entries checked equals `Object.keys(INTRO_ENTRY_DRUG).length`, so a renamed entry fails loudly.
  4. Remove the temporary log.
- [ ] **7f. D11.3 benzazepinone SMARTS (`smartsDictionary.ts` :118).**
  - **Test first, in `tests/smartsDictionary.test.ts`.** Load RDKit the way `tests/classLessonValidation.test.ts` does (`createRequire` + `initRDKit`). With `getCorrectedSmarts('Benzazepinone core', '')`, or by reading `SMARTS_OVERRIDE_DICT['benzazepinone']` directly, assert:
    - it matches ivabradine, CID 132999 connectivity `CN(CCCN1CCC2=CC(=C(C=C2CC1=O)OC)OC)CC3CC4=CC(=C(C=C34)OC)OC`;
    - it matches benazepril (fetch its ConnectivitySMILES from PubChem);
    - it does **not** match caprolactam `O=C1CCCCCN1`;
    - the ivabradine match covers at least 8 atoms (the lactam ring plus the carbonyl O), so the highlight is the ring, not one atom.
  - **Then rewrite the pattern** so the 7-membered lactam must be fused to an aromatic ring: two adjacent ring atoms aromatic. Ivabradine is a 3-benzazepin-2-one; benazepril is a 1-benzazepin-2-one; the aromatic pair sits at different ring positions in each. If one linear SMARTS cannot cover both while still highlighting the whole ring, check whether the dictionary value can hold more than one pattern. If it cannot, prefer ivabradine's form, since that is what the Heart Failure lessons use. Report the choice.
- [ ] **7g. Authoring report totals (`scripts/guidedAuthoringReport.ts` ~:38-40).**
  - Relabel the current TOTAL row `TOTAL (per-module sum)`.
  - Add a row `UNIQUE (across modules)` showing: unique authored classIds / unique classIds across all built-in modules, and the count of unique flaggedClaims strings.
  - Run `npm run report:guided` and paste the output into the report.
- [ ] **Run the gates, then commit,** e.g. `fix(guided): workbench step-2d wording, CID map, exact intro allowlist, benzo-fused benzazepinone SMARTS, unique report totals`.

---

### Task 8: Final gates, spec amendment, report, handback

- [ ] **Step 1: Run every gate** one last time on a clean tree:
  - `npm run test:guided`
  - `npm run test:decks`
  - `npx tsc --noEmit 2>&1 | grep -c "error TS"`, which must print 47
  - `npm run report:guided`

  Paste the tail of each output into the report.
- [ ] **Step 2: Commit the controller's spec amendment on its own.** Check `git diff docs/superpowers/specs/2026-12-10-guided-learning-class-lessons-design.md`: it should only add "### 8.1 Amendments for the Phase 3 plan". Then:
  ```bash
  git add docs/superpowers/specs/2026-12-10-guided-learning-class-lessons-design.md
  git commit -m "docs(spec): Phase 3 amendments from the Phase 1-2 final review"
  ```
- [ ] **Step 3: Check the tree.** `git status --short` must be empty, apart from this plan file if it is still untracked; commit it as `docs(plan): final-review fix wave handoff`. `git log --oneline a5969ca..HEAD` lists your commits.
- [ ] **Step 4: Finish `final-fix-report.md`,** with every section listed under Global Constraints → Report.
- [ ] **Step 5: Stop.** Do not push, merge or delete anything. Do not start the re-review yourself. The controller runs one scoped re-review of `a5969ca..HEAD` against `final-fix-brief.md` before merging.

## Not in this wave (do NOT implement)

- **I5** Combination products are not split per component.
- **I6** Generated lessons differ per module. Both are recorded as Phase 3 amendments in spec §8.1.
- `buildFallbackGuidedLesson` is dead code.
- `MODULE_CLASS_FOCUS` is unused.
- "Just show me" is read only once per chapter mount.
- Near-miss radius.
- Precursor and degradant class titles.
- The `guidedLearningIntegration` Navbar failure.
- **Phase 3 authoring of new class lessons.** It must not start until the user has reviewed Heart Failure.
