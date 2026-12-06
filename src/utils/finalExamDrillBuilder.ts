import {
  FINAL_EXAM_SLIDE_METADATA,
  getDefaultFinalExamModule,
  type FinalExamSlideMeta,
} from '../data/finalExamReviewModule';
import type {
  AntiplateletQuestion,
  ChemicalStructure,
  MatchingTarget,
  ReviewModule,
  ReviewPage,
} from '../types/reviewModule';

export type DrillExamScope = 'all' | 'exam_1' | 'exam_2' | 'exam_3' | 'exam_4';
export type DrillInteractionMode = 'recall' | 'quick-check';

export interface FinalExamDrillQuickCheck {
  kind: 'matching' | 'sub-statements' | 'ranking' | 'mcq';
  prompt: string;
  question: AntiplateletQuestion;
}

export interface FinalExamDrillCard {
  id: string;
  slideNumber: number;
  title: string;
  subtitle: string;
  category: string;
  examScope: Exclude<DrillExamScope, 'all'>;
  hasPrototype: boolean;
  prototypeNames: string[];
  structures: ChemicalStructure[];
  diagramUrl?: string;
  promptHighlights: string[];
  recallSummary: string[];
  quickCheck: FinalExamDrillQuickCheck;
}

function collectSlideStructures(page: ReviewPage): ChemicalStructure[] {
  const seen = new Set<string>();
  const collected: ChemicalStructure[] = [];

  const pushUnique = (list?: ChemicalStructure[]) => {
    if (!list) return;
    for (const struct of list) {
      if (!struct?.id || seen.has(struct.id)) continue;
      seen.add(struct.id);
      collected.push(struct);
    }
  };

  for (const section of page.sections) {
    pushUnique(section.local_structures);
    pushUnique(section.structures);
  }

  if (collected.length === 0) {
    for (const section of page.sections) {
      for (const question of section.questions) {
        pushUnique(question.structuresDisplayed);
      }
    }
  }

  return collected;
}

function formatRecallBullet(structure: ChemicalStructure): string {
  const label = structure.document_label || structure.id;
  const brand = structure.tradeName || structure.brandNames?.[0];
  const nameWithBrand = brand ? `${structure.name} (${brand})` : structure.name;
  const details = [
    structure.chemicalClass,
    structure.drug_state,
    structure.sarNotes || structure.moa_summary,
  ].filter((part): part is string => Boolean(part && part.trim().length > 0));

  return details.length > 0
    ? `[${label}] ${nameWithBrand} — ${details.join(' · ')}`
    : `[${label}] ${nameWithBrand}`;
}

function buildRecallSummary(
  page: ReviewPage,
  structures: ChemicalStructure[],
  promptHighlights: string[]
): string[] {
  if (structures.length > 0) {
    return structures.map(formatRecallBullet);
  }

  const questionSummaries = page.sections
    .flatMap((s) => s.questions)
    .map((q) => q.highYieldPearl || q.overallExplanation || q.explanation)
    .filter((text): text is string => Boolean(text && text.trim().length > 0));

  if (questionSummaries.length > 0) {
    return Array.from(new Set(questionSummaries));
  }

  return promptHighlights.length > 0
    ? [...promptHighlights]
    : [page.subtitle || page.title || `Slide ${page.pageNumber} summary`];
}

function toQuickCheckKind(
  type: AntiplateletQuestion['type']
): FinalExamDrillQuickCheck['kind'] | null {
  switch (type) {
    case 'matching':
      return 'matching';
    case 'sub-statements':
      return 'sub-statements';
    case 'ranking':
      return 'ranking';
    case 'multiple-choice':
      return 'mcq';
    default:
      return null;
  }
}

function buildFallbackQuickCheck(
  page: ReviewPage,
  category: string,
  structures: ChemicalStructure[],
  promptHighlights: string[]
): FinalExamDrillQuickCheck {
  const title = page.title || page.pageTitle || `Slide ${page.pageNumber}`;
  if (structures.length >= 2) {
    const prompt =
      promptHighlights[0] ||
      `Match each blinded structure on Slide ${page.pageNumber} to its chemical class and mechanism:`;
    const targets: MatchingTarget[] = structures.map((s, idx) => ({
      id: String.fromCharCode(97 + idx),
      label: `${s.chemicalClass}${s.moa_summary ? ` — ${s.moa_summary}` : ''}`,
      acceptedStructureIds: [s.id],
      rationale: formatRecallBullet(s),
    }));
    const question: AntiplateletQuestion = {
      id: 9500 + page.pageNumber,
      questionNumberLabel: `Slide ${page.pageNumber} · Quick Check`,
      title,
      category,
      type: 'matching',
      questionStem: prompt,
      prompt,
      matchingTargets: targets,
      structuresDisplayed: structures,
      overallExplanation: structures.map(formatRecallBullet).join(' | '),
      sourcePageNumber: page.pageNumber,
    };
    return { kind: 'matching', prompt, question };
  }

  const primary = structures[0];
  const prompt =
    promptHighlights[0] ||
    (primary
      ? `Which statement best characterizes the blinded structure on Slide ${page.pageNumber}?`
      : `Which summary statement matches ${title}?`);
  const correctStatement = primary
    ? `${primary.chemicalClass}: ${primary.moa_summary || primary.sarNotes || primary.target}`
    : promptHighlights[0] || title;
  const distractorPool = [
    'Irreversible P2Y12 thienopyridine prodrug requiring two-step hepatic CYP2C19 oxidation',
    'Synthetic sulfated pentasaccharide excreted 100% unchanged renally with Factor Xa-selective ATIII activation',
    'Non-sulfonamide phenoxyacetic acid loop diuretic containing an alpha,beta-unsaturated ketone Michael acceptor',
    'Aryloxypropanolamine beta-1 antagonist containing a blood-esterase-labile methyl ester soft-drug motif',
  ].filter((d) => d !== correctStatement);
  const correctIndex = page.pageNumber % 4;
  const options = distractorPool.slice(0, 3);
  options.splice(correctIndex, 0, correctStatement);

  const question: AntiplateletQuestion = {
    id: 9500 + page.pageNumber,
    questionNumberLabel: `Slide ${page.pageNumber} · Quick Check`,
    title,
    category,
    type: 'multiple-choice',
    questionStem: prompt,
    prompt,
    options,
    correctIndex,
    correctAnswer: options[correctIndex],
    optionExplanations: options.map((opt, idx) =>
      idx === correctIndex
        ? `Correct: ${correctStatement}`
        : `Incorrect: "${opt}" describes a different drug class.`
    ),
    overallExplanation: primary ? formatRecallBullet(primary) : correctStatement,
    structuresDisplayed: structures,
    sourcePageNumber: page.pageNumber,
  };
  return { kind: 'mcq', prompt, question };
}

function selectQuickCheck(
  page: ReviewPage,
  category: string,
  structures: ChemicalStructure[],
  promptHighlights: string[]
): FinalExamDrillQuickCheck {
  const allQuestions = page.sections.flatMap((s) => s.questions);
  for (const question of allQuestions) {
    const kind = toQuickCheckKind(question.type);
    if (!kind) continue;

    const prompt =
      question.questionStem ||
      question.prompt ||
      question.title ||
      promptHighlights[0] ||
      `Slide ${page.pageNumber} Quick Check`;
    const normalizedQuestion: AntiplateletQuestion =
      kind === 'matching' &&
      (!question.structuresDisplayed || question.structuresDisplayed.length === 0) &&
      structures.length > 0
        ? { ...question, structuresDisplayed: structures }
        : question;

    return {
      kind,
      prompt,
      question: normalizedQuestion,
    };
  }

  return buildFallbackQuickCheck(page, category, structures, promptHighlights);
}

function normalizeExamScope(
  sourceExamId: FinalExamSlideMeta['sourceExamId'] | undefined
): Exclude<DrillExamScope, 'all'> {
  if (
    sourceExamId === 'exam_1' ||
    sourceExamId === 'exam_2' ||
    sourceExamId === 'exam_3' ||
    sourceExamId === 'exam_4'
  ) {
    return sourceExamId;
  }
  return 'exam_1';
}

/**
 * Builds 38 blind-drill cards covering Final Exam slides 2 through 39
 * (skipping Slide 1 course blueprint/index).
 */
export function buildFinalExamDrillCards(mod?: ReviewModule): FinalExamDrillCard[] {
  const reviewModule = mod ?? getDefaultFinalExamModule();
  const metaBySlide = new Map<number, FinalExamSlideMeta>(
    FINAL_EXAM_SLIDE_METADATA.map((meta) => [meta.slideNumber, meta])
  );

  return reviewModule.pages
    .filter((page) => page.pageNumber >= 2)
    .map((page) => {
      const meta = metaBySlide.get(page.pageNumber);
      const structures = collectSlideStructures(page);
      const allQuestions = page.sections.flatMap((s) => s.questions);
      const diagramUrl = allQuestions.find((q) => Boolean(q.diagramUrl))?.diagramUrl;
      const category =
        meta?.category ||
        allQuestions.find((q) => Boolean(q.category))?.category ||
        'Cumulative Review';
      const title = page.title || page.pageTitle || `Slide ${page.pageNumber}`;
      const subtitle = page.subtitle || category;
      const promptHighlights =
        meta?.pdfPrompts && meta.pdfPrompts.length > 0
          ? [...meta.pdfPrompts]
          : page.sections
              .map((s) => s.block_instructions || s.headerNote)
              .filter((text): text is string => Boolean(text && text.trim().length > 0));
      const finalHighlights =
        promptHighlights.length > 0 ? promptHighlights : [subtitle || title];
      const recallSummary = buildRecallSummary(page, structures, finalHighlights);
      const quickCheck = selectQuickCheck(page, category, structures, finalHighlights);

      return {
        id: `final_slide_${page.pageNumber}`,
        slideNumber: page.pageNumber,
        title,
        subtitle,
        category,
        examScope: normalizeExamScope(meta?.sourceExamId),
        hasPrototype: meta?.hasPrototype ?? false,
        prototypeNames: meta?.prototypeNames ? [...meta.prototypeNames] : [],
        structures,
        ...(diagramUrl ? { diagramUrl } : {}),
        promptHighlights: finalHighlights,
        recallSummary,
        quickCheck,
      };
    });
}

/**
 * Filters blind-drill cards by exam scope, prototype status, and missed-card tracking.
 */
export function filterFinalExamDrillCards(
  cards: FinalExamDrillCard[],
  opts: {
    scope: DrillExamScope;
    prototypesOnly: boolean;
    missedOnly: boolean;
    missedIds: Set<string>;
  }
): FinalExamDrillCard[] {
  return cards.filter((card) => {
    if (opts.scope !== 'all' && card.examScope !== opts.scope) {
      return false;
    }
    if (opts.prototypesOnly && !card.hasPrototype) {
      return false;
    }
    if (opts.missedOnly && !opts.missedIds.has(card.id)) {
      return false;
    }
    return true;
  });
}
