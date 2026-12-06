import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Layers,
  Eye,
  EyeOff,
  ZoomIn,
  FileText,
  Box,
  Copy,
  Check,
  Link2,
} from 'lucide-react';
import type { MoietyRoleBlock } from '../../types/guidedLesson';
import type { ChemicalStructure, PharmacophoreGroup } from '../../types/reviewModule';
import { SmilesCanvas, type InteractiveRegion } from '../SmilesCanvas';

const LazyStructureLightboxModal = React.lazy(() =>
  import('../StructureLightboxModal').then((m) => ({
    default: m.StructureLightboxModal,
  }))
);

const LazyClinicalDossierModal = React.lazy(() =>
  import('../ClinicalDossierModal').then((m) => ({
    default: m.ClinicalDossierModal,
  }))
);

export interface MoietyRoleCardProps {
  block: MoietyRoleBlock;
  matchedStructure?: ChemicalStructure;
  comparisonPool?: ChemicalStructure[];
  onOpenIn3DLab?: (structure: ChemicalStructure) => void;
  initialShowAllHighlights?: boolean;
  initialSelectedIds?: string[];
}

export function isInteractiveMoiety(moiety: { smarts?: string; isConceptual?: boolean }): boolean {
  return !moiety.isConceptual && Boolean(moiety.smarts && moiety.smarts.trim().length > 0);
}

export function shouldExpandMoietyDetails(opts: {
  isSelected: boolean;
  showAllHighlights: boolean;
}): boolean {
  return opts.isSelected;
}

type RoleFilter = 'All' | 'PD' | 'PK';

const ROLE_BADGE_STYLES: Record<MoietyRoleBlock['moieties'][number]['roleType'], string> = {
  PD: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  PK: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  PRODRUG: 'bg-violet-100 text-violet-800 dark:bg-violet-950/60 dark:text-violet-300',
  TOXICITY: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
  CORE: 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
};

function mapRoleTypeToCategory(
  roleType: MoietyRoleBlock['moieties'][number]['roleType']
): PharmacophoreGroup['category'] {
  switch (roleType) {
    case 'PD':
      return 'binding';
    case 'PK':
      return 'pk';
    case 'PRODRUG':
      return 'prodrug';
    default:
      return 'stability';
  }
}

function buildFallbackStructure(block: MoietyRoleBlock): ChemicalStructure {
  return {
    id: block.id,
    name: block.drugName,
    genericName: block.drugName,
    chemicalClass: 'Guided Lesson Prototype',
    pharmacologicalClass: block.title,
    cid: block.cid,
    smiles: block.smiles,
    canonicalSmiles: block.smiles,
    pubchemMolBlock: block.molBlock,
    target: block.title,
    reversibility: 'Reversible',
    route: 'Oral',
    keyFunctionalGroups: block.moieties.map((m) => m.label),
    pharmacophores: block.moieties.map((m) => ({
      id: m.id,
      name: m.label,
      purpose: `${m.summary} ${m.clinicalImpact}`.trim(),
      category: mapRoleTypeToCategory(m.roleType),
      smarts: m.smarts,
      description: m.clinicalImpact,
    })),
    pkPdHighlights: {
      onset: 'See chapter notes',
      duration: 'See chapter notes',
      halfLife: 'See chapter notes',
      elimination: 'See chapter notes',
    },
    sarNotes: block.moieties.map((m) => `${m.label}: ${m.summary}`).join(' '),
  };
}

/**
 * Interactive moiety-to-function breakdown pairing directly clickable 2D SMARTS highlights
 * with PD/PK role cards, structure action toolbar, and drug examples.
 */
export const MoietyRoleCard: React.FC<MoietyRoleCardProps> = ({
  block,
  matchedStructure,
  comparisonPool = [],
  onOpenIn3DLab,
  initialShowAllHighlights = false,
  initialSelectedIds = [],
}) => {
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('All');
  const [selectedIds, setSelectedIds] = useState<string[]>(initialSelectedIds);
  const [showAllHighlights, setShowAllHighlights] = useState<boolean>(initialShowAllHighlights);
  const [showTargetBindings, setShowTargetBindings] = useState<boolean>(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [isDossierOpen, setIsDossierOpen] = useState<boolean>(false);
  const [copiedSmiles, setCopiedSmiles] = useState<boolean>(false);
  const copyResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyResetTimerRef.current !== null) {
        clearTimeout(copyResetTimerRef.current);
      }
    };
  }, []);

  const filteredMoieties = useMemo(() => {
    if (roleFilter === 'All') return block.moieties;
    return block.moieties.filter((m) => m.roleType === roleFilter);
  }, [block.moieties, roleFilter]);

  const hasTargetBindings = useMemo(
    () => block.moieties.some((m) => Boolean(m.targetInteraction)),
    [block.moieties]
  );

  const interactiveRegions = useMemo<InteractiveRegion[]>(() => {
    return filteredMoieties
      .filter(isInteractiveMoiety)
      .map((m) => ({
        id: m.id,
        label: m.label,
        smarts: m.smarts!.trim(),
        color: m.colorHex,
        hint: m.summary,
        preserveSmarts: m.preserveSmarts,
        roleType: m.roleType,
        targetInteraction: m.targetInteraction,
      }));
  }, [filteredMoieties]);

  const activeRegionIds = useMemo<string[]>(() => {
    const visibleInteractiveIds = filteredMoieties
      .filter(isInteractiveMoiety)
      .map((m) => m.id);
    if (showAllHighlights) {
      return visibleInteractiveIds;
    }
    const visibleSet = new Set(visibleInteractiveIds);
    return selectedIds.filter((id) => visibleSet.has(id));
  }, [filteredMoieties, selectedIds, showAllHighlights]);

  const lightboxStructure = useMemo<ChemicalStructure>(
    () => matchedStructure ?? buildFallbackStructure(block),
    [matchedStructure, block]
  );

  const toggleMoiety = useCallback(
    (id: string) => {
      if (showAllHighlights) {
        setShowAllHighlights(false);
        setSelectedIds([id]);
        return;
      }
      setSelectedIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    },
    [showAllHighlights]
  );

  const handleCopySmiles = useCallback(async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
      return;
    }
    try {
      await navigator.clipboard.writeText(block.smiles);
      setCopiedSmiles(true);
      if (copyResetTimerRef.current !== null) {
        clearTimeout(copyResetTimerRef.current);
      }
      copyResetTimerRef.current = setTimeout(() => {
        copyResetTimerRef.current = null;
        setCopiedSmiles(false);
      }, 1800);
    } catch {
      setCopiedSmiles(false);
    }
  }, [block.smiles]);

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

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAllHighlights((prev) => !prev)}
            aria-pressed={showAllHighlights}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
              showAllHighlights
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {showAllHighlights ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
            <span>Show All Highlights</span>
          </button>

          {hasTargetBindings && (
            <button
              type="button"
              onClick={() => setShowTargetBindings((prev) => !prev)}
              aria-pressed={showTargetBindings}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                showTargetBindings
                  ? 'border-cyan-500 bg-cyan-50 text-cyan-700 dark:border-cyan-400 dark:bg-cyan-950/60 dark:text-cyan-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Link2 className="h-3.5 w-3.5" />
              <span>Target Binding</span>
            </button>
          )}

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
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50 lg:col-span-6">
          <div className="flex w-full flex-1 items-center justify-center">
            <SmilesCanvas
              smiles={block.smiles}
              molBlock={block.molBlock}
              cid={block.cid}
              preserveCounterion={block.preserveCounterion}
              interactiveRegions={interactiveRegions}
              activeRegionIds={activeRegionIds}
              hoveredRegionId={hoveredId}
              onRegionHover={setHoveredId}
              onRegionClick={toggleMoiety}
              showRegionHotspots={true}
              showTargetBindings={showTargetBindings}
              width={520}
              height={360}
              altText={`${block.drugName} 2D structure`}
            />
          </div>

          <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
            Click or hover atoms on the structure—or any moiety card—to isolate its pharmacophore role.
          </p>

          <div className="mt-3 flex w-full flex-wrap items-center justify-center gap-2 border-t border-slate-200/80 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              <span>Zoom / Compare</span>
            </button>

            {matchedStructure && (
              <button
                type="button"
                onClick={() => setIsDossierOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-teal-300 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-500 dark:hover:text-teal-300"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Clinical Info</span>
              </button>
            )}

            {matchedStructure && onOpenIn3DLab && (
              <button
                type="button"
                onClick={() => onOpenIn3DLab(matchedStructure)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:text-violet-300"
              >
                <Box className="h-3.5 w-3.5" />
                <span>3D Lab</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCopySmiles}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600"
            >
              {copiedSmiles ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy SMILES</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-6">
          {filteredMoieties.map((moiety) => {
            const interactive = isInteractiveMoiety(moiety);
            const isSelected = interactive && selectedIds.includes(moiety.id);
            const isHovered = interactive && hoveredId === moiety.id;
            const isExpanded = shouldExpandMoietyDetails({ isSelected, showAllHighlights });

            const cardBody = (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {interactive && (
                      <span
                        className="h-3 w-3 shrink-0 rounded-full border border-black/10"
                        style={{ backgroundColor: moiety.colorHex }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {moiety.label}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {!interactive && (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        Conceptual / Domain
                      </span>
                    )}
                    {moiety.vsPrototype && !isExpanded && (
                      <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                        {`vs. ${moiety.vsPrototype.prototypeName}`}
                      </span>
                    )}
                    {moiety.targetInteraction && (
                      <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2 py-0.5 text-[11px] font-medium text-cyan-800 dark:border-cyan-800/70 dark:bg-cyan-950/50 dark:text-cyan-300">
                        {moiety.targetInteraction.partnerLabel}
                        {moiety.targetInteraction.ionizationState
                          ? ` · ${moiety.targetInteraction.ionizationState}`
                          : ''}
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase ${
                        ROLE_BADGE_STYLES[moiety.roleType]
                      }`}
                    >
                      {moiety.roleType}
                    </span>
                  </div>
                </div>

                {!(isExpanded && moiety.targetInteraction) && (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {moiety.summary}
                  </p>
                )}
                {!(isExpanded && moiety.targetInteraction) &&
                  moiety.clinicalImpact.trim().length > 0 &&
                  moiety.clinicalImpact.trim().toLowerCase() !== moiety.summary.trim().toLowerCase() && (
                    <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Clinical impact:{' '}
                      </span>
                      {moiety.clinicalImpact}
                    </p>
                  )}

                {isExpanded && moiety.targetInteraction && (
                  <div className="mt-2 rounded-lg border border-cyan-200/80 bg-cyan-50/60 p-2.5 text-xs leading-relaxed text-slate-700 dark:border-cyan-800/70 dark:bg-cyan-950/40 dark:text-slate-300">
                    <span className="font-semibold text-cyan-900 dark:text-cyan-200">
                      Mechanism:{' '}
                    </span>
                    {moiety.targetInteraction.mechanismSummary}
                  </div>
                )}

                {isExpanded && moiety.targetInteraction?.examTrap && (
                  <div className="mt-2 rounded-lg border border-amber-300/90 bg-amber-50/80 p-2.5 text-xs leading-relaxed text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200">
                    <span className="font-semibold text-amber-900 dark:text-amber-300">
                      Exam Trap:{' '}
                    </span>
                    {moiety.targetInteraction.examTrap}
                  </div>
                )}

                {isExpanded && moiety.whyItMatters && (
                  <div className="mt-2 rounded-lg border border-indigo-200/80 bg-indigo-50/60 p-2.5 text-xs leading-relaxed text-slate-700 dark:border-indigo-800/70 dark:bg-indigo-950/40 dark:text-slate-300">
                    <span className="font-semibold text-indigo-900 dark:text-indigo-200">
                      Why it matters:{' '}
                    </span>
                    {moiety.whyItMatters}
                  </div>
                )}

                {isExpanded && moiety.vsPrototype && (
                  <div className="mt-2 rounded-lg border border-sky-200/80 bg-sky-50/60 p-2.5 text-xs leading-relaxed text-slate-700 dark:border-sky-800/70 dark:bg-sky-950/40 dark:text-slate-300">
                    <span className="font-semibold text-sky-900 dark:text-sky-200">
                      {`vs. ${moiety.vsPrototype.prototypeName}: `}
                    </span>
                    {moiety.vsPrototype.difference}
                  </div>
                )}

                {moiety.exampleDrugs && moiety.exampleDrugs.length > 0 && (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2 dark:border-slate-800/80">
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Drugs using this logic:
                    </span>
                    {moiety.exampleDrugs.map((drug) => (
                      <span
                        key={drug}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {drug}
                      </span>
                    ))}
                  </div>
                )}
              </>
            );

            if (!interactive) {
              return (
                <div
                  key={moiety.id}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 text-left dark:border-slate-800 dark:bg-slate-900/50"
                >
                  {cardBody}
                </div>
              );
            }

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
                    : isHovered
                      ? 'border-indigo-300 bg-indigo-50/30 ring-1 ring-indigo-400/30 dark:border-indigo-500/60 dark:bg-indigo-950/20'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-700'
                }`}
              >
                {cardBody}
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

      {isLightboxOpen && (
        <Suspense fallback={null}>
          <LazyStructureLightboxModal
            isOpen={isLightboxOpen}
            onClose={() => setIsLightboxOpen(false)}
            initialStructure={lightboxStructure}
            comparisonPool={comparisonPool}
            onSelectStructureFor3D={onOpenIn3DLab}
          />
        </Suspense>
      )}

      {isDossierOpen && matchedStructure && (
        <Suspense fallback={null}>
          <LazyClinicalDossierModal
            isOpen={isDossierOpen}
            onClose={() => setIsDossierOpen(false)}
            drugName={matchedStructure.genericName || matchedStructure.name}
          />
        </Suspense>
      )}
    </div>
  );
};
