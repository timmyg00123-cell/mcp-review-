export interface GuidedModuleLesson {
  moduleId: string;
  title: string;
  subtitle: string;
  authorNote?: string;
  cascadeIntro: {
    clinicalProblem: string;
    pathophysiologySummary: string;
    stages: CascadeStage[];
  };
  chapters: GuidedChapter[];
}

export interface CascadeStage {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  consequences: string[];
  targetChapterIds: string[];
}

export interface GuidedChapter {
  id: string;
  title: string;
  drugClassLabel: string;
  learningGoal: string;
  depthMode: 'full-sar' | 'concise-single-drug' | 'contrast-pair';
  addressedStageIds: string[];
  cascadeAnchorNote: string;
  prototypeDrugIds: string[];
  moaMechanismSummary: string;
  clinicalTakeaways: string[];
  blocks: GuidedChapterBlock[];
}

export type GuidedChapterBlock =
  | MoietyRoleBlock
  | PerturbationLabBlock
  | ContrastCheckBlock
  | RadialMapBlock
  | ComparisonTableBlock;

export interface ComparisonTableColumn {
  key: string;
  label: string;
  unit?: string;
  emphasis?: 'exam' | 'default';
}

export interface ComparisonTableCell {
  value: string;
  tone?: 'exam' | 'positive' | 'warning' | 'negative' | 'neutral';
  structureReason?: string;
}

export interface ComparisonTableRow {
  id: string;
  drugName: string;
  tradeName?: string;
  linkedId?: string;
  isPrototype?: boolean;
  cells: Record<string, ComparisonTableCell>;
}

export interface ClassComparisonTableData {
  title?: string;
  caption?: string;
  columns: ComparisonTableColumn[];
  rows: ComparisonTableRow[];
}

export interface ComparisonTableBlock {
  type: 'comparison-table';
  id: string;
  title: string;
  caption?: string;
  columns: ComparisonTableColumn[];
  rows: ComparisonTableRow[];
  takeaway?: string;
}

export type TargetInteractionType =
  | 'hydrogen-bond'
  | 'ionic'
  | 'hydrophobic'
  | 'pi-stacking'
  | 'covalent'
  | 'coordination'
  | 'steric-mimic';

export interface MoietyTargetInteraction {
  type: TargetInteractionType;
  partnerLabel: string;
  ionizationState?: string;
  mechanismSummary: string;
  examTrap?: string;
}

export interface MoietyRoleBlock {
  type: 'moiety-role';
  id: string;
  title: string;
  drugName: string;
  smiles: string;
  molBlock?: string;
  cid?: number;
  preserveCounterion?: boolean;
  moieties: Array<{
    id: string;
    label: string;
    roleType: 'PD' | 'PK' | 'PRODRUG' | 'TOXICITY' | 'CORE';
    colorHex: string;
    smarts?: string;
    summary: string;
    clinicalImpact: string;
    exampleDrugs?: string[];
    whyItMatters?: string;
    vsPrototype?: {
      prototypeName: string;
      difference: string;
    };
    targetInteraction?: MoietyTargetInteraction;
    preserveSmarts?: boolean;
    isConceptual?: boolean;
  }>;
}

export interface PerturbationLabBlock {
  type: 'perturbation-lab';
  id: string;
  title: string;
  prompt: string;
  baselineStateId: string;
  states: Array<{
    id: string;
    label: string;
    badge?: string;
    category: 'structural' | 'salt-form' | 'physiological';
    smiles: string;
    highlightSmarts?: string;
    highlightColor?: string;
    preserveCounterion?: boolean;
    metrics: Array<{
      label: string;
      value: string;
      tone: 'positive' | 'warning' | 'negative' | 'neutral';
    }>;
    explanation: string;
  }>;
  comparisonTable?: ClassComparisonTableData;
}

export interface ContrastCheckBlock {
  type: 'contrast-check';
  id: string;
  title: string;
  mode: 'trap-picker' | 'tradeoff-matrix';
  questionOrPrompt: string;
  items: Array<{
    id: string;
    title: string;
    subtitle?: string;
    smiles?: string;
    highlightSmarts?: string;
    highlightColor?: string;
    verdictLabel: string;
    isTargetMatch?: boolean;
    rationale: string;
    attributes?: Array<{ label: string; value: string }>;
  }>;
  revealTakeaway: string;
}

export interface RadialMapBlock {
  type: 'radial-map';
  id: string;
  title: string;
  centerLabel: string;
  centerSmiles: string;
  centerRole: string;
  branches: Array<{
    id: string;
    arrowLabel: string;
    targetName: string;
    targetSmiles: string;
    highlightSmarts?: string;
    highlightColor?: string;
    effectSummary: string;
  }>;
  comparisonTable?: ClassComparisonTableData;
}
