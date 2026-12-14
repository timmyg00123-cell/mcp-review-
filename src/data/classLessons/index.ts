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
import { THIAZIDE_DIURETICS_LESSON } from './diuretics/thiazideDiuretics';
import { LOOP_DIURETICS_LESSON } from './diuretics/loopDiuretics';
import { ENAC_BLOCKERS_LESSON } from './diuretics/enacBlockers';
import { CARBONIC_ANHYDRASE_INHIBITORS_LESSON } from './diuretics/carbonicAnhydraseInhibitors';
import { OSMOTIC_DIURETICS_LESSON } from './diuretics/osmoticDiuretics';
import { KATP_OPENERS_LESSON } from './renal/katpOpeners';
import { VAPTANS_LESSON } from './renal/vaptans';
import { NEUROHYPOPHYSEAL_PEPTIDES_LESSON } from './renal/neurohypophysealPeptides';
import { CLASS_IA_ANTIARRHYTHMICS_LESSON } from './antiarrhythmics/classIa';
import { CLASS_IB_ANTIARRHYTHMICS_LESSON } from './antiarrhythmics/classIb';
import { CLASS_IC_ANTIARRHYTHMICS_LESSON } from './antiarrhythmics/classIc';
import { CLASS_III_ANTIARRHYTHMICS_LESSON } from './antiarrhythmics/classIII';
import { NON_DHP_CCBS_LESSON } from './antiarrhythmics/nonDhpCcbs';
import { DHP_CCBS_LESSON } from './vasodilators/dhpCcbs';
import { HYDRAZINOPHTHALAZINES_LESSON } from './vasodilators/hydrazinophthalazines';
import { NITROVASODILATORS_LESSON } from './vasodilators/nitrovasodilators';
import { LATE_SODIUM_CURRENT_INHIBITORS_LESSON } from './vasodilators/lateSodiumCurrentInhibitors';
import { SALICYLATES_LESSON } from './antiplatelets/salicylates';
import { THIENOPYRIDINES_LESSON } from './antiplatelets/thienopyridines';
import { CYCLOPENTYLTRIAZOLOPYRIMIDINES_LESSON } from './antiplatelets/cyclopentyltriazolopyrimidines';
import { NUCLEOTIDE_P2Y12_ANTAGONISTS_LESSON } from './antiplatelets/nucleotideP2y12Antagonists';
import { ENDOGENOUS_P2Y12_AGONISTS_LESSON } from './antiplatelets/endogenousP2y12Agonists';
import { GP2B3A_ANTAGONISTS_LESSON } from './antiplatelets/gp2b3aAntagonists';
import { DIRECT_THROMBIN_INHIBITORS_LESSON } from './anticoagulants/directThrombinInhibitors';
import { FACTOR_XA_INHIBITORS_LESSON } from './anticoagulants/factorXaInhibitors';
import { HEPARINS_LESSON } from './anticoagulants/heparins';
import { VITAMIN_K_ANTAGONISTS_LESSON } from './anticoagulants/vitaminKAntagonists';
import { THROMBOLYTICS_LESSON } from './anticoagulants/thrombolytics';
import { STATINS_LESSON } from './lipids/statins';
import { FIBRATES_LESSON } from './lipids/fibrates';
import { CHOLESTEROL_ABSORPTION_INHIBITORS_LESSON } from './lipids/cholesterolAbsorptionInhibitors';
import { BILE_ACID_SEQUESTRANTS_LESSON } from './lipids/bileAcidSequestrants';
import { NICOTINIC_ACID_LESSON } from './lipids/nicotinicAcid';
import { ACL_INHIBITORS_LESSON } from './lipids/aclInhibitors';
import { MTP_INHIBITORS_LESSON } from './lipids/mtpInhibitors';
import { BETA2_AGONISTS_LESSON } from './respiratory/beta2Agonists';
import { MUSCARINIC_ANTAGONISTS_LESSON } from './respiratory/muscarinicAntagonists';
import { METHYLXANTHINES_LESSON } from './respiratory/methylxanthines';
import { PDE4_INHIBITORS_LESSON } from './respiratory/pde4Inhibitors';
import { LIPOXYGENASE_INHIBITORS_LESSON } from './respiratory/lipoxygenaseInhibitors';
import { LEUKOTRIENE_RECEPTOR_ANTAGONISTS_LESSON } from './respiratory/leukotrieneReceptorAntagonists';
import { ESTROGENS_LESSON } from './gonadal/estrogens';
import { ER_ANTAGONISTS_LESSON } from './gonadal/erAntagonists';
import { PROGESTINS_LESSON } from './gonadal/progestins';
import { ANTIPROGESTINS_LESSON } from './gonadal/antiprogestins';
import { ANDROGENS_LESSON } from './gonadal/androgens';
import { AR_ANTAGONISTS_LESSON } from './gonadal/arAntagonists';
import { AROMATASE_INHIBITORS_LESSON } from './gonadal/aromataseInhibitors';
import { STEROIDOGENESIS_INHIBITORS_LESSON } from './gonadal/steroidogenesisInhibitors';
import { FIVE_ALPHA_REDUCTASE_INHIBITORS_LESSON } from './gonadal/fiveAlphaReductaseInhibitors';
import { GNRH_PEPTIDE_ANALOGS_LESSON } from './gonadal/gnrhPeptideAnalogs';
import { NONPEPTIDE_GNRH_ANTAGONISTS_LESSON } from './gonadal/nonpeptideGnrhAntagonists';
import { NK3_ANTAGONISTS_LESSON } from './gonadal/nk3Antagonists';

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
  [THIAZIDE_DIURETICS_LESSON.classId]: THIAZIDE_DIURETICS_LESSON,
  [LOOP_DIURETICS_LESSON.classId]: LOOP_DIURETICS_LESSON,
  [ENAC_BLOCKERS_LESSON.classId]: ENAC_BLOCKERS_LESSON,
  [CARBONIC_ANHYDRASE_INHIBITORS_LESSON.classId]: CARBONIC_ANHYDRASE_INHIBITORS_LESSON,
  [OSMOTIC_DIURETICS_LESSON.classId]: OSMOTIC_DIURETICS_LESSON,
  [KATP_OPENERS_LESSON.classId]: KATP_OPENERS_LESSON,
  [VAPTANS_LESSON.classId]: VAPTANS_LESSON,
  [NEUROHYPOPHYSEAL_PEPTIDES_LESSON.classId]: NEUROHYPOPHYSEAL_PEPTIDES_LESSON,
  [CLASS_IA_ANTIARRHYTHMICS_LESSON.classId]: CLASS_IA_ANTIARRHYTHMICS_LESSON,
  [CLASS_IB_ANTIARRHYTHMICS_LESSON.classId]: CLASS_IB_ANTIARRHYTHMICS_LESSON,
  [CLASS_IC_ANTIARRHYTHMICS_LESSON.classId]: CLASS_IC_ANTIARRHYTHMICS_LESSON,
  [CLASS_III_ANTIARRHYTHMICS_LESSON.classId]: CLASS_III_ANTIARRHYTHMICS_LESSON,
  [NON_DHP_CCBS_LESSON.classId]: NON_DHP_CCBS_LESSON,
  [DHP_CCBS_LESSON.classId]: DHP_CCBS_LESSON,
  [HYDRAZINOPHTHALAZINES_LESSON.classId]: HYDRAZINOPHTHALAZINES_LESSON,
  [NITROVASODILATORS_LESSON.classId]: NITROVASODILATORS_LESSON,
  [LATE_SODIUM_CURRENT_INHIBITORS_LESSON.classId]: LATE_SODIUM_CURRENT_INHIBITORS_LESSON,
  [SALICYLATES_LESSON.classId]: SALICYLATES_LESSON,
  [THIENOPYRIDINES_LESSON.classId]: THIENOPYRIDINES_LESSON,
  [CYCLOPENTYLTRIAZOLOPYRIMIDINES_LESSON.classId]: CYCLOPENTYLTRIAZOLOPYRIMIDINES_LESSON,
  [NUCLEOTIDE_P2Y12_ANTAGONISTS_LESSON.classId]: NUCLEOTIDE_P2Y12_ANTAGONISTS_LESSON,
  [ENDOGENOUS_P2Y12_AGONISTS_LESSON.classId]: ENDOGENOUS_P2Y12_AGONISTS_LESSON,
  [GP2B3A_ANTAGONISTS_LESSON.classId]: GP2B3A_ANTAGONISTS_LESSON,
  [DIRECT_THROMBIN_INHIBITORS_LESSON.classId]: DIRECT_THROMBIN_INHIBITORS_LESSON,
  [FACTOR_XA_INHIBITORS_LESSON.classId]: FACTOR_XA_INHIBITORS_LESSON,
  [HEPARINS_LESSON.classId]: HEPARINS_LESSON,
  [VITAMIN_K_ANTAGONISTS_LESSON.classId]: VITAMIN_K_ANTAGONISTS_LESSON,
  [THROMBOLYTICS_LESSON.classId]: THROMBOLYTICS_LESSON,
  [STATINS_LESSON.classId]: STATINS_LESSON,
  [FIBRATES_LESSON.classId]: FIBRATES_LESSON,
  [CHOLESTEROL_ABSORPTION_INHIBITORS_LESSON.classId]: CHOLESTEROL_ABSORPTION_INHIBITORS_LESSON,
  [BILE_ACID_SEQUESTRANTS_LESSON.classId]: BILE_ACID_SEQUESTRANTS_LESSON,
  [NICOTINIC_ACID_LESSON.classId]: NICOTINIC_ACID_LESSON,
  [ACL_INHIBITORS_LESSON.classId]: ACL_INHIBITORS_LESSON,
  [MTP_INHIBITORS_LESSON.classId]: MTP_INHIBITORS_LESSON,
  [BETA2_AGONISTS_LESSON.classId]: BETA2_AGONISTS_LESSON,
  [MUSCARINIC_ANTAGONISTS_LESSON.classId]: MUSCARINIC_ANTAGONISTS_LESSON,
  [METHYLXANTHINES_LESSON.classId]: METHYLXANTHINES_LESSON,
  [PDE4_INHIBITORS_LESSON.classId]: PDE4_INHIBITORS_LESSON,
  [LIPOXYGENASE_INHIBITORS_LESSON.classId]: LIPOXYGENASE_INHIBITORS_LESSON,
  [LEUKOTRIENE_RECEPTOR_ANTAGONISTS_LESSON.classId]: LEUKOTRIENE_RECEPTOR_ANTAGONISTS_LESSON,
  [ESTROGENS_LESSON.classId]: ESTROGENS_LESSON,
  [ER_ANTAGONISTS_LESSON.classId]: ER_ANTAGONISTS_LESSON,
  [PROGESTINS_LESSON.classId]: PROGESTINS_LESSON,
  [ANTIPROGESTINS_LESSON.classId]: ANTIPROGESTINS_LESSON,
  [ANDROGENS_LESSON.classId]: ANDROGENS_LESSON,
  [AR_ANTAGONISTS_LESSON.classId]: AR_ANTAGONISTS_LESSON,
  [AROMATASE_INHIBITORS_LESSON.classId]: AROMATASE_INHIBITORS_LESSON,
  [STEROIDOGENESIS_INHIBITORS_LESSON.classId]: STEROIDOGENESIS_INHIBITORS_LESSON,
  [FIVE_ALPHA_REDUCTASE_INHIBITORS_LESSON.classId]: FIVE_ALPHA_REDUCTASE_INHIBITORS_LESSON,
  [GNRH_PEPTIDE_ANALOGS_LESSON.classId]: GNRH_PEPTIDE_ANALOGS_LESSON,
  [NONPEPTIDE_GNRH_ANTAGONISTS_LESSON.classId]: NONPEPTIDE_GNRH_ANTAGONISTS_LESSON,
  [NK3_ANTAGONISTS_LESSON.classId]: NK3_ANTAGONISTS_LESSON,
};
