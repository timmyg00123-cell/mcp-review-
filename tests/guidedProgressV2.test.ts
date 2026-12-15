import assert from 'node:assert';
import {
  clearClassProgress,
  isChapterComplete,
  loadClassProgress,
  loadCorrectPieceIds,
  loadJustShowMe,
  loadModuleFocusProgress,
  markPieceRevealed,
  markTransferDone,
  saveJustShowMe,
} from '../src/utils/guidedProgressStorage';
import type { AssembledClassChapter, ClassLesson, PharmacophorePiece } from '../src/types/classLesson';

console.log('Testing guided progress v2...');

function makeStorage(initial: Record<string, string> = {}) {
  const m = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (k: string) => (m.has(k) ? (m.get(k) as string) : null),
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    clear: () => m.clear(),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() { return m.size; },
  };
}
const g = globalThis as unknown as { localStorage?: unknown };
const original = g.localStorage;
function withStorage(storage: unknown, fn: () => void) {
  g.localStorage = storage;
  try { fn(); } finally { g.localStorage = original; }
}

const piece = (id: string) => ({ id } as PharmacophorePiece);
const chapter = (withTransfer: boolean): AssembledClassChapter => ({
  lesson: {
    classId: 'beta_blockers',
    pieces: [piece('a'), piece('b'), piece('m1')],
    ...(withTransfer ? { transferCheck: { drugKey: 'x' } } : {}),
  } as unknown as ClassLesson,
  moduleDrugKeys: [],
  modulePieceIds: ['m1'],
});

// shared across modules
withStorage(makeStorage(), () => {
  markPieceRevealed('beta_blockers', 'a');
  assert.deepStrictEqual(loadClassProgress('beta_blockers').revealedPieceIds, ['a']);
  markPieceRevealed('beta_blockers', 'a');
  assert.deepStrictEqual(loadClassProgress('beta_blockers').revealedPieceIds, ['a']);
  assert.deepStrictEqual(loadClassProgress('other'), { revealedPieceIds: [], transferDone: false });
});

// module-only
withStorage(makeStorage(), () => {
  markPieceRevealed('beta_blockers', 'm1', 'mod1');
  assert.deepStrictEqual(loadModuleFocusProgress('mod1', 'beta_blockers'), ['m1']);
  assert.deepStrictEqual(loadModuleFocusProgress('mod2', 'beta_blockers'), []);
  assert.deepStrictEqual(loadClassProgress('beta_blockers').revealedPieceIds, []);
});

// completion
withStorage(makeStorage(), () => {
  const ch = chapter(true);
  markPieceRevealed('beta_blockers', 'a');
  markPieceRevealed('beta_blockers', 'b');
  markPieceRevealed('beta_blockers', 'm1', 'mod1');
  assert.strictEqual(isChapterComplete(ch, 'mod1'), false);
  markTransferDone('beta_blockers');
  assert.strictEqual(loadClassProgress('beta_blockers').transferDone, true);
  assert.strictEqual(isChapterComplete(ch, 'mod1'), true);
  assert.strictEqual(isChapterComplete(ch, 'mod2'), false); // module piece missing
  assert.strictEqual(isChapterComplete(chapter(false), 'mod1'), true);
});
withStorage(makeStorage(), () => {
  markPieceRevealed('beta_blockers', 'a');
  assert.strictEqual(isChapterComplete(chapter(false), 'mod1'), false);
});

// resilience
{
  withStorage(undefined, () => {
    assert.deepStrictEqual(loadClassProgress('c'), { revealedPieceIds: [], transferDone: false });
    assert.deepStrictEqual(loadModuleFocusProgress('m', 'c'), []);
    assert.strictEqual(loadJustShowMe(), false);
    markPieceRevealed('c', 'a');
    markTransferDone('c');
    saveJustShowMe(true);
    assert.strictEqual(isChapterComplete(chapter(true), 'm'), false);
  });
  const p = 'medchem_guided_progress_v2_';
  withStorage(makeStorage({ [`${p}c`]: '{not json', [`${p}m__c`]: '42', medchem_guided_just_show_me_v1: '%%' }), () => {
    assert.deepStrictEqual(loadClassProgress('c'), { revealedPieceIds: [], transferDone: false });
    assert.deepStrictEqual(loadModuleFocusProgress('m', 'c'), []);
    assert.strictEqual(loadJustShowMe(), false);
    markPieceRevealed('c', 'a'); // recovers
    assert.deepStrictEqual(loadClassProgress('c').revealedPieceIds, ['a']);
  });
  const throwing = { ...makeStorage(), setItem: () => { throw new Error('full'); } };
  withStorage(throwing, () => {
    markPieceRevealed('c', 'a');
    markTransferDone('c');
    saveJustShowMe(true);
  });
}

// just show me
withStorage(makeStorage(), () => {
  assert.strictEqual(loadJustShowMe(), false);
  saveJustShowMe(true);
  assert.strictEqual(loadJustShowMe(), true);
  saveJustShowMe(false);
  assert.strictEqual(loadJustShowMe(), false);
});

// clearClassProgress ("Practice again"): clears the class + module-focus progress
withStorage(makeStorage(), () => {
  markPieceRevealed('c', 'p1', 'm');
  markPieceRevealed('c', 'p2');
  markTransferDone('c');
  clearClassProgress('c', 'm');
  assert.deepStrictEqual(loadClassProgress('c'), { revealedPieceIds: [], transferDone: false });
  assert.deepStrictEqual(loadModuleFocusProgress('m', 'c'), []);
});

// clearClassProgress for one class does not touch another class
withStorage(makeStorage(), () => {
  markPieceRevealed('c', 'p1', 'm');
  markTransferDone('c');
  markPieceRevealed('other', 'q1');
  markTransferDone('other');
  clearClassProgress('c', 'm');
  assert.deepStrictEqual(loadClassProgress('other'), { revealedPieceIds: ['q1'], transferDone: true });
  // without moduleId, only the shared class progress is cleared
  markPieceRevealed('c', 'p1', 'm');
  markPieceRevealed('c', 'p2');
  clearClassProgress('c');
  assert.deepStrictEqual(loadClassProgress('c'), { revealedPieceIds: [], transferDone: false });
  assert.deepStrictEqual(loadModuleFocusProgress('m', 'c'), ['p1']);
});

// clearClassProgress tolerates missing localStorage
withStorage(undefined, () => {
  clearClassProgress('c', 'm');
});

// earned answers survive a revisit; revealed ones are not upgraded
withStorage(makeStorage(), () => {
  markPieceRevealed('c', 'a', undefined, 'correct');
  markPieceRevealed('c', 'b', undefined, 'revealed');
  markPieceRevealed('c', 'm1', 'm', 'correct');
  assert.deepStrictEqual(loadClassProgress('c').correctPieceIds, ['a']);
  assert.deepStrictEqual(loadCorrectPieceIds('m', 'c'), ['a', 'm1']);
  markTransferDone('c', 'correct');
  assert.strictEqual(loadClassProgress('c').transferCorrect, true);
  assert.deepStrictEqual(loadClassProgress('c').correctPieceIds, ['a'], 'marking the transfer keeps earned pieces');
  clearClassProgress('c', 'm');
  assert.deepStrictEqual(loadCorrectPieceIds('m', 'c'), []);
});

console.log('guided progress v2 tests passed');
