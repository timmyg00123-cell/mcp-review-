import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const ATORVASTATIN =
  'CC(C)C1=C(C(=C(N1CCC(CC(CC(=O)O)O)O)C2=CC=C(C=C2)F)C3=CC=CC=C3)C(=O)NC4=CC=CC=C4';
const ROSUVASTATIN =
  'CC(C)C1=NC(=NC(=C1C=CC(CC(CC(=O)O)O)O)C2=CC=C(C=C2)F)N(C)S(=O)(=O)C';
const SIMVASTATIN = 'CCC(C)(C)C(=O)OC1CC(C=C2C1C(C(C=C2)C)CCC3CC(CC(=O)O3)O)C';
const PRAVASTATIN = 'CCC(C)C(=O)OC1CC(C=C2C1C(C(C=C2)C)CCC(CC(CC(=O)O)O)O)O';

export const STATINS_LESSON: ClassLesson = {
  classId: 'statins',
  title: 'HMG-CoA Reductase Inhibitors (Statins)',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'HMG-CoA reductase, the rate-limiting enzyme of cholesterol synthesis, which reduces HMG-CoA to mevalonate. Statins occupy the HMG-binding portion of the active site; the measured contacts are to a serine, a glutamate and a lysine that normally hold the substrate’s own carboxylate and hydroxyl.',
    intendedEffect:
      'Block hepatic cholesterol synthesis. The fall in intracellular sterol triggers SREBP-2 activation and up-regulation of the LDL receptor, and it is that receptor up-regulation — not the synthesis block itself — that clears LDL from plasma. The drug works on the liver; the benefit appears in the blood.',
    problemSolved:
      'Primary and secondary prevention of atherosclerotic cardiovascular disease, with the largest outcome evidence base of any drug class in this project. Muscle symptoms and the small diabetes signal are the practical limits; the mechanism also explains why rhabdomyolysis risk rises with anything that raises statin exposure.',
  },
  prototype: {
    drugKey: 'atorvastatin',
    name: 'Atorvastatin',
    smiles: ATORVASTATIN,
    cid: 60823,
    pharmacophoreSummary:
      'A dihydroxyheptanoic acid — carboxylate, 3-hydroxyl, 5-hydroxyl — attached to a bulky substituted pyrrole carrying a fluorophenyl, a phenyl and an anilide. The acid chain is a copy of the substrate; everything else is the part that fills the space coenzyme A would have occupied.',
  },
  pieces: [
    {
      id: 'carboxylate',
      label: 'The carboxylate (HMG’s own carboxylate)',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question:
        'This drug imitates the enzyme’s substrate. Click the acid group that copies the substrate’s own carboxylate.',
      hint: 'The –COOH at the end of the flexible chain, not part of the amide.',
      wrongClickNote: 'That is the carboxylate of the dihydroxyheptanoic acid chain.',
      explanation:
        'In the atorvastatin co-structure its oxygens are held by Ser684 at 2.58 to 2.66 Å — consistently across all four copies of the enzyme in the crystal — and by Lys735 at 2.70 to 2.76 Å. Those are the residues that normally grip the carboxylate of 3-hydroxy-3-methylglutaryl-CoA.',
      whyItMustBeThere:
        'It is half of the substrate mimicry the whole class depends on. It is also the group the lactone statins must have unmasked: simvastatin and lovastatin are supplied as lactones and are inactive until hydrolysed to the open hydroxy acid, which is why they are prodrugs and pravastatin, already an acid, is not.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'Ser684 and Lys735 of HMG-CoA reductase, in the HMG-binding portion of the active site (PDB 1HWK numbering).',
        theory:
          'A transition-state or substrate mimic that keeps the recognition groups and discards the reactive chemistry is the oldest reliable route to an enzyme inhibitor. Here the drug reproduces HMG and simply has no thioester for the enzyme to reduce, so the catalytic machinery assembles around something it cannot turn over.',
        keyNumber: 'Carboxylate oxygen to Ser684 OG 2.58-2.66 Å across four chains; to Lys735 NZ 2.70-2.76 Å (PDB 1HWK).',
        breaksIf:
          'The acid is lactonised — which is exactly how simvastatin and lovastatin are formulated, making them prodrugs.',
      },
    },
    {
      id: 'dihydroxy-chain',
      label: 'The 3,5-dihydroxy pair',
      roleType: 'PD',
      smarts: '[OX2H][CX4][CH2][CX4][OX2H]',
      question:
        'Click the two hydroxyls on the chain. One of them copies a hydroxyl the substrate has; the other is the drug’s own addition.',
      hint: 'Two –OH groups on the flexible chain, separated by one CH₂.',
      wrongClickNote: 'Those are the 3- and 5-hydroxyls of the heptanoic acid chain.',
      explanation:
        'The 5-hydroxyl hydrogen-bonds Glu559 at 2.69 to 2.87 Å across the four copies. The 3-hydroxyl corresponds to the 3-hydroxy group of HMG itself — the one the enzyme’s name refers to — so the chain reproduces both the carboxylate and the hydroxyl of 3-hydroxy-3-methylglutaryl.',
      whyItMustBeThere:
        'This 3,5-dihydroxy acid is the invariant pharmacophore of the class: every statin has it, whether on a decalin ring system or a synthetic heteroaromatic. It also carries two stereocentres whose configuration is essential — the 3R,5R arrangement — and getting it wrong gives an inactive compound.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Glu559 of HMG-CoA reductase (PDB 1HWK numbering).',
        theory:
          'When a substrate carries both a charge and a nearby hydroxyl, an inhibitor that reproduces their spacing inherits two contacts for the price of one scaffold. The requirement is geometric, which is why the stereochemistry of this pair is non-negotiable across the whole class.',
        keyNumber: '5-hydroxyl to Glu559 OE2 2.69-2.87 Å across four chains (PDB 1HWK).',
        breaksIf: 'Either hydroxyl is removed, or the 3R,5R configuration inverted.',
      },
    },
    {
      id: 'anilide',
      label: 'The anilide (atorvastatin’s extra contact)',
      roleType: 'PD',
      smarts: '[NX3;H1]([CX3]=O)c',
      question:
        'Click the amide joining the pyrrole to a second phenyl — a group the older statins do not have.',
      hint: 'A C=O with an N–H, between the five-membered ring and a benzene ring.',
      wrongClickNote: 'That is the anilide on the pyrrole ring.',
      explanation:
        'Its carbonyl oxygen contacts Ser565 at 2.56 to 2.66 Å. The natural-product statins have nothing in this position, so this is an additional anchor the synthetic design added.',
      whyItMustBeThere:
        'It is part of why the synthetic statins are more potent than the fungal ones. The bulky aromatic portion occupies the shallow pocket where the coenzyme A arm of the substrate would lie, and extra polar contacts there translate directly into affinity. Atorvastatin and rosuvastatin are the two most potent members of the class, and both carry polar substituents on their aromatic cores that the natural products lack.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Ser565 of HMG-CoA reductase (PDB 1HWK numbering).',
        theory:
          'Once the substrate-mimicking portion is fixed, the remaining affinity has to come from the region the rest of the substrate occupied. In this enzyme that is a shallow hydrophobic groove, so the successful additions are bulky aromatics decorated with one or two polar groups aimed at its edges.',
        keyNumber: 'Anilide carbonyl O to Ser565 OG 2.56-2.66 Å across four chains (PDB 1HWK).',
        breaksIf: 'The amide is removed or N-methylated, losing the contact.',
      },
    },
    {
      id: 'fluorophenyl',
      label: 'The 4-fluorophenyl group',
      roleType: 'PD',
      smarts: '[F]c',
      question: 'Click the fluorine — on the aromatic ring that all the synthetic statins share.',
      hint: 'The only halogen in the molecule, on a benzene ring attached to the pyrrole.',
      wrongClickNote: 'That is the 4-fluorophenyl group.',
      explanation:
        'A conserved feature of every synthetic statin — atorvastatin, rosuvastatin, fluvastatin, pitavastatin all carry a 4-fluorophenyl on their heteroaromatic core, filling the hydrophobic groove.',
      whyItMustBeThere:
        'Conservation across an entire synthetic series while the core heterocycle varies — pyrrole, pyrimidine, indole, quinoline — tells you the fluorophenyl is doing essential work and the core is a scaffold for positioning it. It is a useful recognition cue too: a 3,5-dihydroxy acid plus a 4-fluorophenyl on a heteroaromatic means statin.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The hydrophobic groove of HMG-CoA reductase vacated by the coenzyme A portion of the substrate.',
        theory:
          'Filling the space a cofactor arm occupied is cheap affinity that costs no polar complementarity. A para-fluorine adds a little binding and blocks oxidative metabolism at that ring position, which is why it appears so consistently.',
        breaksIf: 'The aryl group is removed, leaving only the acid chain — roughly a thousandfold weaker.',
      },
    },
    {
      id: 'pyrrole-core',
      label: 'The pyrrole core',
      roleType: 'CORE',
      smarts: '[nX3]',
      question: 'Click the nitrogen of the five-membered aromatic ring carrying all the substituents.',
      hint: 'The ring nitrogen with no hydrogen, bearing the chain that leads to the acid.',
      wrongClickNote: 'That is the pyrrole nitrogen of the core.',
      explanation:
        'The pyrrole holds the acid chain, the fluorophenyl, the phenyl, the isopropyl and the anilide at fixed angles. Rosuvastatin uses a pyrimidine, fluvastatin an indole, pitavastatin a quinoline — interchangeable chassis.',
      whyItMustBeThere:
        'It is the variable part of the molecule, and the differences between statins live in it. Lipophilicity set by the core determines whether the drug is taken up selectively by hepatocytes through OATP1B1 or distributes more widely into muscle — which is the structural basis of the myopathy differences, and of why rosuvastatin, the most hydrophilic, is also the most hepatoselective.',
    },
  ],
  relatives: [
    {
      drugKey: 'rosuvastatin',
      name: 'Rosuvastatin (the most potent, and the most hydrophilic)',
      smiles: ROSUVASTATIN,
      changedSmarts: '[SX4](=O)(=O)[NX3]([CH3])c',
      whatChanged:
        'A pyrimidine core with a methanesulfonamide in place of atorvastatin’s pyrrole and anilide, and an alkene rather than an alkyl linker to the acid chain.',
      whatItBuys:
        'The greatest LDL reduction per milligram and the least dependence on CYP metabolism — rosuvastatin is largely excreted unchanged, so the CYP3A4 interactions that plague atorvastatin and simvastatin matter far less. The polar sulfonamide also makes it the most hydrophilic statin, hence the most hepatoselective, though it does depend on OATP1B1 for hepatic uptake and so interacts with cyclosporine and gemfibrozil.',
    },
    {
      drugKey: 'simvastatin',
      name: 'Simvastatin (a lactone prodrug)',
      smiles: SIMVASTATIN,
      changedSmarts: '[CX3](=O)[OX2][CX4]',
      whatChanged:
        'The open 3,5-dihydroxy acid is closed into a six-membered lactone, and the aromatic core is replaced by a fungal-derived decalin ring system with an ester side chain.',
      whatItBuys:
        'Absorption, at the cost of needing activation. The lactone is hydrolysed to the active hydroxy acid in liver and plasma, so simvastatin is a prodrug — which also makes it heavily CYP3A4-dependent and therefore the statin most prone to serious interactions. The 80 mg dose was withdrawn for rhabdomyolysis risk, and the mechanism is simply exposure.',
    },
    {
      drugKey: 'pravastatin',
      name: 'Pravastatin (the open acid, already)',
      smiles: PRAVASTATIN,
      changedSmarts: '[OX2H][CX4][CH2][CX4][OX2H]',
      whatChanged:
        'The same fungal decalin skeleton as simvastatin but with the lactone already opened to the free acid, and an extra ring hydroxyl.',
      whatItBuys:
        'The safest interaction profile in the class. Being an acid it needs no activation; being hydrophilic it is not a CYP3A4 substrate and depends on transporters instead. It is correspondingly less potent. Lining up pravastatin, simvastatin and atorvastatin shows the whole design space: open acid versus lactone, fungal versus synthetic core, hydrophilic versus lipophilic — with potency and interaction risk rising together.',
    },
  ],
  transferCheck: {
    drugKey: 'simvastatin',
    name: 'Simvastatin',
    smiles: SIMVASTATIN,
    prompt:
      'Simvastatin cannot inhibit the enzyme as drawn. Click the ring that has to be opened first.',
    answerSmarts: '[CX3](=O)[OX2][CX4]',
    explanation:
      'The six-membered lactone. Open it and you have the 3,5-dihydroxy acid that every statin needs — the carboxylate that Ser684 and Lys735 hold at 2.6 and 2.7 Å, and the 5-hydroxyl that Glu559 holds at 2.7 Å. Closed, there is no free carboxylate and no contact. Simvastatin and lovastatin are therefore prodrugs requiring hydrolysis, while pravastatin, atorvastatin and rosuvastatin arrive as the open acid. That distinction drives the interaction profile of the class, because the lactones are also the CYP3A4 substrates.',
    hint: 'A cyclic ester: a C=O whose oxygen is part of a six-membered ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 1HWK: X-ray 2.22 A, human HMG-CoA reductase catalytic portion with atorvastatin (component 117) and ADP; the 3 quoted values reproduce to 0.01 A as ligand-environment pair distances. Earlier note retained: All distances are measured from PDB 1HWK, human HMG-CoA reductase catalytic portion with atorvastatin (ligand 117) bound, and are reported as ranges across the four chains in the asymmetric unit, which agreed closely. Ligand atoms were assigned from connectivity in the deposited coordinates: two oxygens on C1 are the carboxylate, single oxygens on C3 and C5 are the 3- and 5-hydroxyls, and the oxygen on C18 with the adjacent N on C18/C19 is the anilide.',
    'Checked 2026-12-16: CORRECTED. Recomputed from all four chains of 1HWK: the atorvastatin 3-hydroxyl oxygen (atom O3, bonded to C3) IS in contact: Asp690 OD2 at 2.74-2.89 A and Arg590 NH2/NH1 at 2.91-3.27 A / 2.99-3.58 A. The earlier note said no contact under 3.6 A was found, which was wrong. Related figures also corrected in the lesson: the 5-hydroxyl (O5) to Glu559 OE2 distances are 2.69, 2.87, 2.71 and 2.75 A across the four chains (not 2.69-2.71), and it also contacts Lys691 NZ (2.84-2.94 A); the carboxylate O1B to Lys735 NZ is 2.70-2.76 A across chains (the lesson quoted 2.70). Carboxylate O1A to Ser684 OG 2.58-2.66 A was confirmed. Whether Asp690 and Arg590 bind the substrate\'s own 3-hydroxyl group was not checked. Earlier note retained: The 3-hydroxyl is described as corresponding to HMG’s own 3-hydroxy group, but no contact for it under 3.6 Å appeared among the closest contacts measured; its role is stated by analogy to the substrate, not from a measured hydrogen bond.',
    'Checked 2026-12-15: HMG-CoA reductase structures with rosuvastatin (PDB 1HWL) and simvastatin acid (PDB 1HW9) exist, along with atorvastatin (1HWK, the one measured here) and fluvastatin (1HWI). The earlier statement that none exists to measure was wrong; the others were not measured for this lesson.',
    'The SREBP-2 and LDL-receptor up-regulation mechanism, and that receptor up-regulation rather than synthesis blockade clears plasma LDL, is standard teaching stated without a cited source.',
    'Checked 2026-12-16: PARTIAL against FDA labels (openFDA). VERIFIED: simvastatin 80 mg is restricted to patients who have taken it chronically (12 months or more) without muscle toxicity, i.e. effectively withdrawn for new patients; rosuvastatin is a substrate of OATP1B1 and BCRP, with higher exposure in SLCO1B1 521T>C carriers. NOT checked: relative potencies, the hydrophilicity ranking and CYP3A4 dependence of the lactones. Earlier note retained: Relative potencies, the hydrophilicity ranking, OATP1B1 dependence, CYP3A4 dependence of the lactones, and the withdrawal of the 80 mg simvastatin dose come from the existing module data and were not re-verified against labels.',
    'The link from lipophilicity to muscle distribution to myopathy risk is the standard structural explanation and is contested in detail; the lesson states it as the usual account.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All four structures are drawn FLAT. The 3R,5R configuration of the dihydroxy acid is described in the lesson as essential and is invisible in the depiction, as are the multiple stereocentres of the fungal decalin systems.',
  ],
  alsoSee: ['fibrates', 'cholesterol_absorption_inhibitors'],
};
