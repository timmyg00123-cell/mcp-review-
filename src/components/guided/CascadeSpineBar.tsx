import React from 'react';
import { GitBranch, ArrowRight } from 'lucide-react';
import type { CascadeStage } from '../../types/guidedLesson';

export interface CascadeSpineBarProps {
  clinicalProblem: string;
  pathophysiologySummary: string;
  stages: CascadeStage[];
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
}

/**
 * Horizontal pathophysiology cascade spine that anchors chapters to disease stages.
 */
export const CascadeSpineBar: React.FC<CascadeSpineBarProps> = ({
  clinicalProblem,
  pathophysiologySummary,
  stages,
  activeChapterId,
  onSelectChapter,
}) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-col gap-1.5 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          <GitBranch className="h-4 w-4" />
          <span>Pathophysiology Cascade Spine</span>
        </div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          {clinicalProblem}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {pathophysiologySummary}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {stages.map((stage, index) => {
          const isActive = stage.targetChapterIds.includes(activeChapterId);
          const hasTarget = stage.targetChapterIds.length > 0;

          return (
            <button
              key={stage.id}
              type="button"
              disabled={!hasTarget}
              onClick={() => {
                if (hasTarget) {
                  onSelectChapter(stage.targetChapterIds[0]);
                }
              }}
              className={`group relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                isActive
                  ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/40'
                  : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700 dark:hover:bg-slate-800/50'
              } ${hasTarget ? 'cursor-pointer' : 'cursor-default opacity-80'}`}
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      isActive
                        ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                        : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Stage {stage.stepNumber}
                  </span>
                  {index < stages.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-slate-400 md:block" />
                  )}
                </div>

                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {stage.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {stage.description}
                </p>
              </div>

              {stage.consequences.length > 0 && (
                <ul className="mt-3 space-y-1 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
                  {stage.consequences.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};
