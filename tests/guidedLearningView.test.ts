import assert from 'node:assert';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { getDefaultHeartFailureModule } from '../src/data/heartFailureModuleData';
import { HEART_FAILURE_GUIDED_LESSON } from '../src/data/guidedLessons/heartFailureGuidedLesson';
import {
  loadCompletedChapters,
  toggleCompletedChapter,
} from '../src/utils/guidedProgressStorage';
import {
  GuidedLearningView,
  matchStructureForMoietyBlock,
} from '../src/components/GuidedLearningView';
import type { ReviewModule } from '../src/types/reviewModule';
import type { MoietyRoleBlock } from '../src/types/guidedLesson';

console.log('Testing guidedProgressStorage and GuidedLearningView...');

const decodeHtml = (html: string) =>
  html
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"');

// 1. Test undefined localStorage resilience
{
  const originalLocalStorage = globalThis.localStorage;
  try {
    // @ts-expect-error testing missing localStorage in non-browser environment
    delete globalThis.localStorage;
    assert.deepStrictEqual(loadCompletedChapters('heart_failure_mcp2'), []);
    assert.deepStrictEqual(toggleCompletedChapter('heart_failure_mcp2', 'ch-1'), ['ch-1']);
  } finally {
    if (originalLocalStorage !== undefined) {
      globalThis.localStorage = originalLocalStorage;
    }
  }
}

// 2. Mock localStorage for corrupt JSON and toggle persistence tests
{
  const store = new Map<string, string>();
  const mockLocalStorage = {
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    get length() {
      return store.size;
    },
  } as Storage;

  const originalLocalStorage = globalThis.localStorage;
  globalThis.localStorage = mockLocalStorage;

  try {
    const moduleId = 'heart_failure_mcp2';
    const storageKey = `medchem_guided_progress_v1_${moduleId}`;

    // Corrupt JSON
    store.set(storageKey, '{not valid json');
    assert.deepStrictEqual(loadCompletedChapters(moduleId), []);

    // Non-array JSON
    store.set(storageKey, JSON.stringify({ chapter: 'ch-1' }));
    assert.deepStrictEqual(loadCompletedChapters(moduleId), []);

    // Mixed array filtering
    store.set(storageKey, JSON.stringify(['ch-1', 42, null, 'ch-2']));
    assert.deepStrictEqual(loadCompletedChapters(moduleId), ['ch-1', 'ch-2']);

    // Valid toggle persistence
    store.clear();
    const afterAdd = toggleCompletedChapter(moduleId, 'ch-1');
    assert.deepStrictEqual(afterAdd, ['ch-1']);
    assert.strictEqual(store.get(storageKey), JSON.stringify(['ch-1']));
    assert.deepStrictEqual(loadCompletedChapters(moduleId), ['ch-1']);

    const afterSecondAdd = toggleCompletedChapter(moduleId, 'ch-2');
    assert.deepStrictEqual(afterSecondAdd, ['ch-1', 'ch-2']);

    const afterRemove = toggleCompletedChapter(moduleId, 'ch-1');
    assert.deepStrictEqual(afterRemove, ['ch-2']);
    assert.strictEqual(store.get(storageKey), JSON.stringify(['ch-2']));
  } finally {
    if (originalLocalStorage !== undefined) {
      globalThis.localStorage = originalLocalStorage;
    } else {
      // @ts-expect-error restoring undefined localStorage
      delete globalThis.localStorage;
    }
  }
}

// 3. Render GuidedLearningView with getDefaultHeartFailureModule()
{
  const hfModule = getDefaultHeartFailureModule();
  const html = decodeHtml(
    renderToStaticMarkup(
      React.createElement(GuidedLearningView, {
        activeModule: hfModule,
        onNavigateToReview: () => {},
        onNavigateToPracticeLab: () => {},
      })
    )
  );

  assert.ok(html.includes(HEART_FAILURE_GUIDED_LESSON.title), 'Should render lesson title');
  assert.ok(html.includes(HEART_FAILURE_GUIDED_LESSON.subtitle), 'Should render lesson subtitle');
  assert.ok(html.includes('Pathophysiology Cascade Spine'), 'Should render CascadeSpineBar');

  const firstChapter = HEART_FAILURE_GUIDED_LESSON.chapters[0];
  assert.ok(firstChapter, 'Heart failure lesson must have at least one chapter');
  assert.ok(html.includes(firstChapter.title), 'Should render first chapter title');
  assert.ok(html.includes(firstChapter.drugClassLabel), 'Should render drugClassLabel');
  assert.ok(html.includes(firstChapter.learningGoal), 'Should render learningGoal');
  assert.ok(html.includes(firstChapter.moaMechanismSummary), 'Should render moaMechanismSummary');
  assert.ok(html.includes('Previous Chapter'), 'Should render Previous Chapter button');
  assert.ok(html.includes('Mark Complete & Next Chapter'), 'Should render Mark Complete & Next Chapter button');
  assert.ok(html.includes('Review Deck'), 'Should render Review Deck CTA');
  assert.ok(html.includes('Practice Lab'), 'Should render Practice Lab CTA');
  assert.ok(!html.includes('Auto-derived overview'), 'Curated module should not show Auto-derived overview badge');
  assert.ok(
    html.includes('Hide Chapters'),
    'Should render collapsible chapter sidebar toggle control'
  );
  assert.ok(
    html.includes('lg:w-60'),
    'Desktop chapter sidebar should use compact lg:w-60 width'
  );
  assert.ok(
    !html.includes('max-w-7xl'),
    'GuidedLearningView should not cap itself at max-w-7xl inside the 1600px workspace'
  );
}

// 4. Render GuidedLearningView with a non-curated module containing a prototype structure
{
  const hfModule = getDefaultHeartFailureModule();
  const pool =
    hfModule.structures ??
    hfModule.chemicalStructures ??
    hfModule.pages.flatMap((p) => p.sections.flatMap((s) => s.structures ?? []));
  const sampleStructure = pool.find((s) => s.id === 'milrinone') ?? pool[0];
  assert.ok(sampleStructure, 'Default heart failure module must provide at least one structure');

  const customModule: ReviewModule = {
    id: 'custom_hf_spotlight',
    title: 'Custom Spotlight Module',
    subtitle: 'Single-drug fallback test',
    course: 'PHAR 401',
    semester: 'Fall 2026',
    createdAt: '2026-11-19T00:00:00Z',
    structures: [sampleStructure],
    pages: [],
  };

  const html = decodeHtml(
    renderToStaticMarkup(
      React.createElement(GuidedLearningView, {
        activeModule: customModule,
        onNavigateToReview: () => {},
        onNavigateToPracticeLab: () => {},
      })
    )
  );

  assert.ok(html.includes('Auto-derived overview'), 'Non-curated module should show Auto-derived overview badge');
  assert.ok(html.includes('Focused Drug Spotlight'), 'Single-drug chapter should show Focused Drug Spotlight badge');
  assert.ok(
    html.includes(`Open in 3D Lab: ${sampleStructure.name}`),
    'Should render Open in 3D Lab button for prototype structure'
  );
  assert.ok(
    html.includes('Clinical Info'),
    'Should pass matchedStructure into MoietyRoleCard so Clinical Info action renders'
  );
  assert.ok(
    html.includes('>3D Lab<'),
    'Should pass matchedStructure and onOpenIn3DLab into MoietyRoleCard so 3D Lab toolbar action renders'
  );
}

// 5. Render GuidedLearningView with an empty non-curated module
{
  const emptyModule: ReviewModule = {
    id: 'empty_custom_module',
    title: 'Empty Custom Module',
    subtitle: 'No structures yet',
    course: 'PHAR 401',
    semester: 'Fall 2026',
    createdAt: '2026-11-19T00:00:00Z',
    structures: [],
    pages: [],
  };

  const html = decodeHtml(
    renderToStaticMarkup(
      React.createElement(GuidedLearningView, {
        activeModule: emptyModule,
        onNavigateToReview: () => {},
        onNavigateToPracticeLab: () => {},
      })
    )
  );

  assert.ok(html.includes('Auto-derived overview'), 'Non-curated module should show Auto-derived overview badge');
  assert.ok(html.includes('Review Deck'), 'Empty state should offer navigation to Review Deck');
}

// 6. Unmatched moiety-role drug must NOT falsely match prototypeDrugIds[0]
{
  const hfModule = getDefaultHeartFailureModule();
  const pool =
    hfModule.structures ??
    hfModule.chemicalStructures ??
    hfModule.pages.flatMap((p) => p.sections.flatMap((s) => s.structures ?? []));
  const sampleStructure = pool.find((s) => s.id === 'milrinone') ?? pool[0];
  assert.ok(sampleStructure, 'Default heart failure module must provide a prototype structure');

  const unmatchedBlock: MoietyRoleBlock = {
    type: 'moiety-role',
    id: 'unmatched-moiety-block',
    title: 'Unmatched Drug SAR',
    drugName: 'Nonexistent Investigational Agent',
    smiles: 'CCO',
    cid: 999999999,
    moieties: [
      {
        id: 'm1',
        label: 'Hydroxyl',
        roleType: 'PK',
        colorHex: '#d97706',
        smarts: '[OX2H]',
        summary: 'Polar handle',
        clinicalImpact: 'Increases water solubility',
      },
    ],
  };

  assert.strictEqual(
    matchStructureForMoietyBlock(unmatchedBlock, [sampleStructure]),
    undefined,
    'Unmatched moiety-role drug must return undefined instead of falling back to an unrelated prototype structure'
  );

  // Also verify tradeName matching works when present
  const structureWithTradeName = {
    ...sampleStructure,
    tradeName: 'Primacor',
  };
  const tradeNameBlock: MoietyRoleBlock = {
    ...unmatchedBlock,
    id: 'tradename-moiety-block',
    drugName: 'Primacor',
    cid: undefined,
  };
  assert.strictEqual(
    matchStructureForMoietyBlock(tradeNameBlock, [structureWithTradeName]),
    structureWithTradeName,
    'matchStructureForMoietyBlock should match by tradeName when present'
  );
}

console.log('All guidedLearningView tests passed!');
