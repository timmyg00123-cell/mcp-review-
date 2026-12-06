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
import {
  filterAndSortCatalog,
  getWindowedItems,
  type DrugSearchEntry,
  type DrugDeckStatus,
  type RailFilterState,
} from '../utils/drugDeckSearch';

export interface CumulativeDeckSelectorRailProps {
  isOpen: boolean;
  catalog: DrugSearchEntry[];
  activeCardId?: string | null;
  currentDeckCardIds: Set<string>;
  getStatus: (entry: DrugSearchEntry) => DrugDeckStatus;
  onJumpToCard: (entry: DrugSearchEntry, targetDeck: 'current' | 'native' | 'all') => void;
  onStudySection: (entry: DrugSearchEntry) => void;
  onClose: () => void;
}

function getStatusPill(entry: DrugSearchEntry, status: DrugDeckStatus) {
  switch (status) {
    case 'in-active-queue':
      return {
        text: 'In Current Deck',
        cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
      };
    case 'in-deck-mastered':
      return {
        text: 'In Current Deck · Mastered',
        cls: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/40',
      };
    case 'in-deck-suspended':
      return {
        text: 'In Current Deck · Suspended',
        cls: 'bg-slate-500/20 text-slate-300 border-slate-500/40',
      };
    case 'in-deck-filtered':
      return {
        text: 'In Current Deck · Filtered Out',
        cls: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
      };
    case 'other-deck': {
      const deckName = entry.decks.includes('top200') ? 'Top 200 Deck' : 'Curriculum Deck';
      return {
        text: `In ${deckName}`,
        cls: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
      };
    }
  }
}

export const CumulativeDeckSelectorRail: React.FC<CumulativeDeckSelectorRailProps> = ({
  isOpen,
  catalog,
  activeCardId,
  currentDeckCardIds,
  getStatus,
  onJumpToCard,
  onStudySection,
  onClose,
}) => {
  const [filterState, setFilterState] = useState<RailFilterState>({
    scope: 'all',
    sortBy: 'section',
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Distinct sections for the Filter dropdown
  const sectionOptions = useMemo(() => {
    const map = new Map<string, { key: string; label: string; color: string; count: number }>();
    for (const entry of catalog) {
      const existing = map.get(entry.sectionKey);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(entry.sectionKey, {
          key: entry.sectionKey,
          label: entry.sectionLabel,
          color: entry.sectionColor,
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [catalog]);

  const filteredCatalog = useMemo(() => {
    return filterAndSortCatalog(catalog, filterState, currentDeckCardIds);
  }, [catalog, filterState, currentDeckCardIds]);

  // Keep selectedIndex in bounds when filter changes
  useEffect(() => {
    if (filteredCatalog.length === 0) {
      setSelectedIndex(0);
    } else if (selectedIndex >= filteredCatalog.length) {
      setSelectedIndex(0);
    }
  }, [filteredCatalog.length, selectedIndex]);

  // Sync highlighted rail item to activeCardId when it changes (matching across per-deck IDs)
  useEffect(() => {
    if (!activeCardId || filteredCatalog.length === 0) return;
    const foundIdx = filteredCatalog.findIndex(
      (e) => e.id === activeCardId || e.allIds.includes(activeCardId)
    );
    if (foundIdx !== -1) {
      setSelectedIndex(foundIdx);
    }
  }, [activeCardId, filteredCatalog]);

  useEffect(() => {
    const el = listRef.current;
    if (!el || !isOpen) return;
    const onNativeWheel = (e: WheelEvent) => {
      if (filteredCatalog.length <= 1) return;
      e.preventDefault();
      setSelectedIndex(
        (prev) =>
          ((prev + (e.deltaY > 0 ? 1 : -1)) % filteredCatalog.length +
            filteredCatalog.length) %
          filteredCatalog.length
      );
    };
    el.addEventListener('wheel', onNativeWheel, { passive: false });
    return () => el.removeEventListener('wheel', onNativeWheel);
  }, [isOpen, filteredCatalog.length]);

  const stepIndex = (delta: number) => {
    if (filteredCatalog.length <= 1) return;
    setSelectedIndex((prev) => ((prev + delta) % filteredCatalog.length + filteredCatalog.length) % filteredCatalog.length);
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
      const active = filteredCatalog[selectedIndex];
      if (active) {
        const st = getStatus(active);
        onJumpToCard(active, st === 'other-deck' ? 'native' : 'current');
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      onClose();
    }
  };

  if (!isOpen) return null;

  const windowed = getWindowedItems(filteredCatalog, selectedIndex, 3);
  const selectedEntry = filteredCatalog[selectedIndex] ?? null;
  const selectedStatus = selectedEntry ? getStatus(selectedEntry) : null;
  const statusPill = selectedEntry && selectedStatus ? getStatusPill(selectedEntry, selectedStatus) : null;

  return (
    <div
      ref={railRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      data-selector-rail="true"
      aria-label="Cumulative Drug Deck Navigator"
      className="w-full bg-slate-950/95 border border-slate-700/80 rounded-2xl p-4 shadow-2xl outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70 mb-4"
    >
      {/* Rail Header: Title + Filter + Sort + Close */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-indigo-400" />
          <span className="text-xs sm:text-sm font-bold text-white tracking-tight">
            All-Drugs Deck Navigator
          </span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
            {filteredCatalog.length > 0 ? `${selectedIndex + 1} / ${filteredCatalog.length}` : '0'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Filter Control */}
          <label className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-300">
            <Filter className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <select
              value={filterState.scope}
              onChange={(e) => {
                setFilterState((prev) => ({ ...prev, scope: e.target.value }));
                setSelectedIndex(0);
              }}
              aria-label="Filter deck navigator catalog"
              className="bg-transparent text-xs text-slate-200 outline-none max-w-[170px] cursor-pointer"
            >
              <option value="all" className="bg-slate-900">All Drugs ({catalog.length})</option>
              <option value="current-deck" className="bg-slate-900">Current Deck Only</option>
              <option value="boxed-warning" className="bg-slate-900">FDA Boxed Warning Only</option>
              <optgroup label="By Section / Class" className="bg-slate-900">
                {sectionOptions.map((sec) => (
                  <option key={sec.key} value={sec.key} className="bg-slate-900">
                    {sec.label} ({sec.count})
                  </option>
                ))}
              </optgroup>
            </select>
          </label>

          {/* Sort Control */}
          <label className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-300">
            <ArrowUpDown className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <select
              value={filterState.sortBy}
              onChange={(e) => {
                setFilterState((prev) => ({
                  ...prev,
                  sortBy: e.target.value as RailFilterState['sortBy'],
                }));
                setSelectedIndex(0);
              }}
              aria-label="Sort deck navigator catalog"
              className="bg-transparent text-xs text-slate-200 outline-none cursor-pointer"
            >
              <option value="section" className="bg-slate-900">By Section / Class</option>
              <option value="generic-asc" className="bg-slate-900">A–Z Generic</option>
              <option value="brand-asc" className="bg-slate-900">A–Z Brand</option>
            </select>
          </label>

          {/* Prev / Next quick buttons */}
          <div className="inline-flex items-center rounded-lg border border-slate-700 overflow-hidden bg-slate-900">
            <button
              type="button"
              onClick={() => stepIndex(-1)}
              disabled={filteredCatalog.length <= 1}
              className="p-1 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40"
              title="Previous drug (←)"
              aria-label="Previous drug"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => stepIndex(1)}
              disabled={filteredCatalog.length <= 1}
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
            title="Collapse Deck Navigator (Esc)"
            aria-label="Collapse Deck Navigator"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Body: Left 7-Item Window + Right Selection Vignette */}
      {filteredCatalog.length === 0 ? (
        <div className="py-10 text-center text-xs text-slate-400">
          No drugs match this filter. Try switching the scope back to <strong className="text-slate-200">All Drugs</strong>.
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
              const depthCls =
                absDist === 0
                  ? 'opacity-100 scale-[1.015] bg-slate-800/95 shadow-lg'
                  : absDist === 1
                  ? 'opacity-85 scale-[0.99] bg-slate-900/90 hover:opacity-100'
                  : absDist === 2
                  ? 'opacity-65 scale-[0.975] bg-slate-900/75 hover:opacity-95'
                  : 'opacity-40 scale-[0.95] bg-slate-900/60 hover:opacity-80';

              return (
                <button
                  key={`${item.id}-${index}`}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  onDoubleClick={() => {
                    const st = getStatus(item);
                    onJumpToCard(item, st === 'other-deck' ? 'native' : 'current');
                  }}
                  className={`w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-slate-700/70 border-l-4 transition-all duration-150 cursor-pointer ${depthCls}`}
                  style={{
                    borderLeftColor: item.sectionColor,
                    borderColor: isCenter ? item.sectionColor : undefined,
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
                    className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full border truncate max-w-[125px]"
                    style={{
                      backgroundColor: `${item.sectionColor}1f`,
                      color: item.sectionColor,
                      borderColor: `${item.sectionColor}55`,
                    }}
                  >
                    {item.sectionLabel.replace(/^\d+\.\s*/, '')}
                  </span>
                </button>
              );
            })}
            <p className="text-[10px] text-slate-500 text-center pt-1 font-mono">
              Wheel scroll · ← / → keys · Enter or double-click to open
            </p>
          </div>

          {/* Right: Selection Vignette */}
          {selectedEntry && selectedStatus && statusPill && (
            <div
              className="lg:col-span-7 bg-slate-900/95 border border-slate-700/80 border-t-4 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3"
              style={{ borderTopColor: selectedEntry.sectionColor }}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <h4 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                      {selectedEntry.genericName}
                    </h4>
                    {selectedEntry.brandNames.length > 0 && (
                      <p className="text-xs sm:text-sm font-semibold text-indigo-300 mt-0.5">
                        {selectedEntry.brandNames.join(' / ')}
                      </p>
                    )}
                    <p className="text-xs text-slate-400 mt-1">
                      <span>{selectedEntry.subclass}</span>
                      <span className="mx-1.5 text-slate-600">&middot;</span>
                      <span
                        className="font-semibold"
                        style={{ color: selectedEntry.sectionColor }}
                      >
                        {selectedEntry.sectionLabel}
                      </span>
                    </p>
                  </div>

                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${statusPill.cls}`}
                  >
                    {statusPill.text}
                  </span>
                </div>

                {selectedEntry.boxedWarning && (
                  <div className="bg-red-950/40 border-l-4 border-red-500 p-2.5 rounded-r-xl text-xs text-red-200 flex items-start gap-2 leading-relaxed">
                    <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div className="line-clamp-3">
                      <strong className="text-red-300 uppercase tracking-wide mr-1">
                        Boxed Warning:
                      </strong>
                      {selectedEntry.boxedWarning}
                    </div>
                  </div>
                )}

                {selectedEntry.pearl && (
                  <div className="bg-slate-800/60 border border-slate-700/60 p-3 rounded-xl text-xs text-slate-200 leading-relaxed flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <p className="line-clamp-4">{selectedEntry.pearl}</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
                {selectedStatus === 'other-deck' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onJumpToCard(selectedEntry, 'native')}
                      className="flex-1 min-w-[160px] py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/25"
                    >
                      <span>
                        Switch to {selectedEntry.decks.includes('top200') ? 'Top 200' : 'Curriculum'} &amp; Open
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToCard(selectedEntry, 'all')}
                      className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Layers className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Open in All-Drugs Deck</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onJumpToCard(selectedEntry, 'current')}
                      className="flex-1 min-w-[150px] py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/25"
                    >
                      <span>Jump to This Card</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onStudySection(selectedEntry)}
                      className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Layers className="w-3.5 h-3.5" style={{ color: selectedEntry.sectionColor }} />
                      <span>Study {selectedEntry.sectionLabel.replace(/^\d+\.\s*/, '')}</span>
                    </button>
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
