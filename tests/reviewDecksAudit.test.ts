import test from 'node:test';
import assert from 'node:assert/strict';
import { BUILT_IN_MODULES } from '../src/utils/moduleStorage';
import {
  resolveCorrectOptionIndex,
  shuffleMcqOptions,
  resolveQuestionStructures,
} from '../src/utils/questionNormalization';
import type {
  AntiplateletQuestion,
  ChemicalStructure,
  QuestionBlock,
  ReviewModule,
  ReviewSection,
} from '../src/types/reviewModule';

interface CollectedQuestion {
  moduleId: string;
  pageNumber: number;
  question: AntiplateletQuestion;
  sectionStructures: ChemicalStructure[];
  moduleStructures: ChemicalStructure[];
}

function collectModuleStructures(mod: ReviewModule): ChemicalStructure[] {
  const result: ChemicalStructure[] = [
    ...(mod.structures || []),
    ...(mod.chemicalStructures || []),
  ];
  for (const page of mod.pages || []) {
    for (const sec of page.sections || []) {
      result.push(...(sec.structures || []), ...(sec.local_structures || []));
    }
    const blocks = (page as { question_blocks?: QuestionBlock[] }).question_blocks;
    if (Array.isArray(blocks)) {
      for (const blk of blocks) {
        result.push(...(blk.local_structures || []));
      }
    }
  }
  return result;
}

function collectModuleQuestions(mod: ReviewModule): CollectedQuestion[] {
  const moduleStructures = collectModuleStructures(mod);
  const items: CollectedQuestion[] = [];

  for (const page of mod.pages || []) {
    for (const sec of (page.sections || []) as ReviewSection[]) {
      const sectionStructures: ChemicalStructure[] = [
        ...(sec.structures || []),
        ...(sec.local_structures || []),
      ];
      for (const q of sec.questions || []) {
        items.push({
          moduleId: mod.id,
          pageNumber: page.pageNumber,
          question: q,
          sectionStructures,
          moduleStructures,
        });
      }
    }

    const blocks = (page as { question_blocks?: QuestionBlock[] }).question_blocks;
    if (Array.isArray(blocks)) {
      for (const blk of blocks) {
        const sectionStructures: ChemicalStructure[] = [...(blk.local_structures || [])];
        for (const q of blk.questions || []) {
          items.push({
            moduleId: mod.id,
            pageNumber: page.pageNumber,
            question: q,
            sectionStructures,
            moduleStructures,
          });
        }
      }
    }
  }

  return items;
}

function hasValidExplanation(q: AntiplateletQuestion): boolean {
  if ((q.explanation || q.overallExplanation || '').trim().length > 0) {
    return true;
  }
  if (
    Array.isArray(q.subStatements) &&
    q.subStatements.length > 0 &&
    q.subStatements.every((s) => (s.explanation || s.rationale || '').trim().length > 0)
  ) {
    return true;
  }
  if (
    Array.isArray(q.matchingTargets) &&
    q.matchingTargets.length > 0 &&
    q.matchingTargets.every((t) => (t.rationale || t.description || '').trim().length > 0)
  ) {
    return true;
  }
  return false;
}

test('resolveCorrectOptionIndex handles numeric, letter, exact, case-insensitive, and prefix matches', () => {
  const base: AntiplateletQuestion = {
    id: 1,
    type: 'multiple-choice',
    questionStem: 'Test stem',
    options: ['Alpha', 'Beta blocker', 'Gamma', 'Delta'],
  };

  assert.equal(resolveCorrectOptionIndex({ ...base, correctIndex: 2 }), 2);
  assert.equal(resolveCorrectOptionIndex({ ...base, correctAnswer: 1 }), 1);
  assert.equal(resolveCorrectOptionIndex({ ...base, correctAnswer: 'C' }), 2);
  assert.equal(resolveCorrectOptionIndex({ ...base, correctAnswer: 'b' }), 1);
  assert.equal(resolveCorrectOptionIndex({ ...base, correctAnswer: '  gamma  ' }), 2);
  assert.equal(resolveCorrectOptionIndex({ ...base, correctAnswer: 'Beta' }), 1);
  assert.equal(resolveCorrectOptionIndex({ ...base, correctIndex: 99 }), -1);
  assert.equal(resolveCorrectOptionIndex({ ...base, correctAnswer: 'Nonexistent' }), -1);
});

test('shuffleMcqOptions is deterministic, preserves meta-options, and pairs optionExplanations', () => {
  const q: AntiplateletQuestion = {
    id: 42,
    type: 'multiple-choice',
    questionStem: 'Which drug is a direct thrombin inhibitor?',
    options: ['Dabigatran', 'Warfarin', 'Apixaban', 'Heparin'],
    optionExplanations: ['Exp Dab', 'Exp War', 'Exp Api', 'Exp Hep'],
    correctIndex: 0,
  };

  const first = shuffleMcqOptions(q);
  const second = shuffleMcqOptions(q);
  assert.deepEqual(first, second, 'shuffleMcqOptions must be deterministic');
  assert.equal(first.options[first.correctIndex], 'Dabigatran');
  assert.equal(first.optionExplanations?.[first.correctIndex], 'Exp Dab');

  const metaQ: AntiplateletQuestion = {
    id: 43,
    type: 'multiple-choice',
    questionStem: 'Select the true statement:',
    options: ['Option 1', 'Option 2', 'Option 3', 'All of the above'],
    optionExplanations: ['E1', 'E2', 'E3', 'E4'],
    correctIndex: 3,
  };
  const metaShuffled = shuffleMcqOptions(metaQ);
  assert.deepEqual(metaShuffled.indexMap, [0, 1, 2, 3]);
  assert.equal(metaShuffled.correctIndex, 3);
  assert.deepEqual(metaShuffled.options, metaQ.options);
});

test('resolveQuestionStructures supports Roman ranges, prompt/options scan, and 8-structure cap', () => {
  const romanStructures: ChemicalStructure[] = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'].map(
    (num) =>
      ({
        id: num,
        document_label: num,
        name: `Drug_${num}`,
        chemicalClass: 'Test',
        pharmacologicalClass: 'Test',
        target: 'Test',
        reversibility: 'Reversible',
        route: 'Oral',
        keyFunctionalGroups: [],
        pkPdHighlights: { onset: '', duration: '', halfLife: '', elimination: '' },
        sarNotes: '',
      }) as ChemicalStructure
  );

  const rangeQ: AntiplateletQuestion = {
    id: 100,
    type: 'multiple-choice',
    questionStem: 'Consider Structures I–VII. Which is most selective?',
    options: ['I', 'II', 'III', 'IV'],
  };
  const resolvedRange = resolveQuestionStructures(rangeQ, romanStructures, romanStructures);
  assert.deepEqual(
    resolvedRange.map((s) => s.id),
    ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
  );

  const scanQ: AntiplateletQuestion = {
    id: 101,
    type: 'multiple-choice',
    questionStem: 'Which agent is a prodrug?',
    options: ['Drug_IX', 'Drug_X'],
  };
  const resolvedScan = resolveQuestionStructures(scanQ, romanStructures, romanStructures);
  assert.deepEqual(
    resolvedScan.map((s) => s.id),
    ['IX', 'X']
  );

  const fallbackQ: AntiplateletQuestion = {
    id: 102,
    type: 'multiple-choice',
    questionStem: 'General pharmacology principle with no named structure.',
    options: ['A', 'B', 'C', 'D'],
  };
  const resolvedFallback = resolveQuestionStructures(fallbackQ, romanStructures, romanStructures);
  assert.equal(resolvedFallback.length, 8);
});

test('All 16 BUILT_IN_MODULES pass MCQ grading, distribution, explanation, and structure audits', () => {
  const moduleEntries = Object.entries(BUILT_IN_MODULES);
  assert.equal(moduleEntries.length, 16, `Expected 16 built-in modules, got ${moduleEntries.length}`);

  const failures: string[] = [];

  for (const [moduleKey, factory] of moduleEntries) {
    const mod = factory();
    const items = collectModuleQuestions(mod);
    assert.ok(items.length > 0, `Module ${moduleKey} has no questions`);

    const mcqs: CollectedQuestion[] = [];

    for (const item of items) {
      const { question: q, sectionStructures, moduleStructures, pageNumber } = item;
      const loc = `${moduleKey} (p.${pageNumber}, Q#${q.id})`;

      // 3. Non-empty stem & explanation
      const stem = (q.questionStem || q.prompt || q.rankingPrompt || '').trim();
      if (!stem) {
        failures.push(`${loc}: empty questionStem/prompt`);
      }
      if (!hasValidExplanation(q)) {
        failures.push(`${loc}: missing explanation/overallExplanation/subStatement/matchingTarget rationale`);
      }

      // 1. Valid MCQ grading
      if (q.type === 'multiple-choice') {
        mcqs.push(item);
        if (!Array.isArray(q.options) || q.options.length < 2) {
          failures.push(`${loc}: MCQ missing options (>= 2 required)`);
        } else {
          if (typeof q.correctIndex !== 'number') {
            failures.push(`${loc}: MCQ missing numeric correctIndex (correctAnswer=${String(q.correctAnswer)})`);
          }
          const resolved = resolveCorrectOptionIndex(q);
          if (resolved < 0 || resolved >= q.options.length) {
            failures.push(
              `${loc}: resolveCorrectOptionIndex returned ${resolved} (options.length=${q.options.length}, correctIndex=${String(q.correctIndex)}, correctAnswer=${String(q.correctAnswer)})`
            );
          }
          if (!Array.isArray(q.optionExplanations) || q.optionExplanations.length !== q.options.length) {
            failures.push(
              `${loc}: MCQ missing or mismatched optionExplanations (expected ${q.options.length}, got ${Array.isArray(q.optionExplanations) ? q.optionExplanations.length : 'none'})`
            );
          } else if (q.optionExplanations.some((exp) => typeof exp !== 'string' || exp.trim().length === 0)) {
            failures.push(`${loc}: MCQ has empty optionExplanations entry`);
          }
        }
      }

      // 4. Structure display coverage
      if (
        q.type !== 'matching' &&
        q.type !== 'structural-workbench' &&
        sectionStructures.length > 0
      ) {
        const resolvedStructures = resolveQuestionStructures(q, sectionStructures, moduleStructures);
        if (resolvedStructures.length < 1 || resolvedStructures.length > 8) {
          failures.push(
            `${loc}: resolveQuestionStructures returned ${resolvedStructures.length} structures (expected 1..8)`
          );
        }
      }
    }

    // 2. Post-shuffle answer distribution
    if (mcqs.length >= 5) {
      const counts: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0 };
      let validMcqCount = 0;
      for (const { question: q } of mcqs) {
        const shuffled = shuffleMcqOptions(q);
        if (shuffled.correctIndex >= 0) {
          counts[shuffled.correctIndex] = (counts[shuffled.correctIndex] || 0) + 1;
          validMcqCount += 1;
        }
      }
      if (validMcqCount >= 5) {
        for (const [idxStr, count] of Object.entries(counts)) {
          const ratio = count / validMcqCount;
          if (ratio > 0.55) {
            const letter = String.fromCharCode(65 + Number(idxStr));
            failures.push(
              `${moduleKey}: post-shuffle answer bias — option ${letter} has ${count}/${validMcqCount} (${(ratio * 100).toFixed(1)}% > 55%)`
            );
          }
        }
      }
    }
  }

  assert.equal(
    failures.length,
    0,
    `Audit found ${failures.length} issue(s):\n${failures.join('\n')}`
  );
});
