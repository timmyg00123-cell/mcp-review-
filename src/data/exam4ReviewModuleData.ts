// ============================================================================
// EXAM 4 REVIEW MODULE DATA (AGGREGATOR)
// Endocrine Medicinal Chemistry: HPG Axis, Mineralocorticoids, Thyroid Hormones
// ============================================================================

import { ReviewModule } from '../types/reviewModule';
import { exam4MasterReviewModule } from './exam4/exam4MasterModule';
import { exam4SubmoduleHPG } from './exam4/exam4SubmoduleHPG';
import { exam4SubmoduleCorticoids } from './exam4/exam4SubmoduleCorticoids';
import { exam4SubmoduleThyroid } from './exam4/exam4SubmoduleThyroid';

export { exam4MasterReviewModule } from './exam4/exam4MasterModule';
export { exam4SubmoduleHPG } from './exam4/exam4SubmoduleHPG';
export { exam4SubmoduleCorticoids } from './exam4/exam4SubmoduleCorticoids';
export { exam4SubmoduleThyroid } from './exam4/exam4SubmoduleThyroid';
export { EXAM4_STRUCTURES, getExam4StructureById } from './exam4/exam4Structures';
export { EXAM4_MATRIX_ROWS } from './exam4/exam4MatrixData';

export const EXAM4_ALL_MODULES: ReviewModule[] = [
  exam4MasterReviewModule,
  exam4SubmoduleHPG,
  exam4SubmoduleCorticoids,
  exam4SubmoduleThyroid,
];

export default EXAM4_ALL_MODULES;
