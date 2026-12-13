import type { ClassLesson } from '../../types/classLesson';
import { CARDIAC_GLYCOSIDES_LESSON } from './heartFailure/cardiacGlycosides';
import { CATECHOLAMINE_INOTROPES_LESSON } from './heartFailure/catecholamineInotropes';
import { BETA_BLOCKERS_LESSON } from './heartFailure/betaBlockers';
import { ACE_INHIBITORS_LESSON } from './heartFailure/aceInhibitors';
import { ARBS_LESSON } from './heartFailure/arbs';
import { NEPRILYSIN_INHIBITORS_LESSON } from './heartFailure/neprilysinInhibitors';
import { IF_CHANNEL_BLOCKERS_LESSON } from './heartFailure/ifChannelBlockers';
import { PDE3_INHIBITORS_LESSON } from './heartFailure/pde3Inhibitors';
import { SGC_STIMULATORS_LESSON } from './heartFailure/sgcStimulators';
import { RENIN_INHIBITORS_LESSON } from './antihypertensives/reninInhibitors';
import { CENTRAL_ALPHA2_AGONISTS_LESSON } from './antihypertensives/centralAlpha2Agonists';
import { ALPHA1_BLOCKERS_LESSON } from './antihypertensives/alpha1Blockers';
import { ADRENERGIC_NEURON_BLOCKERS_LESSON } from './antihypertensives/adrenergicNeuronBlockers';
import { THYROID_HORMONES_LESSON } from './thyroid/thyroidHormones';
import { THIONAMIDES_LESSON } from './thyroid/thionamides';
import { INORGANIC_ANTITHYROID_AGENTS_LESSON } from './thyroid/inorganicAntithyroidAgents';
import { GLUCOCORTICOIDS_LESSON } from './corticoids/glucocorticoids';
import { MINERALOCORTICOIDS_LESSON } from './corticoids/mineralocorticoids';
import { MR_ANTAGONISTS_LESSON } from './corticoids/mrAntagonists';

/** Authored class lessons keyed by classId. Classes not listed here get a generated lesson. */
export const CLASS_LESSONS_BY_ID: Record<string, ClassLesson> = {
  [CARDIAC_GLYCOSIDES_LESSON.classId]: CARDIAC_GLYCOSIDES_LESSON,
  [CATECHOLAMINE_INOTROPES_LESSON.classId]: CATECHOLAMINE_INOTROPES_LESSON,
  [BETA_BLOCKERS_LESSON.classId]: BETA_BLOCKERS_LESSON,
  [ACE_INHIBITORS_LESSON.classId]: ACE_INHIBITORS_LESSON,
  [ARBS_LESSON.classId]: ARBS_LESSON,
  [NEPRILYSIN_INHIBITORS_LESSON.classId]: NEPRILYSIN_INHIBITORS_LESSON,
  [IF_CHANNEL_BLOCKERS_LESSON.classId]: IF_CHANNEL_BLOCKERS_LESSON,
  [PDE3_INHIBITORS_LESSON.classId]: PDE3_INHIBITORS_LESSON,
  [SGC_STIMULATORS_LESSON.classId]: SGC_STIMULATORS_LESSON,
  [RENIN_INHIBITORS_LESSON.classId]: RENIN_INHIBITORS_LESSON,
  [CENTRAL_ALPHA2_AGONISTS_LESSON.classId]: CENTRAL_ALPHA2_AGONISTS_LESSON,
  [ALPHA1_BLOCKERS_LESSON.classId]: ALPHA1_BLOCKERS_LESSON,
  [ADRENERGIC_NEURON_BLOCKERS_LESSON.classId]: ADRENERGIC_NEURON_BLOCKERS_LESSON,
  [THYROID_HORMONES_LESSON.classId]: THYROID_HORMONES_LESSON,
  [THIONAMIDES_LESSON.classId]: THIONAMIDES_LESSON,
  [INORGANIC_ANTITHYROID_AGENTS_LESSON.classId]: INORGANIC_ANTITHYROID_AGENTS_LESSON,
  [GLUCOCORTICOIDS_LESSON.classId]: GLUCOCORTICOIDS_LESSON,
  [MINERALOCORTICOIDS_LESSON.classId]: MINERALOCORTICOIDS_LESSON,
  [MR_ANTAGONISTS_LESSON.classId]: MR_ANTAGONISTS_LESSON,
};
