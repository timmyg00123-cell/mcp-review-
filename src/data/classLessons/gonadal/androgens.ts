import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const TESTOSTERONE = 'CC12CCC3C(C1CCC2O)CCC4=CC(=O)CCC34C';
const DIHYDROTESTOSTERONE = 'CC12CCC(=O)CC1CCC3C2CCC4(C3CCC4O)C';
const ANDROSTENEDIONE = 'CC12CCC3C(C1CCC2=O)CCC4=CC(=O)CCC34C';
const ESTRADIOL = 'CC12CCC3C(C1CCC2O)CCC4=C3C=CC(=C4)O';

export const ANDROGENS_LESSON: ClassLesson = {
  classId: 'androgens',
  title: 'Androgens',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The androgen receptor (AR, UniProt P10275). Its pocket pins the steroid at both ends: an arginine-and-glutamine pair on the A-ring 3-ketone, and an asparagine plus a threonine on the 17β-hydroxyl — all four measured here.',
    intendedEffect:
      'Drive the androgenic and anabolic programmes — virilisation, spermatogenesis, muscle and bone mass, erythropoiesis, libido. The receptor is one and the same for both, which is why no steroid has ever cleanly separated anabolic from androgenic effects.',
    problemSolved:
      'Male hypogonadism, and the delivery problem that dominates the class: testosterone is destroyed on first pass, so it is given as gels, patches, buccal systems or injected esters — never as a plain oral tablet, because the 17α-alkylated analogues that survive the liver are hepatotoxic.',
  },
  prototype: {
    drugKey: 'testosterone',
    name: 'Testosterone',
    smiles: TESTOSTERONE,
    cid: 6013,
    pharmacophoreSummary:
      'The simplest steroid in this project: an A-ring enone, two angular methyls, and a 17β-hydroxyl. Nineteen carbons and two oxygens, with no side chain at C17 at all — the C19 skeleton that defines an androgen.',
  },
  pieces: [
    {
      id: 'a-ring-enone',
      label: 'The A-ring 3-ketone',
      roleType: 'PD',
      smarts: '[CX3](=O)[CX3]=[CX3]',
      question: 'Click the conjugated ketone in the A ring — the anchor you have now met in four receptors.',
      hint: 'The C=O in the first ring with a C=C beside it.',
      wrongClickNote: 'That is the A-ring 3-ketone.',
      explanation:
        'Arg752 holds it at 2.82 Å. Gln711, its textbook partner, is 5.05 Å away in this structure, where a water sits 3.20 Å from the ketone. Set beside this project\u2019s other measurements — Arg766/Gln725 in PR, Arg817/Gln776 in MR, Arg611/Gln570 in GR — the arginine anchor is established in four receptors and the glutamine in three.',
      whyItMustBeThere:
        'It is the shared anchor of the steroid receptor family and the reason selectivity is hard. It is also where 5α-reductase acts: reducing the C4-C5 double bond gives dihydrotestosterone, which binds AR several times more tightly. One enzyme, one bond, and a substantially more potent hormone.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Arg752 of the androgen receptor, with Gln711 nearby (PDB 2AM9 numbering).',
        theory:
          'When one contact is conserved across a whole receptor family, drug selectivity has to be built elsewhere — which is why the antiandrogens in the next lesson are not steroids at all, and why the aromatase and 5α-reductase inhibitors attack the enzymes instead of the receptor.',
        keyNumber: '3-ketone O to Arg752 NH2 2.82 Å (PDB 2AM9); Gln711 OE1 5.05 Å there, 3.36 Å in 1I37.',
        breaksIf:
          'The enone is aromatised by aromatase, which converts testosterone into estradiol and switches the hormone to a different receptor entirely.',
      },
    },
    {
      id: 'c17-hydroxyl',
      label: 'The 17β-hydroxyl (the deep anchor, and the weak point)',
      roleType: 'PD',
      smarts: '[OX2H][CX4H1]',
      question: 'Click the hydroxyl at the far end, on the five-membered ring.',
      hint: 'An –OH on a CH of the D ring.',
      wrongClickNote: 'That is the 17β-hydroxyl.',
      explanation:
        'Held by Asn705 at 2.66 Å and Thr877 at 2.82 Å. Thr877 is worth remembering: mutations at that residue are a recognised route to antiandrogen resistance in prostate cancer, converting some antagonists into agonists.',
      whyItMustBeThere:
        'It is both an anchor and the molecule\u2019s pharmacokinetic failure. 17β-hydroxysteroid dehydrogenase oxidises it to the 17-ketone, giving androstenedione, and hepatic first-pass does this so efficiently that oral testosterone is useless. Every oral androgen either protects this position with a 17α-alkyl group, which causes hepatotoxicity, or esterifies it, which is why injectable testosterone is supplied as the enanthate or cypionate.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Asn705 and Thr877 of the androgen receptor (PDB 2AM9 numbering).',
        theory:
          'A contact at the deep end of a nuclear-receptor pocket sits against the helices that form the activation surface, so mutating it can change not just affinity but whether a ligand activates at all. The Thr877 resistance mutations are the clinical demonstration.',
        keyNumber: '17β-OH to Asn705 OD1 2.66 Å and Thr877 OG1 2.82 Å (PDB 2AM9).',
        breaksIf: 'Oxidised to the 17-ketone, giving the far weaker androstenedione.',
      },
    },
    {
      id: 'angular-methyls',
      label: 'The two angular methyls (C19, and what removing it does)',
      roleType: 'CORE',
      smarts: '[CH3][CX4]([CX4])([CX4])[CX4]',
      question: 'Click the two ring-junction methyls.',
      hint: 'Methyls on fully substituted ring-junction carbons; there are two.',
      wrongClickNote: 'Those are the C18 and C19 angular methyls.',
      explanation:
        'Two methyls make this a C19 steroid. Aromatase removes the C19 one and aromatises the A ring to give estradiol; chemists remove it to give the 19-nortestosterone progestins.',
      whyItMustBeThere:
        'The C19 methyl is the hinge between three hormone classes. Keep it and you have an androgen; remove it with aromatisation and you have an estrogen; remove it synthetically and add a 17α-ethynyl and you have a progestin. Three of the lessons in this submodule describe the same skeleton with this one carbon handled differently.',
    },
  ],
  relatives: [
    {
      drugKey: 'dihydrotestosterone',
      name: 'Dihydrotestosterone (the potent metabolite)',
      smiles: DIHYDROTESTOSTERONE,
      changedSmarts: '[CX4][CX3](=O)[CX4]',
      whatChanged:
        'The A-ring double bond is reduced, so the enone becomes a plain saturated ketone — the work of 5α-reductase.',
      whatItBuys:
        'Several times the androgen receptor affinity, and a different tissue distribution. DHT is the androgen of prostate, skin and hair follicle, while testosterone itself serves muscle and bone. That division is the entire rationale for 5α-reductase inhibitors: block the conversion and you suppress prostatic and follicular androgen action while leaving muscle largely alone.',
    },
    {
      drugKey: 'androstenedione',
      name: 'Androstenedione (the inactivated form)',
      smiles: ANDROSTENEDIONE,
      changedSmarts: '[CX4][CX3](=O)[CX4]',
      whatChanged: 'The 17β-hydroxyl is oxidised to a 17-ketone — testosterone after dehydrogenase action.',
      whatItBuys:
        'The explanation for why oral testosterone fails. Losing the 17β-hydroxyl costs the Asn705 and Thr877 contacts measured above, and androstenedione is a weak androgen that functions mainly as a precursor. It is also aromatase\u2019s other substrate, converted to estrone rather than estradiol.',
    },
    {
      drugKey: 'estradiol',
      name: 'Estradiol (one enzyme away)',
      smiles: ESTRADIOL,
      changedSmarts: '[OX2H]c',
      whatChanged:
        'Aromatase has removed the C19 methyl and aromatised the A ring, converting the 3-ketone to a 3-phenol.',
      whatItBuys:
        'The link that explains male physiology more than students expect. A substantial part of a man\u2019s skeletal and cardiovascular estrogen comes from aromatising his own testosterone, which is why aromatase inhibitors cause bone loss in men and why estrogen receptor defects produce tall men who never close their epiphyses. The anchor changes from Arg752 (with Gln711 nearby) to a single glutamate, and the hormone changes class.',
    },
  ],
  transferCheck: {
    drugKey: 'dihydrotestosterone',
    name: 'Dihydrotestosterone',
    smiles: DIHYDROTESTOSTERONE,
    prompt:
      'DHT binds the androgen receptor more tightly than testosterone does. Click the ketone — and note what is missing beside it.',
    answerSmarts: '[CX4][CX3](=O)[CX4]',
    explanation:
      'The A-ring ketone, now with no conjugated double bond next to it: 5α-reductase has reduced the C4-C5 alkene. The saturated A ring adopts a different, more puckered shape that fits the androgen receptor better, and DHT binds several times more tightly as a result. It is also the basis of a whole drug class — finasteride blocks this reduction, lowering DHT in prostate and scalp while leaving circulating testosterone, and therefore muscle and libido, largely untouched.',
    hint: 'A C=O in the first ring. Look for the absence of a C=C beside it.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED. RCSB 2AM9: X-ray 1.64 A, human androgen receptor ligand-binding domain with testosterone (TES). Numbering frame: PDB 2AM9 author numbering (Asn705, Arg752, Thr877; residue letters confirmed in the coordinates); UniProt P10275 canonical numbers these residues one higher (N706, R753, T878), so the lesson\'s \'PDB 2AM9 numbering\' label is the right one. All 9 quoted distances in the lesson file were reproduced from the deposited mmCIF as ligand-to-environment pair distances to within 0.01 A; the atom-name assignment of each distance was not independently re-derived. Earlier note retained: Testosterone distances are measured from PDB 2AM9, the androgen receptor ligand-binding domain with testosterone (ligand TES). Ligand oxygens were identified by their deposited names O3 and O17, which follow steroid numbering; the molecule has only two oxygens so the assignment is unambiguous by position.',
    'Checked 2026-12-16: VERIFIED by a second independent measurement from the 2AM9 mmCIF today: the quoted contact distances reproduce to 0.01 A (see the androgens 2AM9 note for the numbering frame: PDB numbering, one lower than UniProt P10275). Earlier note retained: Re-measured 2026-12-15 from the deposited coordinates: in PDB 2AM9 testosterone’s 3-keto O is 2.82 Å from Arg752 NH2 and 3.20 Å from a water (HOH14), which also bonds Arg752 and the Met745 carbonyl; Gln711 OE1 is 5.05 Å away and NE2 6.11 Å, so no Gln711 contact is observed in that entry. In other androgen receptor complexes with dihydrotestosterone Gln711 OE1 is 3.36 Å (1I37), 3.55 Å (1T73) and 5.21 Å (2PIQ). The earlier figure of Gln711 NE2 at 3.21 Å was not reproduced and is withdrawn. The Arg/Gln pair is measured directly in GR (4UDC), MR (2AA2) and PR (1A28); in AR only the arginine is.',
    'The Thr877 antiandrogen-resistance mutations are standard prostate cancer pharmacology and are named because Thr877 appears in the measured contacts; the mutation data themselves were not verified here.',
    'That DHT binds AR several times more tightly than testosterone, and that the tissue division between DHT and testosterone underlies 5α-reductase inhibitor selectivity, is standard endocrinology stated without cited figures.',
    'Checked 2026-12-16: OPEN. An openFDA label search for methyltestosterone returned only an esterified estrogens/methyltestosterone combination with generic hepatic adenoma warnings in the text retrieved, not a statement about 17-alpha-alkylated androgens; no source for the hepatotoxicity of 17-alpha-alkylated androgens or the use of esters for injection was located in this pass. Earlier note retained: The hepatotoxicity of 17α-alkylated oral androgens, and the use of esters for injection, come from the existing module data and standard references.',
    'The role of aromatised testosterone in male bone and the phenotype of estrogen receptor defects is standard endocrinology stated without citation.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All four structures are drawn FLAT. The lesson turns repeatedly on 17β versus 17-keto and on the 5α-reduced A-ring conformation, none of which a 2D depiction can show — and for DHT in particular the entire claim is about three-dimensional ring pucker.',
  ],
  alsoSee: ['ar_antagonists', 'five_alpha_reductase_inhibitors'],
};
