import type { CuratedDrugMonograph, TherapeuticCategory } from '../types/flashcard';

export type LiteDeckStatus = 'in-active-queue' | 'mastered' | 'other-category';

export interface LiteRailFilterState {
  scope: 'all' | 'current-category' | 'boxed-warning' | TherapeuticCategory;
  sortBy: 'category' | 'generic-asc' | 'brand-asc';
}

export interface WindowedItem<T> {
  item: T;
  index: number;
  offset: number;
}

export const CATEGORY_COLOR_MAP: Record<
  TherapeuticCategory,
  { hex: string; pill: string; border: string }
> = {
  'Cardiovascular & RAAS': {
    hex: '#f43f5e',
    pill: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    border: 'border-rose-500/40',
  },
  'Diuretics & Electrolytes': {
    hex: '#06b6d4',
    pill: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    border: 'border-cyan-500/40',
  },
  'Gout & Musculoskeletal': {
    hex: '#f59e0b',
    pill: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    border: 'border-amber-500/40',
  },
  'Antilipemics & Metabolic': {
    hex: '#10b981',
    pill: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    border: 'border-emerald-500/40',
  },
  Antithrombotics: {
    hex: '#a855f7',
    pill: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    border: 'border-purple-500/40',
  },
  Respiratory: {
    hex: '#38bdf8',
    pill: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    border: 'border-sky-500/40',
  },
  Dermatologics: {
    hex: '#ec4899',
    pill: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
    border: 'border-pink-500/40',
  },
  'Vitamins & Analgesics': {
    hex: '#f97316',
    pill: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    border: 'border-orange-500/40',
  },
};

function normalizeForSearch(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\bhctz\b/g, 'hydrochlorothiazide')
    .replace(/\bapap\b/g, 'acetaminophen')
    .trim();
}

export function hasOfficialBoxedWarning(boxedWarning?: string): boolean {
  if (!boxedWarning) return false;
  const lower = boxedWarning.trim().toLowerCase();
  if (!lower) return false;
  return !lower.startsWith('no boxed warning') && !lower.startsWith('none');
}

export function searchMonographs(
  monographs: CuratedDrugMonograph[],
  query: string,
  limit = 10
): CuratedDrugMonograph[] {
  const qNorm = normalizeForSearch(query);
  if (!qNorm) return [];

  const scored: Array<{ item: CuratedDrugMonograph; score: number }> = [];

  for (const m of monographs) {
    const genNorm = normalizeForSearch(m.genericName);
    const brandsNorm = m.brandNames.map(normalizeForSearch);
    const catNorm = normalizeForSearch(m.therapeuticCategory);
    const subNorm = normalizeForSearch(m.pharmacologicSubclass);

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
    } else if (catNorm.includes(qNorm) || subNorm.includes(qNorm)) {
      score = 25;
    }

    if (score > 0) {
      scored.push({ item: m, score });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.item.genericName.localeCompare(b.item.genericName);
  });

  return scored.slice(0, limit).map((s) => s.item);
}

export function resolveLiteCardStatus(
  monograph: CuratedDrugMonograph,
  ctx: {
    selectedCategory: string;
    activeQueueIds: Set<string>;
    masteredIds: Set<string>;
  }
): LiteDeckStatus {
  const inCurrentCategory =
    ctx.selectedCategory === 'All' ||
    monograph.therapeuticCategory === ctx.selectedCategory;

  if (!inCurrentCategory) {
    return 'other-category';
  }

  if (ctx.masteredIds.has(monograph.id)) {
    return 'mastered';
  }

  if (ctx.activeQueueIds.has(monograph.id)) {
    return 'in-active-queue';
  }

  return 'mastered';
}

export function filterAndSortMonographs(
  monographs: CuratedDrugMonograph[],
  filter: LiteRailFilterState,
  selectedCategory: string
): CuratedDrugMonograph[] {
  let list = monographs;

  if (filter.scope === 'current-category') {
    list =
      selectedCategory === 'All'
        ? monographs
        : monographs.filter((m) => m.therapeuticCategory === selectedCategory);
  } else if (filter.scope === 'boxed-warning') {
    list = monographs.filter((m) => hasOfficialBoxedWarning(m.boxedWarning));
  } else if (filter.scope !== 'all') {
    list = monographs.filter((m) => m.therapeuticCategory === filter.scope);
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
  // 'category' preserves natural category-grouped order

  return sorted;
}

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
      const idx = (((safeCenter + offset) % len) + len) % len;
      out.push({ item: items[idx], index: idx, offset });
    }
    return out;
  }

  return items.map((item, idx) => ({
    item,
    index: idx,
    offset: idx - safeCenter,
  }));
}
