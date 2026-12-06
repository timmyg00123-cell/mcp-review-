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
import { extractRomanOrShortLabel } from './documentLabel';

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

const DEFAULT_BLIND_IDENTIFY_PROMPT =
  'Identify the displayed structure(s) by label, chemical class, pharmacological class, prototype/prodrug status, and key SAR.';

const BLIND_DRUG_PLACEHOLDER = '[masked]';

export const METABOLITE_AND_COMPARATOR_MASK_TOKENS: readonly string[] = [
  '17-BMP',
  'BDP',
  'prednisolone',
  'Amiodarone',
  'Lidocaine',
  'Dronedarone',
  'EXP3174',
  'Candesartan cilexetil',
  'Candesartan',
  'Canrenone',
  'Progesterone',
  'Norelgestromin',
  'Levonorgestrel',
  'Spironolactone',
  'Fludrocortisone',
  'Fosinoprilat',
  'Enalaprilat',
  'Des-ciclesonide',
  'M1 metabolite',
  'Prednisolone',
  'Cortisol',
  'Cortisone',
  'Diacetolol',
  'Prasugrel',
  'Benazeprilat',
  'Desethylamiodarone',
];

const GENERIC_CHEMICAL_TOKENS = new Set([
  'acetonide',
  'acetate',
  'acid',
  'active',
  'alpha',
  'analog',
  'analogue',
  'base',
  'beta',
  'binding',
  'bromide',
  'carboxylic',
  'chloride',
  'chloro',
  'cilexetil',
  'compound',
  'constituent',
  'core',
  'derivative',
  'diiodo',
  'dinitrate',
  'dipropionate',
  'domain',
  'drug',
  'ester',
  'etexilate',
  'ethinyl',
  'ethynyl',
  'ethyl',
  'fluoro',
  'form',
  'furoate',
  'gamma',
  'group',
  'hydrochloride',
  'hydroxy',
  'iodo',
  'medoxomil',
  'mesylate',
  'methyl',
  'mononitrate',
  'nitro',
  'oral',
  'pentasaccharide',
  'phosphate',
  'potassium',
  'prodrug',
  'propionate',
  'propyl',
  'prototype',
  'salt',
  'sequence',
  'sodium',
  'structure',
  'succinate',
  'sulfate',
  'tablet',
  'tetraiodo',
  'thyronine',
  'triiodo',
  'unfractionated',
]);

function isGenericChemicalToken(rawToken: string): boolean {
  const lower = rawToken.toLowerCase();
  if (GENERIC_CHEMICAL_TOKENS.has(lower)) {
    return true;
  }
  const withoutLocant = lower.replace(
    /^(?:\d+(?:,\d+)*['′]?[-–]?(?:alpha|beta|α|β)?[-–]?|(?:alpha|beta|α|β)[-–]?)+/i,
    ''
  );
  return withoutLocant.length > 0 && GENERIC_CHEMICAL_TOKENS.has(withoutLocant);
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeStructureLabel(structure: ChemicalStructure): string {
  const raw = (structure.document_label || structure.id || '').trim();
  const stripped = raw
    .replace(/^\[?|\s*\]?$/g, '')
    .replace(/^(Structure|Drug|Compound)\s+/i, '')
    .replace(/\s*\(Prototype\)\s*$/i, '')
    .trim();

  if (!stripped || /^prototype$/i.test(raw)) {
    return 'Prototype';
  }
  return stripped;
}

function labelReplacement(structure: ChemicalStructure): string {
  const raw = (structure.document_label || '').trim();
  if (/^Drug\s+[A-Z0-9]+$/i.test(raw)) {
    return raw;
  }
  const clean = normalizeStructureLabel(structure);
  return clean === 'Prototype' ? 'Prototype' : `Structure ${clean}`;
}

export function extractStructureLeakTokens(structure: ChemicalStructure): string[] {
  const tokens = new Set<string>();
  const add = (val?: string) => {
    const trimmed = val?.trim();
    if (trimmed && trimmed.length >= 3) {
      tokens.add(trimmed);
    }
  };

  add(structure.name);
  add(structure.genericName);
  add(structure.tradeName);
  for (const brand of structure.brandNames ?? []) {
    add(brand);
  }

  for (const source of [structure.name, structure.genericName]) {
    if (!source) continue;
    // Strip trailing parentheticals, e.g., "Hydrocortisone (Cortisol)" -> "Hydrocortisone"
    const base = source.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
    add(base);

    // Individual non-generic words (e.g., "Beclomethasone", "Atenolol", "Fluticasone")
    for (const word of base.split(/(?:[\s/]+|,\s+)/)) {
      const cleaned = word.replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, '');
      if (
        cleaned.length >= 5 &&
        !isGenericChemicalToken(cleaned)
      ) {
        tokens.add(cleaned);
      }
    }

    // Extract common abbreviations/aliases inside parentheses (e.g., "(Cortisol)", "(DHT / 5α-DHT)")
    const parenMatches = source.matchAll(/\(([^)]+)\)/g);
    for (const match of parenMatches) {
      for (const part of match[1].split(/(?:[/;]+|,\s+)/)) {
        const cleaned = part.trim();
        if (
          cleaned.length >= 3 &&
          !/^(active form|prototype)$/i.test(cleaned) &&
          !isGenericChemicalToken(cleaned)
        ) {
          tokens.add(cleaned);
        }
      }
    }
  }

  if (
    structure.id === 'heparin_pentasaccharide' ||
    /unfractionated heparin/i.test(structure.genericName || '')
  ) {
    tokens.add('Unfractionated Heparin');
    tokens.add('Heparin');
    tokens.add('UFH');
  }

  return Array.from(tokens).sort((a, b) => b.length - a.length);
}

/**
 * Strips or masks displayed drug names, trade names, parenthetical identity hints,
 * and ranking answer spoilers so pre-reveal prompts never leak structure identities.
 */
export function sanitizeBlindPromptText(
  text: string,
  structures: ChemicalStructure[]
): string {
  if (!text || typeof text !== 'string') {
    return '';
  }

  let sanitized = text
    // Strip ranking order spoilers like "(I > III > II)" or "(D > C > B > A)"
    .replace(/\s*\(\s*(?:[IVX]+|[A-F])\s*[><]\s*(?:[IVX]+|[A-F])(?:\s*[><]\s*(?:[IVX]+|[A-F]))*\s*\)/g, '')
    // Strip "Identify RAAS matrix structures I–VI" name lists after parentheticals
    .trim();

  // First pass: remove parenthetical drug identities directly following a label token
  const allTokens = structures.flatMap((s) =>
    extractStructureLeakTokens(s).map((token) => ({
      token,
      structure: s,
    }))
  );
  allTokens.sort((a, b) => b.token.length - a.token.length);

  const containsDrugToken = (fragment: string): boolean => {
    const lower = fragment.toLowerCase();
    return (
      allTokens.some(({ token }) => {
        const rx = new RegExp(`\\b${escapeRegex(token.toLowerCase())}\\b`, 'i');
        return rx.test(lower);
      }) ||
      METABOLITE_AND_COMPARATOR_MASK_TOKENS.some((token) => {
        const rx = new RegExp(`\\b${escapeRegex(token.toLowerCase())}\\b`, 'i');
        return rx.test(lower);
      })
    );
  };

  // Replace "Drug A (Theophylline)" -> "Drug A", "Structure I (Minoxidil)" -> "Structure I",
  // "I (Aspirin)" -> "I", "Prototype (Hydrocortisone)" -> "Prototype"
  sanitized = sanitized.replace(
    /\b((?:Structure|Drug|Compound)\s+(?:I{1,3}|IV|V|VI|[A-F])|Prototype|I{1,3}|IV|V|VI|[A-F])\s*\(([^)]+)\)/g,
    (fullMatch, labelPart: string, inner: string) => {
      if (containsDrugToken(inner) || /\bprototype\b/i.test(inner)) {
        return labelPart;
      }
      return fullMatch;
    }
  );

  // Replace "<DrugName> (I, Prototype)" or "<DrugName> (Structure I)" or "<DrugName> (Prototype)"
  for (const { token, structure } of allTokens) {
    const replacement = labelReplacement(structure);
    const escaped = escapeRegex(token);
    const withLabelRx = new RegExp(
      `\\b${escaped}\\s*\\((?:Structure\\s+)?(?:I{1,3}|IV|V|VI|[A-F]|Prototype)(?:\\s*,\\s*Prototype)?\\)`,
      'gi'
    );
    sanitized = sanitized.replace(withLabelRx, replacement);
  }

  // Replace any remaining standalone occurrences of drug names / generic / brand / metabolite tokens
  // using an opaque placeholder so Structure <X> matching answers are never leaked or chemistry terms corrupted.
  const standaloneTokens = Array.from(
    new Set([
      ...allTokens.map(({ token }) => token),
      ...METABOLITE_AND_COMPARATOR_MASK_TOKENS,
    ])
  ).sort((a, b) => b.length - a.length);

  for (const token of standaloneTokens) {
    const escaped = escapeRegex(token);
    try {
      const rx = new RegExp(`\\b${escaped}\\b`, 'gi');
      sanitized = sanitized.replace(rx, BLIND_DRUG_PLACEHOLDER);
    } catch {
      sanitized = sanitized.replaceAll(token, BLIND_DRUG_PLACEHOLDER);
    }
  }

  // Clean up duplicate "Prototype (Prototype)" or double spaces / punctuation artifacts
  sanitized = sanitized
    .replace(/\b(Prototype)\s*\(\s*Prototype\s*\)/gi, '$1')
    .replace(/\b(Structure\s+\S+)\s*\(\s*\1\s*\)/gi, '$1')
    .replace(/\[masked\]\s*\(\s*\[masked\]\s*\)/gi, BLIND_DRUG_PLACEHOLDER)
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,.;:?!])/g, '$1')
    .trim();

  return sanitized;
}

function buildBlindPromptHighlights(
  page: ReviewPage,
  meta: FinalExamSlideMeta | undefined,
  structures: ChemicalStructure[],
  fallbackTitle: string
): string[] {
  const sectionInstructions = page.sections
    .map((s) => s.block_instructions || s.headerNote)
    .filter((text): text is string => Boolean(text && text.trim().length > 0))
    .map((text) => sanitizeBlindPromptText(text, structures))
    .filter((text) => text.length > 0);

  if (sectionInstructions.length > 0) {
    return Array.from(new Set(sectionInstructions));
  }

  const checklistRegex = /^(Compare and contrast|Consider|Identify each of the following|Rank)\b/i;
  const pdfPrompts = (meta?.pdfPrompts ?? [])
    .map((prompt) => {
      if (/^Identify\b/i.test(prompt) && !/^Identify each of the following\b/i.test(prompt)) {
        return DEFAULT_BLIND_IDENTIFY_PROMPT;
      }
      if (checklistRegex.test(prompt)) {
        return sanitizeBlindPromptText(prompt, structures);
      }
      return sanitizeBlindPromptText(prompt, structures);
    })
    .filter((text) => text.length > 0);

  if (pdfPrompts.length > 0) {
    return Array.from(new Set(pdfPrompts));
  }

  const sanitizedFallback = sanitizeBlindPromptText(page.subtitle || fallbackTitle, structures);
  return [sanitizedFallback || DEFAULT_BLIND_IDENTIFY_PROMPT];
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
  structures: ChemicalStructure[]
): FinalExamDrillQuickCheck {
  const title = sanitizeBlindPromptText(
    page.title || page.pageTitle || `Slide ${page.pageNumber}`,
    structures
  );

  if (structures.length >= 2) {
    const prompt = `Match each blinded structure on Slide ${page.pageNumber} to its chemical class and mechanism:`;
    const targets: MatchingTarget[] = structures.map((s, idx) => {
      const targetParts = [
        s.chemicalClass,
        s.pharmacologicalClass,
        s.moa_summary,
      ]
        .filter((part): part is string => Boolean(part && part.trim().length > 0))
        .map((part) => sanitizeBlindPromptText(part, structures));

      return {
        id: String.fromCharCode(97 + idx),
        label:
          targetParts.length > 0
            ? targetParts.slice(0, 2).join(' — ')
            : `Structure ${normalizeStructureLabel(s)} classification`,
        acceptedStructureIds: [s.id],
        rationale: formatRecallBullet(s),
      };
    });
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
  const prompt = primary
    ? `Which chemical class and SAR hallmark best characterizes the blinded structure on Slide ${page.pageNumber}?`
    : `Which summary statement best matches Slide ${page.pageNumber} (${category})?`;

  const primaryDetail = [
    primary?.moa_summary,
    primary?.sarNotes,
    primary?.target,
    primary?.pharmacologicalClass,
  ].find((part): part is string => Boolean(part && part.trim().length > 0));

  const rawCorrectStatement = primary
    ? [primary.chemicalClass, primaryDetail]
        .filter((part): part is string => Boolean(part && part.trim().length > 0))
        .join(': ')
    : `${category} — ${title}`;

  const correctStatement =
    sanitizeBlindPromptText(rawCorrectStatement, structures) ||
    `${category} structure profile`;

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
  structures: ChemicalStructure[]
): FinalExamDrillQuickCheck {
  const allQuestions = page.sections.flatMap((s) => s.questions);
  for (const question of allQuestions) {
    const kind = toQuickCheckKind(question.type);
    if (!kind) continue;

    const rawPrompt =
      question.questionStem ||
      question.prompt ||
      question.title ||
      `Slide ${page.pageNumber} Quick Check`;
    const prompt =
      sanitizeBlindPromptText(rawPrompt, structures) ||
      `Evaluate the displayed structure(s) on Slide ${page.pageNumber}:`;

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

  return buildFallbackQuickCheck(page, category, structures);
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
      const promptHighlights = buildBlindPromptHighlights(page, meta, structures, title);
      const recallSummary = buildRecallSummary(page, structures, promptHighlights);
      const quickCheck = selectQuickCheck(page, category, structures);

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
        promptHighlights,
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

function containsStructureLeakToken(text: string, structure: ChemicalStructure): boolean {
  return extractStructureLeakTokens(structure).some((token) => {
    const escaped = escapeRegex(token);
    try {
      return new RegExp(`\\b${escaped}\\b`, 'i').test(text);
    } catch {
      return text.toLowerCase().includes(token.toLowerCase());
    }
  });
}

/**
 * Returns a strictly blind label (e.g. "Structure I", "Drug A", "Prototype")
 * without parenthetical drug identities or leaked tokens.
 */
export function getBlindStructureLabel(
  structure: ChemicalStructure,
  index: number
): string {
  const raw = (structure.document_label || '').trim();
  if (/^prototype$/i.test(raw)) {
    return 'Prototype';
  }
  if (/^(?:Drug|Compound)\s+[A-Z0-9]{1,3}$/i.test(raw)) {
    return raw;
  }

  const withoutParens = raw.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  if (withoutParens && !containsStructureLeakToken(withoutParens, structure)) {
    if (/^(?:Structure|Drug|Compound)\s+/i.test(withoutParens)) {
      return withoutParens;
    }
    if (/^(?:I{1,3}|IV|V|VI{0,3}|IX|X|[A-Z]|[0-9]{1,2})$/i.test(withoutParens)) {
      return `Structure ${withoutParens.toUpperCase()}`;
    }
  }

  const short = extractRomanOrShortLabel(structure, index);
  return `Structure ${short || index + 1}`;
}

/**
 * Produces blinded clones of structures for Quick Match / DocumentQuestionItem
 * so tooltips, vignettes, and lightbox previews never leak identities pre-reveal.
 */
export function buildBlindMatchingStructures(
  structures: ChemicalStructure[]
): ChemicalStructure[] {
  const labelCounts = new Map<string, number>();
  return structures.map((st, idx) => {
    const baseLabel = getBlindStructureLabel(st, idx);
    const seenCount = (labelCounts.get(baseLabel) ?? 0) + 1;
    labelCounts.set(baseLabel, seenCount);
    const uniqueBlindName = seenCount > 1 ? `${baseLabel} #${seenCount}` : baseLabel;

    const clone: ChemicalStructure = {
      ...st,
      name: uniqueBlindName,
      genericName: undefined,
      tradeName: undefined,
      brandNames: undefined,
      cid: undefined,
      pubchemUrl: undefined,
      pngUrl: undefined,
      pubchemAudit: undefined,
      pkPdHighlights: undefined as unknown as ChemicalStructure['pkPdHighlights'],
      keyFunctionalGroups: [],
      properties: undefined,
      clinicalData: undefined,
      chemicalClass: 'Masked until revealed',
      pharmacologicalClass: 'Masked until revealed',
      target: 'Masked until revealed',
      target_receptor: undefined,
      drug_state: undefined,
      moa: undefined,
      moa_summary: undefined,
      sarNotes: '',
      sar_rationale: undefined,
      unique_differentiator: undefined,
      clinicalIndications: undefined,
      majorToxicityOrLimitation: undefined,
      pharmacophores: undefined,
      document_label: baseLabel,
    };
    delete clone.cid;
    delete clone.pubchemUrl;
    delete clone.pngUrl;
    delete clone.pubchemAudit;
    delete clone.properties;
    delete clone.clinicalData;
    delete (clone as unknown as Record<string, unknown>).pubChemUrl;
    delete (clone as unknown as Record<string, unknown>).pkPdHighlights;
    return clone;
  });
}

/**
 * Sanitizes a card's Quick Check question for blind drill mode. When `isRevealed`
 * is false, all prompts, options, explanations, pearls, rationales, and structure
 * metadata are scrubbed of displayed drug names/brand tokens.
 */
export function sanitizeQuickCheckForBlindMode(
  card: FinalExamDrillCard,
  isRevealed: boolean
): {
  question: AntiplateletQuestion;
  sectionStructures: ChemicalStructure[];
} {
  const baseQuestion = card.quickCheck.question;
  const rawMatchingPool =
    baseQuestion.structuresDisplayed && baseQuestion.structuresDisplayed.length > 0
      ? baseQuestion.structuresDisplayed
      : card.structures;

  if (isRevealed) {
    return {
      question: {
        ...baseQuestion,
        diagramUrl: undefined,
        structuresDisplayed: card.quickCheck.kind === 'matching' ? rawMatchingPool : [],
      },
      sectionStructures: card.structures,
    };
  }

  const blindMatchingPool = buildBlindMatchingStructures(rawMatchingPool);
  const blindSectionStructures = buildBlindMatchingStructures(card.structures);

  const sanitizeOptional = (value?: string): string | undefined =>
    value ? sanitizeBlindPromptText(value, card.structures) : value;

  return {
    question: {
      ...baseQuestion,
      title: `Slide ${card.slideNumber} Quick Check`,
      questionStem: card.quickCheck.prompt,
      prompt: card.quickCheck.prompt,
      rankingPrompt: sanitizeOptional(baseQuestion.rankingPrompt),
      diagramUrl: undefined,
      options: baseQuestion.options?.map((opt) => sanitizeBlindPromptText(opt, card.structures)),
      correctAnswer:
        typeof baseQuestion.correctAnswer === 'string'
          ? sanitizeBlindPromptText(baseQuestion.correctAnswer, card.structures)
          : baseQuestion.correctAnswer,
      optionExplanations: baseQuestion.optionExplanations?.map((exp) =>
        sanitizeBlindPromptText(exp, card.structures)
      ),
      overallExplanation: sanitizeOptional(baseQuestion.overallExplanation),
      explanation: sanitizeOptional(baseQuestion.explanation),
      highYieldPearl: sanitizeOptional(baseQuestion.highYieldPearl),
      subStatements: baseQuestion.subStatements?.map((stmt) => ({
        ...stmt,
        statement: sanitizeBlindPromptText(stmt.statement || stmt.text || '', card.structures),
        text: sanitizeOptional(stmt.text),
        rationale: sanitizeOptional(stmt.rationale),
        explanation: sanitizeOptional(stmt.explanation),
      })),
      matchingTargets: baseQuestion.matchingTargets?.map((target) => ({
        ...target,
        label: sanitizeBlindPromptText(target.label, card.structures),
        description: sanitizeOptional(target.description),
        hint: sanitizeOptional(target.hint),
        rationale: sanitizeOptional(target.rationale),
      })),
      rankingItems: baseQuestion.rankingItems?.map((item) => ({
        ...item,
        label: sanitizeBlindPromptText(item.label, card.structures),
        rationale: sanitizeOptional(item.rationale),
      })),
      structuresDisplayed: card.quickCheck.kind === 'matching' ? blindMatchingPool : [],
    },
    sectionStructures: blindSectionStructures,
  };
}

/**
 * Computes the next slide index after clicking "Got It".
 * When `missedOnly` is true, removing a missed card shifts subsequent cards
 * down, so we stay at the current index and only clamp when clearing the last item.
 */
export function getNextIndexAfterGotIt(opts: {
  currentIndex: number;
  currentLength: number;
  missedOnly: boolean;
  wasCardMissed: boolean;
}): number {
  const { currentIndex, currentLength, missedOnly, wasCardMissed } = opts;
  if (missedOnly && wasCardMissed) {
    const remainingLength = Math.max(0, currentLength - 1);
    if (remainingLength === 0) return 0;
    return Math.min(currentIndex, remainingLength - 1);
  }
  if (currentIndex < currentLength - 1) {
    return currentIndex + 1;
  }
  return Math.max(0, currentLength - 1);
}
