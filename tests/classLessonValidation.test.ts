import assert from 'node:assert';
import { createRequire } from 'node:module';
import { validateClassLesson, pieceAtomSet, unclickablePieceIds } from '../src/utils/classLessonValidation';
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
// One match, so first-match and union agree: this assertion keeps its meaning.
assert.ok((pieceAtomSet(rdkit, 'CCO', 'CO') ?? []).length === 2);

// A SMARTS that matches more than once covers EVERY match, because SmilesCanvas
// paints and hit-tests every match (get_substruct_matches) and unions them into
// one region per piece. Returning only the first match made the validator reason
// about atoms the student never sees as that piece.
assert.deepStrictEqual(
  pieceAtomSet(rdkit, 'COc1ccc(OC)cc1', '[CH3][OX2]c'),
  [0, 1, 2, 5, 6, 7],
  'both methyl ethers of a dimethoxybenzene belong to the piece, not just the first',
);

// Two pieces can paint the same atoms through different match counts: '[F]' is
// two single-atom matches and '[F].[F]' is one two-atom match, so they are the
// same region on the canvas while their first matches differ. Only union
// semantics can see that they are the same piece.
const difluoro: ClassLesson = {
  classId: 'difluoro_fixture',
  title: 'Difluoro fixture',
  status: 'authored',
  goal: { target: 't', intendedEffect: 'e', problemSolved: 'p' },
  prototype: { drugKey: 'd', name: 'D', smiles: 'FCc1ccccc1F', pharmacophoreSummary: 's' },
  pieces: [piece('one-f', 'PD', '[F]'), piece('both-f', 'PK', '[F].[F]')],
  relatives: [],
};
assert.deepStrictEqual(pieceAtomSet(rdkit, 'FCc1ccccc1F', '[F]'), [0, 8]);
assert.deepStrictEqual(pieceAtomSet(rdkit, 'FCc1ccccc1F', '[F].[F]'), [0, 8]);
assert.ok(
  validateClassLesson(difluoro, rdkit).some(m => m.includes('identical atom set')),
  `expected the union-only overlap to be reported: ${JSON.stringify(validateClassLesson(difluoro, rdkit))}`,
);

const has = (l: ClassLesson, s: string) => {
  const p = validateClassLesson(l, rdkit);
  assert.ok(p.some(m => m.includes(s)), `expected "${s}" in ${JSON.stringify(p)}`);
};

has({ ...valid, pieces: [piece('chain', 'PD', 'C#N'), valid.pieces[1]] }, 'does not match prototype');
has({ ...valid, pieces: [valid.pieces[0], piece('dup', 'PD', 'OCC(O)CN'), valid.pieces[1]] }, 'identical atom set');
has({ ...valid, pieces: [valid.pieces[1], valid.pieces[0]] }, 'role order');
has({ ...valid, pieces: [{ ...valid.pieces[0], hint: ' ' }, valid.pieces[1]] }, 'empty hint');
has({ ...valid, transferCheck: { ...valid.transferCheck!, answerSmarts: 'C#N' } }, 'transfer');

// Every drugKey must already be in normalizeDrugKey form, or "in this module"
// promotion silently fails: RelativesPanel compares against module drug keys
// that have been through normalizeDrugKey, so a raw 'sacubitril/valsartan' or
// 'candesartan cilexetil' can never match its own module structure.
has({ ...valid, prototype: { ...valid.prototype, drugKey: 'Propranolol HCl' } }, 'drugKey');
has(
  {
    ...valid,
    relatives: [
      { drugKey: 'candesartan cilexetil', name: 'Candesartan cilexetil', smiles: 'CCOC(=O)N', whatChanged: 'w', whatItBuys: 'b' },
    ],
  },
  'candesartancilexetil',
);
has({ ...valid, transferCheck: { ...valid.transferCheck!, drugKey: 's-18982' } }, 's18982');
assert.deepStrictEqual(
  validateClassLesson(
    {
      ...valid,
      relatives: [
        { drugKey: 'sacubitrilvalsartan', name: 'Sacubitril/valsartan', smiles: 'CCOC(=O)N', whatChanged: 'w', whatItBuys: 'b' },
      ],
    },
    rdkit,
  ),
  [],
  'an already-normalized drugKey must be accepted',
);

// focus checks
assert.deepStrictEqual(validateClassLesson(valid, rdkit, [{ focusNote: 'n', pieceOrder: ['naph'], pieceOverrides: { chain: { hint: 'x' } }, extraPieces: [piece('x', 'PD', 'CC(C)N')] }]), []);
const f = validateClassLesson(valid, rdkit, [{ focusNote: 'n', pieceOrder: ['nope'], pieceOverrides: { nope2: {} }, extraPieces: [piece('x', 'PD', 'C#N')] }]);
assert.ok(f.some(m => m.includes('nope')) && f.some(m => m.includes('nope2')) && f.some(m => m.includes('extra piece')), JSON.stringify(f));

// A piece every one of whose atoms is claimed by a smaller piece can never be
// selected by a click: the canvas gives a shared atom to the smallest region.
// Acetic acid: 'big' is the whole molecule, 'acid' the carboxyl group, 'me' the methyl.
assert.deepStrictEqual(
  unclickablePieceIds(rdkit, 'CC(=O)O', [
    { id: 'big', smarts: 'CC(=O)O' },
    { id: 'acid', smarts: 'C(=O)O' },
    { id: 'me', smarts: '[CH3]' },
  ]),
  ['big'],
);
// A piece whose SMARTS does not match is validation's problem, not this helper's:
// it is not reported here, so it cannot mask a genuinely unclickable piece.
assert.deepStrictEqual(
  unclickablePieceIds(rdkit, 'CCO', [
    { id: 'broken', smarts: 'C#N' },
    { id: 'eth', smarts: 'CCO' },
  ]),
  [],
);
// Every piece owning at least one atom reports nothing.
assert.deepStrictEqual(
  unclickablePieceIds(rdkit, 'CCO', [
    { id: 'me', smarts: '[CH3]' },
    { id: 'oh', smarts: '[OH]' },
  ]),
  [],
);

console.log('classLessonValidation tests passed');
