import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, X, ArrowRight, Layers, ShieldAlert } from 'lucide-react';
import type { CuratedDrugMonograph } from '../types/flashcard';
import {
  CATEGORY_COLOR_MAP,
  hasOfficialBoxedWarning,
  searchMonographs,
  type LiteDeckStatus,
} from '../utils/drugSearch';

export interface DrugSearchBarProps {
  monographs: CuratedDrugMonograph[];
  getStatus: (monograph: CuratedDrugMonograph) => LiteDeckStatus;
  onSelectDrug: (
    monograph: CuratedDrugMonograph,
    targetMode: 'current' | 'category' | 'all'
  ) => void;
}

function getStatusBadge(monograph: CuratedDrugMonograph, status: LiteDeckStatus) {
  if (status === 'in-active-queue') {
    return {
      label: 'In Current Deck',
      className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
    };
  }
  if (status === 'mastered') {
    return {
      label: 'Mastered',
      className: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/35',
    };
  }
  return {
    label: `In ${monograph.therapeuticCategory.split(' ')[0]}`,
    className: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  };
}

export const DrugSearchBar: React.FC<DrugSearchBarProps> = ({
  monographs,
  getStatus,
  onSelectDrug,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchMonographs(monographs, query, 10);
  }, [monographs, query]);

  useEffect(() => {
    setHighlightedIdx(0);
  }, [query]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  // '/' or Ctrl+K hotkey to focus search
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');

      if ((e.key === '/' && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const handleChoose = (
    monograph: CuratedDrugMonograph,
    explicitMode?: 'current' | 'category' | 'all'
  ) => {
    const status = getStatus(monograph);
    const mode = explicitMode ?? (status === 'other-category' ? 'category' : 'current');
    onSelectDrug(monograph, mode);
    setQuery('');
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setQuery('');
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIsOpen(true);
      setHighlightedIdx((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIsOpen(true);
      setHighlightedIdx((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = results[highlightedIdx];
      if (chosen) handleChoose(chosen);
    }
  };

  return (
    <div ref={containerRef} className="relative w-44 sm:w-56 md:w-64">
      <div className="relative flex items-center">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search brand/generic (/)..."
          aria-label="Search drugs by brand or generic name"
          className="w-full bg-slate-900 border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 rounded-lg pl-8 pr-7 py-1.5 text-xs text-slate-100 placeholder:text-slate-400 outline-none transition-all"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="absolute right-2 text-slate-400 hover:text-white"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {isOpen && query.trim().length > 0 && (
        <div
          className="absolute right-0 mt-1.5 z-50 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden w-[310px] sm:w-[370px]"
          role="listbox"
        >
          {results.length === 0 ? (
            <div className="px-4 py-5 text-center text-xs text-slate-400">
              No drugs matched <strong className="text-slate-200">"{query}"</strong>.
            </div>
          ) : (
            <div className="max-h-80 overflow-y-auto divide-y divide-slate-800">
              {results.map((m, idx) => {
                const status = getStatus(m);
                const badge = getStatusBadge(m, status);
                const color = CATEGORY_COLOR_MAP[m.therapeuticCategory]?.hex ?? '#6366f1';
                const isHighlighted = idx === highlightedIdx;

                return (
                  <div
                    key={m.id}
                    role="option"
                    aria-selected={isHighlighted}
                    onMouseEnter={() => setHighlightedIdx(idx)}
                    onClick={() => handleChoose(m)}
                    className={`px-3 py-2.5 cursor-pointer transition-colors border-l-4 ${
                      isHighlighted ? 'bg-slate-800/95' : 'bg-slate-900 hover:bg-slate-800/70'
                    }`}
                    style={{ borderLeftColor: color }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-bold text-white truncate">
                            {m.genericName}
                          </span>
                          <span className="text-[11px] text-indigo-300 font-medium truncate">
                            ({m.brandNames.slice(0, 2).join(', ')})
                          </span>
                          {hasOfficialBoxedWarning(m.boxedWarning) && (
                            <ShieldAlert className="w-3.5 h-3.5 text-red-400 shrink-0" />
                          )}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5 truncate">
                          <span style={{ color }} className="font-semibold">
                            {m.therapeuticCategory}
                          </span>
                          <span className="mx-1 text-slate-600">&middot;</span>
                          <span>{m.pharmacologicSubclass}</span>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    {status === 'other-category' && (
                      <div className="flex items-center gap-1.5 mt-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleChoose(m, 'category');
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-600/85 hover:bg-indigo-500 text-white text-[10px] font-semibold"
                        >
                          <span>Go to {m.therapeuticCategory.split(' ')[0]}</span>
                          <ArrowRight className="w-2.5 h-2.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleChoose(m, 'all');
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[10px] font-semibold"
                        >
                          <Layers className="w-2.5 h-2.5" />
                          <span>All Categories</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
