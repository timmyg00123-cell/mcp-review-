import type { ChemicalStructure } from '../types/reviewModule';
import {
  BECLOMETHASONE_DIPROPIONATE_STRUCTURE,
  CICLESONIDE_STRUCTURE,
  CLOBETASOL_PROPIONATE_STRUCTURE,
  FLUTICASONE_PROPIONATE_STRUCTURE,
  HYDROCORTISONE_SODIUM_PHOSPHATE_STRUCTURE,
  HYDROCORTISONE_SODIUM_SUCCINATE_STRUCTURE,
  HYDROCORTISONE_STRUCTURE,
  NOREPINEPHRINE_STRUCTURE,
  PIRBUTEROL_STRUCTURE,
  PREDNISONE_STRUCTURE,
  ROFLUMILAST_STRUCTURE,
  THEOPHYLLINE_STRUCTURE,
  TIOTROPIUM_STRUCTURE,
} from './respiratoryReviewModuleData';
import { EXAM_1_STRUCTURES } from './exam1/exam1Structures';
import { EXAM_2_STRUCTURES } from './exam2/exam2Structures';
import { antiplateletStructures } from './antiplateletQuizData';
import {
  DABIGATRAN_STRUCTURE,
  FONDAPARINUX_STRUCTURE,
  RIVAROXABAN_STRUCTURE,
  WARFARIN_STRUCTURE,
} from './anticoagulantsQuizData';
import {
  AMIODARONE_STRUCTURE,
  DISOPYRAMIDE_STRUCTURE,
  LIDOCAINE_STRUCTURE,
  PROPAFENONE_STRUCTURE,
  QUINIDINE_STRUCTURE,
} from './antiarrhythmicModuleData';
import { heartFailureStructures } from './heartFailureModuleData';
import { getExam4StructureById } from './exam4/exam4Structures';

function clonePlain<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => clonePlain(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = clonePlain(v);
    }
    return out as T;
  }
  return value;
}

/**
 * Non-mutating clone helper that deep-clones nested objects and arrays while
 * applying slide- or question-specific metadata overrides.
 */
export function withSlideMeta(
  base: ChemicalStructure,
  overrides: Partial<ChemicalStructure> = {}
): ChemicalStructure {
  const clonedBase = clonePlain(base);
  const clonedOverrides = clonePlain(overrides);
  return {
    ...clonedBase,
    ...clonedOverrides,
    pkPdHighlights: {
      ...clonedBase.pkPdHighlights,
      ...(clonedOverrides.pkPdHighlights ?? {}),
    },
  };
}

function fromRecord(
  record: Record<string, ChemicalStructure>,
  key: string,
  canonicalId: string = key
): ChemicalStructure {
  const entry = record[key];
  if (!entry) {
    throw new Error(`Missing upstream structure "${key}" for Final Exam id "${canonicalId}"`);
  }
  return withSlideMeta(entry, { id: canonicalId });
}

function fromExam4(id: string): ChemicalStructure {
  const entry = getExam4StructureById(id);
  if (!entry) {
    throw new Error(`Missing Exam 4 structure "${id}"`);
  }
  return withSlideMeta(entry, { id });
}

const BETAMETHASONE_17_PROPIONATE_SMILES =
  'CCC(=O)O[C@@]1([C@@H](C)C[C@H]2[C@@H]3CCC4=CC(=O)C=C[C@]4(C)[C@@]3(F)[C@@H](O)C[C@]12C)C(=O)CO';
const ATENOLOL_ACID_SMILES = 'O=C(O)Cc1ccc(OCC(O)CNC(C)C)cc1';
const ACEBUTOLOL_SMILES = 'CCCC(=O)Nc1ccc(OCC(O)CNC(C)C)c(C(C)=O)c1';
const CELIPROLOL_SMILES = 'CCN(CC)C(=O)Nc1ccc(OCC(O)CNC(C)(C)C)c(C(C)=O)c1';
const EPROSARTAN_SMILES = 'CCCCC1=NC=C(N1CC2=CC=C(C=C2)C(=O)O)/C=C(\\CC3=CC=CS3)/C(=O)O';
const RIOCIGUAT_SMILES = 'CN(C1=C(N=C(N=C1N)C2=NN(C3=C2C=CC=N3)CC4=CC=CC=C4F)N)C(=O)OC';
const DOPAMINE_SMILES = 'NCCc1ccc(O)c(O)c1';
const METHYL_6ALPHA_NORETHINDRONE_SMILES =
  'C[C@]12CC[C@@H]3[C@H]([C@@H]1CC[C@]2(C#C)O)C[C@@H](C4=CC(=O)CC[C@H]34)C';
const PREGNENOLONE_SMILES =
  'CC(=O)[C@H]1CC[C@@H]2[C@@]1(CC[C@H]3[C@H]2CC=C4[C@@]3(CC[C@@H](C4)O)C)C';
const FLUGESTONE_SMILES =
  'CC(=O)[C@]1(CC[C@@H]2[C@@]1(C[C@@H]([C@]3([C@H]2CCC4=CC(=O)CC[C@@]43C)F)O)C)O';
const NITRO_3P_DIIODOTHYRONINE_SMILES =
  'N[C@@H](Cc1cc(I)c(Oc2cc([N+](=O)[O-])c(O)cc2)c(I)c1)C(O)=O';
const METHYL_3P_DIIODOTHYRONINE_SMILES =
  'N[C@@H](Cc1cc(I)c(Oc2cc(C)c(O)cc2)c(I)c1)C(O)=O';
const ETHYL_3P_DIIODOTHYRONINE_SMILES =
  'N[C@@H](Cc1cc(I)c(Oc2cc(CC)c(O)cc2)c(I)c1)C(O)=O';

export const FINAL_EXAM_STRUCTURES: Record<string, ChemicalStructure> = {
  // --------------------------------------------------------------------------
  // Respiratory (Slides 2-4)
  // --------------------------------------------------------------------------
  betamethasone_17_propionate: {
    id: 'betamethasone_17_propionate',
    name: 'Betamethasone 17-propionate',
    genericName: 'Betamethasone 17-propionate',
    cid: 93007,
    smiles: BETAMETHASONE_17_PROPIONATE_SMILES,
    canonical_smiles: BETAMETHASONE_17_PROPIONATE_SMILES,
    canonicalSmiles: BETAMETHASONE_17_PROPIONATE_SMILES,
    mw: 448.52,
    chemicalClass: '17alpha-Propionate Fluorinated Corticosteroid',
    pharmacologicalClass: 'Topical / Inhaled Glucocorticoid (Active 17-Monoester)',
    target: 'Intracellular Glucocorticoid Receptor (GR)',
    reversibility: 'Reversible',
    drug_state: 'Active Metabolite / Active 17-Monoester',
    route: 'Topical / Inhalation',
    keyFunctionalGroups: [
      'Delta-1,4-3-ketone A-ring',
      '9alpha-Fluoro substituent',
      '11beta-Hydroxyl group',
      '16beta-Methyl substituent',
      '17alpha-Propionate ester',
      '21-Hydroxyl ketone',
    ],
    pkPdHighlights: {
      onset: 'Rapid local glucocorticoid receptor engagement',
      duration: 'Prolonged tissue retention via lipophilic 17-propionate ester',
      halfLife: 'Hydrolyzed to free betamethasone (systemic t1/2 ~5-6 hours)',
      elimination: 'Hepatic CYP3A4 metabolism and ester hydrolysis',
      bioactivation: 'Active 17-monoester formed upon 21-deacylation of betamethasone dipropionate',
    },
    sarNotes:
      '17alpha-propionate lipophilic ester boosts GR binding affinity and local airway/skin retention, while the 9alpha-F and 16beta-methyl groups increase potency and minimize mineralocorticoid activity.',
    moa_summary:
      'Binds cytosolic glucocorticoid receptors to repress pro-inflammatory transcription factors (NF-kappaB, AP-1) and induce anti-inflammatory annexin-1 expression.',
    majorToxicityOrLimitation:
      'HPA axis suppression and skin atrophy/oral candidiasis with prolonged high-dose exposure.',
    pngUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/CID/93007/PNG',
    pubchemUrl: 'https://pubchem.ncbi.nlm.nih.gov/compound/93007',
  },
  beclomethasone_dipropionate: withSlideMeta(BECLOMETHASONE_DIPROPIONATE_STRUCTURE, {
    id: 'beclomethasone_dipropionate',
  }),
  fluticasone_propionate: withSlideMeta(FLUTICASONE_PROPIONATE_STRUCTURE, {
    id: 'fluticasone_propionate',
  }),
  hydrocortisone_sodium_phosphate: withSlideMeta(HYDROCORTISONE_SODIUM_PHOSPHATE_STRUCTURE, {
    id: 'hydrocortisone_sodium_phosphate',
  }),
  ciclesonide: withSlideMeta(CICLESONIDE_STRUCTURE, { id: 'ciclesonide' }),
  clobetasol_propionate: withSlideMeta(CLOBETASOL_PROPIONATE_STRUCTURE, {
    id: 'clobetasol_propionate',
  }),
  hydrocortisone: withSlideMeta(HYDROCORTISONE_STRUCTURE, { id: 'hydrocortisone' }),
  prednisone: withSlideMeta(PREDNISONE_STRUCTURE, { id: 'prednisone' }),
  theophylline: withSlideMeta(THEOPHYLLINE_STRUCTURE, { id: 'theophylline' }),
  roflumilast: withSlideMeta(ROFLUMILAST_STRUCTURE, { id: 'roflumilast' }),
  tiotropium: withSlideMeta(TIOTROPIUM_STRUCTURE, { id: 'tiotropium' }),
  pirbuterol: withSlideMeta(PIRBUTEROL_STRUCTURE, { id: 'pirbuterol' }),
  hydrocortisone_sodium_succinate: withSlideMeta(HYDROCORTISONE_SODIUM_SUCCINATE_STRUCTURE, {
    id: 'hydrocortisone_sodium_succinate',
  }),

  // --------------------------------------------------------------------------
  // Diuretics (Slides 5-8)
  // --------------------------------------------------------------------------
  chlorothiazide: fromRecord(EXAM_2_STRUCTURES, 'chlorothiazide'),
  metolazone: fromRecord(EXAM_2_STRUCTURES, 'metolazone'),
  indapamide: fromRecord(EXAM_2_STRUCTURES, 'indapamide'),
  triamterene: fromRecord(EXAM_1_STRUCTURES, 'triamterene'),
  furosemide: fromRecord(EXAM_2_STRUCTURES, 'furosemide'),
  polythiazide: fromRecord(EXAM_2_STRUCTURES, 'polythiazide'),
  acetazolamide: fromRecord(EXAM_2_STRUCTURES, 'acetazolamide'),
  mannitol: fromRecord(EXAM_2_STRUCTURES, 'mannitol'),
  aldosterone: fromRecord(EXAM_2_STRUCTURES, 'aldosterone'),
  spironolactone: fromRecord(EXAM_2_STRUCTURES, 'spironolactone'),
  ethacrynic_acid: fromRecord(EXAM_2_STRUCTURES, 'ethacrynic_acid'),

  // --------------------------------------------------------------------------
  // Sympatholytics (Slides 9-10, 30)
  // --------------------------------------------------------------------------
  ranolazine: fromRecord(EXAM_2_STRUCTURES, 'ranolazine'),
  norepinephrine: withSlideMeta(NOREPINEPHRINE_STRUCTURE, { id: 'norepinephrine' }),
  atenolol_acid: {
    id: 'atenolol_acid',
    name: 'Atenolol Acid (p-Hydroxyphenylacetic Acid Analog)',
    genericName: 'Atenolol carboxylic acid',
    cid: 62936,
    smiles: ATENOLOL_ACID_SMILES,
    canonical_smiles: ATENOLOL_ACID_SMILES,
    canonicalSmiles: ATENOLOL_ACID_SMILES,
    mw: 267.32,
    chemicalClass: 'Aryloxypropanolamine Phenylacetic Acid',
    pharmacologicalClass: 'Inactive Hydrophilic Carboxylic Acid Metabolite / Analog',
    target: 'Beta-1 Adrenergic Receptor (Loss of Affinity / Inactive Acid)',
    reversibility: 'Reversible',
    drug_state: 'Inactive Metabolite',
    route: 'Metabolite / Hydrolysis Analog',
    keyFunctionalGroups: [
      'Aryloxypropanolamine core',
      'Para-phenylacetic acid (-CH2COOH)',
      'Secondary isopropylamine',
      'Beta-hydroxyl group',
    ],
    pkPdHighlights: {
      onset: 'N/A (inactive/minimal receptor potency)',
      duration: 'Rapidly cleared renally as zwitterion/anion',
      halfLife: 'Renal clearance dependent',
      elimination: 'Excreted unchanged in urine due to high polarity',
      bioactivation: 'Formed via amide hydrolysis of atenolol carbamoylmethyl group',
    },
    sarNotes:
      'Replacing the neutral H-bond-donor/acceptor para-acetamide (-CH2CONH2) of atenolol with an ionized carboxylic acid (-CH2COOH) creates a zwitterion that loses beta-1 receptor affinity and cannot cross the blood-brain barrier.',
    moa_summary:
      'Hydrophilic amide-hydrolysis analog of atenolol demonstrating how an anionic para-carboxylic acid abolishes beta-adrenergic antagonist potency relative to the neutral acetamide.',
    majorToxicityOrLimitation: 'Loss of beta-blocking pharmacologic activity.',
    pngUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/CID/62936/PNG',
    pubchemUrl: 'https://pubchem.ncbi.nlm.nih.gov/compound/62936',
  },
  acebutolol: {
    id: 'acebutolol',
    name: 'Acebutolol',
    genericName: 'Acebutolol',
    brandNames: ['Sectral'],
    tradeName: 'Sectral',
    cid: 1978,
    smiles: ACEBUTOLOL_SMILES,
    canonical_smiles: ACEBUTOLOL_SMILES,
    canonicalSmiles: ACEBUTOLOL_SMILES,
    mw: 336.43,
    chemicalClass: 'Acyl-substituted Aryloxypropanolamine',
    pharmacologicalClass: 'Cardioselective Beta-1 Blocker with ISA',
    target: 'Beta-1 Adrenergic Receptor',
    reversibility: 'Reversible',
    drug_state: 'Active Drug (also forms active metabolite diacetolol)',
    route: 'Oral',
    keyFunctionalGroups: [
      'Aryloxypropanolamine core',
      'Para-butyramide (-NHCOPr)',
      'Ortho-acetyl group (-COCH3)',
      'Secondary isopropylamine',
    ],
    pkPdHighlights: {
      onset: '1-3 hours',
      duration: '12-24 hours',
      halfLife: '3-4 hours (parent); 8-13 hours (active metabolite diacetolol)',
      elimination: 'Hepatic amidase hydrolysis & N-acetylation to diacetolol; renal/fecal excretion',
      bioactivation: 'Converted to active N-acetyl metabolite diacetolol (retains beta-1 selectivity and ISA)',
    },
    sarNotes:
      'Para-butyramide substituent provides cardioselective beta-1 blockade while contributing partial agonist intrinsic sympathomimetic activity (ISA), reducing resting bradycardia compared with atenolol or propranolol.',
    moa_summary:
      'Cardioselective beta-1 adrenergic antagonist with partial agonist ISA and weak membrane-stabilizing activity.',
    majorToxicityOrLimitation:
      'Positive ANA titers / drug-induced lupus risk (rare); caution in severe bradycardia or decompensated heart failure.',
    pngUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/CID/1978/PNG',
    pubchemUrl: 'https://pubchem.ncbi.nlm.nih.gov/compound/1978',
  },
  propranolol: fromRecord(EXAM_2_STRUCTURES, 'propranolol'),
  celiprolol: {
    id: 'celiprolol',
    name: 'Celiprolol',
    genericName: 'Celiprolol',
    brandNames: ['Cardem', 'Selectol'],
    tradeName: 'Selectol',
    cid: 2663,
    smiles: CELIPROLOL_SMILES,
    canonical_smiles: CELIPROLOL_SMILES,
    canonicalSmiles: CELIPROLOL_SMILES,
    mw: 379.5,
    chemicalClass: 'Urea-substituted Aryloxypropanolamine',
    pharmacologicalClass: 'Cardioselective Beta-1 Antagonist with Beta-2 Partial Agonism (Vasodilatory ISA)',
    target: 'Beta-1 Adrenergic Receptor (Antagonist) & Beta-2 Adrenergic Receptor (Partial Agonist)',
    reversibility: 'Reversible',
    drug_state: 'Active Drug',
    route: 'Oral',
    keyFunctionalGroups: [
      'Aryloxypropanolamine core',
      'Para-diethylurea (-NHCONEt2)',
      'Ortho-acetyl group (-COCH3)',
      'Secondary tert-butylamine',
    ],
    pkPdHighlights: {
      onset: '1-2 hours',
      duration: '24 hours (once daily)',
      halfLife: '5-6 hours',
      elimination: 'Excreted largely unchanged in urine and feces (~50% oral bioavailability)',
      bioactivation: 'Active as administered',
    },
    sarNotes:
      'Combines a bulky para-diethylurea substituent (beta-1 selectivity + vasodilatory/bronchodilatory beta-2 partial agonism) with a tert-butylamino group (enhancing beta-2 affinity) and hydrophilic profile limiting CNS penetration.',
    moa_summary:
      'Third-generation cardioselective beta-1 antagonist that also exerts beta-2 partial agonism, lowering peripheral vascular resistance without worsening bronchospasm.',
    majorToxicityOrLimitation: 'Hypotension, dizziness, and reduced absorption with food.',
    pngUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/CID/2663/PNG',
    pubchemUrl: 'https://pubchem.ncbi.nlm.nih.gov/compound/2663',
  },
  esmolol: fromRecord(EXAM_2_STRUCTURES, 'esmolol'),
  pindolol: fromRecord(EXAM_2_STRUCTURES, 'pindolol'),
  clonidine: fromRecord(EXAM_2_STRUCTURES, 'clonidine'),
  methyldopa: fromRecord(EXAM_2_STRUCTURES, 'methyldopa'),

  // --------------------------------------------------------------------------
  // Vasodilators (Slides 11-13)
  // --------------------------------------------------------------------------
  minoxidil: fromRecord(EXAM_2_STRUCTURES, 'minoxidil'),
  hydralazine: fromRecord(EXAM_2_STRUCTURES, 'hydralazine'),
  nifedipine: fromRecord(EXAM_2_STRUCTURES, 'nifedipine'),
  isosorbide_dinitrate: fromRecord(EXAM_2_STRUCTURES, 'isosorbide_dinitrate'),
  clevidipine: fromRecord(EXAM_2_STRUCTURES, 'clevidipine'),
  riociguat: {
    id: 'riociguat',
    name: 'Riociguat',
    genericName: 'Riociguat',
    brandNames: ['Adempas'],
    tradeName: 'Adempas',
    cid: 11304743,
    smiles: RIOCIGUAT_SMILES,
    canonical_smiles: RIOCIGUAT_SMILES,
    canonicalSmiles: RIOCIGUAT_SMILES,
    mw: 422.42,
    chemicalClass: 'Pyrazolopyridine Pyrimidinyl Carbamate',
    pharmacologicalClass: 'Direct Soluble Guanylate Cyclase (sGC) Stimulator',
    target: 'Soluble Guanylate Cyclase (sGC)',
    reversibility: 'Reversible (Allosteric)',
    drug_state: 'Active Drug',
    route: 'Oral',
    keyFunctionalGroups: [
      'Pyrazolopyridine core',
      '2-Fluorobenzyl substituent',
      'Diaminopyrimidine ring',
      'Methyl carbamate ester',
    ],
    pkPdHighlights: {
      onset: '0.5-1.5 hours',
      duration: '8 hours (TID dosing)',
      halfLife: '7 hours (healthy) / 12 hours (PAH patients)',
      elimination: 'CYP1A1/CYP3A4/CYP2C8/CYP2J2 hepatic metabolism to active M1 (BAY 60-4552); renal/biliary excretion',
      bioactivation: 'Active as administered; M1 metabolite retains ~10-33% potency',
    },
    sarNotes:
      'Dual mechanism: directly stimulates heme-containing sGC independently of NO and sensitizes sGC to low endogenous NO levels via the pyrazolopyridine-diaminopyrimidine scaffold.',
    moa_summary:
      'Directly stimulates soluble guanylate cyclase (sGC) and stabilizes NO-sGC binding to elevate intracellular cGMP and produce pulmonary/systemic arterial vasodilation.',
    majorToxicityOrLimitation:
      'REMS teratogenicity (strictly contraindicated in pregnancy), severe hypotension (contraindicated with nitrates or PDE5 inhibitors), and hemoptysis.',
    pngUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/CID/11304743/PNG',
    pubchemUrl: 'https://pubchem.ncbi.nlm.nih.gov/compound/11304743',
  },

  // --------------------------------------------------------------------------
  // RAAS (Slides 14-15, 32-33)
  // --------------------------------------------------------------------------
  benazepril: fromRecord(EXAM_2_STRUCTURES, 'benazepril'),
  lisinopril: fromRecord(EXAM_2_STRUCTURES, 'lisinopril'),
  captopril: fromRecord(EXAM_2_STRUCTURES, 'captopril'),
  fosinopril: fromRecord(EXAM_2_STRUCTURES, 'fosinopril'),
  losartan: fromRecord(EXAM_2_STRUCTURES, 'losartan'),
  candesartan_cilexetil: fromRecord(EXAM_2_STRUCTURES, 'candesartan_cilexetil'),
  irbesartan: fromRecord(EXAM_2_STRUCTURES, 'irbesartan'),
  eprosartan: {
    id: 'eprosartan',
    name: 'Eprosartan',
    genericName: 'Eprosartan',
    brandNames: ['Teveten'],
    tradeName: 'Teveten',
    cid: 60879,
    smiles: EPROSARTAN_SMILES,
    canonical_smiles: EPROSARTAN_SMILES,
    canonicalSmiles: EPROSARTAN_SMILES,
    mw: 424.51,
    chemicalClass: 'Non-biphenyl Thienyl-acrylic Imidazole ARB',
    pharmacologicalClass: 'Angiotensin II Type 1 (AT1) Receptor Antagonist',
    target: 'Angiotensin II Type 1 (AT1) Receptor',
    reversibility: 'Reversible (Competitive / Surmountable)',
    drug_state: 'Active Drug (Not a prodrug)',
    route: 'Oral',
    keyFunctionalGroups: [
      '1,5-Disubstituted imidazole core',
      '4-Carboxybenzyl group (non-biphenyl, non-tetrazole acidic pharmacophore)',
      'Alpha-thienylmethyl acrylic acid moiety',
      'n-Butyl lipophilic chain',
    ],
    pkPdHighlights: {
      onset: '1-2 hours',
      duration: '24 hours',
      halfLife: '5-9 hours (terminal ~20 hours)',
      elimination: 'Excreted largely unchanged (~90% biliary/fecal, ~7% renal) with minimal CYP metabolism',
      bioactivation: 'Active as administered (contains two free carboxylic acids; ~13% oral bioavailability)',
    },
    sarNotes:
      'Distinctive non-biphenyl, non-tetrazole ARB. Replaces the classic biphenyl-tetrazole scaffold of losartan with a dicarboxylic acid architecture (p-carboxybenzyl + thienylacrylic acid) that mimics the C-terminal Phe8 and Tyr4 residues of Angiotensin II.',
    moa_summary:
      'Selectively and competitively blocks AT1 receptors to inhibit Angiotensin II-mediated vasoconstriction, aldosterone secretion, and sympathetic norepinephrine release.',
    majorToxicityOrLimitation:
      'Fetal toxicity (boxed warning in pregnancy), hyperkalemia, hypotension, and acute renal failure in bilateral renal artery stenosis.',
    pngUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/CID/60879/PNG',
    pubchemUrl: 'https://pubchem.ncbi.nlm.nih.gov/compound/60879',
  },
  valsartan: fromRecord(EXAM_2_STRUCTURES, 'valsartan'),
  olmesartan_medoxomil: fromRecord(EXAM_2_STRUCTURES, 'olmesartan_medoxomil'),

  // --------------------------------------------------------------------------
  // Lipids (Slide 16)
  // --------------------------------------------------------------------------
  atorvastatin: fromRecord(EXAM_2_STRUCTURES, 'atorvastatin'),
  colesevelam: fromRecord(EXAM_2_STRUCTURES, 'colesevelam'),
  ezetimibe: fromRecord(EXAM_2_STRUCTURES, 'ezetimibe'),
  fenofibrate: fromRecord(EXAM_2_STRUCTURES, 'fenofibrate'),

  // --------------------------------------------------------------------------
  // Antiplatelets (Slides 17-18, 31)
  // --------------------------------------------------------------------------
  aspirin: fromRecord(antiplateletStructures, 'aspirin'),
  ticlopidine: fromRecord(antiplateletStructures, 'ticlopidine'),
  tirofiban: fromRecord(antiplateletStructures, 'tirofiban'),
  ticagrelor: fromRecord(antiplateletStructures, 'ticagrelor'),
  cangrelor: fromRecord(antiplateletStructures, 'cangrelor'),
  clopidogrel: fromRecord(antiplateletStructures, 'clopidogrel'),

  // --------------------------------------------------------------------------
  // Anticoagulants (Slides 19-22)
  // --------------------------------------------------------------------------
  heparin_pentasaccharide: withSlideMeta(FONDAPARINUX_STRUCTURE, {
    id: 'heparin_pentasaccharide',
    name: 'Heparin (DEFGH Pentasaccharide Core)',
    genericName: 'Unfractionated Heparin (DEFGH ATIII-binding sequence)',
    brandNames: ['Heparin Sodium'],
    tradeName: 'Heparin Sodium (DEFGH Core)',
    document_label: 'Heparin (DEFGH ATIII-Binding Pentasaccharide)',
    chemicalClass: 'Heterogeneous Sulfated Glycosaminoglycan (DEFGH Pentasaccharide Core)',
    pharmacologicalClass: 'Indirect Anticoagulant (ATIII Activator of Factor Xa & Thrombin)',
    target: 'Antithrombin III (ATIII) / Factor Xa & Factor IIa (Thrombin)',
    route: 'IV / Subcutaneous',
    cid: undefined,
    mw: undefined,
    pngUrl: undefined,
    pubchemUrl: undefined,
    keyFunctionalGroups: [
      'D-E-F-G-H sulfated pentasaccharide sequence (essential for ATIII binding)',
      'Critical Unit F 3-O-sulfate ester',
      'N-sulfamido and O-sulfate polyanionic groups',
      'Long polysaccharide chain (>=18 saccharides required to bridge ATIII to thrombin)',
    ],
    pkPdHighlights: {
      onset: 'Immediate (IV) / 20-60 min (SC)',
      duration: '2-6 hours (dose-dependent)',
      halfLife: '1-2 hours (non-linear clearance via reticuloendothelial/endothelial uptake)',
      elimination: 'Reticuloendothelial uptake & desulfation + renal excretion of fragments',
      bioactivation: 'Active as administered; reversed by protamine sulfate',
    },
    sarNotes:
      'Natural UFH contains the conserved DEFGH pentasaccharide sequence (with the strictly essential Unit F 3-O-sulfate) required to induce the allosteric conformational change in ATIII for Factor Xa inhibition. Unlike fondaparinux (5 sugars), UFH chains >=18 saccharides long also provide a template bridge to simultaneously bind and inhibit thrombin (IIa).',
    moa_summary:
      'Binds Antithrombin III via the DEFGH pentasaccharide sequence to accelerate inactivation of Factor Xa (~1000-fold) and bridges ATIII to thrombin (Factor IIa) via longer >=18-unit chains.',
    majorToxicityOrLimitation:
      'Hemorrhage, Heparin-Induced Thrombocytopenia (HIT via PF4 binding), and osteoporosis with chronic use.',
    pubchemAudit: {
      status: 'verified',
      verifiedAt: '2026-12-06T00:00:00Z',
      source: 'nih_pug_rest',
      canonicalSmiles: FONDAPARINUX_STRUCTURE.smiles,
      iupacName: 'Heparin ATIII-binding DEFGH pentasaccharide core proxy (synthetic sequence)',
    },
  }),
  fondaparinux: withSlideMeta(FONDAPARINUX_STRUCTURE, { id: 'fondaparinux' }),
  warfarin: withSlideMeta(WARFARIN_STRUCTURE, { id: 'warfarin' }),
  dabigatran: withSlideMeta(DABIGATRAN_STRUCTURE, { id: 'dabigatran' }),
  rivaroxaban: withSlideMeta(RIVAROXABAN_STRUCTURE, { id: 'rivaroxaban' }),

  // --------------------------------------------------------------------------
  // Antiarrhythmics (Slides 23-25)
  // --------------------------------------------------------------------------
  quinidine: withSlideMeta(QUINIDINE_STRUCTURE, { id: 'quinidine' }),
  propafenone: withSlideMeta(PROPAFENONE_STRUCTURE, { id: 'propafenone' }),
  lidocaine: withSlideMeta(LIDOCAINE_STRUCTURE, { id: 'lidocaine' }),
  disopyramide: withSlideMeta(DISOPYRAMIDE_STRUCTURE, { id: 'disopyramide' }),
  amiodarone: withSlideMeta(AMIODARONE_STRUCTURE, { id: 'amiodarone' }),

  // --------------------------------------------------------------------------
  // Heart Failure (Slides 26-29)
  // --------------------------------------------------------------------------
  digoxin: fromRecord(heartFailureStructures, 'digoxin'),
  metoprolol: fromRecord(heartFailureStructures, 'metoprolol'),
  dopamine: {
    id: 'dopamine',
    name: 'Dopamine',
    genericName: 'Dopamine',
    brandNames: ['Intropin'],
    tradeName: 'Intropin',
    cid: 681,
    smiles: DOPAMINE_SMILES,
    canonical_smiles: DOPAMINE_SMILES,
    canonicalSmiles: DOPAMINE_SMILES,
    mw: 153.18,
    chemicalClass: 'Catecholethylamine (Phenylethylamine; lacks beta-OH)',
    pharmacologicalClass: 'Endogenous Catecholamine Vasopressor / D1-Beta1-Alpha1 Agonist',
    target: 'D1 (low dose), Beta-1 (intermediate dose), Alpha-1 (high dose) Receptors',
    reversibility: 'Reversible',
    drug_state: 'Active Drug',
    route: 'IV Infusion',
    keyFunctionalGroups: [
      '3,4-Dihydroxyphenyl (catechol) ring',
      'Primary ethylamine (-CH2CH2NH2)',
      'Absence of benzylic beta-hydroxyl group (precursor to norepinephrine)',
    ],
    pkPdHighlights: {
      onset: '2-5 minutes (IV)',
      duration: '< 10 minutes after infusion stops',
      halfLife: '~2 minutes',
      elimination: 'Rapidly metabolized by MAO and COMT; converted to norepinephrine by dopamine beta-hydroxylase',
      bioactivation: 'Active as administered; orally inactive due to MAO/COMT first-pass metabolism and high polarity',
    },
    sarNotes:
      'Simplest endogenous catecholamine lacking the beta-OH group of norepinephrine/epinephrine and lacking N-alkyl substituents. Poorly crosses the BBB due to polar catechol hydroxyls and protonated amine.',
    moa_summary:
      'Dose-dependent agonist: stimulates renal/mesenteric D1 receptors at low doses, cardiac beta-1 receptors at intermediate doses (inotropic/chronotropic), and vascular alpha-1 receptors at high doses (vasoconstriction).',
    majorToxicityOrLimitation:
      'Tachyarrhythmias, myocardial ischemia, and tissue necrosis upon extravasation (treat with phentolamine).',
    pngUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/CID/681/PNG',
    pubchemUrl: 'https://pubchem.ncbi.nlm.nih.gov/compound/681',
  },
  ivabradine: fromRecord(heartFailureStructures, 'ivabradine'),
  milrinone: fromRecord(heartFailureStructures, 'milrinone'),

  // --------------------------------------------------------------------------
  // Endocrine (Slides 34, 36-39)
  // --------------------------------------------------------------------------
  eplerenone: fromExam4('eplerenone'),
  fludrocortisone: fromExam4('fludrocortisone'),
  estradiol_3_sulfate: fromExam4('estradiol_3_sulfate'),
  estriol: fromExam4('estriol'),
  estrone: fromExam4('estrone'),
  estradiol: fromExam4('estradiol'),
  dimethisterone: fromExam4('dimethisterone'),
  testosterone: fromExam4('testosterone'),
  dihydrotestosterone: fromExam4('dihydrotestosterone'),
  androstenedione: fromExam4('androstenedione'),
  methyl_6alpha_norethindrone: {
    id: 'methyl_6alpha_norethindrone',
    name: '6alpha-Methylnorethindrone',
    genericName: '6alpha-Methylnorethindrone',
    smiles: METHYL_6ALPHA_NORETHINDRONE_SMILES,
    canonical_smiles: METHYL_6ALPHA_NORETHINDRONE_SMILES,
    canonicalSmiles: METHYL_6ALPHA_NORETHINDRONE_SMILES,
    mw: 312.45,
    chemicalClass: '6alpha-Methyl 19-Norandrostane Progestin',
    pharmacologicalClass: 'Synthetic 19-Nor Progestin SAR Analog',
    target: 'Progesterone Receptor (PR)',
    reversibility: 'Reversible',
    drug_state: 'Active Drug / SAR Analog',
    route: 'Oral',
    keyFunctionalGroups: [
      '19-Nor-delta-4-3-ketone A-ring (lacks C19 angular methyl)',
      '6alpha-Methyl substituent (blocks metabolic hydroxylation)',
      '17alpha-Ethynyl substituent (confers oral bioavailability)',
      '17beta-Hydroxyl group',
    ],
    pkPdHighlights: {
      onset: '1-2 hours (oral)',
      duration: '24 hours',
      halfLife: '8-12 hours (estimated for 6alpha-methylated 19-nor progestins)',
      elimination: 'Hepatic A-ring reduction and conjugation; 6alpha-methyl blocks C6 hydroxylation',
      bioactivation: 'Active as administered',
    },
    sarNotes:
      'Combines the 19-nor-17alpha-ethynyl testosterone core of norethindrone (high oral progestational activity due to steric blockade of 17beta-OH oxidation) with a 6alpha-methyl group that blocks hepatic 6-hydroxylation and reduces androgenic side-effects.',
    moa_summary:
      'Agonist at nuclear progesterone receptors demonstrating how 6alpha-methylation and 17alpha-ethynylation enhance oral stability and progestational potency.',
    majorToxicityOrLimitation:
      'Residual androgenic/metabolic progestin effects depending on C18/C6 substitution.',
  },
  pregnenolone: {
    id: 'pregnenolone',
    name: 'Pregnenolone',
    genericName: 'Pregnenolone',
    cid: 8955,
    smiles: PREGNENOLONE_SMILES,
    canonical_smiles: PREGNENOLONE_SMILES,
    canonicalSmiles: PREGNENOLONE_SMILES,
    mw: 316.48,
    chemicalClass: 'C21 Delta-5-3beta-Hydroxysteroid',
    pharmacologicalClass: 'Endogenous Neurosteroid & Universal Steroidogenesis Precursor',
    target: 'CYP17A1 / 3beta-HSD Steroidogenic Enzymes & GABA-A / NMDA Neurosteroid Sites',
    reversibility: 'Reversible',
    drug_state: 'Endogenous Precursor',
    route: 'Endogenous / Oral',
    keyFunctionalGroups: [
      '3beta-Hydroxyl group',
      'Delta-5-6 double bond (B-ring unsaturation)',
      'C17beta-Methyl ketone (C21 pregnane side chain)',
    ],
    pkPdHighlights: {
      onset: 'Synthesized in mitochondria from cholesterol via CYP11A1 (side-chain cleavage)',
      duration: 'Rapidly converted downstream in adrenal/gonadal tissues',
      halfLife: 'Minutes to ~1 hour in plasma',
      elimination: 'Converted to progesterone (3beta-HSD) or 17alpha-hydroxypregnenolone (CYP17A1); sulfation/glucuronidation',
      bioactivation: 'Rate-limiting first steroid product formed from cholesterol by P450scc (CYP11A1)',
    },
    sarNotes:
      'Universal C21 steroid precursor. Retains the cholesterol delta-5-3beta-ol A/B ring system, which 3beta-HSD oxidizes and isomerizes to the delta-4-3-ketone motif of progesterone, glucocorticoids, and mineralocorticoids.',
    moa_summary:
      'Primary biosynthetic precursor to all mineralocorticoids, glucocorticoids, progestins, androgens, and estrogens; also acts as an endogenous neurosteroid.',
    majorToxicityOrLimitation:
      'Rapid metabolic conversion limits direct systemic selectivity as a therapeutic drug.',
    pngUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/CID/8955/PNG',
    pubchemUrl: 'https://pubchem.ncbi.nlm.nih.gov/compound/8955',
  },
  drospirenone: fromExam4('drospirenone'),
  norgestimate: fromExam4('norgestimate'),
  medroxyprogesterone_acetate: fromExam4('medroxyprogesterone_acetate'),
  ethinyl_estradiol: fromExam4('ethinyl_estradiol'),
  progesterone: fromExam4('progesterone'),
  flugestone: {
    id: 'flugestone',
    name: 'Flugestone',
    genericName: 'Flugestone (Flurogestone)',
    cid: 254765,
    smiles: FLUGESTONE_SMILES,
    canonical_smiles: FLUGESTONE_SMILES,
    canonicalSmiles: FLUGESTONE_SMILES,
    mw: 364.45,
    chemicalClass: '9alpha-Fluoro-11beta,17alpha-dihydroxypregn-4-ene-3,20-dione',
    pharmacologicalClass: 'Halogenated Synthetic Progestin',
    target: 'Progesterone Receptor (PR)',
    reversibility: 'Reversible',
    drug_state: 'Active Drug (also used as 17-acetate ester)',
    route: 'Topical / Intravaginal / Oral SAR Analog',
    keyFunctionalGroups: [
      'Delta-4-3-ketone A-ring',
      '9alpha-Fluoro substituent (electron-withdrawing enhancer of 11beta-OH acidity)',
      '11beta-Hydroxyl group',
      '17alpha-Hydroxyl pregnane side chain (lacks 21-OH)',
    ],
    pkPdHighlights: {
      onset: 'Rapid PR occupancy',
      duration: 'Sustained tissue retention (especially as flugestone acetate)',
      halfLife: 'Several hours',
      elimination: 'Hepatic A-ring reduction and conjugation',
      bioactivation: 'Active 17-alcohol (also administered as 17alpha-acetate ester)',
    },
    sarNotes:
      'Illustrates the 9alpha-fluoro-11beta-hydroxy pharmacophore motif in C21 pregnanes: lacking the 21-hydroxyl group (unlike fludrocortisone) shifts biological activity away from mineralocorticoid/glucocorticoid pathways toward potent progestational activity.',
    moa_summary:
      'Synthetic 9alpha-fluorinated progestin that activates nuclear progesterone receptors to suppress gonadotropin release and regulate endometrial/reproductive cycling.',
    majorToxicityOrLimitation:
      'Progestogenic endocrine suppression; primarily used in veterinary estrus synchronization and steroid SAR comparison.',
    pngUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/CID/254765/PNG',
    pubchemUrl: 'https://pubchem.ncbi.nlm.nih.gov/compound/254765',
  },
  levothyroxine: fromExam4('levothyroxine'),
  liothyronine: fromExam4('liothyronine'),
  nitro_3p_diiodothyronine: {
    id: 'nitro_3p_diiodothyronine',
    name: "3'-Nitro-3,5-diiodo-L-thyronine",
    genericName: "3'-Nitro-3,5-diiodo-L-thyronine",
    smiles: NITRO_3P_DIIODOTHYRONINE_SMILES,
    canonical_smiles: NITRO_3P_DIIODOTHYRONINE_SMILES,
    canonicalSmiles: NITRO_3P_DIIODOTHYRONINE_SMILES,
    mw: 570.07,
    chemicalClass: "3'-Nitro-3,5-diiodo-L-thyronine SAR Analog",
    pharmacologicalClass: 'Thyroid Hormone Receptor (TR) SAR Probe',
    target: 'Nuclear Thyroid Hormone Receptors (TRalpha / TRbeta)',
    reversibility: 'Reversible',
    drug_state: 'SAR Probe Analog',
    route: 'In vitro / Experimental SAR Probe',
    keyFunctionalGroups: [
      'L-Alanine zwitterionic headgroup',
      'Inner-ring 3,5-diiodo substitution (maintains perpendicular diphenyl ether twist)',
      "Outer-ring 4'-phenolic OH",
      "Outer-ring 3'-nitro (-NO2) electron-withdrawing group",
    ],
    pkPdHighlights: {
      onset: 'Direct nuclear TR binding',
      duration: 'Experimental SAR probe',
      halfLife: 'N/A (SAR probe)',
      elimination: 'Glucuronidation / sulfation at 4\'-OH',
      bioactivation: 'Direct SAR probe comparing 3\'-electronic vs lipophilic effects',
    },
    sarNotes:
      "Demonstrates thyroid hormone outer-ring 3'-position SAR: replacing the lipophilic 3'-iodo or 3'-alkyl substituent with an electron-withdrawing, polar 3'-nitro group sharply reduces thyromimetic potency because the 3'-pocket favors lipophilic bulk rather than polar electron withdrawal.",
    moa_summary:
      "Thyroid hormone receptor SAR analog probing the electronic and steric tolerance of the outer phenolic ring 3'-position.",
    majorToxicityOrLimitation:
      'Markedly reduced thyromimetic potency compared with lipophilic 3\'-alkyl/3\'-iodo analogs.',
  },
  methyl_3p_diiodothyronine: {
    id: 'methyl_3p_diiodothyronine',
    name: "3'-Methyl-3,5-diiodo-L-thyronine",
    genericName: "3'-Methyl-3,5-diiodo-L-thyronine",
    smiles: METHYL_3P_DIIODOTHYRONINE_SMILES,
    canonical_smiles: METHYL_3P_DIIODOTHYRONINE_SMILES,
    canonicalSmiles: METHYL_3P_DIIODOTHYRONINE_SMILES,
    mw: 539.11,
    chemicalClass: "3'-Methyl-3,5-diiodo-L-thyronine SAR Analog",
    pharmacologicalClass: 'Lipophilic Alkyl Thyromimetic SAR Probe',
    target: 'Nuclear Thyroid Hormone Receptors (TRalpha / TRbeta)',
    reversibility: 'Reversible',
    drug_state: 'Active Thyromimetic SAR Probe',
    route: 'In vitro / Experimental SAR Probe',
    keyFunctionalGroups: [
      'L-Alanine zwitterionic headgroup',
      'Inner-ring 3,5-diiodo substituents',
      "Outer-ring 4'-phenolic OH",
      "Outer-ring 3'-methyl lipophilic substituent",
    ],
    pkPdHighlights: {
      onset: 'Direct nuclear TR binding',
      duration: 'Experimental SAR probe',
      halfLife: 'N/A (SAR probe)',
      elimination: 'Phenolic conjugation (glucuronidation / sulfation)',
      bioactivation: 'Direct-acting (no 5\'-deiodination required)',
    },
    sarNotes:
      "Shows that halogens at the 3'-position are not strictly required for thyromimetic activity: a lipophilic 3'-methyl group fits the hydrophobic TR pocket and confers substantial agonist activity (greater than polar 3'-nitro, though less potent than 3'-ethyl or 3'-isopropyl).",
    moa_summary:
      "Direct-acting thyroid hormone receptor agonist demonstrating that lipophilic 3'-alkyl groups can substitute for the 3'-iodine of T3.",
    majorToxicityOrLimitation: 'Experimental SAR probe; hyperthyroid-like metabolic effects at high doses.',
  },
  ethyl_3p_diiodothyronine: {
    id: 'ethyl_3p_diiodothyronine',
    name: "3'-Ethyl-3,5-diiodo-L-thyronine",
    genericName: "3'-Ethyl-3,5-diiodo-L-thyronine",
    smiles: ETHYL_3P_DIIODOTHYRONINE_SMILES,
    canonical_smiles: ETHYL_3P_DIIODOTHYRONINE_SMILES,
    canonicalSmiles: ETHYL_3P_DIIODOTHYRONINE_SMILES,
    mw: 553.13,
    chemicalClass: "3'-Ethyl-3,5-diiodo-L-thyronine SAR Analog",
    pharmacologicalClass: "Potent Lipophilic 3'-Alkyl Thyromimetic SAR Probe",
    target: 'Nuclear Thyroid Hormone Receptors (TRalpha / TRbeta)',
    reversibility: 'Reversible',
    drug_state: 'Active Thyromimetic SAR Probe',
    route: 'In vitro / Experimental SAR Probe',
    keyFunctionalGroups: [
      'L-Alanine zwitterionic headgroup',
      'Inner-ring 3,5-diiodo substituents',
      "Outer-ring 4'-phenolic OH",
      "Outer-ring 3'-ethyl lipophilic substituent",
    ],
    pkPdHighlights: {
      onset: 'Direct nuclear TR binding',
      duration: 'Experimental SAR probe',
      halfLife: 'N/A (SAR probe)',
      elimination: 'Phenolic conjugation (glucuronidation / sulfation)',
      bioactivation: 'Direct-acting (no 5\'-deiodination required)',
    },
    sarNotes:
      "Increasing 3'-alkyl lipophilic bulk from methyl to ethyl (and optimally isopropyl) progressively enhances hydrophobic contact in the TR ligand-binding pocket, yielding potent thyromimetic activity that exceeds 3'-methyl and 3'-nitro analogs.",
    moa_summary:
      "Potent non-halogenated 3'-ethyl thyromimetic agonist confirming the hydrophobic steric/lipophilic optimum at the outer-ring 3'-position of T3.",
    majorToxicityOrLimitation: 'Experimental SAR probe; thyrotoxicosis risk on overexposure.',
  },
};

export function getFinalExamStructure(
  id: string,
  overrides?: Partial<ChemicalStructure>
): ChemicalStructure {
  const base = FINAL_EXAM_STRUCTURES[id];
  if (!base) {
    throw new Error(`Unknown Final Exam structure id: ${id}`);
  }
  return withSlideMeta(base, overrides ?? {});
}
