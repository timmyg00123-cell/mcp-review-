import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const AMIODARONE = 'CCCCC1=C(C2=CC=CC=C2O1)C(=O)C3=CC(=C(C(=C3)I)OCCN(CC)CC)I';
const DRONEDARONE =
  'CCCCC1=C(C2=C(O1)C=CC(=C2)NS(=O)(=O)C)C(=O)C3=CC=C(C=C3)OCCCN(CCCC)CCCC';
const LIOTHYRONINE = 'C1=CC(=C(C=C1OC2=C(C=C(C=C2I)CC(C(=O)O)N)I)I)O';

export const CLASS_III_ANTIARRHYTHMICS_LESSON: ClassLesson = {
  classId: 'class_iii_antiarrhythmics',
  title: 'Class III Antiarrhythmics (K⁺ Channel Blockers)',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Nominally the rapid delayed rectifier potassium channel hERG (KCNH2, UniProt Q12809), whose block prolongs repolarisation. Amiodarone in practice blocks sodium and calcium channels and beta receptors as well — it belongs to all four Vaughan Williams classes. No amiodarone-bound channel structure was located, so no residue is named.',
    intendedEffect:
      'Block the potassium current that ends the action potential, so repolarisation takes longer, the action potential lengthens and the refractory period extends. Re-entrant circuits that depend on finding excitable tissue ahead of them are extinguished when the tissue stays refractory.',
    problemSolved:
      'The arrhythmias nothing else controls — atrial fibrillation in structural heart disease, recurrent ventricular tachycardia, out-of-hospital arrest. Amiodarone is the only antiarrhythmic that is broadly safe in a damaged ventricle, which is why it persists despite a toxicity profile involving thyroid, lung, liver, eye, skin and nerve.',
  },
  prototype: {
    drugKey: 'amiodarone',
    name: 'Amiodarone',
    smiles: AMIODARONE,
    cid: 2157,
    pharmacophoreSummary:
      'A benzofuran with a butyl chain, joined by a ketone to a di-iodinated phenol ether carrying a diethylaminoethyl tail. Two iodine atoms make up nearly 40 per cent of its mass, and almost every adverse effect this drug has can be traced to one of three features: the iodines, the extreme lipophilicity, or the amine.',
  },
  pieces: [
    {
      id: 'diiodo-pair',
      label: 'The two iodine atoms (the thyroid problem, drawn)',
      roleType: 'PD',
      smarts: '[I]c',
      question:
        'Click the two heaviest atoms in the molecule, and then compare the ring they sit on with the thyroid hormone lesson.',
      hint: 'Two identical halogens, flanking the ether oxygen on the second aromatic ring.',
      wrongClickNote: 'Those are the two iodine atoms on the diiodophenoxy ring.',
      explanation:
        'A di-iodinated phenol ether is exactly the architecture of thyroid hormone. T₃ carries iodines at the 3 and 5 positions of a ring joined by an ether to a second ring, and so does amiodarone — which is why this molecule interferes with thyroid physiology at every level.',
      whyItMustBeThere:
        'The resemblance is the lesson. A 200 mg dose liberates roughly 6 mg of iodide, some fifty times the daily requirement, which alone causes both hypothyroidism through the Wolff–Chaikoff effect and hyperthyroidism through iodine loading. Beyond that, the intact drug blocks the deiodinase that converts T₄ to T₃ and antagonises the thyroid hormone receptor directly. One structural motif, three separate thyroid mechanisms.',
      bindingTheory: {
        interactionType: 'steric-mimic',
        partner:
          'Hydrophobic regions of cardiac ion channels, and — through the structural resemblance — the thyroid hormone system. No channel residue is named.',
        theory:
          'Iodine is large, polarisable and extremely lipophilic, so iodinated aromatics bury well in membrane-facing channel cavities. The catch is that nature already uses di-iodinated phenol ethers as a signalling molecule, so any drug built this way inherits an endocrine pharmacology nobody designed.',
        breaksIf:
          'The iodines are removed — which is precisely what dronedarone does, and the thyroid toxicity goes with them.',
      },
    },
    {
      id: 'benzofuran-ketone',
      label: 'The benzofuran and its ketone',
      roleType: 'PD',
      smarts: '[CX3](=O)(c)c',
      question:
        'Click the carbonyl joining the two aromatic systems — the hinge of the molecule.',
      hint: 'A C=O with an aromatic carbon on each side.',
      wrongClickNote: 'That is the diaryl ketone joining the benzofuran to the iodinated ring.',
      explanation:
        'The ketone holds the two aromatic systems at a fixed angle, giving a rigid, bulky, flat assembly. The benzofuran itself is the scaffold the whole class is built on — dronedarone keeps it exactly.',
      whyItMustBeThere:
        'This rigid diaryl core is what lets one molecule block potassium, sodium and calcium channels and beta receptors all at once: a large hydrophobic surface fits many membrane-protein cavities without being selective for any. Amiodarone’s breadth is usually described as multi-class pharmacology, which makes it sound designed. It is more honestly described as a consequence of being big and greasy.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'Multiple cardiac ion channels and receptors; no specific site is asserted.',
        theory:
          'Promiscuity is the predictable price of large buried hydrophobic surface. When a drug blocks four target families, the usual explanation is not four binding sites cleverly matched but one physicochemical property — lipophilic bulk — that many sites happen to accommodate.',
        breaksIf: 'The ketone is reduced or the benzofuran opened, collapsing the rigid two-ring geometry.',
      },
    },
    {
      id: 'aminoethoxy-tail',
      label: 'The diethylaminoethoxy tail',
      roleType: 'PK',
      smarts: '[NX3]([CX4])([CX4])[CX4]',
      question:
        'Click the basic nitrogen on the flexible tail — the group responsible for where this drug ends up.',
      hint: 'A nitrogen bonded to three saturated carbons, at the end of the chain leaving the iodinated ring.',
      wrongClickNote: 'That is the diethylamino nitrogen of the ethoxy tail.',
      explanation:
        'A basic amine on a highly lipophilic molecule makes a cationic amphiphile, and such molecules are trapped inside lysosomes: the amine protonates in the acidic interior and can no longer diffuse out. Amiodarone accumulates in lysosomes throughout the body.',
      whyItMustBeThere:
        'It explains the pharmacokinetics that make this drug unique. Volume of distribution of some 60 litres per kilogram, a loading period of weeks, and a terminal half-life of 40 to 60 days — so effects persist months after stopping, and so does toxicity. The lysosomal trapping also produces the phospholipidosis behind the corneal deposits and the pulmonary fibrosis. The amine is simultaneously why the drug lasts and why it poisons.',
    },
    {
      id: 'butyl-chain',
      label: 'The butyl chain',
      roleType: 'CORE',
      smarts: '[CH3][CH2][CH2][CH2]c',
      question: 'Click the straight four-carbon chain on the benzofuran.',
      hint: 'An unbranched chain of four carbons ending in a CH₃.',
      wrongClickNote: 'That is the butyl chain on the benzofuran.',
      explanation:
        'Pure lipophilic bulk, contributing to the enormous volume of distribution and to membrane partitioning. Dronedarone retains it unchanged.',
      whyItMustBeThere:
        'It is part of the reason the drug is as lipophilic as it is, and therefore part of both its efficacy and its accumulation. Of all amiodarone’s features it is the one that was left alone when the molecule was redesigned, which tells you the designers judged it necessary.',
    },
  ],
  relatives: [
    {
      drugKey: 'dronedarone',
      name: 'Dronedarone (amiodarone minus the iodine)',
      smiles: DRONEDARONE,
      changedSmarts: '[SX4](=O)(=O)[NX3;H1]',
      whatChanged:
        'Both iodines removed, a methanesulfonamide added to the benzofuran, and the diethylamino tail lengthened to dibutylamino.',
      whatItBuys:
        'Freedom from the thyroid toxicity, and a half-life of about a day instead of two months — the sulfonamide reduces lipophilicity enough to stop the lysosomal accumulation. What it does not buy is equivalence: dronedarone is less effective at maintaining sinus rhythm, and in ANDROMEDA it increased mortality in decompensated heart failure, so it is contraindicated there. Removing the toxic feature removed some of the efficacy with it, which is the honest summary of this redesign.',
    },
    {
      drugKey: 'liothyronine',
      name: 'Triiodothyronine (the molecule amiodarone resembles)',
      smiles: LIOTHYRONINE,
      changedSmarts: '[I][c][c][OX2][c]',
      whatChanged:
        'The actual thyroid hormone: two aromatic rings joined by an ether, with iodines flanking the junction — the same motif amiodarone carries.',
      whatItBuys:
        'The explanation for an entire adverse-effect profile. Set the two structures side by side and amiodarone’s thyroid effects stop looking like an idiosyncrasy and start looking inevitable. This is the single most useful structural comparison in the antiarrhythmic module, and it is why amiodarone requires thyroid function monitoring for as long as it is taken and for a year after it stops.',
    },
  ],
  transferCheck: {
    drugKey: 'dronedarone',
    name: 'Dronedarone',
    smiles: DRONEDARONE,
    prompt:
      'Dronedarone was built to keep amiodarone’s action and lose its thyroid toxicity. Click the group that was ADDED to make that possible.',
    answerSmarts: '[SX4](=O)(=O)[NX3;H1]',
    explanation:
      'The methanesulfonamide. Removing the iodines fixes the thyroid problem directly, but that alone would leave a still-enormously lipophilic molecule that accumulates for months. The sulfonamide is a polar group added to cut lipophilicity, bringing the half-life down from weeks to about a day and stopping the lysosomal trapping behind the lung and eye toxicity. Two edits, two problems: one the structural mimicry of thyroid hormone, the other the physical chemistry. And the drug is less effective — the part usually left out.',
    hint: 'A sulfonyl group bonded to a nitrogen with one hydrogen, on the benzofuran ring. Not the basic amine on the tail.',
  },
  flaggedClaims: [
    'Checked 2026-12-15: amiodarone appears in rabbit Cav1.1 calcium-channel structures (PDB 8E56, 8E57, 8E58); none was found for dronedarone, and the hERG entries checked (8IO4, 5VA2) contain no antiarrhythmic ligand. No residue is named in the lesson.',
    'Checked 2026-12-16: PARTIAL. Re-run with RDKit (minimal build) on the PubChem ConnectivitySMILES of the drug fetched today, using a SMARTS written for the stated feature: amiodarone matches a 2,6-diiodo aryl ether (c(I)c(O)c(I), 1 match) and thyroxine matches the 2,6-diiodo diaryl ether (1 match), confirming the resemblance. The amiodarone FDA label (openFDA, 2024) states it inhibits peripheral conversion of T4 to T3 and may raise T4 and lower T3, which supports the deiodinase statement; the label does not attribute the effect to the structural resemblance or to receptor antagonism, so the INFERENCE remains unverified. Earlier note retained: The structural resemblance between amiodarone and thyroid hormone is a genuine observation from the SMILES — both are di-iodinated aryl ethers — and the SMARTS match was confirmed. The INFERENCE that this resemblance causes the receptor-level thyroid effects (as opposed to the iodide load, which is a separate and better-established mechanism) is standard teaching and was not verified.',
    'Checked 2026-12-16: PARTIAL against the Pacerone (amiodarone) FDA label (openFDA, 2024). VERIFIED: volume of distribution very large, averaging about 60 L/kg; chronic-therapy terminal half-life of the parent mean about 53 days with most patients 40 to 55 days (range 26 to 107), single-dose mean 58 days (range 15 to 142); onset 1 to 3 weeks even with loading. The lesson\'s 40 to 60 days is consistent. NOT FOUND in the label sections searched: the roughly 6 mg of iodide liberated from a 200 mg dose; it remains unsourced here.',
    'The cationic-amphiphile lysosomal trapping mechanism, and its attribution to the phospholipidosis behind corneal deposits and pulmonary fibrosis, is the standard explanation and was not verified against primary literature.',
    'That amiodarone spans all four Vaughan Williams classes, and that this breadth follows from lipophilic bulk rather than from four matched binding sites, is interpretation offered as such.',
    'Checked 2026-12-15: ANDROMEDA: 8.1% vs 3.8% deaths, HR 2.13, in recently decompensated heart failure (PMID 18565860). DIONYSOS head-to-head in persistent AF: primary composite 75.1% dronedarone vs 58.8% amiodarone (HR 1.59), AF recurrence 63.5% vs 42.0% (PMID 20384650), supporting the lower efficacy at maintaining sinus rhythm.',
    'Checked 2026-12-16: VERIFIED that all 3 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All structures are drawn flat; none of the claims here depends on stereochemistry, though dronedarone has no stereocentre and amiodarone none either.',
  ],
  alsoSee: ['thyroid_hormones', 'class_ia_antiarrhythmics'],
};
