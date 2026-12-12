import type { ReviewModule, ChemicalStructure, PharmacophoreGroup } from '../types/reviewModule';
import type {
  GuidedModuleLesson,
  CascadeStage,
  GuidedChapter,
  GuidedChapterBlock,
  MoietyRoleBlock,
  ContrastCheckBlock,
  ComparisonTableBlock,
  ComparisonTableColumn,
  ComparisonTableRow,
} from '../types/guidedLesson';
import {
  getPharmacophoresForStructure,
  hasCuratedPharmacophores,
} from './pharmacophoreData';
import {
  getCorrectedSmarts,
  isBiologicOrMacromolecule,
} from './smartsDictionary';
import {
  findPrototypeContrast,
  type PrototypeContrastEntry,
} from './prototypeContrastRegistry';
import { findTargetInteraction } from './targetInteractionRegistry';

const MOIETY_PALETTE = [
  '#0284c7', // sky-600
  '#16a34a', // green-600
  '#ea580c', // orange-600
  '#9333ea', // purple-600
  '#db2777', // pink-600
  '#0d9488', // teal-600
  '#ca8a04', // yellow-600
  '#dc2626', // red-600
];

const TOXICOPHORE_NAME_RE =
  /(?:toxicophore|structural\s+alert|reactive\s+metabolite|quinone\s+imine|epoxide|hydrazine|michael\s+acceptor)/i;

const TOXICITY_PURPOSE_RE =
  /\b(?:[a-z]*toxic(?:ity|ities|ophore)?|hepatotox\w*|cardiotox\w*|nephrotox\w*|neurotox\w*|teratogen\w*|mutagen\w*|carcinogen\w*|reactive\s+metabolite)\b/gi;

const NEGATING_VERB_RE =
  /\b(?:reduces?|reducing|avoids?|avoiding|prevents?|preventing|minimizes?|minimizing|eliminates?|eliminating|lacks?|lacking|without|no|blocks?|protects?\s+against)\b/i;

export function mapCategoryToRoleType(
  category?: string,
  name?: string,
  purpose?: string
): 'PD' | 'PK' | 'PRODRUG' | 'TOXICITY' | 'CORE' {
  if (name && TOXICOPHORE_NAME_RE.test(name)) {
    return 'TOXICITY';
  }

  if (purpose) {
    TOXICITY_PURPOSE_RE.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = TOXICITY_PURPOSE_RE.exec(purpose)) !== null) {
      const prefix = purpose.slice(0, match.index);
      const lastClauseBreak = Math.max(
        prefix.lastIndexOf('.'),
        prefix.lastIndexOf(';'),
        prefix.lastIndexOf(',')
      );
      const currentClausePrefix = prefix.slice(lastClauseBreak + 1);
      if (!NEGATING_VERB_RE.test(currentClausePrefix)) {
        return 'TOXICITY';
      }
    }
  }

  if (category === 'binding' || category === 'pharmacophore') return 'PD';
  if (
    category === 'pk' ||
    category === 'solubility' ||
    category === 'stability' ||
    category === 'metabolism'
  )
    return 'PK';
  if (category === 'prodrug') return 'PRODRUG';
  return 'CORE';
}

const POSITIONAL_ID_RE = /^(?:[ivxlcdm]+|\d+)$/i;

function isRealDrugSlug(id?: string): boolean {
  if (!id) return false;
  const trimmed = id.trim();
  if (!trimmed) return false;
  return !POSITIONAL_ID_RE.test(trimmed);
}

function normalizeNameForMerge(struct: ChemicalStructure): string {
  const raw = (struct.genericName || struct.name || '').trim().toLowerCase();
  if (!raw) return '';
  return raw.replace(/[^a-z0-9]+/g, '');
}

function getEffectiveSmiles(struct: ChemicalStructure): string {
  return (struct.smiles || struct.canonical_smiles || struct.canonicalSmiles || '').trim();
}

function isChiralSmiles(smiles: string): boolean {
  return /[@/\\]/.test(smiles);
}

function isFreeBaseSmiles(smiles: string): boolean {
  return Boolean(smiles) && !smiles.includes('.');
}

function chooseWinningSmilesAndMolBlock(
  a: ChemicalStructure,
  b: ChemicalStructure
): { smiles: string; pubchemMolBlock?: string } {
  const smilesA = getEffectiveSmiles(a);
  const smilesB = getEffectiveSmiles(b);

  if (!smilesA && !smilesB) {
    return {
      smiles: '',
      pubchemMolBlock: a.pubchemMolBlock || b.pubchemMolBlock,
    };
  }
  if (!smilesA) {
    return { smiles: smilesB, pubchemMolBlock: b.pubchemMolBlock };
  }
  if (!smilesB) {
    return { smiles: smilesA, pubchemMolBlock: a.pubchemMolBlock };
  }

  if (smilesA === smilesB) {
    return {
      smiles: smilesA,
      pubchemMolBlock: a.pubchemMolBlock || b.pubchemMolBlock,
    };
  }

  const chiralA = isChiralSmiles(smilesA);
  const chiralB = isChiralSmiles(smilesB);
  if (chiralA !== chiralB) {
    return chiralB
      ? { smiles: smilesB, pubchemMolBlock: b.pubchemMolBlock }
      : { smiles: smilesA, pubchemMolBlock: a.pubchemMolBlock };
  }

  const freeA = isFreeBaseSmiles(smilesA);
  const freeB = isFreeBaseSmiles(smilesB);
  if (freeA !== freeB) {
    return freeB
      ? { smiles: smilesB, pubchemMolBlock: b.pubchemMolBlock }
      : { smiles: smilesA, pubchemMolBlock: a.pubchemMolBlock };
  }

  if (smilesB.length > smilesA.length) {
    return { smiles: smilesB, pubchemMolBlock: b.pubchemMolBlock };
  }

  return { smiles: smilesA, pubchemMolBlock: a.pubchemMolBlock };
}

function scorePharmacophores(arr?: PharmacophoreGroup[]): [number, number, number] {
  if (!Array.isArray(arr) || arr.length === 0) return [0, 0, 0];
  let smartsCount = 0;
  let purposeCount = 0;
  for (const ph of arr) {
    if (ph.smarts && ph.smarts.trim() && ph.smarts.trim() !== '[*;R]') {
      smartsCount += 1;
    }
    if (ph.purpose && ph.purpose.trim()) {
      purposeCount += 1;
    }
  }
  return [smartsCount, purposeCount, arr.length];
}

function pickBetterPharmacophores(
  a?: PharmacophoreGroup[],
  b?: PharmacophoreGroup[]
): PharmacophoreGroup[] | undefined {
  if (!a || a.length === 0) return b;
  if (!b || b.length === 0) return a;
  const scoreA = scorePharmacophores(a);
  const scoreB = scorePharmacophores(b);
  for (let i = 0; i < 3; i++) {
    if (scoreB[i] > scoreA[i]) return b;
    if (scoreA[i] > scoreB[i]) return a;
  }
  return a;
}

function pickLongerString(a?: string, b?: string): string {
  const trimA = (a || '').trim();
  const trimB = (b || '').trim();
  if (!trimA) return trimB;
  if (!trimB) return trimA;
  return trimB.length > trimA.length ? trimB : trimA;
}

function pickLongerArray<T>(a?: T[], b?: T[]): T[] {
  const arrA = Array.isArray(a) ? a : [];
  const arrB = Array.isArray(b) ? b : [];
  if (arrA.length === 0) return arrB;
  if (arrB.length === 0) return arrA;
  return arrB.length > arrA.length ? arrB : arrA;
}

function mergeStructures(a: ChemicalStructure, b: ChemicalStructure): ChemicalStructure {
  const { smiles, pubchemMolBlock } = chooseWinningSmilesAndMolBlock(a, b);
  const pkA = a.pkPdHighlights || ({} as ChemicalStructure['pkPdHighlights']);
  const pkB = b.pkPdHighlights || ({} as ChemicalStructure['pkPdHighlights']);

  const mergedId = isRealDrugSlug(a.id)
    ? a.id
    : isRealDrugSlug(b.id)
      ? b.id
      : a.id || b.id;

  return {
    ...a,
    ...b,
    id: mergedId,
    name: pickLongerString(a.name, b.name) || a.name || b.name,
    genericName: pickLongerString(a.genericName, b.genericName) || undefined,
    cid: a.cid ?? b.cid,
    smiles,
    pubchemMolBlock,
    pharmacophores: pickBetterPharmacophores(a.pharmacophores, b.pharmacophores),
    keyFunctionalGroups: pickLongerArray(a.keyFunctionalGroups, b.keyFunctionalGroups),
    clinicalIndications: pickLongerArray(a.clinicalIndications, b.clinicalIndications),
    sarNotes: pickLongerString(a.sarNotes, b.sarNotes),
    moa_summary: pickLongerString(a.moa_summary, b.moa_summary) || undefined,
    moa: pickLongerString(a.moa, b.moa) || undefined,
    pharmacologicalClass:
      pickLongerString(a.pharmacologicalClass, b.pharmacologicalClass) ||
      a.pharmacologicalClass ||
      b.pharmacologicalClass,
    structural_differences:
      pickLongerString(a.structural_differences, b.structural_differences) || undefined,
    unique_differentiator:
      pickLongerString(a.unique_differentiator, b.unique_differentiator) || undefined,
    chemicalClass: pickLongerString(a.chemicalClass, b.chemicalClass) || a.chemicalClass || b.chemicalClass,
    target: pickLongerString(a.target, b.target) || a.target || b.target,
    route: pickLongerString(a.route, b.route) || a.route || b.route,
    pkPdHighlights: {
      onset: pickLongerString(pkA.onset, pkB.onset),
      duration: pickLongerString(pkA.duration, pkB.duration),
      halfLife: pickLongerString(pkA.halfLife, pkB.halfLife),
      elimination: pickLongerString(pkA.elimination, pkB.elimination),
      bioactivation: pickLongerString(pkA.bioactivation, pkB.bioactivation) || undefined,
    },
  };
}

export function extractStructures(module: ReviewModule): ChemicalStructure[] {
  const raw: ChemicalStructure[] = [];
  if (Array.isArray(module.structures)) {
    raw.push(...module.structures);
  }
  if (Array.isArray(module.chemicalStructures)) {
    raw.push(...module.chemicalStructures);
  }
  if (Array.isArray(module.pages)) {
    for (const page of module.pages) {
      if (!page?.sections) continue;
      for (const sec of page.sections) {
        if (Array.isArray(sec.structures)) {
          raw.push(...sec.structures);
        }
        if (Array.isArray(sec.local_structures)) {
          raw.push(...sec.local_structures);
        }
      }
    }
  }

  // Map preserving first-seen insertion order
  const mergedMap = new Map<number, ChemicalStructure>();

  for (const candidate of raw) {
    if (!candidate) continue;

    const candId = isRealDrugSlug(candidate.id) ? candidate.id.trim() : '';
    const candCid =
      typeof candidate.cid === 'number' && Number.isFinite(candidate.cid) && candidate.cid > 0
        ? candidate.cid
        : undefined;
    const candNormName = normalizeNameForMerge(candidate);
    const candSmiles = getEffectiveSmiles(candidate);

    let matchKey: number | undefined;

    // 1. Exact id match (when id is a real drug slug)
    if (candId) {
      for (const [key, existing] of mergedMap.entries()) {
        if (isRealDrugSlug(existing.id) && existing.id.trim() === candId) {
          matchKey = key;
          break;
        }
      }
    }

    // 2. Exact numeric cid match (when both entries define cid)
    if (matchKey === undefined && candCid !== undefined) {
      for (const [key, existing] of mergedMap.entries()) {
        if (
          typeof existing.cid === 'number' &&
          Number.isFinite(existing.cid) &&
          existing.cid === candCid
        ) {
          matchKey = key;
          break;
        }
      }
    }

    // 3. Normalized genericName || name match (preserving stereoprefixes)
    if (matchKey === undefined && candNormName) {
      for (const [key, existing] of mergedMap.entries()) {
        const existingNormName = normalizeNameForMerge(existing);
        if (existingNormName && existingNormName === candNormName) {
          matchKey = key;
          break;
        }
      }
    }

    // 4. Normalized smiles match ONLY if at least one entry lacks a name
    if (matchKey === undefined && candSmiles) {
      for (const [key, existing] of mergedMap.entries()) {
        const existingNormName = normalizeNameForMerge(existing);
        if (candNormName && existingNormName) {
          continue; // Never merge two entries with distinct non-empty names by SMILES alone
        }
        const existingSmiles = getEffectiveSmiles(existing);
        if (existingSmiles && existingSmiles === candSmiles) {
          matchKey = key;
          break;
        }
      }
    }

    if (matchKey !== undefined) {
      const existing = mergedMap.get(matchKey)!;
      mergedMap.set(matchKey, mergeStructures(existing, candidate));
    } else {
      mergedMap.set(mergedMap.size, { ...candidate });
    }
  }

  return Array.from(mergedMap.values());
}

const CHEMICAL_STOPWORDS = new Set([
  'ring',
  'rings',
  'group',
  'groups',
  'moiety',
  'moieties',
  'core',
  'scaffold',
  'linker',
  'spacer',
  'substituent',
  'substituents',
  'position',
  'positions',
  'alpha',
  'beta',
  'para',
  'ortho',
  'meta',
  'primary',
  'secondary',
  'tertiary',
  'ester',
  'esters',
  'amide',
  'amides',
  'amine',
  'amines',
  'acid',
  'acids',
  'methyl',
  'ethyl',
  'hydroxyl',
  'carbon',
  'and',
  'for',
  'with',
  'via',
  'the',
  'non',
  'mono',
  'bis',
  // Generic clinical/efficacy/role-nickname terms that cause false attribution
  'efficacy',
  'potent',
  'potency',
  'resistance',
  'hypertension',
  'antihypertensive',
  'diuretic',
  'natriuretic',
  'therapy',
  'therapeutic',
  'clinical',
  'long-term',
  'mediated',
  'reduction',
  'peripheral',
  'vascular',
  'booster',
  'anchor',
  'blocker',
  'inhibitor',
  'agonist',
  'antagonist',
]);

function splitSentencesAbbreviationSafe(text?: string): string[] {
  if (!text || !text.trim()) return [];
  let protectedText = text
    .replace(/\b(vs|approx|ca)\./gi, '$1__DOT__')
    .replace(/\b(e)\.(g)\./gi, '$1__DOT__$2__DOT__')
    .replace(/\b(i)\.(e)\./gi, '$1__DOT__$2__DOT__')
    .replace(/(\d)\.(\d)/g, '$1__DOT__$2');

  return protectedText
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.replace(/__DOT__/g, '.').trim())
    .filter((s) => s.length > 0);
}

function extractMoietyTokens(label: string): Set<string> {
  const tokens = new Set<string>();
  if (!label) return tokens;

  const lower = label.toLowerCase();
  const rawParts = lower.split(/[\s,;/()]+/).filter(Boolean);

  for (const part of rawParts) {
    const clean = part.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
    if (clean.length >= 3 && !CHEMICAL_STOPWORDS.has(clean)) {
      tokens.add(clean);
    }
    if (clean.includes('-')) {
      for (const sub of clean.split('-')) {
        const subClean = sub.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
        if (subClean.length >= 3 && !CHEMICAL_STOPWORDS.has(subClean)) {
          tokens.add(subClean);
        }
      }
    }
  }

  return tokens;
}

function extractSentenceTokens(sentence: string): Set<string> {
  const tokens = new Set<string>();
  const lower = sentence.toLowerCase();
  const rawParts = lower.split(/[\s,;/()]+/).filter(Boolean);
  for (const part of rawParts) {
    const clean = part.replace(/^[^a-z0-9-]+|[^a-z0-9-]+$/g, '');
    if (clean.length >= 3) {
      tokens.add(clean);
      if (clean.includes('-')) {
        for (const sub of clean.split('-')) {
          if (sub.length >= 3) {
            tokens.add(sub);
          }
        }
      }
    }
  }
  return tokens;
}

export interface MoietyAttributionInput {
  id: string;
  label: string;
  roleType: 'PD' | 'PK' | 'PRODRUG' | 'TOXICITY' | 'CORE';
}

export interface MoietyAttributionResult {
  sentencesByMoietyId: Map<string, string[]>;
  pkNoteByMoietyId: Map<string, string>;
}

export function attributeSentencesToMoieties(
  struct: Pick<
    ChemicalStructure,
    'sarNotes' | 'structural_differences' | 'unique_differentiator' | 'pkPdHighlights'
  >,
  moieties: MoietyAttributionInput[]
): MoietyAttributionResult {
  const sentencesByMoietyId = new Map<string, string[]>();
  const pkNoteByMoietyId = new Map<string, string>();

  const rawSentences = [
    ...splitSentencesAbbreviationSafe(struct.sarNotes),
    ...splitSentencesAbbreviationSafe(struct.structural_differences),
    ...splitSentencesAbbreviationSafe(struct.unique_differentiator),
  ];
  const uniqueSentences = Array.from(new Set(rawSentences));

  const moietyTokenList = moieties.map((m) => ({
    id: m.id,
    tokens: extractMoietyTokens(m.label),
  }));

  for (const sentence of uniqueSentences) {
    const sentTokens = extractSentenceTokens(sentence);
    let bestScore = 0;
    let bestIds: string[] = [];

    for (const m of moietyTokenList) {
      if (m.tokens.size === 0) continue;
      let score = 0;
      for (const tok of m.tokens) {
        if (sentTokens.has(tok)) {
          score += 1;
        }
      }
      if (score >= 1) {
        if (score > bestScore) {
          bestScore = score;
          bestIds = [m.id];
        } else if (score === bestScore) {
          bestIds.push(m.id);
        }
      }
    }

    if (bestIds.length === 1) {
      const winnerId = bestIds[0];
      const existing = sentencesByMoietyId.get(winnerId) || [];
      existing.push(sentence);
      sentencesByMoietyId.set(winnerId, existing);
    }
  }

  // PK / Prodrug gating: attach pkPdHighlights at most once per structure
  const pk = struct.pkPdHighlights;
  if (pk) {
    const pkParts: string[] = [];
    if (pk.bioactivation && pk.bioactivation.trim()) {
      pkParts.push(`Bioactivation: ${pk.bioactivation.trim()}`);
    }
    if (pk.halfLife && pk.halfLife.trim()) {
      pkParts.push(`Half-life: ${pk.halfLife.trim()}`);
    }
    if (pk.elimination && pk.elimination.trim()) {
      pkParts.push(`Elimination: ${pk.elimination.trim()}`);
    }

    if (pkParts.length > 0) {
      const pkNote = pkParts.join('; ');
      const candidates = moieties.filter(
        (m) =>
          (m.roleType === 'PK' || m.roleType === 'PRODRUG') &&
          (sentencesByMoietyId.get(m.id)?.length ?? 0) === 0
      );
      const preferred =
        (pk.bioactivation && pk.bioactivation.trim()
          ? candidates.find((m) => m.roleType === 'PRODRUG')
          : undefined) || candidates[0];
      if (preferred) {
        pkNoteByMoietyId.set(preferred.id, pkNote);
      }
    }
  }

  return { sentencesByMoietyId, pkNoteByMoietyId };
}

export function findMoietyContrast(
  entry: PrototypeContrastEntry | undefined,
  phId: string,
  phName: string
): { whyItMatters: string; difference?: string } | undefined {
  if (!entry?.moietyContrasts) return undefined;
  if (entry.moietyContrasts[phId]) return entry.moietyContrasts[phId];

  const normId = phId.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  const normName = phName.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  for (const [key, val] of Object.entries(entry.moietyContrasts)) {
    const suffix = key.replace(/^[a-z]+_/, '');
    if (
      (suffix && normId.includes(suffix)) ||
      (suffix && normName.includes(suffix))
    ) {
      return val;
    }
  }
  return undefined;
}

function resolveMoietySmarts(
  struct: ChemicalStructure,
  ph: PharmacophoreGroup,
  isCurated: boolean,
  isBiologic: boolean
): { smarts?: string; preserveSmarts: boolean; isConceptual: boolean } {
  if (isBiologic) {
    return { smarts: undefined, preserveSmarts: false, isConceptual: true };
  }

  const dictSmarts = getCorrectedSmarts(ph.name, '');
  const phSmarts = (ph.smarts || '').trim();
  const structSmiles = getEffectiveSmiles(struct);

  if (isCurated && phSmarts) {
    return { smarts: phSmarts, preserveSmarts: true, isConceptual: false };
  }

  if (dictSmarts) {
    return { smarts: dictSmarts, preserveSmarts: false, isConceptual: false };
  }

  if (phSmarts && phSmarts !== '[*;R]' && phSmarts !== structSmiles) {
    return { smarts: phSmarts, preserveSmarts: false, isConceptual: false };
  }

  return { smarts: undefined, preserveSmarts: false, isConceptual: true };
}

function truncateClause(raw: string, maxLen = 60): string {
  const firstClause = raw.split(/[;\n]/)[0].trim();
  if (firstClause.length <= maxLen) return firstClause;
  return `${firstClause.slice(0, maxLen - 3).trimEnd()}...`;
}

function isPopulatedValue(val?: string): boolean {
  if (!val) return false;
  const trimmed = val.trim();
  return Boolean(trimmed && trimmed !== '—' && trimmed !== '-' && !/^n\/a$/i.test(trimmed));
}

const COMPARISON_COLUMNS: Array<{ key: 'route' | 'onset' | 'duration' | 'halfLife' | 'elimination'; label: string }> = [
  { key: 'route', label: 'Route' },
  { key: 'onset', label: 'Onset' },
  { key: 'duration', label: 'Duration' },
  { key: 'halfLife', label: 'Half-Life' },
  { key: 'elimination', label: 'Elimination' },
];

function getStructureComparisonValue(
  struct: ChemicalStructure,
  key: 'route' | 'onset' | 'duration' | 'halfLife' | 'elimination'
): string {
  if (key === 'route') return (struct.route || '').trim();
  if (key === 'onset') return (struct.pkPdHighlights?.onset || '').trim();
  if (key === 'duration') return (struct.pkPdHighlights?.duration || '').trim();
  if (key === 'halfLife') {
    if (struct.pkPdHighlights?.halfLife?.trim()) return struct.pkPdHighlights.halfLife.trim();
    if (typeof struct.elimination_half_life === 'string') return struct.elimination_half_life.trim();
    if (struct.elimination_half_life && typeof struct.elimination_half_life === 'object') {
      return `${struct.elimination_half_life.value} ${struct.elimination_half_life.unit}`.trim();
    }
    return '';
  }
  return (struct.pkPdHighlights?.elimination || struct.location_of_metabolism || '').trim();
}

function buildContrastCheckFromEntry(
  chapterId: string,
  derivative: ChemicalStructure,
  entry: PrototypeContrastEntry,
  prototypeStruct?: ChemicalStructure
): ContrastCheckBlock {
  const derivSmiles = getEffectiveSmiles(derivative);
  const protoRational =
    entry.rationalePrototype ||
    prototypeStruct?.sarNotes ||
    prototypeStruct?.moa_summary ||
    `${entry.prototypeName} serves as the endogenous/classical class prototype.`;
  const derivRational =
    entry.rationaleDerivative ||
    derivative.sarNotes ||
    derivative.moa_summary ||
    entry.summaryDifference;

  return {
    type: 'contrast-check',
    id: `contrast_${chapterId}`,
    title: `${entry.prototypeName} vs. ${derivative.name} — Structural Trade-off`,
    mode: 'tradeoff-matrix',
    questionOrPrompt: `Compare how ${derivative.name} modifies the ${entry.prototypeName} prototype scaffold to optimize selectivity, metabolism, or duration.`,
    items: [
      {
        id: `${chapterId}_prototype`,
        title: entry.prototypeName,
        subtitle: 'Prototype',
        smiles: entry.prototypeSmiles,
        highlightSmarts: entry.prototypeHighlightSmarts,
        highlightColor: '#ea580c',
        verdictLabel: 'Prototype Baseline',
        isTargetMatch: false,
        rationale: protoRational,
      },
      {
        id: `${chapterId}_derivative`,
        title: derivative.name,
        subtitle: derivative.pharmacologicalClass || 'Derivative',
        smiles: derivSmiles,
        highlightSmarts: entry.derivativeHighlightSmarts,
        highlightColor: '#0284c7',
        verdictLabel: 'Optimized Derivative',
        isTargetMatch: true,
        rationale: derivRational,
        attributes: entry.attributes,
      },
    ],
    revealTakeaway: entry.summaryDifference,
  };
}

function buildContrastCheckFromPair(
  chapterId: string,
  prototype: ChemicalStructure,
  derivative: ChemicalStructure
): ContrastCheckBlock {
  const protoSmiles = getEffectiveSmiles(prototype);
  const derivSmiles = getEffectiveSmiles(derivative);
  const protoAttrs: Array<{ label: string; value: string }> = [];
  const derivAttrs: Array<{ label: string; value: string }> = [];

  if (isPopulatedValue(prototype.route)) protoAttrs.push({ label: 'Route', value: truncateClause(prototype.route) });
  if (isPopulatedValue(prototype.pkPdHighlights?.duration)) {
    protoAttrs.push({ label: 'Duration', value: truncateClause(prototype.pkPdHighlights.duration) });
  }
  if (isPopulatedValue(derivative.route)) derivAttrs.push({ label: 'Route', value: truncateClause(derivative.route) });
  if (isPopulatedValue(derivative.pkPdHighlights?.duration)) {
    derivAttrs.push({ label: 'Duration', value: truncateClause(derivative.pkPdHighlights.duration) });
  }

  const takeaway =
    derivative.structural_differences ||
    derivative.unique_differentiator ||
    derivative.sarNotes ||
    `${derivative.name} modifies the ${prototype.name} scaffold to alter PK/PD profile.`;

  return {
    type: 'contrast-check',
    id: `contrast_${chapterId}`,
    title: `${prototype.name} vs. ${derivative.name} — Prototype Contrast`,
    mode: 'tradeoff-matrix',
    questionOrPrompt: `Compare ${prototype.name} (prototype) with ${derivative.name} across key structural and PK/PD attributes.`,
    items: [
      {
        id: `${chapterId}_prototype`,
        title: prototype.name,
        subtitle: 'Prototype',
        smiles: protoSmiles,
        highlightColor: '#ea580c',
        verdictLabel: 'Prototype Baseline',
        isTargetMatch: false,
        rationale: prototype.sarNotes || prototype.moa_summary || `Class prototype (${prototype.name}).`,
        attributes: protoAttrs.length > 0 ? protoAttrs : undefined,
      },
      {
        id: `${chapterId}_derivative`,
        title: derivative.name,
        subtitle: derivative.pharmacologicalClass || 'Derivative',
        smiles: derivSmiles,
        highlightColor: '#0284c7',
        verdictLabel: 'Derivative',
        isTargetMatch: true,
        rationale: derivative.sarNotes || derivative.moa_summary || takeaway,
        attributes: derivAttrs.length > 0 ? derivAttrs : undefined,
      },
    ],
    revealTakeaway: takeaway,
  };
}

function buildComparisonTableBlock(
  chapterId: string,
  groupClass: string,
  structures: ChemicalStructure[],
  prototypeIds: Set<string>
): ComparisonTableBlock | undefined {
  const qualifyingCols: Array<{
    key: 'route' | 'onset' | 'duration' | 'halfLife' | 'elimination';
    label: string;
  }> = [];

  for (const col of COMPARISON_COLUMNS) {
    let populatedCount = 0;
    for (const s of structures) {
      if (isPopulatedValue(getStructureComparisonValue(s, col.key))) {
        populatedCount += 1;
      }
    }
    if (populatedCount * 2 >= structures.length) {
      qualifyingCols.push({ key: col.key, label: col.label });
    }
  }

  if (qualifyingCols.length < 2) {
    return undefined;
  }

  const rows: ComparisonTableRow[] = structures.map((s, idx) => {
    const cells: ComparisonTableRow['cells'] = {};
    const reason =
      s.structural_differences ||
      s.unique_differentiator ||
      splitSentencesAbbreviationSafe(s.sarNotes)[0];

    for (let cIdx = 0; cIdx < qualifyingCols.length; cIdx++) {
      const col = qualifyingCols[cIdx];
      const rawVal = getStructureComparisonValue(s, col.key);
      const formatted = isPopulatedValue(rawVal) ? truncateClause(rawVal, 60) : '—';
      cells[col.key] = {
        value: formatted,
        ...(cIdx === 0 && reason ? { structureReason: reason } : {}),
      };
    }

    return {
      id: s.id || `row_${idx}`,
      drugName: s.name,
      tradeName: s.tradeName,
      linkedId: s.id,
      isPrototype: prototypeIds.has(s.id),
      cells,
    };
  });

  const firstContrast = structures.map((s) => findPrototypeContrast(s)).find(Boolean);
  const takeaway =
    firstContrast?.summaryDifference ||
    splitSentencesAbbreviationSafe(structures.find((s) => s.sarNotes)?.sarNotes)[0] ||
    `Structural modifications across ${groupClass} govern route, onset, duration, and clearance.`;

  return {
    type: 'comparison-table',
    id: `comparison_table_${chapterId}`,
    title: `${groupClass} — Structure-PK/PD Comparison`,
    columns: qualifyingCols,
    rows,
    takeaway,
  };
}

function resolveChapterGroupKey(struct: ChemicalStructure, consolidate: boolean): string {
  const raw = (struct.pharmacologicalClass && struct.pharmacologicalClass.trim()) || '';
  if (!consolidate) {
    return raw || 'General Class';
  }
  const broad = (struct.broadPharmacologicClass && struct.broadPharmacologicClass.trim()) || '';
  if (broad) return broad;
  if (!raw) return 'General Class';
  const stripped = raw.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  return stripped || raw;
}

export function buildFallbackGuidedLesson(module: ReviewModule): GuidedModuleLesson {
  const structures = extractStructures(module);
  const shouldConsolidateChapters = structures.length > 25;

  // Group structures by normalized pharmacologicalClass || 'General Class'
  const grouped = new Map<string, ChemicalStructure[]>();
  for (const struct of structures) {
    const groupKey = resolveChapterGroupKey(struct, shouldConsolidateChapters);
    const existing = grouped.get(groupKey);
    if (existing) {
      existing.push(struct);
    } else {
      grouped.set(groupKey, [struct]);
    }
  }

  const chapters: GuidedChapter[] = [];
  let chapterIndex = 1;

  for (const [groupClass, groupStructures] of grouped.entries()) {
    const structuresWithSmiles = groupStructures.filter((s) => Boolean(getEffectiveSmiles(s)));

    const blocks: GuidedChapterBlock[] = structuresWithSmiles.map((struct, structIdx) => {
      const smiles = getEffectiveSmiles(struct);
      const isCurated = hasCuratedPharmacophores(struct);
      const isBiologic = isBiologicOrMacromolecule(struct);
      const rawPharmacophores = getPharmacophoresForStructure(struct);
      const prototypeContrast = findPrototypeContrast(struct);

      const resolvedBase = rawPharmacophores.map((ph, phIdx) => {
        const id = ph.id || `ph_${struct.id || structIdx}_${phIdx}`;
        const label = ph.name || `Moiety ${phIdx + 1}`;
        const roleType = mapCategoryToRoleType(ph.category, ph.name, ph.purpose);
        const { smarts, preserveSmarts, isConceptual } = resolveMoietySmarts(
          struct,
          ph,
          isCurated,
          isBiologic
        );
        return {
          ph,
          id,
          label,
          roleType,
          colorHex: MOIETY_PALETTE[phIdx % MOIETY_PALETTE.length],
          smarts,
          preserveSmarts,
          isConceptual,
        };
      });

      const { sentencesByMoietyId, pkNoteByMoietyId } = attributeSentencesToMoieties(
        struct,
        resolvedBase.map((r) => ({ id: r.id, label: r.label, roleType: r.roleType }))
      );

      const moieties: MoietyRoleBlock['moieties'] = resolvedBase.map((r) => {
        const attributedSentences = sentencesByMoietyId.get(r.id) || [];
        const pkNote = pkNoteByMoietyId.get(r.id);
        const contrast = findMoietyContrast(prototypeContrast, r.id, r.label);
        const targetInteraction = findTargetInteraction(struct, r.label);

        const whyItMatters =
          contrast?.whyItMatters ||
          (attributedSentences.length > 0 ? attributedSentences.join(' ') : undefined);

        const clinicalImpactBase =
          r.ph.casual_sar_explanation ||
          r.ph.purpose ||
          'Contributes to target activity and pharmacological profile.';

        const clinicalImpact = pkNote
          ? `${clinicalImpactBase} (${pkNote})`
          : clinicalImpactBase;

        return {
          id: r.id,
          label: r.label,
          roleType: r.roleType,
          colorHex: r.colorHex,
          smarts: r.smarts,
          summary: r.ph.purpose || r.ph.description || 'Key functional moiety',
          clinicalImpact,
          ...(whyItMatters ? { whyItMatters } : {}),
          ...(contrast?.difference && prototypeContrast
            ? {
                vsPrototype: {
                  prototypeName: prototypeContrast.prototypeName,
                  difference: contrast.difference,
                },
              }
            : {}),
          ...(targetInteraction ? { targetInteraction } : {}),
          preserveSmarts: r.preserveSmarts,
          ...(r.isConceptual ? { isConceptual: true } : {}),
        };
      });

      const block: MoietyRoleBlock = {
        type: 'moiety-role',
        id: `moiety_role_${struct.id || structIdx}`,
        title: `${struct.name} Pharmacophore Architecture`,
        drugName: struct.name,
        smiles,
        molBlock: struct.pubchemMolBlock,
        cid: struct.cid,
        preserveCounterion: false,
        moieties,
      };

      return block;
    });

    if (blocks.length === 0) continue;

    const chapterId = `chapter_${groupClass.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${chapterIndex}`;

    // Identify prototype drugs in this chapter (explicit isPrototype on non-'General Class', or matched by findPrototypeContrast)
    const explicitPrototypeStruct =
      groupClass !== 'General Class'
        ? structuresWithSmiles.find((s) => Boolean((s as { isPrototype?: boolean }).isPrototype))
        : undefined;

    const prototypeIds = new Set<string>();
    if (explicitPrototypeStruct?.id) {
      prototypeIds.add(explicitPrototypeStruct.id);
    }

    const derivativeWithEntry = structuresWithSmiles
      .map((s) => ({ struct: s, entry: findPrototypeContrast(s) }))
      .find((x) => Boolean(x.entry));

    if (derivativeWithEntry?.entry) {
      const protoNameNorm = derivativeWithEntry.entry.prototypeName.toLowerCase();
      const matchingProto = structuresWithSmiles.find(
        (s) =>
          (s.name || '').toLowerCase() === protoNameNorm ||
          (s.genericName || '').toLowerCase() === protoNameNorm
      );
      if (matchingProto?.id) {
        prototypeIds.add(matchingProto.id);
      }
    }

    // Chapter-level contrast / comparison block selection
    if (structuresWithSmiles.length === 1 && derivativeWithEntry?.entry) {
      blocks.push(
        buildContrastCheckFromEntry(
          chapterId,
          derivativeWithEntry.struct,
          derivativeWithEntry.entry
        )
      );
    } else if (structuresWithSmiles.length === 2) {
      if (derivativeWithEntry?.entry) {
        const protoStruct = structuresWithSmiles.find((s) => s.id !== derivativeWithEntry.struct.id);
        blocks.push(
          buildContrastCheckFromEntry(
            chapterId,
            derivativeWithEntry.struct,
            derivativeWithEntry.entry,
            protoStruct
          )
        );
      } else if (explicitPrototypeStruct) {
        const derivStruct = structuresWithSmiles.find((s) => s !== explicitPrototypeStruct);
        if (derivStruct) {
          blocks.push(buildContrastCheckFromPair(chapterId, explicitPrototypeStruct, derivStruct));
        }
      } else {
        const tableBlock = buildComparisonTableBlock(
          chapterId,
          groupClass,
          structuresWithSmiles,
          prototypeIds
        );
        if (tableBlock) {
          blocks.push(tableBlock);
        }
      }
    } else if (structuresWithSmiles.length >= 3) {
      const tableBlock = buildComparisonTableBlock(
        chapterId,
        groupClass,
        structuresWithSmiles,
        prototypeIds
      );
      if (tableBlock) {
        blocks.push(tableBlock);
      } else if (derivativeWithEntry?.entry) {
        const protoStruct = structuresWithSmiles.find((s) => prototypeIds.has(s.id));
        blocks.push(
          buildContrastCheckFromEntry(
            chapterId,
            derivativeWithEntry.struct,
            derivativeWithEntry.entry,
            protoStruct
          )
        );
      } else if (explicitPrototypeStruct) {
        const derivStruct = structuresWithSmiles.find((s) => s !== explicitPrototypeStruct);
        if (derivStruct) {
          blocks.push(buildContrastCheckFromPair(chapterId, explicitPrototypeStruct, derivStruct));
        }
      }
    }

    const prototypeDrugIds = groupStructures.map((s) => s.id).filter(Boolean);
    const moaMechanismSummary =
      groupStructures.find((s) => s.moa_summary || s.moa)?.moa_summary ||
      groupStructures.find((s) => s.moa)?.moa ||
      groupStructures.find((s) => s.sarNotes)?.sarNotes ||
      `Therapeutic agents belonging to the ${groupClass} pharmacological class.`;

    const clinicalTakeaways: string[] = [];
    for (const s of groupStructures) {
      if (s.clinicalIndications && s.clinicalIndications.length > 0) {
        clinicalTakeaways.push(...s.clinicalIndications);
      } else if (s.sarNotes) {
        clinicalTakeaways.push(s.sarNotes);
      }
    }
    if (clinicalTakeaways.length === 0) {
      clinicalTakeaways.push(`Key prototype agents: ${groupStructures.map((s) => s.name).join(', ')}`);
    }

    chapters.push({
      id: chapterId,
      title: `${chapterIndex}. ${groupClass}`,
      drugClassLabel: groupClass,
      learningGoal: `Examine the pharmacophore architecture, structure-activity relationships, and clinical profiles of ${groupClass} agents.`,
      depthMode:
        structuresWithSmiles.length === 1 && !derivativeWithEntry?.entry
          ? 'concise-single-drug'
          : structuresWithSmiles.length <= 2 && (derivativeWithEntry?.entry || explicitPrototypeStruct)
            ? 'contrast-pair'
            : 'full-sar',
      addressedStageIds: [`stage_${chapterId}`],
      cascadeAnchorNote: `Targets key pathophysiological pathways managed by ${groupClass}.`,
      prototypeDrugIds,
      moaMechanismSummary,
      clinicalTakeaways: clinicalTakeaways.slice(0, 4),
      blocks,
    });

    chapterIndex++;
  }

  const stages: CascadeStage[] = chapters.length > 0
    ? chapters.map((ch, idx) => ({
        id: `stage_${ch.id}`,
        stepNumber: idx + 1,
        title: ch.drugClassLabel,
        description: ch.cascadeAnchorNote || ch.learningGoal,
        consequences: ch.clinicalTakeaways.length > 0 ? ch.clinicalTakeaways : [`Therapeutic modulation via ${ch.drugClassLabel}`],
        targetChapterIds: [ch.id],
      }))
    : [
        {
          id: 'stage_overview',
          stepNumber: 1,
          title: 'Clinical Overview',
          description: 'Module overview and therapeutic objectives.',
          consequences: ['Pathophysiology assessment', 'Drug target identification'],
          targetChapterIds: [],
        },
      ];

  return {
    moduleId: module.id,
    title: module.title || 'Guided Lesson',
    subtitle: module.subtitle || 'Auto-derived med-chem overview',
    authorNote: 'Auto-derived overview from module structures and review questions.',
    cascadeIntro: {
      clinicalProblem: `${module.title || 'Module'} — Pathophysiology & Therapeutic Objectives`,
      pathophysiologySummary:
        module.subtitle ||
        `Medicinal chemistry overview summarizing key pharmacophores, target interactions, and structure-activity relationships for ${module.title || 'this module'}.`,
      stages,
    },
    chapters,
  };
}
