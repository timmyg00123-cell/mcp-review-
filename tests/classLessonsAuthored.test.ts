import assert from 'node:assert';
import { createRequire } from 'node:module';
import { CLASS_LESSONS_BY_ID } from '../src/data/classLessons';
import { CLASS_META } from '../src/data/classLessons/drugClassMap';
import { BUILT_IN_MODULES } from '../src/utils/moduleStorage';
import { assembleModuleLesson } from '../src/utils/moduleLessonAssembly';
import { validateClassLesson, unclickablePieceIds } from '../src/utils/classLessonValidation';
import type { ClassLesson } from '../src/types/classLesson';

const require = createRequire(import.meta.url);
const initRDKit = require('@rdkit/rdkit');
const rdkit = await initRDKit();

/**
 * The class-agnostic authoring contract, enforced on EVERY authored lesson.
 *
 * `classLessonsHeartFailure.test.ts` pins facts specific to the nine heart
 * failure classes. This file pins what is true of any authored class lesson, so
 * a new class is covered the moment it is registered in
 * `src/data/classLessons/index.ts` - no per-module test file per authoring
 * batch, and no silent gap when someone forgets to write one.
 */
console.log('Testing the authoring contract for every authored class lesson...');

const entries = Object.entries(CLASS_LESSONS_BY_ID);
assert.ok(entries.length > 0, 'no authored class lessons are registered');

// ---------------------------------------------------------------------------
// 1. Registry integrity: the key IS the classId, and the class is a real one.
//
// A lesson filed under the wrong key is never found - `moduleLessonAssembly`
// looks it up by the classId the module asks for, so the module silently falls
// back to a generated lesson while the report counts the file as authored.
// ---------------------------------------------------------------------------
for (const [key, lesson] of entries) {
  assert.strictEqual(lesson.classId, key, `registered under "${key}" but classId is "${lesson.classId}"`);
  assert.ok(CLASS_META[key], `"${key}" is not a class in drugClassMap - no module can ever show it`);
}

// ---------------------------------------------------------------------------
// 2. Status and review state.
//
// reviewStatus is the per-lesson review mechanism: 'draft' until the user has
// checked the pharmacology, then 'user-verified'. It must be set, because an
// absent value is indistinguishable from an unreviewed one.
// ---------------------------------------------------------------------------
for (const [key, lesson] of entries) {
  assert.strictEqual(lesson.status, 'authored', `${key}: status must be 'authored'`);
  assert.ok(
    lesson.reviewStatus === 'draft' || lesson.reviewStatus === 'user-verified',
    `${key}: reviewStatus must be 'draft' or 'user-verified', got ${String(lesson.reviewStatus)}`,
  );
}

// ---------------------------------------------------------------------------
// 3. Structural validation, including role order and SMARTS-vs-prototype.
// ---------------------------------------------------------------------------
for (const [key, lesson] of entries) {
  assert.deepStrictEqual(validateClassLesson(lesson, rdkit), [], `${key}: validation problems`);
}

// ---------------------------------------------------------------------------
// 4. Every piece must be reachable by a click.
//
// The canvas awards a click on a shared atom to the smallest region, so a piece
// whose atoms are all claimed by smaller pieces can never be answered - the
// student is asked a question with no winning click. Structure-free lessons
// (protein targets) have no structure and are exempt.
// ---------------------------------------------------------------------------
for (const [key, lesson] of entries) {
  if (lesson.structureFree) continue;
  assert.deepStrictEqual(
    unclickablePieceIds(rdkit, lesson.prototype.smiles, lesson.pieces),
    [],
    `${key}: pieces that no click can ever select`,
  );
}

// ---------------------------------------------------------------------------
// 5. The teaching model's required parts.
//
// Mechanism -> SAR -> guess -> binding theory -> relatives -> transfer check.
// A lesson with no PD piece teaches no mechanism; one with no relatives teaches
// no SAR; one with no transfer check never asks the student to apply it.
// ---------------------------------------------------------------------------
for (const [key, lesson] of entries) {
  assert.ok(
    lesson.pieces.some((p) => p.roleType === 'PD'),
    `${key}: needs at least one PD piece - the mechanism is the lesson`,
  );
  assert.ok(lesson.relatives.length > 0, `${key}: needs relatives - they carry the SAR`);
  for (const r of lesson.relatives) {
    assert.ok(r.whatChanged.trim(), `${key}/${r.drugKey}: relative needs whatChanged`);
    assert.ok(r.whatItBuys.trim(), `${key}/${r.drugKey}: relative needs whatItBuys`);
  }
  assert.ok(lesson.transferCheck, `${key}: needs a transferCheck - the lesson ends by applying the idea`);
}

// ---------------------------------------------------------------------------
// 6. Every PD piece explains its binding.
//
// Structure-free lessons (protein targets) are exempt: their pieces describe
// domain architecture and enzyme catalysis, not a ligand-pocket interaction,
// so a bindingTheory block would be forced prose rather than a measured claim.
// ---------------------------------------------------------------------------
for (const [key, lesson] of entries) {
  for (const piece of lesson.pieces) {
    if (piece.roleType !== 'PD') continue;
    const bt = piece.bindingTheory;
    if (lesson.structureFree && !bt) continue;
    assert.ok(bt, `${key}/${piece.id}: PD piece needs bindingTheory`);
    assert.ok(bt!.partner.trim(), `${key}/${piece.id}: bindingTheory.partner empty`);
    assert.ok(bt!.theory.trim(), `${key}/${piece.id}: bindingTheory.theory empty`);
    assert.ok(bt!.breaksIf.trim(), `${key}/${piece.id}: bindingTheory.breaksIf empty`);
  }
}

// ---------------------------------------------------------------------------
// 7. Cross-links point somewhere real.
// ---------------------------------------------------------------------------
for (const [key, lesson] of entries) {
  for (const other of lesson.alsoSee ?? []) {
    assert.ok(CLASS_META[other], `${key}: alsoSee "${other}" is not a real classId`);
    assert.notStrictEqual(other, key, `${key}: alsoSee points at itself`);
  }
}

// ---------------------------------------------------------------------------
// 8. Prose stays bite-sized.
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

for (const [, lesson] of entries) {
  for (const [name, text] of proseFields(lesson)) {
    assert.ok(text.length <= 600, `${name} is ${text.length} chars (max 600)`);
  }
}

// ---------------------------------------------------------------------------
// 9. Prose guards that are not about one class.
//
// Each fired on real authored text, so each is a regression guard, not a style
// rule.
// ---------------------------------------------------------------------------
for (const [key, lesson] of entries) {
  for (const [name, text] of proseFields(lesson)) {
    // Counting a ring's substituents for the student makes them reject the
    // correct ring when the count is wrong. Say "two OF its substituents".
    assert.ok(
      !/\btwo (?:very small |)substituents\b/.test(text),
      `${name}: claims a ring has exactly two substituents - say "two OF its substituents" instead`,
    );
  }
  for (const claim of lesson.flaggedClaims ?? []) {
    // PubChem's REST XLogP property and the compound page value are the same
    // XLogP3 number; there is no separate "XLogP3-AA" field to blame.
    assert.ok(
      !/XLogP3-AA/.test(claim),
      `${key}: flagged claim invokes an unverified "XLogP3-AA" PubChem field (${claim})`,
    );
  }
}

// ---------------------------------------------------------------------------
// 10. Modules whose every class is authored stay that way.
//
// This is the deliverable of an authoring batch: a module with no auto-generated
// class chapter left. Add a module id here when its last class is authored, and
// the suite will catch a later regression that un-authors one of its classes.
// ---------------------------------------------------------------------------
const MODULES_FULLY_AUTHORED = [
  'heart_failure_mcp2',
  'anticoagulants_mcp2',
  'antihypertensives_4_mcp2',
  'antihypertensives_2_mcp2',
  'exam4_submodule_thyroid',
  'exam4_submodule_corticoids',
  'antihypertensives_1_mcp2',
  'renal_review_mcp2',
  'antiarrhythmics_mcp2',
  'antihypertensives_3_mcp2',
  'antiplatelets_mcp2',
  'antihyperlipidemics_mcp2',
  'respiratory_review_mcp2',
  'exam4_submodule_hpg_gonadal',
  'exam4_master_review',
  'final_exam_mcp2',
];

for (const moduleId of MODULES_FULLY_AUTHORED) {
  const factory = BUILT_IN_MODULES[moduleId];
  assert.ok(factory, `${moduleId} is not a built-in module`);
  const assembled = assembleModuleLesson(factory(), undefined, undefined, undefined, rdkit);
  const generated = assembled.items
    .flatMap((i) => (i.kind === 'class' ? [i.chapter] : []))
    .filter((c) => c.lesson.status !== 'authored')
    .map((c) => c.lesson.classId);
  assert.deepStrictEqual(generated, [], `${moduleId}: still has auto-generated class chapters`);
}

// ---------------------------------------------------------------------------
// 11. A contact measured in more than one lesson keeps one residue set everywhere.
//
// The adrenergic β-hydroxyl contact was measured on 2026-12-13 from deposited
// coordinates, agonists and antagonists, both subtypes (phase3 report, Task 2):
//   β2 + adrenaline 4LDO: β-OH to Asp113 OD1 2.80 Å and Asn312 ND2 2.84 Å
//   β2 + salmeterol 6MXT: β-OH to Asp113 OD1 2.36 Å and Asn312 ND2 3.31 Å
//   β2 + carazolol 2RH1:  β-OH to Asp113 OD1 2.61 Å and Asn312 ND2 2.77 Å
//   β2 + timolol 3D4S:   β-OH to Asn312 ND2 2.51 Å and Asp113 OD1 3.18 Å
//   β1 + noradrenaline 7BU6 / adrenaline 7BTS / carazolol 7BVQ:
//     β-OH to Asp138 and Asn363 (ND2 3.52 / 3.22 / 3.53 Å respectively)
// The TM6 asparagine (Asn293 in β2, Asn344 in β1) is the CATECHOL meta-OH partner
// (4LDO 3.21 Å, 7BU6 2.99 Å, 7BTS 2.77 Å), and the middle TM5 serine
// (Ser204 in β2, Ser229 in β1) makes no ligand contact in any of the seven
// complexes. Two lessons once gave the TM6 asparagine for the β-OH; this section
// keeps that from coming back.
// ---------------------------------------------------------------------------
const ADRENERGIC_IDS = ['beta_blockers', 'catecholamine_inotropes', 'beta2_agonists'];
const MEASURED_BETA_OH_ASNS = ['Asn312', 'Asn363'];
const MEASURED_CATECHOL_SERINES = ['Ser203', 'Ser207', 'Ser228', 'Ser232'];

/** Every string a lesson carries, including partner/keyNumber and flaggedClaims. */
function allLessonStrings(lesson: ClassLesson): string[] {
  const out: string[] = [];
  const walk = (node: unknown) => {
    if (typeof node === 'string') { out.push(node); return; }
    if (Array.isArray(node)) { node.forEach(walk); return; }
    if (node && typeof node === 'object') {
      for (const [k, v] of Object.entries(node)) {
        if (['smiles', 'smarts', 'changedSmarts', 'answerSmarts'].includes(k)) continue;
        walk(v);
      }
    }
  };
  walk(lesson);
  return out;
}

const asnsIn = (text: string) => [...new Set(text.match(/\bAsn\d{3}\b/g) ?? [])];
const sersIn = (text: string) => [...new Set(text.match(/\bSer\d{3}\b/g) ?? [])];
const betaOhPieces = (lesson: ClassLesson) =>
  lesson.pieces.filter((p) => /beta[-_ ]oh|β-hydroxyl|β-oh|ethanolamine/i.test(`${p.id} ${p.label}`));
const catecholPieces = (lesson: ClassLesson) =>
  lesson.pieces.filter((p) => /catechol|saligenin|hydroxymethyl|phenol|ring hydroxyl/i.test(`${p.id} ${p.label}`));

const betaOhSets: Record<string, string[]> = {};
for (const id of ADRENERGIC_IDS) {
  const lesson = CLASS_LESSONS_BY_ID[id];
  assert.ok(lesson, `${id} must stay registered - this section is meaningless without it`);
  const pieces = betaOhPieces(lesson);
  assert.ok(pieces.length > 0, `${id}: no piece found for the β-hydroxyl contact`);
  const text = pieces.map((p) => [p.label, p.explanation, p.bindingTheory?.partner, p.bindingTheory?.keyNumber, p.bindingTheory?.theory].join(' ')).join(' ');
  betaOhSets[id] = asnsIn(text);
  // The β-OH piece must name the measured TM7 asparagine(s) and never the TM6 one.
  for (const wrong of ['Asn293', 'Asn344']) {
    assert.ok(
      !betaOhSets[id].includes(wrong),
      `${id}: names ${wrong} for the β-hydroxyl. Measured in 4LDO/6MXT/2RH1/3D4S (β2) and 7BU6/7BTS/7BVQ (β1), the β-OH goes to Asn312 (β2) / Asn363 (β1); ${wrong} is the catechol meta-OH partner`,
    );
  }
  assert.ok(
    betaOhSets[id].every((a) => MEASURED_BETA_OH_ASNS.includes(a)),
    `${id}: β-hydroxyl piece names ${betaOhSets[id].join(', ') || 'no asparagine'} - only ${MEASURED_BETA_OH_ASNS.join(' / ')} are measured partners`,
  );
}
{
  // Cross-lesson consistency: a lesson may name one subtype only (the β2 lesson has
  // no β1 business), so the sets need not be equal — but each must sit inside the
  // measured pair, and together the lessons must cover both measured partners.
  const union = new Set(Object.values(betaOhSets).flat());
  for (const right of MEASURED_BETA_OH_ASNS) {
    assert.ok(union.has(right), `no adrenergic lesson names the measured β-OH partner ${right}`);
  }
  for (const wrong of ['Asn293', 'Asn344']) {
    assert.ok(!union.has(wrong), `an adrenergic lesson names ${wrong} for the β-hydroxyl - it is the catechol meta-OH partner (Asn312 in β2 / Asn363 in β1 take the β-OH)`);
  }
}

for (const id of ADRENERGIC_IDS) {
  const lesson = CLASS_LESSONS_BY_ID[id];
  for (const p of catecholPieces(lesson)) {
    const text = `${p.explanation} ${p.bindingTheory?.partner ?? ''} ${p.bindingTheory?.keyNumber ?? ''}`;
    const sers = sersIn(text);
    // A sentence MAY name Ser204/Ser229 — but only to say it makes no contact.
    for (const s of text.split(/(?<=[.;])\s+/)) {
      if (!/\bSer(204|229)\b/.test(s)) continue;
      assert.ok(
        /\b(?:no|not|never)\b[^.]{0,80}\bcontact|contact[^.]{0,30}\b(?:no|not|never)\b/i.test(s),
        `${id}/${p.id}: pairs the middle TM5 serine with the catechol as a contact ("${s.slice(0, 140).trim()}…"). Ser204 (β2) / Ser229 (β1) makes no ligand contact in 4LDO, 6MXT, 2RH1, 3D4S, 7BU6, 7BTS or 7BVQ; the contacted serines are Ser203/Ser207 (β2) and Ser228/Ser232 (β1)`,
      );
    }
    assert.ok(
      sers.every((s) => MEASURED_CATECHOL_SERINES.includes(s) || s === 'Ser204' || s === 'Ser229'),
      `${id}/${p.id}: catechol piece names ${sers.join(', ')} - only ${MEASURED_CATECHOL_SERINES.join(' / ')} are measured contacts (Ser204/Ser229 may be named only as non-contacting)`,
    );
  }
}

// Any lesson pairing the TM6 asparagines with the β-OH anywhere (including
// flaggedClaims prose) contradicts the measurements above.
for (const [key, lesson] of entries) {
  const strings = allLessonStrings(lesson);
  for (const text of strings) {
    const sentence = text.split(/(?<=[.;])\s+/);
    for (const s of sentence) {
      assert.ok(
        !(/Asn(293|344)\b[^.]{0,120}\bfor the β-?OH\b/i.test(s) || /\bβ-(?:OH|hydroxyl)\b[^.]{0,120}\bAsn(293|344)\b/i.test(s)),
        `${key}: pairs Asn293/Asn344 with the β-hydroxyl ("${s.slice(0, 160)}…"). The measured β-OH partner is Asn312 (β2) / Asn363 (β1); Asn293/Asn344 hold the catechol meta-OH`,
      );
    }
  }
}

const authoredIds = entries.map(([k]) => k).sort();
console.log(
  `Authoring contract passed: ${authoredIds.length} authored classes, ` +
    `${MODULES_FULLY_AUTHORED.length} fully authored modules ` +
    `(${MODULES_FULLY_AUTHORED.join(', ')})`,
);
