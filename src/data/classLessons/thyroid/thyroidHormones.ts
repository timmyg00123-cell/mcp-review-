import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem (stereocentres dropped for 2D rendering).
const T3 = 'C1=CC(=C(C=C1OC2=C(C=C(C=C2I)CC(C(=O)O)N)I)I)O';
const T4 = 'C1=C(C=C(C(=C1I)OC2=CC(=C(C(=C2)I)O)I)I)CC(C(=O)O)N';
const REVERSE_T3 = 'C1=CC(=C(C=C1CC(C(=O)O)N)I)OC2=CC(=C(C(=C2)I)O)I';
const DIIODOTYROSINE = 'C1=C(C=C(C(=C1I)O)I)CC(C(=O)O)N';

export const THYROID_HORMONES_LESSON: ClassLesson = {
  classId: 'thyroid_hormones',
  title: 'Thyroid Hormones & Thyromimetics',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The thyroid hormone receptors TRα and TRβ (UniProt P10827 and P10828) — nuclear receptors that sit on DNA whether or not hormone is present. The ligand pocket is fully buried in the ligand-binding domain, so the hormone has to be delivered into the nucleus rather than meeting the receptor at the cell surface.',
    intendedEffect:
      'Occupancy repositions helix 12, which swaps corepressor for coactivator and turns transcription on. The consequences are the whole basal metabolic programme: oxygen consumption, Na⁺/K⁺-ATPase expression, β-receptor density, lipolysis, bone turnover and, in the developing brain, the maturation that cannot be made up later if it is missed.',
    problemSolved:
      'Hypothyroidism, which at the extremes means cretinism in the newborn and myxoedema coma in the adult. Replacement is lifelong, and the therapeutic index is narrow in a direction that is easy to miss: too much is osteoporosis and atrial fibrillation, not acute toxicity, so the harm accumulates silently over years of a dose nobody rechecked.',
  },
  prototype: {
    drugKey: 'liothyronine',
    name: 'Liothyronine (T₃)',
    smiles: T3,
    cid: 5920,
    pharmacophoreSummary:
      'Two aromatic rings joined by an ether oxygen that holds them close to perpendicular, with an alanine side chain on one ring and a phenol on the other, and three iodines placed around them. The hormone is an amino acid wearing a second ring. Every element of it — charge, phenol, iodine count and position — is doing a separate job.',
  },
  pieces: [
    {
      id: 'four-prime-phenol',
      label: 'The 4′-phenolic hydroxyl (the far anchor)',
      roleType: 'PD',
      smarts: '[OX2H]c',
      question:
        'The hormone pocket is a closed tube, and the hormone is pinned at both ends. Click the group that anchors the far end — the –OH attached directly to a benzene ring.',
      hint: 'The molecule has two kinds of –OH. Ignore the one that is part of a carboxylic acid; you want the one on an aromatic ring.',
      wrongClickNote:
        'That is the 4′-phenolic hydroxyl, the hydrogen bond at the buried end of the pocket.',
      explanation:
        'In the TRβ structure solved with T₃ this hydroxyl hydrogen-bonds to His435 at 2.73 Å, right at the deep end of the pocket. It is one of only two polar anchors the hormone has, and it is at the opposite end of the molecule from the other.',
      whyItMustBeThere:
        'Pinning both ends is how a buried pocket enforces a single orientation on an otherwise fairly symmetrical molecule. His435 also sits on the face that contacts helix 12, so this contact is part of how occupancy is communicated to the surface where coactivator binds — a hormone that satisfied only the charged end would fill the pocket without reliably switching the receptor on.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'His435 of TRβ, at the buried end of the ligand-binding pocket (PDB 3GWS numbering).',
        theory:
          'Nuclear receptors bury their ligands completely, so binding is not a surface interaction but an assembly: the protein closes around the hormone. Two polar anchors at opposite ends of a long hydrophobic ligand give the pocket an unambiguous head and tail, which matters because activation depends on which end pushes on helix 12.',
        keyNumber: '4′-OH to His435 NE2 2.73 Å (PDB 3GWS, TRβ with T₃).',
        breaksIf:
          'The phenol is methylated or removed. Note what does NOT break it: replacing the 4′-OH is far more damaging than moving iodines around, which is why thyromimetics keep it untouched.',
      },
    },
    {
      id: 'alanine-carboxylate',
      label: 'The carboxylate (the near anchor)',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question:
        'Now click the group that anchors the other end of the hormone — the acidic group on the short side chain.',
      hint: 'A carbonyl carbon bearing an –OH, on the flexible chain rather than on a ring.',
      wrongClickNote: 'That is the carboxylate of the alanine side chain.',
      explanation:
        'Ionised at physiological pH, it is held by Arg282 — 2.67 Å from one guanidinium nitrogen and 3.21 Å from the other, with a further 3.28 Å contact to the second carboxylate oxygen. This is the strongest single interaction the hormone makes.',
      whyItMustBeThere:
        'A buried pocket has to be entered, and a charged group at one end means the hormone cannot slide in backwards. It is also the handle that every transport protein in the pathway uses: thyroxine-binding globulin, the MCT8 transporter that carries the hormone into cells, and the deiodinases all recognise the amino-acid end. Remove it and the molecule stops being deliverable long before it stops being a ligand.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'The Arg282 guanidinium of TRβ, at the mouth of the pocket (PDB 3GWS numbering).',
        theory:
          'A salt bridge at the pocket entrance does double duty: it supplies binding energy and it orients the ligand on the way in. Arginine is the usual partner because its guanidinium can make two or three hydrogen bonds to one carboxylate at once, which is exactly what the measured distances here show.',
        keyNumber: 'Carboxylate O to Arg282 NH2 2.67 Å and NH1 3.21 Å; second O to NH2 3.28 Å (PDB 3GWS).',
        breaksIf:
          'The acid is esterified or decarboxylated, which removes the charge and the transport recognition together.',
      },
    },
    {
      id: 'alpha-amino',
      label: 'The α-amino group',
      roleType: 'PD',
      smarts: '[NX3;H2][CX4]',
      question:
        'The side chain is an amino acid, not just an acid. Click the amine and ask what a second polar group buys at the same end of the molecule.',
      hint: 'The nitrogen with two hydrogens, on the carbon next to the carboxylic acid.',
      wrongClickNote: 'That is the α-amino group of the alanine side chain.',
      explanation:
        'It hydrogen-bonds to the backbone nitrogen of Asn331 at 3.12 Å. Together with the carboxylate it makes the entrance of the pocket recognise a genuine amino acid rather than merely a negative charge.',
      whyItMustBeThere:
        'This is why the hormone is built on tyrosine at all. The amino-acid head is what lets the thyroid synthesise the hormone inside a protein — thyroglobulin — and what lets every carrier and enzyme downstream recognise it. The receptor contact is real but modest; the bigger reason the amine is there is the biosynthesis, and that is the honest way to teach it.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The Asn331 backbone amide nitrogen of TRβ (PDB 3GWS numbering).',
        theory:
          'A contact to a backbone atom rather than a side chain is conserved across a receptor family even where the side chains differ, because the backbone cannot be mutated away without changing the fold. Contacts like this are why one hormone fits both TRα and TRβ despite their differences.',
        keyNumber: 'α-amino N to Asn331 backbone N 3.12 Å (PDB 3GWS).',
        breaksIf: 'The amine is acylated or deleted; the analogue still binds, but less well and without transporter recognition.',
      },
    },
    {
      id: 'inner-ring-diiodo',
      label: 'The 3,5-diiodo pair (the conformational lock)',
      roleType: 'PD',
      smarts: '[I][c][c][OX2][c]',
      question:
        'Two of the three iodines sit on the ring carrying the side chain, flanking the ether oxygen. Click them, then ask what two large atoms either side of a hinge must do to it.',
      hint: 'The iodines on the same ring as the alanine chain — the ones next to the oxygen joining the two rings.',
      wrongClickNote:
        'Those are the 3,5-diiodo pair on the inner ring — the atoms that lock the two rings perpendicular.',
      explanation:
        'They are too big to let the rings lie coplanar, so the diphenyl ether is forced towards a perpendicular, skewed geometry. One of them also contacts the Phe272 backbone carbonyl at 3.10 Å — an iodine making a real contact, not just filling space.',
      whyItMustBeThere:
        'The perpendicular shape IS the pharmacophore. A flat biaryl ether does not fit the pocket, so without these two iodines the rest of the molecule is correct and the shape is wrong. This is also why the thyroid bothers to iodinate at all: iodine is simultaneously the conformational lock, a lipophilic space-filler and the atom the deiodinases act on.',
      bindingTheory: {
        interactionType: 'steric-mimic',
        partner:
          'The hydrophobic wall of the TRβ pocket — Phe272, whose backbone carbonyl sits 3.10 Å from an inner-ring iodine, with Met313, Ile353 and Leu330 around it.',
        theory:
          'Iodine is the largest and most polarisable halogen available to biology, so two of them flanking a rotatable bond are an effective conformational clamp. The short contact to a backbone carbonyl is consistent with a halogen bond — iodine bound to carbon carries a positive region on the far side that an oxygen lone pair can approach — though this lesson does not assert that interpretation.',
        keyNumber: 'Inner-ring iodine to Phe272 backbone O 3.10 Å (PDB 3GWS).',
        breaksIf:
          'Either iodine is removed, letting the rings flatten; or both are replaced by small substituents such as methyl, which restores flatness and kills activity.',
      },
    },
    {
      id: 'three-prime-iodine',
      label: 'The 3′-iodine (the one the body adds and removes)',
      roleType: 'PK',
      smarts: '[I][c][c][OX2H]',
      question:
        'One iodine sits on the phenol ring, and its presence or absence is the difference between an active hormone, a prohormone and an inactive one. Click it.',
      hint: 'The iodine on the ring bearing the –OH, not the two on the side-chain ring.',
      wrongClickNote:
        'That is the 3′-iodine on the outer ring — the deiodinase handle.',
      explanation:
        'The thyroid secretes mostly T₄, which has two iodines on this ring and is a weak ligand. Deiodinases remove one: take the 5′ iodine and you get T₃, the active hormone; take one from the inner ring instead and you get reverse T₃, which is inactive. One enzyme family, two opposite outcomes, decided purely by which ring it attacks.',
      whyItMustBeThere:
        'This is where the pharmacokinetics of the whole system lives. Prescribing levothyroxine works because the body performs the activating deiodination itself, at a rate it controls tissue by tissue — which is why T₄ with a week-long half-life gives smoother replacement than T₃ with a one-day half-life, and why liothyronine is reserved for situations where that conversion cannot be relied upon.',
    },
  ],
  relatives: [
    {
      drugKey: 'levothyroxine',
      name: 'Levothyroxine (T₄) — the prodrug you actually prescribe',
      smiles: T4,
      changedSmarts: '[I][c][c][OX2H]',
      whatChanged:
        'A fourth iodine, at the 5′ position, so the outer ring carries two instead of one.',
      whatItBuys:
        'A long-lived reservoir. T₄ binds the receptor far more weakly than T₃, so it is close to a prodrug; what it has instead is a half-life of six to seven days, against up to two for T₃. Tissues make their own T₃ from it, at their own rate. That is why levothyroxine is the standard replacement despite being the less active molecule, and why a missed dose matters little.',
    },
    {
      drugKey: 'reversetriiodothyronine',
      name: 'Reverse T₃ (3,3′,5′-triiodothyronine)',
      smiles: REVERSE_T3,
      changedSmarts: '[I][c][c][OX2][c]',
      whatChanged:
        'The same three iodines as T₃, placed differently: one on the inner ring instead of two, and two on the outer ring instead of one.',
      whatItBuys:
        'Nothing — and that is the lesson. Having only one inner-ring iodine, it cannot lock the two rings perpendicular, so it is essentially inactive at the receptor despite having the same formula as T₃. It is the cleanest proof available that the 3,5-diiodo pair is about shape rather than bulk, and it accumulates in starvation and severe illness, where deiodination shifts toward making it.',
    },
    {
      drugKey: 'diiodotyrosine',
      name: 'Diiodotyrosine (DIT) — the biosynthetic precursor',
      smiles: DIIODOTYROSINE,
      changedSmarts: '[OX2H]c',
      whatChanged:
        'Only one ring. This is an iodinated tyrosine still in the thyroglobulin chain, before two of them are coupled.',
      whatItBuys:
        'It shows where the hormone comes from. Thyroid peroxidase iodinates tyrosine residues to give MIT and DIT, then couples two of them — DIT plus DIT gives T₄, DIT plus MIT gives T₃ — with the phenol of one becoming the outer ring of the hormone. The 4′-OH you anchored to His435 was the phenol of a tyrosine that used to be part of a protein.',
    },
  ],
  transferCheck: {
    drugKey: 'levothyroxine',
    name: 'Levothyroxine (T₄)',
    smiles: T4,
    prompt:
      'This is what you prescribe, and it is barely active as drawn. Click the feature that has to be changed before it can work properly.',
    answerSmarts: '[I][c][c][OX2H]',
    explanation:
      'The outer-ring iodines. T₄ carries two of them, at 3′ and 5′; a deiodinase removes the 5′ one and the result is T₃, which binds the receptor far more tightly. Notice what you were NOT asked to click: the inner-ring pair, the carboxylate and the phenol are identical in both molecules. The entire difference between a week-long prodrug and the active hormone is one iodine on one ring — and if the enzyme takes it from the wrong ring instead, the product is reverse T₃ and does nothing.',
    hint: 'Two iodines on the ring that carries the –OH. Ignore the two on the ring with the amino-acid chain.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 3GWS: X-ray 2.2 A, human thyroid hormone receptor beta with T3 (component T3); the 6 quoted values in the lesson file reproduce to 0.01 A as pair distances. Earlier note retained: All distances are measured from PDB 3GWS, a TRβ structure with T₃ bound, and ligand atom identities were assigned from bond distances in the deposited coordinates (O1 terminal on an aromatic carbon = the 4′-phenol; O2 bridging two aromatic carbons = the diaryl ether; O and OXT = the carboxylate; N on CA = the α-amino). Residue numbers are that deposition’s author numbering, which for TR is conventionally the full-length receptor; TRα (UniProt P10827) equivalents were not mapped.',
    'Checked 2026-12-16: VERIFIED. The short 3.10 A inner-ring iodine to Phe272 backbone carbonyl value reproduces from 3GWS; whether it is a halogen bond is interpretation, not tested. Earlier note retained: The short 3.10 Å contact between an inner-ring iodine and the Phe272 backbone carbonyl is measured. Whether it is best described as a halogen bond is an interpretation the lesson deliberately declines to assert.',
    'Checked 2026-12-16: CORRECTED against the levothyroxine sodium FDA label (openFDA, 2026), pharmacokinetic table: T4 half-life 6 to 7 days (3 to 4 days in hyperthyroidism, longer in hypothyroidism), T3 half-life up to 2 days, protein binding 99.96% (T4) and 99.5% (T3). The lesson\'s about seven days and roughly one day are replaced by six to seven days and up to two days.',
    'That reverse T₃ is inactive BECAUSE it cannot enforce the perpendicular ring geometry is a structural inference from the role of the 3,5-diiodo pair, not something measured — no reverse T₃ co-structure was examined.',
    'The deiodinase account (D1/D2 performing 5′-deiodination to activate, D3 performing 5-deiodination to inactivate) and the shift toward reverse T₃ in illness and starvation are standard teaching and were not verified here.',
    'The thyroglobulin coupling scheme (DIT + DIT → T₄, DIT + MIT → T₃) is standard biochemistry, stated without a cited source.',
    'That helix 12 repositioning mediates the corepressor-to-coactivator switch is the general nuclear-receptor mechanism; it was not verified for TR specifically against an apo-versus-holo structure pair.',
    'Checked 2026-12-16: VERIFIED against PubChem: thyroxine CID 5819 and liothyronine CID 5920 each have 1 defined stereocentre (the alpha carbon). The statement about the other two structures was not enumerated. Earlier note retained: All four structures are drawn flat. Every one of them has an L-configured α-carbon that the SMILES used here does not carry, and the lesson’s central claim concerns a three-dimensional ring geometry the 2D depiction cannot show at all.',
  ],
  alsoSee: ['thionamides', 'inorganic_antithyroid_agents'],
};
