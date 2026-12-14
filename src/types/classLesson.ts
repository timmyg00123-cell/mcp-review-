import type { GuidedChapterBlock, TargetInteractionType } from './guidedLesson';

export interface PharmacophorePiece {
  id: string;
  label: string;
  roleType: 'PD' | 'PK' | 'PRODRUG' | 'TOXICITY' | 'CORE';
  smarts: string; // must match the prototype
  question: string; // guess prompt, tied to the goal
  hint: string;
  wrongClickNote: string; // shown when another piece's group is clicked
  explanation: string; // what it does
  whyItMustBeThere: string;
  bindingTheory?: {
    interactionType: TargetInteractionType;
    partner: string;
    theory: string;
    keyNumber?: string;
    breaksIf: string;
  };
}

export interface ClassTransferCheck {
  drugKey: string;
  name: string;
  smiles: string;
  prompt: string;
  answerSmarts: string;
  explanation: string;
  hint: string;
}

export interface ClassLesson {
  classId: string; // e.g. 'beta_blockers'
  title: string;
  status: 'authored' | 'generated';
  reviewStatus?: 'draft' | 'user-verified';
  /**
   * The target and prototype are macromolecules (recombinant proteins): there is no
   * structure to draw or click. Pieces are taught as reveal-only steps over the
   * domain architecture; `prototype.smiles` and piece SMARTS are empty by design;
   * bindingTheory and the transfer `answerSmarts` are optional for such lessons.
   */
  structureFree?: boolean;
  goal: { target: string; intendedEffect: string; problemSolved: string };
  prototype: { drugKey: string; name: string; smiles: string; cid?: number; pharmacophoreSummary: string };
  pieces: PharmacophorePiece[]; // ordered PD -> PK -> TOX/PRODRUG
  relatives: Array<{
    drugKey: string;
    name: string;
    smiles: string;
    changedSmarts?: string;
    whatChanged: string;
    whatItBuys: string;
    /**
     * Set by module assembly, never by an author: a drug the module teaches in
     * this class that the authored lesson has no write-up for yet. The UI marks
     * it so the gap is visible instead of the drug silently disappearing.
     */
    notYetWrittenUp?: boolean;
  }>;
  transferCheck?: ClassTransferCheck;
  extraBlocks?: GuidedChapterBlock[];
  flaggedClaims?: string[]; // claims the author is unsure of, for user review
  alsoSee?: string[]; // cross-links to other classIds
}

/** Module-specific angle on a shared class lesson. Never mutates the shared lesson. */
export interface ModuleClassFocus {
  focusNote: string; // "In this module" banner shown above the Goal
  pieceOrder?: string[]; // piece ids to bring forward
  pieceOverrides?: Record<string, { question?: string; hint?: string }>;
  extraPieces?: PharmacophorePiece[]; // module-only pieces
  transferCheckOverride?: ClassTransferCheck;
}

export type ClassMeta = { classId: string; title: string };

export type ComparisonSection = {
  id: string;
  afterClassIds: string[];
  blocks: GuidedChapterBlock[];
};

export type ModuleIntro = {
  moduleId: string;
  clinicalProblem: string;
  whyTheseClasses: string;
  extraClassIds?: string[];
  comparisonSections?: ComparisonSection[];
};

export type AssembledClassChapter = {
  lesson: ClassLesson;
  moduleDrugKeys: string[];
  focus?: ModuleClassFocus;
  modulePieceIds: string[];
};

export type AssembledModuleLesson = {
  moduleId: string;
  title: string;
  intro?: ModuleIntro;
  fallbackDescription: string;
  items: Array<
    | { kind: 'class'; chapter: AssembledClassChapter }
    | { kind: 'comparison'; section: ComparisonSection }
  >;
};
