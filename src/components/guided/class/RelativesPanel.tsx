import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { ClassLesson } from '../../../types/classLesson';
import { normalizeDrugKey } from '../../../data/classLessons/drugKey';
import { SmilesCanvas } from '../../SmilesCanvas';

type Relative = ClassLesson['relatives'][number];

const RelativeCard: React.FC<{ relative: Relative }> = ({ relative }) => (
  <li className="flex flex-col gap-2 rounded-xl border border-slate-100 p-3 dark:border-slate-800 sm:flex-row sm:items-start">
    {relative.smiles && (
      <div className="flex shrink-0 justify-center overflow-x-auto">
        <SmilesCanvas
          smiles={relative.smiles}
          width={200}
          height={140}
          altText={relative.name}
          highlightSmarts={relative.changedSmarts ?? null}
          highlightColor="#f59e0b"
        />
      </div>
    )}
    <div className="min-w-0 text-sm">
      <p className="flex flex-wrap items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
        <span>{relative.name}</span>
        {relative.notYetWrittenUp && (
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
            Not yet written up
          </span>
        )}
      </p>
      {relative.notYetWrittenUp && (
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          This module teaches it in this class, but the lesson has no write-up for it yet — compare it with the
          prototype above yourself.
        </p>
      )}
      {relative.whatChanged && (
        <p className="mt-1 text-slate-700 dark:text-slate-300">
          <span className="font-semibold">What changed: </span>
          {relative.whatChanged}
        </p>
      )}
      {relative.whatItBuys && (
        <p className="mt-0.5 text-slate-700 dark:text-slate-300">
          <span className="font-semibold">What it buys: </span>
          {relative.whatItBuys}
        </p>
      )}
    </div>
  </li>
);

export interface RelativesPanelProps {
  relatives: ClassLesson['relatives'];
  moduleDrugKeys: string[];
  alsoSee?: Array<{ classId: string; title: string; selectable: boolean }>;
  onSelectClass?: (classId: string) => void;
}

/** Section 4: relatives in this module first; the rest under a collapsed "Other drugs in this class". */
export const RelativesPanel: React.FC<RelativesPanelProps> = ({ relatives, moduleDrugKeys, alsoSee = [], onSelectClass }) => {
  const [showOthers, setShowOthers] = useState(false);
  // Both sides go through normalizeDrugKey: moduleDrugKeys come from
  // structureDrugKey, while an authored relative may be written the way a
  // pharmacist writes it ('candesartan cilexetil', 'sacubitril/valsartan').
  const inModule = new Set(moduleDrugKeys.map((k) => normalizeDrugKey(k)));
  const isInModule = (r: Relative) => inModule.has(normalizeDrugKey(r.drugKey));
  const primary = relatives.filter(isInModule);
  const others = relatives.filter((r) => !isInModule(r));

  return (
    <div className="flex flex-col gap-3">
      {primary.length === 0 && others.length === 0 && (
        <p className="text-sm text-slate-500 dark:text-slate-400">No other drugs from this class are listed.</p>
      )}
      {primary.length > 0 && (
        <ul className="flex flex-col gap-2">
          {primary.map((r) => (
            <RelativeCard key={r.drugKey || r.name} relative={r} />
          ))}
        </ul>
      )}
      {others.length > 0 && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            aria-expanded={showOthers}
            onClick={() => setShowOthers((v) => !v)}
            className="flex w-full items-center gap-1.5 px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/60"
          >
            {showOthers ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
            <span>Other drugs in this class ({others.length})</span>
          </button>
          {showOthers && (
            <ul className="flex flex-col gap-2 border-t border-slate-200 p-2 dark:border-slate-700">
              {others.map((r) => (
                <RelativeCard key={r.drugKey || r.name} relative={r} />
              ))}
            </ul>
          )}
        </div>
      )}
      {alsoSee.length > 0 && (
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
          {alsoSee.map((a) =>
            a.selectable && onSelectClass ? (
              <button
                key={a.classId}
                type="button"
                onClick={() => onSelectClass(a.classId)}
                className="font-semibold text-indigo-700 underline-offset-2 hover:underline dark:text-indigo-300"
              >
                Also see: {a.title}
              </button>
            ) : (
              <span key={a.classId}>Also see: {a.title}</span>
            ),
          )}
        </p>
      )}
    </div>
  );
};
