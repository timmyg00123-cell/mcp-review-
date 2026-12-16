import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const EXEMESTANE = 'CC12CCC3C(C1CCC2=O)CC(=C)C4=CC(=O)C=CC34C';
const LETROZOLE = 'C1=CC(=CC=C1C#N)C(C2=CC=C(C=C2)C#N)N3C=NC=N3';
const ANDROSTENEDIONE = 'CC12CCC3C(C1CCC2=O)CCC4=CC(=O)CCC34C';
const ESTRADIOL = 'CC12CCC3C(C1CCC2O)CCC4=C3C=CC(=C4)O';

export const AROMATASE_INHIBITORS_LESSON: ClassLesson = {
  classId: 'aromatase_inhibitors',
  title: 'Aromatase Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Aromatase (CYP19A1), the cytochrome P450 that converts androgens to estrogens by aromatising the A ring and expelling C19. Its catalytic machinery is a heme iron, and the two halves of this class attack it in completely different ways.',
    intendedEffect:
      'Remove estrogen at source. In postmenopausal women the ovaries have stopped producing estrogen and almost all of what remains comes from peripheral aromatisation of adrenal androgens, so blocking this enzyme produces near-complete estrogen deprivation — far more complete than any receptor antagonist achieves.',
    problemSolved:
      'Hormone-receptor-positive breast cancer in postmenopausal women, where aromatase inhibitors outperform tamoxifen. They are useless as monotherapy before menopause, because falling estrogen releases gonadotrophin feedback and the ovary simply makes more. The predictable costs of total estrogen deprivation are bone loss and arthralgia.',
  },
  prototype: {
    drugKey: 'exemestane',
    name: 'Exemestane',
    smiles: EXEMESTANE,
    cid: 60198,
    pharmacophoreSummary:
      'Androstenedione with an extra ring double bond and a 6-methylidene group — a steroid that the enzyme mistakes for its substrate. It is not a metal binder at all, which is what distinguishes it from the other half of this class.',
  },
  pieces: [
    {
      id: 'exocyclic-alkene',
      label: 'The 6-methylidene group (the suicide warhead)',
      roleType: 'PD',
      smarts: '[CX3]=[CH2]',
      question:
        'This drug is destroyed by the enzyme it inhibits, and destroys the enzyme in the process. Click the exocyclic double bond that makes that happen.',
      hint: 'A C=CH₂ hanging off the ring system, not inside it.',
      wrongClickNote: 'That is the 6-methylidene group.',
      explanation:
        'Aromatase begins to process exemestane as if it were androstenedione, and the activated intermediate formed from this exocyclic alkene alkylates the enzyme covalently. Inhibition is therefore irreversible — a mechanism-based or suicide inhibitor, and the reason exemestane is called a steroidal inactivator.',
      whyItMustBeThere:
        'It is what makes this a different kind of drug from letrozole. The measured geometry supports the substrate-mimicry account: in the aromatase complex the nearest exemestane atom to the heme iron is C19 at 3.92 Å — the very methyl aromatase attacks in androstenedione — with no atom coordinating the metal at all. The drug sits exactly where the substrate sits and waits to be attacked.',
      bindingTheory: {
        interactionType: 'covalent',
        partner:
          'Aromatase, covalently after activation. In the complex the drug occupies the substrate site with C19 3.92 Å from the heme iron and no coordination to it (PDB 3S7S).',
        theory:
          'A mechanism-based inhibitor must be a good enough substrate to be processed and a bad enough one to destroy the enzyme while being processed. The selectivity is absolute — only a tissue running this exact chemistry is affected — and the trade is that the drug is consumed, so duration depends on enzyme resynthesis rather than on plasma concentration.',
        keyNumber:
          'Nearest exemestane atom to the heme Fe is C19 at 3.92 Å — no metal coordination. Contacts: Met374 backbone N 2.71 Å, Asp309 3.03 Å, Arg115 3.32 Å (PDB 3S7S).',
        breaksIf:
          'The methylidene is reduced to a methyl, giving a substrate analogue that is simply turned over.',
      },
    },
    {
      id: 'a-ring-dienone',
      label: 'The A-ring dienone',
      roleType: 'PD',
      smarts: '[CX3](=O)([CX3]=[CX3])[CX3]=[CX3]',
      question:
        'Click the A-ring ketone with TWO double bonds beside it — one more than androstenedione has.',
      hint: 'The carbonyl in the first ring, flanked by two C=C bonds.',
      wrongClickNote: 'That is the cross-conjugated A-ring dienone.',
      explanation:
        'Adding a 1,2 double bond to androstenedione\u2019s enone gives this dienone. In the structure the A-ring region is anchored by Asp309 at 3.03 Å and Arg115 at 3.32 Å — the residues that normally hold the substrate\u2019s 3-ketone.',
      whyItMustBeThere:
        'It is what makes exemestane bind more tightly than androstenedione while remaining recognisable as a substrate. The same Δ1 modification appears in the glucocorticoid lesson, where it converts hydrocortisone into prednisolone — one structural trick serving two quite different purposes in different receptor families.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Asp309 and Arg115 of aromatase, which anchor the substrate A ring (PDB 3S7S numbering).',
        theory:
          'A suicide inhibitor has to out-compete the natural substrate for the active site before it can be activated. Adding unsaturation that increases affinity without preventing turnover is the usual way to do that.',
        keyNumber: 'A-ring oxygen to Asp309 OD2 3.03 Å and Arg115 NH1 3.32 Å (PDB 3S7S).',
        breaksIf: 'The dienone is reduced, weakening the anchor.',
      },
    },
    {
      id: 'c17-ketone',
      label: 'The 17-ketone',
      roleType: 'CORE',
      smarts: '[CX4][CX3](=O)[CX4]',
      question: 'Click the ketone at the far end, on the five-membered ring.',
      hint: 'A C=O flanked by two saturated ring carbons.',
      wrongClickNote: 'That is the 17-ketone.',
      explanation:
        'Exemestane keeps androstenedione\u2019s 17-ketone rather than a 17β-hydroxyl, and its backbone amide contact to Met374 at 2.71 Å anchors that end of the pocket.',
      whyItMustBeThere:
        'It completes the substrate mimicry. One consequence is worth knowing: because exemestane is a 17-ketosteroid closely related to androstenedione, its reduced metabolite 17-hydroxyexemestane has weak androgenic activity — so exemestane can cause acne and hair changes that the non-steroidal inhibitors do not.',
    },
  ],
  relatives: [
    {
      drugKey: 'letrozole',
      name: 'Letrozole (the other mechanism entirely)',
      smiles: LETROZOLE,
      changedSmarts: '[nX2]',
      whatChanged:
        'No steroid at all — two cyanophenyl rings on a carbon bearing a triazole, and nothing resembling a substrate.',
      whatItBuys:
        'Reversible, competitive inhibition by coordinating the heme iron. The triazole nitrogen binds the metal directly, which is the same device the azole antifungals use on CYP51 and abiraterone uses on CYP17A1 — a basic aromatic nitrogen in place of the oxygen the P450 would normally activate. Letrozole is more potent than exemestane and non-steroidal, so it has no androgenic metabolite. Two drugs, one enzyme, and mechanisms with nothing in common.',
    },
    {
      drugKey: 'androstenedione',
      name: 'Androstenedione (the substrate being imitated)',
      smiles: ANDROSTENEDIONE,
      changedSmarts: '[CX4][CX3](=O)[CX4]',
      whatChanged:
        'Exemestane without the 1,2 double bond and without the 6-methylidene — the natural substrate.',
      whatItBuys:
        'The template. Exemestane is androstenedione plus two modifications: one that raises affinity and one that converts turnover into inactivation. Comparing them makes the design explicit in a way few suicide inhibitors do.',
    },
    {
      drugKey: 'estradiol',
      name: 'Estradiol (the product being prevented)',
      smiles: ESTRADIOL,
      changedSmarts: '[OX2H]c',
      whatChanged:
        'The aromatised product: C19 gone, A ring aromatic, 3-ketone now a 3-phenol.',
      whatItBuys:
        'The reason the class exists. Aromatase performs exactly this conversion, and the C19 methyl it removes is the atom sitting 3.92 Å from the heme iron in the exemestane complex. Blocking the enzyme prevents the phenol forming, so the estrogen receptor never gets its ligand — estrogen deprivation rather than estrogen blockade.',
    },
  ],
  transferCheck: {
    drugKey: 'letrozole',
    name: 'Letrozole',
    smiles: LETROZOLE,
    prompt:
      'Letrozole inhibits the same enzyme as exemestane by an unrelated mechanism. Click the ring nitrogen that does it.',
    answerSmarts: '[nX2]',
    explanation:
      'A triazole nitrogen, which coordinates the heme iron directly — the classic azole mechanism, taking the place of the oxygen the P450 would otherwise activate. Exemestane does the opposite: it coordinates nothing, sitting instead in the substrate site with its C19 methyl 3.92 Å from the iron, waiting to be processed and inactivating the enzyme when it is. One is a reversible metal-binding competitor, the other an irreversible suicide substrate, and only the second has an androgenic metabolite. Same target, and almost nothing else in common.',
    hint: 'A nitrogen in the five-membered aromatic ring with three nitrogens.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 3S7S: X-ray 3.21 A, human placental aromatase (CYP19A1) with exemestane (EXM) and heme (HEM). All 4 quoted distances in the lesson file were reproduced from the deposited mmCIF as ligand-to-environment pair distances to within 0.01 A; the atom-name assignment of each distance was not independently re-derived. At 3.21 A resolution, differences of a few tenths of an angstrom between contacts are not meaningful. Earlier note retained: Exemestane distances are measured from PDB 3S7S, human aromatase with exemestane (ligand EXM) and heme. The absence of metal coordination is a measured negative: the nearest ligand atom to the iron is 3.92 Å, which cannot be a dative bond.',
    'Checked 2026-12-16: VERIFIED by recomputation from 3S7S: the closest exemestane atom to the heme iron is C19 at 3.92 A (next C1 at 4.44 A, C10 at 4.89 A), consistent with the deposited steroid numbering; no covalent bond to iron, as the lesson says. Earlier note retained: The identification of that nearest atom as C19 follows the deposited atom naming, which uses steroid numbering; it was not re-derived from connectivity, though its 3.92 Å position pointing at the iron is consistent with the substrate geometry.',
    'NO letrozole co-structure was examined. That its triazole coordinates the heme iron is the standard azole mechanism and is consistent with its structure, but it is inference here, not observation.',
    'The suicide-inhibition mechanism of exemestane, including covalent alkylation after activation, is the standard account and was not verified by any adduct measurement.',
    'The weak androgenic activity of 17-hydroxyexemestane, the relative potencies, and the clinical comparisons with tamoxifen come from the existing module data and standard references.',
    'That aromatase inhibitors fail as monotherapy in premenopausal women because of gonadotrophin feedback is standard endocrinology stated without citation.',
    'Checked 2026-12-15: exemestane, androstenedione and estradiol are steroids whose stereochemistry the flat depiction cannot show. Letrozole has no stereocentre (PubChem CID 3902): its methine carbon carries two identical 4-cyanophenyl groups, so the earlier statement that it has one was wrong.',
  ],
  alsoSee: ['estrogens', 'steroidogenesis_inhibitors'],
};
