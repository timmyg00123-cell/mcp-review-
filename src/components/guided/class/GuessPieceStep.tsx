import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Eye, HelpCircle, XCircle } from 'lucide-react';
import { SmilesCanvas, resolveRenderableSmiles, type CanvasAtomClickInfo, type InteractiveRegion } from '../../SmilesCanvas';
import {
  guessPieceReducer,
  initialGuessState,
  resolveGuessClick,
  type GuessAction,
  type GuessState,
} from '../../../utils/guessPieceReducer';
import { pieceAtomSet, type RDKitModule } from '../../../utils/classLessonValidation';

export type GuessRegion = { id: string; label: string; smarts: string; wrongClickNote?: string };

/**
 * Feedback for a miss: the clicked piece's wrongClickNote + the target's hint, or
 * `That part is scaffold. ${hint}` for an atom that belongs to no piece.
 */
export function guessFeedbackText(
  feedback: NonNullable<GuessState['lastFeedback']>,
  regions: GuessRegion[],
  hint: string,
): string {
  if (feedback.kind === 'scaffold') return `That part is scaffold. ${hint}`;
  const note = regions.find((r) => r.id === feedback.pieceId)?.wrongClickNote?.trim();
  return note ? `${note} ${hint}` : `That part is scaffold. ${hint}`;
}

/**
 * Whether the target SMARTS is confirmed on the rendered molecule:
 * 'pending' until RDKit is loaded, then 'matched' or 'unmatched'.
 */
export function targetMatchState(
  rdkit: RDKitModule | null | undefined,
  smiles: string,
  smarts: string,
): 'pending' | 'matched' | 'unmatched' {
  if (!rdkit) return 'pending';
  if (!smiles.trim() || !smarts.trim()) return 'unmatched';
  const atoms = pieceAtomSet(rdkit, smiles, smarts);
  return atoms && atoms.length > 0 ? 'matched' : 'unmatched';
}

export interface GuessPieceStepProps {
  smiles: string;
  drugName: string;
  regions: GuessRegion[];
  targetId: string;
  question: string;
  hint: string;
  /** Rendered once the step is resolved (correct or revealed). */
  answer: React.ReactNode;
  counter?: { index: number; total: number };
  justShowMe?: boolean;
  onToggleJustShowMe?: (value: boolean) => void;
  /** Start resolved (e.g. the student already answered this step this visit). */
  alreadyResolved?: boolean;
  /** With `alreadyResolved`: the student got it right, so keep saying "Correct". */
  alreadyCorrect?: boolean;
  rdkit?: RDKitModule | null;
  /** RDKit failed to load for good: say so rather than loading forever. */
  rdkitFailed?: boolean;
  /**
   * Structure-free lesson (protein target): there is no structure to click. The step
   * keeps the guess-first pedagogy - question, commit mentally, reveal - without a canvas.
   */
  noStructure?: boolean;
  /**
   * Atoms of the target piece, for fair clicks on shared atoms. When omitted,
   * computed from `rdkit` + the target SMARTS via `pieceAtomSet`.
   */
  targetAtoms?: number[];
  onResolved?: (outcome: 'correct' | 'revealed') => void;
  footer?: React.ReactNode;
}

/**
 * One guess-first step: a question over the unhighlighted structure. Right click -> correct;
 * first miss -> feedback + hint; second miss -> revealed. Only becomes click-to-guess once RDKit
 * confirms the target SMARTS matches the rendered molecule; until then (or if it never matches)
 * a "Reveal" button keeps the student from getting stuck.
 */
export const GuessPieceStep: React.FC<GuessPieceStepProps> = ({
  smiles,
  drugName,
  regions,
  targetId,
  question,
  hint,
  answer,
  counter,
  justShowMe = false,
  onToggleJustShowMe,
  alreadyResolved = false,
  alreadyCorrect = false,
  rdkit,
  rdkitFailed = false,
  noStructure = false,
  targetAtoms: targetAtomsProp,
  onResolved,
  footer,
}) => {
  const [state, setState] = useState<GuessState>(() =>
    alreadyResolved
      ? { status: alreadyCorrect ? 'correct' : 'revealed', misses: 0 }
      : // Guessable by default for markup; clicks only count once RDKit confirms a match.
        initialGuessState({ justShowMe, smartsMatched: true }),
  );
  const dispatch = (action: GuessAction) => setState((s) => guessPieceReducer(s, action, targetId));

  const resolved = state.status === 'correct' || state.status === 'revealed';
  const renderSmiles = useMemo(() => resolveRenderableSmiles(smiles), [smiles]);
  const target = regions.find((r) => r.id === targetId);
  const match = useMemo(
    () => targetMatchState(rdkit, renderSmiles, target?.smarts ?? ''),
    [rdkit, renderSmiles, target?.smarts],
  );
  const guessable = match === 'matched';

  // Target atom set for fair shared-atom clicks: an explicit prop wins,
  // otherwise derive it the same way validation/generator do.
  const targetAtoms = useMemo<number[]>(() => {
    if (targetAtomsProp) return targetAtomsProp;
    if (!rdkit || !target?.smarts) return [];
    return pieceAtomSet(rdkit, renderSmiles, target.smarts) ?? [];
  }, [targetAtomsProp, rdkit, renderSmiles, target?.smarts]);

  // Turning "Just show me" on mid-step reveals the current step.
  useEffect(() => {
    if (justShowMe && !resolved) dispatch({ type: 'reveal' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [justShowMe]);

  const reported = useRef(alreadyResolved);
  useEffect(() => {
    if (!resolved || reported.current) return;
    reported.current = true;
    onResolved?.(state.status === 'correct' ? 'correct' : 'revealed');
  }, [resolved, state.status, onResolved]);

  const interactiveRegions: InteractiveRegion[] = useMemo(
    () =>
      regions
        .filter((r) => r.smarts.trim())
        .map((r) => ({
          id: r.id,
          label: r.label,
          smarts: r.smarts,
          color: r.id === targetId ? '#10b981' : '#94a3b8',
          preserveSmarts: true,
        })),
    [regions, targetId],
  );

  // SmilesCanvas fires onAtomClick alongside onRegionClick on every click path
  // (direct hit, nearest atom, hotspot), so this single handler covers all of
  // them without double-dispatching.
  const handleAtomClick = (info: CanvasAtomClickInfo) => {
    if (!guessable || resolved) return;
    dispatch(resolveGuessClick(info, targetId, targetAtoms));
  };

  const feedback =
    state.lastFeedback && state.status !== 'correct'
      ? guessFeedbackText(state.lastFeedback, regions, hint)
      : null;

  return (
    <div className="flex flex-col gap-3">
      {(counter || onToggleJustShowMe) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {counter ? (
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              piece {counter.index + 1} of {counter.total}
            </span>
          ) : (
            <span />
          )}
          {onToggleJustShowMe && (
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={justShowMe}
                onChange={(e) => onToggleJustShowMe(e.target.checked)}
                className="h-3.5 w-3.5 accent-indigo-600"
              />
              <span>Just show me</span>
            </label>
          )}
        </div>
      )}

      <p className="flex items-start gap-2 rounded-xl bg-indigo-50/70 p-3 text-sm font-medium text-indigo-950 dark:bg-indigo-950/30 dark:text-indigo-100">
        <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-300" />
        <span>
          {question}
          {!resolved && guessable && <span className="text-indigo-700/80 dark:text-indigo-300/80"> (click the structure)</span>}
          {!resolved && noStructure && <span className="text-indigo-700/80 dark:text-indigo-300/80"> — answer it in your head, then reveal</span>}
        </span>
      </p>

      {!noStructure && (
        <div className="flex justify-center overflow-x-auto rounded-xl border border-slate-100 bg-white p-2 dark:border-slate-800 dark:bg-slate-950">
          <SmilesCanvas
            smiles={smiles}
            width={340}
            height={220}
            altText={drugName}
            interactiveRegions={interactiveRegions}
            activeRegionIds={resolved ? [targetId] : []}
            onAtomClick={handleAtomClick}
          />
        </div>
      )}

      {feedback && (
        <p className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </p>
      )}

      {!resolved && !guessable && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            {noStructure
              ? 'There is no structure to click for this class — its target and its drug are proteins, so commit to an answer and reveal it.'
              : match === 'pending' && !rdkitFailed
              ? 'Loading the structure so you can click it…'
              : match === 'pending'
                ? "The structure viewer couldn't load — use Reveal to read this piece"
                : 'This part cannot be located on the drawn structure, so reveal it instead.'}
          </span>
          <button
            type="button"
            onClick={() => dispatch({ type: 'reveal' })}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Reveal</span>
          </button>
        </div>
      )}

      {resolved && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-sm text-emerald-950 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-emerald-100">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            <span>{state.status === 'correct' ? 'Correct' : 'Answer'}</span>
          </p>
          <div className="mt-1.5">{answer}</div>
        </div>
      )}

      {footer}
    </div>
  );
};
