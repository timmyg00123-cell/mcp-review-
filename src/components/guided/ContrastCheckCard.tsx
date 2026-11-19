import React, { useState } from 'react';
import { Scale, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { ContrastCheckBlock } from '../../types/guidedLesson';
import { SmilesCanvas } from '../SmilesCanvas';

export interface ContrastCheckCardProps {
  block: ContrastCheckBlock;
}

/**
 * Dual-mode contrast block supporting interactive 'trap-picker' checks and 'tradeoff-matrix' comparisons.
 */
export const ContrastCheckCard: React.FC<ContrastCheckCardProps> = ({ block }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isRevealed, setIsRevealed] = useState(false);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  if (block.mode === 'tradeoff-matrix') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <Scale className="h-4 w-4" />
            <span>Comparative Tradeoff Matrix</span>
          </div>
          <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-100">
            {block.title}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {block.questionOrPrompt}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {block.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/40"
            >
              <div>
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </h4>
                    {item.subtitle && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    {item.verdictLabel}
                  </span>
                </div>

                {item.smiles && (
                  <div className="my-3 flex justify-center rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
                    <SmilesCanvas
                      smiles={item.smiles}
                      highlightSmarts={item.highlightSmarts}
                      highlightColor={item.highlightColor}
                      width={260}
                      height={180}
                      altText={`${item.title} structure`}
                    />
                  </div>
                )}

                {item.attributes && item.attributes.length > 0 && (
                  <dl className="mt-3 space-y-1.5 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
                    {item.attributes.map((attr, idx) => (
                      <div key={idx} className="flex items-baseline justify-between gap-2 text-xs">
                        <dt className="font-medium text-slate-500 dark:text-slate-400">
                          {attr.label}
                        </dt>
                        <dd className="text-right font-semibold text-slate-800 dark:text-slate-200">
                          {attr.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              <p className="mt-3 border-t border-slate-200/80 pt-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                {item.rationale}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-200">
          <span className="font-bold">Key Takeaway: </span>
          {block.revealTakeaway}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
          <AlertTriangle className="h-4 w-4" />
          <span>Clinical &amp; Structural Trap Check</span>
        </div>
        <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-100">
          {block.title}
        </h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {block.questionOrPrompt}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {block.items.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          const showMatch = isRevealed && item.isTargetMatch;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                showMatch
                  ? 'border-emerald-500 bg-emerald-50/60 ring-2 ring-emerald-500/20 dark:border-emerald-400 dark:bg-emerald-950/30'
                  : isSelected
                  ? 'border-indigo-500 bg-indigo-50/60 ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/30'
                  : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </h4>
                    {item.subtitle && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                  {isRevealed && (
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        item.isTargetMatch
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {item.isTargetMatch && <CheckCircle2 className="h-3 w-3" />}
                      {item.verdictLabel}
                    </span>
                  )}
                </div>

                {item.smiles && (
                  <div className="my-3 flex justify-center rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
                    <SmilesCanvas
                      smiles={item.smiles}
                      highlightSmarts={item.highlightSmarts}
                      highlightColor={item.highlightColor}
                      width={240}
                      height={160}
                      altText={`${item.title} structure`}
                    />
                  </div>
                )}
              </div>

              {isRevealed && (
                <p className="mt-2 border-t border-slate-200/80 pt-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  {item.rationale}
                </p>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsRevealed((prev) => !prev)}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          {isRevealed ? 'Hide Check' : 'Reveal Check'}
        </button>

        {isRevealed && (
          <div className="flex-1 rounded-xl border border-indigo-200 bg-indigo-50/60 px-3.5 py-2.5 text-xs leading-relaxed text-indigo-950 dark:border-indigo-900/50 dark:bg-indigo-950/20 dark:text-indigo-200">
            <span className="font-bold">Takeaway: </span>
            {block.revealTakeaway}
          </div>
        )}
      </div>
    </div>
  );
};
