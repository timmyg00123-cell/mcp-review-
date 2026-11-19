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
