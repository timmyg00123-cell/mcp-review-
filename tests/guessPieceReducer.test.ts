import assert from 'node:assert';
import {
  guessPieceReducer,
  initialGuessState,
  resolveGuessClick,
  type GuessState,
} from '../src/utils/guessPieceReducer';

const TARGET = 'piece-target';
const OTHER = 'piece-other';
const asking: GuessState = { status: 'asking', misses: 0 };

// 1. Clicking the target from asking -> correct
{
  const s = guessPieceReducer(asking, { type: 'click-piece', pieceId: TARGET }, TARGET);
  assert.strictEqual(s.status, 'correct');
}

// 2. Clicking another piece from asking -> hinted, misses 1, other-piece feedback
{
  const s = guessPieceReducer(asking, { type: 'click-piece', pieceId: OTHER }, TARGET);
  assert.strictEqual(s.status, 'hinted');
  assert.strictEqual(s.misses, 1);
  assert.deepStrictEqual(s.lastFeedback, { kind: 'other-piece', pieceId: OTHER });
}

// 3. Clicking scaffold from asking -> hinted, misses 1, scaffold feedback
{
  const s = guessPieceReducer(asking, { type: 'click-scaffold' }, TARGET);
  assert.strictEqual(s.status, 'hinted');
  assert.strictEqual(s.misses, 1);
  assert.deepStrictEqual(s.lastFeedback, { kind: 'scaffold' });
}

// 4. From hinted: clicking the target -> correct
{
  const hinted = guessPieceReducer(asking, { type: 'click-scaffold' }, TARGET);
  const s = guessPieceReducer(hinted, { type: 'click-piece', pieceId: TARGET }, TARGET);
  assert.strictEqual(s.status, 'correct');
}

// 5. From hinted: second wrong piece click -> revealed, misses 2, feedback updated
{
  const hinted = guessPieceReducer(asking, { type: 'click-piece', pieceId: OTHER }, TARGET);
  const s = guessPieceReducer(hinted, { type: 'click-piece', pieceId: 'piece-third' }, TARGET);
  assert.strictEqual(s.status, 'revealed');
  assert.strictEqual(s.misses, 2);
  assert.deepStrictEqual(s.lastFeedback, { kind: 'other-piece', pieceId: 'piece-third' });
}

// 6. From hinted: second wrong scaffold click -> revealed, misses 2, feedback updated
{
  const hinted = guessPieceReducer(asking, { type: 'click-piece', pieceId: OTHER }, TARGET);
  const s = guessPieceReducer(hinted, { type: 'click-scaffold' }, TARGET);
  assert.strictEqual(s.status, 'revealed');
  assert.strictEqual(s.misses, 2);
  assert.deepStrictEqual(s.lastFeedback, { kind: 'scaffold' });
}

// 7. correct and revealed are terminal: any action returns the same object
{
  const correct: GuessState = { status: 'correct', misses: 0 };
  const revealed: GuessState = { status: 'revealed', misses: 2 };
  const actions = [
    { type: 'click-piece' as const, pieceId: TARGET },
    { type: 'click-piece' as const, pieceId: OTHER },
    { type: 'click-scaffold' as const },
    { type: 'reveal' as const },
  ];
  for (const action of actions) {
    assert.strictEqual(guessPieceReducer(correct, action, TARGET), correct);
    assert.strictEqual(guessPieceReducer(revealed, action, TARGET), revealed);
  }
}

// 8. reveal from asking and hinted -> revealed, misses unchanged
{
  const fromAsking = guessPieceReducer(asking, { type: 'reveal' }, TARGET);
  assert.strictEqual(fromAsking.status, 'revealed');
  assert.strictEqual(fromAsking.misses, 0);

  const hinted: GuessState = { status: 'hinted', misses: 1, lastFeedback: { kind: 'scaffold' } };
  const fromHinted = guessPieceReducer(hinted, { type: 'reveal' }, TARGET);
  assert.strictEqual(fromHinted.status, 'revealed');
  assert.strictEqual(fromHinted.misses, 1);
}

// 9. initialGuessState
{
  assert.strictEqual(initialGuessState({ justShowMe: true, smartsMatched: true }).status, 'revealed');
  assert.strictEqual(initialGuessState({ justShowMe: false, smartsMatched: false }).status, 'revealed');
  assert.strictEqual(initialGuessState({ justShowMe: true, smartsMatched: false }).status, 'revealed');
  const fresh = initialGuessState({ justShowMe: false, smartsMatched: true });
  assert.strictEqual(fresh.status, 'asking');
  assert.strictEqual(fresh.misses, 0);
  assert.strictEqual(initialGuessState({ justShowMe: true, smartsMatched: true }).misses, 0);
}

// 10. resolveGuessClick: a click on any atom of the target piece counts, even
// when that atom is shared with a smaller piece (regionId points elsewhere).
{
  const action = resolveGuessClick(
    { atomIndices: [4, 7], regionId: 'piece-other' },
    TARGET,
    [4, 5, 6],
  );
  assert.deepStrictEqual(action, { type: 'click-piece', pieceId: TARGET });
  const s = guessPieceReducer(asking, action, TARGET);
  assert.strictEqual(s.status, 'correct', 'shared target atom must count as correct');
}

// 11. resolveGuessClick: no target atom, region set -> wrong piece for that region
{
  const action = resolveGuessClick(
    { atomIndices: [9], regionId: 'other' },
    TARGET,
    [4, 5, 6],
  );
  assert.deepStrictEqual(action, { type: 'click-piece', pieceId: 'other' });
}

// 12. resolveGuessClick: no atoms, no region -> scaffold action
{
  const action = resolveGuessClick(
    { atomIndices: [], regionId: null },
    TARGET,
    [4, 5, 6],
  );
  assert.deepStrictEqual(action, { type: 'click-scaffold' });
}

// 13. A bond with only ONE endpoint in the target is not an answer to that piece,
// even when the smallest-region resolution gave the bond to the target.
{
  const action = resolveGuessClick(
    { atomIndices: [4, 9], regionId: TARGET, isBond: true },
    TARGET,
    [4, 5, 6],
  );
  assert.deepStrictEqual(action, { type: 'click-scaffold' }, 'half-in-target bond must not credit the target');
  const s = guessPieceReducer(asking, action, TARGET);
  assert.notStrictEqual(s.status, 'correct', 'half-in-target bond must not mark the target correct');
}

// 14. A bond with BOTH endpoints in the target is a correct answer.
{
  const action = resolveGuessClick(
    { atomIndices: [4, 5], regionId: TARGET, isBond: true },
    TARGET,
    [4, 5, 6],
  );
  assert.deepStrictEqual(action, { type: 'click-piece', pieceId: TARGET });
}

// 15. A bond with one endpoint in the target and a region of another piece is
// a wrong answer for that other piece.
{
  const action = resolveGuessClick(
    { atomIndices: [4, 9], regionId: 'other', isBond: true },
    TARGET,
    [4, 5, 6],
  );
  assert.deepStrictEqual(action, { type: 'click-piece', pieceId: 'other' });
}

console.log('guessPieceReducer tests passed');
