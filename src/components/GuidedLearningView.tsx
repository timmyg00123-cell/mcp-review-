import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  FlaskConical,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
  Scale,
} from 'lucide-react';
import type { ChemicalStructure, ReviewModule } from '../types/reviewModule';
import type { GuidedChapterBlock } from '../types/guidedLesson';
import type { AssembledModuleLesson } from '../types/classLesson';
import { assembleModuleLesson } from '../utils/moduleLessonAssembly';
import { isChapterComplete } from '../utils/guidedProgressStorage';
import type { RDKitModule } from '../utils/classLessonValidation';
import { CLASS_META } from '../data/classLessons/drugClassMap';
import { getRDKitInstance } from './SmilesCanvas';
import { MoietyRoleCard } from './guided/MoietyRoleCard';
import { PerturbationLabCard } from './guided/PerturbationLabCard';
import { ContrastCheckCard } from './guided/ContrastCheckCard';
import { RadialMapCard } from './guided/RadialMapCard';
import { ComparisonTableCard } from './guided/ComparisonTableCard';
import { ClassLessonChapter } from './guided/class/ClassLessonChapter';
import { ModuleIntroPanel } from './guided/class/ModuleIntroPanel';

export interface GuidedLearningViewProps {
  activeModule: ReviewModule;
  onNavigateToReview: () => void;
  onNavigateToPracticeLab: () => void;
  onOpenIn3DLab?: (structure: ChemicalStructure) => void;
}

function normalizeDrugKey(value?: string): string {
  return (value ?? '').trim().toLowerCase();
}

function stripParenthetical(value: string): string {
  return value.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
}

export function matchStructureForMoietyBlock(
  block: Extract<GuidedChapterBlock, { type: 'moiety-role' }>,
  allStructures: ChemicalStructure[]
): ChemicalStructure | undefined {
  const rawKey = normalizeDrugKey(block.drugName);
  const baseKey = stripParenthetical(rawKey);

  if (rawKey) {
    const directMatch = allStructures.find((s) => {
      const candidates = [s.id, s.name, s.genericName, s.tradeName]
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

  return undefined;
}

interface RenderChapterBlockContext {
  moduleStructures: ChemicalStructure[];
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
        context.moduleStructures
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
    case 'comparison-table':
      return <ComparisonTableCard key={block.id} block={block} />;
  }
}


type NavItem = {
  id: string;
  title: string;
  subtitle: string;
  item: AssembledModuleLesson['items'][number];
};

const classItemId = (classId: string) => classId;
const comparisonItemId = (sectionId: string) => `comparison:${sectionId}`;

function buildNavItems(assembled: AssembledModuleLesson): NavItem[] {
  const titles = new Map<string, string>();
  for (const it of assembled.items) {
    if (it.kind === 'class') titles.set(it.chapter.lesson.classId, it.chapter.lesson.title);
  }
  return assembled.items.map((it) => {
    if (it.kind === 'class') {
      const { lesson } = it.chapter;
      return {
        id: classItemId(lesson.classId),
        title: lesson.title,
        subtitle: lesson.prototype.name,
        item: it,
      };
    }
    const names = it.section.afterClassIds.map((id) => titles.get(id) ?? CLASS_META[id]?.title ?? id);
    return {
      id: comparisonItemId(it.section.id),
      title: `Compare: ${names.join(' vs ')}`,
      subtitle: 'Comparison',
      item: it,
    };
  });
}

/**
 * Guided Learning: the module opening, then one shared class lesson per drug class
 * (guess-first pharmacophore steps) with comparison sections between them.
 */
export const GuidedLearningView: React.FC<GuidedLearningViewProps> = ({
  activeModule,
  onNavigateToReview,
  onNavigateToPracticeLab,
  onOpenIn3DLab,
}) => {
  // RDKit (browser build) for transfer checks and SMARTS confirmation; absent during SSR.
  const [rdkit, setRdkit] = useState<RDKitModule | null>(() =>
    typeof window !== 'undefined' && window.RDKit ? window.RDKit : null
  );
  const [rdkitFailed, setRdkitFailed] = useState(false);
  useEffect(() => {
    if (rdkit) return;
    let live = true;
    getRDKitInstance()
      .then((instance) => {
        if (live) setRdkit(instance);
      })
      .catch((err) => {
        console.error('[GuidedLearningView] RDKit failed to load:', err);
        if (live) setRdkitFailed(true);
      });
    return () => {
      live = false;
    };
  }, [rdkit]);

  const assembled = useMemo(
    () => assembleModuleLesson(activeModule, undefined, undefined, undefined, rdkit ?? undefined),
    [activeModule, rdkit]
  );
  const navItems = useMemo(() => buildNavItems(assembled), [assembled]);
  const classIds = useMemo(
    () =>
      assembled.items.flatMap((it) => (it.kind === 'class' ? [it.chapter.lesson.classId] : [])),
    [assembled]
  );

  const [activeItemId, setActiveItemId] = useState<string>(() => navItems[0]?.id ?? '');
  const [progressTick, setProgressTick] = useState(0);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  useEffect(() => {
    setActiveItemId(navItems[0]?.id ?? '');
    // Only reset the selection when the module changes, not when RDKit re-assembles it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeModule.id]);

  const activeIndex = useMemo(() => {
    const idx = navItems.findIndex((n) => n.id === activeItemId);
    return idx >= 0 ? idx : 0;
  }, [navItems, activeItemId]);
  const activeNav = navItems[activeIndex];

  const completedIds = useMemo(() => {
    const done = new Set<string>();
    for (const n of navItems) {
      if (n.item.kind === 'class' && isChapterComplete(n.item.chapter, activeModule.id)) done.add(n.id);
    }
    return done;
    // progressTick re-reads localStorage after progress is written.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navItems, activeModule.id, progressTick]);

  const classCount = classIds.length;
  const completedCount = completedIds.size;
  const progressPercent = classCount > 0 ? Math.round((completedCount / classCount) * 100) : 0;

  const moduleStructures = useMemo(() => {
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
    return Array.from(byId.values());
  }, [activeModule]);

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

  const renderBlock = (block: GuidedChapterBlock) =>
    renderChapterBlock(block, { moduleStructures, onOpenIn3DLab: handleOpenIn3DLab });

  const handleProgress = useCallback(() => setProgressTick((t) => t + 1), []);
  const selectClass = (classId: string) => setActiveItemId(classItemId(classId));

  const handlePrevious = () => {
    if (activeIndex > 0) setActiveItemId(navItems[activeIndex - 1].id);
  };
  const handleNext = () => {
    if (activeIndex < navItems.length - 1) setActiveItemId(navItems[activeIndex + 1].id);
  };

  const statusIcon = (n: NavItem, size: string) =>
    n.item.kind === 'comparison' ? (
      <Scale className={`${size} text-slate-400`} />
    ) : completedIds.has(n.id) ? (
      <CheckCircle2 className={`${size} text-emerald-500`} />
    ) : (
      <Circle className={`${size} text-slate-400`} />
    );

  return (
    <div className="flex w-full flex-col gap-5">
      {/* Top Lesson Header */}
      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            <BookOpen className="h-3.5 w-3.5" />
            Guided Learning
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          {assembled.title}
        </h1>
      </header>

      {/* Module opening */}
      <ModuleIntroPanel
        intro={assembled.intro}
        fallbackDescription={assembled.fallbackDescription}
        classes={navItems
          .filter((n) => n.item.kind === 'class')
          .map((n) => ({ classId: n.id, title: n.title }))}
        onSelectClass={selectClass}
      />

      {navItems.length === 0 ? (
        <section className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <BookOpen className="h-10 w-10 text-slate-400" />
          <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-slate-100">
            No guided chapters available yet
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-600 dark:text-slate-300">
            This module does not have structures yet. Head to the Review Deck to explore or add
            structures first.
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
                {completedCount} / {classCount} completed
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {navItems.map((n, idx) => {
                const isActive = n.id === activeNav?.id;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setActiveItemId(n.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {statusIcon(n, 'h-3.5 w-3.5')}
                    <span>
                      {idx + 1}. {n.title}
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
                      {completedCount}/{classCount}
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
                {navItems.map((n, idx) => {
                  const isActive = n.id === activeNav?.id;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => setActiveItemId(n.id)}
                      className={`flex items-start gap-2 rounded-xl border p-2.5 text-left transition ${
                        isActive
                          ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-400 dark:bg-indigo-950/40'
                          : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">{statusIcon(n, 'h-4 w-4')}</span>
                      <span className="flex flex-1 flex-col">
                        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {idx + 1}. {n.title}
                        </span>
                        <span className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {n.subtitle}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>
          )}

          {/* Active Chapter Stage */}
          {activeNav && (
            <main className="flex min-w-0 flex-1 flex-col gap-6">
              {activeNav.item.kind === 'class' ? (
                <ClassLessonChapter
                  key={activeNav.id}
                  chapter={activeNav.item.chapter}
                  moduleId={activeModule.id}
                  rdkit={rdkit}
                  rdkitFailed={rdkitFailed}
                  onProgress={handleProgress}
                  onSelectClass={selectClass}
                  availableClassIds={classIds}
                  renderBlock={renderBlock}
                />
              ) : (
                <div className="flex flex-col gap-5">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 sm:text-2xl">
                    {activeNav.title}
                  </h2>
                  {activeNav.item.section.blocks.map((block) => renderBlock(block))}
                </div>
              )}

              {/* Bottom Navigation & Next-Step CTAs */}
              <footer className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePrevious}
                    disabled={activeIndex === 0}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous Chapter</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={activeIndex >= navItems.length - 1}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span>Next Chapter</span>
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
