import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const ABIRATERONE = 'CC12CCC(CC1=CCC3C2CCC4(C3CC=C4C5=CN=CC=C5)C)O';
const ABIRATERONE_ACETATE =
  'CC(=O)OC1CCC2(C3CCC4(C(C3CC=C2C1)CC=C4C5=CN=CC=C5)C)C';
const KETOCONAZOLE =
  'CC(=O)N1CCN(CC1)C2=CC=C(C=C2)OCC3COC(O3)(CN4C=CN=C4)C5=C(C=C(C=C5)Cl)Cl';
const LETROZOLE = 'C1=CC(=CC=C1C#N)C(C2=CC=C(C=C2)C#N)N3C=NC=N3';

export const STEROIDOGENESIS_INHIBITORS_LESSON: ClassLesson = {
  classId: 'steroidogenesis_inhibitors',
  title: 'Steroidogenesis Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'CYP17A1, the cytochrome P450 performing both 17α-hydroxylase and 17,20-lyase steps — the branch point committing pregnenolone and progesterone to androgen synthesis. Abiraterone coordinates its heme iron directly, which is measured here.',
    intendedEffect:
      'Cut off androgen synthesis wherever it occurs — testis, adrenal and tumour. That last site matters: castration-resistant prostate cancer frequently makes its own androgens, which surgical or medical castration cannot touch and a CYP17A1 inhibitor can.',
    problemSolved:
      'Metastatic castration-resistant prostate cancer, where abiraterone improves survival. Blocking the 17α-hydroxylase step also blocks cortisol synthesis, so ACTH rises and mineralocorticoid precursors accumulate — hence the hypertension, hypokalaemia and oedema, and the mandatory co-administration of prednisone.',
  },
  prototype: {
    drugKey: 'abiraterone',
    name: 'Abiraterone',
    smiles: ABIRATERONE,
    cid: 132971,
    pharmacophoreSummary:
      'A pregnenolone-like steroid with a 3β-hydroxyl and a Δ5 double bond, carrying a pyridin-3-yl group at C17 in place of the usual side chain. That pyridine is the metal-binding group, and it is the whole drug.',
  },
  pieces: [
    {
      id: 'pyridine-nitrogen',
      label: 'The pyridine nitrogen (bound to the iron)',
      roleType: 'PD',
      smarts: '[nX2]',
      question:
        'This enzyme works through a heme iron. Click the atom that coordinates it.',
      hint: 'The nitrogen inside the six-membered aromatic ring at C17.',
      wrongClickNote: 'That is the pyridine nitrogen, the heme-iron ligand.',
      explanation:
        'Measured at 2.04, 2.19, 2.27 and 2.25 Å from the heme iron in the four chains of the CYP17A1 complex — a direct dative bond. The pyridine nitrogen takes the coordination position the activated oxygen would occupy, which is exactly the azole mechanism, delivered on a steroid.',
      whyItMustBeThere:
        'It is the inhibition. Replace the pyridine with a plain alkyl side chain and you have pregnenolone — a substrate. The design is elegant: a steroid body that makes CYP17A1 recognise the molecule, with a metal-binding heterocycle where the chemistry should happen. Compare letrozole, which uses the same coordinating trick without any steroid, and exemestane, which uses a steroid without any coordination.',
      bindingTheory: {
        interactionType: 'coordination',
        partner: 'The heme iron of CYP17A1 (PDB 3RUK, four chains).',
        theory:
          'A basic aromatic nitrogen is the standard way to inhibit a cytochrome P450, because it occupies the sixth coordination position of the heme iron and prevents oxygen activation. Pairing that with a substrate-like body gives selectivity among the many P450s a bare azole would hit indiscriminately.',
        keyNumber: 'Pyridine N to heme Fe 2.04, 2.19, 2.27 and 2.25 Å across the four chains (PDB 3RUK).',
        breaksIf:
          'The pyridine nitrogen is methylated or the ring replaced by benzene — the coordination is lost and the molecule becomes an inert steroid.',
      },
    },
    {
      id: 'c3-hydroxyl',
      label: 'The 3β-hydroxyl (the substrate recognition)',
      roleType: 'PD',
      smarts: '[OX2H][CX4H1]',
      question:
        'Click the hydroxyl in the A ring — and note it is a hydroxyl, not the 3-ketone of the receptor lessons.',
      hint: 'An –OH on a CH of the first ring.',
      wrongClickNote: 'That is the 3β-hydroxyl.',
      explanation:
        'It hydrogen-bonds Asn202 at 2.45 to 2.73 Å across the four chains. A 3β-hydroxyl with a Δ5 double bond is the signature of the early steroidogenic intermediates — pregnenolone and dehydroepiandrosterone — rather than the Δ4-3-ketones the receptors bind.',
      whyItMustBeThere:
        'It is why the enzyme accepts the molecule at all. CYP17A1 works on pregnenolone and progesterone, so an inhibitor must look like one of them; abiraterone copies pregnenolone\u2019s A ring exactly. Noticing whether a steroid carries a 3β-hydroxyl with Δ5 or a Δ4-3-ketone immediately tells you whether it belongs to the biosynthetic pathway or to receptor pharmacology.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Asn202 of CYP17A1 (PDB 3RUK numbering).',
        theory:
          'A P450 inhibitor built on a substrate scaffold gets its selectivity from the scaffold and its potency from the metal binding. The two can be optimised separately, which is why this design has been reused across the P450 field.',
        keyNumber: '3β-hydroxyl O to Asn202 OD1 2.45, 2.61, 2.65 and 2.73 Å across four chains (PDB 3RUK).',
        breaksIf:
          'The hydroxyl is esterified — which is how the drug is supplied, as abiraterone acetate, hydrolysed before it acts.',
      },
    },
    {
      id: 'c16-alkene',
      label: 'The Δ16 double bond',
      roleType: 'CORE',
      smarts: '[CX3]=[CX3]',
      question: 'Click the double bonds in the ring system — including the one next to the pyridine.',
      hint: 'C=C bonds inside the fused rings.',
      wrongClickNote: 'Those are the ring double bonds, including Δ16 beside the pyridine.',
      explanation:
        'The Δ16 alkene sits between the D ring and the pyridine, flattening that junction and conjugating the two systems so the pyridine is held in a fixed orientation relative to the steroid.',
      whyItMustBeThere:
        'It positions the metal-binding nitrogen. A rotatable single bond there would let the pyridine point anywhere, and only one orientation reaches the iron — so the alkene converts a flexible appendage into a correctly aimed one. It is the same pre-organisation logic as ivabradine\u2019s benzocyclobutane and the dihydropyridine C4-aryl geometry.',
    },
  ],
  relatives: [
    {
      drugKey: 'abirateroneacetate',
      name: 'Abiraterone acetate (the prodrug)',
      smiles: ABIRATERONE_ACETATE,
      changedSmarts: '[CH3][CX3](=O)[OX2][CX4]',
      whatChanged: 'The 3β-hydroxyl is esterified as the acetate — the form that is actually dispensed.',
      whatItBuys:
        'Absorbable drug. The free 3β-hydroxyl is poorly absorbed, and esterases release it after absorption. The ester also creates the food effect that dominates its prescribing: taking abiraterone acetate with food raises exposure many-fold and dangerously, so it must be taken on an empty stomach — one of the few drugs where the instruction is a safety measure rather than a convenience.',
    },
    {
      drugKey: 'ketoconazole',
      name: 'Ketoconazole (the unselective ancestor)',
      smiles: KETOCONAZOLE,
      changedSmarts: '[nX2]',
      whatChanged:
        'An imidazole antifungal with no steroid character — a dichlorophenyl dioxolane with a piperazine tail.',
      whatItBuys:
        'The same heme coordination with none of the selectivity, and the history of the class. Ketoconazole was used off-label to suppress steroidogenesis in prostate cancer and Cushing syndrome before abiraterone existed, but it inhibits many P450s at once, including CYP3A4, and causes hepatotoxicity. Abiraterone is what you get when you keep the azole trick and add a steroid body to aim it.',
    },
    {
      drugKey: 'letrozole',
      name: 'Letrozole (the same trick, a different P450)',
      smiles: LETROZOLE,
      changedSmarts: '[CX2]#[NX1]',
      whatChanged: 'A non-steroidal triazole aimed at aromatase rather than CYP17A1.',
      whatItBuys:
        'The generalisation. Letrozole, ketoconazole and abiraterone all coordinate a heme iron through an aromatic nitrogen; what differs is how selectivity is achieved — letrozole by the shape of its cyanophenyl arms, abiraterone by a steroid body, ketoconazole hardly at all. Recognising a basic aromatic nitrogen on a molecule aimed at a P450 is one of the most portable structural insights in pharmacology.',
    },
  ],
  transferCheck: {
    drugKey: 'abirateroneacetate',
    name: 'Abiraterone acetate',
    smiles: ABIRATERONE_ACETATE,
    prompt:
      'This is the form you dispense, and it cannot inhibit the enzyme as drawn. Click the group that has to be removed.',
    answerSmarts: '[CH3][CX3](=O)[OX2][CX4]',
    explanation:
      'The acetate ester on the 3β-hydroxyl. The free hydroxyl is what hydrogen-bonds Asn202 at 2.45 to 2.73 Å and is needed for the enzyme to recognise the molecule as pregnenolone-like; esterified, it cannot. Esterases release it after absorption, and the ester exists purely to get the drug across the gut. Note what the prodrug does NOT mask — the pyridine nitrogen that coordinates the heme iron at 2.04 Å is untouched, because it is not the absorption problem.',
    hint: 'A methyl ketone joined through an oxygen to a ring carbon of the first ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 3RUK: X-ray 2.6 A, human CYP17A1 with abiraterone (AER) and heme (HEM); 3 quoted values reproduce to 0.01 A. Earlier note retained: Abiraterone distances are measured from PDB 3RUK, CYP17A1 with abiraterone (ligand AER) and heme, reported across all four chains, which agreed to within about 0.2 Å for the iron coordination.',
    'Checked 2026-12-16: VERIFIED by recomputation from 3RUK: the closest abiraterone atom to the heme iron is N22, which is bonded to two carbons (the pyridine nitrogen), at 2.04 A in the best chain (2.19 and 2.25 A in the others); abiraterone has a single oxygen (four oxygens in the file = one per chain). Earlier note retained: Ligand atom identification followed the deposited naming (N22 for the pyridine nitrogen, O3 for the 3β-hydroxyl); these were NOT re-derived from connectivity, but a 2.04 Å contact to a heme iron can only be the coordinating nitrogen, and the molecule has a single oxygen.',
    'Checked 2026-12-16: VERIFIED (existence). RCSB 2V0M: X-ray 2.8 A, human CYP3A4 with ketoconazole (component KLN); 3RUK is CYP17A1 with abiraterone, as stated. Earlier note retained: NO ketoconazole or abiraterone acetate co-structure was examined. Both the ketoconazole and abiraterone acetate SMILES were initially written from memory and then checked against PubChem: ketoconazole matched exactly, and abiraterone acetate did not and was replaced with the fetched connectivity record. Checked 2026-12-15: ketoconazole is solved with human CYP3A4 (PDB 2V0M) and abiraterone itself with human CYP17A1 (PDB 3RUK); no abiraterone acetate structure was found. None was examined for this lesson.',
    'Checked 2026-12-15: the abiraterone label states that hypertension, hypokalaemia and fluid retention result from increased mineralocorticoid levels due to CYP17 inhibition, and that it is given with prednisone.',
    'Checked 2026-12-16: PARTIAL against the abiraterone acetate FDA label (openFDA, 2025). VERIFIED: systemic exposure rises with food, about 7-fold (Cmax) and 5-fold (AUC) after a low-fat meal and about 17- and 10-fold after a high-fat meal; label says take on an empty stomach (no food 2 h before and 1 h after) and with prednisone. NOT RETRIEVED: the survival benefit in castration-resistant prostate cancer (the clinical-studies section was not read), so \'improves survival\' is unsourced here.',
    'That intratumoural androgen synthesis is a resistance mechanism castration cannot address is standard oncology teaching, stated without citation.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All four structures are drawn FLAT, and abiraterone’s 3β configuration — named in the lesson and the basis of the Asn202 contact — cannot be shown.',
  ],
  alsoSee: ['aromatase_inhibitors', 'ar_antagonists'],
};
