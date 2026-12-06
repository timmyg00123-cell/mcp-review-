import assert from 'node:assert';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type {
  ClassComparisonTableData,
  ComparisonTableBlock,
  ComparisonTableColumn,
} from '../src/types/guidedLesson';
import {
  ClassComparisonTable,
  isExamQuizCell,
} from '../src/components/guided/ClassComparisonTable';
import { ComparisonTableCard } from '../src/components/guided/ComparisonTableCard';

console.log('Testing ClassComparisonTable and ComparisonTableCard...');

const decodeHtml = (html: string) =>
  html
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"');

// 1. Unit tests for isExamQuizCell
const defaultCol: ComparisonTableColumn = { key: 'halfLife', label: 'Half-Life', unit: 'h' };
const examCol: ComparisonTableColumn = {
  key: 'potency',
  label: 'Relative Potency',
  emphasis: 'exam',
};

assert.strictEqual(
  isExamQuizCell(examCol, undefined),
  false,
  'isExamQuizCell must return false when cell is undefined'
);
assert.strictEqual(
  isExamQuizCell(examCol, { value: '40x' }),
  true,
  'isExamQuizCell must return true when column emphasis is exam'
);
assert.strictEqual(
  isExamQuizCell(defaultCol, { value: 'High', tone: 'exam' }),
  true,
  'isExamQuizCell must return true when cell tone is exam'
);
assert.strictEqual(
  isExamQuizCell(defaultCol, { value: 'Monitor', tone: 'warning' }),
  true,
  'isExamQuizCell must return true when cell tone is warning'
);
assert.strictEqual(
  isExamQuizCell(defaultCol, { value: 'Contraindicated', tone: 'negative' }),
  true,
  'isExamQuizCell must return true when cell tone is negative'
);
assert.strictEqual(
  isExamQuizCell(defaultCol, {
    value: '80%',
    tone: 'positive',
    structureReason: 'Phenoxy ring increases lipophilicity and GI absorption.',
  }),
  true,
  'isExamQuizCell must return true when cell has a structureReason'
);
assert.strictEqual(
  isExamQuizCell(defaultCol, { value: '2 h', tone: 'neutral' }),
  false,
  'isExamQuizCell must return false for default column and neutral cell without structureReason'
);
assert.strictEqual(
  isExamQuizCell(defaultCol, { value: '95%', tone: 'positive' }),
  false,
  'isExamQuizCell must return false for default column and positive cell without structureReason'
);

// Fixture data
const sampleTableData: ClassComparisonTableData = {
  title: 'Loop Diuretics PK/PD Comparison',
  caption: 'Compare relative potency and oral bioavailability across loop sulfonamides.',
  columns: [
    { key: 'potency', label: 'Relative Potency', emphasis: 'exam' },
    { key: 'bioavailability', label: 'Oral F', unit: '%' },
    { key: 'halfLife', label: 't1/2', unit: 'h' },
    { key: 'toxicity', label: 'Key Trap' },
  ],
  rows: [
    {
      id: 'furosemide',
      drugName: 'Furosemide',
      tradeName: 'Lasix',
      linkedId: 'state-furosemide',
      isPrototype: true,
      cells: {
        potency: {
          value: '1x (Prototype)',
          tone: 'exam',
          structureReason: 'Baseline furfurylamino-substituted sulfamoylbenzoic acid.',
        },
        bioavailability: { value: '10-100% (Erratic)', tone: 'warning' },
        halfLife: { value: '1.5 h', tone: 'neutral' },
        toxicity: { value: 'Ototoxicity', tone: 'negative' },
      },
    },
    {
      id: 'bumetanide',
      drugName: 'Bumetanide',
      tradeName: 'Bumex',
      linkedId: 'state-bumetanide',
      cells: {
        potency: {
          value: '40x',
          tone: 'exam',
          structureReason: 'Phenoxy group at C3 boosts NKCC2 binding affinity 40-fold.',
        },
        bioavailability: { value: '80-95%', tone: 'positive' },
        halfLife: { value: '1.0 h', tone: 'neutral' },
        toxicity: { value: 'Myalgia', tone: 'neutral' },
      },
    },
  ],
};

// 2. ClassComparisonTable SSR - Normal Mode
const normalHtml = decodeHtml(
  renderToStaticMarkup(
    React.createElement(ClassComparisonTable, {
      data: sampleTableData,
      selectedLinkedId: 'state-furosemide',
    })
  )
);

assert.ok(
  normalHtml.includes('Loop Diuretics PK/PD Comparison'),
  'Normal mode must render table title'
);
assert.ok(
  normalHtml.includes('Compare relative potency and oral bioavailability'),
  'Normal mode must render table caption'
);
assert.ok(normalHtml.includes('Relative Potency'), 'Normal mode must render column labels');
assert.ok(normalHtml.includes('Furosemide'), 'Normal mode must render row drugName');
assert.ok(normalHtml.includes('Lasix'), 'Normal mode must render row tradeName');
assert.ok(normalHtml.includes('40x'), 'Normal mode must render exam cell values');
assert.ok(normalHtml.includes('1.5 h'), 'Normal mode must render neutral cell values');
assert.ok(
  normalHtml.includes('Quiz Exam Cells'),
  'Normal mode must render Quiz Exam Cells toggle button'
);
assert.ok(normalHtml.includes('Why?'), 'Normal mode must render Why? button for cells with structureReason');

// 3. ClassComparisonTable SSR - Quiz Mode (defaultQuizMode = true)
const quizHtml = decodeHtml(
  renderToStaticMarkup(
    React.createElement(ClassComparisonTable, {
      data: sampleTableData,
      defaultQuizMode: true,
    })
  )
);

assert.ok(
  quizHtml.includes('Exit Quiz Mode'),
  'Quiz mode must render Exit Quiz Mode toggle button'
);
assert.ok(
  quizHtml.includes('0 / 4 revealed'),
  'Quiz mode must render progress badge showing 0 / 4 revealed for the 4 exam quiz cells'
);
assert.ok(quizHtml.includes('Reveal All'), 'Quiz mode must render Reveal All button');
assert.ok(quizHtml.includes('Reveal'), 'Quiz mode must render Reveal pill buttons');
assert.ok(
  !quizHtml.includes('40x'),
  'Quiz mode must mask exam cell value "40x" before reveal'
);
assert.ok(
  !quizHtml.includes('10-100% (Erratic)'),
  'Quiz mode must mask warning cell value before reveal'
);
assert.ok(
  !quizHtml.includes('Ototoxicity'),
  'Quiz mode must mask negative cell value before reveal'
);
assert.ok(
  quizHtml.includes('1.5 h') && quizHtml.includes('80-95%'),
  'Quiz mode must still show non-exam neutral/positive cells without structureReason'
);

// 4. ComparisonTableCard SSR
const sampleBlock: ComparisonTableBlock = {
  type: 'comparison-table',
  id: 'cmp-loops-1',
  title: 'Loop Diuretic Class PK/PD Matrix',
  caption: 'High-yield exam numbers across sulfonamide loop diuretics.',
  columns: sampleTableData.columns,
  rows: sampleTableData.rows,
  takeaway: 'Bumetanide is 40x more potent than furosemide on a mg-for-mg basis (1 mg = 40 mg).',
};

const cardHtml = decodeHtml(
  renderToStaticMarkup(React.createElement(ComparisonTableCard, { block: sampleBlock }))
);

assert.ok(
  cardHtml.includes('Class PK/PD Comparison'),
  'ComparisonTableCard must render Class PK/PD Comparison badge'
);
assert.ok(
  cardHtml.includes('Loop Diuretic Class PK/PD Matrix'),
  'ComparisonTableCard must render block title'
);
assert.ok(
  cardHtml.includes('High-yield exam numbers across sulfonamide loop diuretics.'),
  'ComparisonTableCard must render block caption'
);
assert.ok(
  cardHtml.includes('Bumetanide is 40x more potent than furosemide'),
  'ComparisonTableCard must render block takeaway'
);
assert.ok(
  cardHtml.includes('Furosemide') && cardHtml.includes('40x'),
  'ComparisonTableCard must render embedded ClassComparisonTable rows and values'
);

console.log('All ClassComparisonTable and ComparisonTableCard tests passed!');
