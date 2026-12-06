import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildFinalExamDrillCards,
  extractStructureLeakTokens,
  filterFinalExamDrillCards,
  getNextIndexAfterGotIt,
  sanitizeQuickCheckForBlindMode,
} from '../src/utils/finalExamDrillBuilder';
import {
  getCumulativeQuestionBank,
  FINAL_EXAM_SYNTHESIS_QUESTIONS,
} from '../src/data/cumulativeQuizData';
import { buildCheatSheetMarkdown } from '../src/components/FinalExamCheatSheetModal';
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

// Verify Exam 1 & Exam 2 supplemental parity questions are included in final_exam bank and opt-in accessors
const expectedSupplementalIds = [
  'cumul1_supp_q1_c21_oh_vs_c21_cl_corticosteroids',
  'cumul2_supp_q1_celiprolol_acebutolol_isa',
  'cumul2_supp_q2_riociguat_sgc_stimulation',
];
for (const suppId of expectedSupplementalIds) {
  assert.ok(finalIds.includes(suppId), `Final exam cumulative bank must include supplemental question ${suppId}`);
}
assert.equal(getCumulativeQuestionBank('exam_1').length, 16, 'Default exam_1 bank must remain 16');
assert.equal(getCumulativeQuestionBank('exam_2').length, 16, 'Default exam_2 bank must remain 16');
assert.ok(
  getCumulativeQuestionBank('exam_1', { includeSupplemental: true }).some(
    (q) => q.id === 'cumul1_supp_q1_c21_oh_vs_c21_cl_corticosteroids'
  ),
  'exam_1 with includeSupplemental must return supplemental question'
);
assert.ok(
  getCumulativeQuestionBank('exam_2', { includeSupplemental: true }).some(
    (q) => q.id === 'cumul2_supp_q1_celiprolol_acebutolol_isa'
  ) &&
    getCumulativeQuestionBank('exam_2', { includeSupplemental: true }).some(
      (q) => q.id === 'cumul2_supp_q2_riociguat_sgc_stimulation'
    ),
  'exam_2 with includeSupplemental must return supplemental questions'
);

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

// Task 4: Printable Cheat-Sheet Markdown export assertions
const mdAll = buildCheatSheetMarkdown({ grouping: 'slide', filter: 'all', hideDrugNames: false });
assert.ok(mdAll.includes('Prototypes & Chemical Structures'), 'Markdown must include header');
assert.ok(mdAll.includes('Chlorothiazide'), 'Markdown must include Chlorothiazide');
assert.ok(mdAll.includes('Levothyroxine'), 'Markdown must include Levothyroxine');

const mdPrototypes = buildCheatSheetMarkdown({ grouping: 'class', filter: 'prototypes', hideDrugNames: false });
assert.ok(mdPrototypes.includes('Captopril'), 'Prototypes filter must include Captopril');
assert.ok(!mdPrototypes.includes('Ranolazine'), 'Prototypes filter must exclude non-prototype lookalikes');

const mdProdrugs = buildCheatSheetMarkdown({ grouping: 'class', filter: 'prodrugs', hideDrugNames: false });
assert.ok(mdProdrugs.includes('Clopidogrel'), 'Prodrugs filter must include Clopidogrel');
assert.ok(mdProdrugs.includes('Benazepril'), 'Prodrugs filter must include Benazepril');
assert.ok(!mdProdrugs.includes('**Lisinopril**'), 'Prodrugs filter must exclude active non-prodrug Lisinopril');
assert.ok(!mdProdrugs.includes('**Captopril**'), 'Prodrugs filter must exclude active non-prodrug Captopril');

const mdBlind = buildCheatSheetMarkdown({ grouping: 'slide', filter: 'all', hideDrugNames: true });
assert.ok(mdBlind.includes('________________'), 'Blind worksheet mode must mask drug names with blanks');
assert.ok(!mdBlind.includes('Chlorothiazide'), 'Blind worksheet must not reveal masked drug name');
assert.ok(!mdBlind.includes('Levothyroxine'), 'Blind worksheet must not reveal masked Levothyroxine');
assert.ok(!mdBlind.includes('Captopril'), 'Blind worksheet must not reveal masked Captopril');

for (const card of cards) {
  for (const s of card.structures) {
    for (const token of extractStructureLeakTokens(s)) {
      const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const rx = new RegExp(`\\b${escaped}\\b`, 'i');
      assert.ok(!rx.test(mdBlind), `Blind worksheet must not leak "${token}" (${s.name})`);
    }
  }
}

// Print CSS & scroll-wrapper contract assertions
const modalSource = fs.readFileSync(
  path.resolve(process.cwd(), 'src/components/FinalExamCheatSheetModal.tsx'),
  'utf8'
);
const cssSource = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
assert.ok(
  modalSource.includes('print-scroll-body'),
  'FinalExamCheatSheetModal must attach print-scroll-body class to the scroll wrapper'
);
const printMediaIdx = cssSource.indexOf('@media print');
assert.ok(printMediaIdx !== -1, 'src/index.css must define @media print rules');
const printSection = cssSource.slice(printMediaIdx);
assert.ok(
  /\.print-modal-shell\s*\{[^}]*display:\s*block\b/s.test(printSection),
  '@media print must reset .print-modal-shell to display: block'
);
assert.ok(
  /\.print-scroll-body\s*\{[^}]*overflow:\s*visible\b/s.test(printSection),
  '@media print must reset .print-scroll-body to overflow: visible'
);

// Task 5 Fix Round 1 Regression 1: sanitizeQuickCheckForBlindMode leaves zero leak tokens pre-reveal
for (const card of cards) {
  const { question: blindQ, sectionStructures } = sanitizeQuickCheckForBlindMode(card, false);
  const leakTokens = card.structures.flatMap((s) => extractStructureLeakTokens(s));

  const textsToCheck: string[] = [
    blindQ.title,
    blindQ.questionStem,
    blindQ.prompt,
    blindQ.rankingPrompt,
    blindQ.correctAnswer,
    blindQ.overallExplanation,
    blindQ.explanation,
    blindQ.highYieldPearl,
    ...(blindQ.options ?? []),
    ...(blindQ.optionExplanations ?? []),
    ...(blindQ.subStatements ?? []).flatMap((s) => [s.statement, s.text, s.rationale, s.explanation]),
    ...(blindQ.matchingTargets ?? []).flatMap((t) => [t.label, t.description, t.hint, t.rationale]),
    ...(blindQ.rankingItems ?? []).flatMap((r) => [r.label, r.rationale]),
    ...sectionStructures.flatMap((s) => [s.name, s.genericName, s.tradeName]),
  ].filter((val): val is string => typeof val === 'string' && val.length > 0);

  for (const text of textsToCheck) {
    for (const token of leakTokens) {
      const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const rx = new RegExp(`\\b${escaped}\\b`, 'i');
      assert.ok(
        !rx.test(text),
        `Slide ${card.slideNumber} unrevealed Quick Check leaked "${token}" in "${text}"`
      );
    }
  }
}

// Task 5 Fix Round 1 Regression 2: Got It index handling under Missed Only vs standard mode
const missedQueue = ['A', 'B', 'C'];
const nextAfterA = getNextIndexAfterGotIt({
  currentIndex: 0,
  currentLength: missedQueue.length,
  missedOnly: true,
  wasCardMissed: true,
});
assert.equal(nextAfterA, 0, 'Got It under Missed Only must stay at index 0 so B is not skipped');
assert.equal(missedQueue.slice(1)[nextAfterA], 'B');

const nextAfterLast = getNextIndexAfterGotIt({
  currentIndex: 2,
  currentLength: missedQueue.length,
  missedOnly: true,
  wasCardMissed: true,
});
assert.equal(nextAfterLast, 1, 'Got It on last Missed Only card must clamp to remaining last index');

const nextAfterSole = getNextIndexAfterGotIt({
  currentIndex: 0,
  currentLength: 1,
  missedOnly: true,
  wasCardMissed: true,
});
assert.equal(nextAfterSole, 0, 'Got It on sole Missed Only card must return 0');

const nextStandard = getNextIndexAfterGotIt({
  currentIndex: 0,
  currentLength: 3,
  missedOnly: false,
  wasCardMissed: true,
});
assert.equal(nextStandard, 1, 'Got It when Missed Only is off must advance to index 1');

// Final Review Fix Wave Regressions:
// 1. Zero Structure <Roman/Letter> leaks, zero corrupted substituents, zero metabolite leaks,
//    and zero PubChem/PNG metadata on blinded structures across all 38 cards.
const forbiddenMetaboliteTokens = [
  'fosinoprilat',
  'norelgestromin',
  '17-BMP',
  'EXP3174',
  'Dronedarone',
  'Canrenone',
  'enalaprilat',
  'des-ciclesonide',
  'M1 metabolite',
  'diacetolol',
  'benazeprilat',
  'prednisolone',
];

for (const card of cards) {
  const { question: blindQ, sectionStructures } = sanitizeQuickCheckForBlindMode(card, false);
  const stemRefersToStructureLabel = /\bStructure\s+(?:[IVX]+|[A-F])\b/i.test(blindQ.questionStem || '');

  for (const target of blindQ.matchingTargets ?? []) {
    if (!stemRefersToStructureLabel) {
      assert.ok(
        !/\bStructure\s+(?:I{1,3}|IV|V|VI|[A-F])\b/i.test(target.label),
        `Slide ${card.slideNumber} matchingTarget label leaked Structure <X>: "${target.label}"`
      );
    }
    assert.ok(
      !/17(?:alpha|beta)-Structure/i.test(target.label),
      `Slide ${card.slideNumber} matchingTarget label corrupted substituent phrase: "${target.label}"`
    );
  }

  const allBlindTexts: string[] = [
    blindQ.questionStem,
    blindQ.prompt,
    ...(blindQ.options ?? []),
    ...(blindQ.matchingTargets ?? []).map((t) => t.label),
    ...(blindQ.subStatements ?? []).map((s) => s.statement || s.text || ''),
    ...(blindQ.rankingItems ?? []).map((r) => r.label),
  ].filter((val): val is string => typeof val === 'string' && val.length > 0);

  for (const text of allBlindTexts) {
    assert.ok(
      !/\b2-oxo-Structure\b|\bStructure\s+[IVX]+-O-sulfate\b/i.test(text),
      `Slide ${card.slideNumber} corrupted hyphenated chemical phrase: "${text}"`
    );
    for (const met of forbiddenMetaboliteTokens) {
      const escaped = met.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const rx = new RegExp(`\\b${escaped}\\b`, 'i');
      assert.ok(
        !rx.test(text),
        `Slide ${card.slideNumber} pre-reveal Quick Check leaked metabolite/comparator "${met}" in "${text}"`
      );
    }
  }

  for (const s of [...sectionStructures, ...(blindQ.structuresDisplayed ?? [])]) {
    assert.equal(s.cid, undefined, `Slide ${card.slideNumber} blinded structure ${s.id} must scrub cid`);
    assert.equal(s.pubchemUrl, undefined, `Slide ${card.slideNumber} blinded structure ${s.id} must scrub pubchemUrl`);
    assert.equal(
      (s as unknown as Record<string, unknown>).pubChemUrl,
      undefined,
      `Slide ${card.slideNumber} blinded structure ${s.id} must scrub pubChemUrl`
    );
    assert.equal(s.pngUrl, undefined, `Slide ${card.slideNumber} blinded structure ${s.id} must scrub pngUrl`);
    assert.equal(s.pubchemAudit, undefined, `Slide ${card.slideNumber} blinded structure ${s.id} must scrub pubchemAudit`);
  }
}

// Verify substituent integrity on Slides 2, 15, 32, 37, 38
const slide2Blind = sanitizeQuickCheckForBlindMode(cards.find((c) => c.slideNumber === 2)!, false).question;
assert.ok(
  slide2Blind.matchingTargets?.some((t) => t.label.includes('21-chloro 17-propionate')),
  'Slide 2 must preserve 17-propionate substituent phrase'
);
const slide15Blind = sanitizeQuickCheckForBlindMode(cards.find((c) => c.slideNumber === 15)!, false).question;
assert.ok(
  slide15Blind.matchingTargets?.some((t) => t.label.includes('(cilexetil)')),
  'Slide 15 must preserve (cilexetil) prodrug ester moiety'
);
const slide32Blind = sanitizeQuickCheckForBlindMode(cards.find((c) => c.slideNumber === 32)!, false).question;
assert.ok(
  slide32Blind.matchingTargets?.some((t) => t.label.includes('Medoxomil')),
  'Slide 32 must preserve Medoxomil prodrug ester moiety'
);
const slide37Blind = sanitizeQuickCheckForBlindMode(cards.find((c) => c.slideNumber === 37)!, false).question;
assert.ok(
  slide37Blind.matchingTargets?.some((t) => t.label.includes('17alpha-ethynyl')),
  'Slide 37 must preserve 17alpha-ethynyl substituent phrase'
);
const slide38Blind = sanitizeQuickCheckForBlindMode(cards.find((c) => c.slideNumber === 38)!, false).question;
assert.ok(
  slide38Blind.matchingTargets?.some((t) => t.label.includes('17alpha-ethinyl')),
  'Slide 38 must preserve 17alpha-ethinyl substituent phrase'
);

// 2. Blind Cheat-Sheet metabolite/comparator regression assertions
for (const token of [
  'fosinoprilat',
  'norelgestromin',
  'M1 metabolite',
  'enalaprilat',
  'canrenone',
  'des-ciclesonide',
]) {
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rx = new RegExp(`\\b${escaped}\\b`, 'i');
  assert.ok(!rx.test(mdBlind), `Blind Cheat-Sheet must contain zero occurrences of "${token}"`);
}

// 3. SmilesCanvas offline & blindPreReveal source contracts
const matchSource = fs.readFileSync(
  path.resolve(process.cwd(), 'src/components/StructureDragDropMatch.tsx'),
  'utf8'
);
assert.ok(
  matchSource.includes('SmilesCanvas'),
  'StructureDragDropMatch.tsx must import and render SmilesCanvas'
);
assert.ok(
  !/<SmilesCanvas[\s\S]*?\bcid=/.test(matchSource),
  'StructureDragDropMatch.tsx must omit cid on <SmilesCanvas>'
);
assert.ok(
  matchSource.includes('blindPreReveal'),
  'StructureDragDropMatch.tsx must support blindPreReveal to hide Solve pre-reveal'
);
assert.ok(
  !/<SmilesCanvas[\s\S]*?\b(?:cid|fallbackImageUrl)=/.test(modalSource),
  'FinalExamCheatSheetModal.tsx must omit cid= and fallbackImageUrl= on <SmilesCanvas>'
);

const docQuestionSource = fs.readFileSync(
  path.resolve(process.cwd(), 'src/components/DocumentQuestionItem.tsx'),
  'utf8'
);
assert.ok(
  docQuestionSource.includes('blindPreReveal'),
  'DocumentQuestionItem.tsx must support blindPreReveal'
);

const blindDrillSource = fs.readFileSync(
  path.resolve(process.cwd(), 'src/components/FinalExamBlindDrill.tsx'),
  'utf8'
);
assert.ok(
  blindDrillSource.includes('blindPreReveal={!isRevealed}'),
  'FinalExamBlindDrill.tsx must pass blindPreReveal={!isRevealed} to DocumentQuestionItem'
);

console.log('✓ Final Exam Blind Drill Builder & Cumulative Bank passed.');
