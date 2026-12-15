import React from 'react';
import type { ClassTransferCheck } from '../../../types/classLesson';
import type { RDKitModule } from '../../../utils/classLessonValidation';
import { markTransferDone } from '../../../utils/guidedProgressStorage';
import { GuessPieceStep } from './GuessPieceStep';

export interface TransferCheckStepProps {
  classId: string;
  check: ClassTransferCheck;
  rdkit?: RDKitModule | null;
  rdkitFailed?: boolean;
  /** Start resolved (the transfer was already done on an earlier visit). */
  alreadyResolved?: boolean;
  /** The earlier answer was a correct click, not a reveal. */
  alreadyCorrect?: boolean;
  /** Structure-free lesson (protein target): no canvas, reveal-only flow. */
  structureFree?: boolean;
  onProgress?: () => void;
}

const ANSWER_ID = 'transfer-answer';

/** Section 5: the same guess/hint/reveal mechanics on a class member not walked through. */
export const TransferCheckStep: React.FC<TransferCheckStepProps> = ({
  classId,
  check,
  rdkit,
  rdkitFailed = false,
  alreadyResolved = false,
  alreadyCorrect = false,
  structureFree = false,
  onProgress,
}) => {
  const regions = [{ id: ANSWER_ID, label: check.name, smarts: check.answerSmarts }];
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{check.name}</p>
      <GuessPieceStep
        key={`${classId}:${check.drugKey}:${alreadyResolved ? 'done' : 'todo'}`}
        smiles={check.smiles}
        drugName={check.name}
        regions={regions}
        targetId={ANSWER_ID}
        question={check.prompt}
        hint={check.hint}
        rdkit={rdkit}
        rdkitFailed={rdkitFailed}
        noStructure={structureFree}
        alreadyResolved={alreadyResolved}
        alreadyCorrect={alreadyCorrect}
        onResolved={(outcome) => {
          markTransferDone(classId, outcome);
          onProgress?.();
        }}
        answer={<p>{check.explanation}</p>}
      />
    </div>
  );
};
