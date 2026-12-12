import type { ChemicalStructure } from '../types/reviewModule';
import { getKnownDrugSmiles } from './knownDrugSmiles';

export interface PrototypeContrastEntry {
  id: string;
  drugKeys: string[];
  prototypeName: string;
  prototypeSmiles: string;
  prototypeHighlightSmarts?: string;
  derivativeHighlightSmarts?: string;
  summaryDifference: string;
  rationalePrototype?: string;
  rationaleDerivative?: string;
  attributes?: Array<{ label: string; value: string }>;
  moietyContrasts?: Record<
    string,
    {
      whyItMatters: string;
      difference?: string;
    }
  >;
}

const EPINEPHRINE_SMILES = getKnownDrugSmiles('epinephrine') ?? '';
const ALBUTEROL_SMILES = getKnownDrugSmiles('albuterol') ?? '';
const ATROPINE_SMILES = getKnownDrugSmiles('atropine') ?? '';
const HYDROCORTISONE_SMILES = getKnownDrugSmiles('hydrocortisone') ?? '';
const CAPTOPRIL_SMILES = getKnownDrugSmiles('captopril') ?? '';
const LOSARTAN_SMILES = getKnownDrugSmiles('losartan') ?? '';
const PROPRANOLOL_SMILES = getKnownDrugSmiles('propranolol') ?? '';
const FUROSEMIDE_SMILES = getKnownDrugSmiles('furosemide') ?? '';
const LOVASTATIN_SMILES = getKnownDrugSmiles('lovastatin') ?? '';
const CLOPIDOGREL_SMILES = getKnownDrugSmiles('clopidogrel') ?? '';
const RIVAROXABAN_SMILES = getKnownDrugSmiles('rivaroxaban') ?? '';
const NIFEDIPINE_SMILES = getKnownDrugSmiles('nifedipine') ?? '';
const AVP_SMILES = getKnownDrugSmiles('arginine_vasopressin') ?? '';
const HCTZ_SMILES = getKnownDrugSmiles('hydrochlorothiazide') ?? '';
const SPIRONOLACTONE_SMILES = getKnownDrugSmiles('spironolactone') ?? '';
const ESTRADIOL_SMILES = getKnownDrugSmiles('estradiol') ?? '';
const TESTOSTERONE_SMILES = getKnownDrugSmiles('testosterone') ?? '';
const LEVOTHYROXINE_SMILES = getKnownDrugSmiles('levothyroxine') ?? '';
const METHIMAZOLE_SMILES = getKnownDrugSmiles('methimazole') ?? '';
const RIOCIGUAT_SMILES =
  getKnownDrugSmiles('riociguat') ??
  'CN(C1=C(N=C(N=C1N)C2=NN(C3=C2C=CC=N3)CC4=CC=CC=C4F)N)C(=O)OC';

const PROTOTYPE_ONLY_KEYS = new Set([
  'epinephrine',
  'adrenaline',
  'atropine',
  'hydrocortisone',
  'cortisol',
  'captopril',
  'losartan',
  'propranolol',
  'furosemide',
  'lovastatin',
  'clopidogrel',
  'rivaroxaban',
  'nifedipine',
  'arginine_vasopressin',
  'vasopressin',
  'avp',
  'hydrochlorothiazide',
  'hctz',
  'spironolactone',
  'estradiol',
  'testosterone',
  'levothyroxine',
  'methimazole',
  'riociguat',
]);

/**
 * Curated Phase 1 Respiratory prototype-vs-derivative contrast registry.
 * Synchronously backed by KNOWN_DRUG_SMILES via getKnownDrugSmiles.
 */
export const PROTOTYPE_CONTRASTS: PrototypeContrastEntry[] = [
  // =========================================================================
  // Beta-2 Agonists vs Epinephrine
  // =========================================================================
  {
    id: 'albuterol_vs_epinephrine',
    drugKeys: ['albuterol', 'salbutamol'],
    prototypeName: 'Epinephrine',
    prototypeSmiles: EPINEPHRINE_SMILES,
    prototypeHighlightSmarts: 'c1ccc(O)c(O)c1',
    derivativeHighlightSmarts: 'c1ccc(O)c(CO)c1',
    summaryDifference:
      'Replaces epinephrine’s COMT-vulnerable catechol 3-OH with a saligenin 3-hydroxymethyl group and swaps N-methyl for a bulky N-tert-butyl group to achieve oral bioavailability, 4–6 h SABA duration, and ~29x beta-2 selectivity.',
    rationalePrototype:
      'Endogenous catecholamines carry a 3,4-dihydroxybenzene ring rapidly inactivated by COMT 3-O-methylation and an N-methyl amine that nonselectively activates alpha-1, alpha-2, beta-1, and beta-2 receptors.',
    rationaleDerivative:
      'The saligenin 3-CH2OH retains Ser204/Ser207 hydrogen bonding while evading COMT methylation; the bulky N-tert-butyl substituent blocks MAO deamination and selectively fits the wider beta-2 receptor pocket.',
    attributes: [
      { label: 'COMT Liability', value: 'Resistant (3-CH2OH saligenin)' },
      { label: 'Selectivity', value: 'Beta-2 selective (~29x over beta-1)' },
      { label: 'Duration', value: '4–6 hours (SABA, rescue)' },
      { label: 'Oral Activity', value: 'Active (evades first-pass COMT/MAO)' },
    ],
    moietyContrasts: {
      alb_saligenin: {
        whyItMatters:
          'Preserves essential TM5 Ser204/Ser207 hydrogen bonding while preventing COMT 3-O-methylation, unlocking oral activity and 4–6 h bronchodilation.',
        difference:
          'Substitutes epinephrine’s 3-phenolic OH with a primary 3-hydroxymethyl (-CH2OH) group that COMT cannot methylate.',
      },
      alb_tert_butyl: {
        whyItMatters:
          'Drives ~29x beta-2 over beta-1 selectivity (reducing tachycardia) and sterically blocks MAO oxidative deamination.',
        difference:
          'Replaces epinephrine’s small N-methyl group with a bulky branched tert-butyl substituent.',
      },
      alb_beta_oh: {
        whyItMatters:
          'Provides the stereospecific 3-point Easson-Stedman hydrogen bond required for high-affinity beta-2 agonist efficacy.',
      },
      alb_amine: {
        whyItMatters:
          'Protonated secondary amine forms the mandatory ionic salt bridge with conserved Asp113 in TM3.',
      },
    },
  },
  {
    id: 'levalbuterol_vs_epinephrine',
    drugKeys: ['levalbuterol', 'r_albuterol'],
    prototypeName: 'Epinephrine',
    prototypeSmiles: EPINEPHRINE_SMILES,
    prototypeHighlightSmarts: 'c1ccc(O)c(O)c1',
    derivativeHighlightSmarts: 'c1ccc(O)c(CO)c1',
    summaryDifference:
      'Isolates the pure (R)-eutomer of albuterol’s COMT-resistant saligenin / N-tert-butyl scaffold, preserving beta-2 bronchodilation (~100x higher affinity than (S)-albuterol) while eliminating the inactive (S)-distomer.',
    rationalePrototype:
      'Endogenous (R)-epinephrine is rapidly cleared by COMT at the catechol 3-OH and nonselectively stimulates alpha and beta receptors via its small N-methyl amine.',
    rationaleDerivative:
      'Combines the COMT-resistant saligenin core and beta-2-selective N-tert-butyl shield with stereochemically pure (R)-configuration to avoid (S)-enantiomer accumulation and airway hyperreactivity.',
    attributes: [
      { label: 'Stereochemistry', value: 'Pure (R)-eutomer (~100x > (S))' },
      { label: 'COMT Liability', value: 'Resistant (3-CH2OH saligenin)' },
      { label: 'Selectivity', value: 'Beta-2 selective (no (S)-distomer)' },
      { label: 'Duration', value: '4–6 hours (SABA)' },
    ],
    moietyContrasts: {
      lev_saligenin: {
        whyItMatters:
          'Maintains beta-2 TM5 H-bonding while blocking COMT inactivation for sustained airway smooth muscle relaxation.',
        difference:
          'Replaces epinephrine’s catechol 3-OH with a COMT-impervious 3-hydroxymethyl group.',
      },
      lev_tert_butyl: {
        whyItMatters:
          'Confers beta-2 subtype selectivity and protects the secondary amine from MAO metabolism.',
        difference:
          'Replaces epinephrine’s N-methyl substituent with a bulky N-tert-butyl group.',
      },
      lev_eutomer_oh: {
        whyItMatters:
          'Single (R)-beta-OH enantiomer delivers full bronchodilatory potency without the pro-inflammatory (S)-distomer.',
        difference:
          'Matches endogenous (R)-epinephrine’s eutomer stereochemistry while dispensing with racemic (S)-albuterol.',
      },
      lev_amine: {
        whyItMatters:
          'Forms the cationic salt bridge with beta-2 TM3 Asp113.',
      },
    },
  },
  {
    id: 'salmeterol_vs_epinephrine',
    drugKeys: ['salmeterol'],
    prototypeName: 'Epinephrine',
    prototypeSmiles: EPINEPHRINE_SMILES,
    prototypeHighlightSmarts: 'c1ccc(O)c(O)c1',
    derivativeHighlightSmarts: 'CCCCCOCCCCc1ccccc1',
    summaryDifference:
      'Pairs a COMT-resistant saligenin warhead with an 11-atom lipophilic phenylalkoxyalkyl exosite tail, converting epinephrine’s minutes-long nonselective action into 12-hour beta-2-selective LABA bronchodilation.',
    rationalePrototype:
      'Epinephrine lacks both COMT resistance and an exosite anchor, resulting in rapid metabolic clearance and transient, nonselective adrenergic stimulation.',
    rationaleDerivative:
      'The saligenin head resists COMT while the long phenylbutoxyhexyl chain anchors into a hydrophobic beta-2 exosite ("charniere" mechanism), allowing repetitive orthosteric stimulation over 12 hours (slow ~15–30 min onset).',
    attributes: [
      { label: 'COMT Liability', value: 'Resistant (saligenin head)' },
      { label: 'Anchor Mechanism', value: '11-atom hydrophobic exosite tail' },
      { label: 'Onset / Duration', value: 'Slow (~15–30 min) / 12 h LABA' },
      { label: 'Clinical Role', value: 'Maintenance only (with ICS)' },
    ],
    moietyContrasts: {
      salm_saligenin: {
        whyItMatters:
          'Reversibly engages the beta-2 orthosteric site to drive continuous bronchodilation without COMT degradation.',
        difference:
          'Replaces epinephrine’s catechol 3-OH with a 3-hydroxymethyl saligenin motif.',
      },
      salm_tail: {
        whyItMatters:
          'Tethers salmeterol in the hydrophobic exosite adjacent to the beta-2 receptor for 12-hour duration of action.',
        difference:
          'Replaces epinephrine’s N-methyl group with an extended 11-atom phenylalkoxyalkyl lipophilic anchor.',
      },
      salm_beta_oh: {
        whyItMatters:
          'Mediates stereospecific Easson-Stedman H-bonding during each orthosteric activation cycle.',
      },
      salm_amine: {
        whyItMatters:
          'Anchors the pharmacophore head electrostatically to TM3 Asp113.',
      },
    },
  },
  {
    id: 'formoterol_vs_epinephrine',
    drugKeys: ['formoterol'],
    prototypeName: 'Epinephrine',
    prototypeSmiles: EPINEPHRINE_SMILES,
    prototypeHighlightSmarts: 'c1ccc(O)c(O)c1',
    derivativeHighlightSmarts: '[OX1]=[CH][NH]c1ccccc1',
    summaryDifference:
      'Replaces epinephrine’s catechol 3-OH with a 3-formamido (-NHCHO) isostere and adds an N-(4-methoxyphenyl)isopropyl tail, delivering both rapid onset (1–3 min) and 12-hour LABA maintenance.',
    rationalePrototype:
      'Epinephrine’s catechol ring is immediately methylated by COMT and its small N-methyl amine neither selects for beta-2 nor partitions into airway lipid membranes.',
    rationaleDerivative:
      'The 3-formanilide mimics catechol H-bond donation while evading COMT; intermediate lipophilicity of the 4-methoxyphenylisopropyl tail enables rapid aqueous diffusion to the receptor plus a membrane microdepot for 12-hour persistence.',
    attributes: [
      { label: 'COMT Liability', value: 'Resistant (3-formanilide)' },
      { label: 'Onset / Duration', value: 'Rapid (1–3 min) / 12 h LABA' },
      { label: 'Depot Mechanism', value: 'Plasmalemma lipid microdepot' },
      { label: 'Efficacy', value: 'Full beta-2 agonist' },
    ],
    moietyContrasts: {
      form_formamido: {
        whyItMatters:
          'Donates a catechol-like hydrogen bond to TM5 Ser204/Ser207 while completely preventing COMT 3-O-methylation.',
        difference:
          'Substitutes epinephrine’s 3-OH with an N-formylamide (-NH-CHO) bioisostere.',
      },
      form_phenol: {
        whyItMatters:
          'Retains the indispensable 4-phenolic OH hydrogen-bond donor inside the beta-2 TM5 pocket.',
      },
      form_aralkyl: {
        whyItMatters:
          'Balances aqueous access (1–3 min onset) with lipid bilayer partitioning (12 h duration) and blocks MAO.',
        difference:
          'Replaces epinephrine’s N-methyl group with a branched 4-methoxyphenylisopropyl tail.',
      },
      form_beta_oh: {
        whyItMatters:
          'Engages the stereospecific adrenoceptor H-bond anchor required for full agonism.',
      },
    },
  },
  {
    id: 'indacaterol_vs_epinephrine',
    drugKeys: ['indacaterol'],
    prototypeName: 'Epinephrine',
    prototypeSmiles: EPINEPHRINE_SMILES,
    prototypeHighlightSmarts: 'c1ccc(O)c(O)c1',
    derivativeHighlightSmarts: 'O=c1ccc2cccc(O)c2[nH]1',
    summaryDifference:
      'Replaces epinephrine’s catechol with a bicyclic 8-hydroxycarbostyril ring and attaches a rigid 5,6-diethylindan-2-yl lipid-raft tail for rapid 5-minute onset and 24-hour once-daily ultra-LABA bronchodilation.',
    rationalePrototype:
      'Epinephrine’s open catechol ring is rapidly cleared by COMT and its simple N-methyl substituent provides neither beta-2 selectivity nor lipid-raft retention.',
    rationaleDerivative:
      'The 8-hydroxyquinolin-2(1H)-one (carbostyril) ring supplies high-efficacy H-bonding without COMT susceptibility, while the lipophilic diethylindan tail partitions into caveolae/lipid rafts surrounding beta-2 receptors for 24-hour action.',
    attributes: [
      { label: 'COMT Liability', value: 'Resistant (8-hydroxycarbostyril)' },
      { label: 'Onset / Duration', value: 'Rapid (~5 min) / 24 h ultra-LABA' },
      { label: 'Depot Mechanism', value: 'Lipid-raft partitioning (diethylindan)' },
      { label: 'Selectivity', value: 'Beta-2 selective (~24x over beta-1)' },
    ],
    moietyContrasts: {
      inda_carbostyril: {
        whyItMatters:
          'Mimics the catechol H-bond donor/acceptor geometry with high intrinsic efficacy while resisting COMT.',
        difference:
          'Fuses epinephrine’s catechol motif into a bicyclic 8-hydroxyquinolin-2(1H)-one lactam ring.',
      },
      inda_diethylindan: {
        whyItMatters:
          'Drives deep lipid-raft microdepot partitioning for 24-hour once-daily COPD maintenance and shields the amine from MAO.',
        difference:
          'Replaces epinephrine’s N-methyl group with a bulky bicyclic 5,6-diethylindan-2-yl tail.',
      },
      inda_beta_oh: {
        whyItMatters:
          'Provides the chiral (R)-beta-OH Easson-Stedman contact essential for potent beta-2 activation.',
      },
      inda_amine: {
        whyItMatters:
          'Establishes the cationic salt bridge with conserved TM3 Asp113.',
      },
    },
  },
  {
    id: 'olodaterol_vs_epinephrine',
    drugKeys: ['olodaterol'],
    prototypeName: 'Epinephrine',
    prototypeSmiles: EPINEPHRINE_SMILES,
    prototypeHighlightSmarts: 'c1ccc(O)c(O)c1',
    derivativeHighlightSmarts: 'O=C1COc2c(N1)cc(O)cc2',
    summaryDifference:
      'Replaces epinephrine’s catechol with a rigid 6-hydroxy-1,4-benzoxazinone core and swaps N-methyl for a gem-dimethyl 4-methoxyphenyl tail, achieving MAO/COMT stability and 24-hour once-daily ultra-LABA bronchodilation.',
    rationalePrototype:
      'Epinephrine is rapidly inactivated by COMT (catechol 3-OH) and MAO (unhindered N-methyl amine) and lacks beta-2 selectivity or prolonged receptor residency.',
    rationaleDerivative:
      'The benzoxazinone heterocycle locks optimal TM5 H-bonding while preventing COMT methylation; the alpha-gem-dimethyl branched aralkyl tail blocks MAO cleavage and creates a sustained membrane depot.',
    attributes: [
      { label: 'COMT / MAO Stability', value: 'Resistant (benzoxazinone + gem-dimethyl)' },
      { label: 'Onset / Duration', value: 'Rapid (~5 min) / 24 h ultra-LABA' },
      { label: 'Selectivity', value: 'High beta-2 selectivity' },
      { label: 'Dosing', value: 'Once daily (Respimat)' },
    ],
    moietyContrasts: {
      olo_benzoxazinone: {
        whyItMatters:
          'Delivers rigid, high-affinity TM5 hydrogen bonding while completely escaping COMT 3-O-methylation.',
        difference:
          'Replaces epinephrine’s catechol ring with a bicyclic 6-hydroxy-2H-1,4-benzoxazin-3(4H)-one ring.',
      },
      olo_tail: {
        whyItMatters:
          'Maintains 24-hour beta-2 receptor occupancy and prevents MAO oxidative deamination via alpha-gem-dimethyl branching.',
        difference:
          'Replaces epinephrine’s N-methyl group with a 4-methoxyphenyl-gem-dimethyl aralkyl tail.',
      },
      olo_beta_oh: {
        whyItMatters:
          'Supplies the stereospecific (R)-beta-hydroxyl hydrogen bond needed for full beta-2 agonism.',
      },
      olo_amine: {
        whyItMatters:
          'Forms the essential electrostatic interaction with TM3 Asp113.',
      },
    },
  },
  {
    id: 'vilanterol_vs_epinephrine',
    drugKeys: ['vilanterol'],
    prototypeName: 'Epinephrine',
    prototypeSmiles: EPINEPHRINE_SMILES,
    prototypeHighlightSmarts: 'c1ccc(O)c(O)c1',
    derivativeHighlightSmarts: 'COCCOCCCCCC[NH]',
    summaryDifference:
      'Combines a COMT-resistant saligenin head with an elongated polyether-alkyl linker and 2,6-dichlorobenzyl ether cap, delivering 24-hour ultra-LABA potency plus CYP3A4 soft-drug inactivation of swallowed fraction.',
    rationalePrototype:
      'Epinephrine suffers rapid COMT breakdown, lacks an exosite tether, and exhibits nonselective alpha/beta systemic adrenergic effects.',
    rationaleDerivative:
      'Saligenin resists COMT while the 2,6-dichlorobenzyl-polyether tail anchors into the beta-2 exosite for 24-hour once-daily action and undergoes rapid hepatic CYP3A4 O-dealkylation (<1% oral bioavailability).',
    attributes: [
      { label: 'COMT Liability', value: 'Resistant (saligenin head)' },
      { label: 'Duration', value: '24 hours (once-daily ultra-LABA)' },
      { label: 'Soft-Drug PK', value: 'CYP3A4 O-dealkylation (<1% oral F)' },
      { label: 'Selectivity', value: 'High beta-2 selectivity' },
    ],
    moietyContrasts: {
      vila_saligenin: {
        whyItMatters:
          'Activates beta-2 receptors at the orthosteric site while resisting COMT inactivation.',
        difference:
          'Replaces epinephrine’s catechol 3-OH with a 3-hydroxymethyl saligenin motif.',
      },
      vila_dichlorobenzyl: {
        whyItMatters:
          'Engages the hydrophobic beta-2 exosite to sustain 24-hour once-daily bronchodilation.',
        difference:
          'Adds a terminal lipophilic 2,6-dichlorobenzyl ether ring absent in epinephrine.',
      },
      vila_linker: {
        whyItMatters:
          'Positions the terminal aryl cap in the exosite while serving as a CYP3A4 O-dealkylation soft-drug handle for swallowed drug.',
        difference:
          'Extends epinephrine’s N-methyl into a metabolically labile 2-ethoxyethyl-hexyloxy chain.',
      },
      vila_beta_oh: {
        whyItMatters:
          'Anchors the (R)-beta-hydroxyl in the stereospecific Easson-Stedman H-bond pocket.',
      },
    },
  },

  // =========================================================================
  // Pirbuterol vs Albuterol
  // =========================================================================
  {
    id: 'pirbuterol_vs_albuterol',
    drugKeys: ['pirbuterol'],
    prototypeName: 'Albuterol',
    prototypeSmiles: ALBUTEROL_SMILES,
    prototypeHighlightSmarts: 'c1ccc(O)c(CO)c1',
    derivativeHighlightSmarts: 'c1ccncc1',
    summaryDifference:
      'Replaces albuterol’s saligenin benzene ring with an isosteric pyridine ring (6-ring CH -> sp2 N), retaining COMT resistance, oral bioavailability, and beta-2 selectivity.',
    rationalePrototype:
      'Albuterol uses a carbocyclic saligenin (2-hydroxymethylphenol) ring paired with an N-tert-butyl amine to resist COMT and select for beta-2 receptors.',
    rationaleDerivative:
      'Pirbuterol performs a classical ring bioisostere swap—replacing one benzene CH of albuterol’s saligenin core with an endocyclic sp2 pyridine nitrogen—preserving 3-CH2OH / 4-OH spatial geometry, COMT resistance, and 4–6 h SABA activity.',
    attributes: [
      { label: 'Bioisostere Swap', value: 'Benzene CH -> Pyridine sp2 N' },
      { label: 'COMT Liability', value: 'Resistant (3-CH2OH pyridinol)' },
      { label: 'Selectivity', value: 'Beta-2 selective (N-tert-butyl retained)' },
      { label: 'Duration', value: '4–6 hours (SABA)' },
    ],
    moietyContrasts: {
      pirb_pyridine: {
        whyItMatters:
          'Demonstrates classical aromatic bioisosterism (CH -> N) that preserves receptor fit and polarity.',
        difference:
          'Swaps albuterol’s saligenin benzene ring for a heteroaromatic pyridine ring.',
      },
      pirb_3_ch2oh: {
        whyItMatters:
          'Maintains COMT resistance while donating a hydrogen bond in the TM5 binding pocket.',
        difference:
          'Retains albuterol’s 3-hydroxymethyl motif on the pyridine scaffold.',
      },
      pirb_4_oh: {
        whyItMatters:
          'Provides the essential phenolic-like H-bond donor to Ser204/Ser207.',
      },
      pirb_tert_butyl: {
        whyItMatters:
          'Preserves albuterol’s ~29x beta-2 selectivity and MAO resistance.',
      },
      pirb_beta_oh: {
        whyItMatters:
          'Retains the ethanolamine beta-hydroxyl hydrogen-bond anchor.',
      },
    },
  },

  // =========================================================================
  // Quaternary Anticholinergics (SAMA / LAMA) vs Atropine
  // =========================================================================
  {
    id: 'ipratropium_vs_atropine',
    drugKeys: ['ipratropium'],
    prototypeName: 'Atropine',
    prototypeSmiles: ATROPINE_SMILES,
    prototypeHighlightSmarts: 'CN1C2CCC1CC(C2)',
    derivativeHighlightSmarts: '[N+1]1[CH]2CC[CH]1C[CH]C2',
    summaryDifference:
      'Quaternizes atropine’s tertiary tropane nitrogen with an N-isopropyl group, creating a permanent +1 charge that prevents blood-brain barrier penetration and limits systemic anticholinergic toxicity.',
    rationalePrototype:
      'Atropine is an unquaternized tertiary amine in pH-dependent equilibrium with its neutral free base, allowing passive diffusion across the GI tract and blood-brain barrier (causing CNS delirium, blurred vision, and dry mouth).',
    rationaleDerivative:
      'Ipratropium locks a permanent +1 quaternary ammonium charge on the tropane core via N-isopropylation, reducing oral bioavailability to <2% and barring BBB entry while retaining muscarinic M1/M2/M3 blockade in the airways.',
    attributes: [
      { label: 'Charge State', value: 'Permanent +1 quaternary ammonium' },
      { label: 'CNS / BBB Entry', value: 'Blocked (no CNS delirium)' },
      { label: 'Oral Bioavailability', value: '<2% (poor GI permeation)' },
      { label: 'Class / Duration', value: 'SAMA (4–6 h, non-selective M1–M3)' },
    ],
    moietyContrasts: {
      ipra_tropane: {
        whyItMatters:
          'Permanent pH-independent +1 cation traps the drug in the airway lumen and eliminates CNS anticholinergic toxicity.',
        difference:
          'Converts atropine’s ionizable tertiary tropane amine into a permanently charged quaternary ammonium.',
      },
      ipra_isopropyl: {
        whyItMatters:
          'Introduces the permanent quaternary charge while conferring 4–6 h SAMA bronchodilation.',
        difference:
          'Adds a second N-alkyl (isopropyl) substituent onto atropine’s N-methyl tropane.',
      },
      ipra_tropic_ester: {
        whyItMatters:
          'Retains atropine’s muscarinic orthosteric ester pharmacophore and allows tissue/plasma esterase hydrolysis.',
      },
      ipra_hydroxymethyl: {
        whyItMatters:
          'Contributes an extra H-bond donor inside the muscarinic receptor binding cleft.',
      },
    },
  },
  {
    id: 'tiotropium_vs_atropine',
    drugKeys: ['tiotropium'],
    prototypeName: 'Atropine',
    prototypeSmiles: ATROPINE_SMILES,
    prototypeHighlightSmarts: 'CN1C2CCC1CC(C2)',
    derivativeHighlightSmarts: 'C[N+]1(C)C2CC3OC3C1CC(C2)',
    summaryDifference:
      'Quaternizes a rigidified epoxide-bridged scopine core to block BBB entry and replaces atropine’s tropic acid with bulky di-(2-thienyl)glycolate, yielding 24-hour kinetic M3 selectivity.',
    rationalePrototype:
      'Atropine’s tertiary amine crosses the blood-brain barrier causing systemic/CNS toxicity, and its tropate ester dissociates rapidly and nonselectively across M1–M5 receptors.',
    rationaleDerivative:
      'Permanent N,N-dimethylscopine quaternization blocks CNS penetration; the bulky bis-thiophene glycolate and alpha-OH lock tightly into the M3 pocket (M3 off-rate t1/2 ~35 h vs M2 ~3.6 h) for once-daily LAMA therapy.',
    attributes: [
      { label: 'Charge State', value: 'Permanent +1 quaternary scopine' },
      { label: 'CNS / BBB Entry', value: 'Blocked (minimal systemic toxicity)' },
      { label: 'M3 Selectivity', value: 'Kinetic (M3 t1/2 ~35 h vs M2 3.6 h)' },
      { label: 'Class / Duration', value: 'LAMA (24 h once-daily)' },
    ],
    moietyContrasts: {
      tio_scopine: {
        whyItMatters:
          'Permanent +1 charge prevents BBB penetration and oral absorption while forming an electrostatic anchor with M3 Asp147.',
        difference:
          'Replaces atropine’s tertiary tropane with a permanently charged quaternary N,N-dimethylscopine.',
      },
      tio_epoxide: {
        whyItMatters:
          'Rigidifies the bicyclic cage into the optimal conformation for slow-off M3 binding.',
        difference:
          'Adds a 6,7-epoxide bridge absent on atropine’s tropane ring.',
      },
      tio_dithienyl: {
        whyItMatters:
          'Engages the M3 hydrophobic cleft to produce 24-hour kinetic receptor selectivity over M2 autoreceptors.',
        difference:
          'Replaces atropine’s monophenyl tropate ester with a bulkier di-(2-thienyl)glycolate acyl group.',
      },
      tio_alpha_oh: {
        whyItMatters:
          'Forms a slow-dissociating H-bond with M3 Asn507.',
        difference:
          'Moves the H-bond donor to a tertiary alpha-hydroxyl rather than atropine’s primary hydroxymethyl.',
      },
    },
  },
  {
    id: 'aclidinium_vs_atropine',
    drugKeys: ['aclidinium'],
    prototypeName: 'Atropine',
    prototypeSmiles: ATROPINE_SMILES,
    prototypeHighlightSmarts: 'CN1C2CCC1CC(C2)',
    derivativeHighlightSmarts: '[N+1]12CCC(CC1)CC2',
    summaryDifference:
      'Uses a permanently charged N-phenoxypropyl quinuclidine cation to block BBB entry and pairs it with a labile dithienyl glycolate ester engineered for ultra-rapid plasma butyrylcholinesterase cleavage (soft drug).',
    rationalePrototype:
      'Atropine’s lipophilic tertiary amine crosses the BBB and persists systemically, producing dose-limiting xerostomia, mydriasis, and CNS delirium.',
    rationaleDerivative:
      'Quinuclidine quaternization prevents CNS penetration and improves Asp147 engagement, while plasma esterases cleave absorbed drug within ~2.4 minutes to inactive acid/alcohol metabolites (twice-daily LAMA with minimal dry mouth).',
    attributes: [
      { label: 'Charge State', value: 'Permanent +1 quaternary quinuclidine' },
      { label: 'CNS / BBB Entry', value: 'Blocked' },
      { label: 'Soft-Drug Clearance', value: 'Plasma BChE t1/2 ~2.4 min' },
      { label: 'Class / Duration', value: 'LAMA (12 h twice-daily)' },
    ],
    moietyContrasts: {
      acli_quinuclidine: {
        whyItMatters:
          'Permanent quaternary +1 charge prevents BBB entry and anchors the M3 Asp147 salt bridge.',
        difference:
          'Substitutes atropine’s tertiary tropane with a symmetrical bicyclic quaternary quinuclidine.',
      },
      acli_dithienyl: {
        whyItMatters:
          'Delivers potent M3 blockade in the lung while undergoing rapid plasma esterase hydrolysis to limit systemic dry mouth.',
        difference:
          'Replaces atropine’s tropic acid with a soft-drug di-(2-thienyl)glycolate ester.',
      },
      acli_phenoxypropyl: {
        whyItMatters:
          'Enhances airway tissue retention and M3 receptor occupancy.',
        difference:
          'Adds a lipophilic N-phenoxypropyl quaternizing tail absent in atropine.',
      },
      acli_alpha_oh: {
        whyItMatters:
          'Donates a high-affinity H-bond to M3 Asn507.',
      },
    },
  },
  {
    id: 'umeclidinium_vs_atropine',
    drugKeys: ['umeclidinium'],
    prototypeName: 'Atropine',
    prototypeSmiles: ATROPINE_SMILES,
    prototypeHighlightSmarts: 'CN1C2CCC1CC(C2)',
    derivativeHighlightSmarts: '[N+1]12CCC(CC1)CC2',
    summaryDifference:
      'Replaces atropine’s tertiary tropane with a permanently charged quaternary quinuclidine (blocking BBB entry) and replaces the hydrolyzable ester bond with an esterase-resistant C–C benzhydrol motif for 24-hour LAMA activity.',
    rationalePrototype:
      'Atropine readily crosses the blood-brain barrier via its neutral tertiary amine fraction and is susceptible to ester hydrolysis.',
    rationaleDerivative:
      'Permanent quinuclidine quaternization blocks CNS entry; replacing the labile ester linkage with a direct C–C diphenylmethanol (benzhydrol) bond prevents plasma esterase cleavage, sustaining 24-hour once-daily bronchodilation.',
    attributes: [
      { label: 'Charge State', value: 'Permanent +1 quaternary quinuclidine' },
      { label: 'CNS / BBB Entry', value: 'Blocked' },
      { label: 'Esterase Stability', value: 'Resistant (direct C–C bond, no ester)' },
      { label: 'Class / Duration', value: 'LAMA (24 h once-daily)' },
    ],
    moietyContrasts: {
      ume_quinuclidine: {
        whyItMatters:
          'Permanent +1 charge restricts drug to the lung, blocks BBB entry, and engages M3 Asp147.',
        difference:
          'Replaces atropine’s tertiary tropane with a quaternary quinuclidine cation.',
      },
      ume_benzhydrol: {
        whyItMatters:
          'Eliminates esterase hydrolysis to support 24-hour once-daily LAMA dosing.',
        difference:
          'Replaces atropine’s hydrolyzable tropic ester linkage with a metabolically stable C–C diphenylmethanol motif.',
      },
      ume_benzyloxyethyl: {
        whyItMatters:
          'Occupies an M3 auxiliary lipophilic pocket to slow receptor dissociation.',
        difference:
          'Adds a 2-(benzyloxy)ethyl quaternizing substituent absent in atropine.',
      },
      ume_carbinol: {
        whyItMatters:
          'Forms a critical H-bond with M3 Asn507.',
      },
    },
  },
  {
    id: 'glycopyrrolate_vs_atropine',
    drugKeys: ['glycopyrrolate', 'glycopyrronium'],
    prototypeName: 'Atropine',
    prototypeSmiles: ATROPINE_SMILES,
    prototypeHighlightSmarts: 'CN1C2CCC1CC(C2)',
    derivativeHighlightSmarts: 'C[N+]1(C)CCCC1',
    summaryDifference:
      'Replaces atropine’s tertiary tropane with a permanently charged quaternary 1,1-dimethylpyrrolidinium ring to prevent BBB penetration, paired with a lipophilic cyclopentylmandelate ester.',
    rationalePrototype:
      'Atropine’s tertiary amine crosses the blood-brain barrier and GI mucosa freely, causing central delirium, tachycardia, and systemic anticholinergic burden.',
    rationaleDerivative:
      'Permanent quaternization on the 5-membered pyrrolidinium ring prevents CNS penetration and limits oral bioavailability, while the cyclopentylmandelate acyl group confers potent airway M3 antagonism (fast ~5 min onset).',
    attributes: [
      { label: 'Charge State', value: 'Permanent +1 quaternary pyrrolidinium' },
      { label: 'CNS / BBB Entry', value: 'Blocked (no CNS effects)' },
      { label: 'Onset / Duration', value: 'Fast (~5 min) / 12 h inhaled LAMA' },
      { label: 'Acyl Scaffold', value: 'Cyclopentylmandelate ester' },
    ],
    moietyContrasts: {
      glyco_pyrrolidinium: {
        whyItMatters:
          'Permanent +1 charge prevents BBB penetration and systemic absorption while anchoring M3 Asp147.',
        difference:
          'Replaces atropine’s tertiary bicyclic tropane with a permanently charged 1,1-dimethylpyrrolidinium ring.',
      },
      glyco_ester: {
        whyItMatters:
          'Drives potent competitive blockade at airway M3 receptors.',
        difference:
          'Substitutes atropine’s tropic acid ester with a bulkier cyclopentylmandelate ester.',
      },
      glyco_cyclopentyl: {
        whyItMatters:
          'Optimizes van der Waals contacts inside the muscarinic hydrophobic subpocket.',
        difference:
          'Adds a lipophilic cyclopentyl ring not present in atropine.',
      },
      glyco_oh: {
        whyItMatters:
          'Donates a hydrogen bond to the muscarinic binding pocket.',
      },
    },
  },

  // =========================================================================
  // Inhaled Corticosteroids (ICS) vs Hydrocortisone
  // =========================================================================
  {
    id: 'fluticasone_propionate_vs_hydrocortisone',
    drugKeys: ['fluticasone_propionate'],
    prototypeName: 'Hydrocortisone',
    prototypeSmiles: HYDROCORTISONE_SMILES,
    prototypeHighlightSmarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
    derivativeHighlightSmarts: 'C(=O)SCF',
    summaryDifference:
      'Adds a C1–C2 double bond, 6alpha/9alpha-difluorination, 17alpha-propionate, and a 17beta-fluoromethyl carbothioate soft-drug handle to boost topical GR potency while achieving >99% hepatic CYP3A4 first-pass inactivation (<1% oral F).',
    rationalePrototype:
      'Hydrocortisone (cortisol) has modest glucocorticoid receptor affinity, retains 1:1 mineralocorticoid Na+ retention, and exhibits high oral bioavailability causing systemic HPA-axis suppression.',
    rationaleDerivative:
      'Ring A C1=C2 unsaturation and 6alpha,9alpha-fluorines amplify GR binding and acidify 11beta-OH; 16alpha-methyl blocks MR binding; the lipophilic 17alpha-propionate and 17beta-carbothioate maximize lung retention before rapid hepatic CYP3A4 cleavage.',
    attributes: [
      { label: 'Topical GR Affinity', value: 'Very high (~18x dexamethasone)' },
      { label: 'Oral Bioavailability', value: '<1% (CYP3A4 carbothioate cleavage)' },
      { label: 'MR Salt Retention', value: 'Eliminated (C1=C2 + 16alpha-Me)' },
      { label: 'Systemic Risk', value: 'Low HPA suppression (watch CYP3A4i)' },
    ],
    moietyContrasts: {
      flup_carbothioate: {
        whyItMatters:
          'Drives intense local airway GR affinity, then undergoes >99% hepatic CYP3A4 cleavage of the S-CH2F thioester to an inactive 17beta-acid.',
        difference:
          'Replaces hydrocortisone’s C21-OH ketol side chain with a CYP3A4-cleavable fluoromethyl carbothioate soft-drug motif.',
      },
      flup_propionate: {
        whyItMatters:
          'Masks the polar 17alpha-OH to boost airway tissue lipophilicity and GR pocket occupancy.',
        difference:
          'Esterifies hydrocortisone’s free 17alpha-hydroxyl into a lipophilic propionate ester.',
      },
      flup_difluoro: {
        whyItMatters:
          '6alpha,9alpha-Fluorines inductively acidify 11beta-OH (strengthening Asn564 H-bonding) and block C6 metabolic oxidation.',
        difference:
          'Introduces two electron-withdrawing fluorine atoms absent in hydrocortisone.',
      },
      flup_16_methyl: {
        whyItMatters:
          'Sterically abolishes mineralocorticoid receptor binding despite dual fluorination.',
        difference:
          'Adds a 16alpha-methyl group not present on hydrocortisone.',
      },
    },
  },
  {
    id: 'fluticasone_furoate_vs_hydrocortisone',
    drugKeys: ['fluticasone_furoate'],
    prototypeName: 'Hydrocortisone',
    prototypeSmiles: HYDROCORTISONE_SMILES,
    prototypeHighlightSmarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
    derivativeHighlightSmarts: 'O=C(O[C;R])c1ccco1',
    summaryDifference:
      'Combines a C1=C2 dienone, 6alpha/9alpha-difluorination, a planar 17alpha-2-furoate ester, and a 17beta-fluoromethyl carbothioate for ultra-high GR affinity (24 h once-daily dosing) and <0.1% oral bioavailability.',
    rationalePrototype:
      'Hydrocortisone has low topical GR residency, high systemic oral absorption, and undesirable mineralocorticoid Na+ retention.',
    rationaleDerivative:
      'The aromatic 17alpha-2-furoate completely fills the GR hydrophobic subpocket for slow dissociation and 24-hour once-daily ICS efficacy, while CYP3A4 rapidly inactivates swallowed drug at the 17beta-carbothioate.',
    attributes: [
      { label: 'Topical GR Affinity', value: 'Ultra-high (24 h once-daily)' },
      { label: 'Oral Bioavailability', value: '<0.1% (CYP3A4 first-pass cleavage)' },
      { label: 'D-Ring Ester', value: '17alpha-2-furoate (fills GR pocket)' },
      { label: 'Systemic Risk', value: 'Minimal HPA suppression (avoid ritonavir)' },
    ],
    moietyContrasts: {
      fluf_furoate: {
        whyItMatters:
          'Planar 2-furoate ring tightly fills the GR hydrophobic cleft, extending lung receptor occupancy to 24 hours.',
        difference:
          'Replaces hydrocortisone’s free 17alpha-OH (and fluticasone propionate’s propionate) with a planar 2-furoate ester.',
      },
      fluf_carbothioate: {
        whyItMatters:
          'Rapid hepatic CYP3A4 hydrolysis reduces systemic oral bioavailability to <0.1%.',
        difference:
          'Replaces hydrocortisone’s C21-ketol with a soft-drug fluoromethyl carbothioate.',
      },
      fluf_difluoro: {
        whyItMatters:
          'Inductively reinforces 11beta-OH H-bonding to GR Asn564 and blocks C6 metabolism.',
        difference:
          'Adds 6alpha,9alpha-fluorine substituents absent in hydrocortisone.',
      },
      fluf_11_oh: {
        whyItMatters:
          'Inductively acidified 11beta-OH forms an extra-strong H-bond with GR Asn564.',
      },
    },
  },
  {
    id: 'budesonide_vs_hydrocortisone',
    drugKeys: ['budesonide'],
    prototypeName: 'Hydrocortisone',
    prototypeSmiles: HYDROCORTISONE_SMILES,
    prototypeHighlightSmarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
    derivativeHighlightSmarts: 'CCCC1O[C;R][C;R]O1',
    summaryDifference:
      'Introduces a C1–C2 double bond and a non-halogenated 16alpha,17alpha-butylidenedioxy cyclic acetal, boosting topical GR affinity ~200x over hydrocortisone while permitting ~90% hepatic CYP3A4 first-pass clearance and reversible airway fatty-acid esterification.',
    rationalePrototype:
      'Hydrocortisone lacks the C1=C2 unsaturation and lipophilic D-ring acetal needed for high airway GR potency and undergoes minimal first-pass hepatic inactivation.',
    rationaleDerivative:
      'The 16alpha,17alpha-cyclic acetal raises lipophilicity and GR affinity without halogenation (preferred ICS in pregnancy), while the free C21-OH forms reversible fatty-acid esters in airway tissue to prolong lung residence.',
    attributes: [
      { label: 'Halogenation', value: 'Non-halogenated (preferred in pregnancy)' },
      { label: 'First-Pass Clearance', value: '~90% hepatic CYP3A4 (~11% oral F)' },
      { label: 'Lung Depot', value: 'Reversible C21-OH fatty-acid conjugation' },
      { label: 'MR Salt Retention', value: 'Negligible (C1=C2 + 16,17-acetal)' },
    ],
    moietyContrasts: {
      bude_acetal: {
        whyItMatters:
          'Boosts topical GR affinity without halogens and directs ~90% hepatic CYP3A4 first-pass metabolism.',
        difference:
          'Replaces hydrocortisone’s free 17alpha-OH with a cyclic 16alpha,17alpha-butylidenedioxy acetal.',
      },
      bude_c21_oh: {
        whyItMatters:
          'Undergoes reversible intracellular esterification with oleate/palmitate in airway cells for a sustained lung depot.',
        difference:
          'Preserves hydrocortisone’s C21-OH, leveraging it for reversible airway lipid conjugation.',
      },
      bude_11_oh: {
        whyItMatters:
          'Essential hydrogen-bond donor engaging GR Asn564.',
      },
      bude_dienone: {
        whyItMatters:
          'Flattens Ring A for higher GR affinity and eliminates mineralocorticoid salt retention.',
        difference:
          'Adds a C1=C2 double bond to hydrocortisone’s Delta-4-3-ketone Ring A.',
      },
    },
  },
  {
    id: 'beclomethasone_dipropionate_vs_hydrocortisone',
    drugKeys: ['beclomethasone_dipropionate', 'beclomethasone'],
    prototypeName: 'Hydrocortisone',
    prototypeSmiles: HYDROCORTISONE_SMILES,
    prototypeHighlightSmarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
    derivativeHighlightSmarts: 'CCC(=O)O[CH2]C(=O)',
    summaryDifference:
      'Adds a C1–C2 double bond, 9alpha-chloro, 16beta-methyl, and 17alpha,21-dipropionate esters; airway esterases cleave C21-propionate on-site to active 17-monopropionate (17-BMP, ~25x higher GR affinity).',
    rationalePrototype:
      'Hydrocortisone is an active low-potency systemic steroid with 1:1 mineralocorticoid activity and no pulmonary prodrug activation.',
    rationaleDerivative:
      'C1=C2 unsaturation and 9alpha-Cl amplify GR potency while 16beta-methyl eliminates MR binding; the lipophilic 17alpha,21-dipropionate prodrug enhances airway deposition and is activated locally by lung esterases to 17-BMP.',
    attributes: [
      { label: 'Prodrug Activation', value: 'Lung esterases -> active 17-BMP' },
      { label: 'Oral Bioavailability', value: '~15–20% (higher than fluticasone)' },
      { label: '9alpha-Halogen', value: '9alpha-Cl (inductive 11beta-OH boost)' },
      { label: 'MR Salt Retention', value: 'Eliminated (16beta-methyl + C1=C2)' },
    ],
    moietyContrasts: {
      beclo_c21_propionate: {
        whyItMatters:
          'Increases lipophilicity for aerosol deposition, then hydrolyzes in the lung to generate active 17-BMP (~25x GR affinity).',
        difference:
          'Caps hydrocortisone’s free C21-OH as a prodrug propionate ester.',
      },
      beclo_17_propionate: {
        whyItMatters:
          'Retained lipophilic C17alpha-propionate anchors active 17-BMP in the GR hydrophobic subpocket.',
        difference:
          'Esterifies hydrocortisone’s 17alpha-OH into a propionate ester.',
      },
      beclo_9_chloro: {
        whyItMatters:
          'Inductively acidifies 11beta-OH to strengthen Asn564 hydrogen bonding.',
        difference:
          'Introduces a 9alpha-chlorine substituent absent on hydrocortisone.',
      },
      beclo_16_methyl: {
        whyItMatters:
          'Blocks mineralocorticoid receptor binding and slows C17-ester hydrolysis.',
        difference:
          'Adds a 16beta-methyl group absent on hydrocortisone.',
      },
      beclo_11_oh: {
        whyItMatters:
          'Inductively activated H-bond donor to GR Asn564.',
      },
    },
  },
  {
    id: 'mometasone_furoate_vs_hydrocortisone',
    drugKeys: ['mometasone_furoate', 'mometasone'],
    prototypeName: 'Hydrocortisone',
    prototypeSmiles: HYDROCORTISONE_SMILES,
    prototypeHighlightSmarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
    derivativeHighlightSmarts: 'C(=O)[CH2]Cl',
    summaryDifference:
      'Combines a C1=C2 dienone, 9alpha-chloro, 16alpha-methyl, C21-chloromethyl ketone, and a lipophilic 17alpha-2-furoate ester to maximize topical GR potency while keeping systemic oral bioavailability <1%.',
    rationalePrototype:
      'Hydrocortisone contains a polar C21-OH and unsubstituted C9/C16 positions, yielding weak topical potency, MR salt retention, and high oral bioavailability.',
    rationaleDerivative:
      'C21-Cl and the 17alpha-2-furoate dramatically raise lipophilicity and GR affinity while blocking C21 conjugation and minimizing GI absorption/systemic exposure (<1% oral F via extensive hepatic CYP3A4 clearance).',
    attributes: [
      { label: 'Topical GR Affinity', value: 'High (C21-Cl + 17alpha-furoate)' },
      { label: 'Oral Bioavailability', value: '<1% (extensive hepatic clearance)' },
      { label: 'MR Salt Retention', value: 'Eliminated (16alpha-Me + C1=C2)' },
      { label: '9alpha-Halogen', value: '9alpha-Cl (inductive 11beta-OH boost)' },
    ],
    moietyContrasts: {
      mome_furoate: {
        whyItMatters:
          'Fills the GR hydrophobic subpocket for high local airway potency and low systemic absorption.',
        difference:
          'Replaces hydrocortisone’s free 17alpha-OH with a planar 2-furoate ester.',
      },
      mome_21_chloro: {
        whyItMatters:
          'Raises lipophilicity and GR affinity while eliminating C21-OH conjugation.',
        difference:
          'Substitutes hydrocortisone’s C21-hydroxyl with a 21-chlorine atom.',
      },
      mome_9_chloro: {
        whyItMatters:
          'Inductively acidifies 11beta-OH for stronger GR Asn564 H-bonding.',
        difference:
          'Adds a 9alpha-chlorine absent in hydrocortisone.',
      },
      mome_16_methyl: {
        whyItMatters:
          'Abolishes mineralocorticoid receptor activation.',
        difference:
          'Adds a 16alpha-methyl substituent absent in hydrocortisone.',
      },
    },
  },
  {
    id: 'ciclesonide_vs_hydrocortisone',
    drugKeys: ['ciclesonide'],
    prototypeName: 'Hydrocortisone',
    prototypeSmiles: HYDROCORTISONE_SMILES,
    prototypeHighlightSmarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
    derivativeHighlightSmarts: 'CC(C)C(=O)OCC(=O)',
    summaryDifference:
      'Pairs a C1=C2 dienone and lipophilic 16alpha,17alpha-cyclohexylmethylene acetal with a C21-isobutyrate prodrug ester cleaved on-site in lung epithelium by CES1 to active des-ciclesonide (~100x GR affinity), reducing oropharyngeal thrush.',
    rationalePrototype:
      'Hydrocortisone is intrinsically active everywhere (including oropharynx and systemic circulation) and lacks high topical lipophilicity or first-pass soft-steroid clearance.',
    rationaleDerivative:
      'Ciclesonide’s C21-isobutyrate masks activity in the mouth/throat (minimizing candidiasis/hoarseness) until pulmonary carboxylesterase 1 activates des-ciclesonide in the lower airways; ~99% plasma protein binding and rapid hepatic clearance keep HPA suppression minimal.',
    attributes: [
      { label: 'Prodrug Activation', value: 'Pulmonary CES1 -> des-ciclesonide' },
      { label: 'Oropharyngeal Thrush', value: 'Reduced (inactive in mouth)' },
      { label: 'Oral Bioavailability', value: '<1% (~99% protein bound)' },
      { label: 'Halogenation', value: 'Non-halogenated cyclic acetal' },
    ],
    moietyContrasts: {
      cicle_acetal: {
        whyItMatters:
          'Drives high lower-airway GR affinity and reversible fatty-acid ester depot formation once C21 is unmasked.',
        difference:
          'Replaces hydrocortisone’s 17alpha-OH with a bulky 16alpha,17alpha-cyclohexylmethylene cyclic acetal.',
      },
      cicle_isobutyrate: {
        whyItMatters:
          'Keeps the drug inactive in the oropharynx and systemic blood until lung CES1 cleaves it to des-ciclesonide (100x GR affinity).',
        difference:
          'Esterifies hydrocortisone’s C21-OH into a lung-selective isobutyrate prodrug.',
      },
      cicle_dienone: {
        whyItMatters:
          'Flattens Ring A for potent GR agonism without mineralocorticoid activity.',
        difference:
          'Adds a C1=C2 double bond to hydrocortisone’s Ring A.',
      },
      cicle_11_oh: {
        whyItMatters:
          'Provides the essential hydrogen-bond donor to GR Asn564.',
      },
    },
  },
  {
    id: 'triamcinolone_acetonide_vs_hydrocortisone',
    drugKeys: ['triamcinolone_acetonide', 'triamcinolone'],
    prototypeName: 'Hydrocortisone',
    prototypeSmiles: HYDROCORTISONE_SMILES,
    prototypeHighlightSmarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
    derivativeHighlightSmarts: 'CC1(C)O[C;R][C;R]O1',
    summaryDifference:
      'Adds a C1–C2 double bond, 9alpha-fluorine, and a lipophilic 16alpha,17alpha-acetonide ketal that masks polar hydroxyls, boosting topical airway/intranasal potency while eliminating mineralocorticoid salt retention.',
    rationalePrototype:
      'Hydrocortisone has low topical potency and 1:1 mineralocorticoid activity; plain triamcinolone (unmasked 16alpha,17alpha-diol) is too polar for strong topical tissue penetration.',
    rationaleDerivative:
      'C1=C2 unsaturation and 9alpha-fluorine strongly elevate GR affinity; cyclizing the 16alpha,17alpha-OH pair into an isopropylidene ketal (acetonide) dramatically boosts topical lipophilicity and receptor occupancy while blocking MR binding.',
    attributes: [
      { label: 'D-Ring Ketal', value: '16alpha,17alpha-Acetonide (lipophilic)' },
      { label: '9alpha-Halogen', value: '9alpha-Fluoro (inductive 11beta-OH boost)' },
      { label: 'MR Salt Retention', value: 'Eliminated (16,17-acetonide + C1=C2)' },
      { label: 'Topical Potency', value: 'High (vs hydrocortisone or free diol)' },
    ],
    moietyContrasts: {
      triam_acetonide: {
        whyItMatters:
          'Masks polar 16alpha,17alpha-OH groups to boost airway/nasal tissue permeation and abolish Na+ retention.',
        difference:
          'Replaces hydrocortisone’s free 17alpha-OH with a cyclic 16alpha,17alpha-isopropylidene ketal.',
      },
      triam_9_fluoro: {
        whyItMatters:
          'Inductively acidifies 11beta-OH to reinforce hydrogen bonding with GR Asn564.',
        difference:
          'Introduces a 9alpha-fluorine atom absent in hydrocortisone.',
      },
      triam_11_oh: {
        whyItMatters:
          'Inductively activated 11beta-OH donating a reinforced H-bond to GR Asn564.',
      },
      triam_dienone: {
        whyItMatters:
          'Planar Delta-1,4-diene-3-one Ring A boosts GR affinity and slows A-ring metabolic reduction.',
        difference:
          'Adds a C1=C2 double bond to hydrocortisone’s Ring A.',
      },
    },
  },

  // =========================================================================
  // Phase 2: ACE Inhibitors vs Captopril
  // =========================================================================
  {
    id: 'ace_inhibitor_vs_captopril',
    drugKeys: ['enalapril', 'lisinopril', 'ramipril'],
    prototypeName: 'Captopril',
    prototypeSmiles: CAPTOPRIL_SMILES,
    prototypeHighlightSmarts: '[SH]',
    derivativeHighlightSmarts: 'NC(CCc1ccccc1)C(=O)',
    summaryDifference:
      'Replaces captopril’s sulfhydryl (-SH) Zn2+-chelating warhead with a carboxylate-derived S1-anchoring phenethyl group, eliminating sulfhydryl-associated rash/dysgeusia and extending half-life for once-daily dosing.',
    rationalePrototype:
      'Captopril uses a reactive -SH thiol for high-affinity Zn2+ coordination, causing disulfide dimerization, food-reduced absorption, rash, and taste disturbances.',
    rationaleDerivative:
      'Carboxylate ACE inhibitors (enalaprilat/lisinopril/ramiprilat) chelate Zn2+ via a central carboxylate and add a hydrophobic phenethyl S1\'/S1 anchor for nanomolar potency without thiol toxicity.',
    attributes: [
      { label: 'Zn2+ Ligand', value: 'Carboxylate (vs Captopril thiol -SH)' },
      { label: 'Thiol Toxicity', value: 'Eliminated (no rash/dysgeusia)' },
      { label: 'Dosing Frequency', value: 'Once daily (vs Captopril BID/TID)' },
    ],
    moietyContrasts: {
      ace_carboxylate: {
        whyItMatters: 'Replaces captopril’s reactive thiol with a central carboxylate Zn2+ ligand, eliminating sulfhydryl rash and dysgeusia.',
        difference: 'Carboxylate Zn2+ ligand replaces captopril’s -SH thiol, avoiding thiol-mediated rash/dysgeusia and extending half-life.',
      },
      ace_ester: {
        whyItMatters: 'Ester prodrug masks the polar carboxylate to boost oral absorption before hepatic CES1 bioactivation.',
        difference: 'Ester prodrug improves oral absorption vs. active captopril (whose absorption is reduced by food).',
      },
      ace_phenethyl: {
        whyItMatters: 'Hydrophobic phenethyl chain fills the ACE S1 pocket to compensate for carboxylate’s weaker Zn2+ affinity vs. thiol.',
        difference: 'Adds an S1-anchoring phenethyl group not present in captopril to achieve nanomolar potency.',
      },
    },
  },

  // =========================================================================
  // Phase 2: ARBs vs Losartan
  // =========================================================================
  {
    id: 'arb_vs_losartan',
    drugKeys: ['valsartan', 'irbesartan', 'candesartan', 'olmesartan', 'telmisartan'],
    prototypeName: 'Losartan',
    prototypeSmiles: LOSARTAN_SMILES,
    prototypeHighlightSmarts: 'c1nnnn1',
    derivativeHighlightSmarts: 'c1ccccc1-c2ccccc2',
    summaryDifference:
      'Optimizes losartan’s biphenyl-tetrazole AT1 antagonist scaffold (replacing or bypassing CYP2C9 alcohol-to-acid bioactivation with direct carboxylate/acyl-sulfonamide or insurmountable heterocyclic binding) for higher affinity and longer duration.',
    rationalePrototype:
      'Losartan is a surmountable prodrug whose 5-hydroxymethylimidazole must be oxidized by CYP2C9 to the active carboxylic acid EXP3174.',
    rationaleDerivative:
      'Newer ARBs either present the active carboxylate directly (valsartan, candesartan/olmesartan after ester hydrolysis, telmisartan) or lock a spiro/benzimidazole core for insurmountable AT1 blockade.',
    attributes: [
      { label: 'Bioactivation', value: 'Direct active acid / ester prodrug (no CYP2C9 bottleneck)' },
      { label: 'AT1 Kinetics', value: 'Insurmountable / high-affinity blockade' },
    ],
    moietyContrasts: {
      arb_tetrazole: {
        whyItMatters: 'Planar acidic tetrazole bioisostere forms a salt bridge with AT1 Arg167 while preserving oral bioavailability.',
        difference: 'Retains or optimizes losartan’s acidic AT1 anchor without requiring CYP2C9 alcohol oxidation.',
      },
      arb_biphenyl: {
        whyItMatters: 'Rigid biphenyl spacer positions the acidic tetrazole/carboxylate and lipophilic heterocyclic core across the AT1 pocket.',
        difference: 'Shared biphenyl scaffold paired with direct active carboxylates or ester prodrugs to bypass CYP2C9 bottleneck.',
      },
      arb_carboxylate: {
        whyItMatters: 'Provides immediate anionic AT1 binding without hepatic CYP2C9 oxidation.',
        difference: 'Directly supplies the active carboxylate that losartan must generate via CYP2C9.',
      },
    },
  },

  // =========================================================================
  // Phase 2: Beta-Blockers vs Propranolol
  // =========================================================================
  {
    id: 'beta_blocker_vs_propranolol',
    drugKeys: ['metoprolol', 'atenolol', 'carvedilol', 'bisoprolol', 'nebivolol'],
    prototypeName: 'Propranolol',
    prototypeSmiles: PROPRANOLOL_SMILES,
    prototypeHighlightSmarts: 'c1ccc2ccccc2c1',
    derivativeHighlightSmarts: 'c1ccccc1OCC(O)CN',
    summaryDifference:
      'Modifies propranolol’s lipophilic, nonselective naphthyloxypropanolamine scaffold with para-substituents (beta-1 cardioselectivity, reduced CNS penetration) or alpha-1-blocking/NO-releasing arylalkylamine extensions.',
    rationalePrototype:
      'Propranolol’s unsubstituted naphthalene ring confers high lipophilicity (CNS nightmares/fatigue) and nonselective beta-1/beta-2 blockade (bronchospasm risk).',
    rationaleDerivative:
      'Para-substituted phenoxypropanolamines (metoprolol, atenolol, bisoprolol) selectively engage beta-1 receptors; carvedilol adds alpha-1 vasodilatory carbazole/methoxyphenoxy arms; nebivolol adds eNOS-activating chroman rings.',
    attributes: [
      { label: 'Receptor Selectivity', value: 'Beta-1 cardioselective or vasodilating (vs nonselective)' },
      { label: 'CNS Penetration', value: 'Reduced for polar para-substituted analogs' },
    ],
    moietyContrasts: {
      bb_para: {
        whyItMatters: 'Para-substitution on the aryloxy ring confers β1-cardioselectivity and lowers bronchospasm risk in asthma/COPD.',
        difference: 'Adds a para-substituent (missing in propranolol’s unsubstituted naphthalene) for β1-selectivity.',
      },
      bb_methoxyethyl: {
        whyItMatters: 'Polar para-methoxyethyl group reduces lipophilicity vs. propranolol, limiting CNS nightmares while conferring β1 selectivity.',
        difference: 'Replaces propranolol’s lipophilic naphthalene with a para-methoxyethylphenyl ring for β1 selectivity.',
      },
      bb_acetamide: {
        whyItMatters: 'Hydrophilic para-acetamide confers β1-selectivity and blocks passive BBB entry.',
        difference: 'Polar para-acetamide eliminates propranolol’s CNS side effects and β2 blockade.',
      },
      bb_carbazole: {
        whyItMatters: 'Bulky carbazole + methoxyphenoxyethyl arm adds α1-adrenergic blockade and antioxidant vasodilation.',
        difference: 'Expands propranolol’s naphthalene into a vasodilating α1/β-blocking scaffold.',
      },
    },
  },

  // =========================================================================
  // Phase 2: Loop Diuretics vs Furosemide
  // =========================================================================
  {
    id: 'loop_diuretic_vs_furosemide',
    drugKeys: ['bumetanide', 'torsemide'],
    prototypeName: 'Furosemide',
    prototypeSmiles: FUROSEMIDE_SMILES,
    prototypeHighlightSmarts: 'NCc1ccco1',
    derivativeHighlightSmarts: 'S(=O)(=O)N',
    summaryDifference:
      'Replaces furosemide’s acid-labile furfurylamine and 5-chloro-sulfamoyl-anthranilic acid with a 3-aminobenzoic acid (bumetanide, ~40x potency) or sulfonylurea-pyridine (torsemide, ~80% oral bioavailability and longer duration).',
    rationalePrototype:
      'Furosemide has erratic oral bioavailability (10–90%) and short 6 h diuresis due to variable GI absorption and rapid renal clearance.',
    rationaleDerivative:
      'Bumetanide’s phenoxy/butylamino substituents boost NKCC2 affinity ~40-fold; torsemide’s pyridyl-sulfonylurea core achieves reliable ~80% oral bioavailability and prolonged 6–8 h diuresis.',
    attributes: [
      { label: 'Oral Bioavailability', value: 'Consistent ~80% (vs Furosemide 10–90%)' },
      { label: 'Relative Potency', value: 'Higher NKCC2 potency (40x for bumetanide)' },
    ],
    moietyContrasts: {
      loop_sulfonamide: {
        whyItMatters: 'Anchors the loop diuretic inside the NKCC2 translocation pore.',
        difference: 'Preserves or replaces furosemide’s C5 sulfonamide (torsemide converts it to a pyridyl-sulfonylurea for ~80% bioavailability).',
      },
      loop_phenoxy: {
        whyItMatters: 'Phenoxy ether at C4 replaces furosemide’s chloro group, boosting NKCC2 potency ~40-fold.',
        difference: 'Replaces furosemide’s 4-chloro substituent with a 4-phenoxy group for ~40x higher potency.',
      },
      loop_sulfonylurea: {
        whyItMatters: 'Pyridyl-sulfonylurea bioisostere delivers predictable ~80% oral absorption and longer 6–8 h duration.',
        difference: 'Replaces furosemide’s carboxylic acid + sulfonamide with a sulfonylurea-pyridine for consistent oral PK.',
      },
    },
  },

  // =========================================================================
  // Phase 2: Statins vs Lovastatin
  // =========================================================================
  {
    id: 'statin_vs_lovastatin',
    drugKeys: ['atorvastatin', 'rosuvastatin', 'simvastatin', 'pravastatin', 'fluvastatin'],
    prototypeName: 'Lovastatin',
    prototypeSmiles: LOVASTATIN_SMILES,
    prototypeHighlightSmarts: 'O=C1CC(O)CC(O1)',
    derivativeHighlightSmarts: 'C(O)CC(O)CC(=O)O',
    summaryDifference:
      'Advances lovastatin’s fungal hexahydronaphthalene lactone prodrug either by adding a 6-OH/dimethylbutyrate (pravastatin/simvastatin) or by replacing the decalin with a planar heteroaromatic ring + 4-fluorophenyl (atorvastatin, rosuvastatin, fluvastatin) for direct active-acid HMG-CoA reductase inhibition.',
    rationalePrototype:
      'Lovastatin is an inactive closed lactone prodrug with a lipophilic decalin ring requiring esterase hydrolysis to the active beta-hydroxy acid.',
    rationaleDerivative:
      'Synthetic Type 2 statins present the active 3,5-dihydroxyheptanoic/heptenoic acid directly and add a 4-fluorophenyl + H-bond acceptors (anilide/sulfonamide) for superior nanomolar potency.',
    attributes: [
      { label: 'Active Form', value: 'Open dihydroxy acid (Type 2) vs Lactone prodrug' },
      { label: 'Auxiliary Grip', value: '4-Fluorophenyl + polar H-bond arm' },
    ],
    moietyContrasts: {
      statin_dihydroxy: {
        whyItMatters: 'Active open 3,5-dihydroxyheptanoate mimics the tetrahedral HMG-CoA intermediate directly without lactone hydrolysis.',
        difference: 'Administered as the active open dihydroxy acid rather than lovastatin’s inactive closed lactone prodrug.',
      },
      statin_fluorophenyl: {
        whyItMatters: '4-Fluorophenyl ring engages a hydrophobic subpocket of HMG-CoA reductase while blocking para-hydroxylation.',
        difference: 'Replaces lovastatin’s natural decalin core with a metabolically blocked 4-fluorophenyl heteroaromatic pharmacophore.',
      },
      statin_sulfonamide: {
        whyItMatters: 'Polar methanesulfonamide confers extreme hydrophilicity, hepatoselective OATP1B1 uptake, and minimal CYP3A4 metabolism.',
        difference: 'Adds a polar sulfonamide grip absent in lovastatin, avoiding CYP3A4 drug-drug interactions.',
      },
    },
  },

  // =========================================================================
  // Phase 2: P2Y12 Inhibitors vs Clopidogrel
  // =========================================================================
  {
    id: 'p2y12_vs_clopidogrel',
    drugKeys: ['prasugrel', 'ticagrelor', 'cangrelor'],
    prototypeName: 'Clopidogrel',
    prototypeSmiles: CLOPIDOGREL_SMILES,
    prototypeHighlightSmarts: 'c1ccsc1',
    derivativeHighlightSmarts: 'N',
    summaryDifference:
      'Overcomes clopidogrel’s two-step CYP2C19-dependent hepatic bioactivation bottleneck (and ~30% poor-metabolizer resistance) via single-step CYP3A4/2B6 activation (prasugrel) or direct reversible non-thienopyridine P2Y12 blockade (ticagrelor, cangrelor).',
    rationalePrototype:
      'Clopidogrel loses ~85% of dose to CES1 esterase inactivation and requires two CYP-mediated steps (especially CYP2C19) to expose its reactive thiol.',
    rationaleDerivative:
      'Prasugrel uses rapid esterase hydrolysis + 1 CYP step for predictable irreversible inhibition; ticagrelor and cangrelor are direct-acting reversible ATP-analog antagonists requiring no bioactivation.',
    attributes: [
      { label: 'CYP2C19 Liability', value: 'Bypassed (no genetic resistance)' },
      { label: 'Reversibility', value: 'Irreversible (prasugrel) / Reversible (ticagrelor, cangrelor)' },
    ],
    moietyContrasts: {
      pras_ester_prodrug: {
        whyItMatters: '2-Acetoxyester undergoes rapid esterase hydrolysis to the thiolactone, bypassing clopidogrel’s ~85% CES1 inactivation.',
        difference: 'Replaces clopidogrel’s vulnerable methyl ester with an activating acetoxyester to bypass CYP2C19 bottlenecks.',
      },
      pras_cyclopropyl: {
        whyItMatters: 'Cyclopropyl ketone shields the adjacent ester from premature CES1 hydrolysis and stabilizes the active thiolactone.',
        difference: 'Adds a sterically protective cyclopropyl ketone not present in clopidogrel.',
      },
      tica_triazolopyrimidine: {
        whyItMatters: 'Triazolopyrimidine core directly mimics ADP/ATP purine binding for reversible allosteric P2Y12 inhibition without hepatic bioactivation.',
        difference: 'Replaces clopidogrel’s thienopyridine prodrug scaffold with a direct-acting reversible ATP-analog heterocycle.',
      },
      tica_cyclopentan: {
        whyItMatters: 'Cyclopentan-triol sugar-mimetic ring shields against glycosidic cleavage while orienting the hydroxyethoxy H-bond donor.',
        difference: 'Replaces ribose-like oxygen with a metabolically stable cyclopentane ring (vs. clopidogrel’s non-nucleoside scaffold).',
      },
      tica_difluorophenyl: {
        whyItMatters: '3,4-Difluorophenyl cyclopropylamine blocks CYP-mediated aromatic hydroxylation and locks receptor complementarity.',
        difference: 'Fluorine-shielded lipophilic anchor replacing clopidogrel’s o-chlorophenyl ring.',
      },
      cang_diphosphonate: {
        whyItMatters: 'Dichloromethylene diphosphonate resists ectonucleotidase breakdown for immediate IV P2Y12 blockade with ultra-fast offset.',
        difference: 'Direct-acting IV ATP analog requiring zero hepatic activation (vs. clopidogrel’s 2-step CYP2C19 prodrug).',
      },
    },
  },

  // =========================================================================
  // Phase 2: DOACs (Factor Xa Inhibitors) vs Rivaroxaban
  // =========================================================================
  {
    id: 'doac_vs_rivaroxaban',
    drugKeys: ['apixaban', 'edoxaban'],
    prototypeName: 'Rivaroxaban',
    prototypeSmiles: RIVAROXABAN_SMILES,
    prototypeHighlightSmarts: 'Clc1ccc(s1)',
    derivativeHighlightSmarts: 'C(=O)N',
    summaryDifference:
      'Modifies rivaroxaban’s chlorothiophene-oxazolidinone-morpholinone Factor Xa scaffold with a pyrazolopyridinone + valerolactam P4 motif (apixaban, minimal renal clearance ~27%) or thiazolopyridine + dimethylamide (edoxaban, P-gp/renal balance) for twice- or once-daily anticoagulation.',
    rationalePrototype:
      'Rivaroxaban relies on a neutral chlorothiophene S1 anchor and morpholinone P4 ring, with ~33% unchanged renal excretion and food-dependent absorption at 15–20 mg.',
    rationaleDerivative:
      'Apixaban replaces chlorothiophene with a neutral p-methoxyphenyl S1 group and valerolactam P4 ring (~27% renal elimination); edoxaban uses a chloropyridine S1 and thiazolopyridine core.',
    attributes: [
      { label: 'Renal Elimination', value: 'Reduced (~27% for apixaban vs ~33% rivaroxaban)' },
      { label: 'S1/P4 Scaffold', value: 'Neutral p-methoxyphenyl/valerolactam or chloropyridine' },
    ],
    moietyContrasts: {
      doac_methoxyphenyl: {
        whyItMatters: 'Neutral p-methoxyphenyl S1 anchor eliminates basic amidine groups for high oral bioavailability.',
        difference: 'Replaces rivaroxaban’s chlorothiophene S1 anchor with a p-methoxyphenyl group (~27% vs. ~33% renal clearance).',
      },
      doac_lactam: {
        whyItMatters: 'Valerolactam P4 ring engages the Factor Xa S4 aromatic box via hydrophobic/dipole contacts.',
        difference: 'Substitutes valerolactam for rivaroxaban’s morpholinone P4 ring, lowering renal elimination.',
      },
      doac_chloropyridine: {
        whyItMatters: 'Chloropyridine S1 warhead anchors into the Factor Xa S1 pocket without a basic benzamidine.',
        difference: 'Replaces rivaroxaban’s chlorothiophene with a chloropyridine S1 motif.',
      },
    },
  },

  // =========================================================================
  // Phase 2: Dihydropyridine CCBs vs Nifedipine
  // =========================================================================
  {
    id: 'amlodipine_vs_nifedipine',
    drugKeys: ['amlodipine'],
    prototypeName: 'Nifedipine',
    prototypeSmiles: NIFEDIPINE_SMILES,
    prototypeHighlightSmarts: 'c1ccccc1[N+](=O)[O-]',
    derivativeHighlightSmarts: 'COCCN',
    summaryDifference:
      'Replaces nifedipine’s 2-nitrophenyl with 2-chlorophenyl and appends a basic 2-aminoethoxymethyl side chain at C2, creating a protonated membrane anchor that extends t1/2 from ~2 h to 30–50 h without reflex tachycardia.',
    rationalePrototype:
      'Nifedipine is a symmetric, neutral 1,4-DHP with rapid absorption/clearance (t1/2 ~2 h), causing sharp BP drops and baroreceptor-mediated reflex tachycardia.',
    rationaleDerivative:
      'Amlodipine’s protonated primary amine (pKa ~8.6) binds negatively charged membrane phospholipids near Cav1.2, yielding slow onset, 30–50 h half-life, and once-daily smooth vasodilation.',
    attributes: [
      { label: 'Half-Life', value: '30–50 h (vs ~2 h nifedipine)' },
      { label: 'C2 Side Chain', value: 'Basic 2-aminoethoxymethyl (pKa ~8.6)' },
    ],
    moietyContrasts: {
      amlo_chlorophenyl: {
        whyItMatters: 'Ortho-chloro substituent locks the C4 phenyl ring perpendicular to the 1,4-DHP plane for optimal Cav1.2 binding.',
        difference: 'Replaces nifedipine’s photolabile o-nitrophenyl group with a photostable o-chlorophenyl ring.',
      },
      amlo_aminoethoxy: {
        whyItMatters: 'Protonated primary amine forms an electrostatic anchor with membrane phospholipids for ultra-slow offset.',
        difference: 'Replaces nifedipine’s neutral C2 methyl group with a basic 2-aminoethoxymethyl chain.',
      },
      amlo_dihydropyridine: {
        whyItMatters: 'Unsubstituted N1-H 1,4-DHP ring preserves the essential Cav1.2 hydrogen-bond donor.',
      },
    },
  },
  {
    id: 'clevidipine_vs_nifedipine',
    drugKeys: ['clevidipine'],
    prototypeName: 'Nifedipine',
    prototypeSmiles: NIFEDIPINE_SMILES,
    prototypeHighlightSmarts: 'C(=O)OC',
    derivativeHighlightSmarts: 'CCCC(=O)OCOC(=O)',
    summaryDifference:
      'Replaces nifedipine’s stable C3 methyl ester with an esterase-labile butyryloxymethyl double ester and uses a 2,3-dichlorophenyl ring, yielding an ultra-short IV t1/2 of ~1 minute.',
    rationalePrototype:
      'Nifedipine relies on hepatic CYP3A4 oxidation to dehydronifedipine (t1/2 ~2 h), preventing minute-to-minute IV titration.',
    rationaleDerivative:
      'Clevidipine’s acyloxymethyl ester is rapidly hydrolyzed by blood/tissue esterases to an inactive carboxylic acid, enabling organ-independent clearance in ~1 min.',
    attributes: [
      { label: 'Half-Life', value: '~1 min IV (plasma esterase cleavage)' },
      { label: 'Metabolism', value: 'Organ-independent blood esterases (vs CYP3A4)' },
    ],
    moietyContrasts: {
      clev_butyryloxymethyl: {
        whyItMatters: 'Remote double ester undergoes rapid plasma esterase hydrolysis to the inactive C3 carboxylate.',
        difference: 'Replaces nifedipine’s stable C3 methyl ester with an ultra-labile butyryloxymethyl soft-drug ester.',
      },
      clev_dichlorophenyl: {
        whyItMatters: '2,3-Dichlorophenyl locks the perpendicular conformer and boosts vascular Cav1.2 potency.',
        difference: 'Replaces nifedipine’s 2-nitrophenyl with a photostable 2,3-dichlorophenyl ring.',
      },
      clev_5methyl_ester: {
        whyItMatters: 'Retains the C5 methyl ester required for asymmetric DHP potency.',
      },
    },
  },
  {
    id: 'felodipine_vs_nifedipine',
    drugKeys: ['felodipine'],
    prototypeName: 'Nifedipine',
    prototypeSmiles: NIFEDIPINE_SMILES,
    prototypeHighlightSmarts: 'c1ccccc1[N+](=O)[O-]',
    derivativeHighlightSmarts: 'Clc1cccc(Cl)c1',
    summaryDifference:
      'Swaps nifedipine’s 2-nitrophenyl for 2,3-dichlorophenyl and introduces ester asymmetry (C3 methyl / C5 ethyl), increasing vascular-to-cardiac selectivity (~100:1) and eliminating photolability.',
    rationalePrototype:
      'Nifedipine’s symmetric dimethyl esters and 2-nitrophenyl ring give lower vascular selectivity (~10:1) and light sensitivity.',
    rationaleDerivative:
      'Felodipine’s asymmetric C3-methyl/C5-ethyl esters and 2,3-dichlorophenyl ring enhance arterial Cav1.2 selectivity and lipophilicity.',
    attributes: [
      { label: 'Vascular Selectivity', value: '~100:1 arterial vs cardiac (vs ~10:1 nifedipine)' },
      { label: 'Photostability', value: 'Photostable 2,3-dichlorophenyl' },
    ],
    moietyContrasts: {
      felo_dichlorophenyl: {
        whyItMatters: 'Locks the C4 aryl ring perpendicular to the 1,4-DHP boat conformation for high Cav1.2 affinity.',
        difference: 'Replaces nifedipine’s photolabile 2-nitrophenyl with a photostable 2,3-dichlorophenyl.',
      },
      felo_ester_ethyl: {
        whyItMatters: 'Asymmetric C5 ethyl ester engages a hydrophobic subpocket to drive ~100:1 vascular selectivity.',
        difference: 'Breaks nifedipine’s symmetric 3,5-dimethyl ester pattern with a bulkier C5 ethyl ester.',
      },
      felo_ester_methyl: {
        whyItMatters: 'Preserves the compact C3 methyl ester for optimal Cav1.2 channel fit.',
      },
    },
  },
  {
    id: 'nicardipine_vs_nifedipine',
    drugKeys: ['nicardipine'],
    prototypeName: 'Nifedipine',
    prototypeSmiles: NIFEDIPINE_SMILES,
    prototypeHighlightSmarts: 'C(=O)OC',
    derivativeHighlightSmarts: 'OCCN(C)Cc1ccccc1',
    summaryDifference:
      'Shifts the nitro group to meta (3-nitrophenyl) and replaces one methyl ester with a basic N-methyl-N-benzylaminoethyl ester, enabling water-soluble IV salt formulation and higher vascular selectivity.',
    rationalePrototype:
      'Nifedipine lacks an ionizable amine, making it poorly water-soluble and unsuitable for stable aqueous IV infusion.',
    rationaleDerivative:
      'Nicardipine’s tertiary amine forms a water-soluble HCl salt for titratable IV antihypertensive therapy while preserving potent arterial vasodilation.',
    attributes: [
      { label: 'Formulation', value: 'Water-soluble IV HCl salt (ionizable amine)' },
      { label: 'Aryl Pattern', value: '3-Nitrophenyl (vs 2-nitrophenyl)' },
    ],
    moietyContrasts: {
      nicar_methyl_n_benzylaminoethyl: {
        whyItMatters: 'Provides an ionizable tertiary amine for IV aqueous solubility and enhanced vascular selectivity.',
        difference: 'Replaces nifedipine’s C3 methyl ester with an N-methyl-N-benzylaminoethyl ester.',
      },
      nicar_3_nitrophenyl: {
        whyItMatters: 'Meta-nitro substituent maintains electron-withdrawing resonance and perpendicular steric lock.',
        difference: 'Shifts nifedipine’s ortho-nitro group to the meta (C3) position.',
      },
      nicar_tertiary_amine: {
        whyItMatters: 'Protonates to form a water-soluble IV salt.',
      },
    },
  },
  {
    id: 'nimodipine_vs_nifedipine',
    drugKeys: ['nimodipine'],
    prototypeName: 'Nifedipine',
    prototypeSmiles: NIFEDIPINE_SMILES,
    prototypeHighlightSmarts: 'C(=O)OC',
    derivativeHighlightSmarts: 'COCCOC(=O)',
    summaryDifference:
      'Replaces nifedipine’s 3,5-dimethyl esters with asymmetric 2-methoxyethyl and isopropyl esters plus a 3-nitrophenyl ring, boosting lipophilicity and BBB penetration for cerebral vasospasm.',
    rationalePrototype:
      'Nifedipine’s lower lipophilicity and peripheral vasodilation limit selective cerebral arterial targeting.',
    rationaleDerivative:
      'Nimodipine’s isopropyl and 2-methoxyethyl esters optimize blood-brain barrier permeability to prevent post-SAH cerebral vasospasm.',
    attributes: [
      { label: 'CNS Penetration', value: 'High BBB permeability (cerebral arteries)' },
      { label: 'Ester Asymmetry', value: '2-Methoxyethyl + isopropyl esters' },
    ],
    moietyContrasts: {
      nimo_methoxyethyl: {
        whyItMatters: 'Balances lipophilicity and polarity for rapid blood-brain barrier transit.',
        difference: 'Replaces nifedipine’s C3 methyl ester with a 2-methoxyethyl ester.',
      },
      nimo_isopropyl: {
        whyItMatters: 'Branched C5 isopropyl ester increases lipophilicity and cerebral arterial selectivity.',
        difference: 'Replaces nifedipine’s C5 methyl ester with a bulkier isopropyl ester.',
      },
      nimo_nitrophenyl: {
        whyItMatters: '3-Nitrophenyl preserves the perpendicular DHP conformation.',
        difference: 'Shifts nifedipine’s 2-nitro group to the 3-position.',
      },
    },
  },
  {
    id: 'isradipine_vs_nifedipine',
    drugKeys: ['isradipine'],
    prototypeName: 'Nifedipine',
    prototypeSmiles: NIFEDIPINE_SMILES,
    prototypeHighlightSmarts: 'c1ccccc1[N+](=O)[O-]',
    derivativeHighlightSmarts: 'c1ccc2nonc2c1',
    summaryDifference:
      'Replaces nifedipine’s 2-nitrophenyl with a bicyclic benzofurazan (2,1,3-benzoxadiazole) ring and adds an asymmetric C5 isopropyl ester, yielding high vascular Cav1.2 potency and photostability.',
    rationalePrototype:
      'Nifedipine’s 2-nitrophenyl ring is photolabile and forms symmetric dimethyl esters with lower arterial selectivity.',
    rationaleDerivative:
      'Isradipine’s electron-withdrawing benzofurazan bioisostere mimics the o-nitrophenyl dipole without nitro phototoxicity, paired with a C5 isopropyl ester.',
    attributes: [
      { label: 'Aryl Bioisostere', value: 'Benzofurazan (photostable EWG)' },
      { label: 'Ester Asymmetry', value: 'C3 methyl / C5 isopropyl' },
    ],
    moietyContrasts: {
      isra_benzofurazan: {
        whyItMatters: 'Bicyclic benzofurazan acts as a rigid, photostable electron-withdrawing bioisostere of 2-nitrophenyl.',
        difference: 'Replaces nifedipine’s photolabile 2-nitrophenyl ring with a 2,1,3-benzoxadiazole.',
      },
      isra_isopropyl_ester: {
        whyItMatters: 'Asymmetric C5 isopropyl ester enhances vascular Cav1.2 selectivity.',
        difference: 'Replaces nifedipine’s C5 methyl ester with an isopropyl ester.',
      },
      isra_1_4_dihydropyridine: {
        whyItMatters: 'Retains the essential unsubstituted N1-H 1,4-DHP pharmacophore.',
      },
    },
  },

  // =========================================================================
  // Phase 2: Renal Agents vs AVP & Hydrochlorothiazide
  // =========================================================================
  {
    id: 'desmopressin_vs_avp',
    drugKeys: ['desmopressin', 'ddavp'],
    prototypeName: 'Arginine Vasopressin (AVP)',
    prototypeSmiles: AVP_SMILES,
    prototypeHighlightSmarts: 'NC(CCCN=C(N)N)C(=O)',
    derivativeHighlightSmarts: 'SCC(=O)N',
    summaryDifference:
      'Removes the N-terminal Cys1 primary amine (1-deamino) and inverts L-Arg8 to D-Arg8, eliminating aminopeptidase cleavage and V1a vasoconstriction for ~10–12 h V2-selective antidiuresis.',
    rationalePrototype:
      'Endogenous AVP has a free Cys1 N-terminal amine cleaved by aminopeptidases (t1/2 ~10–20 min) and L-Arg8 that potently activates V1a pressor receptors.',
    rationaleDerivative:
      'Desmopressin’s 1-deamino-Cys1 blocks N-terminal aminopeptidase degradation, while D-Arg8 abolishes V1a pressor affinity (>2000:1 V2:V1a selectivity).',
    attributes: [
      { label: 'V2:V1a Selectivity', value: '>2000:1 (vs 1:1 endogenous AVP)' },
      { label: 'Duration', value: '8–12 h (aminopeptidase resistant)' },
    ],
    moietyContrasts: {
      ddavp_deamino: {
        whyItMatters: 'Eliminating the N-terminal NH2 blocks aminopeptidase cleavage and increases V2 potency.',
        difference: 'Replaces AVP’s Cys1 primary amine with a deamino-mercaptopropionyl (Mpr1) cap.',
      },
      ddavp_d_arginine: {
        whyItMatters: 'Inverting L-Arg8 to D-Arg8 selectively preserves V2 receptor activation while abolishing V1a vasoconstriction.',
        difference: 'Replaces AVP’s endogenous L-Arg8 with the unnatural D-Arg8 enantiomer.',
      },
      ddavp_disulfide: {
        whyItMatters: 'Maintains the cyclic 20-membered pressinoic ring conformation required for V2 binding.',
      },
    },
  },
  {
    id: 'chlorthalidone_vs_hctz',
    drugKeys: ['chlorthalidone'],
    prototypeName: 'Hydrochlorothiazide',
    prototypeSmiles: HCTZ_SMILES,
    prototypeHighlightSmarts: 'c1ccc2c(c1)[SX4](=[OX1])(=[OX1])[#7]~[#6]~[#7]2',
    derivativeHighlightSmarts: 'O=C1NC(O)(c2ccccc21)c1ccccc1',
    summaryDifference:
      'Replaces hydrochlorothiazide’s benzothiadiazine-1,1-dioxide ring with a phthalimidine (isoindolin-1-one) scaffold while retaining the ortho-chlorobenzenesulfonamide pharmacophore, extending t1/2 to 40–60 h via RBC carbonic anhydrase sequestration.',
    rationalePrototype:
      'Hydrochlorothiazide contains a 1,2,4-benzothiadiazine-1,1-dioxide core with shorter half-life (6–15 h) and lower potency per mg.',
    rationaleDerivative:
      'Chlorthalidone’s thiazide-like isoindolinone core binds erythrocyte carbonic anhydrase tightly as a slow-release depot, delivering 40–60 h NCC blockade.',
    attributes: [
      { label: 'Half-Life', value: '40–60 h (vs 6–15 h HCTZ)' },
      { label: 'Scaffold', value: 'Thiazide-like isoindolin-1-one (no benzothiadiazine)' },
    ],
    moietyContrasts: {
      ctd_isoindoline: {
        whyItMatters: 'Hemiaminal isoindolin-1-one ring confers high RBC carbonic anhydrase binding and 40–60 h duration.',
        difference: 'Replaces HCTZ’s benzothiadiazine-1,1-dioxide ring with a thiazide-like phthalimidine.',
      },
      ctd_sulfamoyl: {
        whyItMatters: 'Retains the unsubstituted sulfonamide (-SO2NH2) mandatory for NCC symporter inhibition.',
      },
      ctd_chloro: {
        whyItMatters: 'Retains the ortho-chloro electron-withdrawing group that boosts sulfonamide acidity and diuretic efficacy.',
      },
    },
  },

  // =========================================================================
  // Exam 4: Corticoids vs Hydrocortisone & Spironolactone
  // =========================================================================
  {
    id: 'prednisolone_vs_hydrocortisone',
    drugKeys: ['prednisolone'],
    prototypeName: 'Hydrocortisone',
    prototypeSmiles: HYDROCORTISONE_SMILES,
    prototypeHighlightSmarts: 'O=C1CCC([CH3])C=C1',
    derivativeHighlightSmarts: 'O=C1C=CC2(C)C(=C1)CCC1C2',
    summaryDifference:
      'Introduces a C1=C2 double bond (Delta-1,4-dien-3-one) in Ring A of hydrocortisone, flattening Ring A to boost glucocorticoid potency 4x while halving mineralocorticoid salt retention.',
    rationalePrototype:
      'Hydrocortisone (cortisol) has a single Delta-4-3-ketone in Ring A with balanced 1:1 GR:MR activity and significant Na+/water retention.',
    rationaleDerivative:
      'Prednisolone’s Delta-1,4-dien-3-one flattens Ring A for tighter GR Arg611/Gln570 engagement (4x GR potency) and slows 5-beta-reductase clearance.',
    attributes: [
      { label: 'GR:MR Ratio', value: '4:0.8 (vs 1:1 hydrocortisone)' },
      { label: 'Ring A', value: 'Delta-1,4-dien-3-one (C1=C2 unsaturation)' },
    ],
    moietyContrasts: {
      predl_dienone: {
        whyItMatters: 'Flattens Ring A to increase GR affinity 4-fold and reduce MR-mediated sodium retention.',
        difference: 'Adds a C1=C2 double bond to hydrocortisone’s Delta-4-3-ketone Ring A.',
      },
      predl_17_oh: {
        whyItMatters: 'Retains the 17alpha-OH contact required for glucocorticoid receptor selectivity.',
      },
      predl_c21_ketol: {
        whyItMatters: 'Retains the C21-OH/C20-ketone side chain for GR activation.',
      },
    },
  },
  {
    id: 'dexamethasone_vs_hydrocortisone',
    drugKeys: ['dexamethasone'],
    prototypeName: 'Hydrocortisone',
    prototypeSmiles: HYDROCORTISONE_SMILES,
    prototypeHighlightSmarts: 'O=C1CCC([CH3])C=C1',
    derivativeHighlightSmarts: 'F[C@]12[C@H](O)C[C@@]3(C)[C@H](CC[C@]3(O)C(=O)CO)[C@@H]1CCC1=CC(=O)C=C[C@]21C',
    summaryDifference:
      'Combines a Delta-1,4-dien-3-one Ring A, a 9alpha-fluoro electron-withdrawing group, and a 16alpha-methyl steric shield, boosting GR potency ~25–30x while completely abolishing mineralocorticoid activity.',
    rationalePrototype:
      'Hydrocortisone has 1x GR potency, short half-life (~8–12 h), and equal 1x MR salt-retaining activity.',
    rationaleDerivative:
      '9alpha-F acidifies the 11beta-OH H-bond donor (25x potency) and blocks 11beta-HSD2 inactivation, while 16alpha-methyl sterically excludes MR binding (0 salt retention).',
    attributes: [
      { label: 'GR:MR Ratio', value: '25–30 : 0 (zero salt retention)' },
      { label: 'Duration', value: '36–72 h long-acting' },
    ],
    moietyContrasts: {
      dex_9_fluoro: {
        whyItMatters: 'Inductively acidifies 11beta-OH for stronger Asn564 H-bonding and blocks 11beta-HSD2 oxidation.',
        difference: 'Adds a 9alpha-fluoro atom absent in hydrocortisone.',
      },
      dex_16_methyl: {
        whyItMatters: 'Sterically clashes with the mineralocorticoid receptor pocket, eliminating Na+ retention.',
        difference: 'Adds a 16alpha-methyl shield absent in hydrocortisone.',
      },
      dex_dienone: {
        whyItMatters: 'C1=C2 unsaturation flattens Ring A for enhanced GR potency.',
        difference: 'Upgrades hydrocortisone’s Delta-4-enone to a Delta-1,4-dienone.',
      },
      dex_11_oh: {
        whyItMatters: 'Acidified by the adjacent 9alpha-F into a super-potent GR Asn564 H-bond donor.',
      },
    },
  },
  {
    id: 'fludrocortisone_vs_hydrocortisone',
    drugKeys: ['fludrocortisone'],
    prototypeName: 'Hydrocortisone',
    prototypeSmiles: HYDROCORTISONE_SMILES,
    prototypeHighlightSmarts: 'O=C1CCC([CH3])C=C1',
    derivativeHighlightSmarts: 'F',
    summaryDifference:
      'Adds a single 9alpha-fluoro substituent to hydrocortisone without a 16-methyl shield, amplifying mineralocorticoid potency ~125–250x while protecting the 11beta-OH from renal 11beta-HSD2 inactivation.',
    rationalePrototype:
      'Hydrocortisone is rapidly oxidized at 11beta-OH by renal 11beta-HSD2 into inactive cortisone, preventing strong systemic mineralocorticoid action.',
    rationaleDerivative:
      'Fludrocortisone’s 9alpha-F electronically blocks 11beta-HSD2 oxidation and stabilizes the active 11beta-OH conformation, making it the oral MR replacement of choice.',
    attributes: [
      { label: 'MR Potency', value: '125–250x hydrocortisone' },
      { label: 'Key Modification', value: '9alpha-Fluoro (blocks 11beta-HSD2)' },
    ],
    moietyContrasts: {
      hydro_enone: {
        whyItMatters: 'Retains hydrocortisone’s Delta-4-3-ketone Ring A, which fits the MR pocket with high affinity.',
      },
      hydro_17_oh: {
        whyItMatters: 'Combined with the 9alpha-fluoro group, preserves oral bioavailability and 10x GR activity.',
      },
      hydro_c21_ketol: {
        whyItMatters: 'Retains the C21-OH/20-ketone side chain required for MR activation.',
      },
    },
  },
  {
    id: 'eplerenone_vs_spironolactone',
    drugKeys: ['eplerenone'],
    prototypeName: 'Spironolactone',
    prototypeSmiles: SPIRONOLACTONE_SMILES,
    prototypeHighlightSmarts: 'CC(=O)S',
    derivativeHighlightSmarts: 'COC(=O)[C@H]1CC2=CC(=O)CC[C@]2(C)[C@H]3[C@H]1[C@@H]4[C@H]([C@]35CCC(=O)O5)[C@]6([C@@H]4O6)C',
    summaryDifference:
      'Replaces spironolactone’s 7alpha-acetylthio group with a 7alpha-methoxycarbonyl ester and adds a 9,11alpha-epoxy bridge, eliminating off-target androgen/progesterone receptor cross-reactivity (gynecomastia).',
    rationalePrototype:
      'Spironolactone’s 7alpha-thioacetate yields active metabolites (canrenone) that cross-react with AR and PR, causing gynecomastia and menstrual irregularities.',
    rationaleDerivative:
      'Eplerenone’s 9,11alpha-epoxide and 7alpha-methyl ester sterically clash with AR/PR while preserving selective MR antagonism.',
    attributes: [
      { label: 'MR Selectivity', value: 'High (minimal gynecomastia vs spironolactone)' },
      { label: 'Key Modifications', value: '9,11alpha-epoxide + 7alpha-COOCH3' },
    ],
    moietyContrasts: {
      epl_epoxy: {
        whyItMatters: '9,11alpha-epoxy bridge introduces steric bulk that blocks off-target androgen/progesterone receptor binding.',
        difference: 'Adds a 9,11alpha-epoxide absent in spironolactone.',
      },
      epl_methoxycarbonyl: {
        whyItMatters: '7alpha-methyl ester replaces the reactive 7alpha-thioacetate, preventing thiol metabolite toxicity.',
        difference: 'Replaces spironolactone’s 7alpha-SCOCH3 group with a 7alpha-COOCH3 ester.',
      },
      epl_spirolactone: {
        whyItMatters: 'Retains the 17-spirolactone ring that prevents MR helix-12 agonist folding.',
      },
    },
  },
  {
    id: 'finerenone_vs_spironolactone',
    drugKeys: ['finerenone'],
    prototypeName: 'Spironolactone',
    prototypeSmiles: SPIRONOLACTONE_SMILES,
    prototypeHighlightSmarts: '[CX4]1(CCC(=O)O1)',
    derivativeHighlightSmarts: 'C#N',
    summaryDifference:
      'Replaces spironolactone’s tetracyclic steroid core with a nonsteroidal 1,4-dihydronaphthyridine scaffold, achieving >500-fold MR selectivity over AR/PR/GR and balanced heart-kidney distribution.',
    rationalePrototype:
      'Spironolactone’s steroidal framework intrinsically cross-reacts with androgen and progesterone receptors and causes hyperkalemia.',
    rationaleDerivative:
      'Finerenone’s bulky nonsteroidal dihydronaphthyridine acts as a passive MR antagonist with >500x selectivity over other steroid receptors and lower hyperkalemia risk.',
    attributes: [
      { label: 'Scaffold', value: 'Nonsteroidal 1,4-dihydronaphthyridine' },
      { label: 'Selectivity', value: '>500x MR over AR/PR/GR (no gynecomastia)' },
    ],
    moietyContrasts: {
      fin_dihydronaphthyridine: {
        whyItMatters: 'Nonsteroidal planar-twisted core abolishes AR/PR/GR cross-reactivity while antagonizing MR.',
        difference: 'Completely replaces spironolactone’s tetracyclic steroid nucleus.',
      },
      fin_cyano: {
        whyItMatters: '4-Cyano-2-methoxyphenyl ring projects out of the pocket to block MR helix-12 agonist closure.',
        difference: 'Replaces the steroidal 17-spirolactone steric clash with a nonsteroidal aryl nitrile.',
      },
      fin_carboxamide: {
        whyItMatters: '3-Carboxamide forms key H-bonds in the MR ligand-binding pocket.',
      },
      fin_ethoxy: {
        whyItMatters: '5-Ethoxy substituent tunes lipophilicity and balanced cardiac/renal tissue distribution.',
      },
    },
  },

  // =========================================================================
  // Exam 4: HPG / Gonadal Agents vs Estradiol & Testosterone
  // =========================================================================
  {
    id: 'ethinyl_estradiol_vs_estradiol',
    drugKeys: ['ethinyl_estradiol'],
    prototypeName: 'Estradiol',
    prototypeSmiles: ESTRADIOL_SMILES,
    prototypeHighlightSmarts: 'C[C@]12CC[C@@H]3[C@H]([C@@H]1CC[C@@H]2O)CCC4=C3C=CC(=C4)O',
    derivativeHighlightSmarts: 'C#C',
    summaryDifference:
      'Appends a 17alpha-ethinyl (-C≡CH) substituent to estradiol, sterically blocking 17beta-HSD2 oxidation at C17-OH to unlock high oral bioavailability and prolonged ER agonism.',
    rationalePrototype:
      'Endogenous 17beta-estradiol undergoes rapid first-pass hepatic 17beta-HSD2 oxidation to weak estrone (E1), giving <5% oral bioavailability.',
    rationaleDerivative:
      'Ethinyl estradiol’s 17alpha-ethinyl group converts the secondary C17-OH into a non-oxidizable tertiary alcohol, preserving potent oral ER agonism.',
    attributes: [
      { label: 'Oral Bioavailability', value: '~40–50% (vs <5% estradiol)' },
      { label: 'Key Modification', value: '17alpha-Ethinyl (blocks 17beta-HSD2)' },
    ],
    moietyContrasts: {
      ee_ethinyl: {
        whyItMatters: 'Sterically blocks 17beta-HSD2 oxidation of C17-OH to estrone, enabling oral contraceptive efficacy.',
        difference: 'Adds a 17alpha-ethinyl (-C≡CH) group absent in endogenous estradiol.',
      },
      ee_hydroxyl: {
        whyItMatters: 'Tertiary 17beta-OH retains His524 H-bonding in ER without metabolic oxidation.',
      },
      ee_phenolic: {
        whyItMatters: 'Retains estradiol’s essential 3-phenolic OH for Glu353/Arg394 ER anchoring.',
      },
    },
  },
  {
    id: 'tamoxifen_vs_estradiol',
    drugKeys: ['tamoxifen'],
    prototypeName: 'Estradiol',
    prototypeSmiles: ESTRADIOL_SMILES,
    prototypeHighlightSmarts: 'c1ccccc1O',
    derivativeHighlightSmarts: 'CN(C)CCOc1ccccc1',
    summaryDifference:
      'Replaces estradiol’s steroid core with a nonsteroidal triphenylethylene scaffold carrying a bulky basic dimethylaminoethoxy side chain that displaces ER helix 12 (tissue-selective SERM antagonism in breast).',
    rationalePrototype:
      'Estradiol’s compact steroid core allows ER helix 12 to fold shut over the ligand pocket, recruiting coactivators in all ER+ tissues.',
    rationaleDerivative:
      'Tamoxifen (bioactivated via CYP2D6 to 4-hydroxytamoxifen/endoxifen) projects its basic side chain against Asp351, forcing helix 12 into an antagonist conformation in breast tissue.',
    attributes: [
      { label: 'Class', value: 'Nonsteroidal SERM (breast antagonist / bone & uterus agonist)' },
      { label: 'Bioactivation', value: 'CYP2D6 4-hydroxylation to endoxifen' },
    ],
    moietyContrasts: {
      tam_triphenylethylene: {
        whyItMatters: 'Nonsteroidal stilbene-like core mimics estradiol’s 3-OH/17-OH pharmacophore distance after CYP2D6 4-hydroxylation.',
        difference: 'Replaces estradiol’s tetracyclic steroid core with a triphenylethylene scaffold.',
      },
      tam_dimethylaminoethoxy: {
        whyItMatters: 'Basic side chain protrudes from the ER pocket to prevent helix-12 closure in breast tissue.',
        difference: 'Adds a bulky basic side chain absent in estradiol.',
      },
    },
  },
  {
    id: 'raloxifene_vs_estradiol',
    drugKeys: ['raloxifene'],
    prototypeName: 'Estradiol',
    prototypeSmiles: ESTRADIOL_SMILES,
    prototypeHighlightSmarts: 'c1ccccc1O',
    derivativeHighlightSmarts: 'O=C(c1ccc(OCCN2CCCCC2)cc1)',
    summaryDifference:
      'Uses a rigid benzothiophene SERM core with two phenolic OHs (no CYP2D6 activation needed) and a piperidinoethoxy side chain that blocks ER helix-12 closure in both breast and uterus while sparing bone.',
    rationalePrototype:
      'Estradiol activates ER agonism in breast, uterus, and bone indiscriminately.',
    rationaleDerivative:
      'Raloxifene’s piperidinoethoxy tail directly neutralizes ER Asp351 and prevents helix-12 coactivator recruitment in both breast and endometrium.',
    attributes: [
      { label: 'Endometrial Profile', value: 'Antagonist in breast AND uterus (bone agonist)' },
      { label: 'Scaffold', value: 'Benzothiophene + piperidinoethoxy tail' },
    ],
    moietyContrasts: {
      ral_benzothiophene: {
        whyItMatters: 'Provides pre-formed phenolic H-bond anchors mimicking estradiol’s 3-OH and 17beta-OH without CYP2D6 activation.',
        difference: 'Replaces estradiol’s steroid nucleus with a nonsteroidal benzothiophene.',
      },
      ral_piperidine: {
        whyItMatters: 'Basic piperidinoethoxy chain projects outward to sterically block helix-12 agonist folding.',
        difference: 'Adds an Asp351-anchoring basic tail absent in estradiol.',
      },
      ral_phenolic: {
        whyItMatters: 'Retains phenolic OH groups for high-affinity ER pocket anchoring.',
      },
    },
  },
  {
    id: 'finasteride_vs_testosterone',
    drugKeys: ['finasteride'],
    prototypeName: 'Testosterone',
    prototypeSmiles: TESTOSTERONE_SMILES,
    prototypeHighlightSmarts: 'O=C1CC[C]C=C1',
    derivativeHighlightSmarts: 'O=C1C=CC2(C)N1',
    summaryDifference:
      'Replaces testosterone’s Ring A C4 carbon with a 4-aza lactam (Delta-1-4-aza-3-one) and swaps C17-OH for a bulky 17beta-tert-butyl carboxamide, turning an androgen substrate into a mechanism-based Type II 5alpha-reductase inhibitor.',
    rationalePrototype:
      'Testosterone’s Ring A Delta-4-3-ketone is reduced by 5alpha-reductase (using NADPH) into the more potent androgen DHT.',
    rationaleDerivative:
      'Finasteride’s 4-aza lactam mimics the transition-state enolate and forms a tight covalent NADP-dihydrofinasteride adduct that irreversibly inactivates 5alpha-reductase.',
    attributes: [
      { label: 'Target', value: 'Type II 5alpha-reductase inhibitor (blocks DHT)' },
      { label: 'Key Modifications', value: '4-Aza Ring A lactam + 17beta-tBu-CONH' },
    ],
    moietyContrasts: {
      finast_aza_lactam: {
        whyItMatters: '4-Aza lactam + Delta-1-ene forms a tightly bound NADP-adduct in the 5alpha-reductase active site.',
        difference: 'Replaces testosterone’s Ring A C4 carbon with a 4-aza lactam nitrogen.',
      },
      finast_1_2_ene: {
        whyItMatters: 'C1=C2 double bond acts as the electrophilic hydride acceptor for NADPH adduct formation.',
        difference: 'Shifts testosterone’s Delta-4 double bond to the Delta-1 position.',
      },
      finast_tert_butyl_carboxamide: {
        whyItMatters: '17beta-tert-butyl carboxamide blocks androgen receptor agonism and increases 5alpha-reductase affinity.',
        difference: 'Replaces testosterone’s 17beta-OH with a bulky lipophilic carboxamide.',
      },
    },
  },
  {
    id: 'bicalutamide_vs_testosterone',
    drugKeys: ['bicalutamide'],
    prototypeName: 'Testosterone',
    prototypeSmiles: TESTOSTERONE_SMILES,
    prototypeHighlightSmarts: 'C[C@]12CC[C@@H]3[C@H]([C@@H]1CC[C@@H]2O)CCC4=CC(=O)CC[C@]34C',
    derivativeHighlightSmarts: 'N#Cc1ccc(NC(=O))cc1C(F)(F)F',
    summaryDifference:
      'Replaces testosterone’s tetracyclic steroid scaffold with a nonsteroidal 4-cyano-3-(trifluoromethyl)anilide linked to a bulky 4-fluorophenylsulfonyl arm, competitively antagonizing the androgen receptor without steroidal agonist activity.',
    rationalePrototype:
      'Testosterone and DHT bind the AR ligand-binding pocket compactly, stabilizing helix 12 in the coactivator-recruiting agonist state.',
    rationaleDerivative:
      'Bicalutamide’s electron-deficient cyano-trifluoromethylphenyl ring anchors in the AR pocket while its bulky sulfonyl-fluorophenyl tail prevents helix-12 agonist closure.',
    attributes: [
      { label: 'Scaffold', value: 'Nonsteroidal anilide-sulfone antiandrogen' },
      { label: 'Mechanism', value: 'Competitive AR antagonist (pure nonsteroidal)' },
    ],
    moietyContrasts: {
      bic_trifluoromethyl: {
        whyItMatters: '4-Cyano-3-trifluoromethylphenyl acts as an electron-deficient H-bond acceptor mimicking testosterone’s C3-ketone.',
        difference: 'Replaces testosterone’s Ring A enone with a nonsteroidal cyano-CF3-aniline.',
      },
      bic_sulfonyl: {
        whyItMatters: 'Chiral hydroxy-propanamide and sulfone linker orient the bulky tail to block AR helix-12 folding.',
        difference: 'Replaces the steroid B/C/D rings with a flexible sulfonyl-linked arm.',
      },
      bic_fluorophenyl: {
        whyItMatters: '4-Fluorophenyl ring sterically clashes with the AR agonist conformation.',
      },
    },
  },

  // =========================================================================
  // Exam 4: Thyroid Agents vs Levothyroxine & Methimazole
  // =========================================================================
  {
    id: 'liothyronine_vs_levothyroxine',
    drugKeys: ['liothyronine'],
    prototypeName: 'Levothyroxine',
    prototypeSmiles: LEVOTHYROXINE_SMILES,
    prototypeHighlightSmarts: 'Ic1c([OX2H])c(I)ccc1',
    derivativeHighlightSmarts: 'Ic1c([OX2H])cccc1',
    summaryDifference:
      'Removes the outer-ring 5\'-iodine from levothyroxine (T4 -> T3), unlocking ~10x higher thyroid hormone receptor (TR) affinity, rapid onset, and direct nuclear transcription without 5\'-deiodinase activation.',
    rationalePrototype:
      'Levothyroxine (T4) carries four iodines (3,5,3\',5\'); the bulky 5\'-iodine sterically hinders direct TR binding, making T4 a long-acting pro-hormone (t1/2 ~7 days).',
    rationaleDerivative:
      'Liothyronine (T3) lacks the 5\'-iodine, allowing snug fit in the TR ligand-binding pocket with ~10x receptor affinity and shorter ~1 day half-life.',
    attributes: [
      { label: 'TR Affinity', value: '~10x higher than T4 (active hormone)' },
      { label: 'Half-Life', value: '~1 day (vs ~7 days levothyroxine)' },
    ],
    moietyContrasts: {
      t3_outer_3iodo: {
        whyItMatters: 'Single 3\'-iodine projects into the distal TR hydrophobic pocket for maximal receptor activation.',
        difference: 'Retains only the 3\'-iodine after 5\'-deiodination of levothyroxine.',
      },
      t3_unsub_5: {
        whyItMatters: 'Absence of the 5\'-iodine removes steric clash in the TR pocket, boosting affinity ~10-fold.',
        difference: 'Removes levothyroxine’s outer-ring 5\'-iodine.',
      },
      t3_inner_diiodo: {
        whyItMatters: 'Retains the 3,5-diiodo inner ring that locks the two phenyl rings perpendicular (~90 degrees).',
      },
    },
  },
  {
    id: 'propylthiouracil_vs_methimazole',
    drugKeys: ['propylthiouracil', 'ptu'],
    prototypeName: 'Methimazole',
    prototypeSmiles: METHIMAZOLE_SMILES,
    prototypeHighlightSmarts: 'Cn1ccnc1S',
    derivativeHighlightSmarts: 'CCCC1=CC(=O)NC(=S)N1',
    summaryDifference:
      'Replaces methimazole’s 5-membered 1-methylimidazole-2-thione with a 6-membered 6-propyl-2-thiouracil ring, adding peripheral 5\'-deiodinase (T4 -> T3) inhibition alongside TPO blockade.',
    rationalePrototype:
      'Methimazole inhibits thyroid peroxidase (TPO) potently with once-daily dosing but does not inhibit peripheral T4-to-T3 conversion.',
    rationaleDerivative:
      'Propylthiouracil’s thiouracil + 6-propyl motif blocks both TPO-mediated iodination/coupling and peripheral Type 1 5\'-deiodinase (useful in thyroid storm / 1st trimester).',
    attributes: [
      { label: 'Dual Action', value: 'TPO + peripheral 5\'-deiodinase (vs TPO only)' },
      { label: 'Ring System', value: '6-Propyl-2-thiouracil (vs 5-membered imidazole)' },
    ],
    moietyContrasts: {
      ptu_thiouracil: {
        whyItMatters: '6-Membered thiouracil ring inhibits both TPO and peripheral Type 1 5\'-deiodinase.',
        difference: 'Replaces methimazole’s 5-membered 1-methylimidazole ring with a pyrimidine-dione thiouracil.',
      },
      ptu_propyl: {
        whyItMatters: '6-Propyl chain enhances lipophilicity and 5\'-deiodinase inhibition.',
        difference: 'Replaces methimazole’s N1-methyl with a 6-propyl chain.',
      },
      ptu_thiourea: {
        whyItMatters: 'Retains the essential S=C-NH thiourea warhead required for TPO inhibition.',
      },
    },
  },
  {
    id: 'carbimazole_vs_methimazole',
    drugKeys: ['carbimazole'],
    prototypeName: 'Methimazole',
    prototypeSmiles: METHIMAZOLE_SMILES,
    prototypeHighlightSmarts: 'Cn1ccnc1S',
    derivativeHighlightSmarts: 'CCOC(=O)N',
    summaryDifference:
      'Masks methimazole’s N3 nitrogen with an N-ethoxycarbonyl carbamate ester, creating an oral prodrug rapidly hydrolyzed in vivo to active methimazole with reduced bitter taste and GI irritation.',
    rationalePrototype:
      'Methimazole is directly active against TPO without metabolic activation.',
    rationaleDerivative:
      'Carbimazole’s 3-ethoxycarbonyl carbamate is cleaved by plasma esterases and spontaneous decarboxylation to release equimolar methimazole.',
    attributes: [
      { label: 'Prodrug Strategy', value: 'N3-ethoxycarbonyl carbamate -> methimazole' },
      { label: 'Active Species', value: 'Methimazole (after esterase hydrolysis)' },
    ],
    moietyContrasts: {
      carb_ethoxycarbonyl: {
        whyItMatters: 'Labile N-carbamate masks polarity for absorption and hydrolyzes rapidly to release methimazole.',
        difference: 'Adds a 3-ethoxycarbonyl prodrug handle onto methimazole’s imidazole nitrogen.',
      },
      carb_mercaptoimidazole: {
        whyItMatters: 'Unmasked upon hydrolysis to regenerate methimazole’s active 2-mercaptoimidazole TPO warhead.',
      },
    },
  },

  // =========================================================================
  // Heart Failure: sGC Stimulator vs Riociguat
  // =========================================================================
  {
    id: 'vericiguat_vs_riociguat',
    drugKeys: ['vericiguat'],
    prototypeName: 'Riociguat',
    prototypeSmiles: RIOCIGUAT_SMILES,
    prototypeHighlightSmarts: 'CN(C(=O)OC)c',
    derivativeHighlightSmarts: 'Fc1cnc2c(c1)c(nn2)',
    summaryDifference:
      'Adds a 5-fluoro substituent to the pyrazolopyridine core and demethylates riociguat’s N-methylcarbamate to an N-H methylcarbamate, shifting clearance from CYP1A1 to UGT N-glucuronidation and extending t1/2 from ~6–12 h to ~30 h for once-daily HFrEF dosing.',
    rationalePrototype:
      'Riociguat requires TID dosing (t1/2 ~6–12 h) and is metabolized by CYP1A1/CYP3A4, making plasma levels sensitive to smoking (CYP1A1 induction) and CYP inhibitors.',
    rationaleDerivative:
      'Vericiguat’s 5-fluoro blocks CYP oxidation on the pyrazolopyridine ring and its unmethylated carbamate undergoes predictable UGT1A9/1A1 N-glucuronidation (~30 h t1/2).',
    attributes: [
      { label: 'Dosing / Half-Life', value: 'Once daily (~30 h vs TID ~6–12 h riociguat)' },
      { label: 'Metabolism', value: 'UGT N-glucuronidation (vs CYP1A1/3A4)' },
    ],
    moietyContrasts: {
      'vericiguat-core': {
        whyItMatters: '5-Fluoro substituent on the pyrazolopyridine ring blocks CYP aromatic hydroxylation.',
        difference: 'Adds a 5-fluoro metabolic shield absent on riociguat’s pyrazolopyridine core.',
      },
      'vericiguat-pd-pyrimidine': {
        whyItMatters: 'Preserves the 4,6-diaminopyrimidine H-bond array for NO-independent stimulation of heme-containing sGC.',
      },
      'vericiguat-pk-carbamate': {
        whyItMatters: 'Primary N-H methylcarbamate directs clearance to UGT N-glucuronidation with minimal CYP DDI risk.',
        difference: 'Demethylates riociguat’s N-methylcarbamate (-N(CH3)COOCH3 -> -NHCOOCH3).',
      },
    },
  },
];

function normalizeStructureKey(raw?: string): string {
  if (!raw) return '';
  return raw
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/^(?:structure|compound|drug)\s+[a-z0-9ivxlcdm]+\s*[-:–]?\s*/i, '')
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

const EXACT_ENTRY_MAP = new Map<string, PrototypeContrastEntry>();
const BOUNDARY_ENTRIES: Array<{ key: string; pattern: RegExp; entry: PrototypeContrastEntry }> = [];

for (const entry of PROTOTYPE_CONTRASTS) {
  for (const rawKey of entry.drugKeys) {
    const normKey = normalizeStructureKey(rawKey);
    if (!normKey) continue;
    if (!EXACT_ENTRY_MAP.has(normKey)) {
      EXACT_ENTRY_MAP.set(normKey, entry);
    }
    BOUNDARY_ENTRIES.push({
      key: normKey,
      pattern: new RegExp(`(?:^|_)${normKey}(?:$|_)`),
      entry,
    });
  }
}

BOUNDARY_ENTRIES.sort((a, b) => b.key.length - a.key.length);

/**
 * Synchronously resolves a Phase 1 prototype-vs-derivative contrast entry for a given ChemicalStructure.
 * Matches normalized id, genericName, and name (stripping parentheticals and prioritizing exact matches)
 * so pirbuterol resolves to Albuterol while prototype structures (epinephrine, atropine, hydrocortisone)
 * return undefined.
 */
export function findPrototypeContrast(
  structure: ChemicalStructure
): PrototypeContrastEntry | undefined {
  if (!structure) return undefined;

  const candidates = [structure.id, structure.genericName, structure.name]
    .map(normalizeStructureKey)
    .filter(Boolean);

  if (candidates.length === 0) return undefined;

  if (candidates.some((candidate) => PROTOTYPE_ONLY_KEYS.has(candidate))) {
    return undefined;
  }

  for (const candidate of candidates) {
    const exact = EXACT_ENTRY_MAP.get(candidate);
    if (exact) return exact;
  }

  for (const candidate of candidates) {
    for (const item of BOUNDARY_ENTRIES) {
      if (item.pattern.test(candidate)) {
        return item.entry;
      }
    }
  }

  return undefined;
}
