import type { AssembledClassChapter } from '../types/classLesson';


// ---------------------------------------------------------------------------
// Progress v2: per drug class (shared across modules), plus module-only focus pieces.
// ---------------------------------------------------------------------------

const V2_PREFIX = 'medchem_guided_progress_v2_';
const JUST_SHOW_ME_KEY = 'medchem_guided_just_show_me_v1';

export type ClassProgress = {
  revealedPieceIds: string[];
  transferDone: boolean;
  /** The subset of revealed pieces the student clicked correctly. Absent when none. */
  correctPieceIds?: string[];
  /** Present when the transfer check was answered correctly rather than revealed. */
  transferCorrect?: boolean;
};

export type PieceOutcome = 'correct' | 'revealed';

function readV2(key: string): ClassProgress {
  const empty: ClassProgress = { revealedPieceIds: [], transferDone: false };
  try {
    if (typeof localStorage === 'undefined' || !localStorage) return empty;
    const raw = localStorage.getItem(key);
    if (!raw) return empty;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return empty;
    const p = parsed as Partial<Record<keyof ClassProgress, unknown>>;
    const ids = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
    const correct = ids(p.correctPieceIds);
    return {
      revealedPieceIds: ids(p.revealedPieceIds),
      transferDone: p.transferDone === true,
      ...(correct.length ? { correctPieceIds: correct } : {}),
      ...(p.transferCorrect === true ? { transferCorrect: true } : {}),
    };
  } catch {
    return empty;
  }
}

function writeV2(key: string, value: ClassProgress): void {
  try {
    if (typeof localStorage === 'undefined' || !localStorage) return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or serialization errors
  }
}

export function loadClassProgress(classId: string): ClassProgress {
  return readV2(`${V2_PREFIX}${classId}`);
}

export function loadModuleFocusProgress(moduleId: string, classId: string): string[] {
  return readV2(`${V2_PREFIX}${moduleId}__${classId}`).revealedPieceIds;
}

/** Piece ids answered correctly: shared pieces plus this module's focus pieces. */
export function loadCorrectPieceIds(moduleId: string, classId: string): string[] {
  return [
    ...(loadClassProgress(classId).correctPieceIds ?? []),
    ...(readV2(`${V2_PREFIX}${moduleId}__${classId}`).correctPieceIds ?? []),
  ];
}

/** Marks a piece revealed. With moduleId, stores under the module-only key (focus extraPieces). */
export function markPieceRevealed(
  classId: string,
  pieceId: string,
  moduleId?: string,
  outcome: PieceOutcome = 'revealed',
): void {
  const key = moduleId ? `${V2_PREFIX}${moduleId}__${classId}` : `${V2_PREFIX}${classId}`;
  const current = readV2(key);
  if (current.revealedPieceIds.includes(pieceId)) return;
  writeV2(key, {
    ...current,
    revealedPieceIds: [...current.revealedPieceIds, pieceId],
    ...(outcome === 'correct' ? { correctPieceIds: [...(current.correctPieceIds ?? []), pieceId] } : {}),
  });
}

export function markTransferDone(classId: string, outcome: PieceOutcome = 'revealed'): void {
  const key = `${V2_PREFIX}${classId}`;
  writeV2(key, { ...readV2(key), transferDone: true, ...(outcome === 'correct' ? { transferCorrect: true } : {}) });
}

function removeV2(key: string): void {
  try {
    if (typeof localStorage === 'undefined' || !localStorage) return;
    if (typeof localStorage.removeItem === 'function') {
      localStorage.removeItem(key);
    } else {
      writeV2(key, { revealedPieceIds: [], transferDone: false });
    }
  } catch {
    // Ignore storage errors; a failed clear leaves the old value in place.
  }
}

/**
 * Clears saved progress for a class ("Practice again"): the revealed-piece ids
 * and the transfer-done flag. With `moduleId`, also clears that module's
 * focus-piece progress for the class. Other classes are untouched.
 */
export function clearClassProgress(classId: string, moduleId?: string): void {
  removeV2(`${V2_PREFIX}${classId}`);
  if (moduleId) removeV2(`${V2_PREFIX}${moduleId}__${classId}`);
}

/** Complete when all shared pieces and this module's own pieces are revealed, and the transfer is done if one exists. */
export function isChapterComplete(chapter: AssembledClassChapter, moduleId: string): boolean {
  const classId = chapter.lesson.classId;
  const moduleOnly = new Set(chapter.modulePieceIds);
  const shared = chapter.lesson.pieces.map((p) => p.id).filter((id) => !moduleOnly.has(id));
  const progress = loadClassProgress(classId);
  const revealed = new Set(progress.revealedPieceIds);
  if (!shared.every((id) => revealed.has(id))) return false;
  const moduleRevealed = new Set(loadModuleFocusProgress(moduleId, classId));
  if (!chapter.modulePieceIds.every((id) => moduleRevealed.has(id))) return false;
  if (chapter.lesson.transferCheck && !progress.transferDone) return false;
  return true;
}

export function loadJustShowMe(): boolean {
  try {
    if (typeof localStorage === 'undefined' || !localStorage) return false;
    return localStorage.getItem(JUST_SHOW_ME_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveJustShowMe(v: boolean): void {
  try {
    if (typeof localStorage === 'undefined' || !localStorage) return;
    localStorage.setItem(JUST_SHOW_ME_KEY, v ? 'true' : 'false');
  } catch {
    // ignore
  }
}
