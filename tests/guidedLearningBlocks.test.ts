import assert from 'node:assert';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CLASS_LESSONS_BY_ID } from '../src/data/classLessons';
import { MODULE_INTROS } from '../src/data/classLessons/moduleIntros';
import type {
  MoietyRoleBlock,
  PerturbationLabBlock,
  ContrastCheckBlock,
  RadialMapBlock,
} from '../src/types/guidedLesson';
import { CascadeSpineBar } from '../src/components/guided/CascadeSpineBar';
import {
  MoietyRoleCard,
  isInteractiveMoiety,
  shouldExpandMoietyDetails,
} from '../src/components/guided/MoietyRoleCard';
import {
  mergeActiveAndHoveredHighlights,
  computeGhostBondAnchor,
  getGhostPillTransform,
  staggerGhostBondAnchors,
} from '../src/components/SmilesCanvas';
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

const allBlocks = [
  ...Object.values(CLASS_LESSONS_BY_ID).flatMap((l) => l.extraBlocks ?? []),
  ...Object.values(MODULE_INTROS).flatMap((i) => (i.comparisonSections ?? []).flatMap((s) => s.blocks)),
];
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

// 1. CascadeSpineBar (generator-produced cascade data; authored modules use ModuleIntroPanel)
const cascadeFixture = {
  clinicalProblem: 'Reduced cardiac output with neurohormonal compensation',
  pathophysiologySummary: 'Low output triggers SNS and RAAS activation, raising rate, afterload and volume.',
  stages: [
    {
      id: 'stage-low-output',
      stepNumber: 1,
      title: 'Reduced cardiac output',
      description: 'Stroke volume falls and filling pressures rise.',
      consequences: ['Congestion', 'Reduced renal perfusion'],
      targetChapterIds: ['chapter-a'],
    },
  ],
};

const cascadeHtml = decodeHtml(
  renderToStaticMarkup(
    React.createElement(CascadeSpineBar, {
      clinicalProblem: cascadeFixture.clinicalProblem,
      pathophysiologySummary: cascadeFixture.pathophysiologySummary,
      stages: cascadeFixture.stages,
      activeChapterId: 'chapter-a',
      onSelectChapter: () => {},
    })
  )
);
assert.ok(
  cascadeHtml.includes(cascadeFixture.clinicalProblem),
  'CascadeSpineBar must render clinicalProblem'
);
assert.ok(
  cascadeHtml.includes(cascadeFixture.stages[0].title),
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

// 2b. MoietyRoleCard helpers: isInteractiveMoiety & shouldExpandMoietyDetails
assert.strictEqual(
  isInteractiveMoiety({ smarts: 'c1ccccc1' }),
  true,
  'Moiety with non-empty SMARTS and without isConceptual must be interactive'
);
assert.strictEqual(
  isInteractiveMoiety({ smarts: undefined }),
  false,
  'Moiety without SMARTS must not be interactive'
);
assert.strictEqual(
  isInteractiveMoiety({ smarts: '   ' }),
  false,
  'Moiety with whitespace-only SMARTS must not be interactive'
);
assert.strictEqual(
  isInteractiveMoiety({ smarts: 'c1ccccc1', isConceptual: true }),
  false,
  'Moiety with isConceptual: true must not be interactive even when SMARTS is provided'
);

assert.strictEqual(
  shouldExpandMoietyDetails({ isSelected: false, showAllHighlights: false }),
  false,
  'Details must stay collapsed when neither selected nor showAllHighlights'
);
assert.strictEqual(
  shouldExpandMoietyDetails({ isSelected: false, showAllHighlights: true }),
  false,
  'Details must stay collapsed when showAllHighlights is true without selection'
);
assert.strictEqual(
  shouldExpandMoietyDetails({ isSelected: true, showAllHighlights: false }),
  true,
  'Details must expand when isSelected is true'
);
assert.strictEqual(
  shouldExpandMoietyDetails({ isSelected: true, showAllHighlights: true }),
  true,
  'Details must expand when isSelected is true regardless of showAllHighlights'
);

// 2c. MoietyRoleCard SSR: conceptual moiety renders as static <div> with "Conceptual / Domain", not <button>
const conceptualBlock: MoietyRoleBlock = {
  type: 'moiety-role',
  id: 'moiety-conceptual-test',
  title: 'Conceptual & Prototype Contrast Test',
  drugName: 'Dobutamine',
  smiles: 'CC(CCc1ccc(O)cc1)NCCc1ccc(O)c(O)c1',
  moieties: [
    {
      id: 'conceptual-no-smarts',
      label: 'Racemic Stereochemistry Balance',
      roleType: 'PD',
      colorHex: '#10b981',
      smarts: undefined,
      summary: 'Mixed (-)/(+) enantiomer activity yields net beta-1 inotropy.',
      clinicalImpact: 'Minimal net alpha-1 vasoconstriction.',
    },
    {
      id: 'conceptual-flagged',
      label: 'Clinical Hemodynamic Profile',
      roleType: 'PK',
      colorHex: '#f59e0b',
      smarts: 'c1ccccc1',
      isConceptual: true,
      summary: 'Short IV half-life (~2 min) permits rapid titration.',
      clinicalImpact: 'Requires continuous infusion.',
    },
    {
      id: 'interactive-prototype-contrast',
      label: 'N-Aralkyl Bulk',
      roleType: 'PD',
      colorHex: '#2563eb',
      smarts: 'NCCc1ccc(O)cc1',
      summary: 'Bulky phenylethyl substituent biases binding toward beta-1 receptors.',
      clinicalImpact: 'Reduces alpha-1 pressor liability compared with norepinephrine.',
      whyItMatters: 'Beta-1 selectivity boosts contractility with less afterload increase.',
      vsPrototype: {
        prototypeName: 'Epinephrine',
        difference: 'Replaces small N-methyl with bulky N-4-hydroxyphenylethyl group.',
      },
      preserveSmarts: true,
    },
  ],
};

const conceptualHtml = decodeHtml(
  renderToStaticMarkup(React.createElement(MoietyRoleCard, { block: conceptualBlock }))
);
const buttonContents = [...conceptualHtml.matchAll(/<button\b[^>]*>([\s\S]*?)<\/button>/g)].map(
  (m) => m[1]
);
assert.ok(
  conceptualHtml.includes('Conceptual / Domain'),
  'Conceptual moiety must render "Conceptual / Domain" badge'
);
assert.ok(
  /<div[^>]*class="[^"]*rounded-xl[^"]*"[^>]*>[\s\S]*?Racemic Stereochemistry Balance[\s\S]*?Conceptual \/ Domain/.test(
    conceptualHtml
  ),
  'Conceptual moiety without SMARTS must render inside a static <div>'
);
assert.ok(
  buttonContents.every((c) => !c.includes('Racemic Stereochemistry Balance')),
  'Conceptual moiety without SMARTS must not render inside a <button>'
);
assert.ok(
  buttonContents.every((c) => !c.includes('Clinical Hemodynamic Profile')),
  'Moiety with isConceptual: true must not render inside a <button>'
);
assert.ok(
  buttonContents.some((c) => c.includes('N-Aralkyl Bulk')),
  'Interactive moiety must render inside a <button>'
);

// Collapsed card (default) with vsPrototype shows compact badge and hides expanded details
assert.ok(
  conceptualHtml.includes('vs. Epinephrine'),
  'Collapsed card with vsPrototype must show compact "vs. Epinephrine" badge'
);
assert.ok(
  !conceptualHtml.includes('Why it matters:') &&
    !conceptualHtml.includes(conceptualBlock.moieties[2].whyItMatters!),
  'Collapsed card must hide full whyItMatters callout'
);
assert.ok(
  !conceptualHtml.includes(conceptualBlock.moieties[2].vsPrototype!.difference),
  'Collapsed card must hide full vsPrototype.difference callout'
);

// 2d. showAllHighlights toggled without selection still hides whyItMatters & vsPrototype.difference
const showAllUnselectedHtml = decodeHtml(
  renderToStaticMarkup(
    React.createElement(MoietyRoleCard, {
      block: conceptualBlock,
      initialShowAllHighlights: true,
    })
  )
);
assert.ok(
  showAllUnselectedHtml.includes('vs. Epinephrine'),
  'When showAllHighlights is toggled without selection, compact "vs. Epinephrine" badge must remain visible'
);
assert.ok(
  !showAllUnselectedHtml.includes('Why it matters:') &&
    !showAllUnselectedHtml.includes(conceptualBlock.moieties[2].whyItMatters!) &&
    !showAllUnselectedHtml.includes(conceptualBlock.moieties[2].vsPrototype!.difference),
  'When showAllHighlights is toggled without selection, whyItMatters and vsPrototype.difference must stay hidden'
);

// 2e. Selected card expands whyItMatters and vsPrototype.difference
const selectedCardHtml = decodeHtml(
  renderToStaticMarkup(
    React.createElement(MoietyRoleCard, {
      block: conceptualBlock,
      initialSelectedIds: ['interactive-prototype-contrast'],
    })
  )
);
assert.ok(
  selectedCardHtml.includes('Why it matters:') &&
    selectedCardHtml.includes(conceptualBlock.moieties[2].whyItMatters!),
  'Selected card must expand "Why it matters:" callout'
);
assert.ok(
  selectedCardHtml.includes('vs. Epinephrine:') &&
    selectedCardHtml.includes(conceptualBlock.moieties[2].vsPrototype!.difference),
  'Selected card must expand full vsPrototype difference callout'
);

// 2f. SmilesCanvas mergeActiveAndHoveredHighlights paint order: CORE first, PD/PK/PRODRUG/TOXICITY on top, hovered last
const paintOrderHighlights = mergeActiveAndHoveredHighlights({
  interactiveRegions: [
    { id: 'pd-1', label: 'PD Group', smarts: 'O', color: '#10b981', roleType: 'PD', preserveSmarts: true },
    { id: 'core-1', label: 'Core Scaffold', smarts: 'c1ccccc1', color: '#0ea5e9', roleType: 'CORE' },
    { id: 'pk-1', label: 'PK Handle', smarts: 'N', color: '#f59e0b', roleType: 'PK' },
  ],
  activeRegionIds: ['pd-1', 'core-1', 'pk-1'],
  hoveredRegionId: 'core-1',
});
assert.deepStrictEqual(
  paintOrderHighlights.map((h) => h.id),
  ['pd-1', 'pk-1', 'core-1'],
  'Hovered region must paint last even when its roleType is CORE'
);
const nonHoveredPaintOrder = mergeActiveAndHoveredHighlights({
  interactiveRegions: [
    { id: 'pd-1', label: 'PD Group', smarts: 'O', color: '#10b981', roleType: 'PD', preserveSmarts: true },
    { id: 'core-1', label: 'Core Scaffold', smarts: 'c1ccccc1', color: '#0ea5e9', roleType: 'CORE' },
    { id: 'pk-1', label: 'PK Handle', smarts: 'N', color: '#f59e0b', roleType: 'PK' },
  ],
  activeRegionIds: ['pd-1', 'core-1', 'pk-1'],
});
assert.deepStrictEqual(
  nonHoveredPaintOrder.map((h) => h.id),
  ['core-1', 'pd-1', 'pk-1'],
  'CORE region must paint first, followed by PD/PK regions in order'
);
assert.strictEqual(
  nonHoveredPaintOrder[1].preserveSmarts,
  true,
  'preserveSmarts must propagate onto ResolvedHighlight'
);
assert.strictEqual(
  nonHoveredPaintOrder[0].roleType,
  'CORE',
  'roleType must propagate onto ResolvedHighlight'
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

// 6. computeGhostBondAnchor & getGhostPillTransform geometry helpers
const centerAnchor = computeGhostBondAnchor(50, 50);
assert.deepStrictEqual(
  centerAnchor,
  { x2Pct: 50, y2Pct: 8 },
  'computeGhostBondAnchor at center (50, 50) must route to the top atom-free margin (y=8)'
);

const lowerAnchor = computeGhostBondAnchor(70, 70);
assert.deepStrictEqual(
  lowerAnchor,
  { x2Pct: 75, y2Pct: 92 },
  'computeGhostBondAnchor in lower half must route to the bottom atom-free margin (y=92) with outward x nudge'
);

const clampedCorner = computeGhostBondAnchor(90, 90);
assert.deepStrictEqual(
  clampedCorner,
  { x2Pct: 92, y2Pct: 92 },
  'computeGhostBondAnchor must clamp x2Pct and y2Pct to [8, 92]'
);

const clampedMinCorner = computeGhostBondAnchor(10, 10);
assert.deepStrictEqual(
  clampedMinCorner,
  { x2Pct: 8, y2Pct: 8 },
  'computeGhostBondAnchor must clamp minimum coordinates to 8'
);

assert.strictEqual(
  getGhostPillTransform(90, 8),
  'translate(-100%, -50%)',
  'Right-edge ghost pill must anchor its right edge inside the canvas'
);
assert.strictEqual(
  getGhostPillTransform(10, 8),
  'translate(0%, -50%)',
  'Left-edge ghost pill must anchor its left edge inside the canvas'
);
assert.strictEqual(
  getGhostPillTransform(50, 92),
  'translate(-50%, -50%)',
  'Center-bottom ghost pill must center horizontally in the bottom margin'
);

const staggeredThreePills = staggerGhostBondAnchors([
  { x2Pct: 50, y2Pct: 8 },
  { x2Pct: 50, y2Pct: 8 },
  { x2Pct: 50, y2Pct: 8 },
]);
assert.strictEqual(staggeredThreePills[0].y2Pct, 8);
assert.strictEqual(staggeredThreePills[1].y2Pct, 92);
assert.ok(
  Math.abs(staggeredThreePills[2].x2Pct - 50) >= 26 &&
    staggeredThreePills[2].x2Pct >= 8 &&
    staggeredThreePills[2].x2Pct <= 92,
  '3rd colliding ghost pill must nudge horizontally away and stay clamped to [8, 92]'
);
for (let i = 0; i < staggeredThreePills.length; i++) {
  for (let j = 0; j < i; j++) {
    const a = staggeredThreePills[i];
    const b = staggeredThreePills[j];
    assert.ok(
      !(Math.abs(a.y2Pct - b.y2Pct) < 10 && Math.abs(a.x2Pct - b.x2Pct) < 26),
      `Staggered pills ${i} and ${j} must not collide`
    );
  }
}

const edgeStaggered = staggerGhostBondAnchors([
  { x2Pct: 90, y2Pct: 8 },
  { x2Pct: 90, y2Pct: 8 },
  { x2Pct: 90, y2Pct: 8 },
]);
assert.ok(
  edgeStaggered[2].x2Pct <= 64 && edgeStaggered[2].x2Pct >= 8,
  'Right-edge 3rd colliding pill must nudge left when nudging right would clamp into collision'
);

// 7. MoietyRoleCard deduplication of summary vs clinicalImpact
const dedupMoietyBlock: MoietyRoleBlock = {
  type: 'moiety-role',
  id: 'moiety-dedup-test',
  title: 'Deduplication Test',
  drugName: 'TestDrug',
  smiles: 'CC(=O)O',
  moieties: [
    {
      id: 'm-dedup',
      label: 'Carboxylate',
      roleType: 'PD',
      smarts: 'C(=O)O',
      colorHex: '#0891b2',
      summary: 'Forms an ionic salt bridge with Arg120.',
      clinicalImpact: 'forms an ionic salt bridge with arg120.',
    },
  ],
};
const dedupHtml = decodeHtml(
  renderToStaticMarkup(React.createElement(MoietyRoleCard, { block: dedupMoietyBlock }))
);
assert.ok(
  dedupHtml.includes('Forms an ionic salt bridge with Arg120.'),
  'MoietyRoleCard must still render summary when clinicalImpact matches summary'
);
assert.ok(
  !dedupHtml.includes('Clinical impact:'),
  'MoietyRoleCard must omit Clinical impact: when clinicalImpact duplicates summary'
);
assert.ok(
  !dedupHtml.includes('Target Binding'),
  'MoietyRoleCard must omit Target Binding button when no moiety has targetInteraction'
);

// 8. MoietyRoleCard targetInteraction rendering (collapsed vs selected/expanded)
const targetBindingBlock: MoietyRoleBlock = {
  type: 'moiety-role',
  id: 'moiety-target-binding-test',
  title: 'Target Binding Test',
  drugName: 'Furosemide',
  smiles: 'NS(=O)(=O)c1cc(C(=O)O)c(NCc2ccco2)cc1Cl',
  moieties: [
    {
      id: 'm-sulfonamide',
      label: 'Primary Sulfonamide',
      roleType: 'PD',
      smarts: 'NS(=O)=O',
      colorHex: '#0891b2',
      summary: 'Anchors in the NKCC2 chloride-binding pocket.',
      clinicalImpact: 'Essential for loop diuretic potency.',
      targetInteraction: {
        type: 'hydrogen-bond',
        partnerLabel: 'NKCC2 Cl- site',
        ionizationState: 'Unionized',
        mechanismSummary: 'Sulfonamide NH2 donates H-bonds to backbone carbonyls in NKCC2.',
        examTrap: 'Do not confuse with carbonic anhydrase Zn2+ binding at high doses.',
      },
    },
  ],
};

const collapsedTargetHtml = decodeHtml(
  renderToStaticMarkup(React.createElement(MoietyRoleCard, { block: targetBindingBlock }))
);
assert.ok(
  collapsedTargetHtml.includes('Target Binding'),
  'MoietyRoleCard must render Target Binding toggle button when targetInteraction is present'
);
assert.ok(
  collapsedTargetHtml.includes('NKCC2 Cl- site') && collapsedTargetHtml.includes('Unionized'),
  'MoietyRoleCard must render partnerLabel and ionizationState badge when collapsed'
);
assert.ok(
  !collapsedTargetHtml.includes('Mechanism:') && !collapsedTargetHtml.includes('Exam Trap:'),
  'MoietyRoleCard must not render Mechanism: or Exam Trap: when collapsed'
);

const expandedTargetHtml = decodeHtml(
  renderToStaticMarkup(
    React.createElement(MoietyRoleCard, {
      block: targetBindingBlock,
      initialSelectedIds: ['m-sulfonamide'],
    })
  )
);
assert.ok(
  expandedTargetHtml.includes('Mechanism:') &&
    expandedTargetHtml.includes('Sulfonamide NH2 donates H-bonds to backbone carbonyls in NKCC2.'),
  'MoietyRoleCard must render Mechanism: callout when moiety is selected'
);
assert.ok(
  expandedTargetHtml.includes('Exam Trap:') &&
    expandedTargetHtml.includes('Do not confuse with carbonic anhydrase Zn2+ binding at high doses.'),
  'MoietyRoleCard must render Exam Trap: callout when moiety is selected'
);

console.log('All guidedLearningBlocks tests passed!');

// ---- Task 7: click resolution helpers ----
{
  const { resolveClickedRegionId, findNearestAtomWithinRadius, parsePathEndpoints } = await import(
    '../src/components/SmilesCanvas'
  );
  const sets = { big: [0, 1, 2, 3], small: [2, 3], other: [7] };
  assert.strictEqual(resolveClickedRegionId(7, sets), 'other');
  assert.strictEqual(resolveClickedRegionId(0, sets), 'big');
  assert.strictEqual(resolveClickedRegionId(2, sets), 'small', 'smallest region wins on overlap');
  assert.strictEqual(resolveClickedRegionId(9, sets), null);

  // Bond clicks follow the same smallest-region rule as atom clicks.
  const { resolveClickedBondRegionId } = await import('../src/components/SmilesCanvas');
  const bondSets = { big: [0, 1, 2, 3], small: [1, 2], other: [3, 4] };
  assert.strictEqual(resolveClickedBondRegionId([1, 2], bondSets), 'small', 'both ends in small: smallest wins');
  assert.strictEqual(resolveClickedBondRegionId([2, 3], bondSets), 'big', 'only big holds both ends');
  assert.strictEqual(resolveClickedBondRegionId([3, 4], bondSets), 'other');
  assert.strictEqual(resolveClickedBondRegionId([4, 9], bondSets), 'other', 'falls back to any endpoint');
  assert.strictEqual(resolveClickedBondRegionId([8, 9], bondSets), null);

  const pos ={ 0: { x: 0, y: 0 }, 1: { x: 30, y: 0 } };
  assert.strictEqual(findNearestAtomWithinRadius({ x: 4, y: 3 }, pos, 30), 0, 'near-miss selects nearest');
  assert.strictEqual(findNearestAtomWithinRadius({ x: 20, y: 0 }, pos, 30), 1);
  assert.strictEqual(findNearestAtomWithinRadius({ x: 200, y: 200 }, pos, 30), null);
  assert.deepStrictEqual(parsePathEndpoints('M 10.5,20 L 30,40.25'), [
    { x: 10.5, y: 20 },
    { x: 30, y: 40.25 },
  ]);
  console.log('SmilesCanvas click helper tests passed');
}

// ---- Step 8: resolveClickAtoms ----
{
  const { resolveClickAtoms } = await import('../src/components/SmilesCanvas');
  assert.deepStrictEqual(
    resolveClickAtoms('bond-3 atom-4 atom-7'),
    [4, 7],
    'resolveClickAtoms returns every atom-N index on the clicked element',
  );
  assert.deepStrictEqual(
    resolveClickAtoms('bond-3 some-class'),
    [],
    'resolveClickAtoms returns [] when there is no atom- token',
  );
  assert.deepStrictEqual(resolveClickAtoms(''), [], 'resolveClickAtoms of empty string is []');
  console.log('resolveClickAtoms tests passed');
}
