import React, { useState } from 'react';
import { Box, ChevronDown, ChevronRight } from 'lucide-react';
import type { PharmacophorePiece } from '../../../types/classLesson';
import { resolveDrug3DEntry } from '../../../data/drug3dCatalog';

const INTERACTION_LABELS: Record<string, string> = {
  'hydrogen-bond': 'H-bond',
  ionic: 'Ionic',
  hydrophobic: 'Hydrophobic',
  'pi-stacking': 'π-stacking',
  covalent: 'Covalent',
  coordination: 'Coordination',
  'steric-mimic': 'Steric',
};

export interface BindingTheoryPanelProps {
  theory: NonNullable<PharmacophorePiece['bindingTheory']>;
  drugName: string;
}

/** Expandable binding-theory detail for a piece. Collapsed by default. */
export const BindingTheoryPanel: React.FC<BindingTheoryPanelProps> = ({ theory, drugName }) => {
  const [open, setOpen] = useState(false);
  const has3D = Boolean(drugName && resolveDrug3DEntry(drugName));

  const open3D = () => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(new CustomEvent('app-open-3d-lab', { detail: { drugName } }));
  };

  return (
    <div className="mt-3 rounded-xl border border-slate-200 dark:border-slate-700">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-1.5 px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/60"
      >
        {open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
        <span>Binding theory</span>
      </button>
      {open && (
        <div className="space-y-1.5 border-t border-slate-200 px-3 py-2.5 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-300">
          <p>
            <span className="font-semibold">{INTERACTION_LABELS[theory.interactionType] ?? theory.interactionType}</span>
            {theory.partner ? <span> · {theory.partner}</span> : null}
          </p>
          <p>{theory.theory}</p>
          {theory.keyNumber && (
            <p className="rounded-lg bg-slate-50 px-2 py-1 font-mono text-xs dark:bg-slate-800">{theory.keyNumber}</p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-rose-700 dark:text-rose-300">
              <span className="font-semibold">Breaks if: </span>
              {theory.breaksIf}
            </p>
            {has3D && (
              <button
                type="button"
                onClick={open3D}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300"
              >
                <Box className="h-3.5 w-3.5" />
                <span>See it in 3D</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
