import assert from 'node:assert/strict';
import {
  buildFinalExamDrillCards,
  extractStructureLeakTokens,
  filterFinalExamDrillCards,
} from '../src/utils/finalExamDrillBuilder';
import {
  getCumulativeQuestionBank,
  FINAL_EXAM_SYNTHESIS_QUESTIONS,
} from '../src/data/cumulativeQuizData';
import type { ChemicalStructure, ReviewModule } from '../src/types/reviewModule';

console.log('Testing Final Exam Blind Drill Builder & Cumulative Bank...');

const cards = buildFinalExamDrillCards();
assert.equal(cards.length, 38, 'Must generate 38 drill cards covering PDF slides 2 through 39');
assert.equal(cards[0].slideNumber, 2);
assert.equal(cards[cards.length - 1].slideNumber, 39);

for (const card of cards) {
  assert.ok(card.id.length > 0);
  assert.ok(
    card.structures.length > 0 || Boolean(card.diagramUrl),
    `Slide ${card.slideNumber} must display structure(s) or diagram`
  );
  assert.ok(card.recallSummary.length > 0, `Slide ${card.slideNumber} must have recallSummary`);
  assert.ok(
    card.quickCheck && card.quickCheck.prompt.length > 0,
    `Slide ${card.slideNumber} must have quickCheck`
  );
  assert.ok(
    ['matching', 'sub-statements', 'ranking', 'mcq'].includes(card.quickCheck.kind),
    `Slide ${card.slideNumber} has invalid quickCheck kind: ${card.quickCheck.kind}`
  );
}

// Slide 35 must expose the thyroid biosynthesis SVG diagramUrl
const slide35 = cards.find((c) => c.slideNumber === 35);
assert.ok(slide35, 'Slide 35 card must exist');
assert.equal(slide35.diagramUrl, '/diagrams/exam4/q21_thyroid_biosynthesis.svg');

// Blind-drill safety: NO card's promptHighlights or quickCheck.prompt may leak displayed drug names
for (const card of cards) {
  const preRevealTexts = [...card.promptHighlights, card.quickCheck.prompt];
  for (const text of preRevealTexts) {
    assert.ok(!/\bundefined\b/i.test(text), `Slide ${card.slideNumber} leaked "undefined" in pre-reveal prompt`);
    assert.ok(!/\(\s*I\s*>\s*III\s*>\s*II\s*\)/i.test(text), `Slide ${card.slideNumber} leaked ranking answer order`);
    for (const s of card.structures) {
      for (const token of extractStructureLeakTokens(s)) {
        const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const rx = new RegExp(`\\b${escaped}\\b`, 'i');
        assert.ok(
          !rx.test(text),
          `Slide ${card.slideNumber} pre-reveal prompt leaks "${token}" (${s.name}): "${text}"`
        );
      }
    }
  }
}

// Fallback quick-check safety: handles missing moa_summary/sarNotes/target and unblinded slide metadata cleanly
const minimalStruct: ChemicalStructure = {
  id: 'metolazone',
  document_label: 'I',
  name: 'Metolazone',
  genericName: 'Metolazone',
  tradeName: 'Zaroxolyn',
  chemicalClass: 'Quinazolinone sulfonamide diuretic',
  pharmacologicalClass: 'Thiazide-like diuretic',
  target: '',
  reversibility: 'Reversible',
  route: 'Oral',
  keyFunctionalGroups: [],
  pkPdHighlights: { onset: '1h', duration: '12-24h', halfLife: '14h', elimination: 'Renal' },
  sarNotes: '',
};
const fallbackMod: ReviewModule = {
  id: 'fallback_test_mod',
  title: 'Fallback Test',
  subtitle: 'Test',
  course: 'MCP II',
  semester: 'Fall 2026',
  pages: [
    {
      pageNumber: 5,
      title: 'Fallback Slide',
      sections: [
        {
          id: 'sec_5',
          local_structures: [minimalStruct],
          questions: [],
        },
      ],
    },
  ],
};
const fallbackCards = buildFinalExamDrillCards(fallbackMod);
assert.equal(fallbackCards.length, 1);
assert.ok(!/metolazone|zaroxolyn|undefined/i.test(fallbackCards[0].promptHighlights.join(' ')));
assert.ok(!/metolazone|zaroxolyn|undefined/i.test(fallbackCards[0].quickCheck.prompt));
assert.equal(fallbackCards[0].quickCheck.kind, 'mcq');
assert.equal(fallbackCards[0].quickCheck.question.options?.length, 4);
for (const opt of fallbackCards[0].quickCheck.question.options ?? []) {
  assert.ok(!/undefined/i.test(opt), `Fallback option must not contain "undefined": "${opt}"`);
}

// Scope filters
const exam1 = filterFinalExamDrillCards(cards, {
  scope: 'exam_1',
  prototypesOnly: false,
  missedOnly: false,
  missedIds: new Set(),
});
const exam2 = filterFinalExamDrillCards(cards, {
  scope: 'exam_2',
  prototypesOnly: false,
  missedOnly: false,
  missedIds: new Set(),
});
const exam3 = filterFinalExamDrillCards(cards, {
  scope: 'exam_3',
  prototypesOnly: false,
  missedOnly: false,
  missedIds: new Set(),
});
const exam4 = filterFinalExamDrillCards(cards, {
  scope: 'exam_4',
  prototypesOnly: false,
  missedOnly: false,
  missedIds: new Set(),
});
assert.equal(exam1.length + exam2.length + exam3.length + exam4.length, 38);
assert.ok(exam1.length > 0 && exam2.length > 0 && exam3.length > 0 && exam4.length > 0);

// Prototypes filter
const proto = filterFinalExamDrillCards(cards, {
  scope: 'all',
  prototypesOnly: true,
  missedOnly: false,
  missedIds: new Set(),
});
assert.ok(proto.length >= 10, 'Must identify at least 10 prototype-bearing slides');
assert.ok(proto.every((c) => c.hasPrototype));

// Missed filter
const missed = filterFinalExamDrillCards(cards, {
  scope: 'all',
  prototypesOnly: false,
  missedOnly: true,
  missedIds: new Set([cards[0].id, cards[5].id]),
});
assert.equal(missed.length, 2);

// Combined scope + prototypesOnly + missedOnly filter
const combined = filterFinalExamDrillCards(cards, {
  scope: exam2[0].examScope,
  prototypesOnly: true,
  missedOnly: true,
  missedIds: new Set(proto.map((c) => c.id)),
});
assert.ok(
  combined.every((c) => c.examScope === exam2[0].examScope && c.hasPrototype),
  'Combined filter must satisfy all active predicates'
);

// Cumulative bank aggregation for final_exam
const finalBank = getCumulativeQuestionBank('final_exam');
assert.ok(
  finalBank.length >= 20,
  `Final exam cumulative bank must aggregate Exam 1-3 + synthesis questions, found ${finalBank.length}`
);
assert.ok(
  FINAL_EXAM_SYNTHESIS_QUESTIONS.length >= 4,
  `Must provide at least 4 Final Exam synthesis questions, found ${FINAL_EXAM_SYNTHESIS_QUESTIONS.length}`
);

// Verify unique IDs in aggregated final_exam bank
const finalIds = finalBank.map((q) => q.id);
assert.equal(new Set(finalIds).size, finalIds.length, 'Aggregated final_exam bank must deduplicate IDs');

// Verify blinding & structural completeness on synthesis questions
const commonPharmaWords = new Set([
  'active',
  'metabolite',
  'derivative',
  'acid',
  'salt',
  'sodium',
  'oral',
  'form',
  'analogue',
]);
for (const q of FINAL_EXAM_SYNTHESIS_QUESTIONS) {
  assert.ok(finalIds.includes(q.id), `Synthesis question ${q.id} must be included in final_exam bank`);
  assert.ok(q.candidateStructures && q.candidateStructures.length >= 3 && q.candidateStructures.length <= 5);
  assert.ok(q.correctStructureIds && q.correctStructureIds.length >= 1);
  assert.ok(q.highYieldPearl && q.highYieldPearl.trim().length > 15);
  for (const s of q.candidateStructures as ChemicalStructure[]) {
    assert.ok(q.rationales[s.id] && q.rationales[s.id].trim().length > 10, `Missing rationale for ${s.id} in ${q.id}`);
    const tokens = [s.name, s.tradeName ?? '']
      .join(' ')
      .split(/[\s(/)]+/)
      .map((w) => w.toLowerCase())
      .filter((w) => w.length >= 4 && !commonPharmaWords.has(w));
    for (const word of tokens) {
      const re = new RegExp(`\\b${word}\\b`, 'i');
      assert.ok(!re.test(q.stem), `Synthesis question ${q.id} stem leaks "${word}"`);
    }
  }
}

console.log('✓ Final Exam Blind Drill Builder & Cumulative Bank passed.');
