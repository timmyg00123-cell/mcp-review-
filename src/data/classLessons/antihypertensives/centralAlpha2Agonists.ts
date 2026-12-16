import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem (stereocentres dropped for 2D rendering).
const CLONIDINE = 'C1CN=C(N1)NC2=C(C=CC=C2Cl)Cl';
const GUANFACINE = 'C1=CC(=C(C(=C1)Cl)CC(=O)N=C(N)N)Cl';
const METHYLDOPA = 'CC(CC1=CC(=C(C=C1)O)O)(C(=O)O)N';
const A_METHYL_NE = 'CC(C(C1=CC(=C(C=C1)O)O)O)N';

export const CENTRAL_ALPHA2_AGONISTS_LESSON: ClassLesson = {
  classId: 'central_alpha2_agonists',
  title: 'Central α2-Adrenergic Agonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'α2A-adrenoceptors on noradrenergic neurons of the brainstem. The agonist occupies the same orthosteric pocket noradrenaline uses, anchored on the TM3 aspartate — Asp128 in human α2A (UniProt P08913). Note the number: residue 113 of α2A is a tyrosine, so the familiar "Asp113" belongs to β₂ and does not transfer here.',
    intendedEffect:
      'Agonise the autoreceptor so the neuron damps itself. Gi coupling lowers cAMP and sympathetic outflow from the brainstem falls, which drops peripheral vascular tone, heart rate and renin release together. Nothing in the periphery is blocked — the central command is simply turned down, which is why these drugs lower blood pressure without the reflex tachycardia a direct vasodilator provokes.',
    problemSolved:
      'Hypertension that has not yielded to several peripheral agents, and hypertension in pregnancy, where methyldopa has the longest safety record of any oral antihypertensive. The price of acting centrally is paid centrally: sedation and dry mouth are common, and stopping clonidine abruptly releases the brake all at once, giving rebound hypertension.',
  },
  prototype: {
    drugKey: 'clonidine',
    name: 'Clonidine',
    smiles: CLONIDINE,
    cid: 2803,
    pharmacophoreSummary:
      'A 2-aminoimidazoline — a cyclic amidine that is protonated and cationic at physiological pH — joined by a single N–H bridge to a 2,6-dichlorophenyl ring. The two ortho chlorines twist the ring out of the amidine plane, and that twist is the molecule’s defining feature. There is no catechol anywhere, which is the whole design.',
  },
  pieces: [
    {
      id: 'aminoimidazoline',
      label: '2-Aminoimidazoline (the delocalised cation)',
      roleType: 'PD',
      smarts: '[NX2]=[CX3]([NX3])[NX3]',
      question:
        'Noradrenaline grips its receptor with a protonated amine. Clonidine has no amine of that kind, yet it binds the same place. Click the group that carries its positive charge.',
      hint: 'One carbon joined to three nitrogens at once — two in the five-membered ring, one bridging to the benzene.',
      wrongClickNote:
        'That is the 2-aminoimidazoline, the amidine group that carries clonidine’s positive charge.',
      explanation:
        'One carbon bonded to three nitrogens makes an amidine: protonate it and the charge is shared across all three, giving a flat, delocalised cation with a high pKa. In the α2A structure solved with brimonidine — the same 2-aminoimidazoline on a different ring — the bridging nitrogen reaches Asp128 at 2.48 Å, with Tyr431 at 3.43 Å.',
      whyItMustBeThere:
        'This is how the molecule impersonates a catecholamine without being one. A delocalised amidinium is charged across a wide, flat surface rather than at one tetrahedral nitrogen, so it satisfies the TM3 aspartate while occupying the pocket quite differently from noradrenaline — which is also why clonidine behaves as a partial rather than a full agonist.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'Asp128, the conserved TM3 aspartate of α2A (UniProt P08913), with Tyr431 and the aromatic cage of Trp402, Phe405 and Phe427 around it.',
        theory:
          'Every aminergic GPCR holds its ligand’s cation on one TM3 aspartate, so any charged group of roughly the right size and geometry can serve. Replacing an alkylammonium with an amidinium keeps the charge but spreads it, raising the pKa so the molecule is fully ionised and changing which other contacts it can reach — the classic bioisosteric swap in this class.',
        keyNumber: 'Bridging N to Asp128 2.48 Å, Tyr431 3.43 Å (PDB 7EJ8, α2A with brimonidine).',
        breaksIf:
          'The amidine is acylated — as in guanfacine’s relatives — far enough to drop its basicity, or the bridging N–H is methylated so the delocalisation and the donor are both lost.',
      },
    },
    {
      id: 'dichlorophenyl-ring',
      label: 'The twisted aryl ring',
      roleType: 'PD',
      smarts: 'c1ccccc1',
      question:
        'Click the benzene ring, then notice what sits on both carbons flanking its attachment point — the reason this ring cannot lie flat against the amidine.',
      hint: 'The six-membered aromatic ring, not the five-membered one.',
      wrongClickNote: 'That is the aryl ring that packs into the receptor’s aromatic cage.',
      explanation:
        'The ring fills a hydrophobic cage of tryptophan and phenylalanine residues deeper in the pocket. Because substituents occupy both positions next to the bridge, the ring is forced towards perpendicular to the amidine plane rather than conjugated with it.',
      whyItMustBeThere:
        'That forced twist is the selectivity device. A planar, conjugated arrangement would spread the amidine’s charge into the ring and change its shape; holding the two parts at an angle preserves a compact cation on one side and a greasy aromatic surface on the other, which is the shape α2 prefers over α1. Remove the ortho substituents and both potency and α2-versus-α1 selectivity fall away.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The aromatic cage of α2A — Trp402, Phe405, Phe427 and Tyr431 (PDB 7EJ8 numbering).',
        theory:
          'Aminergic receptors pair one charged anchor with one aromatic box, and affinity is largely the sum of the two. A twisted biaryl-like geometry lets a small molecule present both faces at once, which is why so many α2 agonists are an azole tied to an ortho-disubstituted arene.',
        breaksIf:
          'The ring is made planar with the amidine by removing the ortho substituents, or is replaced by a small alkyl group that cannot fill the cage.',
      },
    },
    {
      id: 'ortho-chlorines',
      label: 'The two ortho chlorines (why it works centrally)',
      roleType: 'PK',
      smarts: '[Cl]',
      question:
        'These drugs must reach the brainstem to do anything at all. Click the two atoms most responsible for getting clonidine across the blood–brain barrier.',
      hint: 'Two identical halogen atoms, one on each side of the ring.',
      wrongClickNote:
        'Those are the two ortho chlorines — lipophilicity, and the source of the ring twist.',
      explanation:
        'Chlorine is the cheapest lipophilicity in medicinal chemistry: it adds bulk and greasiness without adding hydrogen-bond donors or acceptors. Two of them turn a small polar cation into a molecule that partitions into membranes well enough to cross into the central nervous system.',
      whyItMustBeThere:
        'A centrally acting drug has to get central. The same two atoms do double duty — they create the ring twist that buys α2 selectivity and they supply the lipophilicity that gets the molecule to the brainstem. They are also why sedation is unavoidable: there is no way to keep the therapeutic central effect and discard the unwanted one, because both follow from entering the brain.',
    },
    {
      id: 'imidazoline-ring',
      label: 'The imidazoline ring (the thing that holds the amidine flat)',
      roleType: 'CORE',
      smarts: '[CH2][CH2]',
      question:
        'Two plain CH₂ groups close the five-membered ring. Click them and ask what a ring buys over an open chain.',
      hint: 'The only two carbons in the molecule with no heteroatom attached.',
      wrongClickNote: 'That is the ethylene bridge closing the imidazoline ring.',
      explanation:
        'Tying two of the three nitrogens into a five-membered ring holds the amidine rigid and planar, so the delocalised cation has one fixed geometry instead of rotating freely between several.',
      whyItMustBeThere:
        'Pre-organisation costs nothing at the binding site and is paid for in the synthesis instead: a rigid cation loses less entropy on binding than a floppy one. Guanfacine opens this ring to an acylguanidine and is the direct comparison — it still works, with a different receptor-subtype profile and a much longer half-life.',
    },
  ],
  relatives: [
    {
      drugKey: 'guanfacine',
      name: 'Guanfacine',
      smiles: GUANFACINE,
      changedSmarts: '[NX2]=[CX3]([NX3])[NX3]',
      whatChanged:
        'The imidazoline ring is opened to an acylguanidine, and a CH₂ spacer is inserted between the ring and the carbonyl, so the dichlorophenyl is one atom further away.',
      whatItBuys:
        'More α2A selectivity over the other α2 subtypes and over imidazoline binding sites, a much longer half-life (around 17 hours against clonidine’s 12), and consequently less sedation and a gentler rebound on withdrawal. The trade is potency: guanfacine is the weaker agonist, which is part of why it found its niche in ADHD rather than in resistant hypertension.',
    },
    {
      drugKey: 'methyldopa',
      name: 'Methyldopa (a prodrug, and not an amidine at all)',
      smiles: METHYLDOPA,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged:
        'Everything. This is an amino acid — a catechol with an α-methylated alanine side chain — with no amidine and no chlorine anywhere.',
      whatItBuys:
        'A completely different route to the same receptor. As given, methyldopa is inactive at α2; it is carried into neurons on the aromatic amino-acid transporter, decarboxylated, then β-hydroxylated to α-methylnorepinephrine, which is the actual agonist. The α-methyl group is what makes it work: it blocks the MAO oxidation that would destroy an ordinary catecholamine, so the false transmitter survives in the vesicle.',
    },
    {
      drugKey: 'alphamethylnorepinephrine',
      name: 'α-Methylnorepinephrine (the false transmitter)',
      smiles: A_METHYL_NE,
      changedSmarts: '[OX2H][CX4]',
      whatChanged:
        'Methyldopa after decarboxylation and β-hydroxylation: the carboxylic acid is gone and a benzylic hydroxyl has appeared, giving a genuine catecholamine with an extra methyl.',
      whatItBuys:
        'The one agonist in this class that is a real catecholamine, so it engages the TM5 serines — Ser215 and Ser219, which UniProt annotates as catechol-binding — that clonidine has no way to reach. Packaged into vesicles and released in place of noradrenaline, it is a weaker agonist at α1 than at α2, so the net effect of releasing it is sympathetic withdrawal.',
    },
  ],
  transferCheck: {
    drugKey: 'alphamethylnorepinephrine',
    name: 'α-Methylnorepinephrine (methyldopa’s active metabolite)',
    smiles: A_METHYL_NE,
    prompt:
      'This agonist reaches two receptor contacts clonidine cannot touch at all. Click the feature that gives it those extra contacts.',
    answerSmarts: 'c1cc(O)c(O)cc1',
    explanation:
      'The catechol — two adjacent phenolic hydroxyls. They hydrogen-bond to the TM5 serines of α2A, Ser215 and Ser219, which UniProt records as implicated in catechol agonist binding. Clonidine has an aryl ring in roughly the same place but nothing on it except chlorine, so it satisfies the TM3 aspartate and the aromatic cage only. Two drugs, one receptor, two different subsets of the same pocket — and it is why clonidine is a partial agonist while the catecholamine is a full one.',
    hint: 'Ignore the amine and the single benzylic –OH. Look for two –OH groups on neighbouring carbons of the ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED. UniProt P08913 residue 128 is Asp, and residues 215 and 219 are Ser (letters confirmed). RCSB 7EJ8: cryo-EM 3.0 A, human alpha-2A-adrenergic receptor-Go complex with brimonidine (component J59); re-measured from the mmCIF: a brimonidine amidine nitrogen is 2.48 A from an Asp128 carboxylate oxygen (OD2). The ligand is brimonidine, not clonidine, as already stated. Earlier note retained: Asp128 as the TM3 aspartate of α2A is confirmed by residue identity in UniProt P08913 (which also annotates SITE 128 as implicated in norepinephrine binding) and measured at 2.48 Å in PDB 7EJ8. That structure contains BRIMONIDINE, not clonidine. Brimonidine carries the identical 2-aminoimidazoline, so the contact is a congener’s and not clonidine’s own; no clonidine co-structure was located. Residue 113 of α2A is a tyrosine, so the "Asp113" of β₂ numbering must not be reused here.',
    'Ser215 and Ser219 are the positions UniProt P08913 annotates as implicated in catechol agonist binding, and their identities as serines were checked against the sequence. That α-methylnorepinephrine specifically engages them is inferred from that annotation, not from a co-structure.',
    'Checked 2026-12-15 against the FDA label: clonidine plasma half-life is 12 to 16 hours. Guanfacine half-life (about 17 hours) was not found in the text retrieved, and the partial-agonist and alpha-2A-selectivity descriptions were not checked.',
    'Clonidine also binds imidazoline I1 sites, and how much of its antihypertensive effect runs through those rather than α2A is genuinely contested. The lesson deliberately makes no claim either way.',
    'The methyldopa activation route (aromatic amino-acid transporter, then decarboxylation, then dopamine β-hydroxylase) and the claim that the α-methyl group blocks MAO oxidation are standard teaching and were not verified here.',
    'Checked 2026-12-15: the clonidine and guanfacine FDA labels both direct tapering to avoid rebound hypertension. In a randomised comparison, blood pressure rose earlier (day 2 vs day 4) and diastolic rises of 10 mmHg or more occurred in 64% after clonidine vs 40% after guanfacine (Jain 1985, PMID 3882307), supporting "milder with guanfacine".',
    'Checked 2026-12-16: PARTIAL. PubChem methyldopa CID 38853 has 1 defined stereocentre. Alpha-methylnorepinephrine\'s count was not looked up. Earlier note retained: All four structures are drawn flat. α-Methylnorepinephrine and methyldopa have defined stereochemistry that the SMILES used here does not carry, so the structures teach connectivity only.',
  ],
  alsoSee: ['catecholamine_inotropes', 'alpha1_blockers'],
};
