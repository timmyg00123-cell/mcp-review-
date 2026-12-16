import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const FEZOLINETANT = 'CC1C2=NN=C(N2CCN1C(=O)C3=CC=C(C=C3)F)C4=NC(=NS4)C';
const ESTRADIOL = 'CC12CCC3C(C1CCC2O)CCC4=C3C=CC(=C4)O';
const ELAGOLIX =
  'CC1=C(C(=O)N(C(=O)N1CC2=C(C=CC=C2F)C(F)(F)F)CC(C3=CC=CC=C3)NCCCC(=O)O)C4=C(C(=CC=C4)OC)F';

export const NK3_ANTAGONISTS_LESSON: ClassLesson = {
  classId: 'nk3_antagonists',
  title: 'NK3 Receptor Antagonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The neurokinin-3 receptor on KNDy neurons of the hypothalamic infundibular nucleus — the cells that co-express kisspeptin, neurokinin B and dynorphin and drive GnRH pulses. No co-structure was examined, so no residue is named.',
    intendedEffect:
      'Restore thermoregulatory balance without touching estrogen. After menopause, loss of estrogen negative feedback leaves KNDy neurons hypertrophied and over-signalling through neurokinin B, and those neurons sit beside the preoptic thermoregulatory centre. Blocking NK3 quietens them, and hot flushes fall.',
    problemSolved:
      'Vasomotor symptoms of menopause, in a way nothing else in this project does: it treats the symptom without replacing the hormone. For women in whom estrogen is contraindicated — after breast cancer, or with thrombotic risk — it is the first effective non-hormonal option with a mechanistic rationale rather than an empirical one.',
  },
  prototype: {
    drugKey: 'fezolinetant',
    name: 'Fezolinetant',
    smiles: FEZOLINETANT,
    cid: 117604931,
    pharmacophoreSummary:
      'A fused triazolo-piperazine bearing a methyl, acylated with a fluorobenzoyl group, and carrying a methylthiadiazole. Twenty-four heavy atoms, three heterocycles, and no resemblance to a steroid or a peptide — which is the point.',
  },
  pieces: [
    {
      id: 'triazole-ring',
      label: 'The fused triazole',
      roleType: 'PD',
      smarts: '[nX2][nX2]',
      question:
        'Click the two adjacent nitrogens in the five-membered ring fused to the saturated one.',
      hint: 'Two nitrogens bonded to each other inside a five-membered aromatic ring.',
      wrongClickNote: 'That is the triazole ring of the fused triazolopiperazine core.',
      explanation:
        'A 1,2,4-triazole fused to a piperazine gives a rigid bicyclic scaffold with several hydrogen-bond acceptors and no donors — a common arrangement in central nervous system drugs, where crossing the blood-brain barrier matters.',
      whyItMustBeThere:
        'The target is hypothalamic, so the drug must enter the brain, and that constrains the chemistry: low molecular weight, few hydrogen-bond donors, moderate lipophilicity. A fused triazole delivers rigidity and acceptors without adding donors, which is why it appears so often in centrally acting molecules.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The NK3 receptor binding pocket. No residue is named — no co-structure was examined.',
        theory:
          'For a central target the first design constraint is permeability rather than affinity, so scaffolds are chosen for what they do NOT have — donors, charge, excessive size. Reading a central drug\u2019s structure for absences is often more informative than reading it for features.',
        breaksIf:
          'Hydrogen-bond donors are added to the core, which would reduce brain penetration.',
      },
    },
    {
      id: 'thiadiazole',
      label: 'The methylthiadiazole',
      roleType: 'PD',
      smarts: '[#16]',
      question: 'Click the sulfur — in the second five-membered heterocycle.',
      hint: 'The only sulfur atom in the molecule.',
      wrongClickNote: 'That is the sulfur of the methyl-1,2,4-thiadiazole.',
      explanation:
        'A thiadiazole is an electron-poor, weakly basic aromatic that acts as a hydrogen-bond acceptor and a bioisostere for other five-membered heterocycles. It occupies a distinct subsite from the fluorobenzoyl group at the other end.',
      whyItMustBeThere:
        'It is one of two aryl groups the rigid core holds apart, and the molecule works by filling a pocket at two points — the same architecture the vaptan and non-peptide GnRH lessons describe. A small molecule displacing a peptide ligand almost always does it this way: a rigid frame presenting two or three groups into separate subsites.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'A subsite of the NK3 pocket; not verified.',
        theory:
          'Neurokinin receptors bind tachykinin peptides, so their antagonists face the same problem as the vaptans and the non-peptide GnRH antagonists: fill enough of a large pocket to exclude a peptide. Two aryl groups on a rigid core is the recurring answer.',
        breaksIf: 'The heterocycle is removed, leaving one aryl group and a much weaker antagonist.',
      },
    },
    {
      id: 'fluorobenzoyl',
      label: 'The fluorobenzoyl amide',
      roleType: 'PD',
      smarts: '[NX3][CX3](=O)c',
      question: 'Click the amide joining the fluorinated benzene ring to the saturated ring.',
      hint: 'A C=O with a nitrogen on one side and an aromatic carbon on the other.',
      wrongClickNote: 'That is the fluorobenzoyl amide.',
      explanation:
        'Acylating the piperazine nitrogen locks it, removing the basicity it would otherwise have and holding the fluorophenyl at a fixed angle to the core.',
      whyItMustBeThere:
        'Removing the basic nitrogen matters for a central drug — a basic amine would be protonated, trapped in lysosomes and more likely to hit off-target aminergic receptors. Acylation converts a potential liability into a rigid linker, and the para-fluorine blocks oxidation on that ring.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'A hydrophobic subsite of the NK3 pocket; not verified.',
        theory:
          'Acylating a piperazine is the standard way to keep a useful scaffold while discarding its basicity. For a brain-penetrant drug that is usually desirable, because basic amines carry promiscuity at aminergic receptors with them.',
        breaksIf: 'The amide is reduced to an amine, restoring basicity and the off-target risk.',
      },
    },
    {
      id: 'aryl-fluorine',
      label: 'The aryl fluorine',
      roleType: 'PK',
      smarts: '[F]c',
      question: 'Click the fluorine on the benzene ring.',
      hint: 'The single halogen, on the six-membered aromatic ring.',
      wrongClickNote: 'That is the para-fluorine of the benzoyl group.',
      explanation:
        'Blocks oxidation at the position most exposed to CYP attack. Fezolinetant is cleared mainly by CYP1A2, which is the basis of its interactions.',
      whyItMustBeThere:
        'Dependence on a single enzyme is the practical constraint on this drug: strong CYP1A2 inhibitors such as fluvoxamine and ciprofloxacin are contraindicated, and the label requires baseline and periodic liver function monitoring because of transaminase elevations. The same single-enzyme dependence appears in the methylxanthine lesson, where theophylline is also a CYP1A2 substrate — and smoking induces it in both cases.',
    },
  ],
  relatives: [
    {
      drugKey: 'estradiol',
      name: 'Estradiol (the hormone this avoids replacing)',
      smiles: ESTRADIOL,
      changedSmarts: '[OX2H]c',
      whatChanged:
        'A steroid acting on a nuclear receptor, replacing the hormone whose loss caused the symptom.',
      whatItBuys:
        'The comparison that defines the drug. Estrogen therapy treats hot flushes by restoring the signal whose absence disinhibited the KNDy neurons; fezolinetant treats them by blocking those neurons downstream. One corrects the cause and carries the breast and thrombotic risks of systemic estrogen; the other leaves estrogen status untouched. For a woman after breast cancer that distinction is the whole value.',
    },
    {
      drugKey: 'elagolix',
      name: 'Elagolix (the other small molecule on this axis)',
      smiles: ELAGOLIX,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged:
        'A non-peptide antagonist acting at the GnRH receptor on the pituitary rather than at NK3 upstream in the hypothalamus.',
      whatItBuys:
        'A map of where small molecules now intervene on this axis. Fezolinetant acts on the KNDy neurons that generate the pulse, elagolix on the pituitary receptor that receives it, the aromatase inhibitors on the enzyme that makes the hormone, and the receptor antagonists on its target. Four drug classes in this one submodule, at four consecutive points of the same axis — and understanding the axis is what makes them a set rather than a list.',
    },
  ],
  transferCheck: {
    drugKey: 'estradiol',
    name: 'Estradiol',
    smiles: ESTRADIOL,
    prompt:
      'Fezolinetant treats the same symptom as estradiol without being a hormone. Click estradiol’s 3-phenol — then recall why a woman might need the alternative.',
    answerSmarts: '[OX2H]c',
    explanation:
      'The 3-phenol, the group that anchors estradiol to Glu353 in the estrogen receptor at 2.33 Å and makes it a hormone. Fezolinetant has no such group and no steroid at all: it blocks the NK3 receptor on hypothalamic KNDy neurons, which become hyperactive when estrogen feedback is lost and which sit beside the thermoregulatory centre. The symptom is treated downstream of the hormone instead of by replacing it — which is why it can be given after breast cancer, where an estrogen receptor agonist cannot.',
    hint: 'An –OH attached directly to the aromatic ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED. RCSB text and chemical searches for fezolinetant return nothing (2026-12-16). Human NK3 receptor structures exist (UniProt P29371: 8JBF with senktide, 8JBG with neurokinin B, 8JBH with substance P; cryo-EM 2.8-3.0 A, Gq complexes) but all hold peptide agonists, not an antagonist. Earlier note retained: NO co-structure was examined and NO residue is named. No NK3 receptor complex with fezolinetant was located.',
    'The KNDy neuron mechanism — kisspeptin, neurokinin B and dynorphin co-expression, hypertrophy after loss of estrogen feedback, and proximity to the preoptic thermoregulatory centre — is the published rationale for this drug class and is relatively recent neuroendocrinology; it was not verified against primary literature here.',
    'The claim that acylating the piperazine removes basicity and reduces aminergic off-target risk is standard medicinal-chemistry reasoning rather than a measured result for this molecule.',
    'Checked 2026-12-16: PARTIAL. PubChem fezolinetant CID 117604931 (C16H15FN6OS, XLogP 1.6, 1 defined stereocentre, (8R)); design constraints for CNS penetration were not otherwise checked. Earlier note retained: The central-nervous-system design constraints invoked (low molecular weight, few hydrogen-bond donors) are general principles applied to this structure, not findings about it.',
    'Checked 2026-12-16: VERIFIED against the VEOZAH FDA label (openFDA, 2026): fezolinetant is primarily metabolised by CYP1A2 (less by CYP2C9 and CYP2C19); fluvoxamine (strong CYP1A2 inhibitor) raised AUC by 840%, mexiletine (moderate) by 360% and cimetidine (weak) by 100%; a boxed warning requires hepatic tests before starting (do not start if aminotransferase or bilirubin is 2x ULN or more) and monthly for 3 months, then at 6 and 9 months. Ciprofloxacin by name was not in the label text retrieved. Earlier note retained: CYP1A2 clearance, the fluvoxamine and ciprofloxacin contraindications, and the hepatic monitoring requirement come from the existing module data and standard prescribing information, and were not re-verified against the label.',
    'Checked 2026-12-16: VERIFIED. The 2.33 A Glu353 contact reproduces from 1ERE (X-ray 3.1 A, estradiol); at that resolution it is a short O...O distance and should be read as approximate. Earlier note retained: The estradiol contact quoted for comparison (Glu353 at 2.33 Å) IS measured, from PDB 1ERE in the estrogens lesson of this project.',
    'Checked 2026-12-16: VERIFIED that all 3 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: Fezolinetant is drawn FLAT and has one stereocentre at the methyl-bearing ring carbon; it is a single enantiomer.',
  ],
  alsoSee: ['estrogens', 'nonpeptide_gnrh_antagonists'],
};
