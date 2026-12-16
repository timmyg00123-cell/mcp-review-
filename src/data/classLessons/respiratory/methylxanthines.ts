import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const THEOPHYLLINE = 'CN1C2=C(C(=O)N(C1=O)C)NC=N2';
const CAFFEINE = 'CN1C=NC2=C1C(=O)N(C(=O)N2C)C';
const ROFLUMILAST = 'C1CC1COC2=C(C=CC(=C2)C(=O)NC3=C(C=NC=C3Cl)Cl)OC(F)F';
const ADENOSINE = 'C1=NC(=C2C(=N1)N(C=N2)C3C(C(C(O3)CO)O)O)N';

export const METHYLXANTHINES_LESSON: ClassLesson = {
  classId: 'methylxanthines',
  title: 'Methylxanthines',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Two targets at once, and the honest answer is that the relative contribution is unsettled. Theophylline is a non-selective phosphodiesterase inhibitor, raising cyclic AMP, and an adenosine receptor antagonist — and at the low concentrations now used it may act mainly by recruiting histone deacetylase 2 to restore corticosteroid sensitivity. No co-structure was used here.',
    intendedEffect:
      'Bronchodilatation through raised cyclic AMP, plus respiratory stimulation and diaphragmatic effects through adenosine antagonism. At the sub-bronchodilator doses used in COPD the intent is anti-inflammatory rather than bronchodilator, which is a different drug in all but name.',
    problemSolved:
      'Very little in current practice, and the reason is the therapeutic index. Theophylline has a narrow window, saturable hepatic metabolism, and a long list of interactions, so it has been displaced by inhaled agents — but it remains in the curriculum as the clearest example of a drug whose pharmacokinetics, not its pharmacology, ended it.',
  },
  prototype: {
    drugKey: 'theophylline',
    name: 'Theophylline',
    smiles: THEOPHYLLINE,
    cid: 2153,
    pharmacophoreSummary:
      'A xanthine — a purine with two carbonyls — bearing methyls on both ring nitrogens of the pyrimidine portion and a free N–H on the imidazole. Set it beside adenosine and the family resemblance is the point: this is a purine, and that is why it blocks purine receptors.',
  },
  pieces: [
    {
      id: 'purine-nh',
      label: 'The free imidazole N–H',
      roleType: 'PD',
      smarts: '[nX3;H1]',
      question:
        'Theophylline and caffeine differ at one position. Click the ring nitrogen that still carries a hydrogen.',
      hint: 'The nitrogen in the five-membered ring with an H on it.',
      wrongClickNote: 'That is the free N–H of the imidazole ring — position 7.',
      explanation:
        'Caffeine is 1,3,7-trimethylxanthine and theophylline is 1,3-dimethylxanthine: the single difference is whether this nitrogen carries a methyl. That one methyl shifts the balance between bronchodilator and central-stimulant activity.',
      whyItMustBeThere:
        'It is the most economical structure-activity comparison available in pharmacology. Two molecules found in tea and coffee, differing by one methyl group, with theophylline the better bronchodilator and caffeine the better central stimulant — and caffeine is itself used in neonatal apnoea for exactly the adenosine antagonism this ring system provides.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner:
          'The adenosine A1 and A2A receptor binding sites, and the phosphodiesterase catalytic site. No residue is named: no methylxanthine co-structure was used here.',
        theory:
          'A purine-binding site recognises the purine hydrogen-bonding pattern, so a xanthine is recognised by anything that handles adenine — which is why methylxanthines are promiscuous across adenosine receptors and phosphodiesterases at once. The breadth is structural, not accidental.',
        breaksIf:
          'The nitrogen is methylated, giving caffeine — still active, with a different balance of effects.',
      },
    },
    {
      id: 'xanthine-carbonyls',
      label: 'The two ring carbonyls',
      roleType: 'PD',
      smarts: 'O=c',
      question: 'Click the two C=O groups built into the six-membered ring.',
      hint: 'Two carbonyl oxygens on the pyrimidine ring.',
      wrongClickNote: 'Those are the 2- and 6-carbonyls of the xanthine.',
      explanation:
        'They make a xanthine out of a purine, and they are the hydrogen-bond acceptors that distinguish this scaffold from adenosine’s 6-amino group. That difference is what makes theophylline an adenosine antagonist rather than an agonist.',
      whyItMustBeThere:
        'Swap adenosine’s amino group for carbonyls and you get a molecule that occupies the receptor and cannot activate it. It is the same logic as the P2Y12 lesson: keep the purine recognition, spoil the activating chemistry. Here the spoiling is done by changing hydrogen-bond donors into acceptors.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Not asserted — no co-structure. The carbonyls are discussed as the feature distinguishing xanthine from adenine.',
        theory:
          'Reversing the hydrogen-bonding polarity at a recognition position is a general route from agonist to antagonist in nucleoside pharmacology. The ligand still docks and the induced fit does not follow.',
        breaksIf: 'The carbonyls are reduced or replaced by amines, moving back toward adenosine.',
      },
    },
    {
      id: 'n-methyls',
      label: 'The 1,3-dimethyl groups',
      roleType: 'PK',
      smarts: '[CH3][nX3]',
      question:
        'Click the two methyls on the six-membered ring nitrogens — the groups that make theophylline a drug rather than a metabolite.',
      hint: 'Methyl groups attached to ring nitrogens of the six-membered ring.',
      wrongClickNote: 'Those are the 1- and 3-methyl groups.',
      explanation:
        'Xanthine itself is an endogenous purine catabolite on the way to urate. Methylating two nitrogens blocks xanthine oxidase and gives a molecule that is instead demethylated and oxidised by CYP1A2.',
      whyItMustBeThere:
        'They create the pharmacokinetic problem that defines the class. CYP1A2 is inducible by smoking and inhibited by ciprofloxacin, erythromycin and fluvoxamine; clearance also falls in heart failure and liver disease and rises in children. With a therapeutic range of roughly 10 to 20 mg/L and toxicity — arrhythmia and seizures — beginning just above it, every one of those variables matters. Theophylline is the standard example of a drug requiring plasma monitoring.',
    },
  ],
  relatives: [
    {
      drugKey: 'caffeine',
      name: 'Caffeine (one methyl away)',
      smiles: CAFFEINE,
      changedSmarts: '[CH3][nX3]',
      whatChanged: 'A methyl added to the imidazole nitrogen — 1,3,7-trimethylxanthine rather than 1,3-dimethylxanthine.',
      whatItBuys:
        'A shift from bronchodilator toward central stimulant, and a genuine clinical niche: caffeine citrate is the treatment of choice for apnoea of prematurity, where adenosine antagonism in the respiratory centre is exactly what is wanted. It also has a wider therapeutic index than theophylline, which is why it is the one methylxanthine still routinely used in that setting.',
    },
    {
      drugKey: 'roflumilast',
      name: 'Roflumilast (the selective descendant)',
      smiles: ROFLUMILAST,
      changedSmarts: '[F][CX4H1]([F])[OX2]c',
      whatChanged:
        'Not a purine at all — a dichloropyridinyl benzamide designed for PDE4 specifically, with no adenosine receptor activity.',
      whatItBuys:
        'The lesson in what was wrong with theophylline. Roflumilast isolates one of theophylline’s two mechanisms and leaves the other behind, giving an anti-inflammatory effect in COPD without the arrhythmia and seizure risk. Selectivity converted an unusable mechanism into a usable drug — though at the cost of nausea, weight loss and psychiatric effects that are themselves on-target.',
    },
    {
      drugKey: 'adenosine',
      name: 'Adenosine (the ligand being blocked)',
      smiles: ADENOSINE,
      changedSmarts: '[NX3;H2]c',
      whatChanged:
        'The natural purine nucleoside: a 6-amino group where theophylline has carbonyls, plus a ribose theophylline lacks entirely.',
      whatItBuys:
        'The structural explanation for the whole class. Theophylline is a purine with the amino group replaced by carbonyls and the ribose deleted — enough resemblance to occupy adenosine receptors, not enough to activate them. It also explains a clinical interaction worth knowing: theophylline antagonises adenosine given for supraventricular tachycardia, so that dose may need to be higher.',
    },
  ],
  transferCheck: {
    drugKey: 'caffeine',
    name: 'Caffeine',
    smiles: CAFFEINE,
    prompt:
      'Caffeine and theophylline differ by a single atom-group. Click all the N-methyls on caffeine and count them.',
    answerSmarts: '[CH3][nX3]',
    explanation:
      'Three, where theophylline has two. Caffeine is 1,3,7-trimethylxanthine and theophylline 1,3-dimethylxanthine, and the extra methyl on the imidazole nitrogen is the entire structural difference between them. Theophylline is the better bronchodilator; caffeine the better respiratory-centre stimulant, which is why caffeine citrate treats apnoea of prematurity. Two molecules you can buy in a supermarket, one methyl group apart, with distinct clinical uses — and both limited by the same narrow therapeutic index inherent in blocking adenosine receptors everywhere.',
    hint: 'Methyl groups attached to ring nitrogens. Count them before answering.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED. The RCSB chemical component for theophylline is TEP (name search returns it); no adenosine-receptor or phosphodiesterase complex with a methylxanthine was measured for this lesson. Earlier note retained: NO residue is named and NO co-structure was used. The theophylline PDB component (TEP) exists in several entries but none was examined, and no adenosine receptor or phosphodiesterase complex with a methylxanthine was measured for this lesson.',
    'The relative contribution of phosphodiesterase inhibition, adenosine receptor antagonism and HDAC2 recruitment to theophylline\u2019s clinical effect is genuinely unsettled, and the lesson says so rather than picking one.',
    'Checked 2026-12-16: PARTIAL against the theophylline FDA label (openFDA, 2025). VERIFIED: serum concentration range 10-20 mcg/mL (= mg/L) is the working range, though the label says 10 to 15 mcg/mL gives most of the benefit; non-linear (saturable) pharmacokinetics at higher concentrations; smoking increases clearance (about 50% in young smokers, 80% in elderly smokers). NOT FOUND in the retrieved label text: the ciprofloxacin, erythromycin and fluvoxamine CYP1A2 interaction examples (they were in a table not matched by the search).',
    'That caffeine is the better central stimulant and theophylline the better bronchodilator is standard teaching; no comparative potency data were checked.',
    'Caffeine citrate for apnoea of prematurity, and the theophylline-adenosine interaction in supraventricular tachycardia, are standard clinical facts stated without cited sources.',
    'The claim that replacing adenine\u2019s 6-amino with carbonyls converts an agonist scaffold into an antagonist is structural reasoning by analogy, not a verified binding result.',
    'Checked 2026-12-16: VERIFIED against PubChem: caffeine CID 2519 (C8H10N4O2) and adenosine CID 60961 (C10H13N5O4) are as cited. Earlier note retained: The caffeine and adenosine SMILES were written from the standard structures and then confirmed against PubChem CID 2519 and CID 60961 respectively; both match the connectivity records exactly.',
    'Checked 2026-12-16: VERIFIED against PubChem: caffeine and theophylline (CID 2153) have 0 stereocentres; adenosine has 4 defined stereocentres. Earlier note retained: None of the methylxanthines has a stereocentre, so the flat depiction loses nothing. Adenosine does, and its ribose stereochemistry is not shown.',
  ],
  alsoSee: ['pde4_inhibitors', 'beta2_agonists'],
};
