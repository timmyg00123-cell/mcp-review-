import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const PROGESTERONE = 'CC(=O)C1CCC2C1(CCC3C2CCC4=CC(=O)CCC34C)C';
const NORETHINDRONE = 'CC12CCC3C(C1CCC2(C#C)O)CCC4=CC(=O)CCC34';
const LEVONORGESTREL = 'CCC12CCC3C(C1CCC2(C#C)O)CCC4=CC(=O)CCC34';
const TESTOSTERONE = 'CC12CCC3C(C1CCC2O)CCC4=CC(=O)CCC34C';

export const PROGESTINS_LESSON: ClassLesson = {
  classId: 'progestins',
  title: 'Progestins',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The progesterone receptor (PR, UniProt P06401), a nuclear receptor whose pocket grips the A-ring 3-ketone with an arginine-and-glutamine pair — the same arrangement measured in this project for the glucocorticoid, mineralocorticoid and androgen receptors.',
    intendedEffect:
      'Switch on the progestational programme: secretory transformation of the endometrium, thickened cervical mucus, suppressed gonadotrophin release and inhibited ovulation. The contraceptive effect is mostly the last two; the endometrial protection in menopausal therapy is the first.',
    problemSolved:
      'Contraception, endometrial protection when an estrogen is given, abnormal uterine bleeding, and endometriosis. The design problem of the class was oral activity: progesterone itself is destroyed on first pass, so every clinically used progestin is a modified androgen or progesterone rather than the hormone.',
  },
  prototype: {
    drugKey: 'progesterone',
    name: 'Progesterone',
    smiles: PROGESTERONE,
    cid: 5994,
    pharmacophoreSummary:
      'The steroid nucleus with an A-ring enone, both angular methyls, and an acetyl group at C17 — a C21 steroid. No hydroxyl anywhere except in the side chain’s absence: compare cortisol, which has the same skeleton plus three hydroxyls.',
  },
  pieces: [
    {
      id: 'a-ring-enone',
      label: 'The A-ring 3-ketone (the shared steroid anchor)',
      roleType: 'PD',
      smarts: '[CX3](=O)[CX3]=[CX3]',
      question:
        'Click the conjugated ketone in the first ring — the contact four different steroid receptors in this project all make the same way.',
      hint: 'A C=O in the A ring with a C=C beside it.',
      wrongClickNote: 'That is the A-ring 3-ketone.',
      explanation:
        'Held by Arg766 at 2.77 and 2.78 Å in the two chains of the progesterone complex, with Gln725 at 3.20 to 3.28 Å. Compare the same project\u2019s measurements: Arg611/Gln570 in GR, Arg817/Gln776 in MR, Arg752 in AR. Four receptors, one arginine anchor.',
      whyItMustBeThere:
        'It is the reason cross-reactivity between steroid receptors is the default. A molecule presenting a 3-ketone on a steroid A ring will be recognised by all four of these receptors to some degree, and the entire medicinal chemistry of the field is about biasing that recognition. Progesterone itself binds the mineralocorticoid and glucocorticoid receptors appreciably, and drospirenone\u2019s antimineralocorticoid action is this cross-talk put to use.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Arg766 and Gln725 of the progesterone receptor (PDB 1A28 numbering).',
        theory:
          'Receptors that arose by gene duplication keep the contact that recognises their shared ancestral ligand. Measuring the same arginine-and-glutamine pair in four of them, at distances within a few tenths of an angstrom, is about as direct a demonstration of that as structural pharmacology offers.',
        keyNumber: '3-ketone O to Arg766 NH2 2.77 and 2.78 Å; to Gln725 3.20-3.28 Å (PDB 1A28, two chains).',
        breaksIf: 'The enone is reduced or aromatised — aromatising it gives an estrogen, as the estrogen lesson describes.',
      },
    },
    {
      id: 'c20-ketone',
      label: 'The C20 acetyl group (the deep anchor)',
      roleType: 'PD',
      smarts: '[CH3][CX3](=O)[CX4H1]',
      question:
        'Click the methyl ketone at the other end — the side chain that makes this a C21 steroid.',
      hint: 'A CH₃ attached to a C=O, on the five-membered D ring.',
      wrongClickNote: 'That is the C20 acetyl side chain.',
      explanation:
        'It occupies the deep end of the pocket where cortisol places its C21 ketol and aldosterone its C21 hydroxyl. Progesterone has no hydroxyl there at all — just the ketone — which is the minimum that fills the space.',
      whyItMustBeThere:
        'It is also the molecule’s weakness. The C20 ketone is rapidly reduced and the whole steroid extensively metabolised on first pass, so oral progesterone needs micronisation and high doses. Every synthetic progestin either protects this end or replaces it entirely, which is where the two structural families of the class come from.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The deep end of the PR pocket, equivalent to where GR places Thr739 and MR Thr945.',
        theory:
          'The deep end of a nuclear-receptor pocket couples occupancy to the helix 12 rearrangement, so every agonist in these families puts something there. What varies is whether it is a ketone, a ketol or a hydroxyl, and that variation is much of what distinguishes the steroid classes.',
        breaksIf:
          'Replaced by a 17α-ethynyl and a 17β-hydroxyl, which is precisely what the 19-nortestosterone progestins do.',
      },
    },
    {
      id: 'angular-methyls',
      label: 'The two angular methyls',
      roleType: 'CORE',
      smarts: '[CH3][CX4]([CX4])([CX4])[CX4]',
      question:
        'Click the methyls at the ring junctions, and count them.',
      hint: 'Methyl groups on fully substituted ring-junction carbons.',
      wrongClickNote: 'Those are the C18 and C19 angular methyls.',
      explanation:
        'Two of them — at C10 and C13 — making this a C19-plus-C2 steroid, or C21 in total. Estradiol has lost the C10 methyl to aromatisation; the 19-nor progestins have had it removed deliberately.',
      whyItMustBeThere:
        'Removing the C19 methyl is the single most important modification in this class. 19-Nortestosterone derivatives — norethindrone, levonorgestrel, desogestrel — are built from testosterone with that methyl deleted and a 17α-ethynyl added, which shifts their activity from androgenic toward progestational. Counting the angular methyls therefore tells you which family a progestin belongs to.',
    },
  ],
  relatives: [
    {
      drugKey: 'norethindrone',
      name: 'Norethindrone (a 19-nortestosterone)',
      smiles: NORETHINDRONE,
      changedSmarts: '[CX2]#[CX2H]',
      whatChanged:
        'Built from testosterone rather than progesterone: the C19 methyl is removed, and C17 carries an ethynyl group and a hydroxyl instead of an acetyl.',
      whatItBuys:
        'Oral activity. The 17α-ethynyl blocks oxidation of the adjacent 17β-hydroxyl exactly as it does in ethinyl estradiol, so the molecule survives first pass. The 19-nor change shifts receptor preference from androgen toward progesterone. It is the same two tricks that made oral contraception possible, applied to the other half of the pill.',
    },
    {
      drugKey: 'levonorgestrel',
      name: 'Levonorgestrel (13-ethyl, more potent)',
      smiles: LEVONORGESTREL,
      changedSmarts: '[CH2][CX4]([CX4])([CX4])[CX4]',
      whatChanged:
        'Norethindrone with the C13 methyl extended to an ethyl — a gonane rather than an estrane.',
      whatItBuys:
        'Several times the progestational potency, and the first-generation progestin still most widely used, including in emergency contraception and intrauterine systems. The cost of being testosterone-derived shows here: levonorgestrel retains measurable androgenic activity, which is why the later desogestrel and drospirenone were developed to reduce it.',
    },
    {
      drugKey: 'testosterone',
      name: 'Testosterone (the scaffold the 19-nor progestins came from)',
      smiles: TESTOSTERONE,
      changedSmarts: '[CH3][CX4]([CX4])([CX4])[CX4]',
      whatChanged:
        'The parent androgen — C19 methyl present, C17 carrying a plain hydroxyl with no ethynyl.',
      whatItBuys:
        'The explanation for why progestins have androgenic side effects at all. Remove C19 and add a 17α-ethynyl and you have norethindrone; the molecule becomes mainly progestational but never stops being recognised by the androgen receptor. Acne, hirsutism and adverse lipid changes with the older progestins follow directly from their ancestry, and are the reason the structural family matters clinically.',
    },
  ],
  transferCheck: {
    drugKey: 'norethindrone',
    name: 'Norethindrone',
    smiles: NORETHINDRONE,
    prompt:
      'Norethindrone is orally active where progesterone is not. Click the group responsible — the same one that made ethinyl estradiol possible.',
    answerSmarts: '[CX2]#[CX2H]',
    explanation:
      'The 17α-ethynyl group. It sits next to the 17β-hydroxyl and sterically blocks the dehydrogenase that would oxidise it, so the molecule survives first-pass metabolism — exactly the device used in ethinyl estradiol. Note that norethindrone is built on TESTOSTERONE, not progesterone: the C19 methyl has been removed to shift receptor preference toward PR, and C17 carries an ethynyl and a hydroxyl rather than progesterone\u2019s acetyl. One acetylene appears in both halves of the combined oral contraceptive, doing the same job on two different hormones.',
    hint: 'A terminal carbon-carbon triple bond on the five-membered ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 1A28: X-ray 1.8 A, human progesterone receptor ligand-binding domain with progesterone (component STR); 4 quoted values in the lesson file reproduce. Earlier note retained: Progesterone distances are measured from PDB 1A28 (progesterone receptor with progesterone), reported across both chains. Ligand oxygens were identified by their deposited names O3 and O20, which follow steroid numbering convention; unlike the corticoid lessons in this project these were NOT re-derived from bond distances, because the ligand has only two oxygens and they are unambiguous by position.',
    'Checked 2026-12-16: VERIFIED letters. UniProt P06401 Arg766 and Gln725; GR P04150 Arg611 and Gln570; MR P08235 Arg817 and Gln776 are R and Q in the sequence, so the arginine/glutamine pairing is confirmed at the residue-identity level. Earlier note retained: Re-measured 2026-12-15 from the deposited coordinates: Arg766/Gln725 in PR (1A28: 2.77/2.78 Å and 3.20-3.28 Å, both chains), Arg611/Gln570 in GR (4UDC) and Arg817/Gln776 in MR (2AA2) are reproduced. In AR (2AM9) only Arg752 contacts the ketone (2.82 Å); Gln711 is 5.05 Å away, so the lesson now says four receptors share the arginine. The claim that this reflects shared ancestry is interpretation.',
    'The C20 acetyl occupying the position of cortisol\u2019s C21 ketol is inferred from the parallel geometry of these pockets, not measured in 1A28.',
    'That the 17α-ethynyl blocks oxidation of the 17β-hydroxyl and confers oral activity is the standard account for both norethindrone and ethinyl estradiol; it was not verified against a metabolic study.',
    'Relative potencies, the generational classification of progestins, and the androgenic side-effect profile of levonorgestrel come from the existing module data and standard references.',
    'Drospirenone\u2019s antimineralocorticoid activity is mentioned as an example of deliberate cross-reactivity; drospirenone is in the module drug list but is not written up here as a relative.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All four structures are drawn FLAT. The lesson refers throughout to 17α and 17β positions, which is exactly what a 2D depiction cannot distinguish — and for this class the difference between 17α-ethynyl and 17β-hydroxyl on the same carbon is the entire basis of oral activity.',
  ],
  alsoSee: ['antiprogestins', 'androgens'],
};
