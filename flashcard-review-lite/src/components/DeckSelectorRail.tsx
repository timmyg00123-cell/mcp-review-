import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  ArrowUpDown,
  X,
  ShieldAlert,
  Sparkles,
  Layers,
  ArrowRight,
  Compass,
} from 'lucide-react';
import type { CuratedDrugMonograph, TherapeuticCategory } from '../types/flashcard';
import {
  CATEGORY_COLOR_MAP,
  hasOfficialBoxedWarning,
  filterAndSortMonographs,
  getWindowedItems,
  type LiteDeckStatus,
  type LiteRailFilterState,
} from '../utils/drugSearch';

export interface DeckSelectorRailProps {
  isOpen: boolean;
  monographs: CuratedDrugMonograph[];
  categories: TherapeuticCategory[];
  selectedCategory: string;
  activeCardId?: string | null;
  getStatus: (monograph: CuratedDrugMonograph) => LiteDeckStatus;
  onJumpToDrug: (
    monograph: CuratedDrugMonograph,
    targetMode: 'current' | 'category' | 'all'
  ) => void;
  onClose: () => void;
}

function getStatusPill(monograph: CuratedDrugMonograph, status: LiteDeckStatus) {
  if (status === 'in-active-queue') {
    return {
      text: 'In Current Deck',
      cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    };
  }
  if (status === 'mastered') {
    return {
      text: 'In Current Deck · Mastered',
      cls: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/40',
    };
  }
  return {
    text: `In ${monograph.therapeuticCategory}`,
    cls: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  };
}

export const DeckSelectorRail: React.FC<DeckSelectorRailProps> = ({
  isOpen,
  monographs,
  categories,
  selectedCategory,
  activeCardId,
  getStatus,
  onJumpToDrug,
  onClose,
}) => {
  const [filterState, setFilterState] = useState<LiteRailFilterState>({
    scope: 'all',
    sortBy: 'category',
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const filteredList = useMemo(
    () => filterAndSortMonographs(monographs, filterState, selectedCategory),
    [monographs, filterState, selectedCategory]
  );

  useEffect(() => {
    if (filteredList.length === 0) {
      setSelectedIndex(0);
    } else if (selectedIndex >= filteredList.length) {
      setSelectedIndex(0);
    }
  }, [filteredList.length, selectedIndex]);

  useEffect(() => {
    if (!activeCardId || filteredList.length === 0) return;
    const idx = filteredList.findIndex((m) => m.id === activeCardId);
    if (idx !== -1) setSelectedIndex(idx);
  }, [activeCardId, filteredList]);

  const stepIndex = (delta: number) => {
    if (filteredList.length <= 1) return;
    setSelectedIndex(
      (prev) => ((prev + delta) % filteredList.length + filteredList.length) % filteredList.length
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'SELECT' || target.tagName === 'INPUT')) {
      return;
    }

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();
      stepIndex(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      e.stopPropagation();
      stepIndex(-1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      const active = filteredList[selectedIndex];
      if (active) {
        const st = getStatus(active);
        onJumpToDrug(active, st === 'other-category' ? 'category' : 'current');
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      onClose();
    }
  };

  useEffect(() => {
    const el = listRef.current;
    if (!el || !isOpen) return;
    const onNativeWheel = (e: WheelEvent) => {
      if (filteredList.length <= 1) return;
      e.preventDefault();
      setSelectedIndex(
        (prev) =>
          ((prev + (e.deltaY > 0 ? 1 : -1)) % filteredList.length + filteredList.length) %
          filteredList.length
      );
    };
    el.addEventListener('wheel', onNativeWheel, { passive: false });
    return () => el.removeEventListener('wheel', onNativeWheel);
  }, [isOpen, filteredList.length]);

  if (!isOpen) return null;

  const windowed = getWindowedItems(filteredList, selectedIndex, 3);
  const selectedDrug = filteredList[selectedIndex] ?? null;
  const selectedStatus = selectedDrug ? getStatus(selectedDrug) : null;
  const statusPill =
    selectedDrug && selectedStatus ? getStatusPill(selectedDrug, selectedStatus) : null;
  const activeColor = selectedDrug
    ? CATEGORY_COLOR_MAP[selectedDrug.therapeuticCategory]?.hex ?? '#6366f1'
    : '#6366f1';

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      data-selector-rail="true"
      aria-label="All-Drugs Deck Navigator"
      className="w-full max-w-4xl mx-auto mb-5 bg-slate-900/95 border border-slate-700/80 rounded-2xl p-4 shadow-2xl outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70"
    >
      {/* Header: Title + Filter + Sort + Close */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-indigo-400" />
          <span className="text-xs sm:text-sm font-bold text-white tracking-tight">
            All-Drugs Deck Navigator
          </span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
            {filteredList.length > 0 ? `${selectedIndex + 1} / ${filteredList.length}` : '0'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-1.5 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-300">
            <Filter className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <select
              value={filterState.scope}
              onChange={(e) => {
                setFilterState((prev) => ({
                  ...prev,
                  scope: e.target.value as LiteRailFilterState['scope'],
                }));
                setSelectedIndex(0);
              }}
              aria-label="Filter deck navigator"
              className="bg-transparent text-xs text-slate-200 outline-none max-w-[175px] cursor-pointer"
            >
              <option value="all" className="bg-slate-900">
                All Drugs ({monographs.length})
              </option>
              <option value="current-category" className="bg-slate-900">
                Current Category Only
              </option>
              <option value="boxed-warning" className="bg-slate-900">
                FDA Boxed Warning Only
              </option>
              <optgroup label="By Therapeutic Category" className="bg-slate-900">
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-slate-900">
                    {cat}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>

          <label className="inline-flex items-center gap-1.5 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-300">
            <ArrowUpDown className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <select
              value={filterState.sortBy}
              onChange={(e) => {
                setFilterState((prev) => ({
                  ...prev,
                  sortBy: e.target.value as LiteRailFilterState['sortBy'],
                }));
                setSelectedIndex(0);
              }}
              aria-label="Sort deck navigator"
              className="bg-transparent text-xs text-slate-200 outline-none cursor-pointer"
            >
              <option value="category" className="bg-slate-900">
                By Category
              </option>
              <option value="generic-asc" className="bg-slate-900">
                A–Z Generic
              </option>
              <option value="brand-asc" className="bg-slate-900">
                A–Z Brand
              </option>
            </select>
          </label>

          <div className="inline-flex items-center rounded-lg border border-slate-700 overflow-hidden bg-slate-950">
            <button
              type="button"
              onClick={() => stepIndex(-1)}
              disabled={filteredList.length <= 1}
              className="p-1 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40"
              title="Previous drug (←)"
              aria-label="Previous drug"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => stepIndex(1)}
              disabled={filteredList.length <= 1}
              className="p-1 text-slate-300 hover:bg-slate-800 hover:text-white border-l border-slate-700 disabled:opacity-40"
              title="Next drug (→)"
              aria-label="Next drug"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Collapse Deck Navigator (N / Esc)"
            aria-label="Collapse Deck Navigator"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Body: Left 7-Item Window + Right Selection Vignette */}
      {filteredList.length === 0 ? (
        <div className="py-8 text-center text-xs text-slate-400">
          No drugs match this filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left: 3 before + selected + 3 next */}
          <div
            ref={listRef}
            className="lg:col-span-5 flex flex-col gap-1.5 select-none"
            title="Scroll with mouse wheel or use ← / → arrow keys"
          >
            {windowed.map(({ item, index, offset }) => {
              const absDist = Math.abs(offset);
              const isCenter = offset === 0;
              const color = CATEGORY_COLOR_MAP[item.therapeuticCategory]?.hex ?? '#6366f1';
              const depthCls =
                absDist === 0
                  ? 'opacity-100 scale-[1.015] bg-slate-800/95 shadow-lg'
                  : absDist === 1
                  ? 'opacity-85 scale-[0.99] bg-slate-950/90 hover:opacity-100'
                  : absDist === 2
                  ? 'opacity-65 scale-[0.975] bg-slate-950/75 hover:opacity-95'
                  : 'opacity-40 scale-[0.95] bg-slate-950/60 hover:opacity-80';

              return (
                <button
                  key={`${item.id}-${index}`}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  onDoubleClick={() => {
                    const st = getStatus(item);
                    onJumpToDrug(item, st === 'other-category' ? 'category' : 'current');
                  }}
                  className={`w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-slate-700/70 border-l-4 transition-all duration-150 cursor-pointer ${depthCls}`}
                  style={{
                    borderLeftColor: color,
                    borderColor: isCenter ? color : undefined,
                  }}
                >
                  <div className="min-w-0 flex items-baseline gap-1.5 truncate">
                    <span className="text-xs sm:text-sm font-bold text-white truncate">
                      {item.genericName}
                    </span>
                    {item.brandNames.length > 0 && (
                      <span className="text-[11px] text-slate-400 truncate">
                        {item.brandNames[0]}
                      </span>
                    )}
                  </div>
                  <span
                    className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full border truncate max-w-[115px]"
                    style={{
                      backgroundColor: `${color}1f`,
                      color,
                      borderColor: `${color}55`,
                    }}
                  >
                    {item.therapeuticCategory.split(' ')[0]}
                  </span>
                </button>
              );
            })}
            <p className="text-[10px] text-slate-500 text-center pt-1 font-mono">
              Wheel scroll · ← / → keys · Enter or double-click to open
            </p>
          </div>

          {/* Right: Selection Vignette */}
          {selectedDrug && selectedStatus && statusPill && (
            <div
              className="lg:col-span-7 bg-slate-950/90 border border-slate-700/80 border-t-4 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3"
              style={{ borderTopColor: activeColor }}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <h4 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                      {selectedDrug.genericName}
                    </h4>
                    <p className="text-xs sm:text-sm font-semibold text-indigo-300 mt-0.5">
                      {selectedDrug.brandNames.join(' / ')}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      <span>{selectedDrug.pharmacologicSubclass}</span>
                      <span className="mx-1.5 text-slate-600">&middot;</span>
                      <span className="font-semibold" style={{ color: activeColor }}>
                        {selectedDrug.therapeuticCategory}
                      </span>
                    </p>
                  </div>

                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${statusPill.cls}`}
                  >
                    {statusPill.text}
                  </span>
                </div>

                {hasOfficialBoxedWarning(selectedDrug.boxedWarning) && (
                  <div className="bg-red-950/40 border-l-4 border-red-500 p-2.5 rounded-r-xl text-xs text-red-200 flex items-start gap-2 leading-relaxed">
                    <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div className="line-clamp-3">
                      <strong className="text-red-300 uppercase tracking-wide mr-1">
                        Boxed Warning:
                      </strong>
                      {selectedDrug.boxedWarning}
                    </div>
                  </div>
                )}

                <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl text-xs text-slate-200 leading-relaxed flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <p className="line-clamp-3">
                    {selectedDrug.clinicalPearls[0] ?? selectedDrug.mechanismOfAction}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
                {selectedStatus === 'other-category' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onJumpToDrug(selectedDrug, 'category')}
                      className="flex-1 min-w-[160px] py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Study {selectedDrug.therapeuticCategory}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToDrug(selectedDrug, 'all')}
                      className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Layers className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Open in All Categories</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onJumpToDrug(selectedDrug, 'current')}
                      className="flex-1 min-w-[150px] py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Jump to This Card</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    {selectedCategory === 'All' && (
                      <button
                        type="button"
                        onClick={() => onJumpToDrug(selectedDrug, 'category')}
                        className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Layers className="w-3.5 h-3.5" style={{ color: activeColor }} />
                        <span>Study {selectedDrug.therapeuticCategory.split(' ')[0]}</span>
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
