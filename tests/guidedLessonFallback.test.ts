import assert from 'node:assert';
import { buildFallbackGuidedLesson } from '../src/utils/guidedLessonFallback';
import { getGuidedLessonForModule } from '../src/data/guidedLessons';
import type { ReviewModule } from '../src/types/reviewModule';

const emptyModule: ReviewModule = {
  id: 'custom_empty',
  title: 'Custom Empty Deck',
  subtitle: 'Test',
  course: 'MCP II',
  semester: 'Fall 2026',
  code: 'Test',
  pages: [],
  structures: [],
};

const emptyResult = buildFallbackGuidedLesson(emptyModule);
assert.strictEqual(emptyResult.moduleId, 'custom_empty');
assert.strictEqual(emptyResult.chapters.length, 0);

const populatedModule: ReviewModule = {
  ...emptyModule,
  id: 'custom_pop',
  structures: [
    {
      id: 'drug_a',
      name: 'Drug A',
      smiles: 'CCO',
      chemicalClass: 'Alcohol',
      pharmacologicalClass: 'Class X',
      target: 'Target Y',
      reversibility: 'Reversible',
      route: 'Oral',
      keyFunctionalGroups: ['Hydroxyl'],
      pkPdHighlights: { onset: '1h', duration: '4h', halfLife: '2h', elimination: 'Renal' },
      sarNotes: 'Primary alcohol.',
      pharmacophores: [{ id: 'oh', name: 'Hydroxyl', purpose: 'H-bonding', category: 'binding', smarts: '[OX2H]' }],
    },
  ],
};

const fallback = getGuidedLessonForModule(populatedModule);
assert.strictEqual(fallback.isCurated, false);
assert.strictEqual(fallback.lesson.chapters.length, 1);
assert.strictEqual(fallback.lesson.chapters[0].blocks[0].type, 'moiety-role');
console.log('✓ Guided lesson fallback & registry verified.');
