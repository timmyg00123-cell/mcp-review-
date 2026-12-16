import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const MONTELUKAST =
  'CC(C)(C1=CC=CC=C1CCC(C2=CC=CC(=C2)C=CC3=NC4=C(C=CC(=C4)Cl)C=C3)SCC5(CC5)CC(=O)O)O';
const ZAFIRLUKAST =
  'CC1=CC=CC=C1S(=O)(=O)NC(=O)C2=CC(=C(C=C2)CC3=CN(C4=C3C=C(C=C4)NC(=O)OC5CCCC5)C)OC';
const ZILEUTON = 'CC(C1=CC2=CC=CC=C2S1)N(C(=O)N)O';

export const LEUKOTRIENE_RECEPTOR_ANTAGONISTS_LESSON: ClassLesson = {
  classId: 'leukotriene_receptor_antagonists',
  title: 'Leukotriene Receptor Antagonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The CysLT1 receptor, a Gq-coupled GPCR for leukotrienes D4, C4 and E4 on airway smooth muscle, eosinophils and mast cells. CysLT1 structures exist with the related antagonists pranlukast and zafirlukast, but none with montelukast, so this lesson names no residue.',
    intendedEffect:
      'Block the cysteinyl leukotrienes at the receptor. Bronchoconstriction, mucus hypersecretion, vascular leak and eosinophil recruitment are all reduced — and because the leukotriene pathway runs in parallel with the pathways corticosteroids suppress, the effects add.',
    problemSolved:
      'Mild persistent asthma, exercise-induced bronchoconstriction, aspirin-exacerbated respiratory disease, and allergic rhinitis. Oral once-daily dosing in a condition otherwise treated by inhaler is the practical appeal, particularly in children. The neuropsychiatric boxed warning is the counterweight and has narrowed its use.',
  },
  prototype: {
    drugKey: 'montelukast',
    name: 'Montelukast',
    smiles: MONTELUKAST,
    cid: 5281040,
    pharmacophoreSummary:
      'A chloroquinoline joined by a styryl link to a central phenyl, with a thioether arm to a cyclopropylacetic acid and a tertiary alcohol on a second arm. Read it as a leukotriene mimic: an acid where the leukotriene has one, a sulfur where the cysteine was, and a long lipophilic body for the fatty-acid chain.',
  },
  pieces: [
    {
      id: 'carboxylic-acid',
      label: 'The carboxylic acid (the leukotriene’s acid)',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question:
        'The cysteinyl leukotrienes are fatty acids with a peptide attached. Click the group that copies their acid head.',
      hint: 'The –COOH at the end of the arm beyond the three-membered ring.',
      wrongClickNote: 'That is the carboxylic acid on the cyclopropylacetic arm.',
      explanation:
        'Ionised at physiological pH, it occupies the position the leukotriene C1 carboxylate would occupy. Every drug in this class is an acid, and every one is highly protein-bound as a result — montelukast is over 99 per cent albumin-bound.',
      whyItMustBeThere:
        'It is the recognition element inherited from the natural ligand. It also sets the pharmacokinetics: an acid this lipophilic is almost entirely bound to albumin and cleared hepatically by CYP3A4, CYP2C8 and CYP2C9, which is why montelukast is dosed in the evening and why its systemic exposure is relatively stable.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'The CysLT1 orthosteric pocket. No residue is named for montelukast, which has no co-structure. In the zafirlukast structure (6RZ5) the acylsulfonamide carbonyl oxygen is 2.7–2.9 Å from the hydroxyls of Tyr104 and Tyr249.',
        theory:
          'A receptor for an acidic lipid mediator reads the carboxylate first, so synthetic antagonists keep it and vary the lipophilic body. The pattern is identical to the fibrate and PPARα relationship elsewhere in this project — when the endogenous ligand is a fatty acid, the drug will be an acid.',
        breaksIf: 'The acid is esterified or removed, which abolishes receptor affinity.',
      },
    },
    {
      id: 'thioether',
      label: 'The thioether (the cysteine sulfur)',
      roleType: 'PD',
      smarts: '[SX2]([CX4])[CX4]',
      question:
        'The cysteinyl leukotrienes are named for a sulfur. Click the sulfur in this molecule.',
      hint: 'A sulfur with a saturated carbon on each side, in the arm bearing the acid.',
      wrongClickNote: 'That is the thioether sulfur.',
      explanation:
        'Leukotrienes C4, D4 and E4 all carry a cysteine thioether at C6 — that linkage is what makes them cysteinyl leukotrienes. Montelukast reproduces it as a simple dialkyl thioether.',
      whyItMustBeThere:
        'It is the most direct piece of mimicry in the molecule. Zafirlukast, the other member of the class, has no sulfur at this position at all and still works, so the thioether is not strictly required — but montelukast’s design clearly followed the natural ligand, and recognising the correspondence is the quickest way to understand why the molecule looks as it does.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'Not asserted — no montelukast co-structure.',
        theory:
          'A thioether is an effective isostere for the cysteine linkage of a peptidolipid: it keeps the sulfur and the geometry while removing the amide bonds that peptidases would cleave. The same reasoning produced the sulfonamide substitutions in the thrombin and renin lessons.',
        breaksIf:
          'Oxidised to a sulfoxide or sulfone, which changes the geometry and polarity at that position.',
      },
    },
    {
      id: 'chloroquinoline',
      label: 'The chloroquinoline and styryl link',
      roleType: 'PD',
      smarts: '[Cl]c',
      question: 'Click the chlorine on the fused bicyclic aromatic system.',
      hint: 'The only halogen, on the two-ring system containing a nitrogen.',
      wrongClickNote: 'That is the chlorine on the quinoline.',
      explanation:
        'The chloroquinoline joined through a styryl double bond to the central phenyl gives a long, flat, rigid lipophilic span — the part of the molecule that occupies the channel the leukotriene’s polyunsaturated fatty-acid tail would fill.',
      whyItMustBeThere:
        'A leukotriene is a twenty-carbon fatty acid with conjugated double bonds, and anything mimicking it needs comparable length and rigidity. The styryl double bond is the direct analogue of the conjugated triene — it is also why montelukast is light-sensitive, since a conjugated alkene of this kind can isomerise.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The lipophilic channel of the CysLT1 pocket; not verified from a structure.',
        theory:
          'Mimicking a lipid mediator means mimicking its length and rigidity, not its exact chemistry. Conjugated aromatics and styryl links are the usual substitutes for polyunsaturated chains, because they give the same extended rigid shape with far better metabolic stability.',
        breaksIf: 'The styryl bond is reduced, collapsing the extended rigid geometry.',
      },
    },
    {
      id: 'tertiary-alcohol',
      label: 'The tertiary alcohol',
      roleType: 'PK',
      smarts: '[OX2H][CX4]([CH3])[CH3]',
      question: 'Click the hydroxyl on the carbon carrying two methyls.',
      hint: 'An –OH on a fully substituted carbon next to a benzene ring.',
      wrongClickNote: 'That is the tertiary alcohol.',
      explanation:
        'A tertiary alcohol cannot be oxidised to a ketone or an aldehyde, so this position is metabolically blocked — the same reason tertiary alcohols appear so often in drugs that need a polar group without a metabolic liability.',
      whyItMustBeThere:
        'It supplies polarity to an extremely lipophilic molecule without creating a soft spot, and it is part of why montelukast tolerates once-daily dosing. The remaining metabolism falls on CYP2C8, so this drug interacts with gemfibrozil — which inhibits CYP2C8 and raises montelukast exposure about four-fold.',
    },
  ],
  relatives: [
    {
      drugKey: 'zafirlukast',
      name: 'Zafirlukast (an acylsulfonamide instead)',
      smiles: ZAFIRLUKAST,
      changedSmarts: '[SX4](=O)(=O)[NX3;H1][CX3]=O',
      whatChanged:
        'The carboxylic acid is replaced by an acylsulfonamide, the thioether is gone entirely, and the scaffold is an indole carbamate rather than a quinoline.',
      whatItBuys:
        'The same receptor blockade from a different acidic group. An acylsulfonamide has a comparable pKa to a carboxylic acid and serves as its bioisostere, which shows the receptor is reading the charge rather than the specific functional group. Zafirlukast is dosed twice daily, needs an empty stomach, and inhibits CYP2C9 — all of which is why montelukast displaced it.',
    },
    {
      drugKey: 'zileuton',
      name: 'Zileuton (the upstream alternative)',
      smiles: ZILEUTON,
      changedSmarts: '[OX2H][NX3][CX3](=O)[NX3;H2]',
      whatChanged:
        'A small iron-chelating N-hydroxyurea inhibiting 5-lipoxygenase, rather than a large acid blocking a receptor.',
      whatItBuys:
        'The upstream-versus-downstream comparison. Zileuton removes every leukotriene including LTB4; montelukast blocks one receptor and leaves LTB4 signalling intact. Blocking production is mechanistically broader and clinically worse tolerated, and the market settled decisively on the receptor antagonist.',
    },
  ],
  transferCheck: {
    drugKey: 'zafirlukast',
    name: 'Zafirlukast',
    smiles: ZAFIRLUKAST,
    prompt:
      'Zafirlukast has no carboxylic acid, yet it blocks the same receptor as montelukast. Click the group that stands in for it.',
    answerSmarts: '[SX4](=O)(=O)[NX3;H1][CX3]=O',
    explanation:
      'The acylsulfonamide — a sulfonyl group bonded to an N–H that also carries a carbonyl. Flanking the N–H with two electron-withdrawing groups drops its pKa to roughly that of a carboxylic acid, so the molecule is anionic at physiological pH and satisfies the same ionic recognition the leukotriene carboxylate does. It is the classic carboxylic acid bioisostere, chosen when an acid is needed but a carboxylate\u2019s metabolism or permeability is not wanted. The receptor is reading charge, not functional group.',
    hint: 'A sulfonyl group whose nitrogen also carries a C=O. Not the carbamate.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: CORRECTED. RCSB: montelukast component MTK occurs in 2NNI (CYP2C8, not CysLT1); three further montelukast text hits (2NNJ, 2VN0, 2NNH) were not examined; a CysLT1 structure with PRANLUKAST is 6RZ4 (X-ray 2.7 A, human). A second CysLT1 structure, 6RZ5 (XFEL, 2.53 A, human, component ZLK), contains ZAFIRLUKAST, which IS in this lesson\'s drug list; the earlier note missed it and said the available structure held a drug not in the module\'s list. No montelukast-bound CysLT1 structure exists, so naming no residue for montelukast stands; zafirlukast contacts could be measured from 6RZ5 as a later improvement. Earlier note retained: NO residue is named and NO montelukast co-structure was used. The montelukast PDB component (MTK) exists in entry 2NNI, which is not CysLT1. A CysLT1 structure was located (6RZ4) but it contains PRANLUKAST, a different antagonist not in this module’s drug list, so it was not used to describe montelukast binding. MEASURED 2026-12-16 from the 6RZ5 mmCIF (zafirlukast, hydrogens excluded; X-ray 2.53 A; two pocket copies, chains A and B, ligand 2001, plus a third molecule B/2019 outside the pocket that was ignored). Numbering frame: author numbers equal UniProt Q9Y271 (human CysLT1); letters Arg79, Tyr104, Thr154, Ser193, Tyr249 and Arg253 confirmed in the sequence. The acylsulfonamide was found by connectivity (N bonded to S and to the carbonyl carbon; atoms N31, carbonyl O30, sulfonyl O33/O34): carbonyl O30 to Tyr104 OH 2.89 (A) / 2.74 (B) A and to Tyr249 OH 2.69 (A) / 2.83 (B) A; sulfonyl O34 to Tyr104 OH 3.19 (A) / 3.02 (B) A; the acylsulfonamide nitrogen has no N/O within 3.6 A. Other polar contacts: carbamate-side oxygen O16 to Ser193 OG 2.95/3.18 A, N14 to the Thr154 backbone O 3.11/2.78 A, and O02 to Arg253 NH1 3.46/3.34 A. Arg79 (the residue often cited for the acid) is not within 3.6 A of any zafirlukast N/O. This is zafirlukast, not montelukast; transferring these contacts to montelukast\'s carboxylate is an assumption.',
    'Checked 2026-12-16: PARTIAL. Re-run with RDKit (minimal build) on the PubChem ConnectivitySMILES of the drug fetched today, using a SMARTS written for the stated feature: montelukast matches a carboxylic acid, a thioether and an E-styryl linkage (1 match each), confirming the three features. That they mimic the leukotriene\'s acid, cysteine linkage and triene is design reasoning, not tested here. Earlier note retained: The correspondence drawn between montelukast’s features and the cysteinyl leukotriene structure — acid for acid, thioether for the cysteine linkage, styryl for the conjugated triene — is structural reasoning from the two structures, offered as the design rationale rather than as measured binding.',
    'Checked 2026-12-16: PARTIAL. Re-run with RDKit (minimal build) on the PubChem ConnectivitySMILES of the drug fetched today, using a SMARTS written for the stated feature: zafirlukast matches an acylsulfonamide (1 match). Comparable pKa to a carboxylic acid was not checked (no pKa measurement or source retrieved). Earlier note retained: That zafirlukast’s acylsulfonamide is a carboxylic acid bioisostere with comparable pKa is standard medicinal chemistry; no pKa values were measured or quoted.',
    'Checked 2026-12-16: PARTIAL, with CORRECTIONS, against the montelukast FDA label (openFDA, 2026). VERIFIED: more than 99% bound to plasma proteins; in vitro CYP3A4, 2C8 and 2C9 are involved in its metabolism. CORRECTED: gemfibrozil at a therapeutic dose raised montelukast systemic exposure 4.4-fold (the lesson said roughly doubled), and adding itraconazole did not raise it further; the lesson now says about four-fold, and lists CYP2C9 with the other two enzymes.',
    'Checked 2026-12-15: the montelukast label gives once-daily evening dosing and carries the neuropsychiatric boxed warning. The zafirlukast label says to take it at least 1 hour before or 2 hours after meals, reports CYP2C9 inhibition (prothrombin time up about 35% with warfarin) and lists neuropsychiatric events under Precautions, not as a boxed warning.',
    'Montelukast\u2019s light sensitivity is attributed here to the conjugated styryl alkene; this is chemical reasoning rather than a verified stability finding.',
    'Checked 2026-12-16: VERIFIED against PubChem: montelukast CID 5281040 has 1 defined stereocentre and 1 stereo double bond (E), as stated. Earlier note retained: Both drugs are drawn FLAT. Montelukast is a single enantiomer with a defined stereocentre at the thioether-bearing carbon, and the styryl geometry is E; neither is shown.',
  ],
  alsoSee: ['lipoxygenase_inhibitors', 'salicylates'],
};
