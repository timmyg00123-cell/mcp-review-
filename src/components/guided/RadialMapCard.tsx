import React, { useState } from 'react';
import { Network, ArrowRight } from 'lucide-react';
import type { RadialMapBlock } from '../../types/guidedLesson';
import { SmilesCanvas } from '../SmilesCanvas';

export interface RadialMapCardProps {
  block: RadialMapBlock;
}

/**
 * Hub-and-spoke molecular relationship map for prodrugs, metabolites, or co-crystal partners.
 */
export const RadialMapCard: React.FC<RadialMapCardProps> = ({ block }) => {
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    block.branches[0]?.id ?? ''
  );

  const selectedBranch =
    block.branches.find((b) => b.id === selectedBranchId) ?? block.branches[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          <Network className="h-4 w-4" />
          <span>Radial Relationship Map</span>
        </div>
        <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-100">
          {block.title}
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Center Hub */}
        <div className="flex flex-col items-center justify-center rounded-xl border border-sky-200/80 bg-sky-50/40 p-4 text-center dark:border-sky-900/50 dark:bg-sky-950/20 lg:col-span-5">
          <span className="mb-1 inline-flex rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-sky-800 dark:bg-sky-950/70 dark:text-sky-300">
            Center Hub
          </span>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {block.centerLabel}
          </h4>
          <p className="mb-3 text-xs text-slate-600 dark:text-slate-300">{block.centerRole}</p>
          <SmilesCanvas
            smiles={block.centerSmiles}
            width={280}
            height={200}
            altText={`${block.centerLabel} hub structure`}
          />
        </div>

        {/* Spokes & Selected Branch Inspector */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {block.branches.map((branch) => {
              const isSelected = selectedBranch?.id === branch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedBranchId(branch.id)}
                  className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-all ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50/60 ring-2 ring-sky-500/20 dark:border-sky-400 dark:bg-sky-950/30'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-sky-700 dark:text-sky-300">
                      <ArrowRight className="h-3 w-3 shrink-0" />
                      <span>{branch.arrowLabel}</span>
                    </div>
                    <h5 className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                      {branch.targetName}
                    </h5>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {branch.effectSummary}
                  </p>
                </button>
              );
            })}
          </div>

          {selectedBranch && (
            <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row dark:border-slate-800 dark:bg-slate-950/50">
              <div className="shrink-0">
                <SmilesCanvas
                  smiles={selectedBranch.targetSmiles}
                  highlightSmarts={selectedBranch.highlightSmarts}
                  highlightColor={selectedBranch.highlightColor}
                  width={240}
                  height={170}
                  altText={`${selectedBranch.targetName} structure`}
                />
              </div>
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  {selectedBranch.arrowLabel}
                </span>
                <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {selectedBranch.targetName}
                </h5>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedBranch.effectSummary}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
