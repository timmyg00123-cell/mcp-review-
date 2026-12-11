import assert from 'node:assert';
import { createRequire } from 'node:module';
import { validateClassLesson, pieceAtomSet } from '../src/utils/classLessonValidation';
import type { ClassLesson, PharmacophorePiece } from '../src/types/classLesson';

const require = createRequire(import.meta.url);
const initRDKit = require('@rdkit/rdkit');
const rdkit = await initRDKit();

const piece = (id: string, roleType: PharmacophorePiece['roleType'], smarts: string): PharmacophorePiece => ({
  id, label: id, roleType, smarts,
  question: 'q', hint: 'h', wrongClickNote: 'w', explanation: 'e', whyItMustBeThere: 'y',
});

const valid: ClassLesson = {
  classId: 'beta_blockers',
  title: 'Beta blockers',
  status: 'authored',
  goal: { target: 'beta receptor', intendedEffect: 'block', problemSolved: 'tachycardia' },
  prototype: { drugKey: 'propranolol', name: 'Propranolol', smiles: 'CC(C)NCC(O)COc1cccc2ccccc12', pharmacophoreSummary: 'ArOCH2CH(OH)CH2NHR' },
  pieces: [piece('chain', 'PD', 'OCC(O)CN'), piece('naph', 'PK', 'c1ccc2ccccc2c1')],
  relatives: [],
  transferCheck: {
    drugKey: 'atenolol', name: 'Atenolol', smiles: 'CC(C)NCC(O)COc1ccc(CC(N)=O)cc1',
    prompt: 'p', answerSmarts: 'OCC(O)CN', explanation: 'e', hint: 'h',
  },
};

assert.deepStrictEqual(validateClassLesson(valid, rdkit), []);
assert.deepStrictEqual(pieceAtomSet(rdkit, 'CCO', '[N]'), []);
assert.strictEqual(pieceAtomSet(rdkit, 'CCO', '[[bad'), null);
assert.ok((pieceAtomSet(rdkit, 'CCO', 'CO') ?? []).length === 2);

const has = (l: ClassLesson, s: string) => {
  const p = validateClassLesson(l, rdkit);
  assert.ok(p.some(m => m.includes(s)), `expected "${s}" in ${JSON.stringify(p)}`);
};

has({ ...valid, pieces: [piece('chain', 'PD', 'C#N'), valid.pieces[1]] }, 'does not match prototype');
has({ ...valid, pieces: [valid.pieces[0], piece('dup', 'PD', 'OCC(O)CN'), valid.pieces[1]] }, 'identical atom set');
has({ ...valid, pieces: [valid.pieces[1], valid.pieces[0]] }, 'role order');
has({ ...valid, pieces: [{ ...valid.pieces[0], hint: ' ' }, valid.pieces[1]] }, 'empty hint');
has({ ...valid, transferCheck: { ...valid.transferCheck!, answerSmarts: 'C#N' } }, 'transfer');

// focus checks
assert.deepStrictEqual(validateClassLesson(valid, rdkit, [{ focusNote: 'n', pieceOrder: ['naph'], pieceOverrides: { chain: { hint: 'x' } }, extraPieces: [piece('x', 'PD', 'CC(C)N')] }]), []);
const f = validateClassLesson(valid, rdkit, [{ focusNote: 'n', pieceOrder: ['nope'], pieceOverrides: { nope2: {} }, extraPieces: [piece('x', 'PD', 'C#N')] }]);
assert.ok(f.some(m => m.includes('nope')) && f.some(m => m.includes('nope2')) && f.some(m => m.includes('extra piece')), JSON.stringify(f));

console.log('classLessonValidation tests passed');
