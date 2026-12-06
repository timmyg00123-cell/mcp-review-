import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type {
  StruggleDiagnosticReport,
  FlashcardItem,
} from '../types/cumulativeStudy';
import type { ReviewModule } from '../types/reviewModule';
import { type ExamDefinition, getExamDefinition } from '../types/examTypes';
import { getCumulativeQuestionBank } from '../data/cumulativeQuizData';
import { harvestCumulativeFlashcards } from '../utils/cumulativeStructureHarvester';
import { getTop200Flashcards } from '../utils/topDrugsTaxonomy';
import { generateStruggleReport } from '../utils/struggleDiagnosticService';
import {
  buildAllDrugsDeck,
  buildDrugSearchCatalog,
  resolveCardStatus,
  type DrugSearchEntry,
} from '../utils/drugDeckSearch';
import {
  FLASHCARD_STORAGE_KEY,
  TOP200_CLINICAL_STORAGE_KEY,
  TOP200_ACTIVE_MODE_STORAGE_KEY,
} from '../utils/spacedRepetitionService';
import { CumulativePracticeTestView } from './CumulativePracticeTestView';
import {
  StructureFlashcardDeck,
  type SessionSectionFilter,
  type FlashcardActiveStateSnapshot,
} from './StructureFlashcardDeck';
import { StruggleDiagnosticOverview } from './StruggleDiagnosticOverview';
import { DrugDeckSearchBar } from './DrugDeckSearchBar';
import { CumulativeDeckSelectorRail } from './CumulativeDeckSelectorRail';
import { FinalExamBlindDrill } from './FinalExamBlindDrill';
import { FinalExamCheatSheetModal } from './FinalExamCheatSheetModal';
import {
  GraduationCap,
  X,
  Layers,
  Activity,
  Sparkles,
  BookOpenCheck,
  RotateCcw,
  ArrowRight,
  ShieldAlert,
  Compass,
  EyeOff,
} from 'lucide-react';

export type PracticeLabTab = 'practice-test' | 'flashcards' | 'diagnostics' | 'blind-drill';
export type FlashcardDeckMode = 'curriculum' | 'top200' | 'all';
export type Top200CardSubMode = 'structure' | 'clinical';
export { TOP200_ACTIVE_MODE_STORAGE_KEY };

const DECK_SELECTOR_RAIL_STORAGE_KEY = 'mcp_deck_selector_rail_open';

export interface PracticeLabViewProps {
  initialTab?: PracticeLabTab;
  activeExamId?: string;
  activeExam?: ExamDefinition;
  examModules?: ReviewModule[];
  initialDeckMode?: FlashcardDeckMode;
  targetCardId?: string | null;
  onTargetCardHandled?: () => void;
  onClose?: () => void;
}

/**
 * Dedicated Full-Screen Practice Lab Workspace View
 *
 * Provides a first-class, unconstrained workspace for:
 * 1. Practice Tests: Cross-curriculum SAR deduction with multi-select scoring
 * 2. Structure Flashcards: Anki-style rapid structure-to-class recall deck (Curriculum or Top 200)
 * 3. Struggle Diagnostics: Friction-point breakdown & 1-click targeted remediation drills
 */
export const PracticeLabView: React.FC<PracticeLabViewProps> = ({
  initialTab,
  activeExamId = 'exam_3',
  activeExam,
  examModules,
  initialDeckMode = 'curriculum',
  targetCardId = null,
  onTargetCardHandled,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<PracticeLabTab>(() => {
    if (initialTab) return initialTab;
    if (targetCardId) return 'flashcards';
    return activeExamId === 'final_exam' ? 'blind-drill' : 'practice-test';
  });
  const [isCheatSheetOpen, setIsCheatSheetOpen] = useState(false);
  const [activeReport, setActiveReport] = useState<StruggleDiagnosticReport | null>(null);
  const [drillCandidateIds, setDrillCandidateIds] = useState<string[]>([]);
  const [deckMode, setDeckMode] = useState<FlashcardDeckMode>(initialDeckMode);
  const [pendingTargetCardId, setPendingTargetCardId] = useState<string | null>(targetCardId);
  const [sessionSectionFilter, setSessionSectionFilter] = useState<SessionSectionFilter | null>(null);
  const [isSelectorRailOpen, setIsSelectorRailOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        return window.localStorage.getItem(DECK_SELECTOR_RAIL_STORAGE_KEY) === 'true';
      } catch {
        return false;
      }
    }
    return false;
  });
  const [deckActiveState, setDeckActiveState] = useState<FlashcardActiveStateSnapshot>({
    activeCardId: null,
    activeQueueIds: [],
    currentIndex: 0,
    masteredIds: new Set<string>(),
    suspendedIds: new Set<string>(),
  });

  const handleToggleSelectorRail = useCallback(() => {
    setIsSelectorRailOpen((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(DECK_SELECTOR_RAIL_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);
  // Active sub-mode when deckMode === 'top200': 'structure' | 'clinical'
  // Persisted to localStorage: 'mcp_top200_active_mode' (via TOP200_ACTIVE_MODE_STORAGE_KEY)
  const [top200SubMode, setTop200SubMode] = useState<Top200CardSubMode>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        const saved = window.localStorage.getItem(TOP200_ACTIVE_MODE_STORAGE_KEY);
        if (saved === 'clinical' || saved === 'structure') {
          return saved;
        }
      } catch {
        // Fallback
      }
    }
    return 'structure';
  });

  const handleTop200SubModeChange = (mode: Top200CardSubMode) => {
    setTop200SubMode(mode);
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        window.localStorage.setItem(TOP200_ACTIVE_MODE_STORAGE_KEY, mode);
      } catch {
        // Ignore storage errors
      }
    }
  };

  const currentExam = useMemo(() => {
    return activeExam || getExamDefinition(activeExamId);
  }, [activeExam, activeExamId]);

  // Update active tab / deck mode / external jump target when props update
  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    if (!initialTab && !targetCardId && activeExamId === 'final_exam') {
      setActiveTab('blind-drill');
    } else if (activeExamId !== 'final_exam' && initialTab !== 'blind-drill') {
      setActiveTab((prev) => (prev === 'blind-drill' ? 'flashcards' : prev));
    }
  }, [activeExamId, initialTab, targetCardId]);

  useEffect(() => {
    if (initialDeckMode) {
      setDeckMode(initialDeckMode);
    }
  }, [initialDeckMode]);

  useEffect(() => {
    if (targetCardId) {
      setPendingTargetCardId(targetCardId);
      setActiveTab('flashcards');
    }
  }, [targetCardId]);

  // Harvest curriculum chemical structures for flashcard deck, scoped to active exam
  const harvestedCards = useMemo(() => {
    return harvestCumulativeFlashcards(examModules, activeExamId);
  }, [examModules, activeExamId]);

  // Standalone Top 200 Drugs deck (250 drugs across 39 therapeutic classes)
  const top200Cards = useMemo(() => {
    return getTop200Flashcards();
  }, []);

  // Comprehensive deduplicated union of Curriculum + Top 200 drugs
  const allDrugsCards = useMemo(() => {
    return buildAllDrugsDeck(harvestedCards, top200Cards);
  }, [harvestedCards, top200Cards]);

  // Active flashcards passed to deck depending on selected preset
  const activeFlashcards = useMemo(() => {
    if (deckMode === 'all') return allDrugsCards;
    return deckMode === 'top200' ? top200Cards : harvestedCards;
  }, [deckMode, allDrugsCards, top200Cards, harvestedCards]);

  const currentDeckCardIds = useMemo(
    () => new Set(activeFlashcards.map((c) => c.structureId)),
    [activeFlashcards]
  );

  // Unified cross-deck search & selector rail catalog
  const searchCatalog = useMemo(() => {
    return buildDrugSearchCatalog(harvestedCards, top200Cards);
  }, [harvestedCards, top200Cards]);

  const getCardStatus = useCallback(
    (entry: DrugSearchEntry) =>
      resolveCardStatus(entry, {
        activeDeckMode: deckMode,
        currentDeckCardIds,
        activeQueueIds: deckActiveState.activeQueueIds,
        currentIndex: deckActiveState.currentIndex,
        masteredIds: deckActiveState.masteredIds,
        suspendedIds: deckActiveState.suspendedIds,
      }),
    [deckMode, currentDeckCardIds, deckActiveState]
  );

  const handleJumpToDrug = useCallback(
    (entry: DrugSearchEntry, targetDeck: 'current' | 'native' | 'all') => {
      setSessionSectionFilter(null);
      if (targetDeck === 'all') {
        setDeckMode('all');
        setPendingTargetCardId(entry.id);
        return;
      }
      if (targetDeck === 'native') {
        const nextMode: FlashcardDeckMode = entry.decks.includes('top200')
          ? 'top200'
          : 'curriculum';
        setDeckMode(nextMode);
        // Resolve the matching card ID inside the destination deck
        const destPool = nextMode === 'top200' ? top200Cards : harvestedCards;
        const match =
          destPool.find((c) => c.structureId === entry.id) ??
          destPool.find(
            (c) => c.drugName.toLowerCase().trim() === entry.genericName.toLowerCase().trim()
          );
        setPendingTargetCardId(match?.structureId ?? entry.id);
        return;
      }
      // targetDeck === 'current'
      const match =
        activeFlashcards.find((c) => c.structureId === entry.id) ??
        activeFlashcards.find(
          (c) => c.drugName.toLowerCase().trim() === entry.genericName.toLowerCase().trim()
        );
      setPendingTargetCardId(match?.structureId ?? entry.id);
    },
    [top200Cards, harvestedCards, activeFlashcards]
  );

  const handleStudySection = useCallback((entry: DrugSearchEntry) => {
    if (entry.sectionType === 'taxonomy' && entry.sectionClassNumber !== undefined) {
      setSessionSectionFilter({
        type: 'taxonomy',
        classNumber: entry.sectionClassNumber,
        label: entry.sectionLabel,
      });
    } else if (entry.sectionModuleId) {
      setSessionSectionFilter({
        type: 'curriculum',
        moduleId: entry.sectionModuleId,
        label: entry.sectionLabel,
      });
    }
  }, []);

  const handleDeckTargetHandled = useCallback(() => {
    setPendingTargetCardId(null);
    onTargetCardHandled?.();
  }, [onTargetCardHandled]);

  // Base question bank scoped to the active exam
  const baseQuestions = useMemo(() => {
    return getCumulativeQuestionBank(activeExamId);
  }, [activeExamId]);

  // Filter or prioritize questions when drilling struggled items from diagnostics
  const activeQuestions = useMemo(() => {
    if (drillCandidateIds.length === 0) {
      return baseQuestions;
    }

    const drillSet = new Set(drillCandidateIds.map((id) => id.toLowerCase().trim()));

    const matchingQuestions = baseQuestions.filter((q) => {
      // Check candidate structures (Types A, C, D)
      if (
        Array.isArray(q.candidateStructures) &&
        q.candidateStructures.some(
          (s) =>
            drillSet.has(s.id.toLowerCase().trim()) ||
            (s.name && drillSet.has(s.name.toLowerCase().trim())) ||
            (s.document_label && drillSet.has(s.document_label.toLowerCase().trim()))
        )
      ) {
        return true;
      }

      // Check single structure (Type B)
      if (
        q.singleStructure &&
        (drillSet.has(q.singleStructure.id.toLowerCase().trim()) ||
          (q.singleStructure.name && drillSet.has(q.singleStructure.name.toLowerCase().trim())) ||
          (q.singleStructure.document_label &&
            drillSet.has(q.singleStructure.document_label.toLowerCase().trim())))
      ) {
        return true;
      }

      // Check correct structure IDs
      if (
        Array.isArray(q.correctStructureIds) &&
        q.correctStructureIds.some((id) => drillSet.has(id.toLowerCase().trim()))
      ) {
        return true;
      }

      return false;
    });

    return matchingQuestions.length > 0 ? matchingQuestions : baseQuestions;
  }, [baseQuestions, drillCandidateIds]);

  // Handle Practice Test completion
  const handlePracticeTestComplete = (report: StruggleDiagnosticReport) => {
    setActiveReport(report);
    setActiveTab('diagnostics');
  };

  // Handle Flashcard Deck completion
  const handleFlashcardSessionComplete = (
    struggledCards: FlashcardItem[],
    fullDeck: FlashcardItem[]
  ) => {
    const reportDeck = fullDeck.length > 0 ? fullDeck : struggledCards;
    const report = generateStruggleReport({
      sessionType: 'flashcards',
      flashcardHistory: reportDeck,
    });
    setActiveReport(report);
    setActiveTab('diagnostics');
  };

  // Handle drilling struggled structures from diagnostics overview
  const handleDrillStruggled = (remediationIds: string[]) => {
    // If in Top 200 clinical mode, maintain clinical study focus in flashcard deck rather than directing to chemistry SAR practice questions
    if (deckMode === 'top200' && top200SubMode === 'clinical') {
      setActiveTab('flashcards');
      return;
    }
    setDrillCandidateIds(remediationIds);
    setActiveTab('practice-test');
  };

  // Handle resetting diagnostics to start clean
  const handleResetDiagnostics = () => {
    setDrillCandidateIds([]);
    setActiveReport(null);
    setActiveTab('practice-test');
  };

  const blindDrillTab = {
    id: 'blind-drill' as PracticeLabTab,
    label: 'Blind Structure Drill',
    icon: EyeOff,
    badge: '38 Slides',
  };

  const standardTabs: Array<{
    id: PracticeLabTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }> = [
    {
      id: 'practice-test',
      label: 'Practice Test',
      icon: BookOpenCheck,
      badge: drillCandidateIds.length > 0 ? `Drill (${drillCandidateIds.length})` : undefined,
    },
    {
      id: 'flashcards',
      label: 'Structure Flashcards',
      icon: Layers,
      badge: `${activeFlashcards.length} Cards`,
    },
    {
      id: 'diagnostics',
      label: 'Struggle Diagnostics',
      icon: Activity,
      badge: activeReport ? `${activeReport.scorePercentage}%` : undefined,
    },
  ];

  const tabs =
    activeExamId === 'final_exam'
      ? [blindDrillTab, ...standardTabs]
      : [...standardTabs, blindDrillTab];

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-slate-50/50 dark:bg-slate-950/50 overflow-hidden">
      {/* ==================================================== */}
      {/* WORKSPACE HEADER                                     */}
      {/* ==================================================== */}
      <header className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-4 shrink-0 transition-colors">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60 shadow-2xs shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-2xs">
                {currentExam.code}
              </span>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 truncate">
                <span>{currentExam.shortTitle} Practice Lab</span>
                <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  <Sparkles className="w-3 h-3 text-indigo-500" />
                  {currentExam.chapters}
                </span>
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {currentExam.description}
            </p>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            title="Close Practice Lab"
            aria-label="Close Practice Lab"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </header>

      {/* ==================================================== */}
      {/* SECONDARY SUB-NAVIGATION BAR                         */}
      {/* ==================================================== */}
      <nav
        className="px-5 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0 overflow-x-auto"
        aria-label="Practice Lab Tabs"
      >
        <div className="flex items-center gap-1.5 sm:gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {drillCandidateIds.length > 0 && activeTab === 'practice-test' && (
          <button
            type="button"
            onClick={() => setDrillCandidateIds([])}
            className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer shrink-0"
            title="Clear remediation drill filter and restore full question bank"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Filter</span>
          </button>
        )}
      </nav>

      {/* ==================================================== */}
      {/* ACTIVE TAB CONTENT                                   */}
      {/* ==================================================== */}
      <section aria-label="Practice Lab Content" className="flex-1 overflow-y-auto min-h-0 bg-slate-50/50 dark:bg-slate-950/50">
        {/* TAB 0: BLIND STRUCTURE & COMPARE DRILL */}
        {activeTab === 'blind-drill' && (
          <FinalExamBlindDrill onOpenCheatSheet={() => setIsCheatSheetOpen(true)} />
        )}

        {/* TAB 1: PRACTICE TEST VIEW */}
        {activeTab === 'practice-test' && (
          <div className="p-3 sm:p-6 space-y-4">
            {drillCandidateIds.length > 0 && (
              <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-xl flex items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200 animate-fadeIn">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>
                    <strong className="font-bold">Targeted Remediation Active:</strong> Showing{' '}
                    {activeQuestions.length} practice question
                    {activeQuestions.length === 1 ? '' : 's'} addressing your {drillCandidateIds.length} struggled molecule
                    {drillCandidateIds.length === 1 ? '' : 's'}.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrillCandidateIds([])}
                  className="font-bold underline hover:no-underline text-amber-700 dark:text-amber-300 cursor-pointer shrink-0"
                >
                  Show Full Bank
                </button>
              </div>
            )}

            <CumulativePracticeTestView
              questions={activeQuestions}
              onComplete={handlePracticeTestComplete}
              onClose={onClose}
            />
          </div>
        )}

        {/* TAB 2: RAPID STRUCTURE FLASHCARDS */}
        {activeTab === 'flashcards' && (
          <div className="p-3 sm:p-6 space-y-4">
            {/* Deck Preset & Top 200 Mode Switcher Bar */}
            <div className="flex flex-col gap-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 sm:p-3 rounded-xl shadow-xs">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Deck Preset:
                  </span>
                  <div
                    className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700/60"
                    role="tablist"
                    aria-label="Flashcard Deck Preset"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={deckMode === 'curriculum'}
                      onClick={() => {
                        setDeckMode('curriculum');
                        setSessionSectionFilter(null);
                      }}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                        deckMode === 'curriculum'
                          ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 font-semibold shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <span>Curriculum Structures</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
                          deckMode === 'curriculum'
                            ? 'bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300'
                            : 'bg-slate-200/60 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {harvestedCards.length}
                      </span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={deckMode === 'top200'}
                      onClick={() => {
                        setDeckMode('top200');
                        setSessionSectionFilter(null);
                      }}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                        deckMode === 'top200'
                          ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 font-semibold shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <span>Top 200 Drugs Catalog</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
                          deckMode === 'top200'
                            ? 'bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300'
                            : 'bg-slate-200/60 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {top200Cards.length}
                      </span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={deckMode === 'all'}
                      onClick={() => {
                        setDeckMode('all');
                        setSessionSectionFilter(null);
                      }}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                        deckMode === 'all'
                          ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 font-semibold shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <span>All Drugs</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
                          deckMode === 'all'
                            ? 'bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300'
                            : 'bg-slate-200/60 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {allDrugsCards.length}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Compact Brand/Generic Search Bar + Deck Navigator Rail Toggle */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <DrugDeckSearchBar
                    catalog={searchCatalog}
                    getStatus={getCardStatus}
                    onSelectCard={handleJumpToDrug}
                    compact
                  />
                  <button
                    type="button"
                    onClick={handleToggleSelectorRail}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                      isSelectorRailOpen
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                    }`}
                    title="Toggle collapsible 7-item All-Drugs Deck Navigator"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">Deck Navigator</span>
                  </button>
                </div>
              </div>

              {/* Segmented Mode Switcher for Top 200 & All Drugs */}
              {(deckMode === 'top200' || deckMode === 'all') && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Study Mode:
                    </span>
                    <div
                      className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700/60"
                      role="tablist"
                      aria-label="Top 200 Study Mode"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={top200SubMode === 'structure'}
                        onClick={() => handleTop200SubModeChange('structure')}
                        className={`px-3 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                          top200SubMode === 'structure'
                            ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 font-semibold shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        <span>🧪 Chemical Structure Mode</span>
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={top200SubMode === 'clinical'}
                        onClick={() => handleTop200SubModeChange('clinical')}
                        className={`px-3 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                          top200SubMode === 'clinical'
                            ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 font-semibold shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        <span>📋 Clinical Monograph Mode</span>
                      </button>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {top200SubMode === 'structure' ? (
                      <span>Blinded 2D chemical structure recognition &amp; pharmacophore tags</span>
                    ) : (
                      <span>Comprehensive clinical monographs, dosing, pearls &amp; black box warnings</span>
                    )}
                  </div>
                </div>
              )}
            </div>

            <CumulativeDeckSelectorRail
              isOpen={isSelectorRailOpen}
              catalog={searchCatalog}
              activeCardId={deckActiveState.activeCardId}
              currentDeckCardIds={currentDeckCardIds}
              getStatus={getCardStatus}
              onJumpToCard={handleJumpToDrug}
              onStudySection={handleStudySection}
              onClose={handleToggleSelectorRail}
            />

            <StructureFlashcardDeck
              key={`${deckMode}-${deckMode === 'top200' || deckMode === 'all' ? top200SubMode : 'structure'}`}
              cards={activeFlashcards}
              storageKey={
                deckMode === 'top200' && top200SubMode === 'clinical'
                  ? TOP200_CLINICAL_STORAGE_KEY
                  : FLASHCARD_STORAGE_KEY
              }
              renderMode={deckMode === 'top200' || deckMode === 'all' ? top200SubMode : 'structure'}
              initialFilterMode={deckMode === 'curriculum' ? 'curriculum' : 'taxonomy'}
              includeUncategorizedInTaxonomy={deckMode === 'all'}
              targetCardId={pendingTargetCardId}
              onTargetCardHandled={handleDeckTargetHandled}
              sessionSectionFilter={sessionSectionFilter}
              onClearSessionSectionFilter={() => setSessionSectionFilter(null)}
              onActiveStateChange={setDeckActiveState}
              onSessionComplete={handleFlashcardSessionComplete}
              onClose={onClose}
            />
          </div>
        )}

        {/* TAB 3: STRUGGLE DIAGNOSTICS OVERVIEW */}
        {activeTab === 'diagnostics' && (
          <div className="p-3 sm:p-6">
            {activeReport ? (
              <StruggleDiagnosticOverview
                report={activeReport}
                onDrillStruggled={handleDrillStruggled}
                onReset={handleResetDiagnostics}
                onClose={onClose}
              />
            ) : (
              /* Inviting empty state when no diagnostic session has been generated yet */
              <div className="p-8 sm:p-12 text-center max-w-xl mx-auto space-y-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm my-6">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center shadow-2xs">
                  <Activity className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    No Diagnostic Session Completed Yet
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    Complete a cross-curriculum practice test or run a structure recall flashcard
                    session to analyze your friction points, class recall breakdown, and unlock
                    1-click targeted remediation drills.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('practice-test')}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                  >
                    <BookOpenCheck className="w-4 h-4" />
                    <span>Start Practice Test</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('flashcards')}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer border border-slate-200 dark:border-slate-700"
                  >
                    <Layers className="w-4 h-4 text-indigo-500" />
                    <span>Launch Flashcards</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      <FinalExamCheatSheetModal
        isOpen={isCheatSheetOpen}
        onClose={() => setIsCheatSheetOpen(false)}
      />
    </div>
  );
};
