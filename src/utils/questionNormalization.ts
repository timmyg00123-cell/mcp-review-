import { AntiplateletQuestion, ChemicalStructure } from '../types/reviewModule';

const POSITIONAL_META_OPTION_RE =
  /\b(all\s+of\s+the\s+above|all\s+the\s+above|none\s+of\s+the\s+above|both\s+[a-d]\s+and\s+[a-d]|[a-d]\s+and\s+[a-d]\s+only|neither\s+[a-d]\s+nor\s+[a-d])\b/i;

const ROMAN_TO_INT: Record<string, number> = {
  I: 1,
  II: 2,
  III: 3,
  IV: 4,
  V: 5,
  VI: 6,
  VII: 7,
  VIII: 8,
  IX: 9,
  X: 10,
  XI: 11,
  XII: 12,
};

const INT_TO_ROMAN = [
  '',
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
];

const ROMAN_RANGE_RE =
  /(?:\b(Phase|Type|Class|Grade|Stage|Factor)\s+)?\b(XII|XI|IX|X|VIII|VII|VI|IV|V|III|II|I)\s*(?:[-–—]|\bto\b)\s*(?:(?:Structure|Drug|Compound|Molecule|Antiplatelet|Agent)\s+)?(XII|XI|IX|X|VIII|VII|VI|IV|V|III|II|I)\b/gi;

const SINGLE_LABELED_ROMAN_RE =
  /\b(?:Antiplatelet|Drug|Structure|Molecule|Compound)\s+(XII|XI|IX|X|VIII|VII|VI|IV|V|III|II|I)\b/gi;

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildWordBoundaryRegex(term: string, optionalPrefix = false): RegExp | null {
  const trimmed = term.trim();
  if (!trimmed) return null;

  const isShortToken = /^[IVX]{1,4}$/i.test(trimmed) || /^[A-Z]$/i.test(trimmed);
  const startBoundary = /^\w/.test(trimmed) ? '\\b' : '(?:^|\\s|\\()';
  const endBoundary = /\w$/.test(trimmed) ? '\\b' : '(?=$|\\s|\\)|[,.;:!?])';

  if (optionalPrefix && isShortToken) {
    // Require an explicit structure/drug label prefix and uppercase token for
    // single-letter or short Roman-numeral IDs so prose like "I", "a", or
    // "Phase I" / "Class II" does not trigger false positives.
    const upperEscaped = escapeRegex(trimmed.toUpperCase());
    return new RegExp(
      `\\b(?:[Aa]ntiplatelet|[Dd]rug|[Ss]tructure|[Mm]olecule|[Cc]ompound|ANTIPLATELET|DRUG|STRUCTURE|MOLECULE|COMPOUND)\\s+${upperEscaped}${endBoundary}`
    );
  }

  const escaped = escapeRegex(trimmed);
  if (optionalPrefix) {
    return new RegExp(
      `(?:\\b(?:Antiplatelet|Drug|Structure|Molecule|Compound)\\s+)?${startBoundary}${escaped}${endBoundary}`,
      'i'
    );
  }
  return new RegExp(`${startBoundary}${escaped}${endBoundary}`, 'i');
}

/**
 * Resolves the 0-based index of the correct MCQ option from either `correctIndex`
 * or `correctAnswer` (numeric index, letter 'A'-'F', exact string, case-insensitive
 * trimmed string, or unique prefix match). Returns -1 if unresolvable.
 */
export function resolveCorrectOptionIndex(question: AntiplateletQuestion): number {
  const options = question.options;
  const optionCount = Array.isArray(options) ? options.length : 0;

  if (
    typeof question.correctIndex === 'number' &&
    Number.isInteger(question.correctIndex) &&
    question.correctIndex >= 0 &&
    question.correctIndex < optionCount
  ) {
    return question.correctIndex;
  }

  if (question.correctAnswer !== undefined && Array.isArray(options) && optionCount > 0) {
    if (
      typeof question.correctAnswer === 'number' &&
      Number.isInteger(question.correctAnswer) &&
      question.correctAnswer >= 0 &&
      question.correctAnswer < optionCount
    ) {
      return question.correctAnswer;
    }

    if (typeof question.correctAnswer === 'string') {
      const trimmed = question.correctAnswer.trim();

      if (/^[A-F]$/i.test(trimmed)) {
        const letterIdx = trimmed.toUpperCase().charCodeAt(0) - 65;
        if (letterIdx >= 0 && letterIdx < optionCount) {
          return letterIdx;
        }
      }

      const exactIdx = options.indexOf(question.correctAnswer);
      if (exactIdx !== -1) {
        return exactIdx;
      }

      const ansLower = trimmed.toLowerCase();
      if (ansLower.length > 0) {
        const ciIdx = options.findIndex((o) => o.trim().toLowerCase() === ansLower);
        if (ciIdx !== -1) {
          return ciIdx;
        }

        const prefixMatches = options.reduce<number[]>((acc, o, idx) => {
          const oLower = o.trim().toLowerCase();
          if (oLower && (oLower.startsWith(ansLower) || ansLower.startsWith(oLower))) {
            acc.push(idx);
          }
          return acc;
        }, []);

        if (prefixMatches.length === 1) {
          return prefixMatches[0];
        }
      }
    }
  }

  return -1;
}

/**
 * Deterministically shuffles MCQ options (and matching `optionExplanations`) using
 * a 32-bit FNV-1a seed derived from question identity and stem text. Preserves
 * unshuffled order when options are missing/short or contain positional meta-options.
 */
export function shuffleMcqOptions(question: AntiplateletQuestion): {
  options: string[];
  optionExplanations?: string[];
  correctIndex: number;
  indexMap: number[];
} {
  if (!Array.isArray(question.options) || question.options.length === 0) {
    return {
      options: [],
      optionExplanations: Array.isArray(question.optionExplanations)
        ? [...question.optionExplanations]
        : undefined,
      correctIndex: -1,
      indexMap: [],
    };
  }

  const options = question.options;
  const identityMap = options.map((_, i) => i);
  const origCorrect = resolveCorrectOptionIndex(question);

  if (options.length <= 1 || options.some((opt) => POSITIONAL_META_OPTION_RE.test(opt))) {
    return {
      options: [...options],
      optionExplanations: Array.isArray(question.optionExplanations)
        ? [...question.optionExplanations]
        : undefined,
      correctIndex: origCorrect,
      indexMap: identityMap,
    };
  }

  const seedSource = `${question.id ?? ''}:${
    question.questionStem || question.prompt || question.title || ''
  }`;
  const rand = createMulberry32(fnv1a32(seedSource));
  const indexMap = [...identityMap];

  for (let i = indexMap.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = indexMap[i];
    indexMap[i] = indexMap[j];
    indexMap[j] = tmp;
  }

  const shuffledOptions = indexMap.map((origIdx) => options[origIdx]);
  const shuffledExplanations = Array.isArray(question.optionExplanations)
    ? question.optionExplanations.length > 0
      ? indexMap.map((origIdx) => question.optionExplanations![origIdx] ?? '')
      : []
    : undefined;
  const mappedCorrect = origCorrect >= 0 ? indexMap.indexOf(origCorrect) : -1;

  return {
    options: shuffledOptions,
    optionExplanations: shuffledExplanations,
    correctIndex: mappedCorrect,
    indexMap,
  };
}

function structureHasStandaloneRoman(str: ChemicalStructure, roman: string): boolean {
  const re = new RegExp(`\\b${roman}\\b`, 'i');
  return Boolean(
    (str.document_label && re.test(str.document_label)) ||
      (str.id && re.test(str.id))
  );
}

function dedupeStructures(candidates: ChemicalStructure[]): ChemicalStructure[] {
  const pool: ChemicalStructure[] = [];
  const seen = new Set<string>();
  for (const str of candidates) {
    if (!str) continue;
    const nameKey = (str.name || '').trim().toLowerCase();
    const labelKey = (str.document_label || str.id || '').trim().toLowerCase();
    const key = nameKey || labelKey;
    if (key && !seen.has(key)) {
      seen.add(key);
      pool.push(str);
    }
  }
  return pool;
}

function appendUniqueStructureMatches(
  matched: ChemicalStructure[],
  candidates: ChemicalStructure[],
  textToSearch: string,
  expandedRomans: Set<string>,
  allowLabelMatch: boolean
): void {
  for (const str of candidates) {
    let isMatch = false;

    if (allowLabelMatch) {
      for (const roman of expandedRomans) {
        if (structureHasStandaloneRoman(str, roman)) {
          isMatch = true;
          break;
        }
      }
    }

    if (!isMatch) {
      const regexes: Array<RegExp | null> = [
        str.name ? buildWordBoundaryRegex(str.name) : null,
        str.tradeName ? buildWordBoundaryRegex(str.tradeName) : null,
        ...(Array.isArray(str.brandNames)
          ? str.brandNames.map((bn) => buildWordBoundaryRegex(bn))
          : []),
      ];
      if (allowLabelMatch) {
        regexes.push(
          str.document_label ? buildWordBoundaryRegex(str.document_label, true) : null,
          str.id ? buildWordBoundaryRegex(str.id, true) : null
        );
      }
      isMatch = regexes.some((re) => re !== null && re.test(textToSearch));
    }

    if (isMatch) {
      const strNameLower = (str.name || '').trim().toLowerCase();
      const alreadyMatched = matched.some((m) => {
        const mNameLower = (m.name || '').trim().toLowerCase();
        if (strNameLower && mNameLower) {
          return mNameLower === strNameLower;
        }
        return m.id === str.id && mNameLower === strNameLower;
      });
      if (!alreadyMatched) {
        matched.push(str);
      }
    }
  }
}

/**
 * Resolves the relevant ChemicalStructure entries for a question using explicit
 * `referenced_structures`, `structuresDisplayed`, text/Roman-range scanning, and
 * a capped (max 8) fallback to `allSectionStructures`.
 */
export function resolveQuestionStructures(
  question: AntiplateletQuestion,
  allSectionStructures?: ChemicalStructure[],
  allModuleStructures?: ChemicalStructure[]
): ChemicalStructure[] {
  const sectionPool = dedupeStructures([
    ...(question.structuresDisplayed || []),
    ...(allSectionStructures || []),
  ]);
  const pool = dedupeStructures([
    ...sectionPool,
    ...(allModuleStructures || []),
  ]);

  // 1. Explicit referenced_structures filter (prefer section-local structures)
  if (Array.isArray(question.referenced_structures) && question.referenced_structures.length > 0) {
    const refs = question.referenced_structures
      .map((r) => r.trim().toLowerCase())
      .filter(Boolean);
    const matchesRef = (s: ChemicalStructure) => {
      const idLower = (s.id || '').trim().toLowerCase();
      const docLabelLower = (s.document_label || '').trim().toLowerCase();
      const nameLower = (s.name || '').trim().toLowerCase();
      return refs.includes(idLower) || refs.includes(docLabelLower) || refs.includes(nameLower);
    };
    const sectionFiltered = sectionPool.filter(matchesRef);
    if (sectionFiltered.length > 0) {
      return sectionFiltered.slice(0, 8);
    }
    const filtered = pool.filter(matchesRef);
    if (filtered.length > 0) {
      return filtered.slice(0, 8);
    }
  }

  // 2. Explicit structuresDisplayed
  if (Array.isArray(question.structuresDisplayed) && question.structuresDisplayed.length > 0) {
    return question.structuresDisplayed.slice(0, 8);
  }

  if (pool.length === 0) {
    return [];
  }

  // 3. Text scan across question fields
  const textToSearch = [
    question.title,
    question.questionStem,
    question.prompt,
    ...(question.options || []),
    ...(question.subStatements || []).map((s) => s.statement || s.text || ''),
    question.explanation,
    question.overallExplanation,
  ]
    .filter(Boolean)
    .join(' ');

  const expandedRomans = new Set<string>();
  ROMAN_RANGE_RE.lastIndex = 0;
  let rangeMatch: RegExpExecArray | null;
  while ((rangeMatch = ROMAN_RANGE_RE.exec(textToSearch)) !== null) {
    if (rangeMatch[1]) continue;
    const start = ROMAN_TO_INT[rangeMatch[2].toUpperCase()];
    const end = ROMAN_TO_INT[rangeMatch[3].toUpperCase()];
    if (start && end && start <= end) {
      for (let n = start; n <= end; n++) {
        expandedRomans.add(INT_TO_ROMAN[n]);
      }
    }
  }

  SINGLE_LABELED_ROMAN_RE.lastIndex = 0;
  let singleRomanMatch: RegExpExecArray | null;
  while ((singleRomanMatch = SINGLE_LABELED_ROMAN_RE.exec(textToSearch)) !== null) {
    const roman = singleRomanMatch[1].toUpperCase();
    if (ROMAN_TO_INT[roman]) {
      expandedRomans.add(roman);
    }
  }

  const matched: ChemicalStructure[] = [];
  // Match section-local structures (including Roman/document_label/id), then
  // only match module-wide structures by drug/trade/brand name to avoid
  // pulling in identically labeled structures (e.g. "I", "II") from other slides.
  appendUniqueStructureMatches(matched, sectionPool, textToSearch, expandedRomans, true);
  if (allModuleStructures && allModuleStructures.length > 0) {
    const moduleOnly = dedupeStructures(allModuleStructures);
    appendUniqueStructureMatches(matched, moduleOnly, textToSearch, expandedRomans, false);
  }

  // 4. Capped fallback to section structures (max 8)
  if (
    matched.length === 0 &&
    question.type !== 'structural-workbench' &&
    allSectionStructures &&
    allSectionStructures.length > 0
  ) {
    return allSectionStructures.slice(0, 8);
  }

  return matched.slice(0, 8);
}
