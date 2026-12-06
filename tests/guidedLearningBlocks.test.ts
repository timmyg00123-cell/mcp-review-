import assert from 'node:assert';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HEART_FAILURE_GUIDED_LESSON } from '../src/data/guidedLessons/heartFailureGuidedLesson';
import type {
  MoietyRoleBlock,
  PerturbationLabBlock,
  ContrastCheckBlock,
  RadialMapBlock,
} from '../src/types/guidedLesson';
import { CascadeSpineBar } from '../src/components/guided/CascadeSpineBar';
import { MoietyRoleCard } from '../src/components/guided/MoietyRoleCard';
import {
  PerturbationLabCard,
  buildStateComparisonTable,
} from '../src/components/guided/PerturbationLabCard';
import { ContrastCheckCard } from '../src/components/guided/ContrastCheckCard';
import { RadialMapCard } from '../src/components/guided/RadialMapCard';

console.log('Testing guided learning adaptive block components...');

const decodeHtml = (html: string) =>
  html
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"');

const allBlocks = HEART_FAILURE_GUIDED_LESSON.chapters.flatMap((c) => c.blocks);
const moietyBlock = allBlocks.find((b): b is MoietyRoleBlock => b.type === 'moiety-role');
const perturbationBlock = allBlocks.find(
  (b): b is PerturbationLabBlock => b.type === 'perturbation-lab'
);
const trapBlock = allBlocks.find(
  (b): b is ContrastCheckBlock => b.type === 'contrast-check' && b.mode === 'trap-picker'
);
const matrixBlock = allBlocks.find(
  (b): b is ContrastCheckBlock => b.type === 'contrast-check' && b.mode === 'tradeoff-matrix'
);

assert.ok(moietyBlock, 'Fixture must include MoietyRoleBlock');
assert.ok(perturbationBlock, 'Fixture must include PerturbationLabBlock');
assert.ok(trapBlock, 'Fixture must include trap-picker ContrastCheckBlock');
assert.ok(matrixBlock, 'Fixture must include tradeoff-matrix ContrastCheckBlock');

const radialBlock: RadialMapBlock = {
  type: 'radial-map',
  id: 'radial-test-1',
  title: 'Prodrug & Active Metabolite Hub',
  centerLabel: 'Sacubitril (Prodrug)',
  centerSmiles: 'CCOC(=O)[C@H](C)C[C@@H](CC1=CC=C(C=C1)C1=CC=CC=C1)NC(=O)CCC(O)=O',
  centerRole: 'Ester prodrug cleaved by CES1 to active LBQ657',
  branches: [
    {
      id: 'branch-lbq657',
      arrowLabel: 'CES1 Esterase Cleavage',
      targetName: 'Sacubitrilat (LBQ657)',
      targetSmiles: 'C[C@H](C[C@@H](CC1=CC=C(C=C1)C1=CC=CC=C1)NC(=O)CCC(O)=O)C(O)=O',
      highlightSmarts: 'C(=O)O',
      highlightColor: '#10b981',
      effectSummary: 'Free carboxylate coordinates active-site Zn2+ of neprilysin.',
    },
    {
      id: 'branch-valsartan',
      arrowLabel: 'Co-crystal Partner',
      targetName: 'Valsartan',
      targetSmiles: 'CCCCC(=O)N(CC1=CC=C(C=C1)C1=CC=CC=C1C1=NNN=N1)[C@@H](C(C)C)C(O)=O',
      highlightSmarts: 'c1nnnn1',
      highlightColor: '#3b82f6',
      effectSummary: 'AT1 receptor blockade prevents Angiotensin II surge.',
    },
  ],
};

// 1. CascadeSpineBar
const cascadeHtml = decodeHtml(
  renderToStaticMarkup(
    React.createElement(CascadeSpineBar, {
      clinicalProblem: HEART_FAILURE_GUIDED_LESSON.cascadeIntro.clinicalProblem,
      pathophysiologySummary: HEART_FAILURE_GUIDED_LESSON.cascadeIntro.pathophysiologySummary,
      stages: HEART_FAILURE_GUIDED_LESSON.cascadeIntro.stages,
      activeChapterId: HEART_FAILURE_GUIDED_LESSON.chapters[0].id,
      onSelectChapter: () => {},
    })
  )
);
assert.ok(
  cascadeHtml.includes(HEART_FAILURE_GUIDED_LESSON.cascadeIntro.clinicalProblem),
  'CascadeSpineBar must render clinicalProblem'
);
assert.ok(
  cascadeHtml.includes(HEART_FAILURE_GUIDED_LESSON.cascadeIntro.stages[0].title),
  'CascadeSpineBar must render stage titles'
);

// 2. MoietyRoleCard
const moietyHtml = decodeHtml(
  renderToStaticMarkup(React.createElement(MoietyRoleCard, { block: moietyBlock }))
);
assert.ok(moietyHtml.includes(moietyBlock.title), 'MoietyRoleCard must render title');
assert.ok(moietyHtml.includes(moietyBlock.drugName), 'MoietyRoleCard must render drugName');
assert.ok(moietyHtml.includes('All'), 'MoietyRoleCard must render All filter pill');
assert.ok(moietyHtml.includes('PD'), 'MoietyRoleCard must render PD filter pill');
assert.ok(moietyHtml.includes('PK'), 'MoietyRoleCard must render PK filter pill');
assert.ok(
  moietyHtml.includes('Show All Highlights'),
  'MoietyRoleCard must render Show All Highlights toggle button'
);
assert.ok(
  moietyHtml.includes('Copy SMILES'),
  'MoietyRoleCard must render Copy SMILES action button'
);
assert.ok(
  moietyHtml.includes('Zoom / Compare'),
  'MoietyRoleCard must render Zoom / Compare action button'
);
assert.ok(
  moietyHtml.includes(moietyBlock.moieties[0].label),
  'MoietyRoleCard must render moiety labels'
);

const moietyBlockWithExamples: MoietyRoleBlock = {
  ...moietyBlock,
  moieties: moietyBlock.moieties.map((m, idx) =>
    idx === 0 ? { ...m, exampleDrugs: ['Riociguat', 'Vericiguat'] } : m
  ),
};
const moietyExamplesHtml = decodeHtml(
  renderToStaticMarkup(
    React.createElement(MoietyRoleCard, { block: moietyBlockWithExamples })
  )
);
assert.ok(
  moietyExamplesHtml.includes('Drugs using this logic:'),
  'MoietyRoleCard must render "Drugs using this logic:" label when exampleDrugs are provided'
);
assert.ok(
  moietyExamplesHtml.includes('Riociguat'),
  'MoietyRoleCard must render example drug chips when exampleDrugs are provided'
);

// 3. PerturbationLabCard
const perturbationHtml = decodeHtml(
  renderToStaticMarkup(
    React.createElement(PerturbationLabCard, { block: perturbationBlock })
  )
);
assert.ok(
  perturbationHtml.includes(perturbationBlock.title),
  'PerturbationLabCard must render title'
);
assert.ok(
  perturbationHtml.includes(perturbationBlock.states[0].label),
  'PerturbationLabCard must render state toggle buttons'
);
assert.ok(
  perturbationHtml.includes('Mechanistic Why'),
  'PerturbationLabCard must render Mechanistic Why box'
);
assert.ok(
  perturbationHtml.includes('Click highlighted site') ||
    perturbationHtml.includes('Modify This Group'),
  'PerturbationLabCard must render on-molecule interaction prompt'
);
assert.ok(
  perturbationHtml.includes('Next Modification'),
  'PerturbationLabCard must render Next Modification quick-cycle button'
);
assert.ok(
  perturbationHtml.includes('Compare All States'),
  'PerturbationLabCard must render Compare All States toggle button'
);
assert.ok(
  perturbationHtml.includes('Baseline'),
  'PerturbationLabCard must render Baseline / delta status indicator under SSR'
);

// 3b. buildStateComparisonTable pure helper
const derivedTable = buildStateComparisonTable(perturbationBlock);
const expectedLabels = Array.from(
  new Set(perturbationBlock.states.flatMap((s) => s.metrics.map((m) => m.label)))
);
assert.deepStrictEqual(
  derivedTable.columns.map((c) => c.label),
  expectedLabels,
  'buildStateComparisonTable must collect unique metric labels in order across states'
);
assert.strictEqual(
  derivedTable.rows.length,
  perturbationBlock.states.length,
  'buildStateComparisonTable must create one row per state'
);
perturbationBlock.states.forEach((state, i) => {
  const row = derivedTable.rows[i];
  assert.strictEqual(row.id, state.id, 'row id must match state id');
  assert.strictEqual(row.linkedId, state.id, 'row linkedId must match state id');
  assert.strictEqual(row.drugName, state.label, 'row drugName must match state label');
  assert.strictEqual(
    Boolean(row.isPrototype),
    state.id === perturbationBlock.baselineStateId,
    'buildStateComparisonTable must mark baselineStateId as isPrototype: true'
  );
  for (const metric of state.metrics) {
    const col = derivedTable.columns.find((c) => c.label === metric.label);
    assert.ok(col, `column for metric "${metric.label}" must exist`);
    assert.strictEqual(
      row.cells[col.key]?.value,
      metric.value,
      `cell value for "${metric.label}" must match metric value`
    );
  }
});

// 4. ContrastCheckCard (trap-picker & tradeoff-matrix)
const trapHtml = decodeHtml(
  renderToStaticMarkup(React.createElement(ContrastCheckCard, { block: trapBlock }))
);
assert.ok(trapHtml.includes(trapBlock.title), 'ContrastCheckCard trap-picker must render title');
assert.ok(
  trapHtml.includes('Reveal Check'),
  'ContrastCheckCard trap-picker must render Reveal Check button'
);

const matrixHtml = decodeHtml(
  renderToStaticMarkup(React.createElement(ContrastCheckCard, { block: matrixBlock }))
);
assert.ok(
  matrixHtml.includes(matrixBlock.title),
  'ContrastCheckCard tradeoff-matrix must render title'
);
assert.ok(
  matrixHtml.includes(matrixBlock.items[0].verdictLabel),
  'ContrastCheckCard tradeoff-matrix must render verdictLabel'
);
assert.ok(
  matrixHtml.includes(matrixBlock.revealTakeaway),
  'ContrastCheckCard tradeoff-matrix must render revealTakeaway'
);

// 5. RadialMapCard
const radialHtml = decodeHtml(
  renderToStaticMarkup(React.createElement(RadialMapCard, { block: radialBlock }))
);
assert.ok(radialHtml.includes(radialBlock.title), 'RadialMapCard must render title');
assert.ok(radialHtml.includes(radialBlock.centerLabel), 'RadialMapCard must render centerLabel');
assert.ok(
  radialHtml.includes(radialBlock.branches[0].targetName),
  'RadialMapCard must render branch targetName'
);
assert.ok(
  radialHtml.includes(radialBlock.branches[0].arrowLabel),
  'RadialMapCard must render branch arrowLabel'
);
assert.ok(
  radialHtml.includes('<svg') && radialHtml.includes('<marker'),
  'RadialMapCard must render SVG hub-and-spoke connector arrows with <marker> arrowheads'
);
assert.ok(
  radialHtml.includes('<line') || radialHtml.includes('<path'),
  'RadialMapCard must render SVG connector lines between hub and spokes'
);

// Verify RadialMapCard handles 3 and 4 branches cleanly under SSR
const radial4Branches: RadialMapBlock = {
  ...radialBlock,
  id: 'radial-test-4',
  branches: [
    ...radialBlock.branches,
    {
      id: 'branch-3',
      arrowLabel: 'Lipophilic Tail',
      targetName: 'Analog C',
      targetSmiles: 'CCCC(=O)O',
      effectSummary: 'Increases plasma protein binding and half-life.',
    },
    {
      id: 'branch-4',
      arrowLabel: 'Fluorination',
      targetName: 'Analog D',
      targetSmiles: 'FC1=CC=CC=C1C(=O)O',
      effectSummary: 'Blocks CYP450 para-hydroxylation.',
    },
  ],
};
const radial4Html = decodeHtml(
  renderToStaticMarkup(React.createElement(RadialMapCard, { block: radial4Branches }))
);
assert.ok(
  radial4Html.includes('Analog C') && radial4Html.includes('Analog D'),
  'RadialMapCard must render all 4 branches symmetrically under SSR'
);

// 5b. RadialMapCard with comparisonTable
const radialWithTable: RadialMapBlock = {
  ...radialBlock,
  id: 'radial-test-table',
  comparisonTable: {
    title: 'ARNI Component PK Comparison',
    columns: [
      { key: 'bioavail', label: 'Bioavailability', unit: '%', emphasis: 'exam' },
      { key: 'halfLife', label: 'Half-life', unit: 'h' },
    ],
    rows: [
      {
        id: 'row-lbq657',
        drugName: 'Sacubitrilat (LBQ657)',
        linkedId: 'branch-lbq657',
        cells: {
          bioavail: {
            value: '>60%',
            tone: 'exam',
            structureReason: 'Ethyl ester prodrug masks polar carboxylate during GI absorption.',
          },
          halfLife: { value: '11.5 h', tone: 'positive' },
        },
      },
      {
        id: 'row-valsartan',
        drugName: 'Valsartan',
        linkedId: 'branch-valsartan',
        cells: {
          bioavail: { value: '23%', tone: 'warning' },
          halfLife: { value: '6 h', tone: 'neutral' },
        },
      },
    ],
  },
};
const radialTableHtml = decodeHtml(
  renderToStaticMarkup(React.createElement(RadialMapCard, { block: radialWithTable }))
);
assert.ok(
  radialTableHtml.includes('Quiz Exam Cells'),
  'RadialMapCard must render ClassComparisonTable Quiz Exam Cells toggle when comparisonTable is provided'
);
assert.ok(
  radialTableHtml.includes('Bioavailability') && radialTableHtml.includes('>60%') && radialTableHtml.includes('11.5 h'),
  'RadialMapCard must render comparisonTable column headers and cell values'
);

console.log('All guidedLearningBlocks tests passed!');
