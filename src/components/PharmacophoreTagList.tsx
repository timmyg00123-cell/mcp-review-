import React, { useState, useEffect, useRef } from 'react';
import { ChemicalStructure, PharmacophoreGroup } from '../types/reviewModule';
import {
  getPharmacophoresForStructure,
  parsePharmacophoreName,
  ColorPaletteItem,
  PHARMACOPHORE_COLOR_PALETTE,
} from '../utils/pharmacophoreData';
import { Sparkles, RotateCcw, Info, Check, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { findTargetInteraction } from '../utils/targetInteractionRegistry';

export type { ColorPaletteItem };
export { PHARMACOPHORE_COLOR_PALETTE };

export interface PharmacophoreTagListProps {
  structure: ChemicalStructure;
  activePharmacophoreIds: Record<string, ColorPaletteItem>;
  hoveredPharmacophoreId: string | null;
  onTogglePharmacophore: (group: PharmacophoreGroup) => void;
  onHoverPharmacophore: (id: string | null) => void;
  onClearAllHighlights: () => void;
  compact?: boolean;
  containerClassName?: string;
}

export const PharmacophoreTagList: React.FC<PharmacophoreTagListProps> = ({
  structure,
  activePharmacophoreIds,
  hoveredPharmacophoreId,
  onTogglePharmacophore,
  onHoverPharmacophore,
  onClearAllHighlights,
  compact = false,
  containerClassName,
}) => {
  const [showPurposeGuide, setShowPurposeGuide] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const activeTooltipRef = useRef<HTMLDivElement | null>(null);
  const activeTagRef = useRef<HTMLElement | null>(null);

  // Click-away listener: dismisses the active tooltip when clicking outside its ref
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        activeTooltipRef.current &&
        !activeTooltipRef.current.contains(target) &&
        (!activeTagRef.current || !activeTagRef.current.contains(target))
      ) {
        setActiveTooltip(null);
      }
    };

    if (activeTooltip) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [activeTooltip]);

  const pharmacophores = getPharmacophoresForStructure(structure);
  const activeCount = Object.keys(activePharmacophoreIds).length;

  return (
    <div className={`space-y-2 ${containerClassName || ''}`.trim()}>
      {/* Header with Title & Active Count / Reset */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
          <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>Key Pharmacophores &amp; Functional Groups:</span>
        </div>

        <div className="flex items-center gap-2">
          {activeCount > 0 && (
            <button
              type="button"
              onClick={onClearAllHighlights}
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title="Reset all highlighted structure zones"
            >
              <RotateCcw className="w-2.5 h-2.5" />
              <span>Clear ({activeCount})</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowPurposeGuide((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 border border-blue-200 dark:border-blue-800/80 transition-colors cursor-pointer"
            title="Toggle comprehensive purpose guide for all functional groups (touch / tablet friendly)"
          >
            <BookOpen className="w-2.5 h-2.5" />
            <span>{showPurposeGuide ? 'Hide Guide' : 'Purpose Guide'}</span>
            {showPurposeGuide ? (
              <ChevronUp className="w-2.5 h-2.5" />
            ) : (
              <ChevronDown className="w-2.5 h-2.5" />
            )}
          </button>
        </div>
      </div>

      {/* Interactive Tag Strip (Tap/Click to pin and inspect; hover previews) */}
      <div className="flex flex-wrap gap-1.5 relative">
        {pharmacophores.map((group, idx) => {
          const activeColor = activePharmacophoreIds[group.id];
          const isPinned = Boolean(activeColor);
          const isHovered = hoveredPharmacophoreId === group.id;
          const { iupac, casual } = parsePharmacophoreName(group.name);

          return (
            <div
              key={group.id}
              className="relative inline-block"
              onMouseEnter={() => {
                onHoverPharmacophore(group.id);
              }}
              onMouseLeave={() => {
                onHoverPharmacophore(null);
              }}
            >
              {/* Tag Button - Strictly stable dimensions with zero layout shift on hover */}
              <button
                type="button"
                title={group.description || group.purpose}
                onClick={(e) => {
                  onTogglePharmacophore(group);
                  // On touch devices without hover, clicking also activates preview
                  onHoverPharmacophore(group.id);
                  // Exclusive tooltip: clicking a new tag overwrites the previous one; clicking same toggles off
                  if (activeTooltip === group.id) {
                    setActiveTooltip(null);
                  } else {
                    activeTagRef.current = e.currentTarget.parentElement;
                    setActiveTooltip(group.id);
                  }
                }}
                className={`relative px-2.5 py-1 rounded-lg text-xs flex items-center gap-1.5 transition-colors duration-100 cursor-pointer select-none border ${
                  isPinned
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-bold'
                    : 'bg-slate-100 dark:bg-slate-800/90 border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white font-medium'
                }`}
                style={
                  isPinned
                    ? {
                        borderColor: activeColor.hex,
                        boxShadow: `0 0 0 1px ${activeColor.hex}, 0 0 8px ${activeColor.hex}40`,
                      }
                    : undefined
                }
              >
                {/* Indicator pip - static scale, no layout jitter */}
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{
                    backgroundColor: isPinned ? activeColor.hex : '#94A3B8',
                    boxShadow: isPinned ? `0 0 6px ${activeColor.hex}80` : undefined,
                  }}
                />
                <span className="truncate">{iupac}</span>
                {casual && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded font-normal shrink-0 ${
                      isPinned
                        ? 'bg-black/10 dark:bg-white/15'
                        : 'bg-slate-200/80 dark:bg-slate-700/80 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {casual}
                  </span>
                )}

                {isPinned && (
                  <Check className="w-3 h-3 stroke-[3]" style={{ color: activeColor.hex }} />
                )}
              </button>

              {/* Exclusive Floating Tooltip with Click-Away */}
              {activeTooltip === group.id && (
                <div
                  ref={activeTooltipRef}
                  className="absolute z-50 bottom-full left-0 mb-2 w-72 max-w-[calc(100vw-2rem)] p-3 rounded-xl bg-slate-900/95 dark:bg-slate-950/95 text-white shadow-xl border border-slate-700/80 backdrop-blur-md text-xs space-y-1.5 animate-in fade-in duration-150 pointer-events-auto"
                  role="tooltip"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-slate-700/60 pb-1.5">
                    <div className="flex items-center gap-1.5 font-bold text-slate-100 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: activeColor?.hex || '#3b82f6' }}
                      />
                      <div className="truncate">
                        <span className="truncate text-xs font-bold text-white">{iupac}</span>
                        {casual && (
                          <span className="text-[10px] text-blue-300 font-medium ml-1.5 truncate">
                            ({casual})
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 shrink-0">
                      {group.category || 'PHARMACOPHORE'}
                    </span>
                  </div>

                  {(() => {
                    const targetInt = findTargetInteraction(structure, group.name);
                    return (
                      <>
                        {targetInt && (
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full border border-cyan-500/40 bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-200">
                              {targetInt.partnerLabel}
                              {targetInt.ionizationState ? ` · ${targetInt.ionizationState}` : ''}
                            </span>
                          </div>
                        )}
                        <p className="text-[11px] text-slate-200 leading-relaxed">
                          {targetInt?.mechanismSummary || group.description || group.purpose}
                        </p>
                        {targetInt?.examTrap && (
                          <div className="p-2 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-100 text-[11px] leading-snug">
                            <span className="font-semibold text-amber-300">Exam Trap: </span>
                            {targetInt.examTrap}
                          </div>
                        )}
                      </>
                    );
                  })()}

                  {group.casual_sar_explanation && (
                    <div className="p-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-200 text-[11px] leading-snug">
                      <span className="font-semibold text-amber-300">Clinical Impact: </span>
                      {group.casual_sar_explanation}
                    </div>
                  )}

                  {/* Downward pointer caret */}
                  <div className="absolute top-full left-4 -mt-px w-2 h-2 rotate-45 bg-slate-900/95 dark:bg-slate-950/95 border-r border-b border-slate-700/80" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Tablet / Touch Expandable Purpose Guide Card */}
      {showPurposeGuide && (
        <div className="mt-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700/80 space-y-2.5 transition-all">
          <div className="flex items-center justify-between pb-1 border-b border-slate-200/80 dark:border-slate-700/60">
            <span className="text-[11px] font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1">
              <BookOpen className="w-3 h-3 text-blue-600" />
              <span>Medicinal Chemistry Purpose Guide</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono">
              Tap any item to highlight on structure
            </span>
          </div>

          <div className="space-y-2">
            {pharmacophores.map((group, idx) => {
              const activeColor = activePharmacophoreIds[group.id];
              const isPinned = Boolean(activeColor);
              const colorHex = activeColor ? activeColor.hex : PHARMACOPHORE_COLOR_PALETTE[idx % PHARMACOPHORE_COLOR_PALETTE.length].hex;
              const { iupac, casual } = parsePharmacophoreName(group.name);

              return (
                <div
                  key={group.id}
                  onClick={() => {
                    onTogglePharmacophore(group);
                    onHoverPharmacophore(group.id);
                  }}
                  className={`p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                    isPinned
                      ? 'bg-white dark:bg-slate-800 border-blue-400 dark:border-blue-500 shadow-2xs'
                      : 'bg-white/70 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 border-slate-200/80 dark:border-slate-700/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: colorHex }}
                      />
                      <span className="font-bold text-slate-900 dark:text-slate-100 truncate">
                        {iupac}
                      </span>
                      {casual && (
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium shrink-0">
                          {casual}
                        </span>
                      )}
                      {isPinned && (
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5 ml-1">
                          <Check className="w-3 h-3 stroke-[3]" />
                          <span>Active</span>
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0">
                      {group.category || 'PHARMACOPHORE'}
                    </span>
                  </div>
                  {(() => {
                    const targetInt = findTargetInteraction(structure, group.name);
                    return (
                      <>
                        {targetInt && (
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2 py-0.5 text-[10px] font-semibold text-cyan-800 dark:border-cyan-800/70 dark:bg-cyan-950/50 dark:text-cyan-300">
                              {targetInt.partnerLabel}
                              {targetInt.ionizationState ? ` · ${targetInt.ionizationState}` : ''}
                            </span>
                          </div>
                        )}
                        <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          {targetInt?.mechanismSummary || group.description || group.purpose}
                        </p>
                        {targetInt?.examTrap && (
                          <div className="mt-1.5 text-[11px] text-amber-900 dark:text-amber-200 bg-amber-500/10 border border-amber-500/25 rounded p-1.5 leading-snug">
                            <span className="font-semibold">Exam Trap: </span>
                            {targetInt.examTrap}
                          </div>
                        )}
                      </>
                    );
                  })()}
                  {group.casual_sar_explanation && (
                    <div className="mt-1.5 text-[11px] text-amber-900 dark:text-amber-200 bg-amber-500/10 border border-amber-500/20 rounded p-1.5 italic leading-snug">
                      💡 {group.casual_sar_explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
