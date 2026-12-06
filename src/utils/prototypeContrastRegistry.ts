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
