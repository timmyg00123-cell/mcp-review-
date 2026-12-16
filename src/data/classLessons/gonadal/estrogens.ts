import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const ESTRADIOL = 'CC12CCC3C(C1CCC2O)CCC4=C3C=CC(=C4)O';
const ETHINYL_ESTRADIOL = 'CC12CCC3C(C1CCC2(C#C)O)CCC4=C3C=CC(=C4)O';
const DIETHYLSTILBESTROL = 'CCC(=C(CC)C1=CC=C(C=C1)O)C2=CC=C(C=C2)O';
const TESTOSTERONE = 'CC12CCC3C(C1CCC2O)CCC4=CC(=O)CCC34C';

export const ESTROGENS_LESSON: ClassLesson = {
  classId: 'estrogens',
  title: 'Estrogens',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Estrogen receptors α and β (ERα, UniProt P03372), nuclear receptors that bind DNA as dimers. The ligand pocket is fully buried and pins the hormone at both ends — but with a quite different chemistry from every other steroid receptor in this project.',
    intendedEffect:
      'Switch on the estrogenic transcriptional programme: endometrial and breast proliferation, bone preservation through reduced osteoclast activity, favourable lipid changes, and negative feedback on gonadotrophin release — the last being the basis of hormonal contraception.',
    problemSolved:
      'Contraception, menopausal symptoms, and hypogonadism. The limits are mechanistic rather than incidental: the same proliferative signal that treats atrophy drives endometrial and breast cancer risk, and the same hepatic first-pass effect that alters lipids favourably also raises clotting factors.',
  },
  prototype: {
    drugKey: 'estradiol',
    name: 'Estradiol',
    smiles: ESTRADIOL,
    cid: 5757,
    pharmacophoreSummary:
      'The steroid nucleus with an AROMATIC A ring, no C19 methyl, a 3-phenol and a 17β-hydroxyl. Those three features together are what distinguish an estrogen from every other steroid, and each follows from the aromatisation step that makes it.',
  },
  pieces: [
    {
      id: 'phenol',
      label: 'The 3-phenol (the estrogen anchor)',
      roleType: 'PD',
      smarts: '[OX2H]c',
      question:
        'Every other steroid in this project is anchored by a 3-KETONE. Click what estradiol has in its place.',
      hint: 'An –OH attached directly to the aromatic ring.',
      wrongClickNote: 'That is the 3-phenol of the aromatic A ring.',
      explanation:
        'It hydrogen-bonds Glu353 at 2.33 to 2.35 Å — measured across all six copies of the receptor in the crystal, one of the most consistent contacts in this project. A carboxylate partner, not the arginine-plus-glutamine pair the other steroid receptors use.',
      whyItMustBeThere:
        'This is the structural definition of an estrogen. A phenol can DONATE a hydrogen bond, where a ketone can only accept, so the receptor evolved a glutamate to receive it. Progesterone, testosterone, cortisol and aldosterone all present a ketone at C3 and all are held by an arginine; estradiol presents a phenol and is held by a glutamate. One functional-group change at one position, and an entirely different receptor family.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Glu353 of ERα, with Arg394 and a structural water completing the network (PDB 1ERE numbering).',
        theory:
          'Nuclear receptors pin their ligand at both ends of a buried pocket, and the chemistry of the anchor tracks the chemistry of the hormone. Aromatising the A ring converts a ketone into a phenol and so converts an acceptor into a donor — which is why the estrogen receptor cannot be satisfied by the ligands of its relatives, and vice versa.',
        keyNumber: '3-phenol O to Glu353 OE2 2.33-2.35 Å across six chains (PDB 1ERE).',
        breaksIf:
          'The phenol is methylated — as in mestranol, which is a prodrug requiring demethylation — or the A ring is reduced to a ketone, giving a non-estrogen.',
      },
    },
    {
      id: 'aromatic-a-ring',
      label: 'The aromatic A ring',
      roleType: 'PD',
      smarts: 'c1ccccc1',
      question:
        'Click the ring that is flat and aromatic, unlike the A ring of every other steroid here.',
      hint: 'The six-membered ring that is aromatic rather than saturated.',
      wrongClickNote: 'That is the aromatic A ring.',
      explanation:
        'Aromatisation flattens the A ring and, because an aromatic carbon cannot carry a substituent at the ring fusion, forces the loss of the C19 methyl. Estrogens are therefore C18 steroids while androgens are C19 and progestins C21.',
      whyItMustBeThere:
        'It is the product of the committed step of estrogen biosynthesis. Aromatase converts androgens to estrogens by aromatising this ring and expelling C19 as formate — which is exactly why aromatase inhibitors are an estrogen-deprivation therapy, and why this ring is the link between the androgen and estrogen lessons.',
      bindingTheory: {
        interactionType: 'pi-stacking',
        partner: 'The hydrophobic ER pocket, with Phe404 among the residues around the A ring.',
        theory:
          'Aromatising one ring of a steroid changes three things at once: the shape becomes planar at that end, a ketone becomes a phenol, and an angular methyl is lost. A single enzymatic step therefore produces a ligand for a different receptor entirely, which is an unusually economical piece of endocrine design.',
        breaksIf: 'The ring is reduced; the molecule then resembles an androgen and binds AR rather than ER.',
      },
    },
    {
      id: 'c17-hydroxyl',
      label: 'The 17β-hydroxyl (the deep anchor)',
      roleType: 'PD',
      smarts: '[OX2H][CX4H1]',
      question: 'Click the hydroxyl at the far end, on a saturated ring carbon.',
      hint: 'An –OH on a CH of the five-membered D ring.',
      wrongClickNote: 'That is the 17β-hydroxyl.',
      explanation:
        'It pins the deep end of the pocket, hydrogen-bonding His524 — the contact is measured at 2.51 to 2.71 Å in the raloxifene complex, where a phenol occupies the same position. Together with the 3-phenol it is the two-point clamp every nuclear receptor in this project uses.',
      whyItMustBeThere:
        'Oxidising it to a ketone gives estrone, which is a far weaker estrogen — and that interconversion, by 17β-hydroxysteroid dehydrogenase, is how tissues regulate their own estrogen exposure. It is also the position ethinyl estradiol modifies to survive first-pass metabolism, which is the single change that made oral contraception possible.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'His524 at the deep end of the ERα pocket (PDB 1ERR numbering, measured with raloxifene).',
        theory:
          'The deep end of a nuclear-receptor pocket abuts the helices that form the coactivator surface, so a contact there couples occupancy to activation. It recurs in every nuclear receptor lesson in this project — Thr739 in GR, Thr945 in MR, His524 here.',
        keyNumber: 'The equivalent phenol to His524 ND1 2.51 and 2.71 Å in the two chains (PDB 1ERR).',
        breaksIf: 'Oxidised to the 17-ketone, giving estrone.',
      },
    },
    {
      id: 'c13-methyl',
      label: 'The C13 methyl (the only one left)',
      roleType: 'CORE',
      smarts: '[CH3][CX4]([CX4])([CX4])[CX4]',
      question:
        'Click the single angular methyl — and note that other steroids have two.',
      hint: 'A methyl on a fully substituted ring-junction carbon.',
      wrongClickNote: 'That is the C18 methyl at the C13 ring junction.',
      explanation:
        'Testosterone and progesterone carry angular methyls at both C10 and C13. Estradiol has lost the C10 one to aromatisation, so only this remains — which is why estrogens have eighteen carbons and androgens nineteen.',
      whyItMustBeThere:
        'Counting the methyls is the quickest way to classify a steroid by eye. One angular methyl and an aromatic ring means estrogen; two methyls and a 3-ketone means androgen or progestin; two methyls plus a C17 side chain means corticosteroid or progestin. It is a reliable visual shortcut and it follows directly from the biosynthesis.',
    },
  ],
  relatives: [
    {
      drugKey: 'ethinylestradiol',
      name: 'Ethinyl estradiol (the oral one)',
      smiles: ETHINYL_ESTRADIOL,
      changedSmarts: '[CX2]#[CX2H]',
      whatChanged: 'A single ethynyl group added at C17, alongside the 17β-hydroxyl.',
      whatItBuys:
        'Oral activity, and with it the combined oral contraceptive. The 17α-ethynyl group sterically blocks 17β-hydroxysteroid dehydrogenase from oxidising the adjacent hydroxyl, so the molecule survives first pass instead of being inactivated to the ketone. One acetylene converted a hormone that had to be injected into a tablet — arguably the most consequential single substitution in this project.',
    },
    {
      drugKey: 'diethylstilbestrol',
      name: 'Diethylstilbestrol (not a steroid at all)',
      smiles: DIETHYLSTILBESTROL,
      changedSmarts: '[OX2H]c',
      whatChanged:
        'No steroid nucleus whatever — two phenols on a stilbene, held apart by a double bond carrying two ethyl groups.',
      whatItBuys:
        'Proof that the pharmacophore is a distance, not a skeleton. DES places two hydroxyls about the same distance apart as estradiol\u2019s 3-phenol and 17β-hydroxyl, and it is a potent estrogen. Its history is also the module\u2019s most serious cautionary tale: given in pregnancy for decades, it caused vaginal clear-cell adenocarcinoma in daughters exposed in utero — the first recognised transplacental carcinogen.',
    },
    {
      drugKey: 'testosterone',
      name: 'Testosterone (one enzymatic step away)',
      smiles: TESTOSTERONE,
      changedSmarts: '[CX3](=O)[CX3]=[CX3]',
      whatChanged:
        'A non-aromatic A ring with a 3-ketone, and the C19 methyl still present — the substrate aromatase converts into estradiol.',
      whatItBuys:
        'The link that makes the whole module cohere. Aromatase removes C19 and aromatises the A ring, converting the 3-ketone into a phenol and testosterone into estradiol. The anchor changes from an arginine-and-glutamine pair to a glutamate, and the hormone changes receptor. Two molecules, one enzyme, and opposite endocrine programmes.',
    },
  ],
  transferCheck: {
    drugKey: 'testosterone',
    name: 'Testosterone',
    smiles: TESTOSTERONE,
    prompt:
      'Aromatase converts this molecule into estradiol. Click the group that has to change, and name what it becomes.',
    answerSmarts: '[CX3](=O)[CX3]=[CX3]',
    explanation:
      'The A-ring 3-ketone with its conjugated double bond. Aromatase aromatises that ring and expels the C19 methyl, and in doing so the 3-ketone becomes a 3-phenol. The consequence at the receptor is decisive: a ketone can only accept a hydrogen bond and is held by an arginine and usually a glutamine — in the androgen receptor Arg752 at 2.82 Å, with Gln711 at 3.36 Å or more depending on the structure — while a phenol can donate and is held instead by Glu353 at 2.33 Å. One enzymatic step converts an androgen anchor into an estrogen anchor, which is why blocking aromatase is estrogen deprivation.',
    hint: 'The carbonyl in the first ring, with a C=C next to it.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 1ERE: X-ray 3.1 A, human ER alpha ligand-binding domain with 17beta-estradiol (EST); 8 quoted values in the lesson file reproduce from the mmCIFs (one quoted number is a tolerance statement, not a distance). 3.1 A resolution limits contact precision. Earlier note retained: Estradiol distances are measured from PDB 1ERE (ERα with estradiol), reported across all six chains, which agreed to within 0.02 Å. The 17β-hydroxyl contact to His524 is measured from PDB 1ERR (ERα with RALOXIFENE), where a phenol occupies the equivalent position — estradiol’s own 17β-OH contact was not among the closest contacts returned, so the number quoted is raloxifene’s.',
    'Arg394 and Phe404 are named from the standard description of the ERα pocket rather than from contacts measured here.',
    'Re-measured 2026-12-15 from the deposited coordinates: the Arg/Gln anchor is measured directly in GR (Arg611/Gln570, 4UDC), MR (Arg817/Gln776, 2AA2) and PR (Arg766/Gln725, 1A28). In AR (2AM9) Arg752 is 2.82 Å from the ketone but Gln711 OE1 is 5.05 Å away (3.36 and 3.55 Å in 1I37 and 1T73), so the generalisation is supported for the arginine in four receptors and for the glutamine in three. The claim that ER’s glutamate is an ADAPTATION to a phenol is interpretation.',
    'That the 17α-ethynyl group blocks 17β-HSD oxidation and so confers oral activity is the standard account and was not verified against a metabolic study.',
    'Estrone being a weaker estrogen than estradiol, and tissue regulation by 17β-HSD, is standard endocrinology stated without a cited source.',
    'Mestranol being a prodrug requiring 3-O-demethylation comes from the module drug list and standard references.',
    'The diethylstilbestrol history, including transplacental clear-cell adenocarcinoma, is standard medical history stated without citation.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All four structures are drawn FLAT. Steroid pharmacology is entirely stereochemical — the lesson repeatedly says 17β, and β versus α is exactly what the depiction cannot show.',
  ],
  alsoSee: ['aromatase_inhibitors', 'er_antagonists'],
};
