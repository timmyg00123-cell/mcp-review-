import type { FlashcardItem } from '../types/cumulativeStudy.js';
import { getTopDrugClinicalMonograph } from '../data/topDrugsClinicalData.js';
import { THERAPEUTIC_CATEGORIES } from '../data/topDrugsTaxonomyData.js';

export type DrugDeckMode = 'curriculum' | 'top200' | 'all';

export type DrugDeckStatus =
  | 'in-active-queue'
  | 'in-deck-mastered'
  | 'in-deck-suspended'
  | 'in-deck-filtered'
  | 'other-deck';

export interface DrugSearchEntry {
  id: string;
  deckIds: Partial<Record<'curriculum' | 'top200', string>>;
  allIds: string[];
  genericName: string;
  brandNames: string[];
  sectionLabel: string;
  sectionKey: string;
  sectionType: 'taxonomy' | 'curriculum';
  sectionClassNumber?: number;
  sectionModuleId?: string;
  sectionColor: string;
  subclass: string;
  decks: Array<'curriculum' | 'top200'>;
  boxedWarning?: string;
  pearl?: string;
  card: FlashcardItem;
}

export interface RailFilterState {
  scope: 'all' | 'current-deck' | 'boxed-warning' | string;
  sortBy: 'section' | 'generic-asc' | 'brand-asc';
}

export interface WindowedItem<T> {
  item: T;
  index: number;
  offset: number;
}

const SECTION_PALETTE = [
  '#f43f5e', // rose
  '#06b6d4', // cyan
  '#f59e0b', // amber
  '#10b981', // emerald
  '#a855f7', // purple
  '#38bdf8', // sky
  '#ec4899', // pink
  '#f97316', // orange
  '#6366f1', // indigo
  '#14b8a6', // teal
  '#eab308', // yellow
  '#8b5cf6', // violet
];

const CLASS_NUMBER_TO_LABEL = new Map<number, string>(
  THERAPEUTIC_CATEGORIES.map((c) => [c.classNumber, c.categoryName])
);

function normalizeForKey(raw: string): string {
  return raw.toLowerCase().trim().replace(/\s+/g, ' ');
}

function normalizeForSearch(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\bhctz\b/g, 'hydrochlorothiazide')
    .replace(/\bapap\b/g, 'acetaminophen')
    .trim();
}

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

export function getSectionColor(sectionKey: string, classNumber?: number): string {
  if (typeof classNumber === 'number' && Number.isFinite(classNumber)) {
    return SECTION_PALETTE[(Math.abs(classNumber) - 1) % SECTION_PALETTE.length];
  }
  return SECTION_PALETTE[hashString(sectionKey) % SECTION_PALETTE.length];
}

export function isOfficialBoxedWarningText(text?: string): boolean {
  if (!text) return false;
  const lower = text.trim().toLowerCase();
  if (!lower) return false;
  return !lower.startsWith('no boxed warning') && !lower.startsWith('none');
}

/**
 * Deduplicated union of Curriculum + Top 200 flashcards keyed by normalized generic name.
 * Prefers Curriculum FlashcardItem when a drug exists in both decks, while enriching missing
 * taxonomy metadata from the Top 200 card when available.
 */
export function buildAllDrugsDeck(
  curriculumCards: FlashcardItem[],
  top200Cards: FlashcardItem[]
): FlashcardItem[] {
  const byGeneric = new Map<string, FlashcardItem>();

  for (const card of curriculumCards) {
    const key = normalizeForKey(card.drugName);
    if (!byGeneric.has(key)) {
      byGeneric.set(key, card);
    }
  }

  for (const topCard of top200Cards) {
    const key = normalizeForKey(topCard.drugName);
    const existing = byGeneric.get(key);
    if (!existing) {
      byGeneric.set(key, topCard);
    } else if (
      existing.structure &&
      topCard.structure &&
      (existing.structure.therapeuticClassNumber === undefined ||
        existing.structure.therapeuticClassNumber === null) &&
      topCard.structure.therapeuticClassNumber !== undefined
    ) {
      byGeneric.set(key, {
        ...existing,
        structure: {
          ...existing.structure,
          therapeuticClassNumber: topCard.structure.therapeuticClassNumber,
          therapeuticCategory:
            existing.structure.therapeuticCategory ?? topCard.structure.therapeuticCategory,
          brandNames:
            existing.structure.brandNames && existing.structure.brandNames.length > 0
              ? existing.structure.brandNames
              : topCard.structure.brandNames,
        },
      });
    }
  }

  return Array.from(byGeneric.values());
}

function formatModuleLabel(moduleId: string): string {
  return moduleId
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Builds the unified searchable catalog across Curriculum + Top 200 decks.
 */
export function buildDrugSearchCatalog(
  curriculumCards: FlashcardItem[],
  top200Cards: FlashcardItem[]
): DrugSearchEntry[] {
  const curriculumMap = new Map<string, FlashcardItem>();
  for (const c of curriculumCards) {
    const k = normalizeForKey(c.drugName);
    if (!curriculumMap.has(k)) curriculumMap.set(k, c);
  }

  const top200Map = new Map<string, FlashcardItem>();
  for (const c of top200Cards) {
    const k = normalizeForKey(c.drugName);
    if (!top200Map.has(k)) top200Map.set(k, c);
  }

  const mergedCards = buildAllDrugsDeck(curriculumCards, top200Cards);

  const entries: DrugSearchEntry[] = mergedCards.map((card) => {
    const key = normalizeForKey(card.drugName);
    const inCurriculum = curriculumMap.has(key);
    const inTop200 = top200Map.has(key);
    const decks: Array<'curriculum' | 'top200'> = [];
    if (inCurriculum) decks.push('curriculum');
    if (inTop200) decks.push('top200');

    const currCard = curriculumMap.get(key);
    const topCard = top200Map.get(key);
    const deckIds: Partial<Record<'curriculum' | 'top200', string>> = {};
    if (currCard) deckIds.curriculum = currCard.structureId;
    if (topCard) deckIds.top200 = topCard.structureId;
    const allIds = Array.from(
      new Set(
        [card.structureId, deckIds.curriculum, deckIds.top200].filter(
          (v): v is string => Boolean(v)
        )
      )
    );
    const monograph = getTopDrugClinicalMonograph(card.drugName);

    const brandSet = new Set<string>();
    for (const b of card.structure?.brandNames ?? []) {
      if (b && b.trim()) brandSet.add(b.trim());
    }
    for (const b of topCard?.structure?.brandNames ?? []) {
      if (b && b.trim()) brandSet.add(b.trim());
    }
    for (const b of monograph?.brandNames ?? []) {
      if (b && b.trim()) brandSet.add(b.trim());
    }

    const classNum =
      card.structure?.therapeuticClassNumber ?? topCard?.structure?.therapeuticClassNumber;
    const rawModuleId =
      card.moduleIds.find((m) => m !== 'top-drugs-taxonomy') ?? card.moduleIds[0] ?? 'curriculum';

    let sectionLabel: string;
    let sectionKey: string;
    let sectionType: 'taxonomy' | 'curriculum';
    let sectionClassNumber: number | undefined;
    let sectionModuleId: string | undefined;

    if (typeof classNum === 'number') {
      sectionType = 'taxonomy';
      sectionClassNumber = classNum;
      sectionKey = `tax-${classNum}`;
      sectionLabel =
        card.structure?.therapeuticCategory ??
        topCard?.structure?.therapeuticCategory ??
        CLASS_NUMBER_TO_LABEL.get(classNum) ??
        `Class ${classNum}`;
    } else {
      sectionType = 'curriculum';
      sectionModuleId = rawModuleId;
      sectionKey = `mod-${rawModuleId}`;
      sectionLabel = `Curriculum · ${formatModuleLabel(rawModuleId)}`;
    }

    const subclass =
      card.structure?.specificPharmacologicClass ??
      topCard?.structure?.specificPharmacologicClass ??
      monograph?.pharmacologicClass ??
      card.structure?.pharmacologicalClass ??
      'Pharmacology';

    const boxedWarning = isOfficialBoxedWarningText(monograph?.blackBoxWarning)
      ? monograph!.blackBoxWarning
      : undefined;

    const pearl =
      monograph?.administrationAndCounseling?.[0] ??
      monograph?.mechanismOfAction ??
      card.structure?.moa_summary ??
      card.structure?.moa ??
      card.structure?.sarNotes ??
      undefined;

    return {
      id: card.structureId,
      deckIds,
      allIds,
      genericName: card.drugName,
      brandNames: Array.from(brandSet),
      sectionLabel,
      sectionKey,
      sectionType,
      sectionClassNumber,
      sectionModuleId,
      sectionColor: getSectionColor(sectionKey, sectionClassNumber),
      subclass,
      decks,
      boxedWarning,
      pearl,
      card,
    };
  });

  // Default ordering: by section (taxonomy class number first, then curriculum), then generic name
  entries.sort((a, b) => {
    if (a.sectionClassNumber !== undefined && b.sectionClassNumber !== undefined) {
      if (a.sectionClassNumber !== b.sectionClassNumber) {
        return a.sectionClassNumber - b.sectionClassNumber;
      }
    } else if (a.sectionClassNumber !== undefined) {
      return -1;
    } else if (b.sectionClassNumber !== undefined) {
      return 1;
    } else {
      const secCmp = a.sectionLabel.localeCompare(b.sectionLabel);
      if (secCmp !== 0) return secCmp;
    }
    return a.genericName.localeCompare(b.genericName);
  });

  return entries;
}

export function searchDrugCatalog(
  catalog: DrugSearchEntry[],
  query: string,
  limit = 12
): DrugSearchEntry[] {
  const qNorm = normalizeForSearch(query);
  if (!qNorm) return [];

  const scored: Array<{ entry: DrugSearchEntry; score: number }> = [];

  for (const entry of catalog) {
    const genNorm = normalizeForSearch(entry.genericName);
    const brandsNorm = entry.brandNames.map(normalizeForSearch);
    const secNorm = normalizeForSearch(entry.sectionLabel);
    const subNorm = normalizeForSearch(entry.subclass);

    let score = 0;
    if (genNorm === qNorm || brandsNorm.some((b) => b === qNorm)) {
      score = 100;
    } else if (genNorm.startsWith(qNorm) || brandsNorm.some((b) => b.startsWith(qNorm))) {
      score = 80;
    } else if (
      genNorm.split(' ').some((tok) => tok.startsWith(qNorm)) ||
      brandsNorm.some((b) => b.split(' ').some((tok) => tok.startsWith(qNorm)))
    ) {
      score = 65;
    } else if (genNorm.includes(qNorm) || brandsNorm.some((b) => b.includes(qNorm))) {
      score = 50;
    } else if (secNorm.includes(qNorm) || subNorm.includes(qNorm)) {
      score = 25;
    }

    if (score > 0) {
      scored.push({ entry, score });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.entry.genericName.localeCompare(b.entry.genericName);
  });

  return scored.slice(0, limit).map((s) => s.entry);
}

export function resolveCardStatus(
  entry: DrugSearchEntry,
  ctx: {
    activeDeckMode: DrugDeckMode;
    currentDeckCardIds: Set<string>;
    activeQueueIds: string[];
    currentIndex: number;
    masteredIds: Set<string>;
    suspendedIds: Set<string>;
  }
): DrugDeckStatus {
  const candidateIds = entry.allIds.length > 0 ? entry.allIds : [entry.id];
  const inCurrentDeck =
    ctx.activeDeckMode === 'all' ||
    candidateIds.some((id) => ctx.currentDeckCardIds.has(id)) ||
    entry.decks.includes(ctx.activeDeckMode);

  if (!inCurrentDeck) {
    return 'other-deck';
  }

  if (candidateIds.some((id) => ctx.suspendedIds.has(id))) {
    return 'in-deck-suspended';
  }

  let queueIdx = -1;
  for (const id of candidateIds) {
    const idx = ctx.activeQueueIds.indexOf(id);
    if (idx !== -1) {
      queueIdx = idx;
      break;
    }
  }

  if (
    candidateIds.some((id) => ctx.masteredIds.has(id)) ||
    (queueIdx !== -1 && queueIdx < ctx.currentIndex)
  ) {
    return 'in-deck-mastered';
  }

  if (queueIdx !== -1 && queueIdx >= ctx.currentIndex) {
    return 'in-active-queue';
  }

  return 'in-deck-filtered';
}

export function filterAndSortCatalog(
  catalog: DrugSearchEntry[],
  filter: RailFilterState,
  currentDeckIds: Set<string>
): DrugSearchEntry[] {
  let list = catalog;

  if (filter.scope === 'current-deck') {
    list = catalog.filter((e) => e.allIds.some((id) => currentDeckIds.has(id)));
  } else if (filter.scope === 'boxed-warning') {
    list = catalog.filter((e) => Boolean(e.boxedWarning));
  } else if (filter.scope !== 'all') {
    list = catalog.filter((e) => e.sectionKey === filter.scope);
  }

  const sorted = [...list];
  if (filter.sortBy === 'generic-asc') {
    sorted.sort((a, b) => a.genericName.localeCompare(b.genericName));
  } else if (filter.sortBy === 'brand-asc') {
    sorted.sort((a, b) => {
      const aBrand = a.brandNames[0] ?? a.genericName;
      const bBrand = b.brandNames[0] ?? b.genericName;
      return aBrand.localeCompare(bBrand);
    });
  }
  // 'section' preserves buildDrugSearchCatalog's section-grouped order

  return sorted;
}

/**
 * Returns a symmetric window of items centered on centerIndex (default radius = 3 -> 7 items).
 * Wraps seamlessly when items.length >= 2*radius + 1; returns only unique items when shorter.
 */
export function getWindowedItems<T>(
  items: T[],
  centerIndex: number,
  radius = 3
): Array<WindowedItem<T>> {
  const len = items.length;
  if (len === 0) return [];

  const safeCenter = ((centerIndex % len) + len) % len;
  const fullWindowSize = radius * 2 + 1;

  if (len >= fullWindowSize) {
    const out: Array<WindowedItem<T>> = [];
    for (let offset = -radius; offset <= radius; offset++) {
      const idx = ((safeCenter + offset) % len + len) % len;
      out.push({ item: items[idx], index: idx, offset });
    }
    return out;
  }

  // Fewer than 7 unique items: render each unique item once without duplicates
  return items.map((item, idx) => ({
    item,
    index: idx,
    offset: idx - safeCenter,
  }));
}
