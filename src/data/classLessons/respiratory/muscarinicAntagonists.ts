import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const TIOTROPIUM = 'C[N+]1(C2CC(CC1C3C2O3)OC(=O)C(C4=CC=CS4)(C5=CC=CS5)O)C';
const IPRATROPIUM = 'CC(C)[N+]1(C2CCC1CC(C2)OC(=O)C(CO)C3=CC=CC=C3)C';
const GLYCOPYRROLATE = 'C[N+]1(CCC(C1)OC(=O)C(C2CCCC2)(C3=CC=CC=C3)O)C.[Br-]';
const ALBUTEROL = 'CC(C)(C)NCC(C1=CC(=C(C=C1)O)CO)O';

export const MUSCARINIC_ANTAGONISTS_LESSON: ClassLesson = {
  classId: 'muscarinic_antagonists',
  title: 'Muscarinic Antagonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'M3 muscarinic receptors on airway smooth muscle and submucosal glands, where acetylcholine released from vagal efferents causes bronchoconstriction and secretion. The co-structure used here is the M3 receptor with tiotropium bound.',
    intendedEffect:
      'Block vagal tone. The bronchodilatation is not active relaxation but removal of a constrictor signal, which matters clinically: in COPD, where vagal tone is the main reversible component of obstruction, these drugs outperform β2 agonists, while in asthma, driven by inflammation, they are add-on therapy.',
    problemSolved:
      'Maintenance bronchodilatation in COPD, acute severe asthma alongside a β2 agonist, and — for the non-inhaled members — overactive bladder and parkinsonian tremor. The defining design requirement is that the drug stay in the airway and out of the brain.',
  },
  prototype: {
    drugKey: 'tiotropium',
    name: 'Tiotropium',
    smiles: TIOTROPIUM,
    cid: 5487426,
    pharmacophoreSummary:
      'A quaternary ammonium built into a rigid tropane-like cage bearing an epoxide, esterified to a dithienylglycolic acid. Three features define the class: a permanent positive charge, a bulky ester, and a tertiary hydroxyl on the acid carbon.',
  },
  pieces: [
    {
      id: 'quaternary-ammonium',
      label: 'The quaternary ammonium (and a surprise about where it sits)',
      roleType: 'PD',
      smarts: '[NX4+]',
      question:
        'Acetylcholine carries a quaternary ammonium, and so does this drug. Click it — then read the measured distance, which is not what the textbook picture predicts.',
      hint: 'The nitrogen with four bonds and a positive charge, inside the cage.',
      wrongClickNote: 'That is the quaternary ammonium.',
      explanation:
        'The usual account has this cation salt-bridging the conserved TM3 aspartate, Asp147. In the M3–tiotropium structure it does not: the nitrogen lies 4.36 to 4.48 Å from the Asp147 carboxylate in the two copies of the receptor — too far for a direct ionic contact. The charge is instead held in an aromatic cage, and any interaction with the aspartate must be water-mediated or purely electrostatic at range.',
      whyItMustBeThere:
        'The charge still matters enormously, just not in the way usually taught. Being permanently cationic is what keeps these drugs out of the brain and out of the circulation: inhaled tiotropium that is swallowed is barely absorbed, and what reaches plasma does not cross the blood-brain barrier. Compare trihexyphenidyl in the same class, a tertiary amine that does cross and is used for parkinsonian tremor precisely because of it.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'The aromatic cage of the M3 orthosteric site. Asp147 is present but its carboxylate is 4.36-4.48 Å away, so no direct salt bridge is asserted (PDB 4U15).',
        theory:
          'A cation in an aromatic box can be held by cation-π interactions and by the field of a nearby carboxylate without touching it. Reporting the measured distance rather than the expected contact matters here, because the textbook claim is specific and checkable — and does not hold in this structure.',
        keyNumber: 'Quaternary N to Asp147 OD1 4.36 Å and 4.48 Å in the two chains (PDB 4U15).',
        breaksIf:
          'The nitrogen is made tertiary — which does NOT abolish activity, as ipratropium\u2019s tertiary relatives show, but does allow central penetration.',
      },
    },
    {
      id: 'tertiary-hydroxyl',
      label: 'The tertiary hydroxyl (the strongest measured contact)',
      roleType: 'PD',
      smarts: '[OX2H][CX4]([c])[c]',
      question:
        'Click the hydroxyl on the carbon that also carries both aromatic rings — the group that actually makes the key hydrogen bond.',
      hint: 'An –OH on a fully substituted carbon bearing two five-membered aromatic rings.',
      wrongClickNote: 'That is the tertiary hydroxyl of the dithienylglycolate.',
      explanation:
        'It hydrogen-bonds Asn507 at 2.57 to 2.91 Å across both chains — the most consistent polar contact in the complex. Asn507 is the conserved asparagine that reads the ester or hydroxyl of muscarinic ligands.',
      whyItMustBeThere:
        'Every potent antimuscarinic in this class has a hydroxyl on the acid carbon — tiotropium, glycopyrrolate, oxybutynin. Removing it costs affinity sharply. It is the group that converts a simple ester of a bulky acid into a drug, and the one the receptor genuinely grips.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Asn507 of the M3 receptor, with Ser151 and the Asp147 backbone nearby (PDB 4U15 numbering).',
        theory:
          'Where an expected ionic anchor turns out to be distant, the hydrogen-bonding substituent usually carries the affinity. Measuring both contacts rather than assuming one is the only way to know which is which.',
        keyNumber: 'Tertiary OH to Asn507 2.57-2.91 Å; epoxide oxygen to Ser151 OG 2.49 Å and the Asp147 backbone O 2.85 Å (PDB 4U15).',
        breaksIf: 'The hydroxyl is removed or methylated.',
      },
    },
    {
      id: 'thiophene-rings',
      label: 'The two thiophene rings',
      roleType: 'PD',
      smarts: 'c1ccsc1',
      question: 'Click the two sulfur-containing aromatic rings.',
      hint: 'Two five-membered aromatic rings, each with a sulfur.',
      wrongClickNote: 'Those are the two thiophene rings of the dithienylglycolate.',
      explanation:
        'Bulky aromatic groups filling the hydrophobic part of the orthosteric pocket. Ipratropium has a phenyl and a hydroxymethyl here; glycopyrrolate a phenyl and a cyclohexyl.',
      whyItMustBeThere:
        'Two bulky groups on the acid carbon are what make an antagonist rather than an agonist: acetylcholine is small and allows the receptor to close around it, while a doubly aryl-substituted ester occupies the pocket and prevents that. The specific rings tune the dissociation kinetics — tiotropium’s two thiophenes give the slowest off-rate in the class.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The hydrophobic region of the M3 orthosteric pocket.',
        theory:
          'Bulk is the simplest way to turn a substrate-like ligand into an antagonist at a receptor that must contract around its agonist. It also governs residence time, which in this class is the clinically decisive parameter.',
        breaksIf: 'Both bulky groups are reduced to small substituents, which would give an agonist-like ligand.',
      },
    },
    {
      id: 'ester-linkage',
      label: 'The ester linkage',
      roleType: 'PK',
      smarts: '[CX3](=O)[OX2][CX4]',
      question: 'Click the ester joining the acid to the cage.',
      hint: 'A C=O whose oxygen attaches to a ring carbon of the saturated cage.',
      wrongClickNote: 'That is the ester linkage.',
      explanation:
        'A hydrolysable bond, and the route by which these drugs are eventually inactivated — tiotropium is hydrolysed to inactive alcohol and acid, though slowly.',
      whyItMustBeThere:
        'The slowness is the drug. Tiotropium dissociates from M3 with a half-life of more than 24 hours, which is what makes it once daily, and it dissociates from M2 far faster — kinetic rather than equilibrium selectivity. That is an unusual and important idea: tiotropium is not more selective for M3 by affinity, it simply stays on M3 much longer. Ipratropium, with the same ester chemistry but a smaller acid, lasts hours and is dosed four times daily.',
    },
  ],
  relatives: [
    {
      drugKey: 'ipratropium',
      name: 'Ipratropium (short-acting)',
      smiles: IPRATROPIUM,
      changedSmarts: '[OX2H][CH2]',
      whatChanged:
        'An N-isopropyl tropane with no epoxide, esterified to tropic acid — a phenyl and a hydroxymethyl instead of two thiophenes.',
      whatItBuys:
        'Fast onset and short duration — four-times-daily dosing. It is atropine with the nitrogen quaternised, which is the whole design: quaternisation removes central and systemic effects from a classical alkaloid. Set beside tiotropium it isolates the variable that matters: identical charge and ester, smaller acid, and a duration of hours rather than a day.',
    },
    {
      drugKey: 'glycopyrrolate',
      name: 'Glycopyrrolate',
      smiles: GLYCOPYRROLATE,
      changedSmarts: '[OX2H][CX4]([CX4])[c]',
      whatChanged:
        'A quaternary pyrrolidine rather than a tropane, esterified to a cyclopentyl-phenyl-glycolic acid — one aromatic and one saturated ring — and supplied as the bromide salt.',
      whatItBuys:
        'The same pharmacophore on a simpler cage, showing the bicyclic tropane is not required. It is used inhaled in COPD and parenterally to dry secretions and to block the muscarinic effects of neostigmine during reversal of neuromuscular blockade — the quaternary charge keeping it peripheral is what makes that second use safe.',
    },
    {
      drugKey: 'albuterol',
      name: 'Albuterol (the complementary bronchodilator)',
      smiles: ALBUTEROL,
      changedSmarts: '[NX3;H1]([CX4])[CX4]',
      whatChanged:
        'A β2 agonist — a basic secondary amine on a saligenin, relaxing smooth muscle actively rather than removing a constrictor signal.',
      whatItBuys:
        'The rationale for combining them. One adds a relaxing signal and the other removes a constricting one, so the effects are additive and the fixed-dose combinations in COPD exist for that reason. It also makes the charge comparison explicit: albuterol\u2019s amine must be basic but neutral enough to be absorbed, while tiotropium\u2019s must be permanently charged to stay out.',
    },
  ],
  transferCheck: {
    drugKey: 'ipratropium',
    name: 'Ipratropium',
    smiles: IPRATROPIUM,
    prompt:
      'Ipratropium is dosed four times a day and tiotropium once, with the same charge and the same ester. Click ipratropium’s acid substituent and compare it with tiotropium’s.',
    answerSmarts: '[OX2H][CH2]',
    explanation:
      'The hydroxymethyl of tropic acid. Ipratropium carries one phenyl and this small polar group on the acid carbon; tiotropium carries two bulky thiophenes. Both make the same quaternary-ammonium and tertiary-hydroxyl interactions, but tiotropium dissociates from M3 with a half-life of more than 24 hours against ipratropium’s few hours. Duration in this class is set by off-rate, and off-rate by the bulk on that single carbon — and tiotropium’s M3-over-M2 selectivity is kinetic for the same reason, not a difference in affinity.',
    hint: 'A –CH₂OH on the carbon that also carries the benzene ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts), with the species added. RCSB 4U15: X-ray 2.8 A, M3 muscarinic receptor with tiotropium (0HK) as an M3-mT4L construct, source organism Rattus norvegicus (RAT, not human) plus T4 lysozyme; the earlier note did not state the species. The 5 quoted values reproduce to 0.01 A. Earlier note retained: All distances are measured from PDB 4U15, the M3 muscarinic receptor with tiotropium (ligand 0HK), reported across both copies. The receptor is a T4-lysozyme fusion construct, which is why the entry’s polypeptide list names endolysin; the residue numbers quoted are the receptor’s.',
    'Checked 2026-12-16: VERIFIED by recomputation from 4U15: the quaternary nitrogen is 4.48 A (chain A) and 4.36 A (chain B) from the nearer Asp147 carboxylate oxygen (5.17 and 4.87 A from the other). The entry is rat M3. Earlier note retained: A NOTABLE NEGATIVE RESULT: the quaternary ammonium is 4.36-4.48 Å from the Asp147 carboxylate, NOT salt-bridged to it as commonly taught. The lesson reports the measured distance and offers water-mediated or long-range electrostatic interaction and an aromatic cage as alternatives, without asserting which. Only one structure was examined, and the aromatic cage residues were not itemised.',
    'Ligand atoms were assigned from connectivity: the nitrogen with four bonds is the quaternary ammonium, the oxygen bridging two carbons within a three-membered ring is the epoxide, the terminal oxygen on the carbon bearing both thiophenes is the tertiary hydroxyl, and the remaining pair is the ester.',
    'Asn507 and Ser151 are the measured contacts; their conventional role in muscarinic ligand recognition is standard pharmacology but was not independently verified.',
    'Checked 2026-12-16: PARTIAL, with a CORRECTION. Tautermann 2013 (J Med Chem, PMID 24088171) reports an \'exceedingly long\' tiotropium dissociation half-life from human M3 of more than 24 h and kinetic selectivity over M2 attributed to differences in the extracellular vestibule; the abstract does not give 35 h, so the lesson now says more than 24 hours. The FDA label (Stiolto Respimat, 2025) gives systemic terminal half-life about 25 h (COPD patients, inhaled once daily), a different quantity. Ipratropium\'s \'few hours\' dissociation figure was not checked.',
    'Dosing frequencies, the limited oral absorption of inhaled quaternary antimuscarinics, and the contrast with trihexyphenidyl crossing into the brain are from the module data and standard teaching.',
    'Checked 2026-12-16: VERIFIED: PubChem glycopyrrolate is CID 11693 (C19H28BrNO3), as cited. Earlier note retained: The glycopyrrolate and ipratropium SMILES are PubChem connectivity records; glycopyrrolate was initially written from memory with a cyclohexyl ring and an extra methylene, and was corrected against PubChem CID 11693; both are now verbatim records validated by SMARTS matching.',
    'Checked 2026-12-16: PARTIAL, with a CORRECTION. PubChem: tiotropium CID 5487427 has 4 defined stereocentres; ipratropium CID 657309 has 3 (2 defined, 1 undefined); glycopyrrolate CID 11693 has 2 stereocentres, both UNDEFINED (the drug is a mixture of stereoisomers), so \'glycopyrrolate [is] stereochemically defined\' is not right and is replaced by \'glycopyrrolate has two unspecified stereocentres\'. Earlier note retained: All four structures are drawn FLAT. Tiotropium has several stereocentres including the epoxide, and ipratropium and glycopyrrolate each carry unspecified stereocentres; none of that is visible in the depiction.',
  ],
  alsoSee: ['beta2_agonists', 'methylxanthines'],
};
