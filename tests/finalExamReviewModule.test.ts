import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import type { SubStatement } from '../src/types/reviewModule';
import {
  FINAL_EXAM_STRUCTURES,
  getFinalExamStructure,
  withSlideMeta,
} from '../src/data/finalExamStructures';

console.log('Testing Final Exam Structures Registry...');

const requiredIds = [
  // Respiratory (Slides 2-4)
  'betamethasone_17_propionate', 'beclomethasone_dipropionate', 'fluticasone_propionate',
  'hydrocortisone_sodium_phosphate', 'ciclesonide', 'clobetasol_propionate',
  'hydrocortisone', 'prednisone', 'theophylline', 'roflumilast',
  'tiotropium', 'pirbuterol', 'hydrocortisone_sodium_succinate',
  // Diuretics (Slides 5-8)
  'chlorothiazide', 'metolazone', 'indapamide', 'triamterene', 'furosemide', 'polythiazide',
  'acetazolamide', 'mannitol', 'aldosterone', 'spironolactone', 'ethacrynic_acid',
  // Sympatholytics (Slides 9-10, 30)
  'ranolazine', 'norepinephrine', 'atenolol_acid', 'acebutolol',
  'propranolol', 'celiprolol', 'esmolol', 'pindolol', 'clonidine', 'methyldopa',
  // Vasodilators (Slides 11-13)
  'minoxidil', 'hydralazine', 'nifedipine', 'isosorbide_dinitrate', 'clevidipine', 'riociguat',
  // RAAS (Slides 14-15, 32-33)
  'benazepril', 'lisinopril', 'captopril', 'fosinopril',
  'losartan', 'candesartan_cilexetil', 'irbesartan', 'eprosartan',
  'valsartan', 'olmesartan_medoxomil',
  // Lipids (Slide 16)
  'atorvastatin', 'colesevelam', 'ezetimibe', 'fenofibrate',
  // Antiplatelets (Slides 17-18, 31)
  'aspirin', 'ticlopidine', 'tirofiban', 'ticagrelor', 'cangrelor', 'clopidogrel',
  // Anticoagulants (Slides 19-22)
  'heparin_pentasaccharide', 'fondaparinux', 'warfarin', 'dabigatran', 'rivaroxaban',
  // Antiarrhythmics (Slides 23-25)
  'quinidine', 'propafenone', 'lidocaine', 'disopyramide', 'amiodarone',
  // Heart Failure (Slides 26-29)
  'digoxin', 'metoprolol', 'dopamine', 'ivabradine', 'milrinone',
  // Endocrine (Slides 34, 36-39)
  'eplerenone', 'fludrocortisone',
  'estradiol_3_sulfate', 'estriol', 'estrone', 'estradiol',
  'dimethisterone', 'testosterone', 'dihydrotestosterone', 'androstenedione',
  'methyl_6alpha_norethindrone', 'pregnenolone', 'drospirenone', 'norgestimate', 'medroxyprogesterone_acetate',
  'ethinyl_estradiol', 'progesterone', 'flugestone',
  'levothyroxine', 'liothyronine', 'nitro_3p_diiodothyronine', 'methyl_3p_diiodothyronine', 'ethyl_3p_diiodothyronine',
];

const require = createRequire(import.meta.url);
const initRDKit = require('@rdkit/rdkit');
const rdkit = await initRDKit();

let rdkitValidatedCount = 0;

for (const id of requiredIds) {
  const st = FINAL_EXAM_STRUCTURES[id];
  assert.ok(st, `Missing structure in FINAL_EXAM_STRUCTURES: ${id}`);
  assert.equal(st.id, id, `Structure id mismatch for ${id}: got ${st.id}`);
  assert.ok(st.name.trim().length > 0, `Empty name for ${id}`);
  assert.ok(st.chemicalClass.trim().length > 0, `Empty chemicalClass for ${id}`);
  assert.ok(st.pharmacologicalClass.trim().length > 0, `Empty pharmacologicalClass for ${id}`);
  if (!st.isBiologic) {
    const sm = st.canonicalSmiles || st.canonical_smiles || st.smiles;
    assert.ok(sm && sm.trim().length > 0, `Missing SMILES for ${id}`);
    const mol = rdkit.get_mol(sm);
    try {
      assert.ok(mol && (!mol.is_valid || mol.is_valid()), `RDKit failed to parse SMILES for ${id}: ${sm}`);
      rdkitValidatedCount += 1;
    } finally {
      mol?.delete?.();
    }
  }
}

// Verify clone isolation (withSlideMeta & getFinalExamStructure must not mutate source or share nested refs)
const captoprilSource = FINAL_EXAM_STRUCTURES['captopril'];
const origDocLabel = captoprilSource.document_label;
const origOnset = captoprilSource.pkPdHighlights.onset;
const origGroupCount = captoprilSource.keyFunctionalGroups.length;

const clone = getFinalExamStructure('captopril', {
  document_label: 'III (Prototype)',
  pkPdHighlights: { ...captoprilSource.pkPdHighlights, onset: 'Mutated onset check' },
});
assert.equal(clone.document_label, 'III (Prototype)');
assert.equal(clone.pkPdHighlights.onset, 'Mutated onset check');
assert.notEqual(clone, captoprilSource, 'getFinalExamStructure must not return source reference');
assert.notEqual(clone.pkPdHighlights, captoprilSource.pkPdHighlights, 'pkPdHighlights must be cloned');
assert.notEqual(clone.keyFunctionalGroups, captoprilSource.keyFunctionalGroups, 'keyFunctionalGroups array must be cloned');
clone.keyFunctionalGroups.push('TEMP_TEST_GROUP');

assert.equal(captoprilSource.document_label, origDocLabel, 'Source document_label must remain unchanged');
assert.equal(captoprilSource.pkPdHighlights.onset, origOnset, 'Source pkPdHighlights must remain unchanged');
assert.equal(captoprilSource.keyFunctionalGroups.length, origGroupCount, 'Source keyFunctionalGroups must remain unchanged');

const directSlideClone = withSlideMeta(captoprilSource, { sourcePageNumber: 14 });
assert.equal(directSlideClone.sourcePageNumber, 14);
assert.notEqual(directSlideClone.pkPdHighlights, captoprilSource.pkPdHighlights);

assert.throws(
  () => getFinalExamStructure('non_existent_structure_xyz'),
  /non_existent_structure_xyz/,
  'getFinalExamStructure should throw on unknown ID'
);

console.log(`✓ Verified ${requiredIds.length} Final Exam structures (${rdkitValidatedCount} SMILES parsed via RDKit).`);

// ============================================================================
// Task 2 Assertions: 39-Slide Final Exam Module & Exam Registration
// ============================================================================
import { EXAM_DEFINITIONS, getModuleExamId, getExamDefinition } from '../src/types/examTypes';
import {
  ALL_BUILTIN_MODULE_IDS,
  getBuiltInModule,
  loadAllReviewModules,
  getModulesForExam,
} from '../src/utils/moduleStorage';
import { harvestCumulativeFlashcards } from '../src/utils/cumulativeStructureHarvester';
import { getDefaultFinalExamModule, FINAL_EXAM_SLIDE_METADATA } from '../src/data/finalExamReviewModule';

const finalExamDef = EXAM_DEFINITIONS.find((e) => e.id === 'final_exam');
assert.ok(finalExamDef, 'EXAM_DEFINITIONS must include final_exam');
assert.equal(finalExamDef.code, 'Final');
assert.equal(getExamDefinition('final_exam').id, 'final_exam');
assert.ok((ALL_BUILTIN_MODULE_IDS as readonly string[]).includes('final_exam_mcp2'));

const mod = getDefaultFinalExamModule();
assert.equal(mod.id, 'final_exam_mcp2');
assert.equal(getModuleExamId(mod), 'final_exam');
assert.equal(mod.pages.length, 39, 'Final exam module must contain exactly 39 pages matching PDF slides 1-39');

const seenQuestionIds = new Set<number>();
const harvestedSlideStructureIds = new Set<string>();
const mcqs: Array<{ id: number; correctIndex: number }> = [];

for (let i = 0; i < 39; i++) {
  const page = mod.pages[i];
  assert.equal(page.pageNumber, i + 1, `Page index ${i} must have pageNumber ${i + 1}`);
  assert.ok(page.sections.length >= 1, `Slide ${i + 1} must have at least one section`);
  const qs = page.sections.flatMap((s) => s.questions);
  assert.ok(qs.length >= 1, `Slide ${i + 1} must have at least one question`);
  for (const q of qs) {
    assert.ok(!seenQuestionIds.has(q.id), `Duplicate question id ${q.id} on Slide ${i + 1}`);
    seenQuestionIds.add(q.id);
    if (i === 0) {
      assert.ok(
        !q.structuresDisplayed || q.structuresDisplayed.length === 0,
        `Slide 1 Prototype Blueprint Q${q.id} must not expose structuresDisplayed (prevents blind-drill Option a leakage)`
      );
    }
    if (q.type === 'matching') {
      const disp = q.structuresDisplayed || [];
      const dispIds = new Set(disp.map((x) => x.id));
      const tgts = q.matchingTargets || [];
      assert.ok(dispIds.size > 0, `Matching Q${q.id} on Slide ${i + 1} must include structuresDisplayed`);
      assert.ok(
        !tgts.every((t, tIdx) => t.acceptedStructureIds[0] === disp[tIdx]?.id),
        `Matching Q${q.id} targets must not be aligned 1-to-1 with structuresDisplayed`
      );
      for (const [tIdx, t] of tgts.entries()) {
        assert.equal(
          t.id,
          String.fromCharCode(97 + tIdx),
          `Matching Q${q.id} target index ${tIdx} must have sequential id ${String.fromCharCode(97 + tIdx)}`
        );
        for (const aid of t.acceptedStructureIds) {
          assert.ok(dispIds.has(aid), `Matching Q${q.id} target ${t.id} acceptedId ${aid} missing from structuresDisplayed`);
        }
      }
    } else if (q.type === 'ranking') {
      const items = q.rankingItems || [];
      assert.ok(items.length >= 2, `Ranking Q${q.id} must have >=2 rankingItems`);
      const ranks = new Set(items.map((x) => x.correctRank));
      for (let r = 1; r <= items.length; r++) {
        assert.ok(ranks.has(r), `Ranking Q${q.id} missing correctRank ${r}`);
      }
      assert.ok(!items.every((it, idx) => it.correctRank === idx + 1), `Ranking Q${q.id} should not start pre-solved`);
      for (const it of items) {
        assert.ok(
          !/%|most potent|least potent|strongest|weakest|inactive|rank\s*\d/i.test(it.label),
          `Ranking Q${q.id} label must not contain rank or potency spoilers: "${it.label}"`
        );
      }
    } else if (q.type === 'multiple-choice') {
      assert.ok(
        q.options && q.correctIndex !== undefined && q.correctIndex >= 0 && q.correctIndex < q.options.length,
        `MCQ Q${q.id} invalid correctIndex`
      );
      mcqs.push({ id: q.id, correctIndex: q.correctIndex });
      if (q.optionExplanations) {
        assert.equal(q.optionExplanations.length, q.options.length, `MCQ Q${q.id} optionExplanations length mismatch`);
        assert.ok(
          q.optionExplanations[q.correctIndex].startsWith('Correct:'),
          `MCQ Q${q.id} optionExplanations[${q.correctIndex}] must start with "Correct:"`
        );
        for (let optIdx = 0; optIdx < q.options.length; optIdx++) {
          if (optIdx !== q.correctIndex) {
            assert.ok(
              q.optionExplanations[optIdx].startsWith('Incorrect:'),
              `MCQ Q${q.id} optionExplanations[${optIdx}] must start with "Incorrect:"`
            );
          }
        }
      }
    } else if (q.type === 'sub-statements') {
      assert.ok(q.subStatements && q.subStatements.length > 0, `T/F Q${q.id} missing subStatements`);
      for (const sub of q.subStatements) {
        assert.equal(typeof sub.isCorrect, 'boolean', `T/F Q${q.id} sub ${sub.id} missing boolean isCorrect`);
      }
    }
  }
  if (i >= 1) {
    let slideStructCount = 0;
    for (const sec of page.sections) {
      const structs = sec.local_structures || sec.structures || [];
      slideStructCount += structs.length;
      for (const st of structs) {
        harvestedSlideStructureIds.add(st.id);
      }
    }
    assert.ok(slideStructCount > 0, `Slide ${i + 1} must carry at least one local structure`);
  }
}

assert.ok(
  new Set(mcqs.map((q) => q.correctIndex)).size >= 3,
  `MCQs must distribute correctIndex across >=3 answer slots (found ${[...new Set(mcqs.map((q) => q.correctIndex))].join(', ')})`
);

const slide35Q79 = mod.pages[34].sections[0].questions[0];
assert.equal(slide35Q79.id, 9079);
assert.equal(slide35Q79.diagramUrl, '/diagrams/exam4/q21_thyroid_biosynthesis.svg');
const slide35ExpectedCallouts: Array<[string, string]> = [
  ['a', 'NIS'],
  ['b', 'Pendrin'],
  ['c', 'TPO'],
  ['d', 'Thyroglobulin'],
  ['e', 'Lysosomal'],
  ['f', 'MCT8'],
  ['g', 'TBG'],
];
const slide35Statements: SubStatement[] = slide35Q79.subStatements ?? [];
assert.equal(slide35Statements.length, 7, 'Slide 35 Q9079 must cover all 7 callouts a-g');
for (let idx = 0; idx < slide35ExpectedCallouts.length; idx++) {
  const [letter, keyword] = slide35ExpectedCallouts[idx];
  const calloutItem: SubStatement = slide35Statements[idx];
  assert.strictEqual(calloutItem.id, letter, `Slide 35 Q9079 item ${idx} must have id ${letter}`);
  assert.ok(
    (calloutItem.statement ?? '').includes(keyword),
    `Slide 35 Q9079 callout ${letter} must mention "${keyword}" matching q21_thyroid_biosynthesis.svg`
  );
}

for (const reqId of requiredIds) {
  assert.ok(
    harvestedSlideStructureIds.has(reqId),
    `Structure ${reqId} from FINAL_EXAM_STRUCTURES must appear in Slides 2-39 local_structures`
  );
}

assert.equal(FINAL_EXAM_SLIDE_METADATA.length, 39);
const builtIn = getBuiltInModule('final_exam_mcp2');
assert.ok(builtIn && builtIn.pages.length === 39);

const finalCards = harvestCumulativeFlashcards('final_exam');
assert.ok(finalCards.length >= 75, `Expected 75+ unique Final Exam flashcards, got ${finalCards.length}`);

const exam4Cards = harvestCumulativeFlashcards('exam_4');
assert.ok(exam4Cards.length >= 25, `Expected 25+ Exam 4 flashcards, got ${exam4Cards.length}`);

const exam1Cards = harvestCumulativeFlashcards('exam_1');
assert.equal(exam1Cards.length, 52, `Expected 52 preserved Exam 1 flashcards, got ${exam1Cards.length}`);

const finalMods = getModulesForExam('final_exam', loadAllReviewModules());
assert.equal(finalMods.length, 1);
assert.equal(finalMods[0].id, 'final_exam_mcp2');

console.log(`✓ Verified 39-slide Final Exam module (${seenQuestionIds.size} questions, ${finalCards.length} flashcards) & registration.`);
