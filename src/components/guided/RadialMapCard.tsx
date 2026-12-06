import React, { useId, useMemo, useState } from 'react';
import { Network, ArrowRight, ArrowDown, Sparkles, GitBranch } from 'lucide-react';
import type { RadialMapBlock } from '../../types/guidedLesson';
import { SmilesCanvas } from '../SmilesCanvas';
import { ClassComparisonTable } from './ClassComparisonTable';

export interface RadialMapCardProps {
  block: RadialMapBlock;
}

type RadialBranch = RadialMapBlock['branches'][number];

function computeSpokeY(index: number, count: number, height: number): number {
  if (count <= 1) return height / 2;
  const padding = Math.min(54, height / (count + 1));
  const usable = height - padding * 2;
  return padding + (usable * index) / (count - 1);
}

interface SpokeConnectorRailProps {
  side: 'left' | 'right';
  branches: RadialBranch[];
  selectedBranchId: string;
  markerBaseId: string;
}

const SpokeConnectorRail: React.FC<SpokeConnectorRailProps> = ({
  side,
  branches,
  selectedBranchId,
  markerBaseId,
}) => {
  if (branches.length === 0) {
    return <div className="hidden lg:block" aria-hidden="true" />;
  }

  const viewWidth = 110;
  const viewHeight = Math.max(240, branches.length * 140);
  const centerY = viewHeight / 2;
  const activeMarkerId = `${markerBaseId}-${side}-active`;
  const idleMarkerId = `${markerBaseId}-${side}-idle`;

  return (
    <div className="relative hidden h-full min-h-[240px] w-full items-center justify-center lg:flex">
      <svg
        viewBox={`0 0 ${viewWidth} ${viewHeight}`}
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <marker
            id={activeMarkerId}
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-sky-500 dark:fill-sky-400" />
          </marker>
          <marker
            id={idleMarkerId}
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
          </marker>
        </defs>

        {branches.map((branch, idx) => {
          const isSelected = branch.id === selectedBranchId;
          const targetY = computeSpokeY(idx, branches.length, viewHeight);
          const startX = side === 'left' ? viewWidth - 2 : 2;
          const endX = side === 'left' ? 8 : viewWidth - 8;
          const controlX = viewWidth / 2;
          const d = `M ${startX} ${centerY} C ${controlX} ${centerY}, ${controlX} ${targetY}, ${endX} ${targetY}`;

          return (
            <path
              key={branch.id}
              d={d}
              fill="none"
              strokeWidth={isSelected ? 2.5 : 1.75}
              strokeDasharray={isSelected ? undefined : '4 3'}
              markerEnd={`url(#${isSelected ? activeMarkerId : idleMarkerId})`}
              className={
                isSelected
                  ? 'stroke-sky-500 transition-colors dark:stroke-sky-400'
                  : 'stroke-slate-300 transition-colors dark:stroke-slate-600'
              }
            />
          );
        })}
      </svg>
    </div>
  );
};

interface AnalogBranchCardProps {
  branch: RadialBranch;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const AnalogBranchCard: React.FC<AnalogBranchCardProps> = ({
  branch,
  isSelected,
  onSelect,
}) => (
  <button
    type="button"
    onClick={() => onSelect(branch.id)}
    aria-pressed={isSelected}
    className={`group flex w-full flex-col rounded-xl border p-3.5 text-left transition-all ${
      isSelected
        ? 'border-sky-500 bg-sky-50/70 shadow-sm ring-2 ring-sky-500/20 dark:border-sky-400 dark:bg-sky-950/35'
        : 'border-slate-200 bg-slate-50/60 hover:border-sky-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-sky-700'
    }`}
  >
    <div className="mb-2 flex items-center justify-between gap-2">
      <span
        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
          isSelected
            ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
            : 'bg-sky-100/90 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300'
        }`}
      >
        <ArrowRight className="h-3 w-3 shrink-0" />
        <span>{branch.arrowLabel}</span>
      </span>
    </div>

    <div className="mb-2 flex items-center justify-center rounded-lg border border-slate-200/80 bg-white/90 p-2 dark:border-slate-800 dark:bg-slate-900/80">
      <SmilesCanvas
        smiles={branch.targetSmiles}
        highlightSmarts={branch.highlightSmarts}
        highlightColor={branch.highlightColor}
        width={210}
        height={130}
        altText={`${branch.targetName} preview structure`}
      />
    </div>

    <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
      {branch.targetName}
    </h5>
    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
      {branch.effectSummary}
    </p>
  </button>
);

/**
 * Montelukast-style hub-and-spoke molecular relationship map for prodrugs, metabolites,
 * analog families, or co-crystal partners.
 */
export const RadialMapCard: React.FC<RadialMapCardProps> = ({ block }) => {
  const rawId = useId();
  const markerBaseId = `radial-arrow-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    block.branches[0]?.id ?? ''
  );

  const selectedBranch =
    block.branches.find((b) => b.id === selectedBranchId) ?? block.branches[0];

  const { leftBranches, rightBranches } = useMemo(() => {
    const left: RadialBranch[] = [];
    const right: RadialBranch[] = [];
    block.branches.forEach((branch, index) => {
      if (index % 2 === 0) {
        left.push(branch);
      } else {
        right.push(branch);
      }
    });
    return { leftBranches: left, rightBranches: right };
  }, [block.branches]);

  const hasRightBranches = rightBranches.length > 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            <Network className="h-4 w-4" />
            <span>Radial Relationship Map</span>
          </div>
          <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-100">
            {block.title}
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
          <GitBranch className="h-3.5 w-3.5 text-sky-500" />
          <span>Click any analog spoke to inspect</span>
        </span>
      </div>

      {/* Desktop Hub-and-Spoke Radial Canvas */}
      <div
        className={`hidden items-stretch gap-0 lg:grid ${
          hasRightBranches
            ? 'lg:grid-cols-[minmax(0,1fr)_88px_minmax(0,1.15fr)_88px_minmax(0,1fr)]'
            : 'lg:grid-cols-[minmax(0,1fr)_88px_minmax(0,1.15fr)]'
        }`}
      >
        {/* Left Analog Spokes */}
        <div className="flex flex-col justify-around gap-4">
          {leftBranches.map((branch) => (
            <AnalogBranchCard
              key={branch.id}
              branch={branch}
              isSelected={selectedBranch?.id === branch.id}
              onSelect={setSelectedBranchId}
            />
          ))}
        </div>

        {/* Left SVG Connector Rail */}
        <SpokeConnectorRail
          side="left"
          branches={leftBranches}
          selectedBranchId={selectedBranch?.id ?? ''}
          markerBaseId={markerBaseId}
        />

        {/* Central Prototype Hub */}
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-sky-300/90 bg-gradient-to-b from-sky-50/80 to-white p-5 text-center shadow-sm dark:border-sky-800/80 dark:from-sky-950/40 dark:to-slate-900">
          <span className="mb-1.5 inline-flex rounded-full bg-sky-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-sky-800 dark:bg-sky-950/80 dark:text-sky-300">
            Center Hub · Prototype
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {block.centerLabel}
          </h4>
          <p className="mt-1 mb-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {block.centerRole}
          </p>
          <div className="flex w-full items-center justify-center rounded-xl border border-sky-100 bg-white/90 p-3 dark:border-sky-900/50 dark:bg-slate-950/60">
            <SmilesCanvas
              smiles={block.centerSmiles}
              width={300}
              height={210}
              altText={`${block.centerLabel} hub structure`}
            />
          </div>
        </div>

        {/* Right SVG Connector Rail & Right Analog Spokes */}
        {hasRightBranches && (
          <>
            <SpokeConnectorRail
              side="right"
              branches={rightBranches}
              selectedBranchId={selectedBranch?.id ?? ''}
              markerBaseId={markerBaseId}
            />
            <div className="flex flex-col justify-around gap-4">
              {rightBranches.map((branch) => (
                <AnalogBranchCard
                  key={branch.id}
                  branch={branch}
                  isSelected={selectedBranch?.id === branch.id}
                  onSelect={setSelectedBranchId}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Mobile Vertical Stacked Fallback */}
      <div className="flex flex-col gap-3 lg:hidden">
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-sky-200 bg-sky-50/50 p-4 text-center dark:border-sky-900/60 dark:bg-sky-950/20">
          <span className="mb-1 inline-flex rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-sky-800 dark:bg-sky-950/70 dark:text-sky-300">
            Center Hub · Prototype
          </span>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {block.centerLabel}
          </h4>
          <p className="mb-3 text-xs text-slate-600 dark:text-slate-300">{block.centerRole}</p>
          <SmilesCanvas
            smiles={block.centerSmiles}
            width={280}
            height={190}
            altText={`${block.centerLabel} hub structure`}
          />
        </div>

        <div className="flex items-center justify-center text-sky-500 dark:text-sky-400">
          <ArrowDown className="h-5 w-5" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {block.branches.map((branch) => (
            <AnalogBranchCard
              key={branch.id}
              branch={branch}
              isSelected={selectedBranch?.id === branch.id}
              onSelect={setSelectedBranchId}
            />
          ))}
        </div>
      </div>

      {/* Enlarged Selected-Analog Inspection Drawer */}
      {selectedBranch && (
        <div className="mt-5 rounded-2xl border border-sky-200/80 bg-slate-50/80 p-4 sm:p-5 dark:border-sky-900/60 dark:bg-slate-950/60">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Selected Analog Inspection</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800 dark:bg-sky-950/80 dark:text-sky-300">
              <ArrowRight className="h-3 w-3" />
              <span>{selectedBranch.arrowLabel}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
            <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
              <SmilesCanvas
                smiles={selectedBranch.targetSmiles}
                highlightSmarts={selectedBranch.highlightSmarts}
                highlightColor={selectedBranch.highlightColor}
                width={340}
                height={220}
                altText={`${selectedBranch.targetName} enlarged structure`}
              />
            </div>

            <div className="space-y-3 lg:col-span-7">
              <div>
                <h5 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {selectedBranch.targetName}
                </h5>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Derived from <span className="font-semibold text-slate-700 dark:text-slate-200">{block.centerLabel}</span>
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                    Structural Transformation
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedBranch.arrowLabel}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    PD / PK Payoff
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedBranch.effectSummary}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-sky-200/70 bg-sky-50/60 p-3 dark:border-sky-900/50 dark:bg-sky-950/25">
                <div className="text-[11px] font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                  Clinical Takeaway
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  {block.centerLabel} ({block.centerRole}) →{' '}
                  <span className="font-semibold">{selectedBranch.targetName}</span>:{' '}
                  {selectedBranch.effectSummary}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {block.comparisonTable && (
        <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <ClassComparisonTable
            data={block.comparisonTable}
            selectedLinkedId={selectedBranchId}
            onRowSelect={(linkedId) => {
              if (block.branches.some((b) => b.id === linkedId)) {
                setSelectedBranchId(linkedId);
              }
            }}
          />
        </div>
      )}
    </div>
  );
};
