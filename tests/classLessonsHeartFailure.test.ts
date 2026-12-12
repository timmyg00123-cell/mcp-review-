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
// 4a. Factual guards on the prose itself.
//
// Each of these fired on real authored text, so each is a regression guard and
// not a style rule.
// ---------------------------------------------------------------------------
for (const classId of HF_CLASS_IDS) {
  const lesson = CLASS_LESSONS_BY_ID[classId];
  for (const [name, text] of proseFields(lesson)) {
    // Riociguat's and vericiguat's pyrimidine each carry FOUR substituents
    // (2x -NH2, the carbamate nitrogen, the pyrazolopyridinyl group). A hint
    // that calls them "its two substituents" makes a student counting
    // substituents reject the correct ring.
    assert.ok(
      !/\btwo (?:very small |)substituents\b/.test(text),
      `${name}: claims a ring has exactly two substituents - say "two OF its substituents" instead (${text})`,
    );
  }
  for (const claim of lesson.flaggedClaims ?? []) {
    // PubChem's REST XLogP property and the compound page's value are the same
    // XLogP3 3.0 number (verified for digoxin 1.3, digitoxin 2.3, lisinopril
    // -2.9); there is no separate "XLogP3-AA" field to blame a disagreement on.
    assert.ok(
      !/XLogP3-AA/.test(claim),
      `${classId}: flagged claim invokes an unverified "XLogP3-AA" PubChem field (${claim})`,
    );
  }
}

// ---------------------------------------------------------------------------
// 4a-i. sGC stimulator vs activator pharmacology.
//
// Stimulators (riociguat, vericiguat) are heme-DEPENDENT: they need the reduced
// (Fe2+) heme, act independently of NO and synergise with the NO that remains.
// Activators (cinaciguat) are the heme-INDEPENDENT agents that work on oxidized
// or heme-free enzyme. The lesson once taught this backwards in five places
// (goal, the diaminopyrimidine piece, and the ported moiety block), so every
// string of the lesson except the cinaciguat relative - which is where the
// activator contrast legitimately lives - is checked here.
// ---------------------------------------------------------------------------
{
  const sgc = CLASS_LESSONS_BY_ID['sgc_stimulators'];
  const collectStrings = (value: unknown, at: string, out: Array<[string, string]>): void => {
    if (typeof value === 'string') out.push([at, value]);
    else if (Array.isArray(value)) value.forEach((v, i) => collectStrings(v, `${at}[${i}]`, out));
    else if (value && typeof value === 'object') {
      for (const [k, v] of Object.entries(value)) collectStrings(v, `${at}.${k}`, out);
    }
  };
  const texts: Array<[string, string]> = [];
  collectStrings({ ...sgc, relatives: sgc.relatives.filter((r) => r.drugKey !== 'cinaciguat'), flaggedClaims: [] }, 'sgc_stimulators', texts);
  assert.ok(texts.length > 40, `expected to scan the whole sGC lesson, scanned ${texts.length} strings`);

  const sentences = texts.flatMap(([where, text]) =>
    text.split(/(?<=[.;])\s+/).map((sentence) => [where, sentence] as [string, string]),
  );
  for (const [where, sentence] of sentences) {
    assert.ok(
      !/heme[- ]independent/i.test(sentence),
      `${where}: calls sGC stimulation heme-independent - that is the ACTIVATOR mechanism (${sentence})`,
    );
    assert.ok(
      !/(?:does not|doesn['’]t|without)\s+(?:need|requir)\w*[^.]{0,40}\b(?:reduced|heme)/i.test(sentence),
      `${where}: says the stimulator does not need reduced heme - stimulators are heme-dependent (${sentence})`,
    );
    // Within the stimulator lesson the oxidized / heme-free enzyme may only be
    // named as the activators' territory.
    if (/oxidi[sz]ed|heme-free|ferric|Fe(?:3\+|³⁺|III)/i.test(sentence)) {
      assert.ok(
        /activator/i.test(sentence),
        `${where}: mentions oxidized/heme-free sGC without placing it with the activators - ` +
          `stimulators cannot act on it (${sentence})`,
      );
    }
  }

  // The nitrate contrast must not imply stimulators escape the reduced-heme requirement.
  const nitrates = sgc.relatives.find((r) => r.drugKey === 'nitroglycerin');
  assert.ok(nitrates, 'sgc_stimulators needs its nitrate contrast relative');
  for (const sentence of `${nitrates!.whatChanged} ${nitrates!.whatItBuys}`.split(/(?<=[.;])\s+/)) {
    if (/reduced/i.test(sentence)) {
      assert.ok(
        /stimulator/i.test(sentence),
        `sgc_stimulators/nitroglycerin: names the reduced-heme requirement as a nitrate weakness without saying ` +
          `stimulators share it (${sentence})`,
      );
    }
  }

  // The heme dependence must actually be taught, not merely not contradicted.
  assert.ok(
    /reduced[^.]{0,40}heme|heme-dependent|Fe(?:2\+|²⁺|II)/i.test(sgc.goal.problemSolved),
    `sgc_stimulators.goal.problemSolved must state that stimulators need the reduced heme (${sgc.goal.problemSolved})`,
  );
  const cinaciguat = sgc.relatives.find((r) => r.drugKey === 'cinaciguat');
  assert.ok(
    cinaciguat && /heme-free|oxidi[sz]ed/i.test(`${cinaciguat.whatChanged} ${cinaciguat.whatItBuys}`),
    'the cinaciguat relative must keep the activator (oxidized/heme-free) contrast',
  );
}

// A guess-first question must not name the group it is asking the student to find.
{
  const sgc = CLASS_LESSONS_BY_ID['sgc_stimulators'];
  const piece = sgc.pieces.find((p) => p.id === 'diaminopyrimidine');
  assert.ok(piece, 'sgc_stimulators needs its diaminopyrimidine piece');
  for (const giveaway of [/NH/, /amino/i, /amine/i, /diaminopyrimidine/i]) {
    assert.ok(
      !giveaway.test(piece!.question),
      `sgc_stimulators/diaminopyrimidine: the question gives its own answer away (${piece!.question})`,
    );
  }

  // A piece whose question asks for two atoms must resolve to two atoms through
  // `pieceAtomSet`, which unions every SMARTS match, exactly as SmilesCanvas
  // paints and hit-tests a region. While it kept only the first match, '[F]'
  // resolved to one fluorine here while the canvas painted both, so the
  // validator and the canvas disagreed about what the piece is.
  const fluorines = sgc.pieces.find((p) => p.id === 'fluorines');
  assert.ok(fluorines, 'sgc_stimulators needs its fluorines piece');
  const fluorineAtoms = pieceAtomSet(rdkit, sgc.prototype.smiles, fluorines!.smarts);
  assert.strictEqual(
    fluorineAtoms?.length,
    2,
    `sgc_stimulators/fluorines asks for two atoms but its SMARTS '${fluorines!.smarts}' resolves to ` +
      `${fluorineAtoms?.length} atom(s) through pieceAtomSet`,
  );
}

// ---------------------------------------------------------------------------
// 4b. Every piece must stay clickable under the canvas's own click resolution.
//
// `pieceAtomSet` now unions every SMARTS match, which is what SmilesCanvas
// paints as one region, so pieces really can share atoms (the benzyl fluorine
// belongs to both the fluorobenzyl arm and the fluorine pair; an aryl methoxy
// SMARTS owns the aromatic carbon it hangs off). SmilesCanvas resolves a click
// on a shared atom with `resolveClickedRegionId`: the smallest region wins,
// ties keep the first-listed region. Shared atoms are therefore fine, but a
// piece every one of whose atoms is claimed by a smaller piece can never be
// clicked correctly, however good its question is.
// ---------------------------------------------------------------------------
for (const classId of HF_CLASS_IDS) {
  const lesson = CLASS_LESSONS_BY_ID[classId];
  const sets = lesson.pieces.map((p) => ({
    id: p.id,
    atoms: pieceAtomSet(rdkit, lesson.prototype.smiles, p.smarts) ?? [],
  }));
  for (const piece of sets) {
    const reachable = piece.atoms.filter((atom) => {
      const owner = sets.reduce<{ id: string; atoms: number[] } | null>((best, candidate) => {
        if (!candidate.atoms.includes(atom)) return best;
        return !best || candidate.atoms.length < best.atoms.length ? candidate : best;
      }, null);
      return owner?.id === piece.id;
    });
    assert.ok(
      reachable.length > 0,
      `${classId}/${piece.id}: every one of its ${piece.atoms.length} painted atoms resolves to a smaller ` +
        'piece, so no click on the structure can ever select it',
    );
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

/** Canonical SMILES of every dot-separated component, in input order. */
function canonicalComponents(smiles: string): string[] {
  return smiles.split('.').map((part) => {
    let mol: any = null;
    try {
      mol = rdkit.get_mol(part);
      return mol && (!mol.is_valid || mol.is_valid()) ? mol.get_smiles() : '';
    } catch {
      return '';
    } finally {
      try { mol?.delete(); } catch { /* ignore */ }
    }
  });
}

// ---------------------------------------------------------------------------
// 7b-i. Per-state scaffold identity for perturbation labs.
//
// Pinning only the baseline state left every other state unguarded: a probe
// that replaced the non-baseline `milrinone-lactate-salt` SMILES with 'CCO'
// (highlightSmarts 'CC') passed the whole suite. That is the shape of the
// original milrinone defect, where two states were drawn as different
// scaffolds. So every state of every perturbation lab is declared here -
// either it IS the lesson prototype, or it is the prototype plus a named
// co-former, or it is a named edit of the prototype SMILES, or it is a
// different molecule pinned to an external reference. Canonical-SMILES
// equality decides every case; molecular weight is never used (the digoxin
// butenolide -> nitrile edit, for one, is nearly MW-neutral).
// ---------------------------------------------------------------------------
type StateExpectation =
  | { relation: 'prototype' }
  | { relation: 'prototype-plus-coformer'; coformer: string; what: string }
  | { relation: 'edit-of-prototype'; replace: string; replacement: string; what: string }
  | { relation: 'other-molecule'; reference: string; what: string };

const PERTURBATION_STATE_EXPECTATIONS: Record<string, StateExpectation> = {
  'digoxin-lactone-k-lab/digoxin-intact-lactone': { relation: 'prototype' },
  'digoxin-lactone-k-lab/digoxin-saturated-lactone': {
    relation: 'edit-of-prototype',
    replace: 'C7=CC(=O)OC7',
    replacement: 'C7CCC(=O)O7',
    what: 'dihydrodigoxin - the C17 butenolide reduced to a saturated lactone',
  },
  'digoxin-lactone-k-lab/digoxin-unsaturated-nitrile': {
    relation: 'edit-of-prototype',
    replace: 'C7=CC(=O)OC7',
    replacement: 'C=CC#N',
    what: 'the ring-opened alpha,beta-unsaturated nitrile bioisostere',
  },
  'digoxin-lactone-k-lab/bufadienolide-6-ring': {
    relation: 'edit-of-prototype',
    replace: 'C7=CC(=O)OC7',
    replacement: 'C7=COC(=O)C=C7',
    what: 'the 6-membered alpha-pyrone lactone of the bufadienolides',
  },
  // Physiological toggle: same molecule, only serum K+ changes.
  'digoxin-lactone-k-lab/digoxin-k-competition': { relation: 'prototype' },
  'milrinone-salt-renal-lab/milrinone-free-base': { relation: 'prototype' },
  'milrinone-salt-renal-lab/milrinone-lactate-salt': {
    relation: 'prototype-plus-coformer',
    coformer: 'CC(O)C(=O)O',
    what: 'lactic acid, the co-former of the IV lactate salt',
  },
  'sacubitril-entresto-activation-lab/sacubitril-prodrug': { relation: 'prototype' },
  'sacubitril-entresto-activation-lab/sacubitrilat-active': {
    relation: 'edit-of-prototype',
    replace: 'CCOC(=O)',
    replacement: 'OC(=O)',
    what: 'sacubitrilat (LBQ657) - the ethyl ester hydrolysed to the free acid',
  },
  'sacubitril-entresto-activation-lab/valsartan-na-cryst': {
    relation: 'other-molecule',
    // PubChem CID 60846 (Valsartan) ConnectivitySMILES, pasted verbatim. The state
    // draws its sodium carboxylate, so [O-] is neutralised before comparison.
    reference: 'CCCCC(=O)N(CC1=CC=C(C=C1)C2=CC=CC=C2C3=NNN=N3)C(C(C)C)C(=O)O',
    what: 'the valsartan partner of the Entresto co-crystal - deliberately not a sacubitril analogue',
  },
};

const declaredStateKeys = new Set<string>();

function checkPerturbationState(
  tag: string,
  blockId: string,
  stateId: string,
  stateSmiles: string,
  prototypeSmiles: string | undefined,
): void {
  const key = `${blockId}/${stateId}`;
  const expectation = PERTURBATION_STATE_EXPECTATIONS[key];
  assert.ok(
    expectation,
    `${tag}: perturbation state '${stateId}' declares no relationship to the lesson prototype - ` +
      `add '${key}' to PERTURBATION_STATE_EXPECTATIONS`,
  );
  declaredStateKeys.add(key);

  const stateCanonical = canonicalSmiles(stateSmiles);
  assert.ok(stateCanonical || stateSmiles.includes('.'), `${tag}/state:${stateId}: SMILES does not parse`);

  if (expectation.relation === 'other-molecule') {
    const reference = canonicalCore(expectation.reference);
    assert.ok(reference, `${tag}/state:${stateId}: pinned reference SMILES does not parse`);
    assert.strictEqual(
      canonicalCore(stateSmiles.replace(/\[O-\]/g, 'O')),
      reference,
      `${tag}/state:${stateId} should draw ${expectation.what}, but it is a different molecule`,
    );
    return;
  }

  assert.ok(
    prototypeSmiles,
    `${tag}/state:${stateId}: relation '${expectation.relation}' needs a lesson prototype to compare against`,
  );
  const protoCanonical = canonicalSmiles(prototypeSmiles!);
  assert.ok(protoCanonical, `${tag}/state:${stateId}: lesson prototype SMILES does not parse`);

  if (expectation.relation === 'prototype') {
    assert.strictEqual(
      stateCanonical,
      protoCanonical,
      `${tag}/state:${stateId} is declared to be the lesson prototype but is a different molecule`,
    );
    return;
  }

  if (expectation.relation === 'prototype-plus-coformer') {
    const components = canonicalComponents(stateSmiles);
    assert.strictEqual(
      components.length,
      2,
      `${tag}/state:${stateId} should be the prototype plus ${expectation.what}, but it has ` +
        `${components.length} component(s)`,
    );
    const coformer = canonicalSmiles(expectation.coformer);
    assert.ok(coformer, `${tag}/state:${stateId}: declared co-former SMILES does not parse`);
    assert.deepStrictEqual(
      [...components].sort(),
      [protoCanonical, coformer].sort(),
      `${tag}/state:${stateId} should be exactly the prototype plus ${expectation.what}`,
    );
    return;
  }

  // edit-of-prototype
  assert.ok(
    prototypeSmiles!.includes(expectation.replace),
    `${tag}/state:${stateId}: the declared edit replaces '${expectation.replace}', which is not in the ` +
      `prototype SMILES - the declaration is stale`,
  );
  const edited = prototypeSmiles!.replace(expectation.replace, expectation.replacement);
  const editedCanonical = canonicalSmiles(edited);
  assert.ok(editedCanonical, `${tag}/state:${stateId}: the declared edit does not produce a valid molecule`);
  assert.notStrictEqual(
    editedCanonical,
    protoCanonical,
    `${tag}/state:${stateId}: the declared edit changes nothing - it is not a perturbation`,
  );
  assert.strictEqual(
    stateCanonical,
    editedCanonical,
    `${tag}/state:${stateId} should be ${expectation.what} (the prototype with '${expectation.replace}' ` +
      `-> '${expectation.replacement}'), but it draws a different molecule`,
  );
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
      checkPerturbationState(tag, block.id, state.id, state.smiles, prototypeSmiles);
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
assert.deepStrictEqual(
  [...declaredStateKeys].sort(),
  Object.keys(PERTURBATION_STATE_EXPECTATIONS).sort(),
  'PERTURBATION_STATE_EXPECTATIONS lists states that no perturbation lab has any more',
);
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
