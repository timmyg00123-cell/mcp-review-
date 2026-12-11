import React from 'react';
import { Target } from 'lucide-react';
import type { ClassLesson } from '../../../types/classLesson';

/** Section 1: what problem the class solves, its target, and what hitting the target does. */
export const GoalPanel: React.FC<{ goal: ClassLesson['goal'] }> = ({ goal }) => {
  const rows: Array<[string, string]> = [
    ['Problem', goal.problemSolved],
    ['Target', goal.target],
    ['When the target is hit', goal.intendedEffect],
  ];
  const filled = rows.filter(([, v]) => v && v.trim());
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
        <Target className="h-4 w-4" />
        <span>1 · Goal</span>
      </h3>
      {filled.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">No goal recorded for this class yet.</p>
      ) : (
        <dl className="mt-2 grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
          {filled.map(([k, v]) => (
            <div key={k} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
              <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{k}</dt>
              <dd className="mt-0.5 text-slate-800 dark:text-slate-200">{v}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
};
