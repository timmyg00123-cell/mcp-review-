import type { ChemicalStructure, ReviewModule } from '../../types/reviewModule';
import type { GuidedModuleLesson } from '../../types/guidedLesson';
import { buildFallbackGuidedLesson, findMoietyContrast } from '../../utils/guidedLessonFallback';
import { findPrototypeContrast } from '../../utils/prototypeContrastRegistry';
import { findTargetInteraction } from '../../utils/targetInteractionRegistry';
import { HEART_FAILURE_GUIDED_LESSON } from './heartFailureGuidedLesson';

export const GUIDED_LESSONS_BY_MODULE_ID: Record<string, GuidedModuleLesson> = {
  heart_failure_mcp2: HEART_FAILURE_GUIDED_LESSON,
};

function hydrateCuratedLesson(lesson: GuidedModuleLesson): GuidedModuleLesson {
  return {
    ...lesson,
    chapters: lesson.chapters.map((chapter) => ({
      ...chapter,
      blocks: chapter.blocks.map((block) => {
        if (block.type !== 'moiety-role') return block;
        const syntheticStruct = {
          id: block.id,
          name: block.drugName,
          genericName: block.drugName,
          smiles: block.smiles,
        } as ChemicalStructure;
        const prototypeContrast = findPrototypeContrast(syntheticStruct);
        return {
          ...block,
          moieties: block.moieties.map((moiety) => {
            const targetInteraction =
              moiety.targetInteraction ?? findTargetInteraction(syntheticStruct, moiety.label);
            const contrast = findMoietyContrast(prototypeContrast, moiety.id, moiety.label);
            const whyItMatters = moiety.whyItMatters ?? contrast?.whyItMatters;
            const vsPrototype =
              moiety.vsPrototype ??
              (contrast?.difference && prototypeContrast
                ? {
                    prototypeName: prototypeContrast.prototypeName,
                    difference: contrast.difference,
                  }
                : undefined);
            return {
              ...moiety,
              ...(targetInteraction ? { targetInteraction } : {}),
              ...(whyItMatters ? { whyItMatters } : {}),
              ...(vsPrototype ? { vsPrototype } : {}),
            };
          }),
        };
      }),
    })),
  };
}

export function getGuidedLessonForModule(module: ReviewModule): {
  lesson: GuidedModuleLesson;
  isCurated: boolean;
} {
  const curated = GUIDED_LESSONS_BY_MODULE_ID[module.id];
  if (curated) {
    return { lesson: hydrateCuratedLesson(curated), isCurated: true };
  }
  return { lesson: buildFallbackGuidedLesson(module), isCurated: false };
}
