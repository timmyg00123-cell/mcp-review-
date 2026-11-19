import React, { useMemo, useState } from 'react';
import { Layers } from 'lucide-react';
import type { MoietyRoleBlock } from '../../types/guidedLesson';
import type { PharmacophoreGroup } from '../../types/reviewModule';
import { SmilesCanvas } from '../SmilesCanvas';

export interface MoietyRoleCardProps {
  block: MoietyRoleBlock;
}

type RoleFilter = 'All' | 'PD' | 'PK';

const ROLE_BADGE_STYLES: Record<MoietyRoleBlock['moieties'][number]['roleType'], string> = {
  PD: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  PK: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  PRODRUG: 'bg-violet-100 text-violet-800 dark:bg-violet-950/60 dark:text-violet-300',
  TOXICITY: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
  CORE: 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
};

/**
 * Interactive moiety-to-function breakdown pairing 2D SMARTS highlights with PD/PK role cards.
 */
export const MoietyRoleCard: React.FC<MoietyRoleCardProps> = ({ block }) => {
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('All');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredMoieties = useMemo(() => {
    if (roleFilter === 'All') return block.moieties;
    return block.moieties.filter((m) => m.roleType === roleFilter);
  }, [block.moieties, roleFilter]);

  const activePharmacophores = useMemo(() => {
    const pool =
      selectedIds.length > 0
        ? filteredMoieties.filter((m) => selectedIds.includes(m.id))
        : filteredMoieties;

    return pool
      .filter((m) => Boolean(m.smarts))
      .map((m) => ({
        id: m.id,
        name: m.label,
        smarts: m.smarts,
        color: m.colorHex,
      }));
  }, [filteredMoieties, selectedIds]);

  const hoveredPharmacophore = useMemo<PharmacophoreGroup | null>(() => {
    if (!hoveredId) return null;
    const match = filteredMoieties.find((m) => m.id === hoveredId && Boolean(m.smarts));
    if (!match) return null;
    return {
      id: match.id,
      name: match.label,
      purpose: match.summary,
      smarts: match.smarts,
    };
  }, [filteredMoieties, hoveredId]);

  const toggleMoiety = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <Layers className="h-4 w-4" />
            <span>Moiety Role Map • {block.drugName}</span>
          </div>
          <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-100">
            {block.title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          {(['All', 'PD', 'PK'] as const).map((pill) => {
            const active = roleFilter === pill;
            return (
              <button
                key={pill}
                type="button"
                onClick={() => setRoleFilter(pill)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {pill}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50 lg:col-span-5">
          <SmilesCanvas
            smiles={block.smiles}
            molBlock={block.molBlock}
            cid={block.cid}
            preserveCounterion={block.preserveCounterion}
            activePharmacophores={activePharmacophores}
            hoveredPharmacophore={hoveredPharmacophore}
            width={340}
            height={260}
            altText={`${block.drugName} 2D structure`}
          />
          <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
            Click or hover a moiety card to isolate its substructure highlight.
          </p>
        </div>

        <div className="space-y-3 lg:col-span-7">
          {filteredMoieties.map((moiety) => {
            const isSelected = selectedIds.includes(moiety.id);
            return (
              <button
                key={moiety.id}
                type="button"
                onClick={() => toggleMoiety(moiety.id)}
                onMouseEnter={() => setHoveredId(moiety.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === moiety.id ? null : prev))}
                className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-50/50 ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/30'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full border border-black/10"
                      style={{ backgroundColor: moiety.colorHex }}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {moiety.label}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase ${
                      ROLE_BADGE_STYLES[moiety.roleType]
                    }`}
                  >
                    {moiety.roleType}
                  </span>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {moiety.summary}
                </p>
                <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Clinical impact:{' '}
                  </span>
                  {moiety.clinicalImpact}
                </p>
              </button>
            );
          })}

          {filteredMoieties.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
              No moieties match the {roleFilter} filter for this structure.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
