/**
 * Guess-first state machine for the Guided Learn tab.
 *
 * A student clicks the piece of a structure they think performs a job.
 * Right -> 'correct'. First miss -> 'hinted'. Second miss -> 'revealed'.
 */

export interface GuessState {
  status: 'asking' | 'hinted' | 'correct' | 'revealed';
  misses: number;
  lastFeedback?:
    | { kind: 'other-piece'; pieceId: string }
    | { kind: 'scaffold' };
}

import type { CanvasAtomClickInfo } from '../components/SmilesCanvas';

export type GuessAction =
  | { type: 'click-piece'; pieceId: string }
  | { type: 'click-scaffold' }
  | { type: 'reveal' };

/**
 * Maps a canvas atom click to the reducer action, fairly:
 * 1. any clicked atom in `targetAtoms` -> correct (even if the smallest-region
 *    resolution gave the click to a smaller overlapping piece);
 * 2. otherwise a resolved region -> wrong-piece click for that region;
 * 3. otherwise -> scaffold.
 */
export function resolveGuessClick(
  info: CanvasAtomClickInfo,
  targetId: string,
  targetAtoms: number[],
): GuessAction {
  if (info.isBond) {
    // A bond belongs to the target only when BOTH endpoints are in it. A bond that
    // reaches out of the target is never credited to the target, even when the
    // smallest-region rule resolved it there.
    const both = info.atomIndices.length > 0 && info.atomIndices.every((a) => targetAtoms.includes(a));
    if (both) return { type: 'click-piece', pieceId: targetId };
    if (info.regionId && info.regionId !== targetId) return { type: 'click-piece', pieceId: info.regionId };
    return { type: 'click-scaffold' };
  }
  if (info.atomIndices.some((a) => targetAtoms.includes(a))) {
    return { type: 'click-piece', pieceId: targetId };
  }
  if (info.regionId) {
    return { type: 'click-piece', pieceId: info.regionId };
  }
  return { type: 'click-scaffold' };
}

export function guessPieceReducer(
  state: GuessState,
  action: GuessAction,
  targetPieceId: string,
): GuessState {
  if (state.status === 'correct' || state.status === 'revealed') {
    return state;
  }

  if (action.type === 'reveal') {
    return { status: 'revealed', misses: state.misses, lastFeedback: state.lastFeedback };
  }

  if (action.type === 'click-piece' && action.pieceId === targetPieceId) {
    return { status: 'correct', misses: state.misses, lastFeedback: state.lastFeedback };
  }

  const feedback: NonNullable<GuessState['lastFeedback']> =
    action.type === 'click-piece'
      ? { kind: 'other-piece', pieceId: action.pieceId }
      : { kind: 'scaffold' };

  if (state.status === 'hinted') {
    return { status: 'revealed', misses: 2, lastFeedback: feedback };
  }

  return { status: 'hinted', misses: 1, lastFeedback: feedback };
}

export function initialGuessState(opts: {
  justShowMe: boolean;
  smartsMatched: boolean;
}): GuessState {
  if (opts.justShowMe || !opts.smartsMatched) {
    return { status: 'revealed', misses: 0 };
  }
  return { status: 'asking', misses: 0 };
}
