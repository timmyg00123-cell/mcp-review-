import React, { useState } from 'react';
import { FlaskConical, Sparkles } from 'lucide-react';
import type { PerturbationLabBlock } from '../../types/guidedLesson';
import { SmilesCanvas } from '../SmilesCanvas';

export interface PerturbationLabCardProps {
  block: PerturbationLabBlock;
}

const METRIC_TONE_STYLES: Record<
  PerturbationLabBlock['states'][number]['metrics'][number]['tone'],
  string
> = {
  positive:
    'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300',
  warning:
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-300',
  negative:
    'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/50 dark:text-rose-300',
  neutral:
    'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

/**
 * Interactive structural/salt/physiological perturbation lab comparing baseline vs modified states.
 */
export const PerturbationLabCard: React.FC<PerturbationLabCardProps> = ({ block }) => {
  const initialStateId = block.baselineStateId || block.states[0]?.id || '';
  const [activeStateId, setActiveStateId] = useState<string>(initialStateId);

  const activeState =
    block.states.find((s) => s.id === activeStateId) ?? block.states[0];

  if (!activeState) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
          <FlaskConical className="h-4 w-4" />
          <span>SAR &amp; Perturbation Lab</span>
        </div>
        <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-100">
          {block.title}
        </h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{block.prompt}</p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {block.states.map((state) => {
          const isActive = state.id === activeState.id;
          return (
            <button
              key={state.id}
              type="button"
              onClick={() => setActiveStateId(state.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                isActive
                  ? 'border-violet-500 bg-violet-50 text-violet-900 ring-2 ring-violet-500/20 dark:border-violet-400 dark:bg-violet-950/50 dark:text-violet-100'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <span>{state.label}</span>
              {state.badge && (
                <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600 shadow-xs dark:bg-slate-800 dark:text-slate-300">
                  {state.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50 lg:col-span-5">
          <SmilesCanvas
            smiles={activeState.smiles}
            preserveCounterion={activeState.preserveCounterion}
            highlightSmarts={activeState.highlightSmarts}
            highlightColor={activeState.highlightColor}
            width={340}
            height={250}
            altText={`${activeState.label} structure`}
          />
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          {activeState.metrics.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {activeState.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl border px-3 py-1.5 text-xs ${
                    METRIC_TONE_STYLES[metric.tone]
                  }`}
                >
                  <span className="font-medium opacity-80">{metric.label}: </span>
                  <span className="font-bold">{metric.value}</span>
                </div>
              ))}
            </div>
          )}

          <div className="rounded-xl border border-violet-200/80 bg-violet-50/50 p-4 dark:border-violet-900/60 dark:bg-violet-950/20">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Mechanistic Why</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {activeState.explanation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
