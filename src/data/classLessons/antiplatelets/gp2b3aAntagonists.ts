import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const TIROFIBAN = 'CCCCS(=O)(=O)NC(CC1=CC=C(C=C1)OCCCCC2CCNCC2)C(=O)O';
const EPTIFIBATIDE =
  'C1CC2C(=O)NC(CSSCCC(=O)NC(C(=O)NCC(=O)NC(C(=O)NC(C(=O)N2C1)CC3=CNC4=CC=CC=C43)CC(=O)O)CCCCN=C(N)N)C(=O)N';
const ASPIRIN = 'CC(=O)OC1=CC=CC=C1C(=O)O';
const TICAGRELOR =
  'CCCSC1=NC(=C2C(=N1)N(N=N2)C3CC(C(C3O)O)OCCO)NC4CC4C5=CC(=C(C=C5)F)F';

export const GP2B3A_ANTAGONISTS_LESSON: ClassLesson = {
  classId: 'gp2b3a_antagonists',
  title: 'GP IIb/IIIa Antagonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Integrin αIIbβ3 (glycoprotein IIb/IIIa), the fibrinogen receptor — and specifically the RGD-binding cleft at the interface between its two subunits. This is the final common pathway: whatever activated the platelet, aggregation requires fibrinogen bridging this receptor.',
    intendedEffect:
      'Occupy the fibrinogen site so platelets cannot cross-link, blocking aggregation completely regardless of which agonist drove activation. Aspirin and the P2Y12 drugs each block one amplification pathway; this class blocks the step both converge on, which is why inhibition is near-total.',
    problemSolved:
      'Percutaneous coronary intervention with high thrombotic burden, and acute coronary syndrome where potent short-term blockade is wanted. Use has fallen as oral P2Y12 agents improved, because blocking the final common pathway blocks haemostasis as thoroughly as thrombosis — major bleeding and thrombocytopenia are the limits.',
  },
  prototype: {
    drugKey: 'tirofiban',
    name: 'Tirofiban',
    smiles: TIROFIBAN,
    cid: 60947,
    pharmacophoreSummary:
      'A tyrosine derivative carrying a butylsulfonamide and a long aryl ether chain ending in a piperidine. The design is a peptidomimetic: a basic nitrogen at one end and a carboxylate at the other, separated by roughly the distance between the arginine and aspartate side chains of an RGD sequence.',
  },
  pieces: [
    {
      id: 'carboxylate',
      label: 'The carboxylate (the aspartate of RGD)',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question:
        'Fibrinogen binds this receptor through an Arg-Gly-Asp motif. Click the group that stands in for the aspartate.',
      hint: 'The –COOH at the end nearer the sulfonamide.',
      wrongClickNote: 'That is the carboxylate, the acidic half of the RGD mimic.',
      explanation:
        'In the co-structure with αIIbβ3 it hydrogen-bonds a cluster of residues on the β3 subunit: Ser121 at 2.77 Å, Ser123 at 2.86 Å and its backbone nitrogen at 2.70 Å, and Asn215 at 2.55 and 2.76 Å. That is the pocket where the aspartate carboxylate of RGD binds, adjacent to the metal-ion-dependent adhesion site.',
      whyItMustBeThere:
        'It is half of the two-point recognition this receptor uses, and it must be an acid: the pocket is built around a divalent cation and a serine cluster expecting a carboxylate. This is also why the class is given parenterally — a molecule with a permanent negative charge at one end and a permanent positive charge at the other is a zwitterion with essentially no oral absorption.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'Ser121, Ser123 and Asn215 of integrin β3, beside the MIDAS metal site (PDB 2VDM numbering).',
        theory:
          'Integrins read a charge pair across their subunit interface, so an antagonist needs an acid and a base at the right separation and little else. That makes the class easy to design and impossible to make oral, because both charges are required and neither can be masked without losing affinity.',
        keyNumber: 'Carboxylate oxygens to Asn215 ND2 2.55 Å, Ser123 N 2.70 Å, Ser121 OG 2.77 Å, Ser123 OG 2.86 Å (PDB 2VDM).',
        breaksIf: 'The acid is esterified — the prodrug approach that was tried for oral agents, and which failed clinically for other reasons.',
      },
    },
    {
      id: 'piperidine-nitrogen',
      label: 'The piperidine nitrogen (the arginine of RGD)',
      roleType: 'PD',
      smarts: '[NX3;H1]([CX4])[CX4]',
      question:
        'Now click the basic nitrogen at the far end — the group standing in for the arginine, and note which subunit it binds.',
      hint: 'The N–H inside the saturated six-membered ring at the end of the long chain.',
      wrongClickNote: 'That is the piperidine nitrogen, the basic half of the RGD mimic.',
      explanation:
        'Protonated at physiological pH, it reaches across to the OTHER subunit: Asp224 of αIIb at 3.05 Å and the Ser225 backbone carbonyl at 2.98 Å. The drug therefore bridges αIIb and β3, exactly as the arginine and aspartate of fibrinogen’s RGD motif do.',
      whyItMustBeThere:
        'Bridging the interface is the mechanism. A molecule binding only one subunit would not prevent the conformational coupling that fibrinogen exploits; spanning both locks the cleft. The separation between this nitrogen and the carboxylate is the single most important design parameter in the class, and the long aryl-ether chain exists only to set it.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'Asp224 of integrin αIIb, with the Ser225 backbone carbonyl alongside (PDB 2VDM numbering).',
        theory:
          'A two-subunit binding site invites a two-charge ligand, and the geometry rather than the chemistry carries the specificity: get the distance wrong and neither charge can be satisfied at once. This is why peptidomimetic integrin antagonists are so consistent in design and so varied in scaffold.',
        keyNumber: 'Piperidine N to Asp224 OD1 3.05 Å and Ser225 backbone O 2.98 Å, both on the αIIb subunit (PDB 2VDM).',
        breaksIf: 'The amine is acylated, or the chain shortened or lengthened so the charge separation no longer matches RGD.',
      },
    },
    {
      id: 'butylsulfonamide',
      label: 'The butylsulfonamide',
      roleType: 'PD',
      smarts: '[SX4](=O)(=O)[NX3;H1]',
      question: 'Click the sulfonamide group next to the carboxylate.',
      hint: 'A sulfur with two double-bonded oxygens and an N–H, at the end bearing the butyl chain.',
      wrongClickNote: 'That is the butylsulfonamide.',
      explanation:
        'One of its sulfonyl oxygens contacts Arg214 of β3 at 3.08 Å, so it makes a real contribution rather than merely occupying space. It also replaces what would be a peptide bond in the natural ligand.',
      whyItMustBeThere:
        'It is the peptidomimetic substitution — a sulfonamide in place of an amide, resisting the proteases that would destroy a peptide. Together with the carboxylate it recreates the local environment of the RGD aspartate residue while being chemically a sulfonamide rather than an amino acid.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Arg214 of integrin β3 (PDB 2VDM numbering).',
        theory:
          'Replacing an amide with a sulfonamide keeps a hydrogen-bond acceptor array and a donor N-H while removing the protease recognition. It is one of the standard peptide-bond isosteres, and it usually gains a contact rather than merely preserving one, because the sulfonyl offers two oxygens where an amide offers one.',
        keyNumber: 'A sulfonyl oxygen to Arg214 NE 3.08 Å (PDB 2VDM).',
        breaksIf: 'The sulfonamide is reduced to an amine or replaced by a plain amide, which restores protease liability.',
      },
    },
    {
      id: 'aryl-ether-spacer',
      label: 'The aryl ether spacer (the ruler)',
      roleType: 'CORE',
      smarts: 'c[OX2][CH2]',
      question:
        'Click where the long chain leaves the benzene ring, and ask what a spacer with no contacts of its own is for.',
      hint: 'An oxygen joining the aromatic ring to the first CH₂ of the long chain.',
      wrongClickNote: 'That is the aryl ether starting the spacer chain.',
      explanation:
        'Four methylenes and an ether oxygen carrying the piperidine out to the αIIb subunit. In the structure the atom deposited with the name "OH" at this position is in fact a bridging ether, not a hydroxyl — bonded to two carbons.',
      whyItMustBeThere:
        'It sets the distance between the two charges, and that is its whole function. Everything measured in this lesson depends on it: too short and the piperidine cannot reach Asp224 on αIIb while the carboxylate holds the β3 serines; too long and neither sits properly. The spacer makes no contact of its own and is the most important part of the molecule to get right.',
    },
  ],
  relatives: [
    {
      drugKey: 'eptifibatide',
      name: 'Eptifibatide (a cyclic peptide)',
      smiles: EPTIFIBATIDE,
      changedSmarts: '[SX2][SX2]',
      whatChanged:
        'A disulfide-cyclised heptapeptide built around a homoarginine-glycine-aspartate motif rather than a small-molecule mimic.',
      whatItBuys:
        'The same two-charge recognition by the honest route. Eptifibatide is derived from barbourin, a snake-venom protein, and keeps a real peptide backbone closed into a ring by a disulfide for rigidity. Its basic residue is homoarginine, arginine with one extra carbon. In the crystal structure that charged tip sits against the same αIIb aspartate that tirofiban’s amine uses, while its own aspartate binds a metal ion and nearby backbone atoms in β3.',
    },
    {
      drugKey: 'aspirin',
      name: 'Aspirin (one amplifier)',
      smiles: ASPIRIN,
      changedSmarts: '[CH3][CX3](=O)[OX2]c',
      whatChanged:
        'A covalent COX-1 inhibitor acting upstream, on thromboxane synthesis, rather than at the fibrinogen receptor.',
      whatItBuys:
        'The hierarchy. Aspirin removes one of the two signals that activate the integrin; the integrin itself still works, and a sufficiently strong alternative stimulus will still aggregate platelets. That is why aspirin alone leaves residual platelet reactivity and why blocking the final common pathway is both more complete and more dangerous.',
    },
    {
      drugKey: 'ticagrelor',
      name: 'Ticagrelor (the other amplifier)',
      smiles: TICAGRELOR,
      changedSmarts: '[F]c',
      whatChanged: 'A reversible P2Y12 antagonist, again acting upstream of the integrin.',
      whatItBuys:
        'The second half of the same point, and the reason this class has largely been displaced. Blocking both amplifiers with oral drugs achieves most of what blocking the final step achieves, with far less bleeding and no thrombocytopenia — so the intravenous integrin antagonists are now reserved for the situations where even that is not enough.',
    },
  ],
  transferCheck: {
    drugKey: 'eptifibatide',
    name: 'Eptifibatide',
    smiles: EPTIFIBATIDE,
    prompt:
      'Eptifibatide is a cyclic peptide and tirofiban a small molecule, yet both block the same cleft. Click the bond that gives eptifibatide the rigidity tirofiban gets from its ring systems.',
    answerSmarts: '[SX2][SX2]',
    explanation:
      'The disulfide closing the macrocycle. Both drugs need two charges at a fixed separation — a base for the αIIb aspartate and an acid for the β3 serines — and both solve the rigidity problem, one with a cyclising disulfide and the other with a piperidine on a measured spacer. Eptifibatide replaces the arginine of the classic RGD sequence with homoarginine, one carbon longer, and in the structure that charged tip meets the αIIb aspartate just as tirofiban’s amine does. Same recognition requirement, peptide and non-peptide answers.',
    hint: 'Two sulfur atoms bonded directly to each other, closing the ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 2VDM: X-ray 2.9 A, \'re-refinement of integrin alphaIIbbeta3 headpiece bound to tirofiban\' (component AGG), mouse antibody Fab with human integrin chains. 11 quoted values; 10 reproduce as ligand-environment pair distances and the remaining 2.26 A is not a ligand pair (likely a metal-ion distance) and was not located. Earlier note retained: Tirofiban distances are measured from PDB 2VDM, human integrin αIIbβ3 with tirofiban (ligand AGG) bound. Ligand atoms were assigned from connectivity in the deposited coordinates, which mattered here: the atom deposited as "OH" is bonded to TWO carbons and is therefore a bridging ether, not a hydroxyl, and the carboxylate was identified from the two oxygens on a single carbon. Contacts were attributed to the αIIb or β3 subunit by the chain each contacting residue belongs to.',
    'The identification of Ser121, Ser123, Asn215 and Arg214 as β3 and Asp224 and Ser225 as αIIb follows from the chain assignment in that deposition; the MIDAS metal site is mentioned as adjacent but its metal was not measured here.',
    'Checked 2026-12-16: PARTIAL. RCSB 7THO: X-ray 2.75 A, integrin alpha-IIb beta-3 with eptifibatide and Fab fragments. Metadata confirmed; the specific 2.35-2.91 A and 2.79-3.08 A ranges across the two copies were not re-measured in this pass. Earlier note retained: Measured 2026-12-15 from PDB 7THO (integrin alphaIIb-beta3 with eptifibatide, two copies; PDB author numbering of the mature chains): the homoarginine tip is 2.35-2.91 Å from alphaIIb Asp224 and 2.79-3.08 Å from the Ser225 backbone carbonyl; the aspartate carboxylate binds a magnesium ion at 2.24-2.26 Å, sits 2.53-2.97 Å from beta3 Asn215 and about 2.9-3.2 Å from backbone nitrogens of Tyr122 and Ser123. The lesson previously said lysine; the drug has homoarginine (confirmed by the PubChem structure and the deposited ligand HRG). Eptifibatide derives from barbourin in pygmy rattlesnake venom (PMID 31137917, 37818211). Not found: a source showing that this one substitution is what gives alphaIIb-beta3 selectivity, so the lesson no longer says so.',
    'The claim that the spacer length sets the charge separation to match RGD is the standard design rationale; the actual distance between tirofiban’s two charged centres was not measured, and no RGD peptide structure was compared.',
    'Abciximab, the monoclonal antibody member of this class, is not covered because it is not in the module drug list.',
    'Checked 2026-12-16: PARTIAL against FDA labels (openFDA). Eptifibatide (2024) is given by intravenous bolus and infusion and tirofiban (2024) as an intravenous infusion, so parenteral-only is VERIFIED; the eptifibatide label advises close aPTT and ACT monitoring to minimise bleeding and the tirofiban label reports that heparin increases bleeding time. Thrombocytopenia as a limiting toxicity and the declining clinical use were not found in the label text retrieved. Earlier note retained: The declining clinical use of this class, major bleeding and thrombocytopenia as limiting toxicities, and the parenteral-only administration come from the existing module data and were not re-verified against labels.',
    'Checked 2026-12-16: VERIFIED against PubChem: tirofiban CID 60947 has 1 defined stereocentre. Eptifibatide is a cyclic heptapeptide; its stereochemistry was not enumerated. Earlier note retained: Tirofiban and eptifibatide both have stereocentres the flat SMILES does not carry; eptifibatide is a defined-sequence peptide whose stereochemistry the depiction cannot show at all.',
  ],
  alsoSee: ['salicylates', 'cyclopentyltriazolopyrimidine_p2y12_antagonists'],
};
