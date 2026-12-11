import React from 'react';
import type { ModuleIntro } from '../../../types/classLesson';

export interface ModuleIntroPanelProps {
  intro?: ModuleIntro;
  fallbackDescription: string;
  classes: Array<{ classId: string; title: string }>;
  onSelectClass?: (classId: string) => void;
}

/** Module opening: authored clinical problem + why these classes, else the module description; then the class list. */
export const ModuleIntroPanel: React.FC<ModuleIntroPanelProps> = ({ intro, fallbackDescription, classes, onSelectClass }) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
    {intro ? (
      <div className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <p>
          <span className="font-semibold text-slate-900 dark:text-slate-100">The clinical problem: </span>
          {intro.clinicalProblem}
        </p>
        <p>
          <span className="font-semibold text-slate-900 dark:text-slate-100">Why these classes: </span>
          {intro.whyTheseClasses}
        </p>
      </div>
    ) : (
      fallbackDescription && (
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{fallbackDescription}</p>
      )
    )}
    {classes.length > 0 && (
      <div className="mt-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Drug classes in this module
        </h3>
        <ol className="mt-1.5 flex flex-wrap gap-1.5">
          {classes.map((c, i) => (
            <li key={c.classId}>
              {onSelectClass ? (
                <button
                  type="button"
                  onClick={() => onSelectClass(c.classId)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {i + 1}. {c.title}
                </button>
              ) : (
                <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200">
                  {i + 1}. {c.title}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    )}
  </section>
);
