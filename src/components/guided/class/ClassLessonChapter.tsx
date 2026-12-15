import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Sparkles } from 'lucide-react';
import type { AssembledClassChapter } from '../../../types/classLesson';
import type { GuidedChapterBlock } from '../../../types/guidedLesson';
import type { RDKitModule } from '../../../utils/classLessonValidation';
import {
  clearClassProgress,
  loadClassProgress,
  loadCorrectPieceIds,
  loadJustShowMe,
  loadModuleFocusProgress,
  markPieceRevealed,
  saveJustShowMe,
  type PieceOutcome,
} from '../../../utils/guidedProgressStorage';
import { CLASS_META } from '../../../data/classLessons/drugClassMap';
import { SmilesCanvas } from '../../SmilesCanvas';
import { GoalPanel } from './GoalPanel';
import { GuessPieceStep } from './GuessPieceStep';
import { BindingTheoryPanel } from './BindingTheoryPanel';
import { RelativesPanel } from './RelativesPanel';
import { TransferCheckStep } from './TransferCheckStep';

export interface ClassLessonChapterProps {
  chapter: AssembledClassChapter;
  moduleId: string;
  /** Loaded RDKit; until present, guess steps stay reveal-able rather than click-to-guess. */
  rdkit?: RDKitModule | null;
  /** RDKit failed to load; guess steps say so and offer Reveal. */
  rdkitFailed?: boolean;
  /** Called after progress is written (piece revealed / transfer done). */
  onProgress?: () => void;
  /** Selects another class chapter in this module (for "Also see" links). */
  onSelectClass?: (classId: string) => void;
  /** Class ids present in the module; "Also see" links are only clickable for these. */
  availableClassIds?: string[];
  /** Renders legacy block types (extraBlocks). */
  renderBlock?: (block: GuidedChapterBlock) => React.ReactNode;
}

const Section: React.FC<{ n: number; title: string; children: React.ReactNode }> = ({ n, title, children }) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
    <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
      {n} · {title}
    </h3>
    <div className="mt-3">{children}</div>
  </section>
);

/** One shared class lesson: Goal → Prototype → Why this shape → Relatives → Transfer → extra blocks. */
export const ClassLessonChapter: React.FC<ClassLessonChapterProps> = ({
  chapter,
  moduleId,
  rdkit,
  rdkitFailed = false,
  onProgress,
  onSelectClass,
  availableClassIds,
  renderBlock,
}) => {
  const { lesson, focus, moduleDrugKeys, modulePieceIds } = chapter;
  const pieces = lesson.pieces;
  const [pieceIndex, setPieceIndex] = useState(0);
  const [justShowMe, setJustShowMe] = useState<boolean>(() => loadJustShowMe());
  // Revisit behaviour: seed from saved progress on mount (shared pieces plus
  // this module's focus pieces), so a returning student sees prior answers.
  const [resolvedIds, setResolvedIds] = useState<string[]>(() => {
    const shared = loadClassProgress(lesson.classId).revealedPieceIds;
    const moduleFocus = loadModuleFocusProgress(moduleId, lesson.classId);
    return Array.from(new Set([...shared, ...moduleFocus]));
  });
  const [correctIds, setCorrectIds] = useState<string[]>(() => loadCorrectPieceIds(moduleId, lesson.classId));
  const [transferResolved, setTransferResolved] = useState<boolean>(
    () => loadClassProgress(lesson.classId).transferDone,
  );
  const [transferCorrect, setTransferCorrect] = useState<boolean>(
    () => loadClassProgress(lesson.classId).transferCorrect === true,
  );
  const [practiceMode, setPracticeMode] = useState(false);
  // Bumped on every "Practice again" so mounted guess steps remount fresh
  // (their internal state is seeded only on mount, from `alreadyResolved`).
  const [practiceEpoch, setPracticeEpoch] = useState(0);

  const index = Math.min(pieceIndex, Math.max(pieces.length - 1, 0));
  const piece = pieces[index];

  const toggleJustShowMe = (v: boolean) => {
    setJustShowMe(v);
    saveJustShowMe(v);
  };

  const handlePieceResolved = (pieceId: string, outcome: PieceOutcome) => {
    markPieceRevealed(lesson.classId, pieceId, modulePieceIds.includes(pieceId) ? moduleId : undefined, outcome);
    if (outcome === 'correct') setCorrectIds((ids) => [...ids, pieceId]);
    setResolvedIds((ids) => (ids.includes(pieceId) ? ids : [...ids, pieceId]));
    onProgress?.();
  };

  const handlePracticeAgain = () => {
    clearClassProgress(lesson.classId, moduleId);
    setResolvedIds([]);
    setCorrectIds([]);
    setTransferCorrect(false);
    setTransferResolved(false);
    setPracticeMode(true);
    setPracticeEpoch((epoch) => epoch + 1);
    setPieceIndex(0);
    onProgress?.();
  };

  const regions = pieces.map((p) => ({ id: p.id, label: p.label, smarts: p.smarts, wrongClickNote: p.wrongClickNote }));
  const available = new Set(availableClassIds ?? []);
  const alsoSee = (lesson.alsoSee ?? []).map((id) => ({
    classId: id,
    title: CLASS_META[id]?.title ?? id,
    selectable: available.has(id),
  }));
  const relativesN = piece ? 4 : 3;

  return (
    <div className="flex flex-col gap-5">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 sm:text-2xl">{lesson.title}</h2>
          {lesson.status === 'generated' && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <Sparkles className="h-3 w-3" />
              basic auto-generated lesson
            </span>
          )}
          <button
            type="button"
            onClick={handlePracticeAgain}
            title="Clear saved answers for this chapter and start again"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Practice again</span>
          </button>
        </div>
      </header>

      {focus?.focusNote && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-100">
          <span className="font-semibold">In this module: </span>
          {focus.focusNote}
        </div>
      )}

      <GoalPanel goal={lesson.goal} />

      <Section n={2} title="Prototype">
        <p className="text-sm text-slate-800 dark:text-slate-200">
          <span className="font-semibold">{lesson.prototype.name}</span>
          {lesson.prototype.pharmacophoreSummary && <span>: {lesson.prototype.pharmacophoreSummary}</span>}
        </p>
        {pieces.length === 0 && lesson.prototype.smiles && (
          <div className="mt-3 flex justify-center overflow-x-auto">
            <SmilesCanvas smiles={lesson.prototype.smiles} width={320} height={210} altText={lesson.prototype.name} />
          </div>
        )}
      </Section>

      {piece && (
        <Section n={3} title="Why this shape">
          <GuessPieceStep
            key={`${lesson.classId}:${piece.id}:${practiceMode ? 'practice' : 'review'}:${practiceEpoch}`}
            smiles={lesson.prototype.smiles}
            drugName={lesson.prototype.name}
            regions={regions}
            targetId={piece.id}
            question={piece.question}
            hint={piece.hint}
            counter={{ index, total: pieces.length }}
            justShowMe={justShowMe}
            onToggleJustShowMe={toggleJustShowMe}
            alreadyResolved={resolvedIds.includes(piece.id)}
            alreadyCorrect={correctIds.includes(piece.id)}
            rdkit={rdkit}
            rdkitFailed={rdkitFailed}
            noStructure={lesson.structureFree}
            onResolved={(outcome) => handlePieceResolved(piece.id, outcome)}
            answer={
              <div className="space-y-1.5">
                <p className="font-semibold">{piece.label}</p>
                <p>{piece.explanation}</p>
                <p>
                  <span className="font-semibold">Why it must be there: </span>
                  {piece.whyItMustBeThere}
                </p>
                {piece.bindingTheory && (
                  <BindingTheoryPanel theory={piece.bindingTheory} drugName={lesson.prototype.name} />
                )}
              </div>
            }
            footer={
              pieces.length > 1 && (
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => setPieceIndex(index - 1)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Previous piece</span>
                  </button>
                  <button
                    type="button"
                    disabled={index >= pieces.length - 1}
                    onClick={() => setPieceIndex(index + 1)}
                    className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
                  >
                    <span>Next piece</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )
            }
          />
        </Section>
      )}

      <Section n={relativesN} title="Relatives">
        <RelativesPanel
          relatives={lesson.relatives}
          moduleDrugKeys={moduleDrugKeys}
          alsoSee={alsoSee}
          onSelectClass={onSelectClass}
        />
      </Section>

      {lesson.transferCheck && (
        <Section n={relativesN + 1} title="Transfer check">
          <TransferCheckStep
            key={`${lesson.classId}:transfer:${practiceEpoch}`}
            classId={lesson.classId}
            check={lesson.transferCheck}
            rdkit={rdkit}
            rdkitFailed={rdkitFailed}
            alreadyResolved={transferResolved}
            alreadyCorrect={transferCorrect}
            structureFree={lesson.structureFree}
            onProgress={onProgress}
          />
        </Section>
      )}

      {renderBlock && (lesson.extraBlocks ?? []).length > 0 && (
        <div className="flex flex-col gap-5">{lesson.extraBlocks!.map((b) => renderBlock(b))}</div>
      )}
    </div>
  );
};
