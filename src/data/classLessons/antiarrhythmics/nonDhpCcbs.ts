import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const VERAPAMIL = 'CC(C)C(CCCN(C)CCC1=CC(=C(C=C1)OC)OC)(C#N)C2=CC(=C(C=C2)OC)OC';
const DILTIAZEM = 'CC(=O)OC1C(SC2=CC=CC=C2N(C1=O)CCN(C)C)C3=CC=C(C=C3)OC';
const AMLODIPINE =
  'CCOC(=O)C1=C(NC(=C(C1C2=CC=CC=C2Cl)C(=O)OC)C)COCCN';
const IVABRADINE =
  'COc1cc2c(cc1OC)C(CN(C)CCCN1CCc3cc(OC)c(OC)cc3CC1=O)C2';

export const NON_DHP_CCBS_LESSON: ClassLesson = {
  classId: 'non_dhp_ccbs',
  title: 'Non-Dihydropyridine Calcium Channel Blockers',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The L-type voltage-gated calcium channel Cav1.2 in cardiac nodal tissue and myocardium (and Cav1.1 in skeletal muscle, which is the isoform the available diltiazem co-structure uses). These drugs reach the pore from inside the cell and block it preferentially when it is open.',
    intendedEffect:
      'Reduce calcium entry where calcium entry carries the action potential. In the sinoatrial and atrioventricular nodes, phase 0 IS the calcium current, so blocking it slows the rate and slows AV conduction — rate control and termination of nodal re-entry. In myocardium it reduces contractility; in vascular smooth muscle it dilates.',
    problemSolved:
      'Rate control in atrial fibrillation and flutter, termination of AV-nodal re-entrant tachycardia, angina and hypertension. The constraint is the negative inotropy: these are the calcium blockers you must not give in systolic heart failure, and must not combine casually with a beta-blocker, because both slow the node and both weaken the ventricle.',
  },
  prototype: {
    drugKey: 'verapamil',
    name: 'Verapamil',
    smiles: VERAPAMIL,
    cid: 2520,
    pharmacophoreSummary:
      'A tertiary amine on a three-carbon tether between two dimethoxyphenyl systems, with a nitrile and an isopropyl group on a quaternary carbon. Note the plan — cation, flexible linker, two dimethoxyaryl groups — because ivabradine uses exactly the same one on a different channel.',
  },
  pieces: [
    {
      id: 'tertiary-amine',
      label: 'The tertiary amine (the pore blocker)',
      roleType: 'PD',
      smarts: '[NX3]([CH3])([CX4])[CX4]',
      question:
        'Verapamil reaches its channel from inside the cell and blocks it while it is open. Click the centre carrying the charge that does the blocking.',
      hint: 'A nitrogen bonded to a methyl and two chains, in the middle of the molecule. The other nitrogen is a nitrile.',
      wrongClickNote: 'That is the tertiary amine, the cation that occludes the open pore.',
      explanation:
        'Protonated at physiological pH, this ammonium sits in the water-filled inner cavity of the open channel and obstructs ion flow. Block is use-dependent: the cavity is only reachable when the gate is open, so the faster the tissue fires, the more drug binds — which is why verapamil acts on the rapidly firing node and spares resting myocardium.',
      whyItMustBeThere:
        'The charge is the block, and use-dependence is the selectivity. A drug that blocked equally at all rates would be a uniform negative inotrope; one that accumulates with firing frequency concentrates its effect exactly where a tachycardia is. This is the same logic as class I sodium blockade, applied to a calcium channel.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'The inner vestibule of the open L-type channel pore. The diltiazem co-structure places its ligand against Met1057, Thr1012, Phe1013, Ala1320, Tyr1365 and Phe1376 in the fenestration and inner pore.',
        theory:
          'Open-channel block by a cationic amphiphile is the recurring design of this group: the charge finds the electronegative cavity, the aromatic bulk pays the affinity, and the requirement for an open gate supplies frequency dependence for free. The same architecture appears in ivabradine for HCN4 and in the class I antiarrhythmics for Nav1.5.',
        keyNumber: 'Diltiazem sulfur to Met1057 SD 3.09 Å; an ester oxygen to the Ala1320 backbone carbonyl 3.47 Å (PDB 6JPB, rabbit Cav1.1).',
        breaksIf: 'The amine is acylated or made non-basic, or the drug applied extracellularly, where it cannot reach the inner cavity.',
      },
    },
    {
      id: 'nitrile-group',
      label: 'The nitrile',
      roleType: 'PD',
      smarts: '[CX2]#[NX1]',
      question:
        'Click the small linear group on the quaternary carbon — a carbon triple-bonded to a nitrogen.',
      hint: 'A C≡N. It is a nitrogen, but it is not basic.',
      wrongClickNote: 'That is the nitrile group.',
      explanation:
        'A compact, strongly polar, hydrogen-bond-accepting group that is not basic at all — the nitrogen’s lone pair is in an sp orbital and is not protonated at any physiological pH. It occupies the quaternary carbon alongside the isopropyl group.',
      whyItMustBeThere:
        'It is a small polar group tolerated where a larger one would not fit, and it is diagnostic: verapamil is the only drug in the cardiovascular module carrying a nitrile. Recognising a C≡N on a dimethoxyphenyl scaffold is enough to identify the drug, which is worth more in an exam than any amount of mechanism.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Not individually assigned; the group is discussed for its polarity and bulk.',
        theory:
          'A nitrile is one of the smallest hydrogen-bond acceptors available, with a linear geometry that costs almost no volume. It is the usual choice when a polar contact is wanted in a pocket with no room for a carbonyl or a hydroxyl.',
        breaksIf: 'Replaced by a larger polar group, which the quaternary centre cannot accommodate.',
      },
    },
    {
      id: 'dimethoxyaryl-set',
      label: 'The four methoxy groups',
      roleType: 'PK',
      smarts: '[CH3][OX2]c',
      question:
        'Verapamil has about 20 to 35 per cent oral bioavailability and interacts with a great many drugs. Click the groups most responsible.',
      hint: 'Small –OCH₃ groups on the aromatic rings; there are four.',
      wrongClickNote: 'Those are the four aryl methoxy groups — the CYP3A4 handles.',
      explanation:
        'O-demethylation and N-dealkylation by CYP3A4 remove most of an oral dose before it reaches the circulation, giving a large and variable first-pass effect. Verapamil is also itself a CYP3A4 and P-glycoprotein inhibitor.',
      whyItMustBeThere:
        'They contribute the aromatic surface the molecule needs, and they put its entire clearance in one enzyme’s hands. The consequences are practical: verapamil raises digoxin concentrations by 50 to 75 per cent, by inhibiting P-glycoprotein, raises statin exposure, and interacts with grapefruit juice. For a drug given to patients already taking several others, that profile does more clinical work than its potency.',
    },
    {
      id: 'isopropyl-group',
      label: 'The isopropyl group',
      roleType: 'CORE',
      smarts: '[CH3][CH]([CH3])[CX4]',
      question: 'Click the branched three-carbon group on the quaternary carbon.',
      hint: 'A –CH(CH₃)₂ next to the nitrile.',
      wrongClickNote: 'That is the isopropyl group on the quaternary carbon.',
      explanation:
        'Lipophilic bulk on the quaternary centre, which is also verapamil’s stereocentre. The (S)-enantiomer is substantially the more potent cardiac blocker, and the commercial drug is the racemate.',
      whyItMustBeThere:
        'It creates a genuine clinical oddity. Oral verapamil undergoes stereoselective first-pass metabolism that removes the active (S)-enantiomer preferentially, so an oral dose delivers relatively more of the weaker enantiomer than an intravenous dose does. Milligram for milligram, oral and intravenous verapamil are not the same drug — and the reason is this carbon.',
    },
  ],
  relatives: [
    {
      drugKey: 'diltiazem',
      name: 'Diltiazem (the intermediate one)',
      smiles: DILTIAZEM,
      changedSmarts: '[CH3][CX3](=O)[OX2][CX4]',
      whatChanged:
        'A benzothiazepine — a seven-membered ring containing sulfur and nitrogen — carrying an acetate ester and a methoxyphenyl, with a dimethylaminoethyl tail.',
      whatItBuys:
        'A position between verapamil and the dihydropyridines. Diltiazem slows the node less than verapamil and dilates vessels more, with less negative inotropy, so it is better tolerated in patients with marginal ventricular function. It is the drug whose L-type channel co-structure supplies the contacts in this lesson: its thiazepine sulfur sits 3.09 Å from a methionine and its ester oxygen 3.47 Å from a backbone carbonyl.',
    },
    {
      drugKey: 'amlodipine',
      name: 'Amlodipine (the dihydropyridine contrast)',
      smiles: AMLODIPINE,
      changedSmarts: '[NX3;H1]([CX3])[CX3]',
      whatChanged:
        'A completely different chemotype — a 1,4-dihydropyridine ring bearing two esters and a chlorophenyl — binding a different site on the same channel.',
      whatItBuys:
        'The comparison that makes the class name meaningful. Dihydropyridines bind a separate site in the channel and act almost entirely on vascular smooth muscle, so they dilate without slowing the node or weakening the ventricle. That is why they are safe with a beta-blocker and verapamil is not, and why only the non-dihydropyridines treat arrhythmia. One channel, two drug sites, two quite different clinical roles.',
    },
    {
      drugKey: 'ivabradine',
      name: 'Ivabradine (the same plan, a different channel)',
      smiles: IVABRADINE,
      changedSmarts: '[CH3][OX2]c',
      whatChanged:
        'Nothing in the scaffold, but everything in the target: a tertiary amine on a three-carbon tether between two dimethoxyaryl systems — verapamil’s architecture almost exactly — aimed at HCN4 instead.',
      whatItBuys:
        'A striking demonstration that architecture does not determine target. Both molecules are open-channel blockers built from a cation, a flexible linker and dimethoxyaryl groups; verapamil blocks L-type calcium channels and reduces contractility, while ivabradine blocks the pacemaker current and does not. Put them side by side and the shared plan is unmistakable — and so is the lesson that selectivity lives in details the gross architecture does not show.',
    },
  ],
  transferCheck: {
    drugKey: 'diltiazem',
    name: 'Diltiazem',
    smiles: DILTIAZEM,
    prompt:
      'Diltiazem shares no ring system with verapamil but blocks the same channel the same way. Click its basic nitrogen — the group doing verapamil’s job.',
    answerSmarts: '[NX3]([CH3])([CH3])[CX4]',
    explanation:
      'The dimethylamino nitrogen on the ethyl tail. Verapamil presents its cation on an open chain between two dimethoxyphenyl groups; diltiazem presents the same cation on a short tail hanging off a benzothiazepine. Both are protonated, both reach the inner pore from the cytoplasm, and both block preferentially when the channel is open. The ring systems are unrelated and the clinical profiles differ in degree — diltiazem is gentler on the node and on contractility — but the pharmacophore is one cation plus lipophilic bulk, and recognising that is enough to predict that both will slow AV conduction.',
    hint: 'A nitrogen bonded to two methyl groups and a CH₂, outside any ring. Not the nitrogen inside the seven-membered ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 6JPB: cryo-EM 2.9 A, rabbit (Oryctolagus cuniculus) Cav1.1 with diltiazem (component C9F). The 2 quoted values reproduce to 0.01 A. Earlier note retained: The only L-type channel co-structure used is PDB 6JPB, which is RABBIT Cav1.1 (the skeletal-muscle alpha-1S isoform) with diltiazem bound — NOT human Cav1.2, the cardiac and vascular isoform these drugs act on clinically. Residue numbers (Met1057, Thr1012, Phe1013, Ala1320, Tyr1365, Phe1376) are that deposition’s numbering and do not transfer to Cav1.2 without an alignment, which was not performed.',
    'Checked 2026-12-15: a verapamil-bound calcium channel structure exists (PDB 6JPA, rabbit Cav1.1); the earlier statement that a search returned nothing was wrong. It was not used here, so the verapamil statements remain inference from the diltiazem structure and from standard open-channel-block pharmacology, and the nitrile is still discussed without an assigned partner.',
    'Diltiazem ligand atoms were assigned from connectivity in the deposited coordinates; the contacts quoted are to its thiazepine sulfur and an ester oxygen.',
    'Use-dependent open-channel block, and the argument that it concentrates the effect in rapidly firing nodal tissue, is standard electrophysiology stated without a cited source.',
    'Checked 2026-12-16: PARTIAL, with CORRECTIONS, against the verapamil hydrochloride FDA label (openFDA, 2024). CORRECTED: the label gives bioavailability of 20% to 35% because of first-pass biotransformation (lesson said about 20), and says chronic verapamil can raise serum digoxin by 50% to 75% during the first week (lesson said roughly doubled). NOT FOUND in the label text retrieved: that the digoxin rise is specifically due to P-glycoprotein inhibition, and CYP3A4 inhibition by verapamil; both remain mechanism statements without a label citation here.',
    'The stereoselective first-pass metabolism claim — that oral dosing delivers relatively less of the more active (S)-enantiomer than intravenous dosing — is standard teaching and is a genuinely useful clinical point, but it was not verified here, and the flat SMILES cannot show the stereocentre it depends on.',
    'Checked 2026-12-16: PARTIAL, with a correction. RCSB 6JP5 is cryo-EM 2.9 A rabbit Cav1.1 with NIFEDIPINE (component C5U), and 8WE8 is human Cav1.2 with amlodipine, so dihydropyridine co-structures do exist; the claim that the lesson itself examined none stands, and the standard pharmacology (distinct DHP site) is not re-checked. Earlier note retained: That dihydropyridines occupy a distinct site on the same channel is standard pharmacology; no dihydropyridine co-structure was examined in this lesson. Checked 2026-12-15: a nifedipine-bound Cav1.1 structure exists (PDB 6JP5); it was not examined in this lesson.',
    'The architectural parallel with ivabradine is a structural observation from the two SMILES, offered as a teaching comparison rather than as a claim about shared binding.',
    'Checked 2026-12-16: VERIFIED against PubChem: verapamil CID 2520 has 1 undefined stereocentre (racemate); diltiazem CID 39186 has 2 defined stereocentres (single stereoisomer). Earlier note retained: Verapamil and diltiazem each have stereocentres the flat SMILES does not carry; diltiazem is a single stereoisomer clinically and verapamil a racemate.',
  ],
  alsoSee: ['dhp_ccbs', 'if_channel_blockers'],
};
