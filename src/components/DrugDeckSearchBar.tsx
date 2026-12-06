import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, X, ArrowRight, Layers, ShieldAlert } from 'lucide-react';
import {
  searchDrugCatalog,
  type DrugSearchEntry,
  type DrugDeckStatus,
} from '../utils/drugDeckSearch';

export interface DrugDeckSearchBarProps {
  catalog: DrugSearchEntry[];
  getStatus: (entry: DrugSearchEntry) => DrugDeckStatus;
  onSelectCard: (entry: DrugSearchEntry, targetDeck: 'current' | 'native' | 'all') => void;
  placeholder?: string;
  enableSlashHotkey?: boolean;
  compact?: boolean;
}

function getStatusBadge(entry: DrugSearchEntry, status: DrugDeckStatus): { label: string; className: string } {
  switch (status) {
    case 'in-active-queue':
      return {
        label: 'In Current Deck',
        className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
      };
    case 'in-deck-mastered':
      return {
        label: 'In Deck · Mastered',
        className: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/35',
      };
    case 'in-deck-suspended':
      return {
        label: 'In Deck · Suspended',
        className: 'bg-slate-500/20 text-slate-300 border-slate-500/35',
      };
    case 'in-deck-filtered':
      return {
        label: 'In Deck · Filtered',
        className: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
      };
    case 'other-deck': {
      const deckLabel = entry.decks.includes('top200')
        ? 'Top 200 Deck'
        : 'Curriculum Deck';
      return {
        label: `In ${deckLabel}`,
        className: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
      };
    }
  }
}

export const DrugDeckSearchBar: React.FC<DrugDeckSearchBarProps> = ({
  catalog,
  getStatus,
  onSelectCard,
  placeholder = 'Search brand or generic drug (/)...',
  enableSlashHotkey = true,
  compact = false,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchDrugCatalog(catalog, query, 10);
  }, [catalog, query]);

  useEffect(() => {
    setHighlightedIdx(0);
  }, [query]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Optional '/' or Ctrl+K hotkey to focus search
  useEffect(() => {
    if (!enableSlashHotkey) return;
    const handleGlobalKey = (e: KeyboardEvent) => {
      // Ignore hidden instances (e.g. inside display:none tabs or responsive hidden wrappers)
      if (!inputRef.current || inputRef.current.offsetParent === null) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.key === '/' && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [enableSlashHotkey]);

  const handleChoose = (entry: DrugSearchEntry, targetDeck?: 'current' | 'native' | 'all') => {
    const status = getStatus(entry);
    const resolvedTarget =
      targetDeck ?? (status === 'other-deck' ? 'native' : 'current');
    onSelectCard(entry, resolvedTarget);
    setQuery('');
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
      setQuery('');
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
    <div
      ref={containerRef}
      className={`relative ${compact ? 'w-44 sm:w-56 md:w-64' : 'w-full max-w-md'}`}
    >
      <div className="relative flex items-center">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleInputKeyDown}
          placeholder={placeholder}
          aria-label="Search drug by brand or generic name"
          className={`w-full bg-slate-900/90 border border-slate-700/80 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 rounded-lg text-slate-100 placeholder:text-slate-400 outline-none transition-all ${
            compact ? 'pl-8 pr-7 py-1.5 text-xs' : 'pl-9 pr-8 py-2 text-xs sm:text-sm'
          }`}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="absolute right-2 p-0.5 text-slate-400 hover:text-slate-200 rounded"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {isOpen && query.trim().length > 0 && (
        <div
          className="absolute left-0 right-0 mt-1.5 z-50 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden min-w-[300px] sm:min-w-[380px]"
          role="listbox"
        >
          {results.length === 0 ? (
            <div className="px-4 py-5 text-center text-xs text-slate-400">
              No drugs matched <span className="text-slate-200 font-semibold">"{query}"</span> across any deck.
            </div>
          ) : (
            <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/80">
              {results.map((entry, idx) => {
                const status = getStatus(entry);
                const badge = getStatusBadge(entry, status);
                const isHighlighted = idx === highlightedIdx;
                const nativeDeckName = entry.decks.includes('top200')
                  ? 'Top 200'
                  : 'Curriculum';

                return (
                  <div
                    key={entry.id}
                    role="option"
                    aria-selected={isHighlighted}
                    onMouseEnter={() => setHighlightedIdx(idx)}
                    onClick={() => handleChoose(entry)}
                    className={`px-3 py-2.5 cursor-pointer transition-colors border-l-4 ${
                      isHighlighted ? 'bg-slate-800/95' : 'bg-slate-900 hover:bg-slate-800/70'
                    }`}
                    style={{ borderLeftColor: entry.sectionColor }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs sm:text-sm font-bold text-white truncate">
                            {entry.genericName}
                          </span>
                          {entry.brandNames.length > 0 && (
                            <span className="text-[11px] text-indigo-300 font-medium truncate">
                              ({entry.brandNames.slice(0, 3).join(', ')})
                            </span>
                          )}
                          {entry.boxedWarning && (
                            <ShieldAlert
                              className="w-3.5 h-3.5 text-red-400 shrink-0"
                              aria-label="FDA Boxed Warning"
                            />
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-slate-400 truncate">
                          <span
                            className="inline-block w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: entry.sectionColor }}
                          />
                          <span className="truncate">{entry.sectionLabel}</span>
                          <span>&middot;</span>
                          <span className="truncate text-slate-500">{entry.subclass}</span>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    {status === 'other-deck' && (
                      <div className="flex items-center gap-1.5 mt-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleChoose(entry, 'native');
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-600/85 hover:bg-indigo-500 text-white text-[10px] font-semibold transition-colors"
                        >
                          <span>Open in {nativeDeckName}</span>
                          <ArrowRight className="w-2.5 h-2.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleChoose(entry, 'all');
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[10px] font-semibold transition-colors"
                        >
                          <Layers className="w-2.5 h-2.5" />
                          <span>All Drugs</span>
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
