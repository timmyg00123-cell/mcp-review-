import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const FLECAINIDE = 'C1CCNC(C1)CNC(=O)C2=C(C=CC(=C2)OCC(F)(F)F)OCC(F)(F)F';
const PROPAFENONE = 'CCCNCC(COC1=CC=CC=C1C(=O)CCC2=CC=CC=C2)O';
const LIDOCAINE = 'CCN(CC)CC(=O)NC1=C(C=CC=C1C)C';

export const CLASS_IC_ANTIARRHYTHMICS_LESSON: ClassLesson = {
  classId: 'class_ic_antiarrhythmics',
  title: 'Class Ic Antiarrhythmics',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The same inner-pore local anaesthetic site on Nav1.5 (UniProt Q14524). The only flecainide co-structure available is with a BACTERIAL sodium channel, so the residue numbers in this lesson belong to that homologue and not to the human channel.',
    intendedEffect:
      'Block sodium channels with the slowest dissociation of any class — tens of seconds, so block does not recover between beats at any heart rate. Conduction velocity falls everywhere, the QRS widens, and repolarisation is left largely alone. Pure, profound, rate-independent conduction slowing.',
    problemSolved:
      'Rhythm control in atrial fibrillation and flutter in patients with structurally normal hearts, including as a single oral dose taken at onset. The boundary is absolute and defined by one trial: in CAST, flecainide given after myocardial infarction increased mortality, so these drugs are contraindicated wherever there is structural heart disease or ischaemia.',
  },
  prototype: {
    drugKey: 'flecainide',
    name: 'Flecainide',
    smiles: FLECAINIDE,
    cid: 3356,
    pharmacophoreSummary:
      'A benzamide carrying two 2,2,2-trifluoroethoxy groups, linked to a piperidine through a methylene. The familiar cation-plus-aryl plan again, but the aryl is loaded with six fluorines — making it the most lipophilic and slowest-dissociating member of the class I family.',
  },
  pieces: [
    {
      id: 'piperidine-nitrogen',
      label: 'The piperidine nitrogen (the cation, in a ring)',
      roleType: 'PD',
      smarts: '[NX3;H1]([CX4])[CX4]',
      question:
        'Click the basic nitrogen. It carries one hydrogen and sits inside the saturated six-membered ring.',
      hint: 'Two nitrogens: one is an amide N–H joined to a carbonyl, the other is in the saturated ring.',
      wrongClickNote: 'That is the piperidine nitrogen, the protonatable centre.',
      explanation:
        'A secondary amine in a ring, strongly basic and almost entirely protonated at physiological pH — flecainide’s pKa is around 9.3, so unlike lidocaine there is very little neutral drug at any time.',
      whyItMustBeThere:
        'The high pKa is half of why this drug is so slow. Access to the pore requires the neutral species, and there is little of it, so equilibration is slow in both directions; once inside, an almost fully charged molecule leaves reluctantly. Where lidocaine’s near-neutral pKa buys fast on and fast off, flecainide’s buys the opposite — and the clinical profile follows directly.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'The inner-pore local anaesthetic cavity. In the bacterial sodium channel structure with flecainide bound, the ligand sits against Met1174, Thr1175, Met1209 and Thr2175, with a backbone contact at 3.25 Å.',
        theory:
          'Residence time in a pore blocker is set by two things: how much buried surface has to be desolvated to leave, and how much of the drug can exist in the membrane-permeant neutral form. Flecainide maximises the first and minimises the second, which is why it is the slowest blocker in the class and why its effects are rate-independent.',
        keyNumber: 'A flecainide nitrogen to a threonine backbone carbonyl 3.25 Å (PDB 6MVX, a bacterial sodium channel).',
        breaksIf: 'The ring nitrogen is acylated, removing the charge; the molecule then has affinity but no use-dependence.',
      },
    },
    {
      id: 'benzamide-linkage',
      label: 'The benzamide',
      roleType: 'PD',
      smarts: '[NX3;H1][CX3]=O',
      question: 'Click the amide joining the aromatic ring to the piperidinylmethyl group.',
      hint: 'A C=O with an N–H, between the benzene ring and the CH₂.',
      wrongClickNote: 'That is the benzamide linkage.',
      explanation:
        'A rigid, planar, hydrolysis-resistant connector that holds the cation at a fixed distance from the aryl system — the same role procainamide’s amide plays, on a differently substituted ring.',
      whyItMustBeThere:
        'Flecainide is metabolised by CYP2D6, and this amide is not the soft spot — the trifluoroethoxy groups protect the ring, so the molecule is unusually stable. That stability gives a half-life of 12 to 27 hours, and in a CYP2D6 poor metaboliser it is longer still, which matters for a drug whose toxicity is proarrhythmia.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Backbone atoms of the pore lining; in the bacterial homologue a threonine backbone carbonyl at 3.25 Å.',
        theory:
          'A planar amide between two pharmacophores restricts rotation and so reduces the entropy lost on binding. In a class defined by slow dissociation, every element of rigidity contributes, because a rigid ligand in a snug cavity has fewer routes out.',
        breaksIf: 'The amide is N-methylated or reduced, freeing rotation and shortening residence time.',
      },
    },
    {
      id: 'trifluoroethoxy-pair',
      label: 'The two trifluoroethoxy groups (the six fluorines)',
      roleType: 'PK',
      smarts: '[F][CX4]([F])([F])[CH2][OX2]c',
      question:
        'Click the two fluorinated side chains. Between them they carry six of the molecule’s forty heavy atoms, and they explain both its stability and its danger.',
      hint: 'Two –OCH₂CF₃ groups on the benzene ring.',
      wrongClickNote: 'Those are the two 2,2,2-trifluoroethoxy groups.',
      explanation:
        'Fluorine blocks oxidative metabolism at the carbons it occupies and raises lipophilicity sharply. In the bacterial channel structure one of these fluorines contacts a threonine hydroxyl at 3.05 Å, so they fill the cavity as well as protecting the molecule.',
      whyItMustBeThere:
        'They are the reason flecainide is as slow and as long-lived as it is — and therefore the reason it kills people with ischaemic hearts. Profound, rate-independent conduction slowing is harmless in a normal ventricle and arrhythmogenic in a scarred one, because slow conduction through surviving tissue is exactly what sustains re-entry. The fluorines did their job too well; CAST is the consequence.',
    },
  ],
  relatives: [
    {
      drugKey: 'propafenone',
      name: 'Propafenone (class Ic with a beta-blocker attached)',
      smiles: PROPAFENONE,
      changedSmarts: '[OX2H][CX4]',
      whatChanged:
        'An aryloxypropanolamine — the ArO–CH₂–CH(OH)–CH₂–NH–R motif of the beta-blockers — attached to a propiophenone instead of flecainide’s fluorinated benzamide.',
      whatItBuys:
        'Two drugs in one molecule. The class Ic sodium-channel block is flecainide-like, but the side chain you just clicked is the beta-blocker pharmacophore, so propafenone is also a non-selective beta-antagonist. That makes it useful where some rate control is wanted alongside rhythm control, and it makes it contraindicated in asthma. It is also CYP2D6-dependent, so poor metabolisers get much higher exposure and more beta-blockade.',
    },
    {
      drugKey: 'lidocaine',
      name: 'Lidocaine (the other end of the spectrum)',
      smiles: LIDOCAINE,
      changedSmarts: '[CH3]c',
      whatChanged:
        'A fraction of the size, with no fluorine, a near-neutral pKa and a small aromatic ring.',
      whatItBuys:
        'The comparison that makes the class system intelligible. Lidocaine dissociates in milliseconds and is safe in ischaemia; flecainide dissociates in tens of seconds and is lethal in ischaemia. Both block the same site by the same mechanism with the same two-part pharmacophore. Everything that separates them clinically is bulk, lipophilicity and pKa — and nothing about the mechanism itself.',
    },
  ],
  transferCheck: {
    drugKey: 'propafenone',
    name: 'Propafenone',
    smiles: PROPAFENONE,
    prompt:
      'Propafenone blocks sodium channels like flecainide, but it also does something flecainide does not. Click the feature that gives it that second action.',
    answerSmarts: '[OX2H][CX4]',
    explanation:
      'The secondary alcohol of the aryloxypropanolamine side chain — ArO–CH₂–CH(OH)–CH₂–NH–R. That is the beta-blocker pharmacophore, the same arrangement found in propranolol and metoprolol, and it makes propafenone a non-selective beta-antagonist as well as a class Ic agent. The consequences follow at once: contraindicated in asthma, more bradycardia than flecainide, and CYP2D6 poor metabolisers get far more beta-blockade than intended. One molecule carrying two complete pharmacophores is unusual, and spotting the second is the exercise.',
    hint: 'An –OH on a saturated carbon, in the chain between an aryl ether and a secondary amine.',
  },
  flaggedClaims: [
    'The only flecainide co-structure located is PDB 6MVX, which is a BACTERIAL sodium channel (ion transport domain protein from Aliarcobacter butzleri), NOT human Nav1.5. Residue numbers quoted (Met1174, Thr1175, Met1209, Thr2175, Thr2206) are that deposition’s numbering across a homotetramer, where the ligand in one chain contacts neighbouring chains; they do not transfer to Nav1.5 and no alignment was attempted. The transfer of the binding site itself rests on the standard view that the local anaesthetic site is conserved across the family.',
    'No human cardiac channel structure with flecainide or propafenone was located.',
    'Flecainide pKa about 9.3, half-life 12-27 hours, and CYP2D6 dependence come from the existing module data and were not re-verified against the label.',
    'The claim that slow, rate-independent block arises specifically from high pKa plus high lipophilicity is standard medicinal-chemistry reasoning rather than a measured structure-kinetics relationship.',
    'Checked 2026-12-15: the CAST excess mortality is confirmed (Echt 1991, PMID 1900101; flecainide boxed warning). The re-entry explanation has experimental support: in dogs with 72-hour-old infarcts flecainide caused ventricular tachycardia in 79% vs 31% of healthy dogs, with re-entry in 9 of 11 mapped animals and slowed conduction (Ranger and Nattel 1995, PMID 7648679). That is animal data, not CAST itself.',
    'That propafenone contains the beta-blocker aryloxypropanolamine pharmacophore is a structural observation confirmed here by SMARTS; the resulting non-selective beta-blockade and its clinical consequences are from the module data.',
    'Flecainide and propafenone each have a stereocentre that the flat SMILES does not carry, and both are used as racemates. For propafenone the enantiomers differ in beta-blocking potency, which the depiction cannot show.',
  ],
  alsoSee: ['class_ib_antiarrhythmics', 'beta_blockers'],
};
