import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const FULVESTRANT =
  'CC12CCC3C(C1CCC2O)C(CC4=C3C=CC(=C4)O)CCCCCCCCCS(=O)CCCC(C(F)(F)F)(F)F';
const BAZEDOXIFENE =
  'CC1=C(N(C2=C1C=C(C=C2)O)CC3=CC=C(C=C3)OCCN4CCCCCC4)C5=CC=C(C=C5)O';
const ESTRADIOL = 'CC12CCC3C(C1CCC2O)CCC4=C3C=CC(=C4)O';

export const ER_ANTAGONISTS_LESSON: ClassLesson = {
  classId: 'er_antagonists',
  title: 'Estrogen Receptor Antagonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The same buried ERα pocket estradiol occupies. What distinguishes these drugs is not where they bind but what they do to helix 12 afterwards — and the structural evidence for that comes from a side chain reaching out of the pocket to Asp351.',
    intendedEffect:
      'Prevent estrogen-driven transcription. A selective modulator does this in some tissues and not others; a pure degrader does it everywhere and also destroys the receptor. Which behaviour you get depends on a single appendage.',
    problemSolved:
      'Hormone-receptor-positive breast cancer, and — for the modulators — osteoporosis, where estrogenic action on bone is wanted while estrogenic action on breast and endometrium is not. Tissue-selective behaviour is the whole point of the class and the reason it is called modulation rather than antagonism.',
  },
  prototype: {
    drugKey: 'fulvestrant',
    name: 'Fulvestrant',
    smiles: FULVESTRANT,
    cid: 104741,
    pharmacophoreSummary:
      'Estradiol — phenol, 17β-hydroxyl, aromatic A ring, all intact — with a nine-carbon chain bearing a sulfinyl group and a fluorinated tail bolted onto C7α. The hormone is unchanged; everything that makes it a drug is the appendage.',
  },
  pieces: [
    {
      id: 'phenol',
      label: 'The 3-phenol (unchanged from the hormone)',
      roleType: 'PD',
      smarts: '[OX2H]c',
      question:
        'Click the phenol — and notice it is identical to estradiol’s, because an antagonist must still bind.',
      hint: 'An –OH directly on the aromatic ring.',
      wrongClickNote: 'That is the 3-phenol, the same anchor estradiol uses.',
      explanation:
        'In the raloxifene complex — a modulator of the same kind — the equivalent phenol contacts Glu353 at 2.35 and 2.41 Å, essentially identical to estradiol’s 2.33 to 2.35 Å. The antagonist grips the anchor exactly as the hormone does.',
      whyItMustBeThere:
        'Competition requires it. This is the same principle the mineralocorticoid antagonist lesson establishes: an antagonist keeps the entrance anchor unchanged, because without it the hormone simply wins. The difference between agonist and antagonist is never the anchor.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Glu353 of ERα (PDB 1ERR numbering, measured with raloxifene).',
        theory:
          'Orthosteric antagonism begins with reproducing the agonist\u2019s recognition contacts and ends with doing something different once bound. The first half is conserved by necessity; only the second half is designed.',
        keyNumber: 'Phenol to Glu353 OE1 2.35 and 2.41 Å (PDB 1ERR, raloxifene) against 2.33-2.35 Å for estradiol (PDB 1ERE).',
        breaksIf: 'The phenol is removed, abolishing competition with estradiol.',
      },
    },
    {
      id: 'c17-hydroxyl',
      label: 'The 17β-hydroxyl (also unchanged)',
      roleType: 'PD',
      smarts: '[OX2H][CX4H1]',
      question: 'Click the hydroxyl at the deep end — the second anchor, also kept intact.',
      hint: 'An –OH on a CH of the five-membered ring.',
      wrongClickNote: 'That is the 17β-hydroxyl.',
      explanation:
        'The deep anchor to His524, measured at 2.51 and 2.71 Å in the raloxifene complex. Fulvestrant keeps it; so does bazedoxifene, in the form of its second phenol.',
      whyItMustBeThere:
        'Both of estradiol\u2019s anchors are preserved in every drug in this class. That is what makes them competitive at the pocket — and it means the entire therapeutic difference between an estrogen and an antiestrogen is carried by a group that is not part of the pharmacophore at all.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'His524 of ERα (PDB 1ERR numbering).',
        theory:
          'When both recognition contacts are conserved between agonist and antagonist, the mechanism of antagonism must be steric rather than competitive in the simple sense — the ligand binds normally and then obstructs something.',
        keyNumber: 'The equivalent phenol to His524 ND1 2.51 and 2.71 Å (PDB 1ERR).',
        breaksIf: 'Oxidised to the ketone, weakening binding as it does for estrone.',
      },
    },
    {
      id: 'sulfinyl-chain',
      label: 'The C7α side chain (this is the drug)',
      roleType: 'PD',
      smarts: '[SX3](=O)[CX4]',
      question:
        'Everything you have clicked so far is estradiol. Click the sulfinyl group on the long chain — the part that is not.',
      hint: 'A sulfur with one double-bonded oxygen, in the long chain hanging off the steroid.',
      wrongClickNote: 'That is the sulfinyl group of the C7α side chain.',
      explanation:
        'A long side chain extending out of the pocket is what antagonises. In the raloxifene structure the equivalent appendage reaches Asp351 — its basic nitrogen sits 2.66 Å away — and in doing so physically prevents helix 12 from folding into the agonist position that completes the coactivator surface.',
      whyItMustBeThere:
        'It is the mechanism, and its length determines the behaviour. A shorter basic side chain, as in raloxifene and bazedoxifene, blocks helix 12 and gives tissue-selective modulation; fulvestrant\u2019s much longer, bulkier chain prevents the receptor folding at all, so the protein is destabilised and degraded — it is a degrader rather than a modulator. Same pocket, same anchors, and the appendage decides everything.',
      bindingTheory: {
        interactionType: 'steric-mimic',
        partner:
          'Asp351 of ERα and the groove helix 12 must occupy. In the raloxifene complex the side-chain nitrogen contacts Asp351 at 2.66 Å (PDB 1ERR); fulvestrant\u2019s own complex was not examined.',
        theory:
          'A ligand can bind a nuclear receptor correctly and still prevent activation by obstructing the surface rearrangement that follows. Because that obstruction happens outside the ligand pocket, it can be tuned independently of affinity — which is exactly why a side chain, and not the steroid, carries the pharmacology here.',
        keyNumber: 'Side-chain nitrogen to Asp351 OD1 2.66 Å (PDB 1ERR, raloxifene).',
        breaksIf:
          'The chain is shortened to a methyl, giving back an agonist — which is 7α-methylestradiol, not an antiestrogen.',
      },
    },
    {
      id: 'fluorinated-tail',
      label: 'The pentafluoropentyl tail',
      roleType: 'PK',
      smarts: '[F][CX4]([F])([F])',
      question: 'Click the heavily fluorinated end of the chain.',
      hint: 'A carbon bearing three fluorines, at the far end of the side chain.',
      wrongClickNote: 'That is the fluorinated terminus of the side chain.',
      explanation:
        'Five fluorines make the tail metabolically inert and extremely lipophilic. Fulvestrant has essentially no oral bioavailability and is given as a monthly intramuscular depot.',
      whyItMustBeThere:
        'It is why the drug exists in the form it does. Making the side chain long and greasy enough to degrade the receptor also makes the molecule unabsorbable, so the route of administration follows from the mechanism. Bazedoxifene, with a shorter basic chain, is an oral tablet — the clearest possible illustration that in this class the appendage sets both the pharmacodynamics and the pharmacokinetics.',
    },
  ],
  relatives: [
    {
      drugKey: 'bazedoxifene',
      name: 'Bazedoxifene (a modulator, not a degrader)',
      smiles: BAZEDOXIFENE,
      changedSmarts: '[NX3]([CX4])([CX4])[CX4]',
      whatChanged:
        'No steroid at all — an indole bearing two phenols, with a shorter side chain ending in a basic azepane.',
      whatItBuys:
        'Tissue selectivity and oral dosing. The two phenols reproduce estradiol\u2019s 3-phenol and 17β-hydroxyl at roughly the right separation, exactly as diethylstilbestrol does, and the basic azepane reaches Asp351 as raloxifene\u2019s piperidine does. The result is estrogenic in bone and antiestrogenic in breast and endometrium — which is why it is combined with conjugated estrogens for menopausal therapy without needing a progestin for endometrial protection.',
    },
    {
      drugKey: 'estradiol',
      name: 'Estradiol (the molecule inside fulvestrant)',
      smiles: ESTRADIOL,
      changedSmarts: '[OX2H]c',
      whatChanged: 'Nothing has been removed — fulvestrant IS estradiol plus a side chain at C7α.',
      whatItBuys:
        'The cleanest agonist-antagonist comparison available anywhere in this project. Both molecules make the same two anchoring contacts at the same distances; one activates the receptor and one destroys it. Nothing about the recognition differs, and everything about the outcome does, because of a group that never touches the anchors at all.',
    },
  ],
  transferCheck: {
    drugKey: 'bazedoxifene',
    name: 'Bazedoxifene',
    smiles: BAZEDOXIFENE,
    prompt:
      'Bazedoxifene contains no steroid nucleus. Click the basic nitrogen on its side chain — the feature that makes it an antagonist rather than an estrogen.',
    answerSmarts: '[NX3]([CX4])([CX4])[CX4]',
    explanation:
      'The azepane nitrogen. Bazedoxifene\u2019s two phenols reproduce estradiol\u2019s anchors on an indole instead of a steroid, so it binds the pocket — and then this basic side chain reaches out to Asp351, where raloxifene\u2019s equivalent nitrogen is measured at 2.66 Å, and blocks helix 12 from folding into the agonist position. Remove the side chain and you have an estrogen; add a short basic one and you have a tissue-selective modulator; add fulvestrant\u2019s long fluorinated one and you have a degrader. The steroid is interchangeable and the appendage is the drug.',
    hint: 'A nitrogen bonded to three saturated carbons, inside the seven-membered ring at the end of the chain.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 1ERR: X-ray 2.6 A, human estrogen receptor ligand-binding domain with raloxifene (RAL); 1ERE: X-ray 3.1 A with estradiol (EST); 4XI3: X-ray 2.49 A, ER alpha ligand-binding domain with bazedoxifene (29S), so a bazedoxifene structure exists and was not measured. No fulvestrant entry was searched in this pass. The 4 quoted distances reproduce. Earlier note retained: NO fulvestrant or bazedoxifene co-structure was examined. Every distance quoted is measured from PDB 1ERR, ERα with RALOXIFENE — a selective modulator that is NOT in this module’s drug list — and from PDB 1ERE for estradiol. Raloxifene is used because it shares the architecture (steroid-mimicking core plus basic side chain to Asp351) with bazedoxifene; fulvestrant’s side chain is quite different and its pose is inferred, not observed. Checked 2026-12-15: bazedoxifene-bound ER alpha structures exist (PDB 4XI3, 6PSJ); none was found for fulvestrant with ER. None was examined for this lesson.',
    'The helix 12 obstruction mechanism, and the distinction between modulators blocking helix 12 and fulvestrant destabilising the receptor for degradation, is standard nuclear-receptor pharmacology; no apo-versus-holo helix 12 comparison was made here, so the causal step is reasoning from the general mechanism.',
    'That side-chain LENGTH distinguishes modulation from degradation is the standard account of this class and is consistent with the structures, but was not independently verified.',
    'Checked 2026-12-15 against the FDA label: the fulvestrant label describes intramuscular dosing with a monthly 250 mg regimen in its older form (500 mg with a loading schedule in the current one). Negligible oral bioavailability and the bazedoxifene combination were not checked here.',
    'The claim that 7α-methylestradiol is an agonist rather than an antagonist is offered to make the length argument concrete; it was not verified.',
    'Checked 2026-12-16: VERIFIED that all 3 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: Both structures are drawn FLAT. Fulvestrant’s C7α stereochemistry is named in the lesson and is exactly what the depiction cannot show, as is the 17β configuration.',
  ],
  alsoSee: ['estrogens', 'aromatase_inhibitors'],
};
