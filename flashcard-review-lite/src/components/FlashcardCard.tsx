import React from 'react';
import { AlertTriangle, Ban, Sparkles, RotateCw, Pill, ShieldAlert, Activity } from 'lucide-react';
import { CuratedDrugMonograph, TherapeuticCategory } from '../types/flashcard';

interface FlashcardCardProps {
  monograph: CuratedDrugMonograph;
  isFlipped: boolean;
  onFlip: () => void;
  quizByBrand: boolean;
}

const CATEGORY_STYLES: Record<TherapeuticCategory, { pill: string; border: string }> = {
  'Cardiovascular & RAAS': {
    pill: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    border: 'border-rose-500/20'
  },
  'Diuretics & Electrolytes': {
    pill: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    border: 'border-cyan-500/20'
  },
  'Gout & Musculoskeletal': {
    pill: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    border: 'border-amber-500/20'
  },
  'Antilipemics & Metabolic': {
    pill: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    border: 'border-emerald-500/20'
  },
  'Antithrombotics': {
    pill: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    border: 'border-purple-500/20'
  },
  'Respiratory': {
    pill: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    border: 'border-sky-500/20'
  },
  'Dermatologics': {
    pill: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
    border: 'border-pink-500/20'
  },
  'Vitamins & Analgesics': {
    pill: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    border: 'border-orange-500/20'
  }
};

export const FlashcardCard: React.FC<FlashcardCardProps> = ({
  monograph,
  isFlipped,
  onFlip,
  quizByBrand
}) => {
  const categoryStyle = CATEGORY_STYLES[monograph.therapeuticCategory] || {
    pill: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
    border: 'border-slate-500/20'
  };

  const isOfficialBoxedWarning = Boolean(
    monograph.boxedWarning &&
      !monograph.boxedWarning.trim().toLowerCase().startsWith('no boxed warning') &&
      !monograph.boxedWarning.trim().toLowerCase().startsWith('none')
  );

  const hasSpecialSafetyAlert = Boolean(
    monograph.boxedWarning &&
      monograph.boxedWarning.trim().toLowerCase().startsWith('no boxed warning') &&
      monograph.boxedWarning.includes('(')
  );

  return (
    <div className="w-full max-w-2xl mx-auto perspective-1000 my-4">
      <div
        onClick={onFlip}
        role="button"
        tabIndex={0}
        aria-label={`Flashcard for ${monograph.genericName}. Currently showing ${isFlipped ? 'back side' : 'front side'}. Click to flip.`}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            onFlip();
          }
        }}
        className={`relative w-full min-h-[480px] md:min-h-[510px] rounded-2xl transform-style-3d transition-transform duration-500 cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* ================= FRONT FACE ================= */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-slate-900/95 border border-slate-700/80 hover:border-slate-500/80 rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col justify-between transition-colors">
          {/* Top Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-xs px-3 py-1 rounded-full border font-medium tracking-wide ${categoryStyle.pill}`}
            >
              {monograph.therapeuticCategory}
            </span>

            <div className="flex items-center gap-2">
              {isOfficialBoxedWarning && (
                <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/40 font-semibold tracking-wider uppercase animate-pulse">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Boxed Warning
                </span>
              )}
              {hasSpecialSafetyAlert && !isOfficialBoxedWarning && (
                <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 font-semibold tracking-wider uppercase">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Safety Alert
                </span>
              )}
              <span className="text-xs text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700/60 font-mono">
                {monograph.dosageForms[0] || 'Oral'}
              </span>
            </div>
          </div>

          {/* Center Drug Recall Prompt */}
          <div className="flex flex-col items-center justify-center my-auto py-8 text-center space-y-4">
            <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
              {quizByBrand ? 'Brand Name Prompt' : 'Generic Drug Name'}
            </p>

            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
              {quizByBrand
                ? monograph.brandNames.join(' / ')
                : monograph.genericName}
            </h2>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-400 text-xs">
              <Pill className="w-3.5 h-3.5 text-indigo-400" />
              <span>
                {quizByBrand
                  ? 'Recall Generic Name, Subclass & Key Pearls'
                  : `Brand: ${monograph.brandNames.length} known brand${monograph.brandNames.length > 1 ? 's' : ''}`}
              </span>
            </div>

            {/* Subclass teaser */}
            <p className="text-xs text-slate-500 max-w-sm italic">
              Pharmacologic Class: {monograph.pharmacologicSubclass}
            </p>
          </div>

          {/* Bottom Flip Indicator */}
          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-1.5 text-indigo-400 font-medium">
              <RotateCw className="w-3.5 h-3.5 animate-spin-slow" />
              <span>Click or Press Space to Flip</span>
            </div>
            <span className="text-slate-500 font-mono">
              Press [1] Again · [2] Good
            </span>
          </div>
        </div>

        {/* ================= BACK FACE ================= */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-slate-900/95 border border-slate-700/80 hover:border-slate-500/80 rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col justify-between overflow-hidden">
          {/* Top Title & Classification */}
          <div className="pb-3 border-b border-slate-800 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-baseline gap-2 flex-wrap">
                <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">
                  {monograph.genericName}
                </h3>
                <span className="text-sm font-semibold text-indigo-300">
                  ({monograph.brandNames.join(', ')})
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">
                {monograph.pharmacologicSubclass} ·{' '}
                <span className="text-slate-500">{monograph.therapeuticCategory}</span>
              </p>
            </div>

            {isOfficialBoxedWarning && (
              <span className="shrink-0 flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-red-950/60 text-red-300 border border-red-800/80 font-semibold tracking-wide uppercase">
                <AlertTriangle className="w-3 h-3 text-red-400" />
                Black Box
              </span>
            )}
            {hasSpecialSafetyAlert && !isOfficialBoxedWarning && (
              <span className="shrink-0 flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-800/80 font-semibold tracking-wide uppercase">
                <AlertTriangle className="w-3 h-3 text-amber-400" />
                Safety Alert
              </span>
            )}
          </div>

          {/* Scrollable Content Details */}
          <div className="my-auto py-3 space-y-3.5 overflow-y-auto max-h-[340px] pr-1.5 custom-scrollbar text-left">
            {/* Boxed Warning Banner (if present) */}
            {isOfficialBoxedWarning && (
              <div className="bg-red-950/40 border-l-4 border-red-500 p-3 rounded-r-xl text-xs leading-relaxed text-red-200 flex gap-2.5 items-start">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-red-300 uppercase tracking-wide block mb-0.5">
                    FDA Boxed Warning:
                  </strong>
                  {monograph.boxedWarning}
                </div>
              </div>
            )}

            {/* Special Safety Alert (e.g. IFIS, IV push warning) */}
            {hasSpecialSafetyAlert && !isOfficialBoxedWarning && (
              <div className="bg-amber-950/40 border-l-4 border-amber-500 p-3 rounded-r-xl text-xs leading-relaxed text-amber-200 flex gap-2.5 items-start">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-amber-300 uppercase tracking-wide block mb-0.5">
                    Important Clinical Alert:
                  </strong>
                  {monograph.boxedWarning}
                </div>
              </div>
            )}

            {/* Mechanism of Action */}
            <div className="bg-slate-800/40 border border-slate-700/60 p-3 rounded-xl">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
                <Activity className="w-3.5 h-3.5" />
                <span>Mechanism of Action</span>
              </div>
              <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                {monograph.mechanismOfAction}
              </p>
            </div>

            {/* Indications Badges */}
            <div>
              <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-1.5">
                Common Indications
              </p>
              <div className="flex flex-wrap gap-1.5">
                {monograph.commonIndications.map((ind, i) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60 font-medium"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </div>

            {/* Contraindications */}
            {monograph.contraindications.length > 0 && (
              <div className="bg-rose-950/20 border border-rose-900/40 p-2.5 rounded-xl">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-400 mb-1">
                  <Ban className="w-3.5 h-3.5" />
                  <span>Contraindications</span>
                </div>
                <ul className="list-disc list-inside text-xs text-rose-200 space-y-0.5">
                  {monograph.contraindications.map((contra, i) => (
                    <li key={i} className="leading-snug">{contra}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Clinical Pearls & Critical Interactions */}
            <div className="bg-amber-950/20 border border-amber-900/40 p-2.5 rounded-xl">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Key Interactions & Clinical Pearls</span>
              </div>
              <ul className="list-disc list-inside text-xs text-amber-200/90 space-y-1">
                {monograph.clinicalPearls.map((pearl, i) => (
                  <li key={i} className="leading-snug">{pearl}</li>
                ))}
                {monograph.keyInteractions.map((inter, i) => (
                  <li key={`inter-${i}`} className="leading-snug">
                    <span className="font-semibold text-amber-300">Interaction:</span> {inter}
                  </li>
                ))}
              </ul>
            </div>

            {/* Adverse Effects & Dosage Forms */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-400 pt-1 border-t border-slate-800">
              <div>
                <strong className="text-slate-300 block mb-0.5">Adverse Effects:</strong>
                <span>{monograph.commonAdverseEffects.join(', ')}</span>
              </div>
              <div>
                <strong className="text-slate-300 block mb-0.5">Dosage Forms:</strong>
                <span>{monograph.dosageForms.join(', ')}</span>
              </div>
            </div>
          </div>

          {/* Bottom Flip Indicator */}
          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span className="text-indigo-400 font-medium flex items-center gap-1.5">
              <RotateCw className="w-3.5 h-3.5" /> Click or Space to flip back
            </span>
            <span className="text-slate-500 font-mono">
              [1] Need Review · [2] Mastered
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
