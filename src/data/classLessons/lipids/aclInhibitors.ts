import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const BEMPEDOIC_ACID = 'CC(C)(CCCCCC(CCCCCC(C)(C)C(=O)O)O)C(=O)O';
const GEMFIBROZIL = 'CC1=CC(=C(C=C1)C)OCCCC(C)(C)C(=O)O';
const ATORVASTATIN =
  'CC(C)C1=C(C(=C(N1CCC(CC(CC(=O)O)O)O)C2=CC=C(C=C2)F)C3=CC=CC=C3)C(=O)NC4=CC=CC=C4';

export const ACL_INHIBITORS_LESSON: ClassLesson = {
  classId: 'acl_inhibitors',
  title: 'ATP-Citrate Lyase Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'ATP-citrate lyase, the enzyme that converts citrate to acetyl-CoA and so supplies the carbon for cholesterol and fatty-acid synthesis — two steps UPSTREAM of HMG-CoA reductase. The active drug is the coenzyme A thioester of bempedoic acid, not the acid itself. No co-structure of either with the enzyme was located.',
    intendedEffect:
      'Starve cholesterol synthesis of acetyl-CoA. The downstream consequence is the same as a statin\u2019s: hepatic sterol falls, SREBP-2 is activated, the LDL receptor is up-regulated and plasma LDL drops, by about 20 per cent as monotherapy.',
    problemSolved:
      'LDL reduction in statin intolerance. The design solves a specific clinical problem rather than a chemical one: because activation requires an enzyme that liver has and skeletal muscle does not, the drug acts in hepatocytes and not in myocytes — so it does not cause the muscle symptoms that made the patient statin-intolerant in the first place.',
  },
  prototype: {
    drugKey: 'bempedoicacid',
    name: 'Bempedoic acid',
    smiles: BEMPEDOIC_ACID,
    cid: 10472693,
    pharmacophoreSummary:
      'A long dicarboxylic acid, symmetrical about a central hydroxyl, with a gem-dimethyl group alpha to each acid. Read it as two fatty acids joined tail to tail — and note the gem-dimethyls, which are the same beta-oxidation block the fibrates use.',
  },
  pieces: [
    {
      id: 'carboxylic-acids',
      label: 'The two carboxylic acids (one gets activated)',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question:
        'This drug is inactive until an enzyme attaches coenzyme A to it. Click the groups that can accept it.',
      hint: 'The –COOH groups at each end of the long chain; there are two.',
      wrongClickNote: 'Those are the two carboxylic acids — the sites of CoA activation.',
      explanation:
        'Very-long-chain acyl-CoA synthetase 1 (ACSVL1, also called SLC27A2) converts one of these acids to its CoA thioester, and that thioester is what inhibits ATP-citrate lyase. The free acid is essentially inactive.',
      whyItMustBeThere:
        'The activating enzyme is the whole design. ACSVL1 is expressed in liver and not in skeletal muscle, so the active species is generated only where it is wanted. A statin, by contrast, inhibits the enzyme everywhere it reaches. Tissue selectivity achieved by requiring tissue-specific activation, rather than by tissue-specific distribution, is the idea worth taking from this class.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'ATP-citrate lyase, as the CoA thioester. No residue is named: no co-structure of bempedoyl-CoA with the enzyme was located.',
        theory:
          'A prodrug activated by an enzyme with a restricted expression pattern gives selectivity that binding affinity cannot. The requirement is that the activating enzyme be absent from the tissue where toxicity arises — which is precisely the relationship between ACSVL1, liver and muscle.',
        breaksIf:
          'The acid is esterified, or ACSVL1 activity is absent — the drug is then never converted to the inhibitor.',
      },
    },
    {
      id: 'gem-dimethyls',
      label: 'The gem-dimethyl groups (the fibrate trick, twice)',
      roleType: 'PD',
      smarts: '[CH3][CX4]([CH3])([CX4])[CX3]',
      question:
        'Click the paired methyl groups next to each acid, and compare with the fibrate lesson.',
      hint: 'Two methyls on the carbon adjacent to each –COOH, at both ends.',
      wrongClickNote: 'Those are the gem-dimethyl groups alpha to each carboxylic acid.',
      explanation:
        'Beta-oxidation needs hydrogens on the alpha carbon. Two methyls there remove them, so the molecule cannot be degraded by the pathway that handles ordinary fatty acids — exactly the device gemfibrozil and fenofibrate use.',
      whyItMustBeThere:
        'A long-chain dicarboxylic acid that was not blocked would simply be burned as fuel. Blocking both ends is necessary because the molecule is symmetrical and either end could be attacked. It is also why bempedoic acid has a half-life of about 21 hours and is dosed once daily.',
      bindingTheory: {
        interactionType: 'steric-mimic',
        partner: 'Not a specific contact — the groups block metabolism.',
        theory:
          'When two unrelated drug classes aimed at different targets both place gem-dimethyl groups alpha to a carboxylic acid, the motif is about survival rather than binding. Recognising it tells you the molecule is a fatty-acid mimic that had to be protected from beta-oxidation, whatever its target turns out to be.',
        breaksIf: 'Either pair is removed, restoring beta-oxidation at that end.',
      },
    },
    {
      id: 'central-hydroxyl',
      label: 'The central hydroxyl',
      roleType: 'PD',
      smarts: '[OX2H][CX4H1]',
      question: 'Click the single hydroxyl in the middle of the chain.',
      hint: 'An –OH on a CH carbon, roughly halfway along.',
      wrongClickNote: 'That is the central hydroxyl.',
      explanation:
        'It sits at the midpoint of the chain, between two identical arms, so the molecule has no stereocentre.',
      whyItMustBeThere:
        'It supplies a polar group in the middle of an otherwise purely hydrocarbon span, and it is the point of symmetry that makes the two halves equivalent. That symmetry is why either carboxylate can be activated — a structurally elegant redundancy, and the reason both ends needed the gem-dimethyl block.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Not asserted — no co-structure.',
        theory:
          'A single hydroxyl in the middle of a long chain usually marks where the molecule bends or where a polar contact is needed in an otherwise lipophilic channel. Without a structure, which of those applies here cannot be said.',
        breaksIf: 'The hydroxyl is removed or oxidised to a ketone.',
      },
    },
  ],
  relatives: [
    {
      drugKey: 'gemfibrozil',
      name: 'Gemfibrozil (the same protective motif)',
      smiles: GEMFIBROZIL,
      changedSmarts: '[CH3][CX4]([CH3])([CX3])',
      whatChanged:
        'A single carboxylic acid on a gem-dimethyl carbon, with an aromatic tail instead of a second acid — and a nuclear receptor rather than an enzyme as the target.',
      whatItBuys:
        'The structural generalisation. Both molecules are fatty-acid mimics with blocked alpha carbons; one activates PPARα and one inhibits ATP-citrate lyase after CoA activation. The gem-dimethyl group says nothing about the target and everything about how the molecule survives long enough to reach it.',
    },
    {
      drugKey: 'atorvastatin',
      name: 'Atorvastatin (the step downstream)',
      smiles: ATORVASTATIN,
      changedSmarts: '[OX2H][CX4][CH2][CX4][OX2H]',
      whatChanged:
        'An inhibitor of HMG-CoA reductase, two enzymatic steps below ATP-citrate lyase in the same pathway.',
      whatItBuys:
        'The comparison that explains why bempedoic acid exists. Both drugs reduce hepatic sterol and up-regulate the LDL receptor, and their LDL reductions are additive, so they combine rationally. The difference is where the drug is active: a statin inhibits its enzyme in any tissue it enters, including muscle, while bempedoic acid must be activated by an enzyme muscle lacks. The target is upstream; the selectivity is in the activation.',
    },
  ],
  transferCheck: {
    drugKey: 'gemfibrozil',
    name: 'Gemfibrozil',
    smiles: GEMFIBROZIL,
    prompt:
      'Gemfibrozil and bempedoic acid act on completely different targets. Click the feature they both carry, and for the same reason.',
    answerSmarts: '[CH3][CX4]([CH3])([CX3])',
    explanation:
      'The gem-dimethyl group alpha to the carboxylic acid. Both drugs are fatty-acid mimics, and an unmodified fatty-acid mimic is beta-oxidised as fuel before it can act — beta-oxidation needs hydrogens on the alpha carbon, and two methyls remove them. Gemfibrozil activates PPARα; bempedoic acid is converted to a CoA thioester that inhibits ATP-citrate lyase. Same protective device, unrelated targets. When you see this motif, infer that the molecule had to survive fatty-acid catabolism, and look elsewhere for what it binds.',
    hint: 'Two methyl groups on the carbon directly attached to the –COOH.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED. RCSB search (2026-12-16): the chemical component bempedoic acid (A1JTY) occurs only in 9T5S, \'human PPARalpha in complex with PGC-1alpha peptide\', not ATP-citrate lyase; \'ETC-1002\' and \'bempedoyl\' return nothing. UniProt P53396 (ACLY) lists 36 PDB entries, none with a bempedoic acid component. Earlier note retained: NO residue is named and NO co-structure of bempedoic acid or its CoA thioester with ATP-citrate lyase was located. A PDB chemical-dictionary search did return a bempedoic acid component (A1JTY), but the entry containing it (9T5S) is a PPARα complex, not ATP-citrate lyase — an interesting off-target observation that this lesson deliberately does not build on, since the clinical mechanism is ACL inhibition.',
    'The ACSVL1 (SLC27A2) activation requirement, and its absence from skeletal muscle as the basis for the lack of myopathy, is the standard account of this drug and the reason it was developed; it was not verified against primary literature here.',
    'That the CoA thioester rather than the free acid is the inhibitor is standard and is the stated mechanism, not verified here.',
    'Checked 2026-12-16: CORRECTED against the NEXLETOL/NEXLIZET FDA label (openFDA, 2026). Half-life: the label gives 21 +/- 11 hours at steady state (lesson said around 19; now says about 21). LDL-C: the label\'s cardiovascular outcomes trial (Trial 4, mostly patients not on a statin) reports a placebo-corrected LDL-C difference of -20% (95% CI -21%, -19%) at month 6; the lesson\'s 18 per cent monotherapy figure is replaced by about 20 per cent. The label figures are placebo-adjusted trial means, not a universal monotherapy effect.',
    'Checked 2026-12-16: VERIFIED against the NEXLIZET FDA label (openFDA, 2026): section 5.1 hyperuricemia (bempedoic acid inhibits renal tubular OAT2; gout 1.5% vs 0.4% placebo in the primary hypercholesterolemia trials, 3.2% vs 2.2% in the cardiovascular outcomes trial) and section 5.2 tendon rupture. Not discussed in the pieces because no structural feature explains them.',
    'The claim that either carboxylate can be activated because the molecule is symmetrical is structural reasoning from the SMILES, not a verified enzymological result.',
    'Checked 2026-12-15: PubChem lists no stereocentre for bempedoic acid (CID 10472693): the carbon bearing the hydroxyl has two identical six-carbon arms, so the molecule is achiral. The earlier statement of one stereocentre and a racemate was wrong.',
  ],
  alsoSee: ['fibrates', 'statins'],
};
