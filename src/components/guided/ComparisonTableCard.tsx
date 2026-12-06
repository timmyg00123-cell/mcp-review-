import React from 'react';
import { Table2 } from 'lucide-react';
import type { ComparisonTableBlock } from '../../types/guidedLesson';
import { ClassComparisonTable } from './ClassComparisonTable';

export interface ComparisonTableCardProps {
  block: ComparisonTableBlock;
}

/**
 * Standalone Guided Learning card block for class-wide PK/PD comparison tables.
 */
export const ComparisonTableCard: React.FC<ComparisonTableCardProps> = ({ block }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          <Table2 className="h-4 w-4" />
          <span>Class PK/PD Comparison</span>
        </div>
        <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-100">
          {block.title}
        </h3>
        {block.caption && (
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {block.caption}
          </p>
        )}
      </div>

      <ClassComparisonTable
        data={{
          columns: block.columns,
          rows: block.rows,
        }}
      />

      {block.takeaway && (
        <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-200">
          <span className="font-bold">Exam Takeaway: </span>
          {block.takeaway}
        </div>
      )}
    </div>
  );
};
