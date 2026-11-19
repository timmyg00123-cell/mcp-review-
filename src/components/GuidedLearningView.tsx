import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Box,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  FlaskConical,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Target,
} from 'lucide-react';
import type { ChemicalStructure, ReviewModule } from '../types/reviewModule';
import type { GuidedChapter, GuidedChapterBlock } from '../types/guidedLesson';
import { getGuidedLessonForModule } from '../data/guidedLessons';
import {
  loadCompletedChapters,
  toggleCompletedChapter,
} from '../utils/guidedProgressStorage';
import { CascadeSpineBar } from './guided/CascadeSpineBar';
import { MoietyRoleCard } from './guided/MoietyRoleCard';
import { PerturbationLabCard } from './guided/PerturbationLabCard';
import { ContrastCheckCard } from './guided/ContrastCheckCard';
import { RadialMapCard } from './guided/RadialMapCard';

export interface GuidedLearningViewProps {
  activeModule: ReviewModule;
  onNavigateToReview: () => void;
  onNavigateToPracticeLab: () => void;
  onOpenIn3DLab?: (structure: ChemicalStructure) => void;
}

const DEPTH_BADGE_LABELS: Record<GuidedChapter['depthMode'], string> = {
  'full-sar': 'Full SAR Lab',
  'concise-single-drug': 'Focused Drug Spotlight',
  'contrast-pair': 'Compare & Contrast',
};

const DEPTH_BADGE_STYLES: Record<GuidedChapter['depthMode'], string> = {
  'full-sar':
    'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300',
  'concise-single-drug':
    'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  'contrast-pair':
    'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
};

function normalizeDrugKey(value?: string): string {
  return (value ?? '').trim().toLowerCase();
}

function stripParenthetical(value: string): string {
  return value.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
}

function matchStructureForMoietyBlock(
  block: Extract<GuidedChapterBlock, { type: 'moiety-role' }>,
  chapter: GuidedChapter,
  allStructures: ChemicalStructure[],
  structuresById: Map<string, ChemicalStructure>
): ChemicalStructure | undefined {
  const rawKey = normalizeDrugKey(block.drugName);
  const baseKey = stripParenthetical(rawKey);

  if (rawKey) {
    const directMatch = allStructures.find((s) => {
      const candidates = [s.id, s.name, s.genericName]
        .filter((v): v is string => Boolean(v))
        .flatMap((v) => {
          const norm = normalizeDrugKey(v);
          const base = stripParenthetical(norm);
          return base && base !== norm ? [norm, base] : [norm];
        });
      return (
        candidates.includes(rawKey) ||
        (baseKey.length > 0 && candidates.includes(baseKey))
      );
    });
    if (directMatch) return directMatch;
  }

  if (block.cid !== undefined) {
    const cidMatch = allStructures.find((s) => s.cid === block.cid);
    if (cidMatch) return cidMatch;
  }

  for (const drugId of chapter.prototypeDrugIds) {
    const proto = structuresById.get(drugId);
    if (proto) return proto;
  }

  return undefined;
}

interface RenderChapterBlockContext {
  chapter: GuidedChapter;
  moduleStructures: ChemicalStructure[];
  moduleStructuresById: Map<string, ChemicalStructure>;
  onOpenIn3DLab: (structure: ChemicalStructure) => void;
}

function renderChapterBlock(
  block: GuidedChapterBlock,
  context: RenderChapterBlockContext
): React.ReactNode {
  switch (block.type) {
    case 'moiety-role': {
      const matchedStructure = matchStructureForMoietyBlock(
        block,
        context.chapter,
        context.moduleStructures,
        context.moduleStructuresById
      );
      return (
        <MoietyRoleCard
          key={block.id}
          block={block}
          matchedStructure={matchedStructure}
          comparisonPool={context.moduleStructures}
          onOpenIn3DLab={context.onOpenIn3DLab}
        />
      );
    }
    case 'perturbation-lab':
      return <PerturbationLabCard key={block.id} block={block} />;
    case 'contrast-check':
      return <ContrastCheckCard key={block.id} block={block} />;
    case 'radial-map':
      return <RadialMapCard key={block.id} block={block} />;
  }
}

/**
 * Guided Learning container hosting the pathophysiology cascade spine, chapter navigator,
 * and adaptive SAR / PK / clinical contrast blocks for the active review module.
 */
export const GuidedLearningView: React.FC<GuidedLearningViewProps> = ({
  activeModule,
  onNavigateToReview,
  onNavigateToPracticeLab,
  onOpenIn3DLab,
}) => {
  const { lesson, isCurated } = useMemo(
    () => getGuidedLessonForModule(activeModule),
    [activeModule]
  );

  const [activeChapterId, setActiveChapterId] = useState<string>(
    () => lesson.chapters[0]?.id ?? ''
  );
  const [completedChapterIds, setCompletedChapterIds] = useState<string[]>(() =>
    loadCompletedChapters(activeModule.id)
  );
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  useEffect(() => {
    setActiveChapterId(lesson.chapters[0]?.id ?? '');
    setCompletedChapterIds(loadCompletedChapters(activeModule.id));
  }, [activeModule.id, lesson]);

  const activeChapterIndex = useMemo(() => {
    const idx = lesson.chapters.findIndex((c) => c.id === activeChapterId);
    return idx >= 0 ? idx : 0;
  }, [lesson.chapters, activeChapterId]);

  const activeChapter = lesson.chapters[activeChapterIndex];

  const completedCount = useMemo(() => {
    const chapterIds = new Set(lesson.chapters.map((c) => c.id));
    return completedChapterIds.filter((id) => chapterIds.has(id)).length;
  }, [completedChapterIds, lesson.chapters]);

  const progressPercent =
    lesson.chapters.length > 0
      ? Math.round((completedCount / lesson.chapters.length) * 100)
      : 0;

  const moduleStructuresById = useMemo(() => {
    const byId = new Map<string, ChemicalStructure>();
    const register = (list?: ChemicalStructure[]) => {
      if (!Array.isArray(list)) return;
      for (const s of list) {
        if (s?.id && !byId.has(s.id)) {
          byId.set(s.id, s);
        }
      }
    };
    register(activeModule.structures);
    register(activeModule.chemicalStructures);
    if (Array.isArray(activeModule.pages)) {
      for (const page of activeModule.pages) {
        for (const sec of page?.sections ?? []) {
          register(sec?.structures);
          register(sec?.local_structures);
        }
      }
    }
    return byId;
  }, [activeModule]);

  const moduleStructures = useMemo(
    () => Array.from(moduleStructuresById.values()),
    [moduleStructuresById]
  );

  const prototypeStructures = useMemo(() => {
    if (!activeChapter) return [];
    return activeChapter.prototypeDrugIds
      .map((id) => moduleStructuresById.get(id))
      .filter((s): s is ChemicalStructure => Boolean(s));
  }, [activeChapter, moduleStructuresById]);

  const handleOpenIn3DLab = (structure: ChemicalStructure) => {
    if (onOpenIn3DLab) {
      onOpenIn3DLab(structure);
      return;
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('app-open-3d-lab', {
          detail: { structure, drugName: structure.name },
        })
      );
    }
  };

  const handleToggleChapterComplete = (chapterId: string) => {
    setCompletedChapterIds(toggleCompletedChapter(activeModule.id, chapterId));
  };

  const handlePreviousChapter = () => {
    if (activeChapterIndex > 0) {
      setActiveChapterId(lesson.chapters[activeChapterIndex - 1].id);
    }
  };

  const handleMarkCompleteAndNext = () => {
    if (!activeChapter) return;
    if (!completedChapterIds.includes(activeChapter.id)) {
      setCompletedChapterIds(
        toggleCompletedChapter(activeModule.id, activeChapter.id)
      );
    }
    if (activeChapterIndex < lesson.chapters.length - 1) {
      setActiveChapterId(lesson.chapters[activeChapterIndex + 1].id);
    }
  };

  return (
    <div className="flex w-full flex-col gap-5">
      {/* Top Lesson Header */}
      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            <BookOpen className="h-3.5 w-3.5" />
            Guided Learning
          </span>
          {!isCurated && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <Sparkles className="h-3 w-3" />
              Auto-derived overview
            </span>
          )}
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          {lesson.title}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          {lesson.subtitle}
        </p>
        {lesson.authorNote && (
          <p className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/50 px-3.5 py-2.5 text-xs leading-relaxed text-indigo-900 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-200">
            {lesson.authorNote}
          </p>
        )}
      </header>

      {/* Pathophysiology Cascade Spine */}
      <CascadeSpineBar
        clinicalProblem={lesson.cascadeIntro.clinicalProblem}
        pathophysiologySummary={lesson.cascadeIntro.pathophysiologySummary}
        stages={lesson.cascadeIntro.stages}
        activeChapterId={activeChapterId}
        onSelectChapter={setActiveChapterId}
      />

      {/* Empty State vs Chapter Workspace */}
      {lesson.chapters.length === 0 ? (
        <section className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <BookOpen className="h-10 w-10 text-slate-400" />
          <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-slate-100">
            No guided chapters available yet
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-600 dark:text-slate-300">
            This module does not have structures or curated chapters yet. Head to
            the Review Deck to explore or add structures first.
          </p>
          <button
            type="button"
            onClick={onNavigateToReview}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <Layers className="h-4 w-4" />
            Review Deck
          </button>
        </section>
      ) : (
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* Mobile Horizontal Chapter Pill Bar */}
          <nav
            aria-label="Chapter navigator"
            className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:hidden"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>Chapters</span>
              <span>
                {completedCount} / {lesson.chapters.length} completed
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {lesson.chapters.map((chapter, idx) => {
                const isActive = chapter.id === activeChapter?.id;
                const isDone = completedChapterIds.includes(chapter.id);
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveChapterId(chapter.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Circle className="h-3.5 w-3.5 text-slate-400" />
                    )}
                    <span>
                      {idx + 1}. {chapter.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Desktop Sidebar Navigator */}
          {isSidebarCollapsed ? (
            <div className="hidden lg:sticky lg:top-4 lg:flex">
              <button
                type="button"
                onClick={() => setIsSidebarCollapsed(false)}
                aria-label="Show Chapters"
                title="Show Chapters"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
              >
                <PanelLeftOpen className="h-4 w-4" />
                <span>Chapters</span>
              </button>
            </div>
          ) : (
            <aside className="hidden shrink-0 flex-col gap-3.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-4 lg:flex lg:w-60">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <span>Chapters</span>
                    <span className="text-slate-800 dark:text-slate-200">
                      {completedCount}/{lesson.chapters.length}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSidebarCollapsed(true)}
                    aria-label="Hide Chapters"
                    title="Hide Chapters"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    <PanelLeftClose className="h-3.5 w-3.5" />
                    <span>Hide Chapters</span>
                  </button>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                {lesson.chapters.map((chapter, idx) => {
                  const isActive = chapter.id === activeChapter?.id;
                  const isDone = completedChapterIds.includes(chapter.id);
                  return (
                    <div
                      key={chapter.id}
                      className={`flex items-start gap-2 rounded-xl border p-2.5 transition ${
                        isActive
                          ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-400 dark:bg-indigo-950/40'
                          : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <button
                        type="button"
                        aria-label={`Toggle completion for ${chapter.title}`}
                        onClick={() => handleToggleChapterComplete(chapter.id)}
                        className="mt-0.5 shrink-0 text-slate-400 hover:text-emerald-500"
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Circle className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveChapterId(chapter.id)}
                        className="flex flex-1 flex-col text-left"
                      >
                        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {idx + 1}. {chapter.title}
                        </span>
                        <span className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {chapter.drugClassLabel}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </aside>
          )}

          {/* Active Chapter Stage */}
          {activeChapter && (
            <main className="flex min-w-0 flex-1 flex-col gap-6">
              {/* Chapter Header Card */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {activeChapter.drugClassLabel}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${DEPTH_BADGE_STYLES[activeChapter.depthMode]}`}
                    >
                      {DEPTH_BADGE_LABELS[activeChapter.depthMode]}
                    </span>
                  </div>

                  {prototypeStructures.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      {prototypeStructures.map((structure) => (
                        <button
                          key={structure.id}
                          type="button"
                          onClick={() => handleOpenIn3DLab(structure)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 transition hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300 dark:hover:bg-sky-900/60"
                        >
                          <Box className="h-3.5 w-3.5" />
                          <span>Open in 3D Lab: {structure.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-slate-100 sm:text-2xl">
                  {activeChapter.title}
                </h2>

                <div className="mt-3 flex items-start gap-2 rounded-xl bg-slate-50 p-3.5 text-sm text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
                  <Target className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                  <div>
                    <span className="font-semibold">Learning Goal: </span>
                    {activeChapter.learningGoal}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-slate-100 p-3.5 dark:border-slate-800">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Cascade Anchor
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {activeChapter.cascadeAnchorNote}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-100 p-3.5 dark:border-slate-800">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Mechanism of Action
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {activeChapter.moaMechanismSummary}
                    </p>
                  </div>
                </div>

                {activeChapter.clinicalTakeaways.length > 0 && (
                  <div className="mt-4 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      Clinical Takeaways
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-emerald-950 dark:text-emerald-200">
                      {activeChapter.clinicalTakeaways.map((takeaway, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              {/* Adaptive Chapter Blocks */}
              <div className="flex flex-col gap-5">
                {activeChapter.blocks.map((block) =>
                  renderChapterBlock(block, {
                    chapter: activeChapter,
                    moduleStructures,
                    moduleStructuresById,
                    onOpenIn3DLab: handleOpenIn3DLab,
                  })
                )}
              </div>

              {/* Bottom Navigation & Next-Step CTAs */}
              <footer className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePreviousChapter}
                    disabled={activeChapterIndex === 0}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous Chapter</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleMarkCompleteAndNext}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Mark Complete &amp; Next Chapter</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Ready to test your mastery of {activeModule.title}?
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={onNavigateToReview}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Review Deck</span>
                    </button>
                    <button
                      type="button"
                      onClick={onNavigateToPracticeLab}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                    >
                      <FlaskConical className="h-3.5 w-3.5" />
                      <span>Practice Lab</span>
                    </button>
                  </div>
                </div>
              </footer>
            </main>
          )}
        </div>
      )}
    </div>
  );
};
