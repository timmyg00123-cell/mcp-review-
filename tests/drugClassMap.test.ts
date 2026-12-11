import assert from 'node:assert';
import { normalizeDrugKey } from '../src/data/classLessons/drugKey';
import { resolveClassId, CLASS_META, DRUG_CLASS_MAP } from '../src/data/classLessons/drugClassMap';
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
console.log('drugClassMap tests passed');
