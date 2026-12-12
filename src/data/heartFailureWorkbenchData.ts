import {
  ChemicalStructure,
  StructuralWorkbenchData,
} from '../types/reviewModule';

export const DIGOXIN_STEM_STRUCTURE: ChemicalStructure = {
  id: 'digoxin_stem',
  name: 'Digoxin',
  document_label: 'Digoxin (Lanoxin)',
  tradeName: 'Lanoxin',
  // PubChem CID 2724385 connectivity: C12-beta-OH on the steroid, three 2,6-dideoxy
  // (digitoxose) sugars. Must stay identical to CARDIAC_GLYCOSIDES_LESSON's prototype.
  smiles: 'CC1OC(OC2C(O)CC(OC3C(O)CC(OC4CCC5(C)C(CCC6C5CC(O)C5(C)C(C7=CC(=O)OC7)CCC65O)C4)OC3C)OC2C)CC(O)C1O',
  canonical_smiles: 'CC1OC(OC2C(O)CC(OC3C(O)CC(OC4CCC5(C)C(CCC6C5CC(O)C5(C)C(C7=CC(=O)OC7)CCC65O)C4)OC3C)OC2C)CC(O)C1O',
  cid: 2724385,
  mw: 780.9,
  chemicalClass: 'Cardiac Glycoside (Digitalis O-glycoside)',
  pharmacologicalClass: 'Positive Inotropic Agent / Cardiac Glycoside',
  target: 'Na+/K+-ATPase Membrane Pump',
  target_receptor: 'Na+/K+-ATPase Extracellular Alpha Subunit (PDB: 4RET)',
  reversibility: 'Reversible',
  drug_state: 'Active drug',
  route: 'Oral / IV',
  keyFunctionalGroups: ['Trisaccharide Glycone', 'Steroid Aglycone', 'Unsaturated Butyrolactone', 'C14-beta OH'],
  pkPdHighlights: {
    onset: '1-2 hours (oral), 5-30 min (IV)',
    duration: '3-4 days',
    halfLife: '36-48 hours',
    elimination: 'Renal (60-80% unchanged), Enterohepatic recirculation',
    bioactivation: 'Active as parent; normal flora can reduce lactone to inactive dihydrodigoxin',
  },
  sarNotes:
    'Requires cis/trans/cis (A-B cis, B-C trans, C-D cis) U-shaped steroid conformation. Glycone governs PK (distribution, half-life). Aglycone mediates Na+/K+-ATPase inhibition. Competes with K+ at extracellular pump face.',
  moa_summary:
    'Inhibits Na+/K+-ATPase pump -> increases intracellular Na+ -> suppresses Na+/Ca2+ exchanger (NCX) -> raises sarcoplasmic reticulum Ca2+ storage -> enhances myocardial contractility.',
  pngUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/CID/2724385/PNG',
  pubchemAudit: {
    cid: 2724385,
    status: 'verified',
    verifiedAt: '2026-12-11T00:00:00Z',
    source: 'nih_pug_rest',
    canonicalSmiles: 'CC1C(C(CC(O1)OC2C(OC(CC2O)OC3C(OC(CC3O)OC4CCC5(C(C4)CCC6C5CC(C7(C6(CCC7C8=CC(=O)OC8)O)C)O)C)C)C)O)O',
    pubChemUrl: 'https://pubchem.ncbi.nlm.nih.gov/compound/2724385',
    molecularFormula: 'C41H64O14',
    molecularWeight: 780.9,
  },
};

export const DIGOXIN_WORKBENCH_DATA: StructuralWorkbenchData = {
  stemStructure: DIGOXIN_STEM_STRUCTURE,
  instructions:
    'Complete the medicinal chemistry analysis of Digoxin: (1) encircle the glycone vs aglycone domains, (2) identify key inotropic pharmacophores on the steroid nucleus, (3) assign their pharmacodynamic vs pharmacokinetic roles, and (4) identify candidate steroid scaffolds with positive inotropic activity.',
  step2a_amides: {
    title: 'Step 1: Encircle Glycone and Aglycone Domains',
    prompt:
      'Click the dashed halos on the Digoxin canvas to identify the Glycone moiety (sugar chain) and the Aglycone nucleus (steroid core).',
    targets: [
      {
        id: 'glycone_sugars',
        label: 'Glycone (Trisaccharide Domain)',
        smarts: 'OC1CC(O)C(OC2CC(O)C(OC3CC(O)C(O)C(C)O3)C(C)O2)C(C)O1',
        isCorrect: true,
        rationale:
          'Glycone moiety: Composed of 3 identical D-digitoxose sugars linked via beta-glycosidic bonds. Crucial for pharmacokinetics (tissue distribution, protein binding, 36-48h half-life), but not strictly required for target enzyme inhibition.',
        x: 230,
        y: 155,
        radius: 46,
      },
      {
        id: 'aglycone_nucleus',
        label: 'Aglycone (Digoxigenin Steroid Core)',
        smarts: 'C1CCC2(C(C1)CCC3C2CCC4(C3(CCC4C5=CC(=O)OC5)O)C)C',
        isCorrect: true,
        rationale:
          'Aglycone moiety (Digoxigenin): Tetracyclic steroid core with characteristic cis/trans/cis U-shaped ring junctions and C14-beta OH. Directly binds and inhibits the myocardial Na+/K+-ATPase pump (pharmacodynamics).',
        x: 580,
        y: 155,
        radius: 46,
      },
      {
        id: 'distractor_c12_hydroxyl',
        label: 'C12-beta Hydroxyl Substituent',
        isCorrect: false,
        rationale:
          'Distractor: The C12-OH differentiates digoxin from digitoxin (rendering digoxin more polar and renally excreted), but represents only a single substituent rather than the glycone or aglycone domain.',
        x: 615,
        y: 110,
        radius: 28,
      },
      {
        id: 'distractor_lactone_alone',
        label: 'Isolated Lactone Ring',
        isCorrect: false,
        rationale:
          'Distractor: The C17 unsaturated lactone is an essential pharmacophore component of the aglycone, not the complete aglycone moiety.',
        x: 710,
        y: 155,
        radius: 30,
      },
    ],
  },
  step2b_moieties: {
    title: 'Step 2: Delineate Inotropic Pharmacophoric Features',
    prompt:
      'Select the critical pharmacophoric substituents required for high-affinity Na+/K+-ATPase pump inhibition.',
    targets: [
      {
        id: 'c17_unsaturated_lactone',
        label: 'C17-beta Unsaturated Butyrolactone',
        smarts: 'C1=CC(=O)OC1',
        isCorrect: true,
        rationale:
          'Essential pharmacophore: C17-beta alpha,beta-unsaturated 5-membered lactone ring binds the target pump cleft. Can be isosterically replaced with an alpha,beta-unsaturated nitrile without loss of inotropy.',
        x: 710,
        y: 155,
        radius: 32,
      },
      {
        id: 'c14_beta_oh',
        label: 'C14-beta Tertiary Hydroxyl Group',
        // Quaternary ring carbon bearing an -OH: unique to C14 in digoxin. The looser
        // [C;R]([OH])([C;R])[C;R] also matched the six sugar/C12 carbinols (8 matches).
        smarts: '[C;R;H0]([OH])([C;R])([C;R])[C;R]',
        isCorrect: true,
        rationale:
          'Essential pharmacophore: C14-beta OH is a hallmark of cardiac steroids, orienting the cis C-D ring junction essential for inotropic receptor fit.',
        x: 595,
        y: 165,
        radius: 28,
      },
      {
        id: 'cis_trans_cis_junction',
        label: 'cis/trans/cis Steroid Ring Junction',
        isCorrect: true,
        rationale:
          'Essential conformation: A/B cis, B/C trans, and C/D cis junctions force the molecule into a rigid U-shaped curve matching the Na+/K+-ATPase binding pocket.',
        x: 520,
        y: 155,
        radius: 38,
      },
      {
        id: 'distractor_c19_methyl',
        label: 'Angular C19-beta Methyl Group',
        isCorrect: false,
        rationale:
          'Distractor: Angular methyl groups are common structural features across all steroids (including non-inotropic androgens/glucocorticoids) and do not uniquely confer inotropic activity.',
        x: 480,
        y: 115,
        radius: 25,
      },
    ],
  },
  step2c_nature: {
    title: 'Step 3: Pharmacodynamic vs Pharmacokinetic Role Assignment',
    prompt:
      'Assign each domain of Digoxin to its primary pharmacological function.',
    badgeBank: [
      'Pharmacodynamics (Na+/K+-ATPase pump inhibition)',
      'Pharmacokinetics (Distribution, polarity, 36-48h half-life)',
      'Metabolic Inactivation Site (Normal flora lactone reduction)',
    ],
    dropZones: [
      {
        id: 'zone_aglycone_role',
        label: 'Aglycone Steroid Nucleus + C17-Lactone',
        correctBadge: 'Pharmacodynamics (Na+/K+-ATPase pump inhibition)',
        expectedBadge: 'Pharmacodynamics (Na+/K+-ATPase pump inhibition)',
        rationale:
          'The aglycone steroid nucleus with C14-beta OH and C17 lactone directly intercalates into the alpha-subunit pocket of Na+/K+-ATPase.',
        x: 65,
        y: 40,
      },
      {
        id: 'zone_glycone_role',
        label: 'Glycone (Trisaccharide Sugar Chain)',
        correctBadge: 'Pharmacokinetics (Distribution, polarity, 36-48h half-life)',
        expectedBadge: 'Pharmacokinetics (Distribution, polarity, 36-48h half-life)',
        rationale:
          'The glycone moiety governs slow tissue distribution, extensive volume of distribution, enterohepatic recycling, and prolonged 36-48h half-life.',
        x: 20,
        y: 60,
      },
      {
        id: 'zone_lactone_reduction_role',
        label: 'C17 Lactone Double Bond (GIT Flora Susceptibility)',
        correctBadge: 'Metabolic Inactivation Site (Normal flora lactone reduction)',
        expectedBadge: 'Metabolic Inactivation Site (Normal flora lactone reduction)',
        rationale:
          'Bacterial reduction in the gut by Eggerthella lenta saturates the lactone to dihydrodigoxin, completely abolishing cardiotonic activity in ~10% of patients.',
        x: 88,
        y: 20,
      },
    ],
  },
  step2d_activeForm: {
    title: 'Step 4: Select Steroid Scaffolds Retaining Positive Inotropic Activity',
    prompt:
      'Select the candidate steroid structure that retains positive inotropic activity (U-shaped cis/trans/cis steroid with an unsaturated C17 lactone).',
    candidates: [
      {
        id: 'steroid_a_cardiac_aglycone',
        name: 'Steroid A: Digoxigenin - U-shaped cis/trans/cis Aglycone with C17-beta Unsaturated Lactone',
        label: 'Steroid A: Digoxigenin - U-shaped cis/trans/cis Aglycone with C17-beta Unsaturated Lactone',
        // Digoxigenin, PubChem CID 15478 ConnectivitySMILES: digoxin's own aglycone
        // (3beta,12beta,14beta-triol cardenolide). The C14-OH sits on the ring-D
        // junction carbon and the butenolide on C17, two carbons apart through C13.
        // The previous SMILES hung BOTH off one carbon - not a cardenolide at all,
        // and at the molecular weight of digitoxigenin (374.52), so no MW check
        // could have caught it.
        smiles: 'CC12CCC(CC1CCC3C2CC(C4(C3(CCC4C5=CC(=O)OC5)O)C)O)O',
        isCorrect: true,
        classification: 'active',
        rationale:
          'Retains positive inotropic activity: This is digoxigenin, the aglycone released from digoxin itself. It has the required A/B cis, B/C trans, C/D cis U-shaped steroid core, the beta-oriented C14-OH on the C/D ring junction, the C12-beta OH that distinguishes digoxin from digitoxin, and the C17-beta alpha,beta-unsaturated butyrolactone on a separate carbon of ring D.',
      },
      {
        id: 'steroid_b_planar_glucocorticoid',
        name: 'Steroid B: Flat Glucocorticoid Core (Cortisol)',
        label: 'Steroid B: Flat Glucocorticoid Core (Cortisol)',
        smiles: 'CC12CCC(=O)C=C1CCC3C2C(CC4(C3CCC4(C(=O)CO)O)C)O',
        isCorrect: false,
        classification: 'intermediate',
        rationale:
          'Inactive on Na+/K+-ATPase: the Δ4-3-ketone makes C5 sp2, so the A ring is flattened and there is no A/B ring-fusion stereocentre. The B/C and C/D junctions are trans, giving a nearly flat steroid that cannot take the U shape the pump pocket needs.',
      },
      {
        id: 'steroid_c_ring_opened_butenolide',
        name: 'Steroid C: Ring-Opened (Hydrolysed) Butenolide Hydroxy-Acid',
        label: 'Steroid C: Ring-Opened (Hydrolysed) Butenolide Hydroxy-Acid',
        // The butenolide of Steroid A hydrolysed at its ester bond: no five-membered
        // lactone ring, a free -COOH and a -CH2OH in its place. Chosen over the old
        // "C17-alpha inverted diastereomer" distractor, whose SMILES was byte-identical
        // to Steroid A's and which a flat (stereochemistry-free) rendering could never
        // have distinguished from the correct answer. Rebuilt on the corrected
        // digoxigenin skeleton (Steroid A with 'C5=CC(=O)OC5' -> 'C(=CC(=O)O)CO').
        smiles: 'CC12CCC(CC1CCC3C2CC(C4(C3(CCC4C(=CC(=O)O)CO)O)C)O)O',
        isCorrect: false,
        classification: 'degradant',
        rationale:
          'Inactive: Alkaline hydrolysis of the C17 butenolide opens the ring to a flexible hydroxy-acid. The conjugated, planar lactone geometry is gone and the carboxylate is ionised at physiological pH, so the H-bond acceptor can no longer be presented to the pump alpha-subunit.',
      },
      {
        id: 'steroid_d_saturated_lactone',
        name: 'Steroid D: Dihydrodigoxigenin - Saturated C17 Butyrolactone',
        label: 'Steroid D: Dihydrodigoxigenin - Saturated C17 Butyrolactone',
        // Dihydrodigoxigenin, PubChem CID 94291 ConnectivitySMILES: exactly Steroid A
        // with the butenolide double bond reduced ('C5=CC(=O)OC5' -> 'C5CC(=O)OC5').
        // This is the aglycone of the dihydrodigoxin that Eggerthella lenta produces.
        smiles: 'CC12CCC(CC1CCC3C2CC(C4(C3(CCC4C5CC(=O)OC5)O)C)O)O',
        isCorrect: false,
        classification: 'degradant',
        rationale:
          'Inactive: This is dihydrodigoxigenin, the aglycone of the dihydrodigoxin gut flora make. Saturating the lactone double bond removes the conjugated pi system that gives the lactone its hydrogen-bonding and electrostatic contacts in the binding cleft of the sodium pump.',
      },
    ],
  },
};

export const ACE_INHIBITOR_WORKBENCH_DATA: StructuralWorkbenchData = {
  stemStructure: {
    id: 'captopril_stem',
    name: 'Captopril',
    document_label: 'Captopril (Capoten)',
    tradeName: 'Capoten',
    smiles: 'CC(CS)C(=O)N1CCCC1C(=O)O',
    canonical_smiles: 'CC(CS)C(=O)N1CCCC1C(=O)O',
    cid: 44093,
    mw: 217.29,
    chemicalClass: 'Sulfhydryl-containing ACE Inhibitor',
    pharmacologicalClass: 'Angiotensin-Converting Enzyme Inhibitor',
    target: 'Angiotensin-Converting Enzyme (ACE)',
    target_receptor: 'ACE Catalytic Zinc Active Site (PDB: 1UZF)',
    reversibility: 'Reversible Competitive',
    drug_state: 'Active drug',
    route: 'Oral',
    keyFunctionalGroups: ['Free Thiol (-SH)', 'L-Proline', 'Methyl group', 'Amide'],
    pkPdHighlights: {
      onset: '15-30 min',
      duration: '6-12 hours',
      halfLife: '< 2 hours (shortest in class)',
      elimination: 'Renal (disulfide dimer & unchanged drug)',
      bioactivation: 'Active without metabolism; food reduces absorption by 30-40%',
    },
    sarNotes:
      'Sulfhydryl (-SH) group binds catalytic Zn2+ with extreme avidity. Free thiol causes high incidence of skin rashes, dysgeusia (metallic taste), and short duration due to disulfide dimerization.',
    moa_summary:
      'Competitive inhibitor of ACE peptidyldipeptidase, preventing Angiotensin I conversion to Angiotensin II and blocking bradykinin degradation.',
    pngUrl: 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/CID/44093/PNG',
  },
  instructions:
    'Classify the landmark ACE inhibitors by their catalytic zinc-binding pharmacophore and evaluate their pharmacokinetic implications.',
  step2a_amides: {
    title: 'Step 1: Encircle Catalytic Zinc-Binding Group',
    prompt:
      'Click the halo identifying the functional group that coordinates the catalytic Zn2+ ion in Captopril.',
    targets: [
      {
        id: 'thiol_zn_binder',
        label: 'Free Sulfhydryl / Thiol Group (-SH)',
        smarts: '[SH]',
        isCorrect: true,
        rationale:
          'Sulfhydryl group (-SH): Directly chelates the catalytic Zn2+ ion in the ACE active site. Responsible for high potency, metallic taste, skin rash, and rapid disulfide dimerization (short t1/2).',
        x: 210,
        y: 155,
        radius: 34,
      },
      {
        id: 'proline_carboxylate',
        label: 'C-terminal Carboxylate (-COOH)',
        smarts: 'C(=O)[OH]',
        isCorrect: false,
        rationale:
          'Distractor: The C-terminal carboxylate mimics the C-terminus of Angiotensin I and binds a positively charged Lys/Arg residue in the enzyme pocket, not the Zn2+ ion.',
        x: 480,
        y: 155,
        radius: 32,
      },
      {
        id: 'central_amide',
        label: 'Central Amide Carbonyl',
        isCorrect: false,
        rationale:
          'Distractor: The amide carbonyl engages in hydrogen bonding, but does not coordinate Zn2+.',
        x: 340,
        y: 155,
        radius: 28,
      },
    ],
  },
  step2b_moieties: {
    title: 'Step 2: Delineate ACE Active Site Complementary Domains',
    prompt:
      'Select the auxiliary substituents required for mimicry of the tripeptide substrate.',
    targets: [
      {
        id: 'l_proline_ring',
        label: 'L-Proline Heterocycle',
        smarts: 'N1CCCC1',
        isCorrect: true,
        rationale:
          'L-Proline ring: Fits the hydrophobic S2 pocket of ACE, mimicking the C-terminal proline residue of endogenous snake venom peptide inhibitors (Teprotide).',
        x: 410,
        y: 155,
        radius: 36,
      },
      {
        id: 'alpha_methyl_group',
        label: 'Alpha-Methyl Chiral Branch',
        isCorrect: true,
        rationale:
          'Alpha-methyl group: Enforces S-stereochemistry matching L-alanine, packing favorably into the S1 pocket.',
        x: 275,
        y: 185,
        radius: 26,
      },
    ],
  },
  step2c_nature: {
    title: 'Step 3: Classify ACE Inhibitors by Catalytic Zinc-Binding Domain',
    prompt:
      'Assign each ACE inhibitor molecule to its specific catalytic zinc-binding chemical class.',
    badgeBank: [
      'Sulfhydryl (-SH) Zinc-Binding Class',
      'Dicarboxylate (-COO-) Zinc-Binding Class',
      'Phosphinate (-PO2-) Zinc-Binding Class',
    ],
    dropZones: [
      {
        id: 'zone_captopril_class',
        label: 'Captopril',
        correctBadge: 'Sulfhydryl (-SH) Zinc-Binding Class',
        expectedBadge: 'Sulfhydryl (-SH) Zinc-Binding Class',
        rationale:
          'Captopril is the prototype sulfhydryl ACE inhibitor. Associated with skin rash, metallic taste, and short duration.',
        x: 25,
        y: 40,
      },
      {
        id: 'zone_lisinopril_class',
        label: 'Lisinopril / Enalaprilat',
        correctBadge: 'Dicarboxylate (-COO-) Zinc-Binding Class',
        expectedBadge: 'Dicarboxylate (-COO-) Zinc-Binding Class',
        rationale:
          'Lisinopril and Enalaprilat utilize a dicarboxylate group (-COO-) to bind Zn2+, eliminating sulfhydryl-specific adverse effects.',
        x: 55,
        y: 40,
      },
      {
        id: 'zone_fosinopril_class',
        label: 'Fosinopril / Fosinoprilat',
        correctBadge: 'Phosphinate (-PO2-) Zinc-Binding Class',
        expectedBadge: 'Phosphinate (-PO2-) Zinc-Binding Class',
        rationale:
          'Fosinoprilat utilizes a phosphinate group (-PO2-) to bind catalytic Zn2+, mimicking the tetrahedral transition state of peptide bond cleavage.',
        x: 85,
        y: 40,
      },
    ],
  },
  step2d_activeForm: {
    title: 'Step 4: Select the Active Dicarboxylate Metabolite',
    prompt:
      'Select the active de-esterified dicarboxylate ACE inhibitor form from the prodrug ester pairs.',
    candidates: [
      {
        id: 'enalaprilat_active',
        name: 'Enalaprilat: Active Dicarboxylate Diacid',
        label: 'Enalaprilat: Active Dicarboxylate Diacid',
        smiles: 'OC(=O)[C@H](CCc1ccccc1)N[C@@H](C)C(=O)N2CCC[C@H]2C(=O)O',
        isCorrect: true,
        classification: 'active',
        rationale:
          'Active dicarboxylate diacid with both carboxylic acid groups free to chelate catalytic Zn2+ and salt-bridge the S2 subsite.',
      },
      {
        id: 'enalapril_prodrug',
        name: 'Enalapril: Monoethyl Ester Prodrug',
        label: 'Enalapril: Monoethyl Ester Prodrug',
        smiles: 'CCOC(=O)C(CCC1=CC=CC=C1)NC(C)C(=O)N2CCCC2C(=O)O',
        isCorrect: false,
        classification: 'intermediate',
        rationale:
          'Enalapril is a monoethyl ester prodrug synthesized to improve oral bioavailability; it has low direct affinity for ACE until cleaved by hepatic esterases.',
      },
    ],
  },
};

export const HEART_FAILURE_WORKBENCHES: Record<string, StructuralWorkbenchData> = {
  digoxin: DIGOXIN_WORKBENCH_DATA,
  ace_inhibitor: ACE_INHIBITOR_WORKBENCH_DATA,
};
