import assert from 'node:assert';
import { normalizeDrugKey } from '../src/data/classLessons/drugKey';
import { resolveClassId, resolveAlsoSee, CLASS_META, DRUG_CLASS_MAP, DRUG_ALSO_SEE } from '../src/data/classLessons/drugClassMap';
import { BUILT_IN_MODULES } from '../src/utils/moduleStorage';
import { extractStructures } from '../src/utils/guidedLessonFallback';

assert.strictEqual(normalizeDrugKey('Metoprolol Tartrate'), 'metoprolol');
assert.strictEqual(normalizeDrugKey('Lopressor (metoprolol)'), 'lopressor');
assert.strictEqual(normalizeDrugKey('Levalbuterol'), 'levalbuterol');
assert.strictEqual(normalizeDrugKey('Esomeprazole Sodium'), 'esomeprazole');
assert.strictEqual(normalizeDrugKey('(R)-albuterol'), 'r_albuterol');
assert.strictEqual(normalizeDrugKey('(S)-albuterol'), 's_albuterol');
assert.notStrictEqual(normalizeDrugKey('(S)-albuterol'), normalizeDrugKey('Salbuterol'));
assert.strictEqual(normalizeDrugKey('Salbuterol'), 'salbuterol');

// Release-form suffixes, after a salt word or on their own, must not defeat the
// lookup (the plan's own Review Focus #2 scenario: "Metoprolol Succinate ER" is
// how a product is named on a slide). Only a whole trailing word after a space is
// stripped, so "Carvedilol" keeps its "il" and "Nifedipine" its final "e".
assert.strictEqual(normalizeDrugKey('Metoprolol Succinate ER'), 'metoprolol');
assert.strictEqual(normalizeDrugKey('Metoprolol ER Succinate'), 'metoprolol');
assert.strictEqual(normalizeDrugKey('Nifedipine XL'), 'nifedipine');
assert.strictEqual(normalizeDrugKey('Diltiazem CD'), 'diltiazem');
assert.strictEqual(normalizeDrugKey('Metoprolol Tartrate'), 'metoprolol'); // unchanged behaviour
assert.strictEqual(normalizeDrugKey('Carvedilol'), 'carvedilol'); // no false strip
assert.strictEqual(resolveClassId({ name: 'Metoprolol Succinate ER' }), 'beta_blockers');

assert.strictEqual(resolveClassId({ name: 'Lopressor (metoprolol tartrate)', genericName: 'Metoprolol' }), 'beta_blockers');
assert.strictEqual(resolveClassId({ name: 'METOPROLOL' }), 'beta_blockers');
assert.strictEqual(resolveClassId({ name: 'Lopressor (metoprolol tartrate)' }), 'beta_blockers'); // generic only inside parentheses
assert.strictEqual(resolveClassId({ name: 'sacubitril' }), 'neprilysin_inhibitors');
assert.strictEqual(resolveClassId({ name: 'valsartan' }), 'arbs');
assert.strictEqual(resolveClassId({ name: 'Unknownazole' }), undefined);
assert.strictEqual(resolveClassId({ name: 'Entresto', brandNames: ['Lisinopril'] }), 'ace_inhibitors');
assert.strictEqual(resolveClassId({ name: 'x', tradeName: 'Digoxin' }), 'cardiac_glycosides');
assert.strictEqual(resolveClassId({ name: 'constructor' }), undefined);

for (const classId of new Set(Object.values(DRUG_CLASS_MAP))) {
  assert.ok(CLASS_META[classId], `CLASS_META missing ${classId}`);
}

// Coverage: every structure in every built-in module resolves to a class.
const unmapped: string[] = [];
for (const [id, factory] of Object.entries(BUILT_IN_MODULES))
  for (const s of extractStructures(factory()))
    if (!resolveClassId(s)) unmapped.push(`${id}: ${s.genericName || s.name}`);
assert.deepStrictEqual(unmapped, []);
for (const classId of new Set(Object.values(DRUG_CLASS_MAP))) assert.ok(CLASS_META[classId], `missing CLASS_META for ${classId}`);
assert.ok(Object.keys(CLASS_META).length >= 40 && Object.keys(CLASS_META).length <= 110);

// P2Y12 split: ADP is the endogenous agonist, not an antagonist; ticagrelor is not a nucleotide analog.
const adpClass = resolveClassId({ name: 'Adenosine Diphosphate (ADP)' });
assert.strictEqual(adpClass, 'endogenous_p2y12_agonists');
assert.ok(!/antagonist/i.test(CLASS_META[adpClass!].title));
assert.notStrictEqual(resolveClassId({ name: 'Ticagrelor' }), resolveClassId({ name: 'Cangrelor' }));
assert.strictEqual(resolveClassId({ name: 'Cangrelor' }), 'nucleotide_p2y12_antagonists');
assert.strictEqual(resolveClassId({ name: 'Clopidogrel' }), 'thienopyridines');

// Secondary mechanisms ("also see").
assert.ok(resolveAlsoSee({ name: 'Carvedilol' }).includes('alpha1_blockers'));
assert.ok(resolveAlsoSee({ name: 'Labetalol' }).includes('alpha1_blockers'));
assert.ok(resolveAlsoSee({ name: 'Sotalol' }).includes('class_iii_antiarrhythmics'));
assert.ok(resolveAlsoSee({ name: 'Ensifentrine' }).includes('pde3_inhibitors'));
assert.ok(resolveAlsoSee({ name: 'Spironolactone' }).includes('ar_antagonists'));
assert.ok(resolveAlsoSee({ name: 'Betapace (sotalol hydrochloride)' }).includes('class_iii_antiarrhythmics')); // parenthetical path
assert.deepStrictEqual(resolveAlsoSee({ name: 'Unknownazole' }), []);
assert.deepStrictEqual(resolveAlsoSee({ name: 'Furosemide' }), []);
for (const [key, ids] of Object.entries(DRUG_ALSO_SEE)) {
  const primary = DRUG_CLASS_MAP[key];
  assert.ok(primary, `DRUG_ALSO_SEE key ${key} has no primary class`);
  assert.ok(ids.length > 0, `empty DRUG_ALSO_SEE for ${key}`);
  for (const id of ids) {
    assert.ok(CLASS_META[id], `DRUG_ALSO_SEE ${key} -> unknown class ${id}`);
    assert.notStrictEqual(id, primary, `DRUG_ALSO_SEE ${key} repeats its primary class`);
  }
}
console.log('drugClassMap tests passed');
