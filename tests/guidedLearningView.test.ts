import assert from 'node:assert';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { getDefaultHeartFailureModule } from '../src/data/heartFailureModuleData';
import { assembleModuleLesson } from '../src/utils/moduleLessonAssembly';
import {
  GuidedLearningView,
  matchStructureForMoietyBlock,
} from '../src/components/GuidedLearningView';
import type { ChemicalStructure, ReviewModule } from '../src/types/reviewModule';
import type { MoietyRoleBlock } from '../src/types/guidedLesson';

console.log('Testing GuidedLearningView (shared class lessons)...');

const decodeHtml = (html: string) =>
  html
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"');

// 1. Render GuidedLearningView with getDefaultHeartFailureModule() -> shared class lessons
{
  const hfModule = getDefaultHeartFailureModule();
  const assembled = assembleModuleLesson(hfModule);
  const html = decodeHtml(
    renderToStaticMarkup(
      React.createElement(GuidedLearningView, {
        activeModule: hfModule,
        onNavigateToReview: () => {},
        onNavigateToPracticeLab: () => {},
      })
    )
  );

  assert.ok(html.includes(hfModule.title), 'Should render module title');
  assert.ok(!html.includes('Pathophysiology Cascade Spine'), 'Template cascade stages are no longer shown');
  const classChapters = assembled.items.flatMap((i) => (i.kind === 'class' ? [i.chapter] : []));
  assert.ok(classChapters.length > 0, 'Heart failure module must assemble at least one class chapter');
  for (const c of classChapters) {
    assert.ok(html.includes(c.lesson.title), `Sidebar should list class chapter ${c.lesson.title}`);
  }
  const first = classChapters[0];
  if (first.lesson.pieces[0]) {
    assert.ok(html.includes(first.lesson.pieces[0].question), 'Active chapter shows first piece question');
    assert.ok(html.includes(`piece 1 of ${first.lesson.pieces.length}`), 'Active chapter shows piece counter');
  }
  assert.ok(html.includes('Previous Chapter'), 'Should render Previous Chapter button');
  assert.ok(html.includes('Next Chapter'), 'Should render Next Chapter button');
  assert.ok(html.includes('Review Deck'), 'Should render Review Deck CTA');
  assert.ok(html.includes('Practice Lab'), 'Should render Practice Lab CTA');
  assert.ok(!html.includes('Auto-derived overview'), 'Old auto-derived badge is gone');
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

// 2. Render GuidedLearningView with a custom single-drug module -> generated class lesson
{
  // A drug with no authored class and no drugClassMap entry falls to the generator.
  const sampleStructure = {
    id: 'investigational_x',
    name: 'Investigational Agent X',
    smiles: 'CCOC(=O)c1ccccc1O',
    chemicalClass: 'Salicylate ester',
    pharmacologicalClass: 'Experimental Agent',
    keyFunctionalGroups: ['Ester', 'Phenol'],
  } as ChemicalStructure;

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

  assert.ok(html.includes('basic auto-generated lesson'), 'Custom module chapter shows generated badge');
  assert.ok(html.includes('Single-drug fallback test'), 'No intro -> module description (fallbackDescription)');
  assert.ok(html.includes(sampleStructure.name), 'Prototype drug name renders');
}

// 3. Render GuidedLearningView with an empty custom module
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

  assert.ok(html.includes('No guided chapters available yet'), 'Empty module shows empty state');
  assert.ok(html.includes('Review Deck'), 'Empty state should offer navigation to Review Deck');
}

// 4. Unmatched moiety-role drug must NOT falsely match prototypeDrugIds[0]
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
