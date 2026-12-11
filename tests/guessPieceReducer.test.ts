import assert from 'node:assert';
import {
  guessPieceReducer,
  initialGuessState,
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

console.log('guessPieceReducer tests passed');
