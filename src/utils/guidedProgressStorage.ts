import type { AssembledClassChapter } from '../types/classLesson';

const STORAGE_KEY_PREFIX = 'medchem_guided_progress_v1_';

function getStorageKey(moduleId: string): string {
  return `${STORAGE_KEY_PREFIX}${moduleId}`;
}

/**
 * Loads the list of completed guided-learning chapter IDs for a module from localStorage.
 */
export function loadCompletedChapters(moduleId: string): string[] {
  if (typeof localStorage === 'undefined') {
    return [];
  }

  try {
    const raw = localStorage.getItem(getStorageKey(moduleId));
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

/**
 * Toggles completion status for a chapter ID, persists the updated list, and returns it.
 */
export function toggleCompletedChapter(moduleId: string, chapterId: string): string[] {
  const current = loadCompletedChapters(moduleId);
  const updated = current.includes(chapterId)
    ? current.filter((id) => id !== chapterId)
    : [...current, chapterId];

  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(getStorageKey(moduleId), JSON.stringify(updated));
    } catch {
      // Ignore storage quota or serialization errors
    }
  }

  return updated;
}

// ---------------------------------------------------------------------------
// Progress v2: per drug class (shared across modules), plus module-only focus pieces.
// ---------------------------------------------------------------------------

const V2_PREFIX = 'medchem_guided_progress_v2_';
const JUST_SHOW_ME_KEY = 'medchem_guided_just_show_me_v1';

export type ClassProgress = { revealedPieceIds: string[]; transferDone: boolean };

function readV2(key: string): ClassProgress {
  const empty: ClassProgress = { revealedPieceIds: [], transferDone: false };
  try {
    if (typeof localStorage === 'undefined' || !localStorage) return empty;
    const raw = localStorage.getItem(key);
    if (!raw) return empty;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return empty;
    const p = parsed as { revealedPieceIds?: unknown; transferDone?: unknown };
    return {
      revealedPieceIds: Array.isArray(p.revealedPieceIds)
        ? p.revealedPieceIds.filter((x): x is string => typeof x === 'string')
        : [],
      transferDone: p.transferDone === true,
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

/** Marks a piece revealed. With moduleId, stores under the module-only key (focus extraPieces). */
export function markPieceRevealed(classId: string, pieceId: string, moduleId?: string): void {
  const key = moduleId ? `${V2_PREFIX}${moduleId}__${classId}` : `${V2_PREFIX}${classId}`;
  const current = readV2(key);
  if (current.revealedPieceIds.includes(pieceId)) return;
  writeV2(key, { ...current, revealedPieceIds: [...current.revealedPieceIds, pieceId] });
}

export function markTransferDone(classId: string): void {
  const key = `${V2_PREFIX}${classId}`;
  writeV2(key, { ...readV2(key), transferDone: true });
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
