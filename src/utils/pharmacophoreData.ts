import { ChemicalStructure, PharmacophoreGroup, PharmacophoreRegion } from '../types/reviewModule';
import { getCorrectedSmarts } from './smartsDictionary';

export interface ColorPaletteItem {
  id: string;
  name: string;
  hex: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  glowRgba: string;
  pinBg: string;
}

export const PHARMACOPHORE_COLOR_PALETTE: ColorPaletteItem[] = [
  {
    id: 'emerald',
    name: 'Emerald',
    hex: '#10B981',
    bgClass: 'bg-emerald-500',
    textClass: 'text-emerald-700 dark:text-emerald-300',
    borderClass: 'border-emerald-500',
    glowRgba: 'rgba(16, 185, 129, 0.4)',
    pinBg: '#059669',
  },
  {
    id: 'violet',
    name: 'Violet',
    hex: '#8B5CF6',
    bgClass: 'bg-violet-500',
    textClass: 'text-violet-700 dark:text-violet-300',
    borderClass: 'border-violet-500',
    glowRgba: 'rgba(139, 92, 246, 0.4)',
    pinBg: '#7C3AED',
  },
  {
    id: 'amber',
    name: 'Amber',
    hex: '#F59E0B',
    bgClass: 'bg-amber-500',
    textClass: 'text-amber-700 dark:text-amber-300',
    borderClass: 'border-amber-500',
    glowRgba: 'rgba(245, 158, 11, 0.4)',
    pinBg: '#D97706',
  },
  {
    id: 'cyan',
    name: 'Cyan',
    hex: '#06B6D4',
    bgClass: 'bg-cyan-500',
    textClass: 'text-cyan-700 dark:text-cyan-300',
    borderClass: 'border-cyan-500',
    glowRgba: 'rgba(6, 182, 212, 0.4)',
    pinBg: '#0891B2',
  },
  {
    id: 'rose',
    name: 'Rose',
    hex: '#F43F5E',
    bgClass: 'bg-rose-500',
    textClass: 'text-rose-700 dark:text-rose-300',
    borderClass: 'border-rose-500',
    glowRgba: 'rgba(244, 63, 94, 0.4)',
    pinBg: '#E11D48',
  },
  {
    id: 'blue',
    name: 'Blue',
    hex: '#3B82F6',
    bgClass: 'bg-blue-500',
    textClass: 'text-blue-700 dark:text-blue-300',
    borderClass: 'border-blue-500',
    glowRgba: 'rgba(59, 130, 246, 0.4)',
    pinBg: '#2563EB',
  },
  {
    id: 'fuchsia',
    name: 'Fuchsia',
    hex: '#D946EF',
    bgClass: 'bg-fuchsia-500',
    textClass: 'text-fuchsia-700 dark:text-fuchsia-300',
    borderClass: 'border-fuchsia-500',
    glowRgba: 'rgba(217, 70, 239, 0.4)',
    pinBg: '#C026D3',
  },
  {
    id: 'orange',
    name: 'Orange',
    hex: '#EA580C',
    bgClass: 'bg-orange-500',
    textClass: 'text-orange-700 dark:text-orange-300',
    borderClass: 'border-orange-500',
    glowRgba: 'rgba(234, 88, 12, 0.4)',
    pinBg: '#C2410C',
  },
];

export const getColorForItem = (index: number): ColorPaletteItem => {
  return PHARMACOPHORE_COLOR_PALETTE[index % PHARMACOPHORE_COLOR_PALETTE.length];
};

// Rich curated database of pharmacophores with normalized region coordinates (0-100%) and molecular purpose
const CURATED_PHARMACOPHORES: Record<string, PharmacophoreGroup[]> = {
  // Tirofiban (CID 60947) - Linear peptidomimetic across 2D plane
  tirofiban: [
    {
      id: 'tiro_piperidine',
      name: 'Piperidine (Basic Amine Anchor)',
      purpose:
        'Mimics the positively charged basic Arginine (Arg) guanidinium of the RGD motif; forms an ionic salt bridge with Asp224 of the αIIb subunit.',
      category: 'binding',
      smarts: 'C1CCNCC1',
      region: { x: 6, y: 72, width: 32, height: 26, isRing: true, label: 'Piperidine (Basic Amine Anchor)' },
    },
    {
      id: 'tiro_tyrosine',
      name: 'Tyrosine Phenoxy (12Å Ruler Spacer)',
      purpose:
        'Rigid aromatic scaffold that precisely positions the basic piperidine and acidic carboxylate at the ideal ~12-15 Å spatial distance required for GPIIb/IIIa antagonism.',
      category: 'stability',
      smarts: 'c1ccc(O)cc1',
      region: { x: 38, y: 35, width: 24, height: 36, isRing: true, label: 'Tyrosine Phenoxy (12Å Ruler Spacer)' },
    },
    {
      id: 'tiro_sulfonamide',
      name: 'Butyl Sulfonamide (Lipophilic Grip)',
      purpose:
        'Hydrophobic sulfonamide moiety that inserts into an adjacent lipophilic pocket of GPIIb/IIIa, dramatically boosting antagonist binding affinity and target selectivity.',
      category: 'binding',
      smarts: 'CCCCS(=O)(=O)N',
      region: { x: 62, y: 0, width: 36, height: 26, isRing: false, label: 'Butyl Sulfonamide (Lipophilic Grip)' },
    },
    {
      id: 'tiro_cooh',
      name: 'Carboxylic Acid (Acidic Warhead)',
      purpose:
        'Mimics the Aspartate (Asp) carboxylate residue of the fibrinogen RGD motif; forms an essential electrostatic salt bridge with Arg on the GPIIb/IIIa receptor.',
      category: 'binding',
      smarts: 'C(=O)[OH]',
      region: { x: 68, y: 24, width: 30, height: 24, isRing: false, label: 'Carboxylic Acid (Acidic Warhead)' },
    },
  ],

  // Ticagrelor (CID 9871419) - Purine nucleoside analogue
  ticagrelor: [
    {
      id: 'tica_cyclopentyl',
      name: 'Cyclopentan-triol (Metabolic Shield)',
      purpose:
        'Replaces the labile ribose ring; provides metabolic stability against glycosidic cleavage without requiring bioactivation or phosphorylation for activity.',
      category: 'pk',
      smarts: 'C1CC(O)C(O)C1O',
      region: { x: 50, y: 8, width: 34, height: 32, isRing: true, label: 'Cyclopentan-triol (Metabolic Shield)' },
    },
    {
      id: 'tica_triazolopyrimidine',
      name: 'Triazolopyrimidine (Allosteric Lock)',
      purpose:
        'Purine adenosine isostere that binds directly to the distinct allosteric pocket of the P2Y12 receptor, locking the receptor in an inactive conformation.',
      category: 'binding',
      smarts: 'c1ncnc2nnnc12',
      region: { x: 40, y: 38, width: 34, height: 28, isRing: true, label: 'Triazolopyrimidine (Allosteric Lock)' },
    },
    {
      id: 'tica_propylthio',
      name: 'Propylthio Ether (Allosteric Anchor)',
      purpose:
        'Lipophilic thioether substituent that anchors the nucleoside analogue in the allosteric hydrophobic groove, preventing ADP receptor activation.',
      category: 'binding',
      smarts: 'CCCS',
      region: { x: 18, y: 36, width: 24, height: 24, isRing: false, label: 'Propylthio Ether (Allosteric Anchor)' },
    },
    {
      id: 'tica_difluoro',
      name: 'Difluorophenyl (Fluorine Shield)',
      purpose:
        'High-affinity aromatic motif that interacts with deep lipophilic residues; the cyclopropyl ring enforces rigid conformation while fluorines resist CYP metabolism.',
      category: 'binding',
      smarts: 'c1cc(F)c(F)cc1',
      region: { x: 28, y: 64, width: 34, height: 32, isRing: true, label: 'Difluorophenyl (Fluorine Shield)' },
    },
  ],

  // Aspirin (CID 2244) - Acetylsalicylic acid
  aspirin: [
    {
      id: 'asp_acetyl',
      name: 'Acetyl Ester (Active Warhead)',
      purpose:
        'Electrophilic acetyl donor transferred onto Ser529 of COX-1 (and Ser516 of COX-2), irreversibly acetylating and permanently sterically obstructing the catalytic channel.',
      category: 'binding',
      smarts: 'CC(=O)O',
      region: { x: 50, y: 34, width: 45, height: 52, isRing: false, label: 'Acetyl Ester (Active Warhead)' },
    },
    {
      id: 'asp_benzene',
      name: 'Benzene Ring (Aromatic Core)',
      purpose:
        'Rigid hydrophobic scaffold that docks inside the narrow hydrophobic constriction of the cyclooxygenase channel.',
      category: 'stability',
      smarts: 'c1ccccc1',
      region: { x: 5, y: 34, width: 44, height: 50, isRing: true, label: 'Benzene Ring (Aromatic Core)' },
    },
    {
      id: 'asp_carboxylate',
      name: 'Carboxylic Acid (Arg120 Anchor)',
      purpose:
        'Forms a key ionic salt bridge with Arg120 at the mouth of the COX enzyme active site, properly orienting the acetyl group toward the catalytic serine.',
      category: 'binding',
      smarts: 'c1ccccc1C(=O)[OH]',
      region: { x: 45, y: 2, width: 50, height: 36, isRing: false, label: 'Carboxylic Acid (Arg120 Anchor)' },
    },
  ],

  // Clopidogrel (CID 60606) - 2nd gen thienopyridine
  clopidogrel: [
    {
      id: 'clop_chlorophenyl',
      name: 'o-Chlorophenyl (Conformational Lock)',
      purpose:
        'Provides steric hindrance and electronic optimization, ensuring high selectivity for P2Y12 receptors and favorable lipophilic distribution.',
      category: 'binding',
      smarts: 'c1ccccc1Cl',
      region: { x: 12, y: 22, width: 32, height: 44, isRing: true, label: 'o-Chlorophenyl (Conformational Lock)' },
    },
    {
      id: 'clop_ester',
      name: 'Methyl Ester (Esterase Vulnerability)',
      purpose:
        'Metabolic vulnerability; ~85% is rapidly hydrolyzed by human carboxylesterase 1 (hCE1) into inactive carboxylic acid metabolite, leaving only ~15% for antiplatelet activation.',
      category: 'pk',
      smarts: 'C(=O)OC',
      region: { x: 30, y: 18, width: 30, height: 28, isRing: false, label: 'Methyl Ester (Esterase Vulnerability)' },
    },
    {
      id: 'clop_pyridine',
      name: 'Tetrahydropyridine (Basic Nitrogen)',
      purpose:
        'Tertiary amine conferring adequate aqueous solubility and proper geometry for the opened active thiol metabolite.',
      category: 'solubility',
      smarts: '[#6;R]1-[#7;R]-[#6;R]-[#6;R]-[#6;R]~[#6;R]1',
      region: { x: 42, y: 44, width: 28, height: 32, isRing: true, label: 'Tetrahydropyridine (Basic Nitrogen)' },
    },
    {
      id: 'clop_thiophene',
      name: 'Thiophene Ring (CYP2C19 Bioactivation Lock)',
      purpose:
        'Obligate site of 2-step hepatic CYP450 bioactivation (CYP2C19/CYP1A2) via 2-oxo-clopidogrel to generate the reactive thiol metabolite that covalently binds P2Y12 Cys residues.',
      category: 'prodrug',
      smarts: '[#6;R]1~[#6;R]~[#6;R]~[#6;R]~[#16;R]1',
      region: { x: 66, y: 50, width: 28, height: 34, isRing: true, label: 'Thiophene Ring (CYP2C19 Bioactivation Lock)' },
    },
  ],

  // Prasugrel (CID 6918456) - 3rd gen thienopyridine
  prasugrel: [
    {
      id: 'pras_fluorophenyl',
      name: 'o-Fluorophenyl (Receptor Fit)',
      purpose:
        'Replaces clopidogrel\'s chlorine with fluorine to optimize electronic density, increase oral absorption, and tightly fit the P2Y12 binding pocket.',
      category: 'binding',
      smarts: 'c1ccccc1F',
      region: { x: 10, y: 22, width: 32, height: 44, isRing: true, label: 'o-Fluorophenyl (Receptor Fit)' },
    },
    {
      id: 'pras_cyclopropyl',
      name: 'Cyclopropyl Ketone (Esterase Shield)',
      purpose:
        'Sterically hinders inactivating esterase cleavage that degrades clopidogrel, channeling almost 100% of the drug toward single-step CYP3A4/CYP2B6 active thiol generation.',
      category: 'pk',
      smarts: 'C(=O)C1CC1',
      region: { x: 30, y: 14, width: 32, height: 32, isRing: true, label: 'Cyclopropyl Ketone (Esterase Shield)' },
    },
    {
      id: 'pras_ester_prodrug',
      name: 'Thienopyridine Ester (Intestinal Prodrug)',
      purpose:
        'Rapidly and efficiently hydrolyzed by intestinal hCE2 carboxylesterase before entering the liver, bypassing first-pass inactivation and yielding a rapid 30-minute onset.',
      category: 'prodrug',
      smarts: 'CC(=O)O',
      region: { x: 62, y: 42, width: 32, height: 38, isRing: true, label: 'Thienopyridine Ester (Intestinal Prodrug)' },
    },
    {
      id: 'pras_thieno_core',
      name: 'Thienopyridine Scaffold (CYP3A4 Warhead)',
      purpose:
        'Core pharmacophore that positions the reactive thiophene ring for single-step CYP3A4 bioactivation into the active platelet-inhibiting thiol.',
      category: 'prodrug',
      smarts: '[#6;R]1-[#7;R]-[#6;R]-[#6;R]-[#6;R]2~[#6;R]1~[#6,#16;R]~[#6;R]~[#16,#6;R]2',
      region: { x: 46, y: 36, width: 36, height: 42, isRing: true, label: 'Thienopyridine Scaffold (CYP3A4 Warhead)' },
    },
  ],

  // Ticlopidine (CID 5472) - 1st gen thienopyridine
  ticlopidine: [
    {
      id: 'ticl_chlorobenzyl',
      name: 'o-Chlorobenzyl (Lipophilic Anchor)',
      purpose:
        'Lipophilic aromatic anchor; absence of protective substituents is implicated in toxic reactive quinone-imine metabolites causing rare severe agranulocytosis and TTP.',
      category: 'pk',
      smarts: 'Cc1ccccc1Cl',
      region: { x: 10, y: 22, width: 34, height: 48, isRing: true, label: 'o-Chlorobenzyl (Lipophilic Anchor)' },
    },
    {
      id: 'ticl_thieno',
      name: 'Thienopyridine Core (CYP Activation Scaffold)',
      purpose:
        'First-generation thienopyridine scaffold requiring multi-step hepatic CYP activation to generate an active thiol, resulting in a delayed onset (~6 hours).',
      category: 'prodrug',
      smarts: '[#6;R]1-[#7;R]-[#6;R]-[#6;R]-[#6;R]2~[#6;R]1~[#6,#16;R]~[#6;R]~[#16,#6;R]2',
      region: { x: 46, y: 28, width: 38, height: 44, isRing: true, label: 'Thienopyridine Core (CYP Activation Scaffold)' },
    },
  ],

  // Cangrelor (CID 9854012) - ATP analogue
  cangrelor: [
    {
      id: 'cang_thioethyl',
      name: 'Trifluoroethylthio (Lipophilic Grip)',
      purpose:
        'Bulky fluorinated thioether that fits into a hydrophobic accessory pocket of P2Y12, increasing affinity >1000-fold over endogenous ATP.',
      category: 'binding',
      smarts: 'SCCC(F)(F)F',
      region: { x: 6, y: 12, width: 28, height: 32, isRing: false, label: 'Trifluoroethylthio (Lipophilic Grip)' },
    },
    {
      id: 'cang_adenine',
      name: 'Adenine Core (Orthosteric Purine)',
      purpose:
        'Direct competitive antagonist motif that docks in the primary orthosteric ADP binding site of the P2Y12 receptor.',
      category: 'binding',
      smarts: 'c1ncnc2ncnc12',
      region: { x: 32, y: 22, width: 34, height: 36, isRing: true, label: 'Adenine Core (Orthosteric Purine)' },
    },
    {
      id: 'cang_diphosphate',
      name: 'Dichloromethylene Diphosphonate (Metabolic Bioisostere)',
      purpose:
        'Non-hydrolyzable bioisostere replacing the pyrophosphate oxygen; resists cellular ectonucleotidases (NTPDases), enabling ultra-short (3-5 min) reversible IV inhibition.',
      category: 'binding',
      smarts: 'P(=O)(O)OP(=O)(O)C(Cl)(Cl)P',
      region: { x: 58, y: 34, width: 38, height: 44, isRing: false, label: 'Dichloromethylene Diphosphonate (Metabolic Bioisostere)' },
    },
  ],

  // Adenosine Diphosphate (ADP) (CID 6022) - Physiological agonist
  adp: [
    {
      id: 'adp_adenine',
      name: 'Adenine Purine Base (Purinergic Agonist)',
      purpose:
        'Planar heterocyclic bicyclic purine base that engages in essential π-stacking and hydrogen-bonding interactions within the orthosteric binding pockets of platelet P2Y1 and P2Y12 receptors.',
      category: 'binding',
      smarts: 'c1ncnc2ncnc12',
      region: { x: 60, y: 0, width: 40, height: 85, isRing: true, label: 'Adenine Purine Base (Purinergic Agonist)' },
    },
    {
      id: 'adp_ribose',
      name: 'Ribose Ring (Hydrophilic Scaffold)',
      purpose:
        'Hydrophilic ribofuranose scaffold orienting the 2\'- and 3\'-hydroxyl groups to interact with conserved residues across purinergic GPCRs.',
      category: 'stability',
      smarts: 'C1OC(CO)C(O)C1O',
      region: { x: 34, y: 0, width: 28, height: 92, isRing: true, label: 'Ribose Ring (Hydrophilic Scaffold)' },
    },
    {
      id: 'adp_phosphate',
      name: 'Pyrophosphate Ester (Mg2+ Coordination)',
      purpose:
        'Poly-anionic ester forming critical ionic salt bridges and coordinating divalent Mg2+ ions essential for triggering G-protein conformational changes and activating platelets.',
      category: 'binding',
      smarts: 'OP(=O)(O)OP(=O)(O)O',
      region: { x: 0, y: 0, width: 34, height: 98, isRing: false, label: 'Pyrophosphate Ester (Mg2+ Coordination)' },
    },
  ],

  // Eptifibatide (CID 123806 / 448812) - Cyclic heptapeptide
  eptifibatide: [
    {
      id: 'epti_har',
      name: 'Homo-Arginine (Arg Mimic Anchor)',
      purpose:
        'Extended guanidinium side chain mimicking Arginine with an extra methylene; provides optimal geometry for binding Asp224 of the αIIb subunit.',
      category: 'binding',
      smarts: 'CCCN=C(N)N',
      region: { x: 6, y: 12, width: 28, height: 34, isRing: false, label: 'Homo-Arginine (Arg Mimic Anchor)' },
    },
    {
      id: 'epti_disulfide',
      name: 'Disulfide Bridge (Integrin Selectivity Cycle)',
      purpose:
        'Conformationally constrained cycle (Mpr-Har-Gly-Asp-Trp-Pro-Cys) providing extreme selectivity for platelet αIIbβ3 over endothelial αvβ3 (vitronectin) integrins.',
      category: 'stability',
      smarts: 'CSSC',
      region: { x: 28, y: 24, width: 44, height: 46, isRing: true, label: 'Disulfide Bridge (Integrin Selectivity Cycle)' },
    },
    {
      id: 'epti_asp',
      name: 'Aspartate Carboxylate (MIDAS Metal Coordinator)',
      purpose:
        'Coordinates with divalent metal ions (Ca2+/Mg2+) within the MIDAS motif of the β3 integrin subunit, blocking fibrinogen binding.',
      category: 'binding',
      smarts: 'CC(=O)O',
      region: { x: 62, y: 50, width: 28, height: 34, isRing: false, label: 'Aspartate Carboxylate (MIDAS Metal Coordinator)' },
    },
  ],

  // Vorapaxar (CID 10077130) - PAR-1 antagonist
  vorapaxar: [
    {
      id: 'vora_carbamate',
      name: 'Ethyl Carbamate (Metabolic Shield)',
      purpose:
        'Shields the core secondary amine from rapid metabolic N-dealkylation; forms hydrogen bonds within the PAR-1 tethered-ligand binding site.',
      category: 'pk',
      smarts: 'CCOC(=O)N',
      region: { x: 6, y: 50, width: 30, height: 32, isRing: false, label: 'Ethyl Carbamate (Metabolic Shield)' },
    },
    {
      id: 'vora_tricycle',
      name: 'Fluorophenyl Himbacine (PAR-1 Irreversible Core)',
      purpose:
        'Polycyclic scaffold derived from natural bark himbacine; binds to the thrombin receptor (PAR-1) with virtually irreversible picomolar affinity (t1/2 ~8 days).',
      category: 'binding',
      smarts: 'c1cc(F)ccc1',
      region: { x: 34, y: 16, width: 58, height: 58, isRing: true, label: 'Fluorophenyl Himbacine (PAR-1 Irreversible Core)' },
    },
  ],

  // Cilostazol (CID 2740) - PDE3 inhibitor
  cilostazol: [
    {
      id: 'cilo_tetrazole',
      name: 'Tetrazole Ring (Permeability Bioisostere)',
      purpose:
        'Carboxylate bioisostere that lacks negative charge at physiologic pH, promoting membrane permeability while retaining key hydrogen-bonding interactions.',
      category: 'binding',
      smarts: 'c1nnnn1',
      region: { x: 6, y: 32, width: 28, height: 36, isRing: true, label: 'Tetrazole Ring (Permeability Bioisostere)' },
    },
    {
      id: 'cilo_quinolinone',
      name: 'Quinolinone Core (PDE3 Catalytic Blocker)',
      purpose:
        'Competitively occupies the catalytic substrate pocket of Phosphodiesterase 3 (PDE3), preventing cAMP breakdown and raising platelet cAMP levels.',
      category: 'binding',
      smarts: 'O=C1CCc2ccccc2N1',
      region: { x: 54, y: 28, width: 40, height: 44, isRing: true, label: 'Quinolinone Core (PDE3 Catalytic Blocker)' },
    },
  ],

  // Dipyridamole (CID 3108) - ENT1 & PDE blocker
  dipyridamole: [
    {
      id: 'dipy_diethanolamine',
      name: 'Bis-Diethanolamine (Solubility & H-Bond Wings)',
      purpose:
        'Four hydrophilic hydroxyls that impart high water solubility and engage in key hydrogen bonds with nucleoside transporter residues.',
      category: 'solubility',
      smarts: 'N(CCO)CCO',
      region: { x: 24, y: 8, width: 50, height: 26, isRing: false, label: 'Bis-Diethanolamine (Solubility & H-Bond Wings)' },
    },
    {
      id: 'dipy_pyrimido',
      name: 'Pyrimidopyrimidine Core (Adenosine Mimic Core)',
      purpose:
        'Planar heterocyclic core that mimics the purine ring of adenosine, competitively inhibiting adenosine uptake via ENT1 transporters and blocking PDE.',
      category: 'binding',
      smarts: 'c1nc2ncncc2nc1',
      region: { x: 32, y: 32, width: 34, height: 34, isRing: true, label: 'Pyrimidopyrimidine Core (Adenosine Mimic Core)' },
    },
    {
      id: 'dipy_piperidine',
      name: 'Bis-Piperidine (Hydrophobic Pocket Plug)',
      purpose:
        'Bulky lipophilic rings that fit into the hydrophobic vestibule of the equilibrative nucleoside transporter, blocking adenosine reuptake.',
      category: 'binding',
      smarts: 'C1CCNCC1',
      region: { x: 62, y: 42, width: 34, height: 36, isRing: true, label: 'Bis-Piperidine (Hydrophobic Pocket Plug)' },
    },
  ],

  // Nitroglycerin (CID 4945) - Trinitrate
  nitroglycerin: [
    {
      id: 'ntg_nitrate1',
      name: 'Nitrate Ester C1 (ALDH2 Nitric Oxide Donor)',
      purpose:
        'Substrate for mitochondrial aldehyde dehydrogenase (ALDH2); bioactivated via 3-electron reduction to 1,2-glyceryl dinitrate and nitric oxide (NO).',
      category: 'prodrug',
      smarts: '[CH2]O[N+](=O)[O-]',
      region: { x: 10, y: 16, width: 28, height: 34, isRing: false, label: 'Nitrate Ester C1 (ALDH2 Nitric Oxide Donor)' },
    },
    {
      id: 'ntg_nitrate2',
      name: 'Nitrate Ester C2 (Secondary Bioactivation Site)',
      purpose:
        'Subject to nitrate tolerance; continuous exposure oxidizes ALDH2 active-site cysteines into disulfides, shutting down bioactivation.',
      category: 'prodrug',
      smarts: '[CH](O[N+](=O)[O-])(C)C',
      region: { x: 38, y: 20, width: 28, height: 34, isRing: false, label: 'Nitrate Ester C2 (Secondary Bioactivation Site)' },
    },
    {
      id: 'ntg_backbone',
      name: 'Glycerol Backbone (Rapid Mucosal Vehicle)',
      purpose:
        'Small lipophilic 3-carbon framework providing high volatility and rapid sublingual mucosal absorption.',
      category: 'pk',
      smarts: 'CCCO',
      region: { x: 20, y: 52, width: 56, height: 28, isRing: false, label: 'Glycerol Backbone (Rapid Mucosal Vehicle)' },
    },
  ],

  // Sodium Nitroprusside (CID 11953895) - Inorganic complex
  nitroprusside: [
    {
      id: 'snp_nitrosyl',
      name: 'Nitrosyl Ligand (Direct NO+ Releaser)',
      purpose:
        'Releases vasoactive nitric oxide (NO) directly and non-enzymatically in the vascular lumen upon single-electron reduction by oxyhemoglobin, bypassing ALDH2.',
      category: 'binding',
      smarts: '[#7+]=O',
      region: { x: 36, y: 10, width: 28, height: 28, isRing: false, label: 'Nitrosyl Ligand (Direct NO+ Releaser)' },
    },
    {
      id: 'snp_iron',
      name: 'Octahedral Fe Center (Metal Coordination Hub)',
      purpose:
        'Coordinates the five cyanide ligands and one nitrosyl group in a rigid octahedral coordination sphere with d2sp3 hybridization.',
      category: 'stability',
      smarts: '[#26]',
      region: { x: 36, y: 36, width: 26, height: 26, isRing: false, label: 'Octahedral Fe Center (Metal Coordination Hub)' },
    },
    {
      id: 'snp_cyanide',
      name: 'Cyanide Ligands (Coordination Cage)',
      purpose:
        'Coordinate the iron core; released in vivo upon photolysis/reduction. Requires hepatic rhodanese and sodium thiosulfate to form non-toxic thiocyanate.',
      category: 'pk',
      smarts: '[#6]#[#7]',
      region: { x: 12, y: 32, width: 74, height: 46, isRing: false, label: 'Cyanide Ligands (Coordination Cage)' },
    },
  ],

  // Hydralazine (CID 3637) - Arteriolar dilator
  hydralazine: [
    {
      id: 'hydr_phthalazine',
      name: 'Phthalazine Ring (Vasodilator Scaffold)',
      purpose:
        'Planar diazanaphthalene core that binds directly to vascular smooth muscle targets, inducing potassium channel opening and cGMP generation.',
      category: 'binding',
      smarts: 'c1ccc2cnncc2c1',
      region: { x: 14, y: 22, width: 44, height: 50, isRing: true, label: 'Phthalazine Ring (Vasodilator Scaffold)' },
    },
    {
      id: 'hydr_hydrazine',
      name: 'Hydrazine Moiety (NAT2 Target Warhead)',
      purpose:
        'Reactive group that generates nitric oxide-like hyperpolarization; also the critical substrate for N-acetyltransferase 2 (NAT2) inactivation in slow vs fast acetylators.',
      category: 'prodrug',
      smarts: 'NN',
      region: { x: 56, y: 32, width: 34, height: 36, isRing: false, label: 'Hydrazine Moiety (NAT2 Target Warhead)' },
    },
  ],

  // Minoxidil (CID 4201) - K_ATP channel opener
  minoxidil: [
    {
      id: 'minox_piperidine',
      name: 'Piperidine Ring (Lipophilic Anchor)',
      purpose:
        'Lipophilic alicyclic ring optimizing hydrophobic fit into the SUR2B regulatory subunit of ATP-sensitive potassium channels.',
      category: 'binding',
      smarts: 'C1CCNCC1',
      region: { x: 8, y: 24, width: 32, height: 42, isRing: true, label: 'Piperidine Ring (Lipophilic Anchor)' },
    },
    {
      id: 'minox_pyrimidine',
      name: '2,4-Diaminopyrimidine (K-ATP Channel Opener)',
      purpose:
        'Electron-rich aromatic ring engaging in multiple hydrogen bonds that hold the channel complex open, causing vascular hyperpolarization.',
      category: 'binding',
      smarts: '[#6]1~[#6](~[#7])~[#7]~[#6](~[#7])~[#7]~[#6]1',
      region: { x: 36, y: 22, width: 36, height: 46, isRing: true, label: '2,4-Diaminopyrimidine (K-ATP Channel Opener)' },
    },
    {
      id: 'minox_noxide',
      name: 'N-Oxide Moiety (SULT1A1 Activation Target)',
      purpose:
        'Prodrug site sulfated by hepatic SULT1A1 sulfotransferase to form Minoxidil N-O-sulfate, the active metabolite that opens K_ATP channels.',
      category: 'prodrug',
      smarts: '[#7;R]-[OX2,OX1-]',
      region: { x: 68, y: 32, width: 26, height: 28, isRing: false, label: 'N-Oxide Moiety (SULT1A1 Activation Target)' },
    },
  ],

  // Felodipine (CID 3333) - 2nd gen DHP Calcium Channel Blocker
  felodipine: [
    {
      id: 'felo_dichlorophenyl',
      name: '2,3-Dichlorophenyl (Perpendicular Conformer Lock)',
      purpose:
        'Ortho- and meta-chlorine substituents force perpendicular dihedral conformation with the dihydropyridine core, optimizing steric fit in the Cav1.2 channel pocket.',
      category: 'binding',
      smarts: 'c1c(Cl)c(Cl)ccc1',
      region: { x: 8, y: 16, width: 38, height: 44, isRing: true, label: '2,3-Dichlorophenyl (Perpendicular Conformer Lock)' },
    },
    {
      id: 'felo_dihydropyridine',
      name: '1,4-Dihydropyridine (Cav1.2 Channel Pharmacophore)',
      purpose:
        'Essential flattened boat heterocyclic core required for voltage-gated L-type calcium channel antagonism; ring NH must remain unsubstituted.',
      category: 'binding',
      smarts: 'C1=C(C)NC(C)=C(C1)',
      region: { x: 42, y: 32, width: 34, height: 38, isRing: true, label: '1,4-Dihydropyridine (Cav1.2 Channel Pharmacophore)' },
    },
    {
      id: 'felo_ester_methyl',
      name: 'C3 Methyl Ester (Vascular Selectivity Switch)',
      purpose:
        'Asymmetric ester conferring potent vascular smooth muscle selectivity over cardiac myocytes, avoiding negative inotropy.',
      category: 'binding',
      smarts: 'C(=O)OC',
      region: { x: 38, y: 12, width: 28, height: 26, isRing: false, label: 'C3 Methyl Ester (Vascular Selectivity Switch)' },
    },
    {
      id: 'felo_ester_ethyl',
      name: 'C5 Ethyl Ester (Lipophilic Pocket Anchor)',
      purpose:
        'Lipophilic ester interacting with adjacent hydrophobic channel residues to sustain long vascular duration of action.',
      category: 'pk',
      smarts: 'C(=O)OCC',
      region: { x: 68, y: 44, width: 28, height: 28, isRing: false, label: 'C5 Ethyl Ester (Lipophilic Pocket Anchor)' },
    },
  ],

  // Amlodipine (CID 2162) - 3rd gen DHP Calcium Channel Blocker
  amlodipine: [
    {
      id: 'amlo_chlorophenyl',
      name: 'o-Chlorophenyl (Perpendicular Conformer Lock)',
      purpose:
        'Ortho-chlorine substituent forces perpendicular orientation, maximizing selective affinity for inactive L-type calcium channels.',
      category: 'binding',
      smarts: 'c1c(Cl)cccc1',
      region: { x: 8, y: 18, width: 36, height: 42, isRing: true, label: 'o-Chlorophenyl (Perpendicular Conformer Lock)' },
    },
    {
      id: 'amlo_dihydropyridine',
      name: '1,4-Dihydropyridine (Cav1.2 Channel Pharmacophore)',
      purpose:
        'Core pharmacophore locking into the allosteric DHP receptor pocket on Cav1.2 channel alpha-1 subunits.',
      category: 'binding',
      smarts: 'C1=C(C)NC(C)=C(C1)',
      region: { x: 40, y: 30, width: 36, height: 40, isRing: true, label: '1,4-Dihydropyridine (Cav1.2 Channel Pharmacophore)' },
    },
    {
      id: 'amlo_aminoethoxy',
      name: '2-Aminoethoxymethyl (Long Half-Life Ion Anchor)',
      purpose:
        'Basic amine (pKa ~8.6) predominantly ionized at physiologic pH; creates slow association/dissociation kinetics and extended 35-50h elimination half-life.',
      category: 'pk',
      smarts: 'OCCN',
      region: { x: 66, y: 50, width: 32, height: 36, isRing: false, label: '2-Aminoethoxymethyl (Long Half-Life Ion Anchor)' },
    },
  ],

  // Lisinopril (CID 5362119) - Non-prodrug ACE inhibitor
  lisinopril: [
    {
      id: 'lisi_carboxylate',
      name: 'Zinc-Binding Carboxylate (Catalytic Zn2+ Pincer)',
      purpose:
        'Directly coordinates catalytic Zn2+ within the ACE active site, competitively blocking angiotensin I conversion.',
      category: 'binding',
      smarts: 'C(=O)[OH]',
      region: { x: 38, y: 32, width: 28, height: 28, isRing: false, label: 'Zinc-Binding Carboxylate (Catalytic Zn2+ Pincer)' },
    },
    {
      id: 'lisi_phenylethyl',
      name: 'Phenylethyl Moiety (S1 Lipophilic Anchor)',
      purpose:
        'Inserts into the lipophilic S1 subsite of Angiotensin-Converting Enzyme, boosting inhibitory binding affinity.',
      category: 'binding',
      smarts: 'CCc1ccccc1',
      region: { x: 6, y: 14, width: 34, height: 40, isRing: true, label: 'Phenylethyl Moiety (S1 Lipophilic Anchor)' },
    },
    {
      id: 'lisi_lysine',
      name: 'Lysine Amino Sidechain (Oral Bioavailability Booster)',
      purpose:
        'Confers hydrophilic zwitterionic character that enables adequate oral bioavailability without requiring an ester prodrug.',
      category: 'pk',
      smarts: 'CCCCN',
      region: { x: 66, y: 12, width: 32, height: 38, isRing: false, label: 'Lysine Amino Sidechain (Oral Bioavailability Booster)' },
    },
    {
      id: 'lisi_proline',
      name: 'Proline Carboxylate Ring (S2\' Pocket Salt Bridge)',
      purpose:
        'Mimics the C-terminal proline of angiotensin I; its carboxylate is held in the S2\' pocket of ACE by Lys511 and Tyr520, with Tyr523 alongside.',
      category: 'binding',
      smarts: 'N1CCCC1C(=O)O',
      region: { x: 60, y: 52, width: 36, height: 38, isRing: true, label: 'Proline Carboxylate Ring (S2\' Pocket Salt Bridge)' },
    },
  ],

  // Losartan (CID 3961) - Angiotensin Receptor Blocker (ARB)
  losartan: [
    {
      id: 'losa_tetrazole',
      name: 'Acidic Tetrazole Ring (Salt Bridge Isostere)',
      purpose:
        'Carboxylate bioisostere with planar delocalized negative charge; forms salt bridge with Arg167 in AT1 receptor while displaying greater lipophilicity than a carboxylic acid.',
      category: 'binding',
      smarts: 'c1nnnn1',
      region: { x: 62, y: 14, width: 32, height: 36, isRing: true, label: 'Acidic Tetrazole Ring (Salt Bridge Isostere)' },
    },
    {
      id: 'losa_biphenyl',
      name: 'Biphenyl Scaffold (Rigid Spatial Spacer)',
      purpose:
        'Rigid aromatic bridge holding the acidic tetrazole and the imidazole nucleus at the required spatial orientation.',
      category: 'stability',
      smarts: 'c1ccc(cc1)c2ccccc2',
      region: { x: 32, y: 22, width: 36, height: 42, isRing: true, label: 'Biphenyl Scaffold (Rigid Spatial Spacer)' },
    },
    {
      id: 'losa_imidazole',
      name: 'Substituted Imidazole (Core Heterocycle)',
      purpose:
        'Central heterocycle positioning the butyl chain, chlorine atom, and hydroxymethyl group into distinct binding pockets of the AT1 receptor.',
      category: 'binding',
      smarts: 'n1ccnc1',
      region: { x: 12, y: 44, width: 34, height: 38, isRing: true, label: 'Substituted Imidazole (Core Heterocycle)' },
    },
    {
      id: 'losa_alcohol',
      name: 'Hydroxymethyl Group (CYP Activation Site)',
      purpose:
        'Oxidized in the liver by CYP2C9 and CYP3A4 into EXP3174 (losartan carboxylic acid), which provides 10-40x higher AT1 affinity.',
      category: 'prodrug',
      smarts: 'CO',
      region: { x: 44, y: 64, width: 28, height: 26, isRing: false, label: 'Hydroxymethyl Group (CYP Activation Site)' },
    },
  ],

  // Hydrochlorothiazide (CID 3639) - Thiazide diuretic
  hydrochlorothiazide: [
    {
      id: 'hctz_benzothiadiazine',
      name: 'Benzothiadiazine Core (NCC Transporter Blocker)',
      purpose:
        'Fused bicyclic ring system that competitively inhibits the Na+/Cl- cotransporter (NCC) in the luminal membrane of the distal convoluted tubule.',
      category: 'binding',
      smarts: 'c1ccc2c(c1)[SX4](=[OX1])(=[OX1])[#7]~[#6]~[#7]2',
      region: { x: 22, y: 24, width: 44, height: 48, isRing: true, label: 'Benzothiadiazine Core (NCC Transporter Blocker)' },
    },
    {
      id: 'hctz_sulfonamide',
      name: '7-Sulfonamide (Diuretic Anchor)',
      purpose:
        'Neutral primary sulfonamide (-SO2NH2, pKa ~9.2) that anchors HCTZ inside the NCC pore via hydrogen bonds with conserved Asn148/Asn226/Asn358 (unlike CAIs, it does not deprotonate to bind Zn2+).',
      category: 'binding',
      smarts: 'S(=O)(=O)[NH2]',
      region: { x: 64, y: 20, width: 32, height: 34, isRing: false, label: '7-Sulfonamide (Diuretic Anchor)' },
    },
    {
      id: 'hctz_chloro',
      name: '6-Chloro Group (Efficacy Booster)',
      purpose:
        'Electron-withdrawing C6-chloro substituent that physically wedges into the Cl⁻-binding pocket inside NCC, sterically blocking Cl⁻ entry to drive natriuretic efficacy.',
      category: 'binding',
      smarts: '[Cl]',
      region: { x: 8, y: 34, width: 24, height: 28, isRing: false, label: '6-Chloro Group (Efficacy Booster)' },
    },
  ],

  // Clonidine (CID 2803) - Central alpha-2 agonist
  clonidine: [
    {
      id: 'clon_dichlorophenyl',
      name: '2,6-Dichlorophenyl (Conformational Twist Lock)',
      purpose:
        'Bulky ortho-dichloro substituents force the phenyl ring out of plane with the imidazoline ring, locking the active conformation required for central alpha-2A receptor agonism.',
      category: 'binding',
      smarts: 'c1c(Cl)cccc1Cl',
      region: { x: 10, y: 24, width: 38, height: 48, isRing: true, label: '2,6-Dichlorophenyl (Conformational Twist Lock)' },
    },
    {
      id: 'clon_imidazoline',
      name: '2-Imidazoline Ring (Alpha-2 Proton Anchor)',
      purpose:
        'Basic heterocyclic ring (pKa ~8.0) that protonates and interacts with Asp residues in alpha-2 adrenergic receptors.',
      category: 'binding',
      smarts: 'N1CCN=C1',
      region: { x: 56, y: 24, width: 36, height: 48, isRing: true, label: '2-Imidazoline Ring (Alpha-2 Proton Anchor)' },
    },
  ],

  // Pravastatin (CID 54687) - Hydrophilic HMG-CoA reductase inhibitor
  pravastatin: [
    {
      id: 'prava_dihydroxy_acid',
      name: '3,5-Dihydroxyheptanoic Acid (HMG-CoA Transition Mimic)',
      purpose:
        'Active transition-state mimic of HMG-CoA intermediate; forms extensive ionic interactions (Arg590, Lys735) and hydrogen bonds (Ser684) in the catalytic pocket.',
      category: 'binding',
      smarts: 'OC(CC(O)CC(=O)O)C',
      region: { x: 50, y: 12, width: 44, height: 38, isRing: false, label: '3,5-Dihydroxyheptanoic Acid (HMG-CoA Transition Mimic)' },
    },
    {
      id: 'prava_6_hydroxyl',
      name: '6-beta-Hydroxyl Group (Hepatoselectivity Switch)',
      purpose:
        'Key polar substituent conferring marked hydrophilicity (logP ~0.59) and hepatoselectivity; prevents passive extrahepatic cell entry and eliminates dependency on CYP3A4 metabolism.',
      category: 'solubility',
      smarts: 'CC(O)C=C',
      region: { x: 8, y: 44, width: 32, height: 32, isRing: false, label: '6-beta-Hydroxyl Group (Hepatoselectivity Switch)' },
    },
    {
      id: 'prava_decalin_core',
      name: 'Decalin Scaffold (Hydrophobic Pocket Anchor)',
      purpose:
        'Bicyclic hydrophobic decalin scaffold anchoring the molecule into the nonpolar binding groove of HMG-CoA reductase.',
      category: 'binding',
      smarts: '[#6]1~[#6]~[#6]~[#6]2~[#6]~[#6]~[#6]~[#6]~[#6]2~[#6]1',
      region: { x: 18, y: 32, width: 44, height: 44, isRing: true, label: 'Decalin Scaffold (Hydrophobic Pocket Anchor)' },
    },
    {
      id: 'prava_ester_sidechain',
      name: '2-Methylbutyrate Ester (Auxiliary Binding Finger)',
      purpose:
        'Lipophilic branched ester side chain occupying an auxiliary hydrophobic groove within the catalytic pocket, critical for binding affinity.',
      category: 'pk',
      smarts: 'OC(=O)C(C)CC',
      region: { x: 12, y: 10, width: 36, height: 32, isRing: false, label: '2-Methylbutyrate Ester (Auxiliary Binding Finger)' },
    },
  ],

  // Fluvastatin (CID 446155) - 2nd gen synthetic statin
  fluvastatin: [
    {
      id: 'fluva_heptenoate',
      name: '3,5-Dihydroxyhept-6-enoate (Olefinic Transition Mimic)',
      purpose:
        'HMG-CoA pharmacophore with a rigid trans-double bond spacer that orients the dihydroxy acid into the catalytic cleft.',
      category: 'binding',
      smarts: 'C=CC(O)CC(O)CC(=O)O',
      region: { x: 50, y: 12, width: 46, height: 38, isRing: false, label: '3,5-Dihydroxyhept-6-enoate (Olefinic Transition Mimic)' },
    },
    {
      id: 'fluva_indole_core',
      name: 'Indole Heteroaromatic Core (Pi-Stacking Anchor)',
      purpose:
        'Planar bicyclic heteroaromatic core replacing fungal decalin; provides extensive hydrophobic and pi-stacking interactions.',
      category: 'binding',
      smarts: 'c1ccc2c(c1)cc[nX3]2',
      region: { x: 28, y: 28, width: 40, height: 40, isRing: true, label: 'Indole Heteroaromatic Core (Pi-Stacking Anchor)' },
    },
    {
      id: 'fluva_fluorophenyl',
      name: '4-Fluorophenyl (Metabolic Shield & Grip)',
      purpose:
        'Essential halogenated aromatic ring fitting into an auxiliary hydrophobic cleft; fluorine enhances metabolic stability and binding affinity.',
      category: 'binding',
      smarts: 'Fc1ccccc1',
      region: { x: 8, y: 48, width: 38, height: 42, isRing: true, label: '4-Fluorophenyl (Metabolic Shield & Grip)' },
    },
    {
      id: 'fluva_isopropyl',
      name: 'N-Isopropyl Substituent (Valine Pocket Filler)',
      purpose:
        'Branched lipophilic group filling a dedicated hydrophobic pocket near Val residues of the enzyme active site.',
      category: 'binding',
      smarts: 'CC(C)[nX3]',
      region: { x: 20, y: 12, width: 32, height: 28, isRing: false, label: 'N-Isopropyl Substituent (Valine Pocket Filler)' },
    },
  ],

  // Atorvastatin (CID 60823) - Pyrrole-based synthetic statin
  atorvastatin: [
    {
      id: 'ator_heptanoic_acid',
      name: '3,5-Dihydroxyheptanoic Acid (HMG-CoA Transition Mimic)',
      purpose:
        'Flexible dihydroxy acid headgroup mimicking HMG-CoA catalytic intermediate and coordinating Lys735 and Arg590.',
      category: 'binding',
      smarts: 'CCC(O)CC(O)CC(=O)O',
      region: { x: 52, y: 12, width: 44, height: 38, isRing: false, label: '3,5-Dihydroxyheptanoic Acid (HMG-CoA Transition Mimic)' },
    },
    {
      id: 'ator_pyrrole_core',
      name: 'Pyrrole Central Scaffold (Four-Arm Hub)',
      purpose:
        'Five-membered heteroaromatic core projecting four diverse pharmacophoric arms into distinct enzyme subpockets.',
      category: 'binding',
      smarts: 'n1cccc1',
      region: { x: 30, y: 30, width: 36, height: 36, isRing: true, label: 'Pyrrole Central Scaffold (Four-Arm Hub)' },
    },
    {
      id: 'ator_fluorophenyl',
      name: '4-Fluorophenyl (Subpocket Grip)',
      purpose:
        'Crucial pharmacophore feature of high-potency statins engaging in multipolar and hydrophobic active site interactions.',
      category: 'binding',
      smarts: 'Fc1ccccc1',
      region: { x: 8, y: 52, width: 38, height: 42, isRing: true, label: '4-Fluorophenyl (Subpocket Grip)' },
    },
    {
      id: 'ator_anilide',
      name: 'Phenylcarbamoyl Anilide (Potency Booster Arm)',
      purpose:
        'Unique anilide substituent establishing additional hydrogen bonding with Arg568 and Leu562, conferring superior inhibitory potency.',
      category: 'binding',
      smarts: 'c1ccccc1NC(=O)',
      region: { x: 52, y: 48, width: 44, height: 44, isRing: true, label: 'Phenylcarbamoyl Anilide (Potency Booster Arm)' },
    },
    {
      id: 'ator_isopropyl',
      name: 'Isopropyl Substituent (Hydrophobic Anchor)',
      purpose:
        'Lipophilic branched alkyl group filling a dedicated hydrophobic subpocket at the pyrrole C5 position.',
      category: 'binding',
      smarts: 'CC(C)c',
      region: { x: 10, y: 16, width: 32, height: 30, isRing: false, label: 'Isopropyl Substituent (Hydrophobic Anchor)' },
    },
  ],

  // Rosuvastatin (CID 446157) - Pyrimidine-based super-statin
  rosuvastatin: [
    {
      id: 'rosu_heptenoate',
      name: '3,5-Dihydroxyhept-6-enoate (Rigid Transition Mimic)',
      purpose:
        'Rigidified olefinic dihydroxy acid headgroup coordinating catalytic Arg590, Lys735, and Asp690 residues.',
      category: 'binding',
      smarts: 'C=CC(O)CC(O)CC(=O)O',
      region: { x: 52, y: 12, width: 44, height: 38, isRing: false, label: '3,5-Dihydroxyhept-6-enoate (Rigid Transition Mimic)' },
    },
    {
      id: 'rosu_pyrimidine_core',
      name: 'Pyrimidine Core (Electron-Deficient Core)',
      purpose:
        'Electron-deficient heterocyclic ring providing high affinity polar and pi-interactions with the HMG-CoA reductase catalytic cleft.',
      category: 'binding',
      smarts: 'c1cncnc1',
      region: { x: 30, y: 30, width: 38, height: 38, isRing: true, label: 'Pyrimidine Core (Electron-Deficient Core)' },
    },
    {
      id: 'rosu_sulfonamide',
      name: 'N-Methylmethanesulfonamide (Polar Hydrogen-Bond Tether)',
      purpose:
        'Highly polar sulfonamide creating an extra H-bond with Arg568 and Ser565; confers hydrophilic character (logP -0.33) and minimal CYP metabolism.',
      category: 'solubility',
      smarts: 'NS(=O)(=O)C',
      region: { x: 52, y: 50, width: 44, height: 44, isRing: false, label: 'N-Methylmethanesulfonamide (Polar Hydrogen-Bond Tether)' },
    },
    {
      id: 'rosu_fluorophenyl',
      name: '4-Fluorophenyl (Hydrophobic Cleft Anchor)',
      purpose:
        'Optimal halogenated phenyl substituent engaging in key hydrophobic contacts within the enzyme binding pocket.',
      category: 'binding',
      smarts: 'Fc1ccccc1',
      region: { x: 8, y: 50, width: 38, height: 42, isRing: true, label: '4-Fluorophenyl (Hydrophobic Cleft Anchor)' },
    },
  ],

  // Simvastatin (CID 54454) - Lipophilic lactone prodrug
  simvastatin: [
    {
      id: 'simva_lactone',
      name: 'beta-Hydroxy-delta-Lactone (Lipophilic Prodrug Cage)',
      purpose:
        'Cyclic ester (lactone) prodrug form; uncharged and highly lipophilic (logP ~4.68), facilitating passive GI absorption before hepatic bioactivation to active dihydroxy acid.',
      category: 'prodrug',
      smarts: 'C1CC(O)CC(=O)O1',
      region: { x: 50, y: 12, width: 44, height: 38, isRing: true, label: 'beta-Hydroxy-delta-Lactone (Lipophilic Prodrug Cage)' },
    },
    {
      id: 'simva_dimethylbutyrate',
      name: '2,2-Dimethylbutyrate Ester (High-Potency Gem-Dimethyl)',
      purpose:
        'Gem-dimethyl branched ester (differs from lovastatin by an additional alpha-methyl group); provides enhanced hydrophobic surface area and 2-fold higher potency.',
      category: 'binding',
      smarts: 'OC(=O)C(C)(C)CC',
      region: { x: 10, y: 12, width: 38, height: 34, isRing: false, label: '2,2-Dimethylbutyrate Ester (High-Potency Gem-Dimethyl)' },
    },
    {
      id: 'simva_decalin_core',
      name: 'Decalin Scaffold (Hydrophobic Pocket Anchor)',
      purpose:
        'Hydrophobic bicyclic decalin scaffold anchoring simvastatin deeply into the nonpolar catalytic binding groove.',
      category: 'binding',
      smarts: '[#6]1~[#6]~[#6]~[#6]2~[#6]~[#6]~[#6]~[#6]~[#6]2~[#6]1',
      region: { x: 18, y: 34, width: 42, height: 44, isRing: true, label: 'Decalin Scaffold (Hydrophobic Pocket Anchor)' },
    },
  ],

  // Lovastatin (CID 53232) - Prototype fungal lactone prodrug
  lovastatin: [
    {
      id: 'lova_lactone',
      name: 'beta-Hydroxy-delta-Lactone (Lipophilic Prodrug Cage)',
      purpose:
        'Neutral lactone prodrug form converted in vivo by hepatic esterases into the active 3,5-dihydroxy acid HMG-CoA reductase inhibitor.',
      category: 'prodrug',
      smarts: 'C1CC(O)CC(=O)O1',
      region: { x: 50, y: 12, width: 44, height: 38, isRing: true, label: 'beta-Hydroxy-delta-Lactone (Lipophilic Prodrug Cage)' },
    },
    {
      id: 'lova_methylbutyrate',
      name: '2-Methylbutyrate Ester (Lipophilic Pocket Finger)',
      purpose:
        'Monobranched ester occupying the hydrophobic groove of the catalytic site.',
      category: 'binding',
      smarts: 'OC(=O)C(C)CC',
      region: { x: 10, y: 12, width: 38, height: 34, isRing: false, label: '2-Methylbutyrate Ester (Lipophilic Pocket Finger)' },
    },
    {
      id: 'lova_decalin_core',
      name: 'Decalin Scaffold (Hydrophobic Pocket Anchor)',
      purpose:
        'Bicyclic decalin scaffold anchoring the molecule to the enzyme hydrophobic surface.',
      category: 'binding',
      smarts: '[#6]1~[#6]~[#6]~[#6]2~[#6]~[#6]~[#6]~[#6]~[#6]2~[#6]1',
      region: { x: 18, y: 34, width: 42, height: 44, isRing: true, label: 'Decalin Scaffold (Hydrophobic Pocket Anchor)' },
    },
  ],

  // Amiloride (CID 16231) - ENaC Blocker / Potassium-Sparing Diuretic
  amiloride: [
    {
      id: 'amiloride_pyrazine',
      name: 'Pyrazine Ring Core',
      purpose:
        'Electron-deficient 1,4-diazine aromatic core that rigidly scaffolds the guanidinocarbonyl warhead and substituents for optimal occlusion of the luminal ENaC pore.',
      category: 'binding',
      smarts: 'c1cnccn1',
      region: { x: 20, y: 25, width: 35, height: 45, isRing: true, label: 'Pyrazine Ring Core' },
    },
    {
      id: 'amiloride_guanidinocarbonyl',
      name: 'Guanidinocarbonyl Moiety',
      purpose:
        'Strongly basic acylguanidine warhead (pKa 8.7) that remains cationic at physiological pH; mimics a hydrated sodium ion to competitively plug the luminal ENaC pore selectivity filter.',
      category: 'binding',
      smarts: '[CX3](=[OX1])[#7]~[CX3](~[#7])~[#7]',
      region: { x: 55, y: 15, width: 42, height: 40, isRing: false, label: 'Guanidinocarbonyl Moiety' },
    },
    {
      id: 'amiloride_chloro',
      name: '6-Chloro Substituent',
      purpose:
        'Electronegative halogen that increases lipophilicity, retards hepatic metabolism, and enhances channel-blocking affinity.',
      category: 'binding',
      smarts: '[Cl]',
      region: { x: 5, y: 50, width: 20, height: 25, isRing: false, label: '6-Chloro Substituent' },
    },
    {
      id: 'amiloride_diamino',
      name: '3,5-Diamino Groups',
      purpose:
        'Primary amines that provide essential hydrogen-bonding donors within the ENaC vestibule and modulate the acylguanidine pKa through electronic conjugation.',
      category: 'binding',
      smarts: 'c[NX3H2]',
      region: { x: 25, y: 70, width: 35, height: 25, isRing: false, label: '3,5-Diamino Groups' },
    },
  ],

  // =========================================================================
  // RESPIRATORY & AUTONOMIC AGENTS (Beta-Agonists, Anticholinergics, Corticosteroids, PDE/LT/Chromones)
  // =========================================================================

  // Epinephrine (CID 5816)
  epinephrine: [
    {
      id: 'epi_catechol',
      name: '3,4-Dihydroxybenzene (Catechol Ring)',
      purpose:
        'Essential hydrogen-bonding donor/acceptor pair engaging Ser204/Ser207 on TM5 of alpha and beta adrenoceptors; rapid substrate for COMT 3-O-methylation.',
      category: 'binding',
      smarts: 'c1ccc(O)c(O)c1',
      region: { x: 10, y: 24, width: 36, height: 50, isRing: true, label: '3,4-Dihydroxybenzene (Catechol Ring)' },
    },
    {
      id: 'epi_beta_oh',
      name: '(R)-beta-Hydroxyl (3-Point Binding Anchor)',
      purpose:
        'Chiral secondary alcohol required by the Easson-Stedman 3-point attachment hypothesis for high-affinity adrenoceptor activation.',
      category: 'binding',
      smarts: '[OX2H][CH]([CH2][NH])c',
      region: { x: 44, y: 18, width: 26, height: 32, isRing: false, label: '(R)-beta-Hydroxyl (3-Point Binding Anchor)' },
    },
    {
      id: 'epi_n_methyl',
      name: 'Secondary Methylamino Group (Nonselective Amine)',
      purpose:
        'Small N-methyl cationic anchor forming an ionic salt bridge with Asp113; permits binding to alpha-1, alpha-2, beta-1, and beta-2 receptors.',
      category: 'binding',
      smarts: '[CH3][NH][CH2]',
      region: { x: 66, y: 34, width: 28, height: 32, isRing: false, label: 'Secondary Methylamino Group (Nonselective Amine)' },
    },
    {
      id: 'epi_linker',
      name: '2-Carbon Ethanolamine Linker (Receptor Ruler)',
      purpose:
        'Optimal two-carbon ethyl spacing between the aromatic catechol and basic nitrogen required for sympathomimetic agonist geometry.',
      category: 'stability',
      smarts: '[NH][CH2][CH]c',
      region: { x: 44, y: 48, width: 28, height: 28, isRing: false, label: '2-Carbon Ethanolamine Linker (Receptor Ruler)' },
    },
  ],

  // Norepinephrine (CID 439260)
  norepinephrine: [
    {
      id: 'norepi_catechol',
      name: '3,4-Dihydroxybenzene (Catechol Ring)',
      purpose:
        'Hydrogen-bonding catechol nucleus mediating adrenoceptor affinity; rapidly inactivated by hepatic/synaptic COMT.',
      category: 'binding',
      smarts: 'c1ccc(O)c(O)c1',
      region: { x: 10, y: 24, width: 36, height: 50, isRing: true, label: '3,4-Dihydroxybenzene (Catechol Ring)' },
    },
    {
      id: 'norepi_beta_oh',
      name: '(R)-beta-Hydroxyl (3-Point Binding Anchor)',
      purpose:
        'Chiral beta-hydroxyl forming a key stereospecific hydrogen bond on TM6/TM7 (Easson-Stedman hypothesis).',
      category: 'binding',
      smarts: '[OX2H][CH]([CH2][NH2])c',
      region: { x: 44, y: 18, width: 26, height: 32, isRing: false, label: '(R)-beta-Hydroxyl (3-Point Binding Anchor)' },
    },
    {
      id: 'norepi_primary_amine',
      name: 'Primary Amine (-NH2, Alpha/Beta-1 Selective)',
      purpose:
        'Unsubstituted primary amine fits the compact alpha and myocardial beta-1 pockets with negligible beta-2 bronchodilator activity; rapid MAO substrate.',
      category: 'binding',
      smarts: '[NH2][CH2]',
      region: { x: 68, y: 34, width: 26, height: 30, isRing: false, label: 'Primary Amine (-NH2, Alpha/Beta-1 Selective)' },
    },
    {
      id: 'norepi_linker',
      name: '2-Carbon Ethanolamine Linker (Receptor Ruler)',
      purpose:
        'Two-carbon phenethylamine spacer maintaining the precise distance between the catechol ring and protonated amine.',
      category: 'stability',
      smarts: '[NH2][CH2][CH]c',
      region: { x: 44, y: 48, width: 28, height: 28, isRing: false, label: '2-Carbon Ethanolamine Linker (Receptor Ruler)' },
    },
  ],

  // Isoproterenol (CID 3779)
  isoproterenol: [
    {
      id: 'iso_catechol',
      name: '3,4-Dihydroxybenzene (Catechol Ring)',
      purpose:
        'Endogenous-like catechol moiety providing potent beta-1/beta-2 stimulation while remaining vulnerable to COMT methylation.',
      category: 'binding',
      smarts: 'c1ccc(O)c(O)c1',
      region: { x: 10, y: 24, width: 34, height: 50, isRing: true, label: '3,4-Dihydroxybenzene (Catechol Ring)' },
    },
    {
      id: 'iso_beta_oh',
      name: '(R)-beta-Hydroxyl (Easson-Stedman Anchor)',
      purpose:
        'Chiral benzylic alcohol essential for high-affinity beta-adrenoceptor agonism.',
      category: 'binding',
      smarts: '[OX2H][CH]([CH2][NH])c',
      region: { x: 42, y: 18, width: 24, height: 32, isRing: false, label: '(R)-beta-Hydroxyl (Easson-Stedman Anchor)' },
    },
    {
      id: 'iso_isopropyl',
      name: 'N-Isopropyl Substituent (Beta-Receptor Selectivity)',
      purpose:
        'Branched N-isopropyl group sterically precludes alpha-receptor binding, yielding nonselective beta-1/beta-2 agonism and hindering MAO deamination.',
      category: 'binding',
      smarts: '[NH][CH]([CH3])[CH3]',
      region: { x: 66, y: 26, width: 28, height: 44, isRing: false, label: 'N-Isopropyl Substituent (Beta-Receptor Selectivity)' },
    },
    {
      id: 'iso_amine',
      name: 'Secondary Amine (Cationic Salt Bridge)',
      purpose:
        'Protonated secondary amine forming the mandatory electrostatic salt bridge with conserved Asp113.',
      category: 'binding',
      smarts: '[CH][NH][CH2]',
      region: { x: 52, y: 46, width: 22, height: 26, isRing: false, label: 'Secondary Amine (Cationic Salt Bridge)' },
    },
  ],

  // Dobutamine (CID 36811)
  dobutamine: [
    {
      id: 'dobu_catechol',
      name: '3,4-Dihydroxybenzene (Catechol Ring)',
      purpose:
        'Catechol moiety anchoring myocardial beta-1 receptor binding; rapidly cleared by hepatic COMT.',
      category: 'binding',
      smarts: 'c1ccc(O)c(O)c1',
      region: { x: 8, y: 24, width: 30, height: 46, isRing: true, label: '3,4-Dihydroxybenzene (Catechol Ring)' },
    },
    {
      id: 'dobu_aralkyl_tail',
      name: '4-(4-Hydroxyphenyl)butan-2-yl Tail (Beta-1 Selectivity)',
      purpose:
        'Bulky aralkyl N-substituent conferring selective myocardial beta-1 inotropic activity without bronchodilator utility.',
      category: 'binding',
      smarts: '[CH3][CH]([CH2][CH2]c1ccc(O)cc1)[NH]',
      region: { x: 54, y: 20, width: 40, height: 52, isRing: true, label: '4-(4-Hydroxyphenyl)butan-2-yl Tail (Beta-1 Selectivity)' },
    },
    {
      id: 'dobu_amine',
      name: 'Secondary Amine (Cationic Anchor)',
      purpose:
        'Protonated secondary amine establishing the electrostatic interaction with beta-1 Asp113.',
      category: 'binding',
      smarts: '[CH2][NH][CH]',
      region: { x: 40, y: 36, width: 18, height: 24, isRing: false, label: 'Secondary Amine (Cationic Anchor)' },
    },
    {
      id: 'dobu_linker',
      name: '2-Arylethylamine Linker (COMT-Susceptible Scaffold)',
      purpose:
        'Phenethylamine bridge lacking the aliphatic beta-hydroxyl of classical catecholamines, relying on the aralkyl phenol for compensatory binding.',
      category: 'stability',
      smarts: '[NH][CH2][CH2]c1ccc(O)c(O)c1',
      region: { x: 26, y: 42, width: 28, height: 28, isRing: false, label: '2-Arylethylamine Linker (COMT-Susceptible Scaffold)' },
    },
  ],

  // Albuterol / Salbutamol (CID 2083)
  albuterol: [
    {
      id: 'alb_saligenin',
      name: 'Saligenin Nucleus (COMT-Resistant Catechol Mimic)',
      purpose:
        'Replaces the catechol 3-OH with a 3-hydroxymethyl group, preserving Ser204/Ser207 hydrogen bonding while completely preventing COMT methylation (oral & 4-6 h duration).',
      category: 'pk',
      smarts: 'c1ccc(O)c(CO)c1',
      region: { x: 8, y: 20, width: 38, height: 54, isRing: true, label: 'Saligenin Nucleus (COMT-Resistant Catechol Mimic)' },
    },
    {
      id: 'alb_tert_butyl',
      name: 'N-tert-Butyl Group (Beta-2 Selectivity Shield)',
      purpose:
        'Sterically bulky tert-butyl substituent fits the wider beta-2 hydrophobic pocket while clashing with beta-1 (~29x beta-2 selectivity) and blocking MAO deamination.',
      category: 'binding',
      smarts: '[NH][C]([CH3])([CH3])[CH3]',
      region: { x: 64, y: 22, width: 30, height: 48, isRing: false, label: 'N-tert-Butyl Group (Beta-2 Selectivity Shield)' },
    },
    {
      id: 'alb_beta_oh',
      name: '(R)-beta-Hydroxyl (3-Point H-Bond Anchor)',
      purpose:
        'Stereospecific beta-alcohol required for high-affinity beta-2 agonism under the Easson-Stedman hypothesis.',
      category: 'binding',
      smarts: '[OX2H][CH]([CH2][NH])c',
      region: { x: 42, y: 18, width: 22, height: 32, isRing: false, label: '(R)-beta-Hydroxyl (3-Point H-Bond Anchor)' },
    },
    {
      id: 'alb_amine',
      name: 'Secondary Amine (Ionic Asp113 Anchor)',
      purpose:
        'Cationic amine forming a high-affinity salt bridge with conserved Asp113 in TM3 of the beta-2 adrenoceptor.',
      category: 'binding',
      smarts: '[C][NH][CH2]',
      region: { x: 52, y: 46, width: 20, height: 26, isRing: false, label: 'Secondary Amine (Ionic Asp113 Anchor)' },
    },
  ],

  // Levalbuterol / R-Albuterol (CID 123600)
  levalbuterol: [
    {
      id: 'lev_saligenin',
      name: 'Saligenin Nucleus (COMT-Resistant Catechol Mimic)',
      purpose:
        '3-Hydroxymethyl-4-hydroxyphenyl scaffold impervious to COMT inactivation while sustaining beta-2 receptor hydrogen bonding.',
      category: 'pk',
      smarts: 'c1ccc(O)c(CO)c1',
      region: { x: 8, y: 20, width: 38, height: 54, isRing: true, label: 'Saligenin Nucleus (COMT-Resistant Catechol Mimic)' },
    },
    {
      id: 'lev_tert_butyl',
      name: 'N-tert-Butyl Group (Beta-2 Selectivity Shield)',
      purpose:
        'Bulky N-tert-butyl substituent conferring beta-2 subtype selectivity and complete resistance to MAO oxidative deamination.',
      category: 'binding',
      smarts: '[NH][C]([CH3])([CH3])[CH3]',
      region: { x: 64, y: 22, width: 30, height: 48, isRing: false, label: 'N-tert-Butyl Group (Beta-2 Selectivity Shield)' },
    },
    {
      id: 'lev_eutomer_oh',
      name: '(R)-beta-Hydroxyl Stereocenter (Pure Eutomer Anchor)',
      purpose:
        'Optically pure (R)-eutomer center conferring ~100-fold higher beta-2 affinity than the (S)-distomer and eliminating (S)-associated airway hyperreactivity.',
      category: 'binding',
      smarts: '[OX2H][CH]([CH2][NH])c',
      region: { x: 42, y: 18, width: 22, height: 32, isRing: false, label: '(R)-beta-Hydroxyl Stereocenter (Pure Eutomer Anchor)' },
    },
    {
      id: 'lev_amine',
      name: 'Secondary Amine (Ionic Asp113 Anchor)',
      purpose:
        'Protonated secondary amine anchoring the ligand to Asp113 inside the beta-2 TM3 pocket.',
      category: 'binding',
      smarts: '[C][NH][CH2]',
      region: { x: 52, y: 46, width: 20, height: 26, isRing: false, label: 'Secondary Amine (Ionic Asp113 Anchor)' },
    },
  ],

  // Pirbuterol (CID 4845)
  pirbuterol: [
    {
      id: 'pirb_pyridine',
      name: 'Pyridine Bioisosteric Ring (sp2 Nitrogen)',
      purpose:
        'Endocyclic sp2 pyridine nitrogen replaces one benzene CH of albuterol, maintaining beta-2 potency and polarity while resisting COMT.',
      category: 'stability',
      smarts: 'c1ccncc1',
      region: { x: 10, y: 24, width: 30, height: 44, isRing: true, label: 'Pyridine Bioisosteric Ring (sp2 Nitrogen)' },
    },
    {
      id: 'pirb_3_ch2oh',
      name: '3-Hydroxymethyl Group (COMT-Resistant Mimic)',
      purpose:
        'Ortho-hydroxymethyl substituent on the pyridine ring mimicking the saligenin 3-CH2OH to evade COMT 3-O-methylation.',
      category: 'pk',
      smarts: '[OX2H][CH2]c1ncccc1',
      region: { x: 8, y: 10, width: 32, height: 32, isRing: false, label: '3-Hydroxymethyl Group (COMT-Resistant Mimic)' },
    },
    {
      id: 'pirb_4_oh',
      name: '4-Pyridinol Hydroxyl (Ser204 H-Bond Donor)',
      purpose:
        'Phenolic-like pyridinol OH forming an indispensable hydrogen bond with Ser204/Ser207 on TM5 of the beta-2 receptor.',
      category: 'binding',
      smarts: '[OX2H]c1cccnc1',
      region: { x: 8, y: 58, width: 30, height: 28, isRing: false, label: '4-Pyridinol Hydroxyl (Ser204 H-Bond Donor)' },
    },
    {
      id: 'pirb_tert_butyl',
      name: 'N-tert-Butyl Group (Beta-2 Selectivity Shield)',
      purpose:
        'Sterically demanding N-tert-butyl substituent conferring high beta-2 selectivity and resistance to MAO.',
      category: 'binding',
      smarts: '[NH][C]([CH3])([CH3])[CH3]',
      region: { x: 64, y: 24, width: 30, height: 46, isRing: false, label: 'N-tert-Butyl Group (Beta-2 Selectivity Shield)' },
    },
    {
      id: 'pirb_beta_oh',
      name: 'beta-Hydroxyl (Ethanolamine H-Bond Anchor)',
      purpose:
        'Aliphatic beta-hydroxyl forming the third point of receptor attachment in the ethanolamine pharmacophore.',
      category: 'binding',
      smarts: '[OX2H][CH]([CH2][NH])c',
      region: { x: 42, y: 20, width: 22, height: 32, isRing: false, label: 'beta-Hydroxyl (Ethanolamine H-Bond Anchor)' },
    },
  ],

  // Salmeterol (CID 5152)
  salmeterol: [
    {
      id: 'salm_saligenin',
      name: 'Saligenin Head Group (COMT-Resistant Warhead)',
      purpose:
        'Active beta-2 agonist pharmacophore head that repeatedly stimulates the orthosteric site while anchored by the lipophilic tail.',
      category: 'binding',
      smarts: 'c1ccc(O)c(CO)c1',
      region: { x: 6, y: 24, width: 26, height: 48, isRing: true, label: 'Saligenin Head Group (COMT-Resistant Warhead)' },
    },
    {
      id: 'salm_tail',
      name: '11-Atom Lipophilic Phenylalkoxyalkyl Tail (Exosite Anchor)',
      purpose:
        'Extended lipophilic aryloxyalkyl chain that anchors irreversibly into a hydrophobic exosite adjacent to the beta-2 receptor, yielding 12-hour LABA duration.',
      category: 'pk',
      smarts: 'CCCCCOCCCCc1ccccc1',
      region: { x: 52, y: 20, width: 44, height: 52, isRing: true, label: '11-Atom Lipophilic Phenylalkoxyalkyl Tail (Exosite Anchor)' },
    },
    {
      id: 'salm_beta_oh',
      name: '(R)-beta-Hydroxyl (3-Point H-Bond Anchor)',
      purpose:
        'Chiral beta-hydroxyl mediating stereoselective TM6/TM7 interaction.',
      category: 'binding',
      smarts: '[OX2H][CH]([CH2][NH])c',
      region: { x: 30, y: 18, width: 18, height: 28, isRing: false, label: '(R)-beta-Hydroxyl (3-Point H-Bond Anchor)' },
    },
    {
      id: 'salm_amine',
      name: 'Secondary Amine (Ionic Asp113 Anchor)',
      purpose:
        'Cationic secondary amine forming an ionic salt bridge with Asp113.',
      category: 'binding',
      smarts: '[CH2][NH][CH2]',
      region: { x: 36, y: 48, width: 16, height: 24, isRing: false, label: 'Secondary Amine (Ionic Asp113 Anchor)' },
    },
  ],

  // Formoterol (CID 3410)
  formoterol: [
    {
      id: 'form_formamido',
      name: '3-Formamido Group (COMT-Resistant Formanilide)',
      purpose:
        'Replaces the catechol 3-OH with -NH-CHO, preserving H-bond donor capacity while completely preventing COMT methylation.',
      category: 'pk',
      smarts: '[OX1]=[CH][NH]c1ccccc1',
      region: { x: 8, y: 14, width: 32, height: 34, isRing: false, label: '3-Formamido Group (COMT-Resistant Formanilide)' },
    },
    {
      id: 'form_phenol',
      name: '4-Phenolic Hydroxyl (Ser204 H-Bond Donor)',
      purpose:
        'Essential phenolic OH donating a hydrogen bond to Ser204 in the beta-2 TM5 binding pocket.',
      category: 'binding',
      smarts: '[OX2H]c1ccc([CH])cc1',
      region: { x: 8, y: 50, width: 30, height: 34, isRing: false, label: '4-Phenolic Hydroxyl (Ser204 H-Bond Donor)' },
    },
    {
      id: 'form_aralkyl',
      name: 'N-(4-Methoxyphenyl)isopropyl Tail (Membrane Microdepot)',
      purpose:
        'Moderately lipophilic aralkyl tail partitions into the plasmalemma lipid bilayer, enabling rapid 1-3 min onset plus 12-hour sustained bronchodilation.',
      category: 'pk',
      smarts: 'COc1ccc(CC(C)[NH])cc1',
      region: { x: 56, y: 20, width: 38, height: 52, isRing: true, label: 'N-(4-Methoxyphenyl)isopropyl Tail (Membrane Microdepot)' },
    },
    {
      id: 'form_beta_oh',
      name: 'beta-Hydroxyl (Ethanolamine H-Bond Anchor)',
      purpose:
        'Aliphatic beta-hydroxyl engaging the stereospecific adrenoceptor H-bond network.',
      category: 'binding',
      smarts: '[OX2H][CH]([CH2][NH])c',
      region: { x: 38, y: 24, width: 18, height: 30, isRing: false, label: 'beta-Hydroxyl (Ethanolamine H-Bond Anchor)' },
    },
  ],

  // Indacaterol (CID 6918554)
  indacaterol: [
    {
      id: 'inda_carbostyril',
      name: '8-Hydroxyquinolin-2(1H)-one Core (Carbostyril Catechol Mimic)',
      purpose:
        'Bicyclic 8-hydroxycarbostyril ring mimics the catechol hydrogen-bonding network with high intrinsic efficacy while completely resisting COMT.',
      category: 'binding',
      smarts: 'O=c1ccc2cccc(O)c2[nH]1',
      region: { x: 6, y: 20, width: 34, height: 54, isRing: true, label: '8-Hydroxyquinolin-2(1H)-one Core (Carbostyril Catechol Mimic)' },
    },
    {
      id: 'inda_diethylindan',
      name: '5,6-Diethylindan-2-yl Tail (Lipid Raft Ultra-LABA Anchor)',
      purpose:
        'Rigid, highly lipophilic bicyclic indane tail partitions deeply into membrane lipid rafts, creating a 24-hour once-daily microdepot with 5-min onset.',
      category: 'pk',
      smarts: 'CCc1cc2CC([NH])Cc2cc1CC',
      region: { x: 58, y: 20, width: 36, height: 54, isRing: true, label: '5,6-Diethylindan-2-yl Tail (Lipid Raft Ultra-LABA Anchor)' },
    },
    {
      id: 'inda_beta_oh',
      name: '(R)-beta-Hydroxyl (Easson-Stedman Anchor)',
      purpose:
        'Chiral beta-hydroxyl forming the stereoselective H-bond anchor distinct from the carbostyril 8-OH.',
      category: 'binding',
      smarts: '[OX2H][CH]([CH2][NH])c',
      region: { x: 38, y: 18, width: 20, height: 30, isRing: false, label: '(R)-beta-Hydroxyl (Easson-Stedman Anchor)' },
    },
    {
      id: 'inda_amine',
      name: 'Secondary Amine (Ionic Asp113 Anchor)',
      purpose:
        'Protonated secondary amine establishing the electrostatic bond with TM3 Asp113.',
      category: 'binding',
      smarts: '[CH][NH][CH2]',
      region: { x: 46, y: 46, width: 16, height: 26, isRing: false, label: 'Secondary Amine (Ionic Asp113 Anchor)' },
    },
  ],

  // Olodaterol (CID 11504295)
  olodaterol: [
    {
      id: 'olo_benzoxazinone',
      name: '6-Hydroxy-2H-1,4-benzoxazin-3(4H)-one Core (COMT-Resistant)',
      purpose:
        'Rigid bicyclic benzoxazinone catechol isostere forming optimal TM5 H-bonds with complete resistance to COMT methylation.',
      category: 'binding',
      smarts: 'O=C1COc2c(N1)cc(O)cc2',
      region: { x: 6, y: 20, width: 34, height: 54, isRing: true, label: '6-Hydroxy-2H-1,4-benzoxazin-3(4H)-one Core (COMT-Resistant)' },
    },
    {
      id: 'olo_tail',
      name: '4-Methoxyphenyl-gem-dimethyl Tail (MAO-Shielded Depot)',
      purpose:
        'gem-Dimethyl branched lipophilic aralkyl tail shields the amine from MAO cleavage and sustains 24-hour once-daily beta-2 agonism.',
      category: 'pk',
      smarts: 'COc1ccc(CC(C)(C)[NH])cc1',
      region: { x: 56, y: 20, width: 38, height: 52, isRing: true, label: '4-Methoxyphenyl-gem-dimethyl Tail (MAO-Shielded Depot)' },
    },
    {
      id: 'olo_beta_oh',
      name: '(R)-beta-Hydroxyl (3-Point Receptor Anchor)',
      purpose:
        'Stereospecific beta-hydroxyl required for high-affinity beta-2 agonism.',
      category: 'binding',
      smarts: '[OX2H][CH]([CH2][NH])c',
      region: { x: 38, y: 18, width: 20, height: 30, isRing: false, label: '(R)-beta-Hydroxyl (3-Point Receptor Anchor)' },
    },
    {
      id: 'olo_amine',
      name: 'Secondary Amine (Ionic Salt Bridge)',
      purpose:
        'Cationic amine forming an ionic interaction with Asp113 of the beta-2 receptor.',
      category: 'binding',
      smarts: '[C][NH][CH2]',
      region: { x: 46, y: 46, width: 16, height: 26, isRing: false, label: 'Secondary Amine (Ionic Salt Bridge)' },
    },
  ],

  // Vilanterol (CID 10184665)
  vilanterol: [
    {
      id: 'vila_saligenin',
      name: 'Saligenin Head Group (COMT-Resistant Warhead)',
      purpose:
        'Albuterol-like saligenin core mediating selective beta-2 activation without COMT vulnerability.',
      category: 'binding',
      smarts: 'c1ccc(O)c(CO)c1',
      region: { x: 6, y: 24, width: 26, height: 48, isRing: true, label: 'Saligenin Head Group (COMT-Resistant Warhead)' },
    },
    {
      id: 'vila_dichlorobenzyl',
      name: '2,6-Dichlorobenzyl Ether Terminal Ring (Exosite Anchor)',
      purpose:
        'Lipophilic dihaloaromatic cap engaging the beta-2 hydrophobic exosite for 24-hour ultra-LABA retention.',
      category: 'binding',
      smarts: 'Clc1cccc(Cl)c1CO',
      region: { x: 68, y: 20, width: 28, height: 52, isRing: true, label: '2,6-Dichlorobenzyl Ether Terminal Ring (Exosite Anchor)' },
    },
    {
      id: 'vila_linker',
      name: 'Polyether-Alkyl Linker (CYP3A4 Soft-Drug Cleavage Site)',
      purpose:
        'Extended 2-ethoxyethyl-hexyloxy chain providing ideal exosite spacing while allowing rapid CYP3A4 O-dealkylation of swallowed drug (<1% oral F).',
      category: 'pk',
      smarts: 'COCCOCCCCCC[NH]',
      region: { x: 34, y: 36, width: 34, height: 30, isRing: false, label: 'Polyether-Alkyl Linker (CYP3A4 Soft-Drug Cleavage Site)' },
    },
    {
      id: 'vila_beta_oh',
      name: '(R)-beta-Hydroxyl (Easson-Stedman Anchor)',
      purpose:
        'Stereospecific beta-alcohol forming a key H-bond inside the orthosteric pocket.',
      category: 'binding',
      smarts: '[OX2H][CH]([CH2][NH])c',
      region: { x: 26, y: 18, width: 16, height: 28, isRing: false, label: '(R)-beta-Hydroxyl (Easson-Stedman Anchor)' },
    },
  ],

  // Ipratropium bromide (CID 25897919)
  ipratropium: [
    {
      id: 'ipra_tropane',
      name: 'Quaternary Ammonium Tropane Core (Permanent Cation)',
      purpose:
        'Permanent pH-independent +1 charge prevents oral absorption (<2%) and BBB penetration, restricting anticholinergic action to the airways.',
      category: 'pk',
      smarts: '[N+1]1[CH]2CC[CH]1C[CH]C2',
      region: { x: 10, y: 22, width: 34, height: 52, isRing: true, label: 'Quaternary Ammonium Tropane Core (Permanent Cation)' },
    },
    {
      id: 'ipra_isopropyl',
      name: 'N-Isopropyl Substituent (Quaternizing Group)',
      purpose:
        'N-isopropyl quaternization of atropine yields a non-selective M1/M2/M3 SAMA with rapid 15-min onset and 4-6 h duration.',
      category: 'binding',
      smarts: '[N+1][CH]([CH3])[CH3]',
      region: { x: 8, y: 10, width: 26, height: 28, isRing: false, label: 'N-Isopropyl Substituent (Quaternizing Group)' },
    },
    {
      id: 'ipra_tropic_ester',
      name: 'Tropic Acid Ester Linkage (M3 Binding & Hydrolysis Site)',
      purpose:
        'Aromatic ester mimicking acetylcholine dipole spacing for muscarinic blockade; hydrolyzed by tissue/plasma esterases.',
      category: 'binding',
      smarts: 'OC(=O)[CH]([CH2][OH])c1ccccc1',
      region: { x: 46, y: 24, width: 46, height: 52, isRing: true, label: 'Tropic Acid Ester Linkage (M3 Binding & Hydrolysis Site)' },
    },
    {
      id: 'ipra_hydroxymethyl',
      name: 'Hydroxymethyl Group (H-Bond Donor)',
      purpose:
        'Primary alcohol on the tropate alpha-carbon contributing an extra hydrogen bond inside the muscarinic binding pocket.',
      category: 'binding',
      smarts: '[OX2H][CH2][CH]C(=O)',
      region: { x: 54, y: 12, width: 26, height: 26, isRing: false, label: 'Hydroxymethyl Group (H-Bond Donor)' },
    },
  ],

  // Tiotropium bromide (CID 5487426)
  tiotropium: [
    {
      id: 'tio_scopine',
      name: 'Quaternary N,N-Dimethylscopine Core (Permanent Cation)',
      purpose:
        'Permanently charged bicyclic scopine head blocks BBB penetration and systemic absorption while anchoring to Asp147 of M3.',
      category: 'pk',
      smarts: 'C[N+]1(C)[CH;R][CH2;R][CH;R][CH2;R][CH;R]1',
      region: { x: 8, y: 20, width: 36, height: 54, isRing: true, label: 'Quaternary N,N-Dimethylscopine Core (Permanent Cation)' },
    },
    {
      id: 'tio_epoxide',
      name: 'Scopine Epoxide Bridge (Rigidified Ring)',
      purpose:
        'Conformationally locks the bicyclic tropane cage and provides polar H-bond acceptor character distinguishing scopine from atropine.',
      category: 'stability',
      smarts: '[C;R]1[O;R][C;R]1',
      region: { x: 12, y: 58, width: 22, height: 24, isRing: true, label: 'Scopine Epoxide Bridge (Rigidified Ring)' },
    },
    {
      id: 'tio_dithienyl',
      name: 'Di-(2-thienyl)glycolate Ester (M3 Kinetic Selectivity)',
      purpose:
        'Bulky lipophilic bis-thiophene rings lodge tightly in the M3 hydrophobic cleft, producing kinetic selectivity (M3 t1/2 ~35 h vs M2 ~3.6 h).',
      category: 'binding',
      smarts: 'OC(=O)C(O)(c1cccs1)c2cccs2',
      region: { x: 46, y: 20, width: 48, height: 56, isRing: true, label: 'Di-(2-thienyl)glycolate Ester (M3 Kinetic Selectivity)' },
    },
    {
      id: 'tio_alpha_oh',
      name: 'alpha-Hydroxyl Group (M3 Hydrogen-Bond Donor)',
      purpose:
        'Tertiary glycolate OH forms a critical hydrogen bond with Asn507 in the M3 binding pocket, slowing receptor off-rate.',
      category: 'binding',
      smarts: '[OX2H][CX4](C(=O)O)(c)c',
      region: { x: 48, y: 12, width: 24, height: 26, isRing: false, label: 'alpha-Hydroxyl Group (M3 Hydrogen-Bond Donor)' },
    },
  ],

  // Aclidinium bromide (CID 11434515)
  aclidinium: [
    {
      id: 'acli_quinuclidine',
      name: 'Quinuclidine Quaternary Nitrogen (Permanent Cation)',
      purpose:
        'Symmetrical bicyclic quaternary ammonium cation anchoring the M3 receptor Asp147 salt bridge while preventing CNS entry.',
      category: 'binding',
      smarts: '[N+1]12CCC(CC1)CC2',
      region: { x: 26, y: 24, width: 28, height: 48, isRing: true, label: 'Quinuclidine Quaternary Nitrogen (Permanent Cation)' },
    },
    {
      id: 'acli_dithienyl',
      name: 'Dithienyl Glycolate Ester (Soft-Drug Hydrolysis Site)',
      purpose:
        'Potent M3 antagonist ester designed for ultra-rapid plasma butyrylcholinesterase cleavage (t1/2 ~2.4 min), minimizing systemic dry mouth.',
      category: 'pk',
      smarts: 'OC(=O)C(O)(c1cccs1)c2cccs2',
      region: { x: 54, y: 20, width: 42, height: 54, isRing: true, label: 'Dithienyl Glycolate Ester (Soft-Drug Hydrolysis Site)' },
    },
    {
      id: 'acli_phenoxypropyl',
      name: 'Phenoxypropyl Substituent (Lipophilic Tail)',
      purpose:
        'N-Phenoxypropyl quaternizing tail enhances M3 receptor occupancy and pulmonary tissue retention.',
      category: 'binding',
      smarts: '[N+1]CCCOc1ccccc1',
      region: { x: 4, y: 24, width: 26, height: 48, isRing: true, label: 'Phenoxypropyl Substituent (Lipophilic Tail)' },
    },
    {
      id: 'acli_alpha_oh',
      name: 'alpha-Hydroxyl Group (M3 Hydrogen-Bond Donor)',
      purpose:
        'Glycolate tertiary hydroxyl anchoring M3 Asn507 for high-affinity muscarinic blockade.',
      category: 'binding',
      smarts: '[OX2H][CX4](C(=O)O)(c)c',
      region: { x: 56, y: 12, width: 22, height: 24, isRing: false, label: 'alpha-Hydroxyl Group (M3 Hydrogen-Bond Donor)' },
    },
  ],

  // Umeclidinium bromide (CID 11519069)
  umeclidinium: [
    {
      id: 'ume_quinuclidine',
      name: 'Quaternary Quinuclidine Nitrogen (Permanent Cation)',
      purpose:
        'Permanent cationic bicyclic head restricts distribution to the lung and engages M3 Asp147.',
      category: 'pk',
      smarts: '[N+1]12CCC(CC1)CC2',
      region: { x: 26, y: 24, width: 28, height: 48, isRing: true, label: 'Quaternary Quinuclidine Nitrogen (Permanent Cation)' },
    },
    {
      id: 'ume_benzhydrol',
      name: '1,1-Diphenylmethanol Motif (Esterase-Resistant)',
      purpose:
        'Direct C-C linkage replaces the labile ester of tiotropium/aclidinium, conferring complete resistance to plasma esterases for 24-hour once-daily LAMA activity.',
      category: 'stability',
      smarts: 'OC(c1ccccc1)c2ccccc2',
      region: { x: 54, y: 20, width: 42, height: 54, isRing: true, label: '1,1-Diphenylmethanol Motif (Esterase-Resistant)' },
    },
    {
      id: 'ume_benzyloxyethyl',
      name: '2-(Benzyloxy)ethyl Substituent (M3 Auxiliary Pocket)',
      purpose:
        'Lipophilic N-substituent occupying the M3 receptor auxiliary pocket to slow receptor dissociation.',
      category: 'binding',
      smarts: '[N+1]CCOCc1ccccc1',
      region: { x: 4, y: 24, width: 28, height: 48, isRing: true, label: '2-(Benzyloxy)ethyl Substituent (M3 Auxiliary Pocket)' },
    },
    {
      id: 'ume_carbinol',
      name: 'Tertiary Carbinol (-OH, M3 H-Bond Anchor)',
      purpose:
        'Tertiary hydroxyl group donating a high-affinity hydrogen bond to M3 Asn507.',
      category: 'binding',
      smarts: '[OX2H][CX4](c)(c)[C;R]',
      region: { x: 56, y: 12, width: 22, height: 24, isRing: false, label: 'Tertiary Carbinol (-OH, M3 H-Bond Anchor)' },
    },
  ],

  // Glycopyrrolate / Glycopyrronium (CID 11693)
  glycopyrrolate: [
    {
      id: 'glyco_pyrrolidinium',
      name: 'Quaternary 1,1-Dimethylpyrrolidinium (Permanent Cation)',
      purpose:
        'Permanently charged 5-membered pyrrolidinium ring blocks BBB entry and limits oral bioavailability.',
      category: 'pk',
      smarts: 'C[N+]1(C)CCCC1',
      region: { x: 8, y: 24, width: 32, height: 48, isRing: true, label: 'Quaternary 1,1-Dimethylpyrrolidinium (Permanent Cation)' },
    },
    {
      id: 'glyco_ester',
      name: 'Cyclopentylmandelate Ester (M3 Pharmacophore)',
      purpose:
        'Bulky hydrophobic-polar ester acyl moiety conferring potent competitive antagonism at airway M3 receptors.',
      category: 'binding',
      smarts: 'OC(=O)C(O)(c1ccccc1)C2CCCC2',
      region: { x: 44, y: 20, width: 50, height: 56, isRing: true, label: 'Cyclopentylmandelate Ester (M3 Pharmacophore)' },
    },
    {
      id: 'glyco_cyclopentyl',
      name: 'Cyclopentyl Ring (Lipophilic Pocket Anchor)',
      purpose:
        'Alicyclic cyclopentyl ring optimizing van der Waals complementarity in the muscarinic hydrophobic subpocket.',
      category: 'binding',
      smarts: 'C1CCCC1',
      region: { x: 66, y: 52, width: 26, height: 32, isRing: true, label: 'Cyclopentyl Ring (Lipophilic Pocket Anchor)' },
    },
    {
      id: 'glyco_oh',
      name: 'Tertiary Hydroxyl Group (H-Bond Donor)',
      purpose:
        'Mandelate alpha-hydroxyl enhancing M3 binding affinity via hydrogen bonding.',
      category: 'binding',
      smarts: '[OX2H][CX4](C(=O)O)(c)C',
      region: { x: 46, y: 12, width: 22, height: 24, isRing: false, label: 'Tertiary Hydroxyl Group (H-Bond Donor)' },
    },
  ],

  // Darifenacin (CID 444031)
  darifenacin: [
    {
      id: 'dari_diphenylacetamide',
      name: 'Diphenylacetamide Moiety (Bladder M3 Anchor)',
      purpose:
        'Neutral amide-diphenyl pharmacophore conferring 9-12x selectivity for bladder M3 receptors over M1/M2 (OAB therapy, not asthma/COPD).',
      category: 'binding',
      smarts: 'NC(=O)C(c1ccccc1)c2ccccc2',
      region: { x: 8, y: 20, width: 40, height: 54, isRing: true, label: 'Diphenylacetamide Moiety (Bladder M3 Anchor)' },
    },
    {
      id: 'dari_pyrrolidine',
      name: 'Pyrrolidine Tertiary Amine (Oral Bioavailable Scaffold)',
      purpose:
        'Ionizable tertiary amine (unlike quaternary LAMAs) enabling oral absorption and systemic detrusor M3 blockade.',
      category: 'pk',
      smarts: 'C1CCNC1',
      region: { x: 46, y: 30, width: 22, height: 38, isRing: true, label: 'Pyrrolidine Tertiary Amine (Oral Bioavailable Scaffold)' },
    },
    {
      id: 'dari_dihydrobenzofuran',
      name: 'Dihydrobenzofuran Substituent (M3 Selectivity Tail)',
      purpose:
        'Bicyclic aryl-ether tail engaging the M3 exosite pocket to drive M3 subtype selectivity.',
      category: 'binding',
      smarts: 'CCc1ccc2OCCc2c1',
      region: { x: 66, y: 22, width: 30, height: 50, isRing: true, label: 'Dihydrobenzofuran Substituent (M3 Selectivity Tail)' },
    },
  ],

  // Trihexyphenidyl (CID 5572)
  trihexyphenidyl: [
    {
      id: 'trihex_piperidine',
      name: 'Piperidine Tertiary Amine (CNS-Penetrant Base)',
      purpose:
        'Lipophilic tertiary amine exists partially unionized at pH 7.4, readily crossing the BBB for central antiparkinsonian action (not inhaled COPD therapy).',
      category: 'pk',
      smarts: 'C1CCNCC1',
      region: { x: 64, y: 24, width: 30, height: 48, isRing: true, label: 'Piperidine Tertiary Amine (CNS-Penetrant Base)' },
    },
    {
      id: 'trihex_cyclohexyl',
      name: 'Cyclohexyl Ring (Lipophilic BBB Penetrant)',
      purpose:
        'High-logP alicyclic ring driving central nervous system penetration and hydrophobic M1/M3 pocket binding.',
      category: 'pk',
      smarts: 'C1CCCCC1',
      region: { x: 8, y: 50, width: 30, height: 36, isRing: true, label: 'Cyclohexyl Ring (Lipophilic BBB Penetrant)' },
    },
    {
      id: 'trihex_phenyl',
      name: 'Phenyl Ring (Aromatic Receptor Contact)',
      purpose:
        'Planar aromatic ring pairing with the cyclohexyl ring to occupy the muscarinic antagonist hydrophobic pocket.',
      category: 'binding',
      smarts: 'c1ccccc1',
      region: { x: 8, y: 14, width: 30, height: 34, isRing: true, label: 'Phenyl Ring (Aromatic Receptor Contact)' },
    },
    {
      id: 'trihex_propanol',
      name: 'Tertiary Amino-Propanol Linker (H-Bond Donor)',
      purpose:
        'Three-carbon amino-alcohol bridge providing the hydrogen-bond donor and optimal N-to-O distance for muscarinic blockade.',
      category: 'binding',
      smarts: '[OX2H]C(c)(C)[CH2][CH2]N',
      region: { x: 36, y: 28, width: 30, height: 34, isRing: false, label: 'Tertiary Amino-Propanol Linker (H-Bond Donor)' },
    },
  ],

  // Atropine (Prototype Tertiary Anticholinergic)
  atropine: [
    {
      id: 'atro_tropane',
      name: 'Tertiary Tropane Core (BBB-Penetrant Scaffold)',
      purpose:
        'Unquaternized tertiary amine penetrates the blood-brain barrier and systemic circulation, causing CNS delirium and dry mouth (motivating quaternization to ipratropium).',
      category: 'pk',
      smarts: 'CN1C2CCC1CC(C2)',
      region: { x: 10, y: 24, width: 34, height: 50, isRing: true, label: 'Tertiary Tropane Core (BBB-Penetrant Scaffold)' },
    },
    {
      id: 'atro_tropic_ester',
      name: 'Tropic Acid Ester (Muscarinic Pharmacophore)',
      purpose:
        'Aromatic ester moiety providing competitive blockade across M1-M5 muscarinic acetylcholine receptors.',
      category: 'binding',
      smarts: 'OC(=O)C(CO)c1ccccc1',
      region: { x: 46, y: 24, width: 46, height: 50, isRing: true, label: 'Tropic Acid Ester (Muscarinic Pharmacophore)' },
    },
    {
      id: 'atro_hydroxymethyl',
      name: 'Hydroxymethyl Group (H-Bond Donor)',
      purpose:
        'Primary alcohol on the tropate chiral carbon forming a key H-bond in the muscarinic orthosteric site.',
      category: 'binding',
      smarts: '[OX2H][CH2][CH](C(=O)O)c',
      region: { x: 52, y: 12, width: 24, height: 24, isRing: false, label: 'Hydroxymethyl Group (H-Bond Donor)' },
    },
  ],

  // Hydrocortisone / Cortisol (CID 5754)
  hydrocortisone: [
    {
      id: 'hydro_enone',
      name: 'Delta-4-3-ketone Ring A (Endogenous Enone)',
      purpose:
        'Conjugated A-ring C3-ketone and C4=C5 double bond forming an indispensable hydrogen bond with Arg611 and Gln570 in the glucocorticoid receptor.',
      category: 'binding',
      smarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
      region: { x: 6, y: 34, width: 28, height: 48, isRing: true, label: 'Delta-4-3-ketone Ring A (Endogenous Enone)' },
    },
    {
      id: 'hydro_17_oh',
      name: '17alpha-Hydroxyl Group (GR Pocket Contact)',
      purpose:
        'Eliminates pure mineralocorticoid selectivity and contributes to glucocorticoid potency in the D-ring pocket.',
      category: 'binding',
      smarts: '[OX2H][C;R](C(=O)CO)',
      region: { x: 58, y: 42, width: 22, height: 28, isRing: false, label: '17alpha-Hydroxyl Group (GR Pocket Contact)' },
    },
    {
      id: 'hydro_c21_ketol',
      name: 'C21-Hydroxyl-20-ketone Side Chain (GR & Prodrug Site)',
      purpose:
        'Dihydroxyacetone side chain participating in H-bonding at the GR D-ring subpocket and serving as the esterification site for water-soluble IV prodrugs.',
      category: 'binding',
      smarts: '[OX2H][CH2;!R]C(=O)',
      region: { x: 70, y: 14, width: 26, height: 34, isRing: false, label: 'C21-Hydroxyl-20-ketone Side Chain (GR & Prodrug Site)' },
    },
    {
      id: 'hydro_steroid_core',
      name: 'Pregnane Steroid Core (Tetracyclic Framework)',
      purpose:
        'Rigid trans-fused 6-6-6-5 cyclopentanoperhydrophenanthrene skeleton orienting the Ring A enone, C11beta-OH, and C17/C21 pharmacophores in 3D space.',
      category: 'stability',
      smarts: '[#6;R]1~[#6;R]~[#6;R]~[#6;R]2~[#6;R](~[#6;R]~1)~[#6;R]~[#6;R]~[#6;R]1~[#6;R]~2~[#6;R]~[#6;R]~[#6;R]2~[#6;R]~[#6;R]~[#6;R]~[#6;R]~1~2',
      region: { x: 24, y: 28, width: 48, height: 50, isRing: true, label: 'Pregnane Steroid Core (Tetracyclic Framework)' },
    },
  ],

  // Cortisone (CID 222786)
  cortisone: [
    {
      id: 'cort_11_ketone',
      name: '11-Ketone Prodrug Motif (Requires 11beta-HSD1)',
      purpose:
        'Inert 11-ketone cannot donate the required H-bond to GR Asn564; must be reduced by hepatic 11beta-HSD1 into active hydrocortisone (ineffective topically).',
      category: 'prodrug',
      smarts: 'O=[C;R]([CH;R])[CH2;R][CX4H0;R]',
      region: { x: 42, y: 16, width: 26, height: 32, isRing: false, label: '11-Ketone Prodrug Motif (Requires 11beta-HSD1)' },
    },
    {
      id: 'cort_enone',
      name: 'Delta-4-3-ketone Ring A',
      purpose:
        'Conjugated A-ring enone anchoring Arg611/Gln570 upon bioactivation to cortisol.',
      category: 'binding',
      smarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
      region: { x: 6, y: 34, width: 28, height: 48, isRing: true, label: 'Delta-4-3-ketone Ring A' },
    },
    {
      id: 'cort_17_oh',
      name: '17alpha-Hydroxyl Group',
      purpose:
        'Alpha-oriented C17 hydroxyl supporting glucocorticoid receptor fit.',
      category: 'binding',
      smarts: '[OX2H][C;R](C(=O)CO)',
      region: { x: 58, y: 44, width: 22, height: 28, isRing: false, label: '17alpha-Hydroxyl Group' },
    },
    {
      id: 'cort_c21_ketol',
      name: 'C21-Hydroxyl-20-ketone Side Chain',
      purpose:
        'Alpha-ketol side chain engaging the GR D-ring polar subpocket.',
      category: 'binding',
      smarts: '[OX2H][CH2;!R]C(=O)',
      region: { x: 70, y: 14, width: 26, height: 34, isRing: false, label: 'C21-Hydroxyl-20-ketone Side Chain' },
    },
  ],

  // Prednisolone (CID 5755)
  prednisolone: [
    {
      id: 'predl_dienone',
      name: 'Delta-1,4-diene-3-one Ring A (4x GR Potency)',
      purpose:
        'C1=C2 unsaturation flattens Ring A, increasing glucocorticoid potency ~4-fold while decreasing mineralocorticoid salt retention and slowing A-ring reduction.',
      category: 'binding',
      smarts: 'O=C1C=C[C;R]([CH3])[C;R]=C1',
      region: { x: 6, y: 34, width: 28, height: 48, isRing: true, label: 'Delta-1,4-diene-3-one Ring A (4x GR Potency)' },
    },
    {
      id: 'predl_17_oh',
      name: '17alpha-Hydroxyl Group',
      purpose:
        'C17alpha-hydroxyl stabilizing the glucocorticoid receptor ligand-binding domain.',
      category: 'binding',
      smarts: '[OX2H][C;R](C(=O)CO)',
      region: { x: 58, y: 44, width: 22, height: 28, isRing: false, label: '17alpha-Hydroxyl Group' },
    },
    {
      id: 'predl_c21_ketol',
      name: 'C21-Hydroxyl-20-ketone Side Chain',
      purpose:
        'C20-ketone and C21-alcohol mediating polar contacts in the D-ring pocket.',
      category: 'binding',
      smarts: '[OX2H][CH2;!R]C(=O)',
      region: { x: 70, y: 14, width: 26, height: 34, isRing: false, label: 'C21-Hydroxyl-20-ketone Side Chain' },
    },
    {
      id: 'predl_steroid_core',
      name: 'Pregnane Steroid Core (Tetracyclic Framework)',
      purpose:
        'Active glucocorticoid tetracyclic scaffold requiring no hepatic 11beta-HSD1 bioactivation (safe in hepatic failure).',
      category: 'stability',
      smarts: '[#6;R]1~[#6;R]~[#6;R]~[#6;R]2~[#6;R](~[#6;R]~1)~[#6;R]~[#6;R]~[#6;R]1~[#6;R]~2~[#6;R]~[#6;R]~[#6;R]2~[#6;R]~[#6;R]~[#6;R]~[#6;R]~1~2',
      region: { x: 24, y: 28, width: 48, height: 50, isRing: true, label: 'Pregnane Steroid Core (Tetracyclic Framework)' },
    },
  ],

  // Prednisone (CID 5865)
  prednisone: [
    {
      id: 'predn_dienone',
      name: 'Delta-1,4-diene-3-one Ring A',
      purpose:
        'Flattened cross-conjugated dienone conferring 4x anti-inflammatory potency once reduced to prednisolone.',
      category: 'binding',
      smarts: 'O=C1C=C[C;R]([CH3])[C;R]=C1',
      region: { x: 6, y: 34, width: 28, height: 48, isRing: true, label: 'Delta-1,4-diene-3-one Ring A' },
    },
    {
      id: 'predn_11_ketone',
      name: '11-Ketone Prodrug Motif (Requires 11beta-HSD1)',
      purpose:
        'Inactive 11-ketone prodrug reduced by hepatic 11beta-HSD1 to active 11beta-OH prednisolone; use prednisolone directly in severe liver disease.',
      category: 'prodrug',
      smarts: 'O=[C;R]([CH;R])[CH2;R][CX4H0;R]',
      region: { x: 42, y: 16, width: 26, height: 32, isRing: false, label: '11-Ketone Prodrug Motif (Requires 11beta-HSD1)' },
    },
    {
      id: 'predn_17_oh',
      name: '17alpha-Hydroxyl Group',
      purpose:
        'C17alpha-hydroxyl contributing to glucocorticoid selectivity.',
      category: 'binding',
      smarts: '[OX2H][C;R](C(=O)CO)',
      region: { x: 58, y: 44, width: 22, height: 28, isRing: false, label: '17alpha-Hydroxyl Group' },
    },
    {
      id: 'predn_c21_ketol',
      name: 'C21-Hydroxyl-20-ketone Side Chain',
      purpose:
        'Polar alpha-ketol side chain engaging the D-ring pocket.',
      category: 'binding',
      smarts: '[OX2H][CH2;!R]C(=O)',
      region: { x: 70, y: 14, width: 26, height: 34, isRing: false, label: 'C21-Hydroxyl-20-ketone Side Chain' },
    },
  ],

  // Methylprednisolone (CID 6741)
  methylprednisolone: [
    {
      id: 'mepred_methyl',
      name: '6alpha-Methyl Group (Zero Salt Retention)',
      purpose:
        'Methyl substitution sterically hinders metabolic reduction and virtually abolishes mineralocorticoid salt retention (5x GR potency, 0x MR).',
      category: 'pk',
      smarts: '[CH3][CH;R][C;R]=[CH]',
      region: { x: 26, y: 66, width: 24, height: 24, isRing: false, label: '6alpha-Methyl Group (Zero Salt Retention)' },
    },
    {
      id: 'mepred_dienone',
      name: 'Delta-1,4-diene-3-one Ring A',
      purpose:
        'Planar A-ring dienone boosting GR affinity and slowing hepatic A-ring reduction.',
      category: 'binding',
      smarts: 'O=C1C=C[C;R]([CH3])[C;R]=C1',
      region: { x: 6, y: 34, width: 28, height: 48, isRing: true, label: 'Delta-1,4-diene-3-one Ring A' },
    },
    {
      id: 'mepred_11_oh',
      name: '11beta-Hydroxyl Group (Asn564 H-Bond Donor)',
      purpose:
        'Essential 11beta-OH donating a hydrogen bond to GR Asn564 without requiring hepatic activation.',
      category: 'binding',
      smarts: '[OX2H][CH;R][CH2;R][C;R]([CH3])',
      region: { x: 40, y: 16, width: 24, height: 28, isRing: false, label: '11beta-Hydroxyl Group (Asn564 H-Bond Donor)' },
    },
    {
      id: 'mepred_c21_ketol',
      name: 'C21-Hydroxyl-20-ketone Side Chain',
      purpose:
        'C20-ketone and C21-alcohol mediating D-ring hydrogen bonding and IV succinate prodrug esterification.',
      category: 'binding',
      smarts: '[OX2H][CH2;!R]C(=O)',
      region: { x: 70, y: 14, width: 26, height: 34, isRing: false, label: 'C21-Hydroxyl-20-ketone Side Chain' },
    },
  ],

  // Dexamethasone (CID 5743)
  dexamethasone: [
    {
      id: 'dex_9_fluoro',
      name: '9alpha-Fluoro Substituent (25x Potency Enhancer)',
      purpose:
        'Strongly electronegative 9alpha-fluorine inductively acidifies the adjacent 11beta-OH, strengthening its H-bond to Asn564 (~25-30x GR potency).',
      category: 'binding',
      smarts: '[F][C;R]([CH;R][OH])',
      region: { x: 34, y: 50, width: 22, height: 26, isRing: false, label: '9alpha-Fluoro Substituent (25x Potency Enhancer)' },
    },
    {
      id: 'dex_16_methyl',
      name: '16alpha-Methyl Group (Eliminates MR Binding)',
      purpose:
        'Sterically blocks mineralocorticoid receptor binding induced by 9alpha-F, yielding potent anti-inflammatory activity with zero Na+ retention.',
      category: 'stability',
      smarts: '[CH3][CH;R][C;R](O)C(=O)CO',
      region: { x: 58, y: 60, width: 26, height: 26, isRing: false, label: '16alpha-Methyl Group (Eliminates MR Binding)' },
    },
    {
      id: 'dex_dienone',
      name: 'Delta-1,4-diene-3-one Ring A',
      purpose:
        'Cross-conjugated dienone flattening Ring A for optimal GR Arg611/Gln570 engagement.',
      category: 'binding',
      smarts: 'O=C1C=C[C;R]([CH3])[C;R]=C1',
      region: { x: 6, y: 34, width: 28, height: 48, isRing: true, label: 'Delta-1,4-diene-3-one Ring A' },
    },
    {
      id: 'dex_11_oh',
      name: '11beta-Hydroxyl Group (Acidified H-Bond Donor)',
      purpose:
        'Inductively activated 11beta-OH donating a reinforced H-bond to GR Asn564.',
      category: 'binding',
      smarts: '[OX2H][CH;R][CH2;R][C;R]([CH3])',
      region: { x: 40, y: 16, width: 24, height: 28, isRing: false, label: '11beta-Hydroxyl Group (Acidified H-Bond Donor)' },
    },
  ],

  // Aldosterone (CID 5839)
  aldosterone: [
    {
      id: 'aldo_18_aldehyde',
      name: '18-Aldehyde Group (3000x MR Selectivity)',
      purpose:
        'Unique C18-aldehyde (cyclizing as a hemiacetal with 11beta-OH in solution) conferring 3000x mineralocorticoid potency over cortisol.',
      category: 'binding',
      smarts: '[CH](=O)[C;R]',
      region: { x: 48, y: 12, width: 24, height: 26, isRing: false, label: '18-Aldehyde Group (3000x MR Selectivity)' },
    },
    {
      id: 'aldo_enone',
      name: 'Delta-4-3-ketone Ring A',
      purpose:
        'Endogenous A-ring enone anchoring the mineralocorticoid receptor.',
      category: 'binding',
      smarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
      region: { x: 6, y: 34, width: 28, height: 48, isRing: true, label: 'Delta-4-3-ketone Ring A' },
    },
    {
      id: 'aldo_11_oh',
      name: '11beta-Hydroxyl Group',
      purpose:
        'Participates in intramolecular hemiacetal equilibrium with the C18-aldehyde and MR hydrogen bonding.',
      category: 'binding',
      smarts: '[OX2H][CH;R]',
      region: { x: 38, y: 16, width: 22, height: 28, isRing: false, label: '11beta-Hydroxyl Group' },
    },
    {
      id: 'aldo_c21_ketol',
      name: 'C21-Hydroxyl-20-ketone Side Chain',
      purpose:
        'Polar D-ring corticoid side chain engaging the MR binding cavity.',
      category: 'binding',
      smarts: '[OX2H][CH2;!R]C(=O)',
      region: { x: 70, y: 14, width: 26, height: 34, isRing: false, label: 'C21-Hydroxyl-20-ketone Side Chain' },
    },
  ],

  // Triamcinolone acetonide (CID 6436)
  triamcinolone_acetonide: [
    {
      id: 'triam_acetonide',
      name: '16alpha,17alpha-Acetonide Ketal (Lipophilic ICS Depot)',
      purpose:
        'Cyclic isopropylidene ketal masks polar 16alpha,17alpha-OH groups, dramatically boosting lipophilicity and airway/topical potency while abolishing Na+ retention.',
      category: 'pk',
      smarts: 'CC1(C)O[C;R][C;R]O1',
      region: { x: 62, y: 36, width: 32, height: 42, isRing: true, label: '16alpha,17alpha-Acetonide Ketal (Lipophilic ICS Depot)' },
    },
    {
      id: 'triam_9_fluoro',
      name: '9alpha-Fluoro Substituent',
      purpose:
        'Inductively strengthens 11beta-OH hydrogen bonding to GR Asn564.',
      category: 'binding',
      smarts: '[F][C;R]([CH;R][OH])',
      region: { x: 34, y: 50, width: 22, height: 26, isRing: false, label: '9alpha-Fluoro Substituent' },
    },
    {
      id: 'triam_11_oh',
      name: '11beta-Hydroxyl Group',
      purpose:
        'Essential GR hydrogen-bond donor reinforced by the 9alpha-fluorine.',
      category: 'binding',
      smarts: '[OX2H][CH;R][CH2;R][C;R]([CH3])',
      region: { x: 40, y: 16, width: 24, height: 28, isRing: false, label: '11beta-Hydroxyl Group' },
    },
    {
      id: 'triam_dienone',
      name: 'Delta-1,4-diene-3-one Ring A',
      purpose:
        'Flattened A-ring dienone enhancing glucocorticoid receptor affinity.',
      category: 'binding',
      smarts: 'O=C1C=C[C;R]([CH3])[C;R]=C1',
      region: { x: 6, y: 34, width: 28, height: 48, isRing: true, label: 'Delta-1,4-diene-3-one Ring A' },
    },
  ],

  // Beclomethasone dipropionate (CID 21700)
  beclomethasone_dipropionate: [
    {
      id: 'beclo_c21_propionate',
      name: 'C21-Propionate Ester (Prodrug Leaving Group)',
      purpose:
        'Hydrolyzed in the lung by airway carboxylesterases to generate active beclomethasone 17-monopropionate (17-BMP, ~25x higher GR affinity).',
      category: 'prodrug',
      smarts: 'CCC(=O)O[CH2]C(=O)',
      region: { x: 70, y: 12, width: 28, height: 34, isRing: false, label: 'C21-Propionate Ester (Prodrug Leaving Group)' },
    },
    {
      id: 'beclo_17_propionate',
      name: '17alpha-Propionate Ester (Active 17-BMP Anchor)',
      purpose:
        'Retained lipophilic C17alpha-propionate fills the GR hydrophobic pocket for high local airway anti-inflammatory potency.',
      category: 'binding',
      smarts: 'CCC(=O)O[C;R](C(=O))',
      region: { x: 58, y: 56, width: 32, height: 32, isRing: false, label: '17alpha-Propionate Ester (Active 17-BMP Anchor)' },
    },
    {
      id: 'beclo_9_chloro',
      name: '9alpha-Chloro Substituent',
      purpose:
        'Electron-withdrawing 9alpha-chlorine inductively increases 11beta-OH acidity and GR binding affinity.',
      category: 'binding',
      smarts: 'Cl[C;R]([CH;R][OH])',
      region: { x: 34, y: 50, width: 22, height: 26, isRing: false, label: '9alpha-Chloro Substituent' },
    },
    {
      id: 'beclo_16_methyl',
      name: '16beta-Methyl Group (Eliminates MR Binding)',
      purpose:
        'Sterically blocks mineralocorticoid receptor interaction and retards ester hydrolysis at C17.',
      category: 'stability',
      smarts: '[CH3][CH;R][C;R](OC(=O)CC)',
      region: { x: 52, y: 68, width: 22, height: 22, isRing: false, label: '16beta-Methyl Group (Eliminates MR Binding)' },
    },
    {
      id: 'beclo_11_oh',
      name: '11beta-Hydroxyl Group',
      purpose:
        'Inductively activated 11beta-OH donating a hydrogen bond to GR Asn564.',
      category: 'binding',
      smarts: '[OX2H][CH;R][CH2;R][C;R]([CH3])',
      region: { x: 40, y: 16, width: 22, height: 26, isRing: false, label: '11beta-Hydroxyl Group' },
    },
  ],

  // Fluticasone propionate (CID 444036)
  fluticasone_propionate: [
    {
      id: 'flup_carbothioate',
      name: '17beta-(Fluoromethylthio)carbonyl (Soft-Drug Carbothioate)',
      purpose:
        'Confers exceptional local GR affinity (3x dexamethasone), then undergoes >99% hepatic CYP3A4 cleavage of the S-CH2F thioester to an inactive 17beta-acid (<1% oral F).',
      category: 'pk',
      smarts: 'C(=O)SCF',
      region: { x: 70, y: 16, width: 26, height: 32, isRing: false, label: '17beta-(Fluoromethylthio)carbonyl (Soft-Drug Carbothioate)' },
    },
    {
      id: 'flup_propionate',
      name: '17alpha-Propionate Ester (GR Pocket Fit)',
      purpose:
        'Lipophilic 17alpha-ester occupying the hydrophobic subpocket of the airway glucocorticoid receptor.',
      category: 'binding',
      smarts: 'CCC(=O)O[C;R](C(=O)S)',
      region: { x: 58, y: 54, width: 32, height: 34, isRing: false, label: '17alpha-Propionate Ester (GR Pocket Fit)' },
    },
    {
      id: 'flup_difluoro',
      name: '6alpha,9alpha-Difluoro Substituents (Inductive Boost)',
      purpose:
        'Dual ring fluorines (excluding the C17-SCF fluorine) maximize 11beta-OH acidity and block metabolic oxidation at C6.',
      category: 'binding',
      smarts: '[F][C;R]',
      region: { x: 24, y: 56, width: 26, height: 28, isRing: false, label: '6alpha,9alpha-Difluoro Substituents (Inductive Boost)' },
    },
    {
      id: 'flup_16_methyl',
      name: '16alpha-Methyl Group (MR-Blocking Shield)',
      purpose:
        'Eliminates mineralocorticoid sodium retention despite dual 6alpha,9alpha-fluorination.',
      category: 'stability',
      smarts: '[CH3][CH;R][C;R](C(=O)S)',
      region: { x: 54, y: 68, width: 22, height: 22, isRing: false, label: '16alpha-Methyl Group (MR-Blocking Shield)' },
    },
  ],

  // Fluticasone furoate (CID 9854489)
  fluticasone_furoate: [
    {
      id: 'fluf_furoate',
      name: '17alpha-2-Furoate Ester (High-Affinity Once-Daily Anchor)',
      purpose:
        'Planar aromatic 2-furoate ester completely fills the GR hydrophobic pocket, conferring ultra-high affinity and slow dissociation for 24-hour once-daily dosing.',
      category: 'binding',
      smarts: 'O=C(O[C;R])c1ccco1',
      region: { x: 58, y: 50, width: 36, height: 38, isRing: true, label: '17alpha-2-Furoate Ester (High-Affinity Once-Daily Anchor)' },
    },
    {
      id: 'fluf_carbothioate',
      name: '17beta-Fluoromethyl Carbothioate (CYP3A4 Soft-Drug Motif)',
      purpose:
        'Rapidly hydrolyzed by hepatic CYP3A4 to an inert 17beta-carboxylic acid (<0.1% oral bioavailability), minimizing systemic HPA suppression.',
      category: 'pk',
      smarts: 'C(=O)SCF',
      region: { x: 70, y: 14, width: 26, height: 32, isRing: false, label: '17beta-Fluoromethyl Carbothioate (CYP3A4 Soft-Drug Motif)' },
    },
    {
      id: 'fluf_difluoro',
      name: '6alpha,9alpha-Difluoro Substituents (Inductive Boost)',
      purpose:
        'Ring fluorines inductively amplify 11beta-OH H-bonding while resisting metabolic C6-hydroxylation.',
      category: 'binding',
      smarts: '[F][C;R]',
      region: { x: 24, y: 56, width: 26, height: 28, isRing: false, label: '6alpha,9alpha-Difluoro Substituents (Inductive Boost)' },
    },
    {
      id: 'fluf_11_oh',
      name: '11beta-Hydroxyl Group (Asn564 H-Bond Donor)',
      purpose:
        'Inductively acidified 11beta-OH forming a reinforced H-bond with GR Asn564.',
      category: 'binding',
      smarts: '[OX2H][CH;R][CH2;R][C;R]([CH3])',
      region: { x: 40, y: 16, width: 22, height: 26, isRing: false, label: '11beta-Hydroxyl Group (Asn564 H-Bond Donor)' },
    },
  ],

  // Mometasone furoate (CID 441336)
  mometasone_furoate: [
    {
      id: 'mome_furoate',
      name: '17alpha-2-Furoate Ester (Lipophilic GR Anchor)',
      purpose:
        'Lipophilic 2-furoate ester fills the GR hydrophobic cleft for high receptor potency and minimal systemic oral bioavailability (<1%).',
      category: 'binding',
      smarts: 'O=C(O[C;R])c1ccco1',
      region: { x: 58, y: 50, width: 36, height: 38, isRing: true, label: '17alpha-2-Furoate Ester (Lipophilic GR Anchor)' },
    },
    {
      id: 'mome_21_chloro',
      name: '21-Chloromethyl Ketone (C21-Cl Potency Enhancer)',
      purpose:
        'Replaces the C21-OH with chlorine, dramatically boosting lipophilicity and GR affinity while preventing C21 conjugation.',
      category: 'binding',
      smarts: 'C(=O)[CH2]Cl',
      region: { x: 70, y: 14, width: 26, height: 30, isRing: false, label: '21-Chloromethyl Ketone (C21-Cl Potency Enhancer)' },
    },
    {
      id: 'mome_9_chloro',
      name: '9alpha-Chloro Substituent (Inductive 11beta-OH Activator)',
      purpose:
        'Inductively acidifies the 11beta-OH to strengthen Asn564 hydrogen bonding.',
      category: 'binding',
      smarts: 'Cl[C;R]([CH;R][OH])',
      region: { x: 34, y: 50, width: 22, height: 26, isRing: false, label: '9alpha-Chloro Substituent (Inductive 11beta-OH Activator)' },
    },
    {
      id: 'mome_16_methyl',
      name: '16alpha-Methyl Group (Zero Salt Retention)',
      purpose:
        'Blocks mineralocorticoid receptor binding despite 9alpha-chlorination.',
      category: 'stability',
      smarts: '[CH3][CH;R][C;R](C(=O)CCl)',
      region: { x: 54, y: 68, width: 22, height: 22, isRing: false, label: '16alpha-Methyl Group (Zero Salt Retention)' },
    },
  ],

  // Budesonide (CID 5281004)
  budesonide: [
    {
      id: 'bude_acetal',
      name: '16alpha,17alpha-Butylidenedioxy Cyclic Acetal (Non-Halogenated)',
      purpose:
        'Non-halogenated cyclic butyraldehyde acetal (22R epimer > 22S) confers high GR affinity and rapid ~90% hepatic CYP3A4 clearance; preferred ICS in pregnancy.',
      category: 'pk',
      smarts: 'CCCC1O[C;R][C;R]O1',
      region: { x: 60, y: 36, width: 34, height: 42, isRing: true, label: '16alpha,17alpha-Butylidenedioxy Cyclic Acetal (Non-Halogenated)' },
    },
    {
      id: 'bude_c21_oh',
      name: 'C21-Hydroxyl (Fatty Acid Conjugation Depot)',
      purpose:
        'Undergoes reversible intracellular esterification with oleic/palmitic fatty acids in airway tissue, creating a slow-release local depot.',
      category: 'pk',
      smarts: '[OX2H][CH2;!R]C(=O)',
      region: { x: 70, y: 12, width: 26, height: 30, isRing: false, label: 'C21-Hydroxyl (Fatty Acid Conjugation Depot)' },
    },
    {
      id: 'bude_11_oh',
      name: '11beta-Hydroxyl Group (Asn564 H-Bond Donor)',
      purpose:
        'Mandatory glucocorticoid hydrogen-bond donor engaging GR Asn564.',
      category: 'binding',
      smarts: '[OX2H][CH;R][CH2;R][C;R]([CH3])',
      region: { x: 40, y: 16, width: 22, height: 26, isRing: false, label: '11beta-Hydroxyl Group (Asn564 H-Bond Donor)' },
    },
    {
      id: 'bude_dienone',
      name: 'Delta-1,4-diene-3-one Ring A',
      purpose:
        'Planar A-ring dienone optimizing GR interaction and minimizing salt retention.',
      category: 'binding',
      smarts: 'O=C1C=C[C;R]([CH3])[C;R]=C1',
      region: { x: 6, y: 34, width: 28, height: 48, isRing: true, label: 'Delta-1,4-diene-3-one Ring A' },
    },
  ],

  // Ciclesonide (CID 6918155)
  ciclesonide: [
    {
      id: 'cicle_acetal',
      name: '16alpha,17alpha-Cyclohexylmethylene Acetal (Soft Steroid)',
      purpose:
        'Bulky lipophilic cyclohexyl acetal locks high local airway GR affinity and protein binding upon C21 ester activation.',
      category: 'binding',
      smarts: 'O1C(C2CCCCC2)O[C;R][C;R]1',
      region: { x: 60, y: 36, width: 36, height: 44, isRing: true, label: '16alpha,17alpha-Cyclohexylmethylene Acetal (Soft Steroid)' },
    },
    {
      id: 'cicle_isobutyrate',
      name: 'C21-Isobutyrate Ester Prodrug (Pulmonary CES1 Activation)',
      purpose:
        'Inactive prodrug cleaved on-site in bronchial epithelial cells by carboxylesterase 1 to active des-ciclesonide (100x GR affinity), reducing oral thrush.',
      category: 'prodrug',
      smarts: 'CC(C)C(=O)OCC(=O)',
      region: { x: 68, y: 10, width: 28, height: 32, isRing: false, label: 'C21-Isobutyrate Ester Prodrug (Pulmonary CES1 Activation)' },
    },
    {
      id: 'cicle_dienone',
      name: 'Delta-1,4-diene-3-one Ring A',
      purpose:
        'Cross-conjugated dienone providing planar Ring A alignment for GR activation.',
      category: 'binding',
      smarts: 'O=C1C=C[C;R]([CH3])[C;R]=C1',
      region: { x: 6, y: 34, width: 28, height: 48, isRing: true, label: 'Delta-1,4-diene-3-one Ring A' },
    },
    {
      id: 'cicle_11_oh',
      name: '11beta-Hydroxyl Group (GR Binding Donor)',
      purpose:
        'Essential steroid hydroxyl donating a hydrogen bond to the GR ligand-binding domain.',
      category: 'binding',
      smarts: '[OX2H][CH;R][CH2;R][C;R]([CH3])',
      region: { x: 38, y: 16, width: 24, height: 28, isRing: false, label: '11beta-Hydroxyl Group (GR Binding Donor)' },
    },
  ],

  // Clobetasol propionate (CID 32798)
  clobetasol_propionate: [
    {
      id: 'clob_21_chloro',
      name: '21-Chloromethyl Ketone (-COCH2Cl, Superpotent Motif)',
      purpose:
        '21-Chlorination eliminates mineralocorticoid activity while driving super-high Class I topical GR potency.',
      category: 'binding',
      smarts: 'C(=O)[CH2]Cl',
      region: { x: 70, y: 14, width: 26, height: 30, isRing: false, label: '21-Chloromethyl Ketone (-COCH2Cl, Superpotent Motif)' },
    },
    {
      id: 'clob_17_propionate',
      name: '17alpha-Propionate Ester (Class I Lipophilic Ester)',
      purpose:
        'Lipophilic propionate ester maximizes cutaneous permeation and GR hydrophobic pocket binding.',
      category: 'pk',
      smarts: 'CCC(=O)O[C;R](C(=O)CCl)',
      region: { x: 58, y: 54, width: 34, height: 34, isRing: false, label: '17alpha-Propionate Ester (Class I Lipophilic Ester)' },
    },
    {
      id: 'clob_9_fluoro',
      name: '9alpha-Fluoro Substituent',
      purpose:
        'Strongly withdraws electron density to acidify 11beta-OH and maximize GR binding.',
      category: 'binding',
      smarts: '[F][C;R]([CH;R][OH])',
      region: { x: 34, y: 50, width: 22, height: 26, isRing: false, label: '9alpha-Fluoro Substituent' },
    },
    {
      id: 'clob_16_methyl',
      name: '16beta-Methyl Group',
      purpose:
        'Blocks mineralocorticoid receptor activity and stabilizes the C17-propionate ester.',
      category: 'stability',
      smarts: '[CH3][CH;R][C;R](OC(=O)CC)',
      region: { x: 52, y: 68, width: 22, height: 22, isRing: false, label: '16beta-Methyl Group' },
    },
  ],

  // Hydrocortisone sodium phosphate (CID 441407)
  hydrocortisone_sodium_phosphate: [
    {
      id: 'hsp_phosphate',
      name: 'C21-Monophosphate Ester (Water-Soluble IV Prodrug)',
      purpose:
        'Dianionic phosphate ester confers >500 mg/mL aqueous solubility for emergency IV bolus injection; rapidly cleaved (<5 min) by alkaline phosphatase to active cortisol.',
      category: 'solubility',
      smarts: 'COP(=O)(O)O',
      region: { x: 68, y: 12, width: 28, height: 36, isRing: false, label: 'C21-Monophosphate Ester (Water-Soluble IV Prodrug)' },
    },
    {
      id: 'hsp_11_oh',
      name: '11beta-Hydroxyl Group',
      purpose:
        'Mandatory hydrogen-bond donor to GR Asn564 once dephosphorylated.',
      category: 'binding',
      smarts: '[OX2H][CH;R][CH2;R][C;R]([CH3])',
      region: { x: 40, y: 16, width: 22, height: 26, isRing: false, label: '11beta-Hydroxyl Group' },
    },
    {
      id: 'hsp_17_oh',
      name: '17alpha-Hydroxyl Group',
      purpose:
        'C17alpha-OH supporting glucocorticoid receptor binding.',
      category: 'binding',
      smarts: '[OX2H][C;R](C(=O)CO)',
      region: { x: 56, y: 46, width: 22, height: 26, isRing: false, label: '17alpha-Hydroxyl Group' },
    },
    {
      id: 'hsp_enone',
      name: 'Delta-4-3-ketone Ring A',
      purpose:
        'A-ring enone anchoring GR Arg611 and Gln570.',
      category: 'binding',
      smarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
      region: { x: 6, y: 34, width: 28, height: 48, isRing: true, label: 'Delta-4-3-ketone Ring A' },
    },
  ],

  // Hydrocortisone sodium succinate (CID 16623)
  hydrocortisone_sodium_succinate: [
    {
      id: 'hss_succinate',
      name: 'C21-Hemisuccinate Ester (Water-Soluble IV Prodrug)',
      purpose:
        'Ionizable terminal carboxylate salt imparts high aqueous solubility (>500 mg/mL) for acute IV status asthmaticus; hydrolyzed by plasma esterases within 15-30 min.',
      category: 'solubility',
      smarts: 'OC(=O)CCC(=O)OCC(=O)',
      region: { x: 66, y: 12, width: 30, height: 38, isRing: false, label: 'C21-Hemisuccinate Ester (Water-Soluble IV Prodrug)' },
    },
    {
      id: 'hss_11_oh',
      name: '11beta-Hydroxyl Group',
      purpose:
        'Required GR Asn564 hydrogen-bond donor in released hydrocortisone.',
      category: 'binding',
      smarts: '[OX2H][CH;R][CH2;R][C;R]([CH3])',
      region: { x: 40, y: 16, width: 22, height: 26, isRing: false, label: '11beta-Hydroxyl Group' },
    },
    {
      id: 'hss_17_oh',
      name: '17alpha-Hydroxyl Group',
      purpose:
        'Glucocorticoid D-ring hydroxyl supporting receptor affinity.',
      category: 'binding',
      smarts: '[OX2H][C;R](C(=O)CO)',
      region: { x: 56, y: 46, width: 22, height: 26, isRing: false, label: '17alpha-Hydroxyl Group' },
    },
    {
      id: 'hss_enone',
      name: 'Delta-4-3-ketone Ring A',
      purpose:
        'A-ring enone mediating polar contacts in the GR pocket.',
      category: 'binding',
      smarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
      region: { x: 6, y: 34, width: 28, height: 48, isRing: true, label: 'Delta-4-3-ketone Ring A' },
    },
  ],

  // Theophylline (CID 2153)
  theophylline: [
    {
      id: 'theo_xanthine_core',
      name: 'Xanthine (Purine-2,6-dione) Core',
      purpose:
        'Planar bicyclic purine-dione scaffold mimicking cAMP and adenosine to nonselectively inhibit PDE3/4/5 and antagonize adenosine A1/A2A receptors.',
      category: 'binding',
      smarts: 'O=c1[#7]c(=O)[#7]c2[#7]c[#7]c12',
      region: { x: 22, y: 20, width: 54, height: 56, isRing: true, label: 'Xanthine (Purine-2,6-dione) Core' },
    },
    {
      id: 'theo_n1_methyl',
      name: 'N1-Methyl Group (Between C2 and C6 Carbonyls)',
      purpose:
        'Imide N1-methyl substituent enhancing lipophilicity and PDE/adenosine pocket occupancy.',
      category: 'binding',
      smarts: '[CH3]n(c(=O))c(=O)',
      region: { x: 10, y: 18, width: 24, height: 28, isRing: false, label: 'N1-Methyl Group (Between C2 and C6 Carbonyls)' },
    },
    {
      id: 'theo_n3_methyl',
      name: 'N3-Methyl Group (Between C2 Carbonyl and C4)',
      purpose:
        'N3-methyl group completing the 1,3-dimethylxanthine bronchodilator pharmacophore.',
      category: 'binding',
      smarts: '[CH3]n(c(=O))c([nH0])c',
      region: { x: 12, y: 58, width: 24, height: 28, isRing: false, label: 'N3-Methyl Group (Between C2 Carbonyl and C4)' },
    },
    {
      id: 'theo_n7_h',
      name: 'Unsubstituted N7 (Theophylline vs Caffeine Differentiator)',
      purpose:
        'Free acidic NH (pKa ~8.8) enables aminophylline ethylenediamine salt formation and distinguishes 1,3-dimethylxanthine from 1,3,7-trimethylxanthine (caffeine).',
      category: 'solubility',
      smarts: '[nH]',
      region: { x: 72, y: 22, width: 20, height: 26, isRing: false, label: 'Unsubstituted N7 (Theophylline vs Caffeine Differentiator)' },
    },
  ],

  // Roflumilast (CID 449193)
  roflumilast: [
    {
      id: 'rofl_dichloropyridine',
      name: '3,5-Dichloropyridine-4-carboxamide (PDE4 Selectivity Lock)',
      purpose:
        'Coordinated pyridine nitrogen and orthogonal 3,5-dichloro rings lock selective PDE4 binding (IC50 ~0.8 nM) without PDE3 cardiotoxicity or adenosine antagonism.',
      category: 'binding',
      smarts: 'O=C(Nc1c(Cl)cncc1Cl)',
      region: { x: 8, y: 22, width: 38, height: 54, isRing: true, label: '3,5-Dichloropyridine-4-carboxamide (PDE4 Selectivity Lock)' },
    },
    {
      id: 'rofl_difluoromethoxy',
      name: 'Difluoromethoxy Group (cAMP Mimetic Pocket Fit)',
      purpose:
        'Metabolically stable difluoromethoxy isostere mimicking the cAMP phosphate-ribose oxygen anchor inside the PDE4 catalytic site.',
      category: 'binding',
      smarts: '[OX2]C(F)F',
      region: { x: 64, y: 12, width: 28, height: 32, isRing: false, label: 'Difluoromethoxy Group (cAMP Mimetic Pocket Fit)' },
    },
    {
      id: 'rofl_cyclopropylmethoxy',
      name: 'Cyclopropylmethoxy Group (PDE4 Hydrophobic Clamp)',
      purpose:
        'Rigid cyclopropylmethyl ether occupying the hydrophobic Q2 pocket of PDE4.',
      category: 'binding',
      smarts: '[OX2]CC1CC1',
      region: { x: 64, y: 52, width: 30, height: 34, isRing: true, label: 'Cyclopropylmethoxy Group (PDE4 Hydrophobic Clamp)' },
    },
    {
      id: 'rofl_benzene',
      name: 'Central Benzene Core (Planar Scaffold)',
      purpose:
        'Catechol-ether aromatic scaffold rigidly positioning the two alkoxy pockets relative to the dichloropyridine amide.',
      category: 'stability',
      smarts: 'c1ccccc1',
      region: { x: 42, y: 30, width: 26, height: 40, isRing: true, label: 'Central Benzene Core (Planar Scaffold)' },
    },
  ],

  // Ensifentrine (CID 9934746)
  ensifentrine: [
    {
      id: 'ensi_core',
      name: 'Pyrimido-isoquinoline Core (PDE3/4 Pharmacophore)',
      purpose:
        'Planar tricyclic cAMP-mimetic core mediating dual PDE3 bronchodilation and PDE4 anti-inflammatory suppression in inhaled COPD therapy.',
      category: 'binding',
      smarts: 'c1ccc2c(c1)-c1cc(=N)n(C)c(=O)n1CC2',
      region: { x: 32, y: 22, width: 36, height: 52, isRing: true, label: 'Pyrimido-isoquinoline Core (PDE3/4 Pharmacophore)' },
    },
    {
      id: 'ensi_mesityl',
      name: '2,4,6-Trimethylphenyl (Mesityl) Ring (Lipophilic Anchor)',
      purpose:
        'Orthogonally twisted trimethylphenyl ring providing hydrophobic selectivity and slow dissociation in airway tissue.',
      category: 'binding',
      smarts: 'Cc1cc(C)c(N)c(C)c1',
      region: { x: 6, y: 18, width: 28, height: 46, isRing: true, label: '2,4,6-Trimethylphenyl (Mesityl) Ring (Lipophilic Anchor)' },
    },
    {
      id: 'ensi_urea',
      name: 'Urea Ethylamino Tail (H-Bonding Solubilizer)',
      purpose:
        'Terminal ethylurea group forming extra H-bonds and balancing physicochemical properties for nebulized delivery.',
      category: 'solubility',
      smarts: 'CCNC(=O)N',
      region: { x: 68, y: 52, width: 26, height: 32, isRing: false, label: 'Urea Ethylamino Tail (H-Bonding Solubilizer)' },
    },
    {
      id: 'ensi_dimethoxy',
      name: 'Dimethoxy Substituents (cAMP Mimetic Oxygen Pair)',
      purpose:
        'Ortho-dimethoxy catechol ether motif mimicking the cyclic phosphate oxygens in the PDE3/PDE4 catalytic cleft.',
      category: 'binding',
      smarts: 'COc1ccccc1OC',
      region: { x: 64, y: 16, width: 30, height: 34, isRing: true, label: 'Dimethoxy Substituents (cAMP Mimetic Oxygen Pair)' },
    },
  ],

  // Zileuton (CID 60490)
  zileuton: [
    {
      id: 'zile_hydroxyurea',
      name: 'N-Hydroxyurea Warhead (5-LOX Fe3+ Iron Chelator)',
      purpose:
        'Bidentate iron-chelating pharmacophore that coordinates and reduces the catalytic non-heme Fe3+ in 5-lipoxygenase, halting both LTB4 and CysLT synthesis.',
      category: 'binding',
      smarts: 'ON(C(=O)N)',
      region: { x: 56, y: 22, width: 36, height: 48, isRing: false, label: 'N-Hydroxyurea Warhead (5-LOX Fe3+ Iron Chelator)' },
    },
    {
      id: 'zile_benzothiophene',
      name: 'Benzo[b]thiophene Ring (Lipophilic Active-Site Anchor)',
      purpose:
        'Aromatic bicyclic scaffold occupying the arachidonic acid hydrophobic channel of 5-LOX.',
      category: 'binding',
      smarts: 'c1ccc2sccc2c1',
      region: { x: 8, y: 22, width: 42, height: 54, isRing: true, label: 'Benzo[b]thiophene Ring (Lipophilic Active-Site Anchor)' },
    },
    {
      id: 'zile_alpha_methyl',
      name: 'alpha-Methyl Linker (Conformational Spacer)',
      purpose:
        'Branched ethylidene bridge orienting the N-hydroxyurea chelator toward the 5-LOX iron center.',
      category: 'stability',
      smarts: '[CH3][CH](N)c',
      region: { x: 44, y: 44, width: 20, height: 28, isRing: false, label: 'alpha-Methyl Linker (Conformational Spacer)' },
    },
  ],

  // Montelukast sodium (CID 5281040)
  montelukast: [
    {
      id: 'monte_quinoline',
      name: '7-Chloroquinoline Ring (LTD4 Lipid-Tail Mimic)',
      purpose:
        'Planar lipophilic quinoline heterocycle mimicking the unsaturated fatty-acid tail of LTD4 in the CysLT1 receptor.',
      category: 'binding',
      smarts: 'Clc1ccc2cccnc2c1',
      region: { x: 6, y: 22, width: 30, height: 50, isRing: true, label: '7-Chloroquinoline Ring (LTD4 Lipid-Tail Mimic)' },
    },
    {
      id: 'monte_cyclopropane_acid',
      name: '1-(Mercaptomethyl)cyclopropaneacetic Acid (Carboxylate Mimic)',
      purpose:
        'Acidic thioether-cyclopropane carboxylate mimicking the polar cysteinylglycine peptide head of LTD4 to anchor cationic CysLT1 residues.',
      category: 'binding',
      smarts: 'SCC1(CC1)CC(=O)O',
      region: { x: 64, y: 48, width: 30, height: 38, isRing: true, label: '1-(Mercaptomethyl)cyclopropaneacetic Acid (Carboxylate Mimic)' },
    },
    {
      id: 'monte_tertiary_oh',
      name: 'Tertiary Alcohol (2-Hydroxypropan-2-yl Anchor)',
      purpose:
        'Polar tertiary carbinol engaging an auxiliary hydrogen bond in the CysLT1 pocket.',
      category: 'binding',
      smarts: '[OX2H]C(C)(C)c1ccccc1',
      region: { x: 64, y: 12, width: 28, height: 34, isRing: true, label: 'Tertiary Alcohol (2-Hydroxypropan-2-yl Anchor)' },
    },
    {
      id: 'monte_styryl',
      name: '(E)-Styryl Aromatic Bridge (Rigid Pharmacophore Spacer)',
      purpose:
        'Trans-alkene aromatic spacer maintaining the exact spatial distance between the quinoline tail and acidic carboxylate head.',
      category: 'stability',
      smarts: 'c1cccc(C=C)c1',
      region: { x: 34, y: 28, width: 30, height: 40, isRing: true, label: '(E)-Styryl Aromatic Bridge (Rigid Pharmacophore Spacer)' },
    },
  ],

  // Zafirlukast (CID 5717)
  zafirlukast: [
    {
      id: 'zafi_acylsulfonamide',
      name: 'Acylsulfonamide Acidic Linker (Carboxylate Bioisostere)',
      purpose:
        'Acidic N-acylsulfonamide (pKa ~4.5) serving as a lipophilic bioisostere for the LTD4 carboxylate head while avoiding glucuronidation.',
      category: 'binding',
      smarts: 'S(=O)(=O)NC(=O)',
      region: { x: 24, y: 24, width: 28, height: 36, isRing: false, label: 'Acylsulfonamide Acidic Linker (Carboxylate Bioisostere)' },
    },
    {
      id: 'zafi_indole',
      name: 'N-Methylindole Core (Planar Aromatic Spacer)',
      purpose:
        'Central indole scaffold positioning the acidic acylsulfonamide relative to the lipophilic cyclopentyl carbamate tail.',
      category: 'stability',
      smarts: 'Cn1cc(C)c2ccccc12',
      region: { x: 46, y: 28, width: 28, height: 44, isRing: true, label: 'N-Methylindole Core (Planar Aromatic Spacer)' },
    },
    {
      id: 'zafi_carbamate',
      name: 'Cyclopentyl Carbamate (Lipophilic Lipid-Tail Mimic)',
      purpose:
        'Lipophilic cyclopentyloxycarbonylamino motif mimicking the nonpolar omega-chain of cysteinyl leukotrienes.',
      category: 'binding',
      smarts: 'NC(=O)OC1CCCC1',
      region: { x: 70, y: 24, width: 26, height: 48, isRing: true, label: 'Cyclopentyl Carbamate (Lipophilic Lipid-Tail Mimic)' },
    },
    {
      id: 'zafi_tolyl_sulfone',
      name: 'o-Tolyl Sulfonamide Cap (Lipophilic Pocket Fit)',
      purpose:
        'Ortho-tolyl ring extending into a hydrophobic subpocket adjacent to the CysLT1 anionic anchor.',
      category: 'binding',
      smarts: 'Cc1ccccc1S(=O)(=O)',
      region: { x: 6, y: 24, width: 24, height: 46, isRing: true, label: 'o-Tolyl Sulfonamide Cap (Lipophilic Pocket Fit)' },
    },
  ],

  // Cromolyn (Bis-Chromone Mast-Cell Stabilizer)
  cromolyn: [
    {
      id: 'crom_chromone',
      name: 'Bis-Chromone Cores (Planar GPR35 / Mast-Cell Stabilizer)',
      purpose:
        'Symmetrical benzopyrone (chromone) rings stabilize mast-cell membranes via GPR35 and Cl- channel modulation, preventing IgE-triggered degranulation.',
      category: 'binding',
      smarts: 'O=c1ccoc2ccccc12',
      region: { x: 8, y: 22, width: 34, height: 50, isRing: true, label: 'Bis-Chromone Cores (Planar GPR35 / Mast-Cell Stabilizer)' },
    },
    {
      id: 'crom_cooh',
      name: '2-Carboxylic Acid Groups (Anionic Electrostatic Anchors)',
      purpose:
        'Dual ionized carboxylates (pKa ~2) confer high polarity and poor oral absorption (<1%), requiring inhalation/intranasal delivery for prophylactic asthma/allergy use.',
      category: 'pk',
      smarts: 'C(=O)[OH]',
      region: { x: 66, y: 18, width: 26, height: 34, isRing: false, label: '2-Carboxylic Acid Groups (Anionic Electrostatic Anchors)' },
    },
    {
      id: 'crom_linker',
      name: '2-Hydroxytrimethylene Dioxy Linker (Flexible Spacer)',
      purpose:
        'Polar 3-carbon glycerol-like diether tether orienting both chromone-2-carboxylate wings for bivalent receptor engagement.',
      category: 'solubility',
      smarts: 'cOCC(O)COc',
      region: { x: 38, y: 34, width: 28, height: 34, isRing: false, label: '2-Hydroxytrimethylene Dioxy Linker (Flexible Spacer)' },
    },
  ],

  // =========================================================================
  // PHASE 2: ALL 16 BUILT-IN MODULES (Cardiovascular, Renal, & Exam 4)
  // =========================================================================
  heparin: [
    {
      id: 'hep_pentasaccharide',
      name: 'D-E-F-G-H sulfated pentasaccharide sequence (essential for ATIII binding)',
      purpose: 'High-affinity antithrombin III binding pentasaccharide scaffold inducing allosteric conformational activation.',
      category: 'binding',
      smarts: '[CH]1O[CH][CH][CH][CH]1',
      region: { x: 10, y: 20, width: 80, height: 50, isRing: true, label: 'D-E-F-G-H sulfated pentasaccharide sequence' },
    },
    {
      id: 'hep_3o_sulfate',
      name: 'Critical Unit F 3-O-sulfate ester',
      purpose: 'Unique 3-O-sulfate on glucosamine Unit F required for high-affinity ATIII binding.',
      category: 'binding',
      smarts: '[OX2][SX4](=[OX1])(=[OX1])[OX2]',
      region: { x: 40, y: 15, width: 25, height: 25, isRing: false, label: 'Critical Unit F 3-O-sulfate ester' },
    },
    {
      id: 'hep_nsulfamido',
      name: 'N-sulfamido and O-sulfate polyanionic groups',
      purpose: 'Polyanionic charge cluster driving electrostatic binding to ATIII arginine/lysine residues.',
      category: 'pk',
      smarts: '[NX3][SX4](=[OX1])(=[OX1])[OX2]',
      region: { x: 25, y: 65, width: 50, height: 25, isRing: false, label: 'N-sulfamido and O-sulfate polyanionic groups' },
    },
    {
      id: 'hep_chain_length',
      name: 'Long polysaccharide chain (>=18 saccharides required to bridge ATIII to thrombin)',
      purpose: 'Required for simultaneous Factor IIa (thrombin) bridging; pentasaccharide alone inhibits only Factor Xa.',
      category: 'pk',
      region: { x: 5, y: 5, width: 90, height: 15, isRing: false, label: 'Long polysaccharide chain' },
    },
  ],

  metoprolol: [
    {
      id: 'meto_aryloxypropanolamine',
      name: 'Aryloxypropanolamine core',
      purpose: 'Beta-blocker pharmacophore orienting the ether oxygen, beta-OH, and amine for beta-1 adrenoceptor binding.',
      category: 'binding',
      smarts: 'c1ccccc1OCC(O)CN',
      region: { x: 25, y: 20, width: 45, height: 50, isRing: true, label: 'Aryloxypropanolamine core' },
    },
    {
      id: 'meto_para_methoxyethyl',
      name: 'para-Methoxyethyl substituent',
      purpose: 'Para-substituent conferring cardioselective beta-1 over beta-2 receptor affinity and CYP2D6 O-demethylation site.',
      category: 'pk',
      smarts: 'COCCc',
      region: { x: 5, y: 25, width: 25, height: 40, isRing: false, label: 'para-Methoxyethyl substituent' },
    },
    {
      id: 'meto_isopropylamine',
      name: 'Secondary isopropylamine',
      purpose: 'Bulky secondary amine forming an ionic salt bridge with conserved Asp113 while conferring beta selectivity.',
      category: 'binding',
      smarts: 'CNC(C)C',
      region: { x: 65, y: 30, width: 30, height: 40, isRing: false, label: 'Secondary isopropylamine' },
    },
  ],

  dopamine: [
    {
      id: 'dopa_catechol',
      name: '3,4-Dihydroxyphenyl (catechol) ring',
      purpose: 'Hydrogen-bonds with TM5 serines; rapidly methylated by COMT at the 3-OH position.',
      category: 'binding',
      smarts: 'c1cc(O)c(O)cc1',
      region: { x: 10, y: 25, width: 42, height: 50, isRing: true, label: '3,4-Dihydroxyphenyl (catechol) ring' },
    },
    {
      id: 'dopa_ethylamine',
      name: 'Primary ethylamine (-CH2CH2NH2)',
      purpose: 'Protonated at physiological pH to form an ionic bond with D1/D2/alpha/beta receptor aspartate.',
      category: 'binding',
      smarts: '[NH2][CH2][CH2]',
      region: { x: 55, y: 30, width: 35, height: 40, isRing: false, label: 'Primary ethylamine (-CH2CH2NH2)' },
    },
    {
      id: 'dopa_no_beta_oh',
      name: 'Absence of benzylic beta-hydroxyl group (precursor to norepinephrine)',
      purpose: 'Lacks the Easson-Stedman beta-OH anchor, reducing direct beta-adrenergic potency vs norepinephrine.',
      category: 'pk',
      region: { x: 45, y: 15, width: 30, height: 25, isRing: false, label: 'Absence of benzylic beta-hydroxyl group' },
    },
  ],

  alpha_methylnorepinephrine: [
    {
      id: 'amne_catechol',
      name: '3,4-Dihydroxybenzene (Catechol Ring)',
      purpose: 'Binds TM5 Ser204/Ser207 in alpha-2 adrenoceptors; active metabolite of methyldopa.',
      category: 'binding',
      smarts: 'c1ccc(O)c(O)c1',
      region: { x: 8, y: 22, width: 40, height: 54, isRing: true, label: '3,4-Dihydroxybenzene (Catechol Ring)' },
    },
    {
      id: 'amne_beta_oh',
      name: '(R)-beta-Hydroxyl (3-Point Binding Anchor)',
      purpose: 'Provides stereospecific 3-point Easson-Stedman hydrogen bonding at central alpha-2 receptors.',
      category: 'binding',
      smarts: '[OX2H][CH](c)',
      region: { x: 42, y: 18, width: 24, height: 34, isRing: false, label: '(R)-beta-Hydroxyl' },
    },
    {
      id: 'amne_primary_amine',
      name: 'Primary Amine (-NH2, Alpha/Beta-1 Selective)',
      purpose: 'Protonated amine forming the mandatory TM3 Asp salt bridge; alpha-methyl blocks MAO oxidative deamination.',
      category: 'binding',
      smarts: '[NH2][CH]([CH3])',
      region: { x: 66, y: 26, width: 26, height: 40, isRing: false, label: 'Primary Amine (-NH2)' },
    },
    {
      id: 'amne_linker',
      name: 'alpha-Methylated Ethanolamine Linker',
      purpose: '2-carbon spacer with alpha-methyl steric shield resisting MAO metabolism for sustained central alpha-2 agonism.',
      category: 'pk',
      smarts: '[NH2][CH]([CH3])[CH]c',
      region: { x: 44, y: 52, width: 36, height: 28, isRing: false, label: 'alpha-Methylated Ethanolamine Linker' },
    },
  ],

  trichlormethiazide: [
    {
      id: 'tcm_dichloromethyl',
      name: '3-Dichloromethyl substituent',
      purpose: 'Lipophilic C3-CHCl2 substituent dramatically increasing potency and duration vs chlorothiazide.',
      category: 'binding',
      smarts: '[CH](Cl)Cl',
      region: { x: 65, y: 20, width: 28, height: 35, isRing: false, label: '3-Dichloromethyl substituent' },
    },
    {
      id: 'tcm_sat34',
      name: 'Saturated 3,4 bond',
      purpose: 'Hydrothiazide saturation increases potency ~10x over unsaturated thiazides.',
      category: 'binding',
      smarts: '[SX4](=[OX1])(=[OX1])[#7]-[CX4]-[#7]',
      region: { x: 40, y: 25, width: 30, height: 45, isRing: true, label: 'Saturated 3,4 bond' },
    },
    {
      id: 'tcm_6chloro',
      name: '6-Chloro',
      purpose: 'Electron-withdrawing C6-chloro substituent essential for NCC cotransporter inhibition.',
      category: 'binding',
      smarts: 'Clc1c(S(=O)(=O)N)cccc1',
      region: { x: 8, y: 25, width: 25, height: 30, isRing: false, label: '6-Chloro' },
    },
    {
      id: 'tcm_7sulfonamide',
      name: '7-Sulfonamide',
      purpose: 'Primary sulfonamide group required for diuretic activity and carbonic anhydrase interaction.',
      category: 'binding',
      smarts: 'S(=O)(=O)[NH2]',
      region: { x: 8, y: 55, width: 28, height: 30, isRing: false, label: '7-Sulfonamide' },
    },
  ],

  indapamide: [
    {
      id: 'ind_indoline',
      name: 'Indoline bicyclic system',
      purpose: 'Lipophilic bicyclic indoline ring enhancing tissue distribution and long 14–18 h half-life.',
      category: 'binding',
      smarts: 'C1Cc2ccccc2N1',
      region: { x: 10, y: 25, width: 35, height: 45, isRing: true, label: 'Indoline bicyclic system' },
    },
    {
      id: 'ind_chlorobenzamide',
      name: 'p-Chlorobenzamide core',
      purpose: 'Thiazide-like chlorosulfamoyl-benzamide scaffold inhibiting the renal NCC cotransporter.',
      category: 'binding',
      smarts: 'c1ccccc1[CX3](=[OX1])[NX3]',
      region: { x: 45, y: 20, width: 35, height: 45, isRing: true, label: 'p-Chlorobenzamide core' },
    },
    {
      id: 'ind_sulfamoyl',
      name: 'Sulfamoyl group',
      purpose: 'Essential primary sulfonamide pharmacophore for NCC binding.',
      category: 'binding',
      smarts: 'S(=O)(=O)[NH2]',
      region: { x: 75, y: 30, width: 22, height: 35, isRing: false, label: 'Sulfamoyl group' },
    },
    {
      id: 'ind_methylindoline',
      name: 'Lipophilic methylindoline',
      purpose: '2-Methyl substitution on indoline boosts lipophilicity and vascular smooth muscle vasodilatory properties.',
      category: 'pk',
      smarts: '[CH3][CH]1Cc2ccccc2N1',
      region: { x: 10, y: 65, width: 35, height: 25, isRing: false, label: 'Lipophilic methylindoline' },
    },
  ],

  ethacrynic_acid: [
    {
      id: 'etha_michael',
      name: 'alpha,beta-Unsaturated ketone (Michael acceptor / electrophile)',
      purpose: 'Reacts with NKCC2 sulfhydryl groups for loop diuresis, but also causes ototoxicity via cochlear hair cell adduct formation.',
      category: 'binding',
      smarts: 'C=C(CC)C(=O)c',
      region: { x: 10, y: 20, width: 35, height: 45, isRing: false, label: 'alpha,beta-Unsaturated ketone' },
    },
    {
      id: 'etha_dichlorophenoxy',
      name: '2,3-Dichloro-substituted phenoxy ring',
      purpose: 'Electron-withdrawing 2,3-dichloro substituents enhance electrophilicity of the enone.',
      category: 'binding',
      smarts: 'Clc1c(Cl)c(OCC(=O)O)ccc1',
      region: { x: 40, y: 25, width: 30, height: 45, isRing: true, label: '2,3-Dichloro-substituted phenoxy ring' },
    },
    {
      id: 'etha_phenoxyacetic',
      name: 'O-Carboxymethyl ether (phenoxyacetic acid)',
      purpose: 'Ionizable carboxylate required for OAT1/OAT3 tubular secretion into the loop of Henle.',
      category: 'pk',
      smarts: 'OCC(=O)O',
      region: { x: 70, y: 30, width: 25, height: 40, isRing: false, label: 'O-Carboxymethyl ether' },
    },
  ],

  mannitol: [
    {
      id: 'man_hydroxyls',
      name: 'Six aliphatic hydroxyl groups',
      purpose: 'Polyhydroxyl osmotic array that retains water in the renal tubule without cellular reabsorption.',
      category: 'pk',
      smarts: '[OX2H]',
      region: { x: 15, y: 15, width: 70, height: 35, isRing: false, label: 'Six aliphatic hydroxyl groups' },
    },
    {
      id: 'man_scaffold',
      name: 'Non-metabolized hexitol scaffold',
      purpose: 'Freely filtered at the glomerulus and excreted unchanged; linear 6-carbon polyol backbone.',
      smarts: 'OCC(O)C(O)C(O)C(O)CO',
      region: { x: 15, y: 50, width: 70, height: 35, isRing: false, label: 'Non-metabolized hexitol scaffold' },
    },
  ],

  diazoxide: [
    {
      id: 'diaz_core',
      name: 'Benzothiadiazine-1,1-dioxide ring',
      purpose: 'Thiazide-related core that opens KATP channels on vascular smooth muscle and pancreatic beta-cells.',
      smarts: 'c1ccc2c(c1)[SX4](=[OX1])(=[OX1])[#7]~[#6]~[#7]2',
      region: { x: 20, y: 20, width: 45, height: 50, isRing: true, label: 'Benzothiadiazine-1,1-dioxide ring' },
    },
    {
      id: 'diaz_3methyl',
      name: '3-Methyl group',
      purpose: 'C3-methyl substituent supporting KATP channel activation.',
      category: 'binding',
      smarts: '[CH3]C=NS(=O)(=O)',
      region: { x: 65, y: 25, width: 25, height: 30, isRing: false, label: '3-Methyl group' },
    },
    {
      id: 'diaz_7chloro',
      name: '7-Chloro group',
      purpose: 'Halogen substituent at C7 position stabilizing the benzothiadiazine ring.',
      category: 'binding',
      smarts: 'Clc1cc(S(=O)(=O))ccc1',
      region: { x: 5, y: 25, width: 25, height: 30, isRing: false, label: '7-Chloro group' },
    },
    {
      id: 'diaz_no_sulfonamide',
      name: 'LACKS 7-sulfonamide (no diuretic activity)',
      purpose: 'Absence of the C7 primary sulfonamide abolishes NCC diuretic activity and leaves pure vasodilatory/hyperglycemic KATP activity.',
      category: 'binding',
      region: { x: 10, y: 65, width: 35, height: 25, isRing: false, label: 'LACKS 7-sulfonamide' },
    },
  ],

  clevidipine: [
    {
      id: 'clev_dichlorophenyl',
      name: '4-(2,3-Dichlorophenyl) ring',
      purpose: 'Orthogonal 2,3-dichlorophenyl ring locks the dihydropyridine into the active L-type Ca2+ channel conformation.',
      category: 'binding',
      smarts: 'Clc1c(Cl)cccc1',
      region: { x: 35, y: 15, width: 30, height: 35, isRing: true, label: '4-(2,3-Dichlorophenyl) ring' },
    },
    {
      id: 'clev_butyryloxymethyl',
      name: '3-(Butyryloxymethyl) ester (remote double ester)',
      purpose: 'Ultra-labile acyloxymethyl ester cleaved rapidly by plasma/tissue esterases (t1/2 ~1 min) to inactive carboxylic acid.',
      category: 'prodrug',
      smarts: '[CH3]CCC(=O)OCOC(=O)',
      region: { x: 5, y: 40, width: 35, height: 40, isRing: false, label: '3-(Butyryloxymethyl) ester' },
    },
    {
      id: 'clev_5methyl_ester',
      name: '5-Methyl ester',
      purpose: 'Asymmetric C5 methyl ester required for dihydropyridine Ca2+ channel antagonism.',
      category: 'prodrug',
      smarts: '[CH3]OC(=O)',
      region: { x: 65, y: 40, width: 30, height: 40, isRing: false, label: '5-Methyl ester' },
    },
  ],

  nimodipine: [
    {
      id: 'nimo_nitrophenyl',
      name: '4-(3-Nitrophenyl) group',
      purpose: 'Meta-nitrophenyl ring orthogonal to the DHP core for L-type Ca2+ channel blockade.',
      category: 'binding',
      smarts: 'c1cc([N+](=O)[O-])ccc1',
      region: { x: 35, y: 15, width: 30, height: 35, isRing: true, label: '4-(3-Nitrophenyl) group' },
    },
    {
      id: 'nimo_methoxyethyl',
      name: '3-(2-Methoxyethyl) ester',
      purpose: 'Lipophilic 2-methoxyethyl ester enhancing BBB penetration for cerebral vasospasm selectivity.',
      category: 'prodrug',
      smarts: 'COCCOC(=O)',
      region: { x: 65, y: 40, width: 30, height: 40, isRing: false, label: '3-(2-Methoxyethyl) ester' },
    },
    {
      id: 'nimo_isopropyl',
      name: '5-Isopropyl ester',
      purpose: 'Branched C5 isopropyl ester contributing to lipophilicity and asymmetric DHP potency.',
      category: 'prodrug',
      smarts: 'CC(C)OC(=O)',
      region: { x: 5, y: 40, width: 30, height: 40, isRing: false, label: '5-Isopropyl ester' },
    },
  ],

  riociguat: [
    {
      id: 'rio_pyrazolopyridine',
      name: 'Pyrazolopyridine core',
      purpose: 'Bicyclic sGC stimulator core binding the heme-containing regulatory domain of soluble guanylate cyclase.',
      category: 'binding',
      smarts: 'c1nnc2ncccc12',
      region: { x: 30, y: 20, width: 35, height: 40, isRing: true, label: 'Pyrazolopyridine core' },
    },
    {
      id: 'rio_fluorobenzyl',
      name: '2-Fluorobenzyl substituent',
      purpose: 'Ortho-fluorobenzyl ring occupying a hydrophobic subpocket in sGC.',
      category: 'binding',
      smarts: 'Fc1ccccc1C',
      region: { x: 5, y: 45, width: 30, height: 40, isRing: true, label: '2-Fluorobenzyl substituent' },
    },
    {
      id: 'rio_diaminopyrimidine',
      name: 'Diaminopyrimidine ring',
      purpose: '4,6-Diaminopyrimidine hydrogen-bonding network stabilizing sGC activation.',
      category: 'binding',
      smarts: 'c1(N)ncnc(N)c1',
      region: { x: 60, y: 25, width: 30, height: 40, isRing: true, label: 'Diaminopyrimidine ring' },
    },
    {
      id: 'rio_carbamate',
      name: 'Methyl carbamate ester',
      purpose: 'Metabolically modulated N-methyl carbamate substituent.',
      category: 'prodrug',
      smarts: 'CN(C(=O)OC)c',
      region: { x: 65, y: 65, width: 28, height: 25, isRing: false, label: 'Methyl carbamate ester' },
    },
  ],

  enalaprilat: [
    {
      id: 'ena_central_cooh',
      name: 'Free central carboxylate (Zn-binding)',
      purpose: 'Directly coordinates the catalytic Zn2+ ion in ACE (exposed after hepatic esterase cleavage of enalapril).',
      category: 'binding',
      smarts: 'NC(CCc1ccccc1)C(=O)O',
      region: { x: 15, y: 25, width: 35, height: 45, isRing: false, label: 'Free central carboxylate (Zn-binding)' },
    },
    {
      id: 'ena_proline_cooh',
      name: 'Terminal proline carboxylate',
      purpose: 'Forms an essential ionic bond with ACE Arg/Lys S2\' subsite.',
      category: 'binding',
      smarts: 'N1CCCC1C(=O)O',
      region: { x: 60, y: 25, width: 32, height: 45, isRing: true, label: 'Terminal proline carboxylate' },
    },
    {
      id: 'ena_secondary_amine',
      name: 'Secondary amine',
      purpose: 'Protonated secondary amine mimicking the scissile amide NH of angiotensin I.',
      category: 'binding',
      smarts: '[NX3H1]',
      region: { x: 42, y: 40, width: 18, height: 25, isRing: false, label: 'Secondary amine' },
    },
  ],

  colesevelam: [
    {
      id: 'col_backbone',
      name: 'Polyallylamine polymer backbone',
      purpose: 'Non-absorbed cationic polymer backbone binding negatively charged bile acids in the GI lumen.',
      category: 'binding',
      smarts: 'CC[NH2+]CC',
      region: { x: 15, y: 25, width: 40, height: 35, isRing: false, label: 'Polyallylamine polymer backbone' },
    },
    {
      id: 'col_crosslink',
      name: 'Crosslinked epichlorohydrin units',
      purpose: 'Epichlorohydrin crosslinks form an insoluble hydrogel matrix preventing systemic absorption.',
      category: 'binding',
      region: { x: 15, y: 60, width: 40, height: 25, isRing: false, label: 'Crosslinked epichlorohydrin units' },
    },
    {
      id: 'col_quat',
      name: 'Quaternary ammonium alkyl side chains',
      purpose: 'Permanent positive charge for high-affinity ionic bile acid sequestration.',
      category: 'pk',
      smarts: 'C[N+](C)(C)C',
      region: { x: 60, y: 20, width: 30, height: 35, isRing: false, label: 'Quaternary ammonium side chains' },
    },
    {
      id: 'col_decyl',
      name: 'Decyl hydrophobic chains',
      purpose: 'Lipophilic alkyl chains engaging hydrophobic steroid faces of bile acids.',
      category: 'pk',
      smarts: 'CCCCCC',
      region: { x: 60, y: 55, width: 30, height: 30, isRing: false, label: 'Decyl hydrophobic chains' },
    },
  ],

  lomitapide: [
    {
      id: 'lom_fluorene',
      name: 'Trifluoromethyl-substituted fluorene-9-carboxamide',
      purpose: 'Planar tricyclic fluorene core with trifluoroethylamide anchor inhibiting microsomal triglyceride transfer protein (MTP).',
      category: 'binding',
      smarts: 'O=C(NCC(F)(F)F)C1(c2ccccc2c3ccccc13)',
      region: { x: 55, y: 20, width: 40, height: 55, isRing: true, label: 'Fluorene-9-carboxamide' },
    },
    {
      id: 'lom_biphenyl',
      name: 'Phenoxy/biphenyl carboxamide bridge',
      purpose: 'Biphenyl carboxamide arm occupying the hydrophobic lipid-binding tunnel of MTP.',
      category: 'binding',
      smarts: 'O=C(NC1CCNCC1)c2ccccc2c3ccc(C(F)(F)F)cc3',
      region: { x: 5, y: 20, width: 40, height: 55, isRing: true, label: 'Biphenyl carboxamide bridge' },
    },
    {
      id: 'lom_piperidine',
      name: 'Piperidine central linker',
      purpose: 'Central piperidine spacer orienting the two lipophilic domains.',
      category: 'binding',
      smarts: 'C1CCNCC1',
      region: { x: 40, y: 35, width: 20, height: 30, isRing: true, label: 'Piperidine central linker' },
    },
    {
      id: 'lom_cf3',
      name: 'Hexafluorinated domains (CF3 groups)',
      purpose: 'Dual CF3 groups blocking CYP oxidative metabolism and boosting MTP affinity.',
      category: 'binding',
      smarts: 'C(F)(F)F',
      region: { x: 10, y: 75, width: 80, height: 18, isRing: false, label: 'Hexafluorinated domains (CF3 groups)' },
    },
  ],

  isosorbide: [
    {
      id: 'iso_thf',
      name: 'Two fused tetrahydrofuran rings',
      purpose: 'Rigid V-shaped cis-fused bicyclic core conferring osmotic diuretic stability.',
      category: 'binding',
      smarts: 'C1CO[CH]2[CH]1OC[CH]2',
      region: { x: 20, y: 25, width: 60, height: 50, isRing: true, label: 'Two fused tetrahydrofuran rings' },
    },
    {
      id: 'iso_oh',
      name: 'Two secondary hydroxyl groups (endo and exo)',
      purpose: 'Endo- and exo-OH groups conferring water solubility and osmotic activity.',
      category: 'pk',
      smarts: '[OX2H]',
      region: { x: 10, y: 15, width: 80, height: 25, isRing: false, label: 'Two secondary hydroxyl groups' },
    },
    {
      id: 'iso_backbone',
      name: 'Bicyclic diether backbone',
      purpose: '1,4:3,6-Dianhydrohexitol core resistant to metabolic degradation.',
      smarts: 'O[CH]1CO[CH]2[CH]1OC[CH]2O',
      region: { x: 20, y: 65, width: 60, height: 25, isRing: true, label: 'Bicyclic diether backbone' },
    },
  ],

  degarelix: [
    {
      id: 'deg_2nal1',
      name: 'D-2Nal1',
      purpose: 'N-terminal D-2-naphthylalanine hydrophobic GnRH receptor antagonist anchor.',
      category: 'binding',
      region: { x: 5, y: 20, width: 20, height: 25, isRing: true, label: 'D-2Nal1' },
    },
    {
      id: 'deg_4cpa2',
      name: 'D-4Cpa2',
      purpose: 'D-4-chlorophenylalanine residue required for GnRH receptor antagonism.',
      category: 'binding',
      region: { x: 25, y: 20, width: 20, height: 25, isRing: true, label: 'D-4Cpa2' },
    },
    {
      id: 'deg_3pal3',
      name: 'D-3Pal3',
      purpose: 'D-3-pyridylalanine residue balancing receptor affinity and solubility.',
      category: 'binding',
      region: { x: 45, y: 20, width: 20, height: 25, isRing: true, label: 'D-3Pal3' },
    },
    {
      id: 'deg_4aminophe',
      name: '4-amino-Phe modifications',
      purpose: 'Ureido-phenylalanine modification preventing histamine release vs older GnRH antagonists.',
      category: 'binding',
      smarts: 'c1ccc(NC(=O)N)cc1',
      region: { x: 15, y: 55, width: 35, height: 35, isRing: true, label: '4-amino-Phe modifications' },
    },
    {
      id: 'deg_hor',
      name: 'L-Hydroorotyl cap on 4-amino-Phe',
      purpose: 'L-Hydroorotyl amide on the position-5 4-aminophenylalanine; a polar, hydrogen-bonding cap.',
      category: 'pk',
      smarts: 'O=C1CC(C(=O)N)NC(=O)N1',
      region: { x: 55, y: 55, width: 35, height: 35, isRing: true, label: 'L-Hydroorotyl cap' },
    },
  ],

  elagolix: [
    {
      id: 'ela_uracil',
      name: 'Fluorinated uracil ring',
      purpose: 'Central N,N\'-disubstituted uracil scaffold mimicking GnRH peptide turn.',
      category: 'binding',
      smarts: 'O=c1ccnc(=O)n1',
      region: { x: 35, y: 25, width: 30, height: 40, isRing: true, label: 'Fluorinated uracil ring' },
    },
    {
      id: 'ela_cf3benzyl',
      name: 'Trifluoromethyl benzyl core',
      purpose: 'Fluoro-trifluoromethyl-benzyl substituent filling the GnRH receptor hydrophobic pocket.',
      category: 'binding',
      smarts: 'FC(F)(F)c1cc(F)ccc1',
      region: { x: 5, y: 30, width: 30, height: 40, isRing: true, label: 'Trifluoromethyl benzyl core' },
    },
    {
      id: 'ela_butyric',
      name: 'Butyric acid pharmacophore tail',
      purpose: 'Zwitterionic-compatible carboxylate tail conferring oral nonpeptide GnRH antagonism.',
      category: 'binding',
      smarts: '[NX3;H1]CCCC(=O)[OX2H1]',
      region: { x: 65, y: 30, width: 30, height: 40, isRing: false, label: 'Butyric acid pharmacophore tail' },
    },
  ],

  relugolix: [
    {
      id: 'rel_uracil',
      name: 'Uracil/pyrimidine-dione scaffold',
      purpose: 'Fused pyrimidine-2,4-dione core locking the GnRH antagonist pharmacophore.',
      category: 'binding',
      smarts: '[#6](=[OX1])[#7]',
      region: { x: 35, y: 25, width: 30, height: 40, isRing: true, label: 'Uracil/pyrimidine-dione scaffold' },
    },
    {
      id: 'rel_difluorobenzyl',
      name: '2,6-Difluorobenzyl substituent',
      purpose: '2,6-Difluorobenzyl group on N1 of the thienopyrimidine-dione, a lipophilic aromatic arm.',
      category: 'binding',
      smarts: 'Fc1cccc(F)c1C',
      region: { x: 5, y: 30, width: 30, height: 40, isRing: true, label: '2,6-Difluorobenzyl substituent' },
    },
    {
      id: 'rel_carbamate',
      name: 'N-Methoxyurea on the pendant phenyl',
      purpose: 'Aryl methoxyurea; a hydrogen-bonding group on the 6-phenyl ring.',
      category: 'binding',
      smarts: 'NC(=O)NOC',
      region: { x: 65, y: 30, width: 30, height: 40, isRing: true, label: 'N-Methoxyurea' },
    },
  ],

  tolvaptan: [
    {
      id: 'tolv_core',
      name: 'Benzazepinone heterocyclic core',
      purpose: '5-Hydroxy-benzazepine/tetrahydroquinoline amide core conferring V2 vasopressin receptor antagonism.',
      category: 'binding',
      smarts: 'O=C([#7;R]-[#6;R]-[#6;R]-[#6;R])',
      region: { x: 60, y: 25, width: 32, height: 45, isRing: true, label: 'Benzazepinone heterocyclic core' },
    },
    {
      id: 'tolv_7chloro',
      name: '7-chloro substituent',
      purpose: 'Chloro substituent on the benzamide ring tuning V2 receptor selectivity over V1a.',
      category: 'binding',
      smarts: 'Clc1ccccc1',
      region: { x: 5, y: 25, width: 28, height: 35, isRing: false, label: '7-chloro substituent' },
    },
    {
      id: 'tolv_methylbenzamide',
      name: '2-methylbenzamide motif',
      purpose: 'Ortho-methylbenzamide linker orienting the terminal pyridyl/biphenyl arm.',
      category: 'binding',
      smarts: 'Cc1cc(NC(=O))ccc1',
      region: { x: 30, y: 30, width: 30, height: 40, isRing: true, label: '2-methylbenzamide motif' },
    },
  ],

  conivaptan: [
    {
      id: 'con_core',
      name: 'Benzazepine bicyclic core',
      purpose: 'Fused bicyclic amine core anchoring dual V1a/V2 vasopressin receptor antagonism.',
      category: 'binding',
      smarts: '[NX3]1CCc2[nH]cnc2-c2ccccc21',
      region: { x: 62, y: 25, width: 30, height: 45, isRing: true, label: 'Benzazepine bicyclic core' },
    },
    {
      id: 'con_biphenyl',
      name: 'Biphenyl carboxamide',
      purpose: 'Rigid biphenyl-2-carboxamide spacer spanning the vasopressin binding pocket.',
      category: 'binding',
      smarts: 'c1ccccc1-c2ccccc2C(=O)N',
      region: { x: 30, y: 25, width: 32, height: 45, isRing: true, label: 'Biphenyl carboxamide' },
    },
    {
      id: 'con_imidazole',
      name: '2-Methylimidazole fused ring',
      purpose: '2-Methylimidazole fused to the benzazepine; a heteroaromatic hydrogen-bonding group.',
      category: 'binding',
      smarts: '[CH3]c1ncc[nH]1',
      region: { x: 5, y: 25, width: 25, height: 40, isRing: true, label: '2-Methylimidazole' },
    },
  ],

  mestranol: [
    {
      id: 'mes_3methoxy',
      name: '3-methoxy ether (-OCH3)',
      purpose: 'Prodrug 3-methyl ether requiring hepatic CYP2C9 O-demethylation to active ethinyl estradiol.',
      category: 'prodrug',
      smarts: 'COc1ccccc1',
      region: { x: 5, y: 30, width: 28, height: 40, isRing: false, label: '3-methoxy ether (-OCH3)' },
    },
    {
      id: 'mes_ethinyl',
      name: '17α-ethinyl group (-C≡CH)',
      purpose: 'Blocks 17β-HSD oxidation at C17, conferring oral estrogen bioavailability.',
      category: 'pk',
      smarts: 'C#C',
      region: { x: 70, y: 20, width: 22, height: 25, isRing: false, label: '17α-ethinyl group' },
    },
    {
      id: 'mes_17oh',
      name: '17β-hydroxyl',
      purpose: 'Essential H-bond donor to ER His524.',
      category: 'binding',
      smarts: '[OX2H]',
      region: { x: 70, y: 50, width: 22, height: 25, isRing: false, label: '17β-hydroxyl' },
    },
  ],

  quinestrol: [
    {
      id: 'qui_cyclopentyl',
      name: '3-cyclopentyl ether',
      purpose: 'Lipophilic 3-cyclopentyl ether prodrug stored in adipose tissue for ultra-long depot release.',
      category: 'prodrug',
      smarts: 'C1CCCC1Oc',
      region: { x: 5, y: 30, width: 28, height: 40, isRing: true, label: '3-cyclopentyl ether' },
    },
    {
      id: 'qui_ethinyl',
      name: '17α-ethinyl group',
      purpose: 'Prevents first-pass 17β-OH oxidation for oral activity.',
      category: 'pk',
      smarts: 'C#C',
      region: { x: 70, y: 20, width: 22, height: 25, isRing: false, label: '17α-ethinyl group' },
    },
    {
      id: 'qui_17oh',
      name: '17β-hydroxyl',
      purpose: 'Binds ER His524.',
      category: 'binding',
      smarts: '[OX2H]',
      region: { x: 70, y: 50, width: 22, height: 25, isRing: false, label: '17β-hydroxyl' },
    },
  ],

  medroxyprogesterone_acetate: [
    {
      id: 'mpa_6methyl',
      name: '6α-methyl group',
      purpose: 'Blocks 6-hydroxylation and A-ring reduction, dramatically increasing oral/depot progestin potency.',
      category: 'pk',
      smarts: '[CH3][CH]C1=CC(=O)CC[C]1',
      region: { x: 25, y: 60, width: 25, height: 25, isRing: false, label: '6α-methyl group' },
    },
    {
      id: 'mpa_acetoxy',
      name: '17α-acetoxy group',
      purpose: 'Sterically shields the C20 ketone from rapid metabolic reduction.',
      category: 'pk',
      smarts: 'CC(=O)O[C]',
      region: { x: 65, y: 55, width: 28, height: 30, isRing: false, label: '17α-acetoxy group' },
    },
    {
      id: 'mpa_c20',
      name: 'C20-ketone',
      purpose: 'Pregnane D-ring ketone engaging the progesterone receptor.',
      category: 'binding',
      smarts: 'CC(=O)[C](OC(=O)C)',
      region: { x: 65, y: 15, width: 28, height: 30, isRing: false, label: 'C20-ketone' },
    },
  ],

  megestrol_acetate: [
    {
      id: 'mega_6methyl_diene',
      name: '6-methyl-Δ6 double bond (conjugated 4,6-dien-3-one)',
      purpose: 'Conjugated 4,6-dien-3-one + 6-methyl prevents metabolic A/B-ring reduction.',
      category: 'pk',
      smarts: 'CC(=CC1=CC(=O)CC[C]1)',
      region: { x: 10, y: 30, width: 38, height: 45, isRing: true, label: '6-methyl-Δ6 double bond' },
    },
    {
      id: 'mega_acetoxy',
      name: '17α-acetoxy ester',
      purpose: 'Protects C20 ketone from 20-ketosteroid reductase.',
      category: 'prodrug',
      smarts: 'CC(=O)O[C]',
      region: { x: 65, y: 55, width: 28, height: 30, isRing: false, label: '17α-acetoxy ester' },
    },
    {
      id: 'mega_c20',
      name: 'C20-ketone',
      purpose: 'Progesterone receptor D-ring carbonyl anchor.',
      category: 'binding',
      smarts: 'CC(=O)[C](OC(=O)C)',
      region: { x: 65, y: 15, width: 28, height: 30, isRing: false, label: 'C20-ketone' },
    },
  ],

  drospirenone: [
    {
      id: 'dro_enone',
      name: 'Δ4-3-ketone',
      purpose: 'Essential steroid A-ring enone for PR/MR binding.',
      category: 'binding',
      smarts: 'O=C1C=CCCC1',
      region: { x: 8, y: 35, width: 28, height: 40, isRing: true, label: 'Δ4-3-ketone' },
    },
    {
      id: 'dro_67methylene',
      name: '6,7-methylene (cyclopropyl ring)',
      purpose: 'B-ring cyclopropyl lock stabilizing the PR/MR antagonist conformation.',
      category: 'binding',
      smarts: '[CH]1[CH2][CH]1C=CC(=O)',
      region: { x: 30, y: 60, width: 25, height: 28, isRing: true, label: '6,7-methylene' },
    },
    {
      id: 'dro_1516methylene',
      name: '15,16-methylene (cyclopropyl ring)',
      purpose: 'D-ring cyclopropyl modification tuning progestational and anti-androgenic potency.',
      category: 'binding',
      smarts: '[CX4]1CC1',
      region: { x: 55, y: 60, width: 25, height: 28, isRing: true, label: '15,16-methylene' },
    },
  ],

  androstenedione: [
    {
      id: 'and_c3ketone',
      name: 'C3-ketone',
      purpose: 'A-ring Δ4-3-ketone engaging steroid receptor Arg/Gln.',
      category: 'binding',
      smarts: 'O=C1CC[C]C=C1',
      region: { x: 8, y: 35, width: 28, height: 40, isRing: true, label: 'C3-ketone' },
    },
    {
      id: 'and_c17ketone',
      name: 'C17-ketone (carbonyl)',
      purpose: 'Oxidized C17 ketone (weak androgen precursor requiring 17β-HSD reduction to testosterone).',
      category: 'binding',
      smarts: 'O=C1CC[CH][C]1(C)',
      region: { x: 65, y: 25, width: 28, height: 40, isRing: true, label: 'C17-ketone (carbonyl)' },
    },
    {
      id: 'and_delta4',
      name: 'Δ4 double bond',
      purpose: 'Conjugated enone unsaturation required for aromatase/5α-reductase recognition.',
      category: 'binding',
      smarts: 'C=CC(=O)',
      region: { x: 15, y: 65, width: 22, height: 22, isRing: false, label: 'Δ4 double bond' },
    },
  ],

  dimethisterone: [
    {
      id: 'dim_propynyl',
      name: '17α-(1-propynyl) group (-C≡C-CH3)',
      purpose: 'Bulky 17α-propynyl group causes steric clash with the androgen receptor, minimizing androgenicity.',
      category: 'binding',
      smarts: '[CH3]C#C',
      region: { x: 70, y: 15, width: 25, height: 25, isRing: false, label: '17α-(1-propynyl) group' },
    },
    {
      id: 'dim_6methyl',
      name: '6α-methyl group',
      purpose: 'Blocks metabolic 6-hydroxylation.',
      category: 'pk',
      smarts: '[CH3][CH]C1=CC(=O)CC[C]1',
      region: { x: 25, y: 60, width: 25, height: 25, isRing: false, label: '6α-methyl group' },
    },
    {
      id: 'dim_17oh',
      name: '17β-hydroxyl',
      purpose: 'PR/AR H-bond donor.',
      category: 'pk',
      smarts: '[OX2H]',
      region: { x: 70, y: 50, width: 22, height: 25, isRing: false, label: '17β-hydroxyl' },
    },
    {
      id: 'dim_enone',
      name: 'Δ4-3-ketone',
      purpose: 'Essential A-ring steroid pharmacophore.',
      category: 'binding',
      smarts: 'O=C1CC[C]C=C1',
      region: { x: 8, y: 35, width: 28, height: 40, isRing: true, label: 'Δ4-3-ketone' },
    },
  ],

  '11_deoxycorticosterone': [
    {
      id: 'doc_no_11oh',
      name: 'Lack of 11-oxygenation (no 11β-OH)',
      purpose: 'Absence of 11β-OH abolishes glucocorticoid receptor activity while preserving mineralocorticoid potency.',
      category: 'binding',
      region: { x: 38, y: 15, width: 24, height: 26, isRing: false, label: 'Lack of 11-oxygenation' },
    },
    {
      id: 'doc_21oh',
      name: '21-hydroxyl',
      purpose: 'C21-OH side chain essential for mineralocorticoid receptor binding.',
      category: 'pk',
      smarts: '[OX2H][CH2]C(=O)',
      region: { x: 68, y: 20, width: 26, height: 32, isRing: false, label: '21-hydroxyl' },
    },
    {
      id: 'doc_enone',
      name: 'Δ4-3-ketone',
      purpose: 'Endogenous A-ring enone anchoring the mineralocorticoid receptor.',
      category: 'binding',
      smarts: 'O=C1CC[C]C=C1',
      region: { x: 8, y: 35, width: 28, height: 40, isRing: true, label: 'Δ4-3-ketone' },
    },
  ],

  '6alpha_methylnorethindrone': [
    {
      id: 'mnet_19nor',
      name: '19-Nor-delta-4-3-ketone A-ring (lacks C19 angular methyl)',
      purpose: 'Removal of C19 methyl converts testosterone-like androgen into potent progestin.',
      category: 'binding',
      smarts: 'O=C1CC[CH]C=C1',
      region: { x: 8, y: 35, width: 28, height: 40, isRing: true, label: '19-Nor-delta-4-3-ketone A-ring' },
    },
    {
      id: 'mnet_6methyl',
      name: '6alpha-Methyl substituent (blocks metabolic hydroxylation)',
      purpose: 'Sterically blocks CYP-mediated 6-hydroxylation for prolonged half-life.',
      category: 'pk',
      smarts: '[CH3][CH]C1=CC(=O)CC[CH]1',
      region: { x: 25, y: 60, width: 25, height: 25, isRing: false, label: '6alpha-Methyl substituent' },
    },
    {
      id: 'mnet_ethynyl',
      name: '17alpha-Ethynyl substituent (confers oral bioavailability)',
      purpose: 'Prevents first-pass C17 oxidation.',
      category: 'binding',
      smarts: 'C#C',
      region: { x: 70, y: 20, width: 22, height: 25, isRing: false, label: '17alpha-Ethynyl substituent' },
    },
    {
      id: 'mnet_17oh',
      name: '17beta-Hydroxyl group',
      purpose: 'Essential H-bond donor at the progesterone receptor.',
      category: 'pk',
      smarts: '[OX2H]',
      region: { x: 70, y: 50, width: 22, height: 25, isRing: false, label: '17beta-Hydroxyl group' },
    },
  ],

  flugestone: [
    {
      id: 'flug_enone',
      name: 'Delta-4-3-ketone A-ring',
      purpose: 'Essential steroid A-ring enone for glucocorticoid/progestin receptor binding.',
      category: 'binding',
      smarts: 'O=C1CC[C]C=C1',
      region: { x: 8, y: 35, width: 28, height: 40, isRing: true, label: 'Delta-4-3-ketone A-ring' },
    },
    {
      id: 'flug_9fluoro',
      name: '9alpha-Fluoro substituent (electron-withdrawing enhancer of 11beta-OH acidity)',
      purpose: 'Inductively increases 11β-OH H-bond acidity and blocks 11β-HSD2 inactivation.',
      category: 'binding',
      smarts: 'F[C;R]',
      region: { x: 35, y: 55, width: 22, height: 25, isRing: false, label: '9alpha-Fluoro substituent' },
    },
    {
      id: 'flug_11oh',
      name: '11beta-Hydroxyl group',
      purpose: 'Direct glucocorticoid receptor H-bond donor.',
      category: 'pk',
      smarts: '[OX2H][CH;R]',
      region: { x: 35, y: 20, width: 22, height: 25, isRing: false, label: '11beta-Hydroxyl group' },
    },
    {
      id: 'flug_17oh',
      name: '17alpha-Hydroxyl pregnane side chain (lacks 21-OH)',
      purpose: 'Pregnane D-ring 17α-OH without 21-OH.',
      category: 'pk',
      smarts: '[OX2H][C;R](C(=O)C)',
      region: { x: 68, y: 25, width: 25, height: 35, isRing: false, label: '17alpha-Hydroxyl pregnane side chain' },
    },
  ],

  levothyroxine: [
    {
      id: 't4_inner_diiodo',
      name: 'Inner ring 3,5-diiodo substituents',
      purpose: 'Steric 3,5-diiodo substituents lock the two phenyl rings into an orthogonal (~120°) active conformation.',
      category: 'binding',
      smarts: 'Ic1cc(CC(N))cc(I)c1',
      region: { x: 40, y: 20, width: 28, height: 50, isRing: true, label: 'Inner ring 3,5-diiodo substituents' },
    },
    {
      id: 't4_outer_diiodo',
      name: "Outer ring 3',5'-diiodo substituents",
      purpose: 'Prodrug T4 carries two outer-ring iodines; 5\'-deiodinase removes one to yield active T3.',
      category: 'binding',
      smarts: 'Ic1c([OX2H])c(I)ccc1',
      region: { x: 5, y: 20, width: 28, height: 50, isRing: true, label: "Outer ring 3',5'-diiodo substituents" },
    },
    {
      id: 't4_ether',
      name: 'Bridging ether oxygen',
      purpose: 'Diphenyl ether bridge maintaining the ~120° biaryl angle.',
      category: 'binding',
      smarts: 'c[OX2]c',
      region: { x: 30, y: 35, width: 15, height: 25, isRing: false, label: 'Bridging ether oxygen' },
    },
    {
      id: 't4_4oh',
      name: "4'-phenolic OH",
      purpose: 'Essential H-bond donor to thyroid hormone receptor His435.',
      category: 'binding',
      smarts: 'c1ccccc1[OX2H]',
      region: { x: 5, y: 65, width: 22, height: 25, isRing: false, label: "4'-phenolic OH" },
    },
    {
      id: 't4_alanine',
      name: 'Alanine side chain',
      purpose: 'Zwitterionic amino acid tail engaging TR Arg282/Arg320.',
      category: 'pk',
      smarts: 'N[CH](C(=O)O)Cc',
      region: { x: 68, y: 25, width: 28, height: 45, isRing: false, label: 'Alanine side chain' },
    },
  ],

  liothyronine: [
    {
      id: 't3_inner_diiodo',
      name: 'Inner ring 3,5-diiodo substituents',
      purpose: 'Locks the orthogonal biaryl conformation required for TR binding.',
      category: 'binding',
      smarts: 'Ic1cc(CC(N))cc(I)c1',
      region: { x: 40, y: 20, width: 28, height: 50, isRing: true, label: 'Inner ring 3,5-diiodo substituents' },
    },
    {
      id: 't3_outer_3iodo',
      name: "Outer ring single 3'-iodo substituent",
      purpose: 'Single distal 3\'-iodo fits the TR hydrophobic pocket ~10x better than T4.',
      category: 'binding',
      smarts: 'Ic1c([OX2H])cccc1',
      region: { x: 5, y: 20, width: 28, height: 50, isRing: true, label: "Outer ring single 3'-iodo substituent" },
    },
    {
      id: 't3_unsub_5',
      name: "Unsubstituted 5'-position",
      purpose: 'Absence of 5\'-iodine removes steric clash in the thyroid receptor pocket.',
      category: 'binding',
      region: { x: 5, y: 5, width: 25, height: 15, isRing: false, label: "Unsubstituted 5'-position" },
    },
    {
      id: 't3_4oh',
      name: "4'-phenolic OH",
      purpose: 'H-bond donor to TR His435.',
      category: 'binding',
      smarts: 'c1ccccc1[OX2H]',
      region: { x: 5, y: 65, width: 22, height: 25, isRing: false, label: "4'-phenolic OH" },
    },
    {
      id: 't3_alanine',
      name: 'Alanine side chain',
      purpose: 'Zwitterionic amino acid tail.',
      category: 'pk',
      smarts: 'N[CH](C(=O)O)Cc',
      region: { x: 68, y: 25, width: 28, height: 45, isRing: false, label: 'Alanine side chain' },
    },
  ],

  reverse_t3: [
    {
      id: 'rt3_inner_3iodo',
      name: 'Inner ring single 3-iodo substituent',
      purpose: 'Loss of 5-iodine eliminates the orthogonal steric lock, rendering rT3 hormonally inactive.',
      category: 'binding',
      smarts: 'Ic1cc(CC(N))ccc1',
      region: { x: 40, y: 20, width: 28, height: 50, isRing: true, label: 'Inner ring single 3-iodo substituent' },
    },
    {
      id: 'rt3_outer_diiodo',
      name: "Outer ring 3',5'-diiodo substituents",
      purpose: 'Retained outer-ring 3\',5\'-diiodo substituents.',
      category: 'binding',
      smarts: 'Ic1c([OX2H])c(I)ccc1',
      region: { x: 5, y: 20, width: 28, height: 50, isRing: true, label: "Outer ring 3',5'-diiodo substituents" },
    },
    {
      id: 'rt3_unsub_5',
      name: 'Unsubstituted 5-position on inner ring',
      purpose: 'Missing C5-iodine allows free rotation and abolishes TR activation.',
      category: 'binding',
      region: { x: 40, y: 5, width: 25, height: 15, isRing: false, label: 'Unsubstituted 5-position' },
    },
  ],

  potassium_iodide: [
    {
      id: 'ki_iodide',
      name: 'Iodide anion (I-)',
      purpose: 'High-dose iodide inhibits thyroid hormone release and organification (Wolff-Chaikoff effect).',
      category: 'binding',
      smarts: '[I-]',
      region: { x: 50, y: 25, width: 35, height: 45, isRing: false, label: 'Iodide anion (I-)' },
    },
    {
      id: 'ki_potassium',
      name: 'Potassium cation (K+)',
      purpose: 'Counterion for oral/solution iodide delivery.',
      category: 'pk',
      smarts: '[K+]',
      region: { x: 15, y: 25, width: 30, height: 45, isRing: false, label: 'Potassium cation (K+)' },
    },
  ],

  potassium_perchlorate: [
    {
      id: 'kclo4_anion',
      name: 'Perchlorate tetrahedral oxyanion (ClO4-)',
      purpose: 'Competitively inhibits the sodium-iodide symporter (NIS) by mimicking iodide.',
      category: 'binding',
      smarts: '[O-][ClX4]',
      region: { x: 45, y: 20, width: 45, height: 55, isRing: false, label: 'Perchlorate tetrahedral oxyanion (ClO4-)' },
    },
    {
      id: 'kclo4_potassium',
      name: 'Potassium cation (K+)',
      purpose: 'Counterion for perchlorate salt.',
      category: 'pk',
      smarts: '[K+]',
      region: { x: 10, y: 25, width: 30, height: 45, isRing: false, label: 'Potassium cation (K+)' },
    },
  ],

  sodium_iodide: [
    {
      id: 'nai_iodide',
      name: 'Iodide anion (I-)',
      purpose: 'Radioactive 131-I or 123-I concentrated via NIS for thyroid ablation or imaging.',
      category: 'binding',
      smarts: '[I-]',
      region: { x: 50, y: 25, width: 35, height: 45, isRing: false, label: 'Iodide anion (I-)' },
    },
    {
      id: 'nai_sodium',
      name: 'Sodium cation (Na+)',
      purpose: 'Counterion for sodium iodide.',
      category: 'pk',
      smarts: '[Na+]',
      region: { x: 15, y: 25, width: 30, height: 45, isRing: false, label: 'Sodium cation (Na+)' },
    },
  ],

  apixaban: [
    {
      id: 'apix_core',
      name: 'Pyrazolopyridine core',
      purpose: 'Tetrahydropyrazolopyridinone core orienting the P1 and P4 Factor Xa binding arms.',
      category: 'binding',
      smarts: 'O=C1NCCc2c1nn(c2)',
      region: { x: 30, y: 25, width: 35, height: 45, isRing: true, label: 'Pyrazolopyridine core' },
    },
    {
      id: 'apix_lactam',
      name: 'Valerolactam (piperidinone) P4 motif',
      purpose: 'Neutral delta-lactam ring occupying the Factor Xa S4 aromatic box without basicity.',
      category: 'binding',
      smarts: 'O=C1CCCCN1c2ccccc2',
      region: { x: 65, y: 25, width: 30, height: 45, isRing: true, label: 'Valerolactam P4 motif' },
    },
    {
      id: 'apix_methoxyphenyl',
      name: 'p-Methoxyphenyl P1 group',
      purpose: 'Neutral p-methoxyphenyl ring filling the S1 pocket (avoiding strongly basic amidine oral absorption penalties).',
      category: 'binding',
      smarts: 'COc1ccccc1',
      region: { x: 5, y: 25, width: 28, height: 45, isRing: true, label: 'p-Methoxyphenyl P1 group' },
    },
    {
      id: 'apix_carboxamide',
      name: 'Primary carboxamide',
      purpose: 'Hydrogen-bonding amide stabilizing Factor Xa active-site binding.',
      category: 'binding',
      smarts: 'NC(=O)c',
      region: { x: 35, y: 65, width: 25, height: 25, isRing: false, label: 'Primary carboxamide' },
    },
  ],

  // =========================================================================
  // Final Exam & Exam 4 High-Yield Curated Batch (20 drugs)
  // =========================================================================
  furosemide: [
    {
      id: 'furo_cooh',
      name: 'C1 Carboxylic acid',
      purpose: 'Anionic carboxylate required for OAT1/3 tubular secretion and NKCC2 binding.',
      casual_sar_explanation: 'Deprotonated at physiological pH (pKa ~3.9) so OAT transporters actively secrete furosemide into the proximal tubule lumen.',
      category: 'pharmacophore',
      smarts: 'C(=O)[OX2H]',
      region: { x: 45, y: 65, width: 25, height: 25, isRing: false, label: 'C1 Carboxylic acid' },
    },
    {
      id: 'furo_furfurylamino',
      name: 'C2 Furfurylamino substituent',
      purpose: 'Lipophilic 2-furylmethylamine substituent conferring high-ceiling NKCC2 potency.',
      casual_sar_explanation: 'Defines furosemide’s loop-diuretic scaffold; loss or truncation abolishes high-ceiling diuresis.',
      category: 'binding',
      smarts: 'NCc1ccco1',
      region: { x: 10, y: 20, width: 35, height: 35, isRing: true, label: 'C2 Furfurylamino' },
    },
    {
      id: 'furo_chloro',
      name: 'C4 Chloro substituent',
      purpose: 'Electron-withdrawing halide boosting sulfonamide acidity and NKCC2 affinity.',
      casual_sar_explanation: 'Pulls electron density from the benzene ring to sharpen the sulfonamide H-bond donor.',
      category: 'binding',
      smarts: '[Cl]',
      region: { x: 75, y: 55, width: 18, height: 18, isRing: false, label: 'C4 Chloro' },
    },
    {
      id: 'furo_sulfonamide',
      name: 'C5 Unsubstituted sulfonamide',
      purpose: 'Primary sulfonamide (-SO2NH2) essential for loop diuretic activity.',
      casual_sar_explanation: 'Any N-substitution on this sulfonamide eliminates loop diuretic efficacy.',
      category: 'pharmacophore',
      smarts: 'S(=O)(=O)N',
      region: { x: 65, y: 20, width: 28, height: 28, isRing: false, label: 'C5 Sulfonamide' },
    },
  ],

  spironolactone: [
    {
      id: 'spiro_spirolactone',
      name: '17-Spirolactone ring (γ-lactone)',
      purpose: 'Steric antagonist warhead that prevents mineralocorticoid receptor helix-12 closure.',
      casual_sar_explanation: 'Opens slightly or stays intact to wedge the MR pocket open in an inactive antagonist state.',
      category: 'pharmacophore',
      smarts: '[CX4]1(CCC(=O)O1)',
      region: { x: 70, y: 15, width: 28, height: 32, isRing: true, label: '17-Spirolactone' },
    },
    {
      id: 'spiro_acetylthio',
      name: '7α-Acetylthio prodrug handle',
      purpose: 'Metabolized to 7α-thiomethylspironolactone and canrenone; drives AR/PR cross-reactivity.',
      casual_sar_explanation: 'Thioacetate cleavage generates active metabolites responsible for anti-androgenic gynecomastia.',
      category: 'metabolism',
      smarts: 'CC(=O)S',
      region: { x: 28, y: 65, width: 26, height: 25, isRing: false, label: '7α-Acetylthio' },
    },
    {
      id: 'spiro_enone',
      name: 'Ring A Δ4-3-ketone',
      purpose: 'Conserved steroid A-ring H-bond acceptor anchoring into the MR binding pocket.',
      casual_sar_explanation: 'Mimics aldosterone’s Ring A carbonyl to form the mandatory Arg817/Gln776 H-bond.',
      category: 'binding',
      smarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
      region: { x: 10, y: 35, width: 28, height: 32, isRing: true, label: 'Δ4-3-Ketone' },
    },
  ],

  acetazolamide: [
    {
      id: 'acetaz_sulfonamide',
      name: 'Unsubstituted sulfonamide (-SO2NH2)',
      purpose: 'Deprotonates to coordinate the catalytic Zn2+ ion inside carbonic anhydrase.',
      casual_sar_explanation: 'Must remain unsubstituted (-SO2NH2) to chelate active-site Zn2+ and block HCO3- reabsorption.',
      category: 'pharmacophore',
      smarts: 'S(=O)(=O)N',
      region: { x: 65, y: 30, width: 28, height: 32, isRing: false, label: 'Sulfonamide Zn2+ warhead' },
    },
    {
      id: 'acetaz_thiadiazole',
      name: '1,3,4-Thiadiazole ring',
      purpose: 'Electron-withdrawing heterocycle lowering sulfonamide pKa to ~7.2 for rapid Zn2+ ionization.',
      casual_sar_explanation: 'Acidifies the adjacent sulfonamide ~100x more than a benzene ring, maximizing CA inhibition.',
      category: 'scaffold',
      smarts: 'c1nncs1',
      region: { x: 35, y: 30, width: 28, height: 32, isRing: true, label: '1,3,4-Thiadiazole' },
    },
    {
      id: 'acetaz_acetamido',
      name: '2-Acetamido substituent',
      purpose: 'Polar amide capping the thiadiazole to tune lipophilicity and CA II/IV pocket H-bonding.',
      casual_sar_explanation: 'Blocks metabolic N-dealkylation while providing an H-bond contact in the CA active site.',
      category: 'binding',
      smarts: 'CC(=O)N',
      region: { x: 10, y: 30, width: 25, height: 28, isRing: false, label: '2-Acetamido' },
    },
  ],

  propranolol: [
    {
      id: 'prop_naphthyl',
      name: 'Naphthalene bicyclic core',
      purpose: 'Lipophilic aryloxy core driving high CNS penetration and nonselective β1/β2 affinity.',
      casual_sar_explanation: 'High lipophilicity (cLogP ~3.5) enables blood-brain barrier entry and membrane-stabilizing activity.',
      category: 'scaffold',
      smarts: 'c1ccc2ccccc2c1',
      region: { x: 10, y: 25, width: 35, height: 45, isRing: true, label: 'Naphthalene core' },
    },
    {
      id: 'prop_oxypropanol',
      name: 'Aryloxypropanolamine β-OH linker',
      purpose: 'Stereospecific (S)-β-hydroxyl + ether oxygen providing β-adrenergic receptor H-bonding.',
      casual_sar_explanation: 'The (S)-isomer is ~100x more potent at β-receptors than (R)-propranolol.',
      category: 'pharmacophore',
      smarts: 'OCC(O)C',
      region: { x: 45, y: 35, width: 25, height: 28, isRing: false, label: 'Oxypropanol linker' },
    },
    {
      id: 'prop_isopropylamino',
      name: 'Secondary isopropylamino group',
      purpose: 'Protonated cationic amine forming the mandatory salt bridge with β-receptor Asp113.',
      casual_sar_explanation: 'Bulky isopropyl group biases binding toward β-receptors over α-receptors.',
      category: 'pharmacophore',
      smarts: 'NC(C)C',
      region: { x: 72, y: 30, width: 22, height: 28, isRing: false, label: 'Isopropylamino' },
    },
  ],

  nifedipine: [
    {
      id: 'nif_dhp',
      name: '1,4-Dihydropyridine ring (N1-H)',
      purpose: 'Mandatory boat-shaped Cav1.2 pharmacophore with unsubstituted N1-H donor.',
      casual_sar_explanation: 'N1-methylation or oxidation to pyridine (dehydronifedipine) completely abolishes CCB activity.',
      category: 'pharmacophore',
      smarts: 'C1=C(C)NC(C)=C(C1)',
      region: { x: 30, y: 40, width: 36, height: 36, isRing: true, label: '1,4-DHP ring' },
    },
    {
      id: 'nif_nitrophenyl',
      name: '4-(2-Nitrophenyl) substituent',
      purpose: 'Ortho-nitro group locks the phenyl ring perpendicular to the 1,4-DHP plane.',
      casual_sar_explanation: 'Confers perpendicular bioactive geometry but makes nifedipine photolabile under UV light.',
      category: 'binding',
      smarts: 'c1ccccc1[N+](=O)[O-]',
      region: { x: 32, y: 8, width: 32, height: 30, isRing: true, label: '2-Nitrophenyl' },
    },
    {
      id: 'nif_esters',
      name: 'Symmetric 3,5-dimethyl esters',
      purpose: 'Dual electron-withdrawing esters stabilizing the DHP ring and Cav1.2 H-bonding.',
      casual_sar_explanation: 'Symmetry gives ~10:1 vascular selectivity and short t1/2 (~2 h); breaking symmetry boosts arterial selectivity.',
      category: 'binding',
      smarts: '[CX3](=[OX1])OC',
      region: { x: 68, y: 40, width: 25, height: 30, isRing: false, label: '3,5-Dimethyl esters' },
    },
  ],

  captopril: [
    {
      id: 'cap_thiol',
      name: 'Sulfhydryl (-SH) zinc warhead',
      purpose: 'Coordinates the catalytic Zn2+ ion in the ACE active site directly without prodrug activation.',
      casual_sar_explanation: 'Gives immediate oral activity (no ester prodrug needed) but causes thiol-linked rash and dysgeusia.',
      category: 'pharmacophore',
      smarts: '[SX2H]',
      region: { x: 10, y: 35, width: 20, height: 25, isRing: false, label: 'Zinc-binding -SH' },
    },
    {
      id: 'cap_proline',
      name: 'L-Proline pyrrolidine ring',
      purpose: 'Rigidifies the C-terminal peptide mimic to fit the ACE S2′ subsite.',
      casual_sar_explanation: 'L-stereochemistry is essential for high-affinity ACE blockade.',
      category: 'scaffold',
      smarts: 'C1CCCN1',
      region: { x: 45, y: 30, width: 28, height: 32, isRing: true, label: 'L-Proline ring' },
    },
    {
      id: 'cap_carboxylate',
      name: 'C-terminal carboxylic acid',
      purpose: 'Forms an ionic salt bridge with conserved ACE Lys511/Tyr520.',
      casual_sar_explanation: 'Mimics the C-terminal carboxylate of endogenous angiotensin I.',
      category: 'pharmacophore',
      smarts: 'C(=O)[OX2H]',
      region: { x: 75, y: 35, width: 20, height: 25, isRing: false, label: 'C-terminal COOH' },
    },
  ],

  valsartan: [
    {
      id: 'val_tetrazole',
      name: 'Acidic tetrazole bioisostere',
      purpose: 'Lipophilic carboxylic acid bioisostere (pKa ~4.9) forming a salt bridge with AT1 Lys199.',
      casual_sar_explanation: 'Replaces losartan’s imidazole-5-CH2OH with an acidic tetrazole for high oral AT1 potency.',
      category: 'pharmacophore',
      smarts: '[#7]1~[#7]~[#7]~[#7]~[#6]1',
      region: { x: 68, y: 55, width: 25, height: 28, isRing: true, label: 'Tetrazole' },
    },
    {
      id: 'val_biphenyl',
      name: 'Biphenyl spacer',
      purpose: 'Rigid aromatic scaffold orienting the tetrazole and acyl-valine motifs in AT1.',
      casual_sar_explanation: 'Conserved across most sartans to span the AT1 hydrophobic channel.',
      category: 'scaffold',
      smarts: 'c1ccc(-c2ccccc2)cc1',
      region: { x: 40, y: 35, width: 32, height: 35, isRing: true, label: 'Biphenyl spacer' },
    },
    {
      id: 'val_valine',
      name: 'Acyl L-valine carboxylate',
      purpose: 'Replaces the imidazole ring with an open-chain valine carboxylate for AT1 binding.',
      casual_sar_explanation: 'Provides a second negative charge without needing CYP2C9 oxidation.',
      category: 'binding',
      smarts: 'C(C(C)C)C(=O)O',
      region: { x: 10, y: 55, width: 28, height: 28, isRing: false, label: 'L-Valine COOH' },
    },
    {
      id: 'val_pentanoyl',
      name: 'N-Pentanoyl lipophilic chain',
      purpose: 'Engages the AT1 lipophilic pocket normally occupied by Ang II Ile5.',
      casual_sar_explanation: 'Anchors the non-heterocyclic valsartan scaffold into the receptor.',
      category: 'binding',
      smarts: 'CCCCC(=O)N',
      region: { x: 12, y: 15, width: 28, height: 25, isRing: false, label: 'N-Pentanoyl tail' },
    },
  ],

  irbesartan: [
    {
      id: 'irb_tetrazole',
      name: 'Acidic tetrazole bioisostere',
      purpose: 'Deprotonated AT1 Lys199 ionic anchor.',
      casual_sar_explanation: 'Provides the primary anionic charge for insurmountable AT1 antagonism.',
      category: 'pharmacophore',
      smarts: '[#7]1~[#7]~[#7]~[#7]~[#6]1',
      region: { x: 68, y: 55, width: 25, height: 28, isRing: true, label: 'Tetrazole' },
    },
    {
      id: 'irb_biphenyl',
      name: 'Biphenyl spacer',
      purpose: 'Rigid aromatic linker spanning the AT1 transmembrane pocket.',
      casual_sar_explanation: 'Maintains optimal geometry between the tetrazole and spiro-imidazolinone.',
      category: 'scaffold',
      smarts: 'c1ccc(-c2ccccc2)cc1',
      region: { x: 42, y: 35, width: 30, height: 32, isRing: true, label: 'Biphenyl' },
    },
    {
      id: 'irb_butyl',
      name: '2-Butyl lipophilic chain',
      purpose: 'Hydrophobic anchor mimicking the Ile5 side chain of angiotensin II.',
      casual_sar_explanation: 'Directly active without needing a prodrug ester (unlike candesartan cilexetil).',
      category: 'binding',
      smarts: 'CCCC',
      region: { x: 10, y: 18, width: 24, height: 22, isRing: false, label: '2-Butyl chain' },
    },
    {
      id: 'irb_spiro_core',
      name: 'Spirocyclopentane-imidazolinone',
      purpose: 'Rigid spiro core replacing the free carboxylate/hydroxyl of losartan.',
      casual_sar_explanation: 'Eliminates the need for CYP2C9 bioactivation while boosting oral bioavailability (~60–80%).',
      category: 'scaffold',
      smarts: 'O=C1C2(CCCC2)N=CN1',
      region: { x: 12, y: 45, width: 28, height: 30, isRing: true, label: 'Spiro-imidazolinone' },
    },
  ],

  candesartan_cilexetil: [
    {
      id: 'cand_tetrazole',
      name: 'Acidic tetrazole bioisostere',
      purpose: 'Anionic AT1 Lys199 salt-bridge anchor.',
      casual_sar_explanation: 'Drives ultra-tight, slow-offset insurmountable AT1 blockade.',
      category: 'pharmacophore',
      smarts: '[#7]1~[#7]~[#7]~[#7]~[#6]1',
      region: { x: 68, y: 55, width: 25, height: 28, isRing: true, label: 'Tetrazole' },
    },
    {
      id: 'cand_benzimidazole',
      name: '2-Ethoxybenzimidazole-7-carboxylate',
      purpose: 'Rigid bicyclic core presenting a 7-carboxylate and 2-ethoxy H-bond acceptor.',
      casual_sar_explanation: 'Unmasked 7-COOH creates a dianionic pharmacophore with ~10x higher AT1 affinity than losartan.',
      category: 'scaffold',
      smarts: 'CCOc1nc2cccc(C(=O)O)c2n1',
      region: { x: 15, y: 25, width: 32, height: 35, isRing: true, label: 'Benzimidazole' },
    },
    {
      id: 'cand_cilexetil',
      name: 'Cilexetil carbonate prodrug ester',
      purpose: 'Masks the polar 7-carboxylate to enable GI absorption; cleaved by intestinal esterases.',
      casual_sar_explanation: 'Hydrolyzed completely during gut-wall transit to release active candesartan.',
      category: 'prodrug',
      smarts: 'OC(C)OC(=O)OC1CCCCC1',
      region: { x: 10, y: 65, width: 32, height: 28, isRing: true, label: 'Cilexetil prodrug' },
    },
  ],

  eprosartan: [
    {
      id: 'epro_benzoate',
      name: '4-Carboxybenzyl group (non-biphenyl)',
      purpose: 'Replaces the classic biphenyl-tetrazole with a simpler benzyl carboxylate.',
      casual_sar_explanation: 'Unique non-biphenyl, non-tetrazole ARB that still engages AT1 Lys199.',
      category: 'pharmacophore',
      smarts: 'c1ccc(C(=O)O)cc1',
      region: { x: 60, y: 40, width: 30, height: 32, isRing: true, label: '4-Carboxybenzyl' },
    },
    {
      id: 'epro_thiophene',
      name: 'Thiophene-2-methylene arm',
      purpose: 'Lipophilic heteroaromatic ring engaging a secondary AT1 hydrophobic pocket.',
      casual_sar_explanation: 'Compensates for the lack of a biphenyl-tetrazole scaffold.',
      category: 'binding',
      smarts: 'c1ccsc1',
      region: { x: 10, y: 60, width: 25, height: 28, isRing: true, label: 'Thiophene ring' },
    },
    {
      id: 'epro_acrylic',
      name: 'α-Methylene acrylic acid',
      purpose: 'Second acidic carboxylate orienting the thiophene arm for dual-site AT1 binding.',
      casual_sar_explanation: 'Gives eprosartan a lower oral bioavailability (~13%) and zero CYP metabolism.',
      category: 'pharmacophore',
      smarts: 'C=C(C)C(=O)O',
      region: { x: 35, y: 55, width: 25, height: 25, isRing: false, label: 'Acrylic acid' },
    },
    {
      id: 'epro_imidazole_butyl',
      name: '2-Butylimidazole core',
      purpose: 'Central heteroaromatic scaffold with a 2-butyl lipophilic anchor.',
      casual_sar_explanation: 'Retains the conserved 2-butyl imidazole core seen in losartan.',
      category: 'scaffold',
      smarts: 'CCCCc1nccn1',
      region: { x: 20, y: 15, width: 30, height: 30, isRing: true, label: '2-Butylimidazole' },
    },
  ],

  estradiol: [
    {
      id: 'e2_phenol',
      name: 'Aromatic A-ring 3-phenolic OH',
      purpose: 'Planar phenolic A-ring forming critical H-bonds with ER Glu353 and Arg394.',
      casual_sar_explanation: 'Aromaticity and the 3-OH are mandatory for high-affinity estrogen receptor binding.',
      category: 'pharmacophore',
      smarts: 'Oc1ccccc1',
      region: { x: 10, y: 35, width: 30, height: 35, isRing: true, label: 'A-ring 3-phenol' },
    },
    {
      id: 'e2_17oh',
      name: '17β-Hydroxyl group',
      purpose: 'H-bonds with ER His524; rapidly oxidized by 17β-HSD2 to weak estrone (E1).',
      casual_sar_explanation: 'First-pass 17β-HSD2 oxidation gives oral estradiol <5% bioavailability.',
      category: 'metabolism',
      smarts: '[OX2H][CH;R]',
      region: { x: 70, y: 25, width: 22, height: 25, isRing: false, label: '17β-OH' },
    },
  ],

  ethinyl_estradiol: [
    {
      id: 'ee_phenol',
      name: 'Aromatic A-ring 3-phenolic OH',
      purpose: 'Anchors into ER Glu353/Arg394 for full estrogen receptor agonism.',
      casual_sar_explanation: 'Identical to estradiol’s A-ring, delivering potent systemic ER activation.',
      category: 'pharmacophore',
      smarts: 'Oc1ccccc1',
      region: { x: 10, y: 35, width: 30, height: 35, isRing: true, label: 'A-ring 3-phenol' },
    },
    {
      id: 'ee_17ethinyl',
      name: '17α-Ethinyl group (-C≡CH)',
      purpose: 'Sterically blocks 17β-HSD2 oxidation of C17-OH to unlock oral contraceptive efficacy.',
      casual_sar_explanation: 'Converts the secondary 17β-OH into a non-oxidizable tertiary alcohol (~40–50% oral F).',
      category: 'metabolism',
      smarts: 'C#C',
      region: { x: 70, y: 55, width: 22, height: 22, isRing: false, label: '17α-Ethinyl shield' },
    },
    {
      id: 'ee_17oh',
      name: 'Tertiary 17β-hydroxyl group',
      purpose: 'Preserves ER His524 H-bonding while resisting hepatic 17β-HSD2 inactivation.',
      casual_sar_explanation: 'Retains full agonist geometry without metabolic vulnerability.',
      category: 'pharmacophore',
      smarts: '[OX2H][CX4;R]',
      region: { x: 70, y: 20, width: 22, height: 22, isRing: false, label: '17β-OH' },
    },
  ],

  progesterone: [
    {
      id: 'prog_enone',
      name: 'Ring A Δ4-3-ketone',
      purpose: 'Essential H-bond acceptor engaging progesterone receptor Gln725 and Arg766.',
      casual_sar_explanation: 'Required for PR binding; rapidly reduced in liver (poor oral bioavailability).',
      category: 'pharmacophore',
      smarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
      region: { x: 10, y: 35, width: 30, height: 35, isRing: true, label: 'Δ4-3-Ketone' },
    },
    {
      id: 'prog_c20ketone',
      name: 'C17 Acetyl (C20-ketone)',
      purpose: 'Positions the C20 carbonyl in the PR ligand-binding pocket for agonist helix-12 folding.',
      casual_sar_explanation: 'Rapidly reduced at C20 by hepatic 20α-HSD, necessitating micronized or depot dosing.',
      category: 'metabolism',
      smarts: 'CC(=O)[CH;R]',
      region: { x: 68, y: 20, width: 25, height: 25, isRing: false, label: 'C20-Ketone' },
    },
  ],

  testosterone: [
    {
      id: 'test_enone',
      name: 'Ring A Δ4-3-ketone',
      purpose: 'Anchors AR Asn705/Arg752 and serves as the 5α-reductase substrate site (T -> DHT).',
      casual_sar_explanation: 'Aromatized by CYP19 (aromatase) to estradiol or 5α-reduced to more potent DHT.',
      category: 'pharmacophore',
      smarts: 'O=C1CC[C;R]([CH3])[C;R]=C1',
      region: { x: 10, y: 35, width: 30, height: 35, isRing: true, label: 'Δ4-3-Ketone' },
    },
    {
      id: 'test_17oh',
      name: '17β-Hydroxyl group',
      purpose: 'Mandatory H-bond donor for AR activation; rapidly oxidized by 17β-HSD2.',
      casual_sar_explanation: 'First-pass oxidation limits oral testosterone; 17α-methylation or esterification is used clinically.',
      category: 'metabolism',
      smarts: '[OX2H][CH;R]',
      region: { x: 70, y: 25, width: 22, height: 25, isRing: false, label: '17β-OH' },
    },
  ],

  finasteride: [
    {
      id: 'finast_azalactam',
      name: '4-Aza Δ1-3-one lactam (Ring A)',
      purpose: 'Mimics the testosterone enolate transition state and forms a covalent NADP-adduct in 5α-reductase.',
      casual_sar_explanation: 'Turns the steroid into a tight-binding mechanism-based Type II 5α-reductase inhibitor.',
      category: 'pharmacophore',
      smarts: 'O=C1C=C[C;R]([CH3])[C;R][NH;R]1',
      region: { x: 10, y: 35, width: 32, height: 35, isRing: true, label: '4-Aza lactam' },
    },
    {
      id: 'finast_tbu_amide',
      name: '17β-tert-Butyl carboxamide',
      purpose: 'Bulky lipophilic tail that blocks AR agonism and boosts 5α-reductase affinity.',
      casual_sar_explanation: 'Prevents unwanted androgenic signaling while anchoring in the enzyme pocket.',
      category: 'binding',
      smarts: 'CC(C)(C)NC(=O)',
      region: { x: 68, y: 22, width: 26, height: 28, isRing: false, label: '17β-tBu-amide' },
    },
  ],

  goserelin: [
    {
      id: 'gos_pyroglu',
      name: 'N-terminal Pyroglutamate (pGlu1)',
      purpose: 'Cyclic lactam cap protecting the N-terminus from aminopeptidase degradation.',
      casual_sar_explanation: 'Conserved GnRH agonist N-terminal anchor required for receptor activation.',
      category: 'scaffold',
      smarts: 'O=C1CCC(N1)C(=O)',
      region: { x: 10, y: 20, width: 25, height: 28, isRing: true, label: 'pGlu1 cap' },
    },
    {
      id: 'gos_tbu_ser',
      name: 'D-Ser(tBu)6 substitution',
      purpose: 'Bulky D-amino acid at position 6 blocking endopeptidase cleavage and stabilizing the β-turn.',
      casual_sar_explanation: 'Replaces native Gly6 to boost GnRH receptor affinity and resist proteolysis.',
      category: 'metabolism',
      smarts: 'CC(C)(C)OC[CH](N)C(=O)',
      region: { x: 40, y: 25, width: 28, height: 30, isRing: false, label: 'D-Ser(tBu)6' },
    },
    {
      id: 'gos_azagly',
      name: 'C-terminal Aza-Gly10-NH2',
      purpose: 'Semcarbazide bioisostere capping the C-terminus against carboxypeptidase cleavage.',
      casual_sar_explanation: 'Turns native Gly10-NH2 into a protease-resistant depot-compatible agonist.',
      category: 'metabolism',
      smarts: 'NNC(=O)N',
      region: { x: 70, y: 55, width: 24, height: 25, isRing: false, label: 'Aza-Gly10' },
    },
  ],

  leuprolide: [
    {
      id: 'leu_pyroglu',
      name: 'N-terminal Pyroglutamate (pGlu1)',
      purpose: 'Cyclic N-terminal cap preventing aminopeptidase hydrolysis.',
      casual_sar_explanation: 'Preserves the native GnRH receptor activation motif.',
      category: 'scaffold',
      smarts: 'O=C1CCC(N1)C(=O)',
      region: { x: 10, y: 20, width: 25, height: 28, isRing: true, label: 'pGlu1 cap' },
    },
    {
      id: 'leu_dleu6',
      name: 'D-Leu6 substitution',
      purpose: 'D-enantiomer at position 6 locking the bioactive β-turn and blocking endopeptidases.',
      casual_sar_explanation: 'Increases GnRH receptor potency ~15-fold over endogenous GnRH.',
      category: 'metabolism',
      smarts: 'CC(C)CC(N)C(=O)',
      region: { x: 40, y: 25, width: 26, height: 28, isRing: false, label: 'D-Leu6' },
    },
    {
      id: 'leu_ethylamide',
      name: 'Pro9-N-ethylamide (des-Gly10)',
      purpose: 'Replaces Gly10-NH2 with an ethylamide cap to resist carboxypeptidase cleavage.',
      casual_sar_explanation: 'Eliminates the C-terminal cleavage site while enhancing lipophilic receptor fit.',
      category: 'metabolism',
      smarts: 'CCNC(=O)C1CCCN1',
      region: { x: 70, y: 50, width: 25, height: 28, isRing: true, label: 'Pro9-NHEt' },
    },
  ],

  oxytocin: [
    {
      id: 'oxy_disulfide',
      name: 'Cys1-Cys6 disulfide bridge',
      purpose: 'Forms the 20-membered cyclic tocin ring essential for oxytocin receptor conformation.',
      casual_sar_explanation: 'Reduction of this disulfide abolishes uterotonic and milk-letdown activity.',
      category: 'scaffold',
      smarts: '[#6][SX2][SX2][#6]',
      region: { x: 35, y: 20, width: 28, height: 28, isRing: true, label: 'Cys1-Cys6 S-S' },
    },
    {
      id: 'oxy_tyr2',
      name: 'Tyr2 phenolic ring',
      purpose: 'Essential aromatic H-bond donor anchoring into the oxytocin receptor transmembrane pocket.',
      casual_sar_explanation: 'Required for receptor activation across both oxytocin and vasopressin peptides.',
      category: 'pharmacophore',
      smarts: 'Oc1ccc(CC)cc1',
      region: { x: 10, y: 50, width: 25, height: 28, isRing: true, label: 'Tyr2 phenol' },
    },
    {
      id: 'oxy_ile3',
      name: 'Ile3 aliphatic side chain',
      purpose: 'Aliphatic isoleucine at position 3 conferring uterotonic OT-receptor selectivity over AVP.',
      casual_sar_explanation: 'Distinguishes oxytocin (Ile3/Leu8) from AVP (Phe3/Arg8).',
      category: 'binding',
      smarts: 'CCC(C)[CH](N)C(=O)',
      region: { x: 65, y: 45, width: 26, height: 28, isRing: false, label: 'Ile3 selectivity' },
    },
  ],

  desmopressin: [
    {
      id: 'ddavp_deamino',
      name: '1-Deamino modification (Mpr1)',
      purpose: 'Removes the Cys1 N-terminal amine to block aminopeptidase cleavage (t1/2 ~3 h).',
      casual_sar_explanation: 'Extends antidiuretic duration to 8–12 h vs ~10–20 min for endogenous AVP.',
      category: 'metabolism',
      smarts: 'SCC[CX3](=[OX1])[NX3]',
      region: { x: 15, y: 25, width: 28, height: 28, isRing: false, label: '1-Deamino Mpr1' },
    },
    {
      id: 'ddavp_phe3',
      name: 'Phe3 aromatic ring',
      purpose: 'Hydrophobic phenyl ring anchoring into the vasopressin V2 binding pocket.',
      casual_sar_explanation: 'Maintains high-affinity V2 receptor binding alongside Tyr2.',
      category: 'binding',
      smarts: 'NC(Cc1ccccc1)C(=O)',
      region: { x: 45, y: 55, width: 26, height: 28, isRing: true, label: 'Phe3 ring' },
    },
    {
      id: 'ddavp_darg8',
      name: '8-D-Arginine (D-Arg8)',
      purpose: 'Inverts L-Arg8 to D-Arg8, abolishing V1a vasoconstriction while preserving >2000:1 V2 selectivity.',
      casual_sar_explanation: 'Prevents hypertensive pressor effects in central diabetes insipidus and vWD.',
      category: 'pharmacophore',
      smarts: 'NC(CCCN~C(~N)~N)C(=O)',
      region: { x: 70, y: 20, width: 26, height: 28, isRing: false, label: '8-D-Arg' },
    },
  ],

  exemestane: [
    {
      id: 'exem_dienone',
      name: 'Δ1,4-Diene-3-one Ring A',
      purpose: 'Planar conjugated enone mimicking androstenedione in the aromatase (CYP19) active site.',
      casual_sar_explanation: 'Recognized as a steroid substrate by aromatase before covalent inactivation.',
      category: 'scaffold',
      smarts: 'O=C1C=C[C;R]([CH3])[C;R]=C1',
      region: { x: 10, y: 35, width: 30, height: 35, isRing: true, label: 'Δ1,4-Dien-3-one' },
    },
    {
      id: 'exem_6methylidene',
      name: '6-Methylidene (=CH2) warhead',
      purpose: 'CYP19 oxidizes the 6-methylidene to a reactive intermediate that covalently alkylates aromatase.',
      casual_sar_explanation: 'Makes exemestane an irreversible steroidal "suicide" aromatase inactivator.',
      category: 'pharmacophore',
      smarts: 'C=C([C;R])[C;R]',
      region: { x: 38, y: 62, width: 22, height: 22, isRing: false, label: '6-Methylidene' },
    },
    {
      id: 'exem_17ketone',
      name: 'C17-Ketone',
      purpose: 'H-bond acceptor mimicking androstenedione’s C17 carbonyl in the CYP19 pocket.',
      casual_sar_explanation: 'Essential for high-affinity steroidal aromatase recognition.',
      category: 'binding',
      smarts: 'O=C1CC[CH;R][C;R]1(C)',
      region: { x: 68, y: 25, width: 25, height: 28, isRing: true, label: 'C17-Ketone' },
    },
  ],
};

/**
 * Checks whether a given chemical structure has hand-curated pharmacophore coordinates.
 */
export function hasCuratedPharmacophores(structure: ChemicalStructure): boolean {
  const key = normalizeDrugKey(structure);
  return Boolean(CURATED_PHARMACOPHORES[key]);
}

/**
 * Backwards-compatible alias for `hasCuratedPharmacophores`.
 */
export const isCuratedStructure = (structure: ChemicalStructure): boolean => {
  return hasCuratedPharmacophores(structure);
};

/**
 * Normalizes drug name or CID to lookup key in CURATED_PHARMACOPHORES
 */
export const normalizeDrugKey = (structure: ChemicalStructure): string => {
  const name = (structure.name || '').toLowerCase();
  const id = (structure.id || '').toLowerCase();
  if (name.includes('pravastatin') || id.includes('pravastatin') || structure.cid === 54687) return 'pravastatin';
  if (name.includes('fluvastatin') || id.includes('fluvastatin') || structure.cid === 446155) return 'fluvastatin';
  if (name.includes('atorvastatin') || id.includes('atorvastatin') || structure.cid === 60823) return 'atorvastatin';
  if (name.includes('rosuvastatin') || id.includes('rosuvastatin') || structure.cid === 446157) return 'rosuvastatin';
  if (name.includes('simvastatin') || id.includes('simvastatin') || structure.cid === 54454) return 'simvastatin';
  if (name.includes('lovastatin') || id.includes('lovastatin') || structure.cid === 53232) return 'lovastatin';
  if (name.includes('tirofiban') || structure.cid === 60947) return 'tirofiban';
  if (name.includes('ticagrelor') || structure.cid === 9871419) return 'ticagrelor';
  if (name.includes('aspirin') || name.includes('salicyl') || structure.cid === 2244) return 'aspirin';
  if (name.includes('clopidogrel') || structure.cid === 60606 || structure.cid === 93460) return 'clopidogrel';
  if (name.includes('prasugrel') || structure.cid === 214347 || structure.cid === 6918456) return 'prasugrel';
  if (name.includes('ticlopidine') || structure.cid === 5472) return 'ticlopidine';
  if (name.includes('cangrelor') || structure.cid === 9854012) return 'cangrelor';
  if (name.includes('adp') || name.includes('adenosine diphosphate') || structure.cid === 6022) return 'adp';
  if (name.includes('eptifibatide') || structure.cid === 123806 || structure.cid === 448812) return 'eptifibatide';
  if (name.includes('vorapaxar') || structure.cid === 10077130) return 'vorapaxar';
  if (name.includes('cilostazol') || structure.cid === 2740 || structure.cid === 2754) return 'cilostazol';
  if (name.includes('dipyridamole') || structure.cid === 3108) return 'dipyridamole';
  if (name.includes('nitroglycerin') || structure.cid === 4945 || structure.cid === 4510) return 'nitroglycerin';
  if (name.includes('nitroprusside') || structure.cid === 11963579) return 'nitroprusside';
  if (name.includes('hydralazine') || structure.cid === 3637) return 'hydralazine';
  if (name.includes('minoxidil') || structure.cid === 4201) return 'minoxidil';
  if (name.includes('felodipine') || structure.cid === 3333) return 'felodipine';
  if (name.includes('amlodipine') || structure.cid === 2162) return 'amlodipine';
  if (name.includes('lisinopril') || structure.cid === 5362119) return 'lisinopril';
  if (name.includes('losartan') || structure.cid === 3961) return 'losartan';
  if (name.includes('hydrochlorothiazide') || name.includes('hctz') || id.includes('hydrochlorothiazide') || id.includes('hctz') || structure.cid === 3639 || structure.cid === 7239) return 'hydrochlorothiazide';
  if (name.includes('clonidine') || structure.cid === 2803) return 'clonidine';
  if (name.includes('amiloride') || id.includes('amiloride') || structure.cid === 16231) return 'amiloride';

  // Respiratory & Autonomic Agents (longest / most-specific matches first)
  if (id.includes('hydrocortisone_sodium_phosphate') || name.includes('hydrocortisone sodium phosphate') || structure.cid === 441407) return 'hydrocortisone_sodium_phosphate';
  if (id.includes('hydrocortisone_sodium_succinate') || name.includes('hydrocortisone sodium succinate') || structure.cid === 16623) return 'hydrocortisone_sodium_succinate';
  if (id === 'hydrocortisone' || id === 'cortisol' || name.includes('hydrocortisone') || name.includes('cortisol') || structure.cid === 5754) return 'hydrocortisone';
  if (id.includes('methylprednisolone') || name.includes('methylprednisolone') || structure.cid === 6741) return 'methylprednisolone';
  if (id.includes('prednisolone') || name.includes('prednisolone') || structure.cid === 5755) return 'prednisolone';
  if (id.includes('prednisone') || name.includes('prednisone') || structure.cid === 5865) return 'prednisone';
  if (id.includes('cortisone') || name.includes('cortisone') || structure.cid === 222786) return 'cortisone';
  if (id.includes('dexamethasone') || name.includes('dexamethasone') || structure.cid === 5743) return 'dexamethasone';
  if (id.includes('aldosterone') || name.includes('aldosterone') || structure.cid === 5839) return 'aldosterone';
  if (id.includes('triamcinolone_acetonide') || name.includes('triamcinolone acetonide') || structure.cid === 6436) return 'triamcinolone_acetonide';
  if (id.includes('beclomethasone') || name.includes('beclomethasone') || structure.cid === 21700) return 'beclomethasone_dipropionate';
  if (id.includes('fluticasone_furoate') || name.includes('fluticasone furoate') || structure.cid === 9854489) return 'fluticasone_furoate';
  if (id.includes('fluticasone_propionate') || name.includes('fluticasone propionate') || structure.cid === 444036) return 'fluticasone_propionate';
  if (id.includes('mometasone') || name.includes('mometasone') || structure.cid === 441336) return 'mometasone_furoate';
  if (id.includes('budesonide') || name.includes('budesonide') || structure.cid === 5281004) return 'budesonide';
  if (id.includes('ciclesonide') || name.includes('ciclesonide') || structure.cid === 6918155) return 'ciclesonide';
  if (id.includes('clobetasol') || name.includes('clobetasol') || structure.cid === 32798) return 'clobetasol_propionate';
  if (id.includes('alpha_methylnorepinephrine') || id.includes('alpha-methylnorepinephrine') || name.includes('methylnorepinephrine')) return 'alpha_methylnorepinephrine';
  if (id.includes('norepinephrine') || name.includes('norepinephrine') || structure.cid === 439260) return 'norepinephrine';
  if (id.includes('epinephrine') || name.includes('epinephrine') || name.includes('adrenaline') || structure.cid === 5816) return 'epinephrine';
  if (id.includes('isoproterenol') || name.includes('isoproterenol') || structure.cid === 3779) return 'isoproterenol';
  if (id.includes('dobutamine') || name.includes('dobutamine') || structure.cid === 36811) return 'dobutamine';
  if (id.includes('levalbuterol') || name.includes('levalbuterol') || structure.cid === 123600) return 'levalbuterol';
  if (id.includes('albuterol') || name.includes('albuterol') || name.includes('salbutamol') || structure.cid === 2083) return 'albuterol';
  if (id.includes('pirbuterol') || name.includes('pirbuterol') || structure.cid === 4845) return 'pirbuterol';
  if (id.includes('salmeterol') || name.includes('salmeterol') || structure.cid === 5152) return 'salmeterol';
  if ((id.includes('formoterol') && !id.includes('arformoterol')) || (name.includes('formoterol') && !name.includes('arformoterol')) || structure.cid === 3410) return 'formoterol';
  if (id.includes('indacaterol') || name.includes('indacaterol') || structure.cid === 6918554) return 'indacaterol';
  if (id.includes('olodaterol') || name.includes('olodaterol') || structure.cid === 11504295) return 'olodaterol';
  if (id.includes('vilanterol') || name.includes('vilanterol') || structure.cid === 10184665) return 'vilanterol';
  if (id.includes('ipratropium') || name.includes('ipratropium') || structure.cid === 25897919) return 'ipratropium';
  if (id.includes('tiotropium') || name.includes('tiotropium') || structure.cid === 5487426) return 'tiotropium';
  if (id.includes('aclidinium') || name.includes('aclidinium') || structure.cid === 11434515) return 'aclidinium';
  if (id.includes('umeclidinium') || name.includes('umeclidinium') || structure.cid === 11519069) return 'umeclidinium';
  if (id.includes('glycopyrrolate') || name.includes('glycopyrrolate') || name.includes('glycopyrronium') || structure.cid === 11693) return 'glycopyrrolate';
  if (id.includes('darifenacin') || name.includes('darifenacin') || structure.cid === 444031) return 'darifenacin';
  if (id.includes('trihexyphenidyl') || name.includes('trihexyphenidyl') || structure.cid === 5572) return 'trihexyphenidyl';
  if (id.includes('atropine') || name.includes('atropine')) return 'atropine';
  if (id.includes('theophylline') || name.includes('theophylline') || structure.cid === 2153) return 'theophylline';
  if (id.includes('roflumilast') || name.includes('roflumilast') || structure.cid === 449193) return 'roflumilast';
  if (id.includes('ensifentrine') || name.includes('ensifentrine') || structure.cid === 9934746) return 'ensifentrine';
  if (id.includes('zileuton') || name.includes('zileuton') || structure.cid === 60490) return 'zileuton';
  if (id.includes('montelukast') || name.includes('montelukast') || structure.cid === 5281040) return 'montelukast';
  if (id.includes('zafirlukast') || name.includes('zafirlukast') || structure.cid === 5717) return 'zafirlukast';
  if (id.includes('cromolyn') || name.includes('cromolyn') || name.includes('cromoglyc')) return 'cromolyn';

  // Phase 2 Modules (Cardiovascular, Renal, & Exam 4)
  if (id.includes('heparin') || name.includes('heparin')) return 'heparin';
  if (id.includes('metoprolol') || name.includes('metoprolol')) return 'metoprolol';
  if (id.includes('dopamine') || name.includes('dopamine')) return 'dopamine';
  if (id.includes('trichlormethiazide') || name.includes('trichlormethiazide')) return 'trichlormethiazide';
  if (id.includes('indapamide') || name.includes('indapamide')) return 'indapamide';
  if (id.includes('ethacrynic') || name.includes('ethacrynic')) return 'ethacrynic_acid';
  if (id.includes('mannitol') || name.includes('mannitol')) return 'mannitol';
  if (id.includes('diazoxide') || name.includes('diazoxide')) return 'diazoxide';
  if (id.includes('clevidipine') || name.includes('clevidipine')) return 'clevidipine';
  if (id.includes('nimodipine') || name.includes('nimodipine')) return 'nimodipine';
  if (id.includes('riociguat') || name.includes('riociguat')) return 'riociguat';
  if (id.includes('enalaprilat') || name.includes('enalaprilat')) return 'enalaprilat';
  if (id.includes('colesevelam') || name.includes('colesevelam')) return 'colesevelam';
  if (id.includes('lomitapide') || name.includes('lomitapide')) return 'lomitapide';
  if (id === 'isosorbide' || name === 'isosorbide' || name.startsWith('isosorbide (')) return 'isosorbide';
  if (id.includes('degarelix') || name.includes('degarelix')) return 'degarelix';
  if (id.includes('elagolix') || name.includes('elagolix')) return 'elagolix';
  if (id.includes('relugolix') || name.includes('relugolix')) return 'relugolix';
  if (id.includes('tolvaptan') || name.includes('tolvaptan')) return 'tolvaptan';
  if (id.includes('conivaptan') || name.includes('conivaptan')) return 'conivaptan';
  if (id.includes('mestranol') || name.includes('mestranol')) return 'mestranol';
  if (id.includes('quinestrol') || name.includes('quinestrol')) return 'quinestrol';
  if (id.includes('medroxyprogesterone') || name.includes('medroxyprogesterone')) return 'medroxyprogesterone_acetate';
  if (id.includes('megestrol') || name.includes('megestrol')) return 'megestrol_acetate';
  if (id.includes('drospirenone') || name.includes('drospirenone')) return 'drospirenone';
  if (id.includes('androstenedione') || name.includes('androstenedione')) return 'androstenedione';
  if (id.includes('dimethisterone') || name.includes('dimethisterone')) return 'dimethisterone';
  if (id.includes('deoxycorticosterone') || name.includes('deoxycorticosterone')) return '11_deoxycorticosterone';
  if (id.includes('methylnorethindrone') || name.includes('methylnorethindrone')) return '6alpha_methylnorethindrone';
  if (id.includes('flugestone') || name.includes('flugestone')) return 'flugestone';
  if (id.includes('reverse_t3') || name.includes('reverse t3') || name.includes('rt3')) return 'reverse_t3';
  if (id.includes('levothyroxine') || name.includes('levothyroxine')) return 'levothyroxine';
  if (id.includes('liothyronine') || name.includes('liothyronine')) return 'liothyronine';
  if (id.includes('potassium_iodide') || name.includes('potassium iodide')) return 'potassium_iodide';
  if (id.includes('potassium_perchlorate') || name.includes('potassium perchlorate')) return 'potassium_perchlorate';
  if (id.includes('sodium_iodide') || name.includes('sodium iodide')) return 'sodium_iodide';
  if (id.includes('apixaban') || name.includes('apixaban')) return 'apixaban';

  // Final Exam & Exam 4 High-Yield Batch (specific matches before prefix matches)
  if (id.includes('furosemide') || name.includes('furosemide')) return 'furosemide';
  if (id.includes('spironolactone') || name.includes('spironolactone')) return 'spironolactone';
  if (id.includes('acetazolamide') || name.includes('acetazolamide')) return 'acetazolamide';
  if (id.includes('propranolol') || name.includes('propranolol')) return 'propranolol';
  if (id === 'nifedipine' || name === 'nifedipine' || name.startsWith('nifedipine (')) return 'nifedipine';
  if (id.includes('captopril') || name.includes('captopril')) return 'captopril';
  if (id.includes('valsartan') || name.includes('valsartan')) return 'valsartan';
  if (id.includes('irbesartan') || name.includes('irbesartan')) return 'irbesartan';
  if (id.includes('candesartan_cilexetil') || name.includes('candesartan cilexetil')) return 'candesartan_cilexetil';
  if (id.includes('eprosartan') || name.includes('eprosartan')) return 'eprosartan';
  if (id.includes('ethinyl_estradiol') || name.includes('ethinyl estradiol')) return 'ethinyl_estradiol';
  if (id === 'estradiol' || name === 'estradiol' || name.startsWith('estradiol (')) return 'estradiol';
  if (id === 'progesterone' || name === 'progesterone' || name.startsWith('progesterone (')) return 'progesterone';
  if (id === 'testosterone' || name === 'testosterone' || name.startsWith('testosterone (')) return 'testosterone';
  if (id.includes('finasteride') || name.includes('finasteride')) return 'finasteride';
  if (id.includes('goserelin') || name.includes('goserelin')) return 'goserelin';
  if (id.includes('leuprolide') || name.includes('leuprolide')) return 'leuprolide';
  if (id.includes('oxytocin') || name.includes('oxytocin')) return 'oxytocin';
  if (id.includes('desmopressin') || name.includes('desmopressin')) return 'desmopressin';
  if (id.includes('exemestane') || name.includes('exemestane')) return 'exemestane';

  return name.replace(/[^a-z0-9]/g, '');
};

/**
 * Intelligently resolves or synthesizes a normalized 2D region (0-100%) for any pharmacophore,
 * utilizing SMARTS substructure heuristics, functional group classification, and spatial distribution.
 */
export function resolvePharmacophoreRegion(
  group: PharmacophoreGroup,
  index: number = 0,
  total: number = 1
): PharmacophoreRegion {
  if (
    group.region &&
    typeof group.region === 'object' &&
    typeof (group.region as any).x === 'number' &&
    typeof (group.region as any).y === 'number'
  ) {
    return group.region;
  }

  const smarts = (group.smarts || '').trim();
  const name = (group.name || '').toLowerCase();
  const purpose = (group.purpose || group.description || '').toLowerCase();
  const rawRegion = typeof group.region === 'string' ? (group.region as string).toLowerCase() : '';

  // Heuristic ring detection from SMARTS or name
  const isRing =
    smarts.includes('1') ||
    smarts.includes('2') ||
    smarts.includes(':') ||
    /phenyl|benzene|pyridine|dihydropyridine|thiophene|tetrazole|imidazole|furan|pyrrole|indole|pyrimidine|decalin|cycle|ring/i.test(name) ||
    /phenyl|benzene|pyridine|dihydropyridine|ring/i.test(purpose);

  // Deterministic spatial distribution across 2D plane based on index, category, and substructure type
  const layoutPresets: Array<{ x: number; y: number; width: number; height: number }> = [
    { x: 8, y: 22, width: 38, height: 42 },
    { x: 54, y: 20, width: 38, height: 44 },
    { x: 34, y: 10, width: 36, height: 34 },
    { x: 28, y: 56, width: 44, height: 36 },
    { x: 10, y: 8, width: 34, height: 34 },
    { x: 56, y: 56, width: 36, height: 36 },
  ];

  let regionCoords: { x: number; y: number; width: number; height: number };

  if (/c1c\(cl\)c\(cl\)ccc1|dichlorophenyl|chlorophenyl/i.test(smarts) || /dichlorophenyl|chlorophenyl/i.test(name)) {
    regionCoords = { x: 8, y: 18, width: 38, height: 46 };
  } else if (/fc1ccccc1|4-fluorophenyl|fluorophenyl/i.test(smarts) || /4-fluorophenyl|fluorophenyl/i.test(name)) {
    regionCoords = { x: 8, y: 48, width: 38, height: 44 };
  } else if (/dihydropyridine|pyridine|n1/i.test(smarts) || /dihydropyridine|pyridine core/i.test(name)) {
    regionCoords = { x: 34, y: 28, width: 36, height: 40 };
  } else if (/c1ccc2\[nh\]ccc2c1|c1cc\[nh\]c1|c1cncnc1|c1=ccc2ccccc2c1|indole|pyrrole|pyrimidine|naphthalene|decalin/i.test(smarts) || /indole|pyrrole|pyrimidine|naphthalene|decalin core/i.test(name)) {
    regionCoords = { x: 26, y: 28, width: 42, height: 42 };
  } else if (/dihydroxy|heptanoate|hept-6-enoate|heptanoic|lactone/i.test(name) || /c\(=o\)o|coo|carboxylate|carboxylic/i.test(smarts) || /carboxylic|carboxylate/i.test(name)) {
    regionCoords = { x: 52, y: 12, width: 44, height: 38 };
  } else if (/s\(=o\)\(=o\)n|sulfonamide|methanesulfonamide|so2/i.test(smarts) || /sulfonamide|methanesulfonamide/i.test(name)) {
    regionCoords = { x: 52, y: 48, width: 42, height: 42 };
  } else if (/tetrazole/i.test(smarts) || /tetrazole/i.test(name)) {
    regionCoords = { x: 58, y: 44, width: 34, height: 40 };
  } else if (/butyrate|ester/i.test(name) || /oc\(=o\)c/i.test(smarts)) {
    regionCoords = { x: 10, y: 10, width: 36, height: 34 };
  } else if (rawRegion.includes('warhead')) {
    regionCoords = { x: 52, y: 14, width: 44, height: 38 };
  } else if (rawRegion.includes('core')) {
    regionCoords = { x: 28, y: 28, width: 42, height: 42 };
  } else if (rawRegion.includes('metabolic')) {
    regionCoords = { x: 28, y: 56, width: 42, height: 36 };
  } else {
    const slot = index % layoutPresets.length;
    regionCoords = layoutPresets[slot];
  }

  return {
    ...regionCoords,
    isRing,
    label: group.name,
  };
}

function inferFunctionalGroupRole(
  groupName: string,
  structure: ChemicalStructure
): { category: PharmacophoreGroup['category']; purpose: string } {
  const lower = groupName.toLowerCase();
  if (lower.includes('ester') || lower.includes('prodrug') || lower.includes('lactone') || lower.includes('carbamate')) {
    return {
      category: 'prodrug',
      purpose: `Metabolic / bioactivation handle in ${structure.name}; modulates lipophilicity or undergoes enzymatic cleavage to expose the active pharmacophore.`,
    };
  }
  if (lower.includes('sulfonamide') || lower.includes('sulfamoyl')) {
    return {
      category: 'binding',
      purpose: `Polar sulfonamide (-SO₂NH₂) hydrogen-bond / coordination anchor that stabilizes target pocket binding in ${structure.name}.`,
    };
  }
  if (
    lower.includes('chloro') ||
    lower.includes('fluoro') ||
    lower.includes('bromo') ||
    lower.includes('iodo') ||
    lower.includes('trifluoromethyl') ||
    lower.includes('halogen')
  ) {
    return {
      category: 'binding',
      purpose: `Electron-withdrawing halogen/halomethyl substituent that fills a lipophilic or halide pocket and blocks oxidative ring metabolism.`,
    };
  }
  if (lower.includes('carboxyl') || lower.includes('acid') || lower.includes('tetrazole') || lower.includes('phosphate')) {
    return {
      category: 'binding',
      purpose: `Ionizable acidic pharmacophore that forms electrostatic salt bridges with basic target residues and aids organic anion transporter (OAT) handling.`,
    };
  }
  if (
    lower.includes('furfuryl') ||
    lower.includes('amino') ||
    lower.includes('amine') ||
    lower.includes('guanid') ||
    lower.includes('piperidin') ||
    lower.includes('piperazin') ||
    lower.includes('base')
  ) {
    return {
      category: 'binding',
      purpose: `Basic/polar nitrogen anchor that forms ionic salt bridges or directional hydrogen bonds inside the ${structure.target || 'target'} binding pocket.`,
    };
  }
  if (lower.includes('hydroxy') || lower.includes('catechol') || lower.includes('saligenin') || lower.includes('phenol')) {
    return {
      category: 'solubility',
      purpose: `Hydrogen-bond donor/acceptor hydroxyl motif tuning target affinity, aqueous solubility, and Phase II conjugation.`,
    };
  }
  if (
    lower.includes('ring') ||
    lower.includes('core') ||
    lower.includes('scaffold') ||
    lower.includes('indole') ||
    lower.includes('pyridine') ||
    lower.includes('pyrimidine') ||
    lower.includes('benzothiadiazine') ||
    lower.includes('quinol')
  ) {
    return {
      category: 'binding',
      purpose: `Rigid heteroaromatic/cyclic scaffold that orients substituents in 3D space and engages hydrophobic or π-stacking pocket contacts.`,
    };
  }
  if (
    lower.includes('methyl') ||
    lower.includes('ethyl') ||
    lower.includes('propyl') ||
    lower.includes('butyl') ||
    lower.includes('isopropyl') ||
    lower.includes('alkyl') ||
    lower.includes('poly') ||
    lower.includes('chain')
  ) {
    return {
      category: 'pk',
      purpose: `Steric/lipophilic modulator shaping receptor subtype selectivity, membrane permeability, and metabolic half-life.`,
    };
  }
  return {
    category: 'binding',
    purpose: `Structural motif in ${structure.name} contributing to ${structure.target || 'target'} complementarity and physicochemical balance.`,
  };
}

/**
 * Retrieves the pharmacophore groups for any chemical structure.
 * Always guarantees that all pharmacophore groups have valid, defined region coordinates
 * to ensure robust visual highlight rendering across all decks.
 */
export const getPharmacophoresForStructure = (
  structure: ChemicalStructure
): PharmacophoreGroup[] => {
  // 1. Prioritize hand-curated, gold-standard pharmacophores if defined
  const key = normalizeDrugKey(structure);
  if (CURATED_PHARMACOPHORES[key]) {
    return CURATED_PHARMACOPHORES[key].map((p) => ({
      ...p,
      smarts: p.smarts || getCorrectedSmarts(p.name, '') || undefined,
    }));
  }

  // 2. Map structure.pharmacophores ensuring region is an object with valid numeric coordinates
  if (structure.pharmacophores && structure.pharmacophores.length > 0) {
    const total = structure.pharmacophores.length;
    return structure.pharmacophores.map((p, idx) => {
      const validRegion =
        p.region &&
        typeof p.region === 'object' &&
        typeof (p.region as any).x === 'number' &&
        typeof (p.region as any).y === 'number'
          ? (p.region as PharmacophoreRegion)
          : resolvePharmacophoreRegion(p, idx, total);
      return {
        ...p,
        smarts: p.smarts || getCorrectedSmarts(p.name, '') || undefined,
        region: validRegion,
      };
    });
  }

  // Graceful fallback: construct from keyFunctionalGroups with sensible positions & purpose
  const groups = structure.keyFunctionalGroups || [];
  if (groups.length > 0) {
    return groups.map((g, idx) => {
      // distribute default regions across the 2D image
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = col === 0 ? 15 : 55;
      const y = row === 0 ? 20 : 55;

      const { category, purpose } = inferFunctionalGroupRole(g, structure);

      return {
        id: `pg_${idx}_${g.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()}`,
        name: g,
        purpose,
        category,
        smarts: getCorrectedSmarts(g, '') || undefined,
        region: {
          x,
          y,
          width: 32,
          height: 30,
          label: g,
        },
      };
    });
  }

  // Ultimate fallback if nothing defined
  return [
    {
      id: 'default_core',
      name: `${structure.chemicalClass || 'Chemical Scaffold'} Core`,
      purpose: `Essential molecular framework anchoring ${structure.name} to its pharmacological target (${structure.target}).`,
      category: 'binding',
      smarts: '[*;R]',
      region: { x: 25, y: 25, width: 50, height: 50, label: 'Pharmacophoric Core' },
    },
  ];
};

/**
 * Splits a dual-named pharmacophore string "IUPAC (Casual Functional Nickname)"
 * into structured IUPAC and casual components for enhanced UI presentation.
 */
export function parsePharmacophoreName(fullName: string): { iupac: string; casual: string | null } {
  if (!fullName) return { iupac: '', casual: null };
  const match = fullName.match(/^(.*?)\s*\((.*?)\)$/);
  if (match && match[1] && match[2]) {
    return {
      iupac: match[1].trim(),
      casual: match[2].trim(),
    };
  }
  return {
    iupac: fullName.trim(),
    casual: null,
  };
}

