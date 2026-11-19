import React, { useEffect, useMemo, useState } from 'react';
import {
  FlaskConical,
  Sparkles,
  MousePointerClick,
  ArrowRightCircle,
  X,
  Check,
} from 'lucide-react';
import type { PerturbationLabBlock } from '../../types/guidedLesson';
import { SmilesCanvas, type InteractiveRegion } from '../SmilesCanvas';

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
 * Interactive structural/salt/physiological perturbation lab comparing baseline vs modified states
 * with direct on-molecule site clicking and inline modification popover.
 */
export const PerturbationLabCard: React.FC<PerturbationLabCardProps> = ({ block }) => {
  const initialStateId = block.baselineStateId || block.states[0]?.id || '';
  const [activeStateId, setActiveStateId] = useState<string>(initialStateId);
  const [hoveredRegionId, setHoveredRegionId] = useState<string | null>(null);
  const [isModifierOpen, setIsModifierOpen] = useState<boolean>(false);

  const activeStateIndex = Math.max(
    0,
    block.states.findIndex((s) => s.id === activeStateId)
  );
  const activeState = block.states[activeStateIndex] ?? block.states[0];

  useEffect(() => {
    if (!isModifierOpen || typeof window === 'undefined') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModifierOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModifierOpen]);

  const siteRegionId = activeState ? `site-${activeState.id}` : '';

  const interactiveRegions = useMemo<InteractiveRegion[]>(() => {
    if (!activeState?.highlightSmarts) return [];
    return [
      {
        id: siteRegionId,
        label: activeState.label,
        smarts: activeState.highlightSmarts,
        color: activeState.highlightColor || '#8b5cf6',
        hint: 'Click highlighted site to modify this group',
      },
    ];
  }, [activeState, siteRegionId]);

  const activeRegionIds = useMemo<string[]>(() => {
    return interactiveRegions.length > 0 ? [siteRegionId] : [];
  }, [interactiveRegions.length, siteRegionId]);

  if (!activeState) {
    return null;
  }

  const handleSelectState = (stateId: string) => {
    setActiveStateId(stateId);
    setHoveredRegionId(null);
    setIsModifierOpen(false);
  };

  const handleCycleNext = () => {
    if (block.states.length <= 1) return;
    const nextIdx = (activeStateIndex + 1) % block.states.length;
    const nextState = block.states[nextIdx];
    if (nextState) {
      setActiveStateId(nextState.id);
      setHoveredRegionId(null);
    }
  };

  const handleRegionClick = () => {
    setIsModifierOpen((prev) => !prev);
  };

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
              onClick={() => handleSelectState(state.id)}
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
        <div className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50 lg:col-span-6">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setIsModifierOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50/90 px-3 py-1 text-[11px] font-semibold text-violet-800 transition-colors hover:border-violet-300 hover:bg-violet-100 dark:border-violet-800/70 dark:bg-violet-950/60 dark:text-violet-200 dark:hover:bg-violet-900/60"
            >
              <MousePointerClick className="h-3.5 w-3.5 shrink-0" />
              <span>
                {activeState.highlightSmarts
                  ? 'Click highlighted site to modify'
                  : 'Modify This Group'}
              </span>
            </button>

            {block.states.length > 1 && (
              <button
                type="button"
                onClick={handleCycleNext}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 shadow-xs transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:text-violet-300"
              >
                <span>Next Modification</span>
                <ArrowRightCircle className="h-3.5 w-3.5 shrink-0" />
              </button>
            )}
          </div>

          <div className="flex flex-1 items-center justify-center">
            <SmilesCanvas
              smiles={activeState.smiles}
              preserveCounterion={activeState.preserveCounterion}
              highlightSmarts={
                interactiveRegions.length === 0 ? activeState.highlightSmarts : undefined
              }
              highlightColor={activeState.highlightColor}
              interactiveRegions={interactiveRegions}
              activeRegionIds={activeRegionIds}
              hoveredRegionId={hoveredRegionId}
              onRegionHover={setHoveredRegionId}
              onRegionClick={handleRegionClick}
              showRegionHotspots={true}
              width={520}
              height={340}
              altText={`${activeState.label} structure`}
            />
          </div>

          {isModifierOpen && (
            <div
              role="dialog"
              aria-label="Modify This Group"
              className="absolute right-4 top-14 z-20 w-72 max-w-[calc(100%-2rem)] rounded-2xl border border-violet-200 bg-white/95 p-3.5 shadow-xl backdrop-blur-xs dark:border-violet-800/70 dark:bg-slate-900/95"
            >
              <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                  <FlaskConical className="h-3.5 w-3.5" />
                  <span>Modify This Group</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModifierOpen(false)}
                  aria-label="Close modification menu"
                  className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
                {block.states.map((state) => {
                  const isCurrent = state.id === activeState.id;
                  return (
                    <button
                      key={state.id}
                      type="button"
                      onClick={() => handleSelectState(state.id)}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                        isCurrent
                          ? 'border-violet-500 bg-violet-50 font-bold text-violet-900 dark:border-violet-400 dark:bg-violet-950/60 dark:text-violet-100'
                          : 'border-slate-200 bg-slate-50/70 font-medium text-slate-700 hover:border-violet-300 hover:bg-violet-50/40 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200 dark:hover:border-violet-700'
                      }`}
                    >
                      <span className="truncate">{state.label}</span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        {state.badge && (
                          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600 shadow-xs dark:bg-slate-800 dark:text-slate-300">
                            {state.badge}
                          </span>
                        )}
                        {isCurrent && (
                          <Check className="h-3.5 w-3.5 text-violet-600 dark:text-violet-300" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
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
