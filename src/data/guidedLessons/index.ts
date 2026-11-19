import type { ReviewModule } from '../../types/reviewModule';
import type { GuidedModuleLesson } from '../../types/guidedLesson';
import { buildFallbackGuidedLesson } from '../../utils/guidedLessonFallback';
import { HEART_FAILURE_GUIDED_LESSON } from './heartFailureGuidedLesson';

export const GUIDED_LESSONS_BY_MODULE_ID: Record<string, GuidedModuleLesson> = {
  heart_failure_mcp2: HEART_FAILURE_GUIDED_LESSON,
};

export function getGuidedLessonForModule(module: ReviewModule): {
  lesson: GuidedModuleLesson;
  isCurated: boolean;
} {
  const curated = GUIDED_LESSONS_BY_MODULE_ID[module.id];
  if (curated) {
    return { lesson: curated, isCurated: true };
  }
  return { lesson: buildFallbackGuidedLesson(module), isCurated: false };
}
