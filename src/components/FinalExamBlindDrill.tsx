import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Filter,
  Flag,
  Layers,
  ListOrdered,
  Printer,
  RotateCcw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import {
  buildFinalExamDrillCards,
  extractStructureLeakTokens,
  filterFinalExamDrillCards,
  sanitizeBlindPromptText,
  type DrillExamScope,
  type DrillInteractionMode,
  type FinalExamDrillCard,
} from '../utils/finalExamDrillBuilder';
import type { AntiplateletQuestion, ChemicalStructure } from '../types/reviewModule';
import { extractRomanOrShortLabel } from '../utils/documentLabel';
import { SmilesCanvas } from './SmilesCanvas';
import { DocumentQuestionItem } from './DocumentQuestionItem';
import { FinalExamCheatSheetModal } from './FinalExamCheatSheetModal';

export const FINAL_DRILL_MODE_STORAGE_KEY = 'mcp_final_drill_mode';
export const FINAL_DRILL_MISSED_STORAGE_KEY = 'mcp_final_drill_missed_v1';

const EXAM_SCOPE_OPTIONS: Array<{ id: DrillExamScope; label: string }> = [
  { id: 'all', label: 'All Slides (2–39)' },
  { id: 'exam_1', label: 'Exam 1' },
  { id: 'exam_2', label: 'Exam 2' },
  { id: 'exam_3', label: 'Exam 3' },
  { id: 'exam_4', label: 'Exam 4' },
];

const EXAM_SCOPE_BADGE_LABELS: Record<Exclude<DrillExamScope, 'all'>, string> = {
  exam_1: 'Exam 1',
  exam_2: 'Exam 2',
  exam_3: 'Exam 3',
  exam_4: 'Exam 4',
};

function readStoredMode(): DrillInteractionMode {
  if (typeof window === 'undefined' || !window.localStorage) {
    return 'recall';
  }
  try {
    const saved = window.localStorage.getItem(FINAL_DRILL_MODE_STORAGE_KEY);
    return saved === 'quick-check' ? 'quick-check' : 'recall';
  } catch {
    return 'recall';
  }
}

function writeStoredMode(mode: DrillInteractionMode): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(FINAL_DRILL_MODE_STORAGE_KEY, mode);
  } catch {
    // Fallback to in-memory state when storage is unavailable
  }
}

function readStoredMissedIds(): Set<string> {
  if (typeof window === 'undefined' || !window.localStorage) {
    return new Set();
  }
  try {
    const raw = window.localStorage.getItem(FINAL_DRILL_MISSED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((item): item is string => typeof item === 'string' && item.length > 0));
  } catch {
    return new Set();
  }
}

function writeStoredMissedIds(ids: Set<string>): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(
      FINAL_DRILL_MISSED_STORAGE_KEY,
      JSON.stringify(Array.from(ids))
    );
  } catch {
    // Fallback to in-memory state when storage is unavailable
  }
}

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function containsLeakToken(text: string, structure: ChemicalStructure): boolean {
  const tokens = extractStructureLeakTokens(structure);
  return tokens.some((token) => {
    const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try {
      return new RegExp(`\\b${escaped}\\b`, 'i').test(text);
    } catch {
      return text.toLowerCase().includes(token.toLowerCase());
    }
  });
}

function getBlindStructureLabel(structure: ChemicalStructure, index: number): string {
  const raw = (structure.document_label || '').trim();
  if (/^prototype$/i.test(raw)) {
    return 'Prototype';
  }
  if (/^(?:Drug|Compound)\s+[A-Z0-9]{1,3}$/i.test(raw)) {
    return raw;
  }

  const withoutParens = raw.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  if (withoutParens && !containsLeakToken(withoutParens, structure)) {
    if (/^(?:Structure|Drug|Compound)\s+/i.test(withoutParens)) {
      return withoutParens;
    }
    if (/^(?:I{1,3}|IV|V|VI{0,3}|IX|X|[A-Z]|[0-9]{1,2})$/i.test(withoutParens)) {
      return `Structure ${withoutParens.toUpperCase()}`;
    }
  }

  const short = extractRomanOrShortLabel(structure, index);
  return `Structure ${short || index + 1}`;
}

function shuffleCards<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function buildBlindStructuresForMatching(
  structures: ChemicalStructure[]
): ChemicalStructure[] {
  const labelCounts = new Map<string, number>();
  return structures.map((st, idx) => {
    const baseLabel = getBlindStructureLabel(st, idx);
    const seenCount = (labelCounts.get(baseLabel) ?? 0) + 1;
    labelCounts.set(baseLabel, seenCount);
    const uniqueBlindName = seenCount > 1 ? `${baseLabel} #${seenCount}` : baseLabel;

    return {
      ...st,
      name: uniqueBlindName,
      genericName: undefined,
      tradeName: undefined,
      brandNames: undefined,
      document_label: baseLabel,
    };
  });
}

function buildQuickCheckQuestionForCard(
  card: FinalExamDrillCard,
  isRevealed: boolean
): { question: AntiplateletQuestion; matchingStructures: ChemicalStructure[] } {
  const baseQuestion = card.quickCheck.question;
  const rawMatchingPool =
    baseQuestion.structuresDisplayed && baseQuestion.structuresDisplayed.length > 0
      ? baseQuestion.structuresDisplayed
      : card.structures;

  if (isRevealed) {
    return {
      question: {
        ...baseQuestion,
        diagramUrl: undefined,
        structuresDisplayed: card.quickCheck.kind === 'matching' ? rawMatchingPool : [],
      },
      matchingStructures: rawMatchingPool,
    };
  }

  const blindMatchingPool = buildBlindStructuresForMatching(rawMatchingPool);
  const sanitizedOptions = baseQuestion.options?.map((opt) =>
    sanitizeBlindPromptText(opt, card.structures)
  );
  const sanitizedSubStatements = baseQuestion.subStatements?.map((stmt) => ({
    ...stmt,
    statement: sanitizeBlindPromptText(stmt.statement || stmt.text || '', card.structures),
    text: stmt.text ? sanitizeBlindPromptText(stmt.text, card.structures) : stmt.text,
  }));
  const sanitizedRankingItems = baseQuestion.rankingItems?.map((item) => ({
    ...item,
    label: sanitizeBlindPromptText(item.label, card.structures),
  }));

  return {
    question: {
      ...baseQuestion,
      title: `Slide ${card.slideNumber} Quick Check`,
      questionStem: card.quickCheck.prompt,
      prompt: card.quickCheck.prompt,
      diagramUrl: undefined,
      options: sanitizedOptions,
      subStatements: sanitizedSubStatements,
      rankingItems: sanitizedRankingItems,
      structuresDisplayed: card.quickCheck.kind === 'matching' ? blindMatchingPool : [],
    },
    matchingStructures: blindMatchingPool,
  };
}

export interface FinalExamBlindDrillProps {
  onOpenCheatSheet?: () => void;
}

export const FinalExamBlindDrill: React.FC<FinalExamBlindDrillProps> = ({
  onOpenCheatSheet,
}) => {
  const allCards = useMemo(() => buildFinalExamDrillCards(), []);

  const [mode, setMode] = useState<DrillInteractionMode>(() => readStoredMode());
  const [scope, setScope] = useState<DrillExamScope>('all');
  const [prototypesOnly, setPrototypesOnly] = useState(false);
  const [missedOnly, setMissedOnly] = useState(false);
  const [missedIds, setMissedIds] = useState<Set<string>>(() => readStoredMissedIds());
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Per-card reveal & quick-check controlled state
  const [revealedByCard, setRevealedByCard] = useState<Record<string, boolean>>({});
  const [openKeyByCard, setOpenKeyByCard] = useState<Record<string, boolean>>({});
  const [mcSelectionByCard, setMcSelectionByCard] = useState<Record<string, number | null>>({});
  const [tfAnswersByCard, setTfAnswersByCard] = useState<Record<string, Record<string, boolean>>>({});
  const [matchingByCard, setMatchingByCard] = useState<Record<string, Record<string, string[]>>>({});
  const [rankingOrderByCard, setRankingOrderByCard] = useState<Record<string, string[]>>({});
  const [rankingCheckedByCard, setRankingCheckedByCard] = useState<Record<string, boolean>>({});

  // Optional study timer
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Standalone cheat-sheet fallback modal when no parent handler is provided
  const [isLocalCheatSheetOpen, setIsLocalCheatSheetOpen] = useState(false);

  // Track theme for SmilesCanvas dark/light bond rendering
  const [canvasTheme, setCanvasTheme] = useState<'light' | 'dark'>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light'
  );

  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') {
      return;
    }
    const root = document.documentElement;
    const syncTheme = () => {
      setCanvasTheme(root.classList.contains('dark') ? 'dark' : 'light');
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const orderedCards = useMemo(() => {
    if (!isShuffled) {
      return allCards;
    }
    void shuffleSeed;
    return shuffleCards(allCards);
  }, [allCards, isShuffled, shuffleSeed]);

  const filteredCards = useMemo(() => {
    return filterFinalExamDrillCards(orderedCards, {
      scope,
      prototypesOnly,
      missedOnly,
      missedIds,
    });
  }, [orderedCards, scope, prototypesOnly, missedOnly, missedIds]);

  useEffect(() => {
    setCurrentIndex((prev) => {
      if (filteredCards.length === 0) return 0;
      return Math.min(prev, filteredCards.length - 1);
    });
  }, [filteredCards.length]);

  const activeCard = filteredCards[currentIndex];

  const handleModeChange = useCallback((nextMode: DrillInteractionMode) => {
    setMode(nextMode);
    writeStoredMode(nextMode);
  }, []);

  const updateMissedIds = useCallback((updater: (prev: Set<string>) => Set<string>) => {
    setMissedIds((prev) => {
      const next = updater(prev);
      writeStoredMissedIds(next);
      return next;
    });
  }, []);

  const flagMissed = useCallback(
    (cardId: string) => {
      updateMissedIds((prev) => {
        if (prev.has(cardId)) return prev;
        const next = new Set(prev);
        next.add(cardId);
        return next;
      });
    },
    [updateMissedIds]
  );

  const clearMissed = useCallback(
    (cardId: string) => {
      updateMissedIds((prev) => {
        if (!prev.has(cardId)) return prev;
        const next = new Set(prev);
        next.delete(cardId);
        return next;
      });
    },
    [updateMissedIds]
  );

  const handleResetFilters = () => {
    setScope('all');
    setPrototypesOnly(false);
    setMissedOnly(false);
    setCurrentIndex(0);
  };

  const handleToggleOrder = () => {
    setIsShuffled((prev) => {
      const next = !prev;
      if (next) {
        setShuffleSeed((s) => s + 1);
      }
      return next;
    });
    setCurrentIndex(0);
  };

  const handleOpenCheatSheet = () => {
    if (onOpenCheatSheet) {
      onOpenCheatSheet();
    } else {
      setIsLocalCheatSheetOpen(true);
    }
  };

  const goPrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => Math.min(Math.max(0, filteredCards.length - 1), prev + 1));
  };

  const handleGotIt = (cardId: string) => {
    clearMissed(cardId);
    if (currentIndex < filteredCards.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleNeedsReview = (cardId: string) => {
    flagMissed(cardId);
    if (currentIndex < filteredCards.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const isRevealed = activeCard ? Boolean(revealedByCard[activeCard.id]) : false;

  const quickCheckPayload = useMemo(() => {
    if (!activeCard) return null;
    return buildQuickCheckQuestionForCard(activeCard, isRevealed);
  }, [activeCard, isRevealed]);

  return (
    <div className="p-3 sm:p-6 max-w-6xl mx-auto space-y-4">
      {/* ==================================================== */}
      {/* TOP CONTROL BAR                                      */}
      {/* ==================================================== */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 sm:p-4 shadow-xs space-y-3">
        {/* Row 1: Mode Switcher & Action Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Mode Toggle */}
          <div className="flex items-center flex-wrap gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Drill Mode:
            </span>
            <div
              className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700"
              role="tablist"
              aria-label="Final Exam Blind Drill Mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'recall'}
                onClick={() => handleModeChange('recall')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  mode === 'recall'
                    ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Active Recall</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'quick-check'}
                onClick={() => handleModeChange('quick-check')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  mode === 'quick-check'
                    ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Quick Match / MCQ</span>
              </button>
            </div>
          </div>

          {/* Action Controls: Order, Timer, Cheat-Sheet */}
          <div className="flex items-center flex-wrap gap-2">
            <button
              type="button"
              onClick={handleToggleOrder}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors cursor-pointer ${
                isShuffled
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
              title={isShuffled ? 'Switch back to sequential PDF slide order' : 'Shuffle drill slides'}
            >
              {isShuffled ? (
                <>
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Shuffled</span>
                </>
              ) : (
                <>
                  <ListOrdered className="w-3.5 h-3.5" />
                  <span>PDF Order</span>
                </>
              )}
            </button>

            <div className="inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 overflow-hidden">
              <button
                type="button"
                onClick={() => setTimerRunning((prev) => !prev)}
                className={`px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  timerRunning
                    ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
                title={timerRunning ? 'Pause drill timer' : 'Start optional drill timer'}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{timerRunning ? 'Timer On' : 'Timer'}</span>
                <span className="font-mono tabular-nums text-[11px] font-bold">
                  {formatTimer(elapsedSeconds)}
                </span>
              </button>
              {elapsedSeconds > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setElapsedSeconds(0);
                  }}
                  className="px-2 py-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 border-l border-slate-200 dark:border-slate-700 cursor-pointer"
                  title="Reset timer"
                  aria-label="Reset drill timer"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleOpenCheatSheet}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cheat-Sheet / Print</span>
            </button>
          </div>
        </div>

        {/* Row 2: Scope & Filter Pills */}
        <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {EXAM_SCOPE_OPTIONS.map((opt) => {
              const active = scope === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setScope(opt.id);
                    setCurrentIndex(0);
                  }}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                      : 'bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}

            <span className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:inline-block" />

            <button
              type="button"
              onClick={() => {
                setPrototypesOnly((prev) => !prev);
                setCurrentIndex(0);
              }}
              aria-pressed={prototypesOnly}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold border flex items-center gap-1 transition-all cursor-pointer ${
                prototypesOnly
                  ? 'bg-amber-500 text-white border-amber-500 shadow-2xs'
                  : 'bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>Prototypes Only</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMissedOnly((prev) => !prev);
                setCurrentIndex(0);
              }}
              aria-pressed={missedOnly}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold border flex items-center gap-1 transition-all cursor-pointer ${
                missedOnly
                  ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
                  : 'bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-rose-400'
              }`}
            >
              <Flag className="w-3 h-3" />
              <span>Missed Only ({missedIds.size})</span>
            </button>
          </div>

          {filteredCards.length > 0 && (
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              Card {currentIndex + 1} of {filteredCards.length}
            </span>
          )}
        </div>
      </div>

      {/* ==================================================== */}
      {/* EMPTY FILTER STATE OR ACTIVE DRILL STAGE             */}
      {/* ==================================================== */}
      {!activeCard ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 sm:p-12 text-center space-y-4 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 mx-auto flex items-center justify-center">
            <Filter className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {missedOnly && missedIds.size === 0
                ? 'No Missed Slides Flagged Yet'
                : 'No Slides Match Current Filters'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {missedOnly && missedIds.size === 0
                ? 'Flag slides with "Needs Review" in Active Recall or miss an item in Quick Match / MCQ to build your targeted remediation queue.'
                : 'Adjust your exam scope or prototype/missed filters to resume drilling.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
          {/* Card Header — strictly blind pre-reveal */}
          <div className="px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-xs px-2.5 py-0.5 rounded-md bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900">
                  Slide {activeCard.slideNumber} of 39
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/70">
                  {EXAM_SCOPE_BADGE_LABELS[activeCard.examScope]}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {activeCard.category}
                </span>
                {activeCard.hasPrototype && (
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70">
                    {isRevealed && activeCard.prototypeNames.length > 0
                      ? `Prototype: ${activeCard.prototypeNames.join(', ')}`
                      : 'Contains Prototype'}
                  </span>
                )}
                {missedIds.has(activeCard.id) && (
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/70">
                    Needs Review
                  </span>
                )}
              </div>

              {isRevealed ? (
                <div className="pt-1">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                    {activeCard.title}
                  </h3>
                  {activeCard.subtitle && activeCard.subtitle !== activeCard.title && (
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {activeCard.subtitle}
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Blind Recognition Stage — identify structures, class, prototype status, and SAR before revealing.
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setRevealedByCard((prev) => ({
                    ...prev,
                    [activeCard.id]: !prev[activeCard.id],
                  }))
                }
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  isRevealed
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600 shadow-xs'
                }`}
              >
                {isRevealed ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Hide Identities</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Reveal Answer</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-4 sm:p-6 space-y-6">
            {/* Side-by-Side 2D Structures Grid */}
            {activeCard.structures.length > 0 && (
              <div
                className={`grid gap-4 ${
                  activeCard.structures.length === 1
                    ? 'grid-cols-1 max-w-sm mx-auto'
                    : activeCard.structures.length === 2
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {activeCard.structures.map((st, idx) => {
                  const blindLabel = getBlindStructureLabel(st, idx);
                  const brandName = st.tradeName || st.brandNames?.[0];
                  const smiles = st.canonicalSmiles || st.smiles;

                  return (
                    <div
                      key={`${activeCard.id}-${st.id}-${idx}`}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 p-3.5 flex flex-col gap-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900">
                          {blindLabel}
                        </span>
                        {isRevealed && st.drug_state && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/70">
                            {st.drug_state}
                          </span>
                        )}
                      </div>

                      <div className="rounded-lg bg-[var(--structure-canvas-bg,#ffffff)] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-2 flex items-center justify-center min-h-[185px]">
                        <SmilesCanvas
                          smiles={smiles}
                          molBlock={st.pubchemMolBlock}
                          fallbackImageUrl={st.pngUrl}
                          width={240}
                          height={175}
                          theme={canvasTheme}
                          altText={blindLabel}
                          className="border-0 shadow-none bg-transparent"
                        />
                      </div>

                      {isRevealed && (
                        <div className="space-y-1.5 pt-1 border-t border-slate-200 dark:border-slate-800 text-xs">
                          <div className="font-bold text-slate-900 dark:text-slate-100">
                            {st.name}
                            {brandName ? (
                              <span className="font-normal text-slate-500 dark:text-slate-400">
                                {' '}({brandName})
                              </span>
                            ) : null}
                          </div>
                          {(st.chemicalClass || st.pharmacologicalClass) && (
                            <div className="text-[11px] text-indigo-700 dark:text-indigo-300 font-medium">
                              {[st.chemicalClass, st.pharmacologicalClass].filter(Boolean).join(' · ')}
                            </div>
                          )}
                          {(st.moa_summary || st.target) && (
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                              <strong className="text-slate-700 dark:text-slate-200">MOA/Target:</strong>{' '}
                              {st.moa_summary || st.target}
                            </p>
                          )}
                          {st.sarNotes && (
                            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                              <strong className="text-slate-700 dark:text-slate-200">SAR:</strong>{' '}
                              {st.sarNotes}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Slide 35 Biochemical Diagram */}
            {activeCard.diagramUrl && (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 text-center space-y-2">
                <img
                  src={activeCard.diagramUrl}
                  alt={`Slide ${activeCard.slideNumber} pathway diagram`}
                  className="max-h-96 mx-auto rounded-lg object-contain border border-slate-200 dark:border-slate-700 bg-white"
                  loading="lazy"
                />
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Slide {activeCard.slideNumber} Reference Pathway Diagram
                </p>
              </div>
            )}

            {/* MODE A: ACTIVE RECALL */}
            {mode === 'recall' && (
              <div className="space-y-4">
                <div className="rounded-xl border border-indigo-200/80 dark:border-indigo-900/60 bg-indigo-50/60 dark:bg-indigo-950/25 p-4 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    Blind Recall Prompts
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                    {activeCard.promptHighlights.map((prompt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">•</span>
                        <span className="leading-relaxed">{prompt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {!isRevealed ? (
                  <div className="flex justify-center pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedByCard((prev) => ({ ...prev, [activeCard.id]: true }))
                      }
                      className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Reveal Answer</span>
                    </button>
                  </div>
                ) : (
                  <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      SAR &amp; Pharmacokinetic Key
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-800 dark:text-slate-200">
                      {activeCard.recallSummary.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                            {bIdx + 1}.
                          </span>
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* MODE B: QUICK MATCH / MCQ */}
            {mode === 'quick-check' && quickCheckPayload && (
              <div className="space-y-3">
                <DocumentQuestionItem
                  key={`${activeCard.id}-${isRevealed ? 'revealed' : 'blind'}`}
                  question={quickCheckPayload.question}
                  isOpen={Boolean(openKeyByCard[activeCard.id])}
                  onToggle={() =>
                    setOpenKeyByCard((prev) => ({
                      ...prev,
                      [activeCard.id]: !prev[activeCard.id],
                    }))
                  }
                  hideDrugNames={!isRevealed}
                  allSectionStructures={
                    activeCard.quickCheck.kind === 'matching'
                      ? quickCheckPayload.matchingStructures
                      : undefined
                  }
                  mcSelection={mcSelectionByCard[activeCard.id] ?? null}
                  onMcSelect={(optIdx) => {
                    setMcSelectionByCard((prev) => ({ ...prev, [activeCard.id]: optIdx }));
                    if (
                      optIdx !== null &&
                      activeCard.quickCheck.question.correctIndex !== undefined &&
                      optIdx !== activeCard.quickCheck.question.correctIndex
                    ) {
                      flagMissed(activeCard.id);
                    }
                  }}
                  tfAnswers={tfAnswersByCard[activeCard.id] ?? {}}
                  onTfSelect={(nextTf) => {
                    setTfAnswersByCard((prev) => ({ ...prev, [activeCard.id]: nextTf }));
                    const statements = activeCard.quickCheck.question.subStatements ?? [];
                    const hasWrong = statements.some(
                      (stmt) => nextTf[stmt.id] !== undefined && nextTf[stmt.id] !== stmt.isCorrect
                    );
                    if (hasWrong) {
                      flagMissed(activeCard.id);
                    }
                  }}
                  matchingPlacements={matchingByCard[activeCard.id] ?? {}}
                  onMatchingChange={(nextMatch) => {
                    setMatchingByCard((prev) => ({ ...prev, [activeCard.id]: nextMatch }));
                    const targets = activeCard.quickCheck.question.matchingTargets ?? [];
                    const hasWrongPlacement = targets.some((target) => {
                      const placed = nextMatch[target.id] || [];
                      return placed.some((id) => !target.acceptedStructureIds.includes(id));
                    });
                    if (hasWrongPlacement) {
                      flagMissed(activeCard.id);
                    }
                  }}
                  rankingOrder={
                    rankingOrderByCard[activeCard.id] ??
                    (activeCard.quickCheck.question.rankingItems || []).map((item) => item.id)
                  }
                  onRankingChange={(nextOrder) => {
                    setRankingOrderByCard((prev) => ({ ...prev, [activeCard.id]: nextOrder }));
                  }}
                  rankingChecked={Boolean(rankingCheckedByCard[activeCard.id])}
                  onRankingCheck={(checked) => {
                    setRankingCheckedByCard((prev) => ({ ...prev, [activeCard.id]: checked }));
                    if (checked) {
                      const items = activeCard.quickCheck.question.rankingItems ?? [];
                      const currentOrder =
                        rankingOrderByCard[activeCard.id] ?? items.map((item) => item.id);
                      const itemById = new Map(items.map((item) => [item.id, item]));
                      const allCorrect = currentOrder.every((id, idx) => {
                        const item = itemById.get(id);
                        return item ? item.correctRank === idx + 1 : false;
                      });
                      if (!allCorrect) {
                        flagMissed(activeCard.id);
                      }
                    }
                  }}
                />
              </div>
            )}
          </div>

          {/* Card Footer: Self-Grading & Navigation */}
          <div className="px-4 sm:px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentIndex === 0}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={currentIndex >= filteredCards.length - 1}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-end">
              <button
                type="button"
                onClick={() => handleNeedsReview(activeCard.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors cursor-pointer ${
                  missedIds.has(activeCard.id)
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-950/70'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>Needs Review</span>
              </button>
              <button
                type="button"
                onClick={() => handleGotIt(activeCard.id)}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Got It</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Standalone Cheat-Sheet Modal fallback if no parent handler */}
      {!onOpenCheatSheet && (
        <FinalExamCheatSheetModal
          isOpen={isLocalCheatSheetOpen}
          onClose={() => setIsLocalCheatSheetOpen(false)}
        />
      )}
    </div>
  );
};
