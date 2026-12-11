import type { ChemicalStructure } from '../../types/reviewModule';
import type { ClassMeta } from '../../types/classLesson';
import { normalizeDrugKey } from './drugKey';

/**
 * classId -> drug names (any spelling normalizeDrugKey accepts). One class = shared
 * pharmacophore + primary target. Metabolites, prodrugs, esters and biosynthetic
 * precursors/SAR probes sit with the class they are taught alongside. Salt/ester
 * forms that normalizeDrugKey does not strip are listed explicitly as aliases.
 */
const CLASS_DRUGS: Record<string, string[]> = {
  // --- Heart failure / inotropes ---
  cardiac_glycosides: ['digoxin'],
  catecholamine_inotropes: ['dobutamine', 'dopamine', 'epinephrine', 'norepinephrine', 'isoproterenol'],
  beta_blockers: [
    'metoprolol', 'carvedilol', 'propranolol', 'atenolol', 'atenolol carboxylic acid', 'esmolol',
    'labetalol', 'pindolol', 'nadolol', 'nebivolol', 'acebutolol', 'celiprolol', 'sotalol',
  ],
  arbs: [
    'losartan', 'valsartan', 'exp3174', 'candesartan', 'candesartan cilexetil', 'olmesartan',
    'olmesartan medoxomil', 'telmisartan', 'irbesartan', 'eprosartan',
  ],
  neprilysin_inhibitors: ['sacubitril'],
  ace_inhibitors: ['captopril', 'lisinopril', 'fosinopril', 'enalapril', 'enalaprilat', 'ramipril', 'quinapril', 'benazepril'],
  if_channel_blockers: ['ivabradine'],
  pde3_inhibitors: ['milrinone'],
  sgc_stimulators: ['vericiguat', 'riociguat'],

  // --- Antiplatelets / anticoagulants / thrombolytics ---
  salicylates: ['aspirin', 'acetylsalicylic acid'],
  thienopyridines: ['clopidogrel', 'prasugrel', 'ticlopidine'],
  nucleotide_p2y12_antagonists: ['ticagrelor', 'cangrelor', 'adenosine diphosphate'],
  gp2b3a_antagonists: ['tirofiban', 'eptifibatide'],
  direct_thrombin_inhibitors: ['argatroban', 'dabigatran', 'dabigatran etexilate'],
  factor_xa_inhibitors: ['apixaban', 'rivaroxaban'],
  heparins: ['heparin', 'unfractionated heparin', 'fondaparinux'],
  vitamin_k_antagonists: ['warfarin'],
  thrombolytics: ['alteplase', 'reteplase', 'tenecteplase', 'streptokinase', 'urokinase'],

  // --- Antiarrhythmics ---
  class_ia_antiarrhythmics: ['quinidine', 'procainamide', 'disopyramide'],
  class_ib_antiarrhythmics: ['lidocaine', 'mexiletine'],
  class_ic_antiarrhythmics: ['flecainide', 'propafenone'],
  class_iii_antiarrhythmics: ['amiodarone', 'dronedarone'],
  non_dhp_ccbs: ['verapamil', 'diltiazem'],

  // --- Diuretics / renal ---
  thiazide_diuretics: [
    'chlorothiazide', 'hydrochlorothiazide', 'trichlormethiazide', 'polythiazide',
    'metolazone', 'indapamide', 'chlorthalidone',
  ],
  loop_diuretics: ['furosemide', 'bumetanide', 'torsemide', 'ethacrynic acid'],
  enac_blockers: ['amiloride', 'triamterene'],
  mr_antagonists: ['spironolactone', 'canrenone', 'eplerenone', 'finerenone'],
  carbonic_anhydrase_inhibitors: ['acetazolamide'],
  osmotic_diuretics: ['mannitol', 'isosorbide'],
  vaptans: ['tolvaptan', 'conivaptan'],
  neurohypophyseal_peptides: ['vasopressin', 'arginine vasopressin', 'desmopressin', 'terlipressin', 'oxytocin'],

  // --- Sympatholytics / vasodilators / RAAS ---
  central_alpha2_agonists: ['clonidine', 'guanfacine', 'methyldopa', 'alpha-methylnorepinephrine'],
  alpha1_blockers: ['prazosin', 'terazosin', 'doxazosin', 'tamsulosin'],
  adrenergic_neuron_blockers: ['reserpine', 'guanethidine'],
  dhp_ccbs: [
    'nifedipine', 'amlodipine', 'nicardipine', 'clevidipine', 'felodipine', 'nimodipine', 'isradipine',
    'dehydronifedipine', 'oxidized nifedipine pyridine metabolite',
    'N1-Methyl-1,4-DHP Congener', '4-Phenyl-1,4-DHP Congener', '1,4-DHP-3-Carboxylic Acid Congener',
  ],
  katp_openers: ['diazoxide', 'minoxidil', 'minoxidil sulfate'],
  hydrazinophthalazines: ['hydralazine'],
  nitrovasodilators: ['nitroglycerin', 'isosorbide dinitrate', 'sodium nitroprusside', 'nitroprusside'],
  late_sodium_current_inhibitors: ['ranolazine'],
  renin_inhibitors: ['aliskiren'],

  // --- Antihyperlipidemics ---
  statins: ['lovastatin', 'simvastatin', 'pravastatin', 'atorvastatin', 'rosuvastatin', 'fluvastatin', 'pitavastatin'],
  fibrates: ['gemfibrozil', 'fenofibrate', 'fenofibric acid'],
  cholesterol_absorption_inhibitors: ['ezetimibe'],
  bile_acid_sequestrants: ['colesevelam', 'cholestyramine'],
  mtp_inhibitors: ['lomitapide'],
  nicotinic_acid: ['niacin', 'nicotinic acid'],
  acl_inhibitors: ['bempedoic acid'],

  // --- Respiratory ---
  beta2_agonists: [
    'albuterol', 'salbutamol', 'levalbuterol', 'pirbuterol', 'salmeterol', 'formoterol',
    'indacaterol', 'olodaterol', 'vilanterol',
  ],
  muscarinic_antagonists: [
    'ipratropium', 'ipratropium bromide', 'tiotropium', 'tiotropium bromide', 'aclidinium',
    'aclidinium bromide', 'umeclidinium', 'umeclidinium bromide', 'glycopyrrolate', 'glycopyrronium',
    'darifenacin', 'trihexyphenidyl',
  ],
  glucocorticoids: [
    'hydrocortisone', 'cortisol', 'hydrocortisone sodium phosphate', 'hydrocortisone sodium succinate',
    'cortisone', 'prednisolone', 'prednisone', 'methylprednisolone', 'dexamethasone',
    'triamcinolone', 'triamcinolone acetonide', 'beclomethasone', 'beclomethasone dipropionate',
    'fluticasone', 'fluticasone propionate', 'fluticasone furoate', 'mometasone', 'mometasone furoate',
    'ciclesonide', 'clobetasol', 'clobetasol propionate', 'betamethasone', 'betamethasone 17-propionate',
  ],
  mineralocorticoids: [
    'aldosterone', 'fludrocortisone', 'fludrocortisone acetate', 'desoxycorticosterone', '11-deoxycorticosterone',
  ],
  methylxanthines: ['theophylline'],
  pde4_inhibitors: ['roflumilast', 'ensifentrine'],
  lipoxygenase_inhibitors: ['zileuton'],
  leukotriene_receptor_antagonists: ['montelukast', 'zafirlukast'],

  // --- Endocrine: HPG axis / sex steroids ---
  gnrh_peptide_analogs: ['goserelin', 'leuprolide', 'degarelix'],
  nonpeptide_gnrh_antagonists: ['elagolix', 'relugolix'],
  estrogens: [
    'estradiol', 'estrone', 'estriol', 'estradiol-3-sulfate', 'ethinyl estradiol', 'mestranol',
    'estradiol cypionate', 'estropipate', 'quinestrol', 'diethylstilbestrol',
  ],
  er_antagonists: ['fulvestrant', 'bazedoxifene'],
  progestins: [
    'progesterone', 'pregnenolone', 'medroxyprogesterone acetate', 'medroxyprogesterone',
    'megestrol acetate', 'megestrol', 'norethindrone', 'norethisterone', '6alpha-methylnorethindrone',
    'levonorgestrel', 'desogestrel', 'norgestimate', 'drospirenone', 'dimethisterone', 'flugestone',
  ],
  antiprogestins: ['mifepristone', 'ulipristal acetate', 'ulipristal'],
  androgens: ['testosterone', 'androstanolone', 'dihydrotestosterone', 'androstenedione'],
  aromatase_inhibitors: ['exemestane', 'letrozole'],
  steroidogenesis_inhibitors: ['abiraterone', 'abiraterone acetate', 'ketoconazole'],
  five_alpha_reductase_inhibitors: ['finasteride'],
  ar_antagonists: ['bicalutamide', 'enzalutamide'],
  nk3_antagonists: ['fezolinetant'],

  // --- Thyroid ---
  thyroid_hormones: [
    'levothyroxine', 'liothyronine', 'reverse triiodothyronine', 'l-tyrosine', 'monoiodotyrosine',
    'diiodotyrosine', "3'-isopropyl-3,5-diiodothyronine", "3'-nitro-3,5-diiodo-l-thyronine",
    "3'-methyl-3,5-diiodo-l-thyronine", "3'-ethyl-3,5-diiodo-l-thyronine",
  ],
  thionamides: ['methimazole', 'propylthiouracil', 'carbimazole', 'methimazole sulfinic acid', 'glyoxal'],
  inorganic_antithyroid_agents: ['potassium iodide', 'sodium iodide', 'potassium perchlorate'],
};

export const DRUG_CLASS_MAP: Record<string, string> = {};
for (const [classId, drugs] of Object.entries(CLASS_DRUGS)) {
  for (const d of drugs) {
    const key = normalizeDrugKey(d);
    const prev = DRUG_CLASS_MAP[key];
    if (prev && prev !== classId) {
      throw new Error(`drugClassMap: "${d}" (${key}) is in both ${prev} and ${classId}`);
    }
    DRUG_CLASS_MAP[key] = classId;
  }
}

const CLASS_TITLES: Record<string, string> = {
  cardiac_glycosides: 'Cardiac Glycosides',
  catecholamine_inotropes: 'Catecholamines (Inotropes & Pressors)',
  beta_blockers: 'β-Adrenergic Blockers',
  arbs: 'Angiotensin Receptor Blockers (ARBs)',
  neprilysin_inhibitors: 'Neprilysin Inhibitors',
  ace_inhibitors: 'ACE Inhibitors',
  if_channel_blockers: 'If Channel Blockers',
  pde3_inhibitors: 'PDE3 Inhibitors',
  sgc_stimulators: 'sGC Stimulators',

  salicylates: 'Salicylates (Irreversible COX Inhibitors)',
  thienopyridines: 'Thienopyridine P2Y12 Antagonists',
  nucleotide_p2y12_antagonists: 'Reversible P2Y12 Antagonists (Nucleotide Analogs)',
  gp2b3a_antagonists: 'GP IIb/IIIa Antagonists',
  direct_thrombin_inhibitors: 'Direct Thrombin Inhibitors',
  factor_xa_inhibitors: 'Direct Factor Xa Inhibitors',
  heparins: 'Heparins & Fondaparinux (Antithrombin Activators)',
  vitamin_k_antagonists: 'Vitamin K Antagonists (Coumarins)',
  thrombolytics: 'Thrombolytics (Plasminogen Activators)',

  class_ia_antiarrhythmics: 'Class Ia Antiarrhythmics',
  class_ib_antiarrhythmics: 'Class Ib Antiarrhythmics',
  class_ic_antiarrhythmics: 'Class Ic Antiarrhythmics',
  class_iii_antiarrhythmics: 'Class III Antiarrhythmics (Benzofurans)',
  non_dhp_ccbs: 'Non-Dihydropyridine Calcium Channel Blockers',

  thiazide_diuretics: 'Thiazide & Thiazide-like Diuretics',
  loop_diuretics: 'Loop Diuretics',
  enac_blockers: 'Potassium-Sparing ENaC Blockers',
  mr_antagonists: 'Mineralocorticoid Receptor Antagonists',
  carbonic_anhydrase_inhibitors: 'Carbonic Anhydrase Inhibitors',
  osmotic_diuretics: 'Osmotic Diuretics',
  vaptans: 'Vasopressin Receptor Antagonists (Vaptans)',
  neurohypophyseal_peptides: 'Vasopressin & Oxytocin Peptides',

  central_alpha2_agonists: 'Central α2-Adrenergic Agonists',
  alpha1_blockers: 'α1-Adrenergic Blockers',
  adrenergic_neuron_blockers: 'Adrenergic Neuron Blockers (Catecholamine Depleters)',
  dhp_ccbs: 'Dihydropyridine Calcium Channel Blockers',
  katp_openers: 'K-ATP Channel Openers',
  hydrazinophthalazines: 'Hydrazinophthalazine Vasodilators',
  nitrovasodilators: 'Nitrovasodilators (NO Donors)',
  late_sodium_current_inhibitors: 'Late Sodium Current Inhibitors',
  renin_inhibitors: 'Direct Renin Inhibitors',

  statins: 'HMG-CoA Reductase Inhibitors (Statins)',
  fibrates: 'Fibrates (PPARα Agonists)',
  cholesterol_absorption_inhibitors: 'Cholesterol Absorption Inhibitors (NPC1L1)',
  bile_acid_sequestrants: 'Bile Acid Sequestrants',
  mtp_inhibitors: 'MTP Inhibitors',
  nicotinic_acid: 'Nicotinic Acid (Niacin)',
  acl_inhibitors: 'ATP-Citrate Lyase Inhibitors',

  beta2_agonists: 'β2-Adrenergic Agonists',
  muscarinic_antagonists: 'Muscarinic Antagonists',
  glucocorticoids: 'Glucocorticoids',
  mineralocorticoids: 'Mineralocorticoids',
  methylxanthines: 'Methylxanthines',
  pde4_inhibitors: 'PDE4 Inhibitors',
  lipoxygenase_inhibitors: '5-Lipoxygenase Inhibitors',
  leukotriene_receptor_antagonists: 'Leukotriene Receptor Antagonists',

  gnrh_peptide_analogs: 'GnRH Peptide Analogs',
  nonpeptide_gnrh_antagonists: 'Non-Peptide GnRH Antagonists',
  estrogens: 'Estrogens',
  er_antagonists: 'Estrogen Receptor Antagonists (SERMs & SERDs)',
  progestins: 'Progestins',
  antiprogestins: 'Progesterone Receptor Modulators (Antiprogestins)',
  androgens: 'Androgens',
  aromatase_inhibitors: 'Aromatase Inhibitors',
  steroidogenesis_inhibitors: 'Steroidogenesis (CYP17) Inhibitors',
  five_alpha_reductase_inhibitors: '5α-Reductase Inhibitors',
  ar_antagonists: 'Androgen Receptor Antagonists',
  nk3_antagonists: 'NK3 Receptor Antagonists',

  thyroid_hormones: 'Thyroid Hormones & Thyromimetics',
  thionamides: 'Thionamides',
  inorganic_antithyroid_agents: 'Inorganic Antithyroid Agents (Iodide & Perchlorate)',
};

export const CLASS_META: Record<string, ClassMeta> = Object.fromEntries(
  Object.entries(CLASS_TITLES).map(([classId, title]) => [classId, { classId, title }]),
);

function lookup(text: string | undefined): string | undefined {
  if (!text) return undefined;
  const key = normalizeDrugKey(text);
  return key && Object.prototype.hasOwnProperty.call(DRUG_CLASS_MAP, key) ? DRUG_CLASS_MAP[key] : undefined;
}

export function resolveClassId(
  struct: Pick<ChemicalStructure, 'name' | 'genericName' | 'tradeName' | 'brandNames'>,
): string | undefined {
  const fromGeneric = lookup(struct.genericName);
  if (fromGeneric) return fromGeneric;
  const fromName = lookup(struct.name);
  if (fromName) return fromName;
  for (const m of (struct.name || '').matchAll(/\(([^)]*)\)/g)) {
    const hit = lookup(m[1]);
    if (hit) return hit;
  }
  for (const b of [struct.tradeName, ...(struct.brandNames ?? [])]) {
    const hit = lookup(b);
    if (hit) return hit;
  }
  return undefined;
}
