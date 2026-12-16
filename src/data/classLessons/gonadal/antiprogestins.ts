import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const MIFEPRISTONE = 'CC#CC1(CCC2C1(CC(C3=C4CCC(=O)C=C4CCC23)C5=CC=C(C=C5)N(C)C)C)O';
const ULIPRISTAL_ACETATE = 'CC(=O)C1(CCC2C1(CC(C3=C4CCC(=O)C=C4CCC23)C5=CC=C(C=C5)N(C)C)C)OC(=O)C';
const PROGESTERONE = 'CC(=O)C1CCC2C1(CCC3C2CCC4=CC(=O)CCC34C)C';

export const ANTIPROGESTINS_LESSON: ClassLesson = {
  classId: 'antiprogestins',
  title: 'Antiprogestins',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The progesterone receptor, occupied at the same site progesterone uses — and, for mifepristone, the glucocorticoid receptor as well, which is not incidental. No antiprogestin co-structure was examined here; the comparison is with the measured progesterone complex.',
    intendedEffect:
      'Block progesterone at the receptor. In early pregnancy that means decidual breakdown, detachment of the conceptus and sensitisation of the myometrium to prostaglandins; in the ovary it delays or prevents the luteinising hormone surge, which is how a selective modulator provides emergency contraception.',
    problemSolved:
      'Medical termination of pregnancy with a prostaglandin, management of miscarriage, emergency contraception, and uterine fibroids. Mifepristone is also used in Cushing syndrome — for a reason written into its structure rather than discovered later.',
  },
  prototype: {
    drugKey: 'mifepristone',
    name: 'Mifepristone',
    smiles: MIFEPRISTONE,
    cid: 55245,
    pharmacophoreSummary:
      'A 19-norsteroid with the A-ring enone intact, a 17β-hydroxyl, a 17α-propynyl group — and, at C11β, a dimethylaminophenyl group that points straight out of the pocket. That substituent is the drug; everything else is a progestin.',
  },
  pieces: [
    {
      id: 'a-ring-enone',
      label: 'The A-ring 3-ketone (kept, as always)',
      roleType: 'PD',
      smarts: '[CX3](=O)[CX3]=[CX3]',
      question:
        'Click the conjugated A-ring ketone — and predict, from the other antagonist lessons, whether it will differ from the agonist.',
      hint: 'The C=O in the first ring with a C=C next to it.',
      wrongClickNote: 'That is the A-ring 3-ketone, unchanged from progesterone.',
      explanation:
        'It is unchanged, and it must be: progesterone\u2019s own 3-ketone is held by Arg766 at 2.77 Å and Gln725 at 3.20 Å, and an antagonist that could not engage that pair would not compete. This is the third time in this project — after spironolactone and fulvestrant — that an antagonist keeps the agonist\u2019s entrance anchor exactly.',
      whyItMustBeThere:
        'The pattern is now worth stating as a rule. Steroid receptor antagonists are agonists with something added, not agonists with something removed: the anchor is conserved and the antagonism comes from an appendage that obstructs helix 12. If you can recall that, you can predict the structure of an antagonist from its agonist.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Arg766 and Gln725 of the progesterone receptor (measured with progesterone bound, PDB 1A28).',
        theory:
          'Competitive antagonism at a nuclear receptor requires reproducing the recognition contacts and then preventing the conformational consequence. Only the second half is where the medicinal chemistry happens.',
        keyNumber: 'Progesterone\u2019s 3-ketone to Arg766 NH2 2.77/2.78 Å and Gln725 3.20-3.28 Å (PDB 1A28); mifepristone\u2019s own pose was not measured.',
        breaksIf: 'The enone is reduced, costing the competition with progesterone.',
      },
    },
    {
      id: 'c11-dimethylaminophenyl',
      label: 'The 11β-dimethylaminophenyl (the antagonism)',
      roleType: 'PD',
      smarts: '[CH3][NX3]([CH3])c',
      question:
        'One bulky group has no counterpart in progesterone at all and points out of the pocket. Click its dimethylamino nitrogen.',
      hint: 'A nitrogen carrying two methyls, attached to a benzene ring.',
      wrongClickNote:
        'That is the dimethylamino group on the 11β-aryl substituent.',
      explanation:
        'An aryl group at C11β projects into the space helix 12 must occupy when the receptor activates. The receptor binds the steroid normally and then cannot fold, so no coactivator surface forms — the same mechanism the fulvestrant and spironolactone lessons describe, reached by a different appendage.',
      whyItMustBeThere:
        'It is also why mifepristone is a glucocorticoid antagonist. The 11β position in the corticosteroids carries the 11β-hydroxyl that the glucocorticoid lesson measures against Asn564 at 2.91 Å; putting a large aryl there makes the molecule recognisable to GR as well and incapable of activating it. Mifepristone\u2019s use in Cushing syndrome follows directly from the position of this substituent, not from a separate pharmacology.',
      bindingTheory: {
        interactionType: 'steric-mimic',
        partner:
          'The groove helix 12 occupies in the agonist conformation of the progesterone and glucocorticoid receptors. Not measured here.',
        theory:
          'The 11β position points out of the steroid pocket toward the activation surface in every member of this receptor family, which makes it the universal place to install antagonism. That one position explains a drug that antagonises two receptors at once.',
        breaksIf:
          'The aryl is reduced to a hydroxyl, which gives a glucocorticoid agonist — exactly what cortisol has at this position.',
      },
    },
    {
      id: 'propynyl',
      label: 'The 17α-propynyl group',
      roleType: 'PD',
      smarts: '[CH3][CX2]#[CX2]',
      question: 'Click the three-carbon group containing a triple bond.',
      hint: 'A methyl attached to a carbon-carbon triple bond, on the five-membered ring.',
      wrongClickNote: 'That is the 17α-propynyl group.',
      explanation:
        'A longer version of the ethynyl group that makes norethindrone and ethinyl estradiol orally active — it protects the adjacent 17β-hydroxyl from oxidation in the same way, and fills a little more space.',
      whyItMustBeThere:
        'It is the third appearance of the 17α-alkynyl trick in this submodule, and the reason mifepristone is an oral tablet with a terminal half-life of around 18 hours after a single dose. The group recurs because the problem recurs: any steroid with a free 17β-hydroxyl will be oxidised on first pass unless something blocks the enzyme.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The deep end of the PR pocket, alongside the 17β-hydroxyl.',
        theory:
          'A blocking group at a metabolic soft spot can also contribute binding if the pocket has room. The 17α position has room in all of these receptors, which is why the same substitution serves estrogens, progestins and antiprogestins alike.',
        breaksIf: 'Removed, leaving the 17β-hydroxyl exposed to dehydrogenase.',
      },
    },
    {
      id: 'c17-hydroxyl',
      label: 'The 17β-hydroxyl',
      roleType: 'CORE',
      smarts: '[OX2H][CX4]',
      question: 'Click the hydroxyl on the same carbon as the propynyl group.',
      hint: 'An –OH on the fully substituted carbon of the five-membered ring.',
      wrongClickNote: 'That is the 17β-hydroxyl.',
      explanation:
        'The deep anchor, paired as usual with a 17α-alkynyl that protects it. Ulipristal replaces it with an acetate ester and keeps an acetyl in place of the propynyl.',
      whyItMustBeThere:
        'Together with the propynyl it is the standard oral-steroid arrangement. What distinguishes mifepristone from a progestin is not this end of the molecule at all — it is the 11β-aryl group, which is the single structural difference that matters.',
    },
  ],
  relatives: [
    {
      drugKey: 'ulipristalacetate',
      name: 'Ulipristal acetate (a selective modulator)',
      smiles: ULIPRISTAL_ACETATE,
      changedSmarts: '[CH3][CX3](=O)[OX2][CX4]',
      whatChanged:
        'The 17α-propynyl becomes an acetyl and the 17β-hydroxyl an acetate ester; the 11β-dimethylaminophenyl is retained unchanged.',
      whatItBuys:
        'Partial rather than full antagonism, and a different clinical role. Ulipristal delays the luteinising hormone surge rather than terminating an established pregnancy, so it is used for emergency contraception up to five days and for fibroids. Note which group was kept: the 11β-aryl that does the antagonising is identical, and only the C17 end was changed.',
    },
    {
      drugKey: 'progesterone',
      name: 'Progesterone (the molecule being blocked)',
      smiles: PROGESTERONE,
      changedSmarts: '[CH3][CX3](=O)[CX4H1]',
      whatChanged:
        'No 11β substituent, no 17α-alkynyl, and a C20 acetyl where mifepristone has a hydroxyl and a propynyl.',
      whatItBuys:
        'The comparison that defines the class. Both molecules engage Arg766 and Gln725 through an identical A-ring ketone; progesterone then lets helix 12 fold and mifepristone does not, because of one aryl group at C11β. Everything else — the alkynyl, the ester — is pharmacokinetics.',
    },
  ],
  transferCheck: {
    drugKey: 'ulipristalacetate',
    name: 'Ulipristal acetate',
    smiles: ULIPRISTAL_ACETATE,
    prompt:
      'Ulipristal and mifepristone differ only at C17, yet one terminates pregnancy and the other prevents it. Click what ulipristal has at C17 — then recall what they SHARE at C11β.',
    answerSmarts: '[CH3][CX3](=O)[OX2][CX4]',
    explanation:
      'The acetate ester, replacing mifepristone\u2019s free 17β-hydroxyl, alongside an acetyl in place of the propynyl. What the two molecules share is the 11β-dimethylaminophenyl group — the bulky substituent that blocks helix 12 and makes both of them antagonists at all. The C17 changes tune how complete that antagonism is, turning a full antagonist used for termination into a selective modulator used for emergency contraception. The appendage decides the mechanism; the C17 end decides the degree.',
    hint: 'A methyl ketone bonded through an oxygen to a ring carbon — an acetate ester.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: PARTIAL. RCSB 1A28 is X-ray 1.8 A, progesterone receptor ligand-binding domain with progesterone (component STR). RCSB 2W8Y is X-ray 1.8 A, human progesterone receptor with RU486 (mifepristone; component 486) \'in a destabilized agonistic conformation\', plus norethindrone; so a mifepristone-bound PR structure DOES exist and was not examined for this lesson, which makes the \'NO antiprogestin co-structure was examined\' wording accurate but incomplete. Residue letters Arg766 and Gln725 confirmed in UniProt P06401. Earlier note retained: NO antiprogestin co-structure was examined. Every distance quoted belongs to PROGESTERONE in PDB 1A28, and the claim that mifepristone engages Arg766 and Gln725 the same way is inference from the identical A-ring enone, not an observation. Checked 2026-12-15: mifepristone-bound structures exist (progesterone receptor PDB 2W8Y; glucocorticoid receptor 1NHZ and 3H52); none was examined for this lesson.',
    'The 11β-aryl helix 12 obstruction mechanism is the standard account of this class and is consistent with the measured geometry of related receptors in this project, but no antiprogestin structure was examined and no apo-versus-holo comparison was made.',
    'That mifepristone\u2019s glucocorticoid antagonism follows from the 11β position being where corticosteroids carry their 11β-hydroxyl is structural reasoning across the two lessons; the GR 11β-hydroxyl contact to Asn564 at 2.91 Å is measured (PDB 4UDC), but mifepristone\u2019s GR binding was not.',
    'That the 17α-propynyl protects the 17β-hydroxyl from oxidation, as the ethynyl does in norethindrone and ethinyl estradiol, is standard reasoning rather than a verified metabolic result.',
    'Checked 2026-12-15 against the FDA label: the mifepristone label for termination of pregnancy gives a terminal elimination half-life of 18 hours after a single dose, while the Korlym label (600 mg/day) gives 85 hours, so the lesson now says 18 hours after a single dose. The five-day ulipristal emergency window and the indications were not found in the text retrieved.',
    'That ulipristal is a partial rather than full antagonist, and that this follows from the C17 changes, is the standard pharmacological description; the structural basis asserted here is inference.',
    'Checked 2026-12-16: VERIFIED that all 3 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All three structures are drawn FLAT. The lesson names 11β, 17α and 17β throughout, and the entire argument is that a substituent at 11β points one particular way — which a 2D depiction cannot represent at all.',
  ],
  alsoSee: ['progestins', 'glucocorticoids'],
};
