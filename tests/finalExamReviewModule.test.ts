import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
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
