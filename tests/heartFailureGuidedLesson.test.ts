import assert from 'node:assert';
import { createRequire } from 'node:module';
import { HEART_FAILURE_GUIDED_LESSON } from '../src/data/guidedLessons/heartFailureGuidedLesson';
import {
  GUIDED_LESSONS_BY_MODULE_ID,
  getGuidedLessonForModule,
} from '../src/data/guidedLessons/index';
import { getDefaultHeartFailureModule } from '../src/data/heartFailureModuleData';

const require = createRequire(import.meta.url);
const initRDKit = require('@rdkit/rdkit');
const rdkit = await initRDKit();

function assertValidSmilesAndSmarts(
  context: string,
  smiles: string,
  smarts?: string
) {
  let mol: any = null;
  let qmol: any = null;
  try {
    mol = rdkit.get_mol(smiles);
    assert.ok(
      mol && (!mol.is_valid || mol.is_valid()),
      `${context}: invalid SMILES "${smiles}"`
    );

    if (smarts && smarts.trim().length > 0) {
      qmol = rdkit.get_qmol(smarts);
      assert.ok(qmol, `${context}: invalid SMARTS "${smarts}"`);
      const matches = JSON.parse(mol.get_substruct_matches(qmol));
      assert.ok(
        Array.isArray(matches) && matches.length >= 1,
        `${context}: SMARTS "${smarts}" matched 0 atoms in "${smiles}"`
      );
    }
  } finally {
    if (qmol) qmol.delete();
    if (mol) mol.delete();
  }
}

// 1. Registry and metadata checks
assert.strictEqual(HEART_FAILURE_GUIDED_LESSON.moduleId, 'heart_failure_mcp2');
assert.strictEqual(HEART_FAILURE_GUIDED_LESSON.chapters.length, 5);
assert.ok(
  HEART_FAILURE_GUIDED_LESSON.cascadeIntro.stages.length >= 3,
  'cascadeIntro must have at least 3 stages'
);

assert.strictEqual(
  GUIDED_LESSONS_BY_MODULE_ID['heart_failure_mcp2'],
  HEART_FAILURE_GUIDED_LESSON,
  'HEART_FAILURE_GUIDED_LESSON must be registered under heart_failure_mcp2'
);

const hfModule = getDefaultHeartFailureModule();
const resolved = getGuidedLessonForModule(hfModule);
assert.strictEqual(resolved.isCurated, true, 'Heart Failure module must resolve as curated');
assert.strictEqual(resolved.lesson, HEART_FAILURE_GUIDED_LESSON);

// 2. Cascade stage <-> chapter cross-reference integrity
const stageIds = new Set(HEART_FAILURE_GUIDED_LESSON.cascadeIntro.stages.map((s) => s.id));
const chapterIds = new Set(HEART_FAILURE_GUIDED_LESSON.chapters.map((c) => c.id));

for (const stage of HEART_FAILURE_GUIDED_LESSON.cascadeIntro.stages) {
  assert.ok(stage.targetChapterIds.length > 0, `Stage ${stage.id} must target at least 1 chapter`);
  for (const targetId of stage.targetChapterIds) {
    assert.ok(chapterIds.has(targetId), `Stage ${stage.id} targets unknown chapter ${targetId}`);
  }
}

for (const chapter of HEART_FAILURE_GUIDED_LESSON.chapters) {
  assert.ok(chapter.addressedStageIds.length > 0, `Chapter ${chapter.id} must address at least 1 stage`);
  for (const sId of chapter.addressedStageIds) {
    assert.ok(stageIds.has(sId), `Chapter ${chapter.id} addresses unknown stage ${sId}`);
  }
}

// 3. RDKit SMILES & SMARTS validation across all chapters and blocks
let validatedSmilesCount = 0;
let validatedSmartsCount = 0;

for (const chapter of HEART_FAILURE_GUIDED_LESSON.chapters) {
  for (const block of chapter.blocks) {
    if (block.type === 'moiety-role') {
      assertValidSmilesAndSmarts(`${chapter.id}/${block.id}`, block.smiles);
      validatedSmilesCount++;
      for (const moiety of block.moieties) {
        if (moiety.smarts && moiety.smarts.trim().length > 0) {
          assertValidSmilesAndSmarts(
            `${chapter.id}/${block.id}/moiety:${moiety.id}`,
            block.smiles,
            moiety.smarts
          );
          validatedSmartsCount++;
        }
      }
    } else if (block.type === 'perturbation-lab') {
      assert.ok(
        block.states.some((s) => s.id === block.baselineStateId),
        `${chapter.id}/${block.id}: baselineStateId "${block.baselineStateId}" not found in states`
      );
      for (const state of block.states) {
        assertValidSmilesAndSmarts(
          `${chapter.id}/${block.id}/state:${state.id}`,
          state.smiles,
          state.highlightSmarts
        );
        validatedSmilesCount++;
        if (state.highlightSmarts && state.highlightSmarts.trim().length > 0) {
          validatedSmartsCount++;
        }
      }
    } else if (block.type === 'contrast-check') {
      if (block.mode === 'trap-picker') {
        assert.ok(
          block.items.some((item) => item.isTargetMatch === true),
          `${chapter.id}/${block.id}: trap-picker must have at least one isTargetMatch: true item`
        );
      }
      for (const item of block.items) {
        if (item.smiles && item.smiles.trim().length > 0) {
          assertValidSmilesAndSmarts(
            `${chapter.id}/${block.id}/item:${item.id}`,
            item.smiles,
            item.highlightSmarts
          );
          validatedSmilesCount++;
          if (item.highlightSmarts && item.highlightSmarts.trim().length > 0) {
            validatedSmartsCount++;
          }
        }
      }
    } else if (block.type === 'radial-map') {
      assertValidSmilesAndSmarts(`${chapter.id}/${block.id}/center`, block.centerSmiles);
      validatedSmilesCount++;
      for (const branch of block.branches) {
        assertValidSmilesAndSmarts(
          `${chapter.id}/${block.id}/branch:${branch.id}`,
          branch.targetSmiles,
          branch.highlightSmarts
        );
        validatedSmilesCount++;
        if (branch.highlightSmarts && branch.highlightSmarts.trim().length > 0) {
          validatedSmartsCount++;
        }
      }
    }
  }
}

console.log(
  `✓ Heart Failure guided lesson test passed (${HEART_FAILURE_GUIDED_LESSON.chapters.length} chapters, ${validatedSmilesCount} SMILES, ${validatedSmartsCount} SMARTS verified via RDKit)`
);
