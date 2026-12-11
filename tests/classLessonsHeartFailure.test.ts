import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CLASS_LESSONS_BY_ID } from '../src/data/classLessons';
import { MODULE_INTROS } from '../src/data/classLessons/moduleIntros';
import { validateClassLesson, pieceAtomSet } from '../src/utils/classLessonValidation';
import { assembleModuleLesson } from '../src/utils/moduleLessonAssembly';
import { getDefaultHeartFailureModule } from '../src/data/heartFailureModuleData';
import { GuidedLearningView } from '../src/components/GuidedLearningView';
import type { ClassLesson } from '../src/types/classLesson';
import type { GuidedChapterBlock } from '../src/types/guidedLesson';

const require = createRequire(import.meta.url);
const initRDKit = require('@rdkit/rdkit');
const rdkit = await initRDKit();

console.log('Testing authored Heart Failure class lessons...');

const HF_CLASS_IDS = [
  'cardiac_glycosides',
  'catecholamine_inotropes',
  'beta_blockers',
  'arbs',
  'neprilysin_inhibitors',
  'ace_inhibitors',
  'if_channel_blockers',
  'pde3_inhibitors',
  'sgc_stimulators',
];

// ---------------------------------------------------------------------------
// 1. All nine classes authored and valid
// ---------------------------------------------------------------------------
for (const classId of HF_CLASS_IDS) {
  const lesson = CLASS_LESSONS_BY_ID[classId];
  assert.ok(lesson, `missing authored class lesson ${classId}`);
  assert.strictEqual(lesson.classId, classId, `${classId}: classId mismatch`);
  assert.strictEqual(lesson.status, 'authored', `${classId}: status must be authored`);
  assert.strictEqual(lesson.reviewStatus, 'draft', `${classId}: reviewStatus must be draft`);
  assert.deepStrictEqual(validateClassLesson(lesson, rdkit), [], `${classId}: validation problems`);
  assert.ok(lesson.relatives.length > 0, `${classId}: needs relatives`);
  for (const r of lesson.relatives) {
    assert.ok(r.whatChanged.trim() && r.whatItBuys.trim(), `${classId}/${r.drugKey}: relative needs whatChanged + whatItBuys`);
  }
}

// ---------------------------------------------------------------------------
// 2. Every PD piece has bindingTheory (interaction type, partner, theory, breaksIf)
// ---------------------------------------------------------------------------
for (const classId of HF_CLASS_IDS) {
  const lesson = CLASS_LESSONS_BY_ID[classId];
  for (const piece of lesson.pieces) {
    if (piece.roleType !== 'PD') continue;
    const bt = piece.bindingTheory;
    assert.ok(bt, `${classId}/${piece.id}: PD piece needs bindingTheory`);
    assert.ok(bt!.partner.trim(), `${classId}/${piece.id}: bindingTheory.partner empty`);
    assert.ok(bt!.theory.trim(), `${classId}/${piece.id}: bindingTheory.theory empty`);
    assert.ok(bt!.breaksIf.trim(), `${classId}/${piece.id}: bindingTheory.breaksIf empty`);
  }
}

// ---------------------------------------------------------------------------
// 3. Piece order PD -> PK -> TOXICITY/PRODRUG -> CORE (CORE last)
// ---------------------------------------------------------------------------
const RANK: Record<string, number> = { PD: 0, PK: 1, TOXICITY: 2, PRODRUG: 2, CORE: 3 };
for (const classId of HF_CLASS_IDS) {
  const lesson = CLASS_LESSONS_BY_ID[classId];
  let last = -1;
  for (const piece of lesson.pieces) {
    const r = RANK[piece.roleType];
    assert.ok(r >= last, `${classId}/${piece.id}: piece role order violated`);
    last = Math.max(last, r);
  }
}

// ---------------------------------------------------------------------------
// 4. Prose fields stay bite-sized (<= 600 chars)
// ---------------------------------------------------------------------------
function proseFields(lesson: ClassLesson): Array<[string, string]> {
  const out: Array<[string, string]> = [
    [`${lesson.classId}.goal.target`, lesson.goal.target],
    [`${lesson.classId}.goal.intendedEffect`, lesson.goal.intendedEffect],
    [`${lesson.classId}.goal.problemSolved`, lesson.goal.problemSolved],
    [`${lesson.classId}.prototype.pharmacophoreSummary`, lesson.prototype.pharmacophoreSummary],
  ];
  for (const p of lesson.pieces) {
    for (const k of ['question', 'hint', 'wrongClickNote', 'explanation', 'whyItMustBeThere'] as const) {
      out.push([`${lesson.classId}/${p.id}.${k}`, p[k]]);
    }
    if (p.bindingTheory) {
      out.push([`${lesson.classId}/${p.id}.theory`, p.bindingTheory.theory]);
      out.push([`${lesson.classId}/${p.id}.breaksIf`, p.bindingTheory.breaksIf]);
    }
  }
  for (const r of lesson.relatives) {
    out.push([`${lesson.classId}/${r.drugKey}.whatChanged`, r.whatChanged]);
    out.push([`${lesson.classId}/${r.drugKey}.whatItBuys`, r.whatItBuys]);
  }
  const tc = lesson.transferCheck;
  if (tc) {
    out.push([`${lesson.classId}/transfer.prompt`, tc.prompt]);
    out.push([`${lesson.classId}/transfer.hint`, tc.hint]);
    out.push([`${lesson.classId}/transfer.explanation`, tc.explanation]);
  }
  return out;
}

for (const classId of HF_CLASS_IDS) {
  for (const [name, text] of proseFields(CLASS_LESSONS_BY_ID[classId])) {
    assert.ok(text.length <= 600, `${name} is ${text.length} chars (max 600)`);
  }
}

// ---------------------------------------------------------------------------
// 5. Module assembly: 9 authored class chapters + 2 comparison sections in place
// ---------------------------------------------------------------------------
const hfModule = getDefaultHeartFailureModule();
const intro = MODULE_INTROS['heart_failure_mcp2'];
assert.ok(intro, 'heart_failure_mcp2 needs a module intro');
assert.ok(intro.clinicalProblem.trim() && intro.whyTheseClasses.trim(), 'intro prose required');
assert.deepStrictEqual(intro.extraClassIds, ['sgc_stimulators'], 'vericiguat is not in the module structures');

const assembled = assembleModuleLesson(hfModule, undefined, undefined, undefined, rdkit);
const classChapters = assembled.items.flatMap((i) => (i.kind === 'class' ? [i.chapter] : []));
assert.strictEqual(classChapters.length, 9, `expected 9 class chapters, got ${classChapters.length}`);
for (const c of classChapters) {
  assert.strictEqual(c.lesson.status, 'authored', `${c.lesson.classId} assembled as ${c.lesson.status}`);
}
assert.deepStrictEqual(
  [...classChapters.map((c) => c.lesson.classId)].sort(),
  [...HF_CLASS_IDS].sort(),
  'assembled class ids must be exactly the nine HF classes',
);

const comparisons = assembled.items.flatMap((i) => (i.kind === 'comparison' ? [i.section] : []));
assert.strictEqual(comparisons.length, 2, `expected 2 comparison sections, got ${comparisons.length}`);
const sectionByAfter = new Map(comparisons.map((s) => [s.afterClassIds.join('+'), s]));
assert.ok(
  sectionByAfter.has('catecholamine_inotropes+beta_blockers+if_channel_blockers'),
  'rate/inotropy comparison section missing',
);
assert.ok(
  sectionByAfter.has('ace_inhibitors+arbs+neprilysin_inhibitors'),
  'ACEi/ARB/ARNI comparison section missing',
);
for (const section of comparisons) {
  assert.ok(section.blocks.length > 0, `${section.id}: comparison section needs blocks`);
  const order = assembled.items.map((i) => (i.kind === 'class' ? i.chapter.lesson.classId : `comparison:${i.section.id}`));
  const at = order.indexOf(`comparison:${section.id}`);
  for (const cid of section.afterClassIds) {
    assert.ok(order.indexOf(cid) >= 0 && order.indexOf(cid) < at, `${section.id} must render after ${cid}`);
  }
}

// ---------------------------------------------------------------------------
// 6. Transfer check for every class with >= 2 module drugs; transfer drug is new
// ---------------------------------------------------------------------------
for (const chapter of classChapters) {
  const { lesson, moduleDrugKeys } = chapter;
  if (moduleDrugKeys.length < 2) continue;
  const tc = lesson.transferCheck;
  assert.ok(tc, `${lesson.classId}: ${moduleDrugKeys.length} module drugs but no transferCheck`);
  assert.notStrictEqual(tc!.drugKey, lesson.prototype.drugKey, `${lesson.classId}: transfer drug must not be the prototype`);
}

// ---------------------------------------------------------------------------
// 7. Ported blocks live where the plan puts them
// ---------------------------------------------------------------------------
const blockIds = (classId: string) => (CLASS_LESSONS_BY_ID[classId].extraBlocks ?? []).map((b) => b.id);
for (const id of ['digoxin-lactone-k-lab', 'digoxin-steroid-trap-picker', 'cardiac-glycosides-pkpd-comparison']) {
  assert.ok(blockIds('cardiac_glycosides').includes(id), `cardiac_glycosides.extraBlocks missing ${id}`);
}
assert.ok(blockIds('pde3_inhibitors').includes('milrinone-salt-renal-lab'), 'pde3_inhibitors.extraBlocks missing milrinone lab');

const allComparisonBlockIds = comparisons.flatMap((s) => s.blocks.map((b) => b.id));
for (const id of [
  'autonomic-ivabradine-tradeoff-matrix',
  'autonomic-if-blockade-pkpd-comparison',
  'raas-arni-tradeoff-matrix',
  'raas-entresto-pkpd-comparison',
]) {
  assert.ok(allComparisonBlockIds.includes(id), `comparison sections missing ported block ${id}`);
}

// ---------------------------------------------------------------------------
// 7a. Connectivity guards: prototypes whose constitutional isomers have the
//     same formula/MW are compared against PubChem connectivity, not MW.
// ---------------------------------------------------------------------------
const PUBCHEM_CONNECTIVITY: Record<string, string> = {
  // CID 132999 — benzazepin-2-one lactam (Ar-CH2-C(=O)-N), not an aryl ketone.
  if_channel_blockers: 'CN(CCCN1CCC2=CC(=C(C=C2CC1=O)OC)OC)CC3CC4=CC(=C(C=C34)OC)OC',
  // CID 4197 — nitrile beside the carbonyl, methyl beside the NH.
  pde3_inhibitors: 'CC1=C(C=C(C(=O)N1)C#N)C2=CC=NC=C2',
  // CID 2724385 — carries the C12-beta-OH on the steroid, not an extra sugar OH.
  cardiac_glycosides:
    'CC1C(C(CC(O1)OC2C(OC(CC2O)OC3C(OC(CC3O)OC4CCC5(C(C4)CCC6C5CC(O)C7(C6(CCC7C8=CC(=O)OC8)O)C)C)C)C)O)O',
};

function canonicalSmiles(smiles: string): string {
  let mol: any = null;
  try {
    mol = rdkit.get_mol(smiles);
    return mol && (!mol.is_valid || mol.is_valid()) ? mol.get_smiles() : '';
  } catch {
    return '';
  } finally {
    try { mol?.delete(); } catch { /* ignore */ }
  }
}

for (const [classId, reference] of Object.entries(PUBCHEM_CONNECTIVITY)) {
  const canonicalReference = canonicalSmiles(reference);
  assert.ok(canonicalReference, `${classId}: reference SMILES does not parse`);
  assert.strictEqual(
    canonicalSmiles(CLASS_LESSONS_BY_ID[classId].prototype.smiles),
    canonicalReference,
    `${classId}: prototype connectivity differs from PubChem (watch for same-MW isomers)`,
  );
}

// ---------------------------------------------------------------------------
// 7b. Every ported block's chemistry: SMILES parse, highlight SMARTS match,
//     and a perturbation lab's baseline state must be the lesson's prototype.
//     (Recovers the coverage the retired heartFailureGuidedLesson test gave.)
// ---------------------------------------------------------------------------
function assertSmilesAndSmarts(context: string, smiles: string, smarts?: string): void {
  const atomsForSelf = pieceAtomSet(rdkit, smiles, '[*]');
  assert.ok(atomsForSelf !== null, `${context}: invalid SMILES "${smiles}"`);
  if (!smarts || !smarts.trim()) return;
  const atoms = pieceAtomSet(rdkit, smiles, smarts);
  assert.ok(atoms !== null, `${context}: invalid SMARTS "${smarts}"`);
  assert.ok(atoms!.length > 0, `${context}: SMARTS "${smarts}" matched nothing in "${smiles}"`);
}

/** Canonical SMILES with simple counterions/co-formers dropped, for comparing a salt to its free base. */
function canonicalCore(smiles: string): string {
  const parts = smiles.split('.');
  const main = parts.reduce((a, b) => (b.length > a.length ? b : a), '');
  let mol: any = null;
  try {
    mol = rdkit.get_mol(main);
    return mol && (!mol.is_valid || mol.is_valid()) ? mol.get_smiles() : '';
  } catch {
    return '';
  } finally {
    try { mol?.delete(); } catch { /* ignore */ }
  }
}

let checkedBlockSmiles = 0;
let checkedBlockSmarts = 0;

function checkBlock(context: string, block: GuidedChapterBlock, prototypeSmiles?: string): void {
  const tag = `${context}/${block.id}`;
  if (block.type === 'moiety-role') {
    assertSmilesAndSmarts(tag, block.smiles);
    checkedBlockSmiles++;
    for (const moiety of block.moieties) {
      if (!moiety.smarts?.trim()) continue;
      assertSmilesAndSmarts(`${tag}/moiety:${moiety.id}`, block.smiles, moiety.smarts);
      checkedBlockSmarts++;
    }
  } else if (block.type === 'perturbation-lab') {
    const baseline = block.states.find((s) => s.id === block.baselineStateId);
    assert.ok(baseline, `${tag}: baselineStateId "${block.baselineStateId}" is not one of its states`);
    for (const state of block.states) {
      assertSmilesAndSmarts(`${tag}/state:${state.id}`, state.smiles, state.highlightSmarts);
      checkedBlockSmiles++;
      if (state.highlightSmarts?.trim()) checkedBlockSmarts++;
    }
    if (prototypeSmiles) {
      assert.strictEqual(
        canonicalCore(baseline!.smiles),
        canonicalCore(prototypeSmiles),
        `${tag}: baseline state ${baseline!.id} is not the same molecule as the lesson prototype`,
      );
    }
  } else if (block.type === 'contrast-check') {
    if (block.mode === 'trap-picker') {
      assert.ok(
        block.items.some((i) => i.isTargetMatch === true),
        `${tag}: a trap-picker needs one isTargetMatch item`,
      );
    }
    for (const item of block.items) {
      if (!item.smiles?.trim()) continue;
      assertSmilesAndSmarts(`${tag}/item:${item.id}`, item.smiles, item.highlightSmarts);
      checkedBlockSmiles++;
      if (item.highlightSmarts?.trim()) checkedBlockSmarts++;
    }
  } else if (block.type === 'radial-map') {
    assertSmilesAndSmarts(`${tag}/center`, block.centerSmiles);
    checkedBlockSmiles++;
    for (const branch of block.branches) {
      assertSmilesAndSmarts(`${tag}/branch:${branch.id}`, branch.targetSmiles, branch.highlightSmarts);
      checkedBlockSmiles++;
      if (branch.highlightSmarts?.trim()) checkedBlockSmarts++;
    }
  } else if (block.type === 'comparison-table') {
    assert.ok(block.columns.length > 0 && block.rows.length > 0, `${tag}: comparison table needs columns and rows`);
    for (const row of block.rows) {
      for (const col of block.columns) {
        assert.ok(row.cells[col.key], `${tag}/${row.id}: missing cell for column ${col.key}`);
      }
    }
  }
}

for (const classId of HF_CLASS_IDS) {
  const lesson = CLASS_LESSONS_BY_ID[classId];
  for (const block of lesson.extraBlocks ?? []) {
    checkBlock(classId, block, lesson.prototype.smiles);
  }
}
for (const section of comparisons) {
  for (const block of section.blocks) checkBlock(`comparison:${section.id}`, block);
}
assert.ok(checkedBlockSmiles >= 15, `expected to validate at least 15 block structures, did ${checkedBlockSmiles}`);
assert.ok(checkedBlockSmarts >= 15, `expected to validate at least 15 block highlight SMARTS, did ${checkedBlockSmarts}`);

// ---------------------------------------------------------------------------
// 8. Cross-links: carvedilol relative in beta_blockers, Entresto in both classes
// ---------------------------------------------------------------------------
const betaBlockers = CLASS_LESSONS_BY_ID['beta_blockers'];
assert.ok(
  betaBlockers.relatives.some((r) => r.drugKey === 'carvedilol'),
  'carvedilol must be a relative in beta_blockers',
);
assert.ok((betaBlockers.alsoSee ?? []).includes('alpha1_blockers'), 'beta_blockers must alsoSee alpha1_blockers');
for (const classId of ['neprilysin_inhibitors', 'arbs']) {
  assert.ok(
    CLASS_LESSONS_BY_ID[classId].relatives.some((r) => /sacubitril/.test(r.drugKey) && /valsartan/.test(r.drugKey)),
    `${classId} must carry the sacubitril/valsartan combination as a relative`,
  );
}

// ---------------------------------------------------------------------------
// 9. The old curated path is gone and the view renders the authored intro
// ---------------------------------------------------------------------------
const repoRoot = path.resolve(import.meta.dirname, '..');
for (const stale of [
  'src/data/guidedLessons/index.ts',
  'src/data/guidedLessons/heartFailureGuidedLesson.ts',
]) {
  assert.ok(!fs.existsSync(path.join(repoRoot, stale)), `${stale} must be retired`);
}
const progressSource = fs.readFileSync(path.join(repoRoot, 'src/utils/guidedProgressStorage.ts'), 'utf8');
for (const gone of ['loadCompletedChapters', 'toggleCompletedChapter']) {
  assert.ok(!progressSource.includes(gone), `v1 progress export ${gone} must be removed`);
}

const decodeHtml = (html: string) =>
  html
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"');

const html = decodeHtml(
  renderToStaticMarkup(
    React.createElement(GuidedLearningView, {
      activeModule: hfModule,
      onNavigateToReview: () => {},
      onNavigateToPracticeLab: () => {},
    }),
  ),
);
assert.ok(html.includes(intro.clinicalProblem), 'GuidedLearningView must render the intro clinical problem');
assert.ok(
  !html.includes('Targets key pathophysiological pathways'),
  'template cascade text must not appear',
);
for (const classId of HF_CLASS_IDS) {
  assert.ok(html.includes(CLASS_LESSONS_BY_ID[classId].title), `sidebar should list ${classId}`);
}

const flagged = HF_CLASS_IDS.flatMap((c) => CLASS_LESSONS_BY_ID[c].flaggedClaims ?? []);
console.log(
  `All Heart Failure class lesson tests passed (9 classes, ${classChapters.length} chapters, ${comparisons.length} comparison sections, ${flagged.length} flagged claims)`,
);
