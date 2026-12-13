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
// student is asked a question with no winning click.
// ---------------------------------------------------------------------------
for (const [key, lesson] of entries) {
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
// ---------------------------------------------------------------------------
for (const [key, lesson] of entries) {
  for (const piece of lesson.pieces) {
    if (piece.roleType !== 'PD') continue;
    const bt = piece.bindingTheory;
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

const authoredIds = entries.map(([k]) => k).sort();
console.log(
  `Authoring contract passed: ${authoredIds.length} authored classes, ` +
    `${MODULES_FULLY_AUTHORED.length} fully authored modules ` +
    `(${MODULES_FULLY_AUTHORED.join(', ')})`,
);
