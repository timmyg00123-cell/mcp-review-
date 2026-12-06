import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  Sparkles,
  Shuffle,
  HelpCircle,
  RotateCcw,
  CheckCircle2,
  Trophy,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Tag,
  Compass,
  X
} from 'lucide-react';
import { CURATED_DRUG_MONOGRAPHS } from './data/curatedDrugMonographs';
import { CuratedDrugMonograph, TherapeuticCategory } from './types/flashcard';
import { FlashcardCard } from './components/FlashcardCard';
import { CategoryFilterBar } from './components/CategoryFilterBar';
import { SessionProgressBar } from './components/SessionProgressBar';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { DrugSearchBar } from './components/DrugSearchBar';
import { DeckSelectorRail } from './components/DeckSelectorRail';
import { resolveLiteCardStatus } from './utils/drugSearch';

const CATEGORIES: TherapeuticCategory[] = [
  'Cardiovascular & RAAS',
  'Diuretics & Electrolytes',
  'Gout & Musculoskeletal',
  'Antilipemics & Metabolic',
  'Antithrombotics',
  'Respiratory',
  'Dermatologics',
  'Vitamins & Analgesics'
];

export const App: React.FC = () => {
  // 1. Storage-backed State
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem('flashcard_lite_mastered');
      return stored ? new Set(JSON.parse(stored)) : new Set<string>();
    } catch {
      return new Set<string>();
    }
  });

  const [quizByBrand, setQuizByBrand] = useState<boolean>(() => {
    try {
      return localStorage.getItem('flashcard_lite_quiz_by_brand') === 'true';
    } catch {
      return false;
    }
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);
  const [struggleCount, setStruggleCount] = useState<number>(0);
  const [jumpedCard, setJumpedCard] = useState<CuratedDrugMonograph | null>(null);
  const pendingJumpDrugIdRef = useRef<string | null>(null);
  const [showDeckRail, setShowDeckRail] = useState<boolean>(() => {
    try {
      return localStorage.getItem('flashcard_lite_rail_open') === 'true';
    } catch {
      return false;
    }
  });

  const toggleDeckRail = useCallback(() => {
    setShowDeckRail((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('flashcard_lite_rail_open', String(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  }, []);

  // Pool of cards based on selected category
  const categoryPool = useMemo(() => {
    if (selectedCategory === 'All') {
      return CURATED_DRUG_MONOGRAPHS;
    }
    return CURATED_DRUG_MONOGRAPHS.filter(
      (m) => m.therapeuticCategory === selectedCategory
    );
  }, [selectedCategory]);

  // Active queue: unmastered cards from category pool
  const [activeQueue, setActiveQueue] = useState<CuratedDrugMonograph[]>(() => {
    return categoryPool.filter((m) => !masteredIds.has(m.id));
  });

  // Whenever categoryPool or masteredIds changes significantly, sync activeQueue
  useEffect(() => {
    const unmastered = categoryPool.filter((m) => !masteredIds.has(m.id));
    setActiveQueue(unmastered);
    const pendingId = pendingJumpDrugIdRef.current;
    if (pendingId) {
      pendingJumpDrugIdRef.current = null;
      const foundIdx = unmastered.findIndex((m) => m.id === pendingId);
      if (foundIdx !== -1) {
        setCurrentIndex(foundIdx);
        setJumpedCard(null);
      } else {
        const masteredMatch = categoryPool.find((m) => m.id === pendingId);
        if (masteredMatch) {
          setJumpedCard(masteredMatch);
        }
        setCurrentIndex(0);
      }
    } else {
      setCurrentIndex(0);
      setJumpedCard(null);
    }
    setIsFlipped(false);
  }, [categoryPool, masteredIds]);

  const activeQueueIds = useMemo(
    () => new Set(activeQueue.map((m) => m.id)),
    [activeQueue]
  );

  const getDrugStatus = useCallback(
    (monograph: CuratedDrugMonograph) =>
      resolveLiteCardStatus(monograph, {
        selectedCategory,
        activeQueueIds,
        masteredIds,
      }),
    [selectedCategory, activeQueueIds, masteredIds]
  );

  const handleJumpToDrug = useCallback(
    (monograph: CuratedDrugMonograph, targetMode: 'current' | 'category' | 'all') => {
      if (targetMode === 'all' && selectedCategory !== 'All') {
        pendingJumpDrugIdRef.current = monograph.id;
        setSelectedCategory('All');
        return;
      }
      if (
        targetMode === 'category' &&
        selectedCategory !== monograph.therapeuticCategory
      ) {
        pendingJumpDrugIdRef.current = monograph.id;
        setSelectedCategory(monograph.therapeuticCategory);
        return;
      }

      // Already in target category
      const queueIdx = activeQueue.findIndex((m) => m.id === monograph.id);
      if (queueIdx !== -1) {
        setJumpedCard(null);
        setCurrentIndex(queueIdx);
        setIsFlipped(false);
      } else {
        // Mastered card in current category -> transient non-destructive review
        setJumpedCard(monograph);
        setIsFlipped(false);
      }
    },
    [selectedCategory, activeQueue]
  );

  // Save mastered IDs to localStorage
  const updateMasteredIds = useCallback((newSet: Set<string>) => {
    setMasteredIds(newSet);
    try {
      localStorage.setItem('flashcard_lite_mastered', JSON.stringify(Array.from(newSet)));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  }, []);

  // Category counts (total cards per category)
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: CURATED_DRUG_MONOGRAPHS.length
    };
    for (const cat of CATEGORIES) {
      counts[cat] = CURATED_DRUG_MONOGRAPHS.filter(
        (m) => m.therapeuticCategory === cat
      ).length;
    }
    return counts;
  }, []);

  // Category change handler
  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
  };

  // Flip toggle
  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  // Shuffle active queue
  const handleShuffle = useCallback(() => {
    setActiveQueue((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
    setCurrentIndex(0);
    setIsFlipped(false);
  }, []);

  // Navigation handlers
  const handleNext = useCallback(() => {
    if (jumpedCard) {
      setJumpedCard(null);
      setIsFlipped(false);
      return;
    }
    if (activeQueue.length <= 1) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % activeQueue.length);
  }, [jumpedCard, activeQueue.length]);

  const handlePrev = useCallback(() => {
    if (jumpedCard) {
      setJumpedCard(null);
      setIsFlipped(false);
      return;
    }
    if (activeQueue.length <= 1) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + activeQueue.length) % activeQueue.length);
  }, [jumpedCard, activeQueue.length]);

  // "Again" / Need Review Handler
  const handleMarkAgain = useCallback(() => {
    if (jumpedCard) {
      setStruggleCount((prev) => prev + 1);
      setIsFlipped(false);
      // Un-master only this jumped card so it re-enters the active review queue
      const newSet = new Set(masteredIds);
      newSet.delete(jumpedCard.id);
      pendingJumpDrugIdRef.current = jumpedCard.id;
      setJumpedCard(null);
      updateMasteredIds(newSet);
      return;
    }
    if (activeQueue.length === 0) return;
    setStruggleCount((prev) => prev + 1);
    setIsFlipped(false);

    if (activeQueue.length === 1) {
      // Only 1 card left, keep it at index 0
      return;
    }

    const currentCard = activeQueue[currentIndex];
    const remaining = activeQueue.filter((_, idx) => idx !== currentIndex);

    // Reinsert 3 positions ahead or at end
    const insertOffset = Math.min(3, remaining.length);
    const newInsertIndex = (currentIndex + insertOffset) % (remaining.length + 1);

    const newQueue = [...remaining];
    newQueue.splice(newInsertIndex, 0, currentCard);

    setActiveQueue(newQueue);
    // Point index to next item safely
    setCurrentIndex((prev) => (prev >= newQueue.length ? 0 : prev));
  }, [jumpedCard, masteredIds, updateMasteredIds, activeQueue, currentIndex]);

  // "Good" / Mastered Handler
  const handleMarkGood = useCallback(() => {
    if (jumpedCard) {
      setJumpedCard(null);
      setIsFlipped(false);
      return;
    }
    if (activeQueue.length === 0) return;
    const currentCard = activeQueue[currentIndex];

    // Add to mastered
    const newSet = new Set(masteredIds);
    newSet.add(currentCard.id);
    updateMasteredIds(newSet);

    setIsFlipped(false);

    // Remove from activeQueue
    const newQueue = activeQueue.filter((_, idx) => idx !== currentIndex);
    setActiveQueue(newQueue);

    if (newQueue.length === 0) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex((prev) => (prev >= newQueue.length ? 0 : prev));
    }
  }, [jumpedCard, activeQueue, currentIndex, masteredIds, updateMasteredIds]);

  // Reset Session for current category or deck
  const handleResetSession = useCallback(() => {
    const newSet = new Set(masteredIds);
    for (const card of categoryPool) {
      newSet.delete(card.id);
    }
    updateMasteredIds(newSet);
    setActiveQueue(categoryPool);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [categoryPool, masteredIds, updateMasteredIds]);

  // Toggle quiz mode (Generic vs Brand)
  const toggleQuizMode = useCallback(() => {
    setQuizByBrand((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('flashcard_lite_quiz_by_brand', String(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  }, []);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // If modal is open, only listen for Escape or ?
      if (showHelpModal) {
        if (e.key === 'Escape' || e.key === '?') {
          e.preventDefault();
          setShowHelpModal(false);
        }
        return;
      }

      // Check if user is typing in an input or navigating inside the selector rail
      const targetEl = e.target as HTMLElement | null;
      if (
        targetEl &&
        (targetEl.tagName === 'INPUT' ||
          targetEl.tagName === 'TEXTAREA' ||
          targetEl.tagName === 'SELECT' ||
          targetEl.closest('[data-selector-rail="true"]'))
      ) {
        return;
      }

      switch (e.key) {
        case ' ':
        case 'Enter':
          e.preventDefault();
          handleFlip();
          break;
        case '1':
          e.preventDefault();
          handleMarkAgain();
          break;
        case '2':
          e.preventDefault();
          handleMarkGood();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handlePrev();
          break;
        case 'ArrowRight':
          e.preventDefault();
          handleNext();
          break;
        case 'b':
        case 'B':
          e.preventDefault();
          toggleQuizMode();
          break;
        case 's':
        case 'S':
          e.preventDefault();
          handleShuffle();
          break;
        case 'n':
        case 'N':
          e.preventDefault();
          toggleDeckRail();
          break;
        case '?':
          e.preventDefault();
          setShowHelpModal(true);
          break;
        case 'Escape':
          e.preventDefault();
          setShowHelpModal(false);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    showHelpModal,
    handleFlip,
    handleMarkAgain,
    handleMarkGood,
    handlePrev,
    handleNext,
    toggleQuizMode,
    handleShuffle,
    toggleDeckRail
  ]);

  const currentCard = jumpedCard ?? activeQueue[currentIndex];
  const totalInDeck = categoryPool.length;
  const masteredInDeck = categoryPool.filter((m) => masteredIds.has(m.id)).length;
  const isDeckCompleted = !jumpedCard && activeQueue.length === 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md sticky top-0 z-40 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-500 shadow-md shadow-indigo-500/20">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base md:text-lg font-bold text-white tracking-tight">
                  Flashcard Review Lite
                </h1>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Top 200 & Exam
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                57 Curated Monograph Decks with High-Yield Boxed Warnings & Interactions
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <DrugSearchBar
              monographs={CURATED_DRUG_MONOGRAPHS}
              getStatus={getDrugStatus}
              onSelectDrug={handleJumpToDrug}
            />

            <button
              onClick={toggleDeckRail}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                showDeckRail
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/25'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750'
              }`}
              title="Toggle collapsible 7-item All-Drugs Deck Navigator (Hot-key: N)"
            >
              <Compass className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Navigator</span>
            </button>

            <button
              onClick={toggleQuizMode}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                quizByBrand
                  ? 'bg-indigo-600/30 text-indigo-200 border-indigo-500/50'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750'
              }`}
              title="Toggle between Generic Name and Brand Name prompts (Hot-key: B)"
            >
              <Tag className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Quiz by:</span>
              <strong className="font-semibold">
                {quizByBrand ? 'Brand' : 'Generic'}
              </strong>
            </button>

            <button
              onClick={handleShuffle}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-750 transition-colors"
              title="Shuffle card queue (Hot-key: S)"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Shuffle</span>
            </button>

            <button
              onClick={() => setShowHelpModal(true)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800 border border-slate-700 hover:bg-slate-750 transition-colors"
              title="Keyboard Shortcuts (Hot-key: ?)"
              aria-label="Open keyboard shortcuts"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 flex flex-col justify-between">
        <div>
          {/* Category Filter Pills */}
          <CategoryFilterBar
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            categoryCounts={categoryCounts}
            onSelectCategory={handleSelectCategory}
          />

          {/* Collapsible 7-Item All-Drugs Deck Navigator Rail */}
          <DeckSelectorRail
            isOpen={showDeckRail}
            monographs={CURATED_DRUG_MONOGRAPHS}
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            activeCardId={currentCard?.id ?? null}
            getStatus={getDrugStatus}
            onJumpToDrug={handleJumpToDrug}
            onClose={toggleDeckRail}
          />

          {/* Progress Tracker */}
          <SessionProgressBar
            totalCards={totalInDeck}
            masteredCount={masteredInDeck}
            remainingCount={activeQueue.length}
            currentQueueIndex={currentIndex}
            onResetSession={handleResetSession}
          />

          {/* Transient Mastered Card Review Banner */}
          {jumpedCard && (
            <div className="w-full max-w-2xl mx-auto mb-3 px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/40 text-xs text-amber-200 flex items-center justify-between gap-2">
              <span>
                <strong>Reviewing Mastered Card:</strong> Press <strong>Again (1)</strong> to return it to your active queue, or <strong>Good (2)</strong> to keep it mastered.
              </span>
              <button
                type="button"
                onClick={() => {
                  setJumpedCard(null);
                  setIsFlipped(false);
                }}
                className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 font-semibold"
              >
                <span>Return</span>
                <X className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Card Presentation OR Completion Celebration */}
          {isDeckCompleted ? (
            <div className="w-full max-w-xl mx-auto my-12 bg-slate-900/90 border border-slate-700 rounded-3xl p-8 md:p-10 shadow-2xl text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/20 animate-bounce">
                <Trophy className="w-8 h-8" />
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                  Deck Mastered!
                </h2>
                <p className="text-sm text-slate-400 mt-2">
                  You conquered all {totalInDeck} cards in{' '}
                  <span className="text-indigo-400 font-semibold">
                    {selectedCategory === 'All' ? 'all categories' : selectedCategory}
                  </span>
                  .
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-800">
                <div className="p-3 bg-slate-800/50 rounded-xl">
                  <span className="text-xs text-slate-400 block font-medium">Total Mastered</span>
                  <span className="text-2xl font-bold text-emerald-400">
                    {masteredInDeck}
                  </span>
                </div>
                <div className="p-3 bg-slate-800/50 rounded-xl">
                  <span className="text-xs text-slate-400 block font-medium">Struggles Resolved</span>
                  <span className="text-2xl font-bold text-amber-400">
                    {struggleCount}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleResetSession}
                  className="flex-1 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Restart Deck</span>
                </button>
                {selectedCategory !== 'All' && (
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span>Review All 57 Drugs</span>
                  </button>
                )}
              </div>
            </div>
          ) : currentCard ? (
            <FlashcardCard
              monograph={currentCard}
              isFlipped={isFlipped}
              onFlip={handleFlip}
              quizByBrand={quizByBrand}
            />
          ) : null}
        </div>

        {/* Floating Controls Bar (Active Deck) */}
        {!isDeckCompleted && currentCard && (
          <div className="w-full max-w-xl mx-auto pt-4 pb-2">
            <div className="flex items-center justify-between gap-2 sm:gap-3 bg-slate-900/90 border border-slate-800 p-2 sm:p-2.5 rounded-2xl shadow-xl backdrop-blur-md">
              {/* Prev */}
              <button
                onClick={handlePrev}
                disabled={!jumpedCard && activeQueue.length <= 1}
                className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-800 hover:bg-slate-750 disabled:opacity-40 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1 transition-all"
                title="Previous card (← ArrowLeft)"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Prev</span>
              </button>

              {/* Again (1) */}
              <button
                onClick={handleMarkAgain}
                className="flex-1 py-2 sm:py-2.5 px-3 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
                title="Review this card again soon (Key 1)"
              >
                <RotateCcw className="w-3.5 h-3.5 text-rose-400" />
                <span>Again</span>
                <kbd className="hidden sm:inline text-[10px] px-1.5 py-0.2 rounded bg-rose-950/60 font-mono text-rose-300 border border-rose-800">
                  1
                </kbd>
              </button>

              {/* Flip (Space) */}
              <button
                onClick={handleFlip}
                className="py-2 sm:py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-indigo-600/30 active:scale-95"
                title="Flip to read monograph (Space / Enter)"
              >
                <span>{isFlipped ? 'Show Front' : 'Flip'}</span>
              </button>

              {/* Good (2) */}
              <button
                onClick={handleMarkGood}
                className="flex-1 py-2 sm:py-2.5 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
                title="Mark card as mastered (Key 2)"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Good</span>
                <kbd className="hidden sm:inline text-[10px] px-1.5 py-0.2 rounded bg-emerald-950/60 font-mono text-emerald-300 border border-emerald-800">
                  2
                </kbd>
              </button>

              {/* Next */}
              <button
                onClick={handleNext}
                disabled={!jumpedCard && activeQueue.length <= 1}
                className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-800 hover:bg-slate-750 disabled:opacity-40 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1 transition-all"
                title="Next card (→ ArrowRight)"
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer Info */}
      <footer className="py-3 px-4 border-t border-slate-900 text-center text-xs text-slate-500">
        <span>Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-[11px] text-slate-400 border border-slate-700">?</kbd> for keyboard shortcuts · Lightweight Standalone Monograph Review</span>
      </footer>

      {/* Keyboard Shortcuts Modal */}
      <KeyboardShortcutsModal
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
      />
    </div>
  );
};

export default App;
