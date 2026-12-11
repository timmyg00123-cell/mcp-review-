import type { ClassLesson } from '../../types/classLesson';

/** Authored class lessons keyed by classId. Classes not listed here get a generated lesson. */
export const CLASS_LESSONS_BY_ID: Record<string, ClassLesson> = {};
