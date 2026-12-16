import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const VASOPRESSIN =
  'C1CC(N(C1)C(=O)C2CSSCC(C(=O)NC(C(=O)NC(C(=O)NC(C(=O)NC(C(=O)N2)CC(=O)N)CCC(=O)N)CC3=CC=CC=C3)CC4=CC=C(C=C4)O)N)C(=O)NC(CCCN=C(N)N)C(=O)NCC(=O)N';
const OXYTOCIN =
  'CCC(C)C1C(=O)NC(C(=O)NC(C(=O)NC(CSSCC(C(=O)NC(C(=O)N1)CC2=CC=C(C=C2)O)N)C(=O)N3CCCC3C(=O)NC(CC(C)C)C(=O)NCC(=O)N)CC(=O)N)CCC(=O)N';
const DESMOPRESSIN =
  'C1CC(N(C1)C(=O)C2CSSCCC(=O)NC(C(=O)NC(C(=O)NC(C(=O)NC(C(=O)N2)CC(=O)N)CCC(=O)N)CC3=CC=CC=C3)CC4=CC=C(C=C4)O)C(=O)NC(CCCN=C(N)N)C(=O)NCC(=O)N';
const TERLIPRESSIN =
  'C1CC(N(C1)C(=O)C2CSSCC(C(=O)NC(C(=O)NC(C(=O)NC(C(=O)NC(C(=O)N2)CC(=O)N)CCC(=O)N)CC3=CC=CC=C3)CC4=CC=C(C=C4)O)NC(=O)CNC(=O)CNC(=O)CN)C(=O)NC(CCCCN)C(=O)NCC(=O)N';

export const NEUROHYPOPHYSEAL_PEPTIDES_LESSON: ClassLesson = {
  classId: 'neurohypophyseal_peptides',
  title: 'Vasopressin & Oxytocin Peptides',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Four related receptors from two hormones. Vasopressin acts at V2 (UniProt P30518) in the collecting duct to retain water, at V1a (P37288) on vascular smooth muscle to vasoconstrict, and at V1b on the pituitary; oxytocin acts at OXTR (P30559) on uterus and breast. The hormones differ at two of nine positions, and that is the whole of their selectivity.',
    intendedEffect:
      'At V2, insert aquaporin-2 into the apical membrane so water is reabsorbed — the exact effect the vaptans block. At V1a, contract vascular smooth muscle through Gq. At OXTR, contract myometrium and drive milk ejection. One scaffold, three physiologies, selected by two side chains.',
    problemSolved:
      'Central diabetes insipidus and nocturnal enuresis, where desmopressin replaces the missing hormone; bleeding varices and vasodilatory shock, where the V1a effect is wanted; and labour induction and postpartum haemorrhage, where oxytocin is. The selectivity problem runs through all of it — vasopressin given for shock also retains water, and oxytocin in large doses retains water too.',
  },
  prototype: {
    drugKey: 'vasopressin',
    name: 'Vasopressin (AVP)',
    smiles: VASOPRESSIN,
    cid: 644077,
    pharmacophoreSummary:
      'A nonapeptide, Cys-Tyr-Phe-Gln-Asn-Cys-Pro-Arg-Gly-NH₂, closed into a six-residue ring by a disulfide between residues 1 and 6, with a three-residue tail. Learn the ring, the tail, and positions 3 and 8 — everything in this class is a variation on those.',
  },
  pieces: [
    {
      id: 'disulfide-ring',
      label: 'The Cys1–Cys6 disulfide (the ring)',
      roleType: 'PD',
      smarts: '[SX2][SX2]',
      question:
        'This peptide is a loop with a tail, not a straight chain. Click the bond that closes the loop.',
      hint: 'The two sulfur atoms joined to each other.',
      wrongClickNote: 'That is the Cys1–Cys6 disulfide that closes the ring.',
      explanation:
        'Measured in a vasopressin–V2 complex, the two sulfurs sit 2.03 Å apart — a genuine covalent disulfide holding residues 1 to 6 in a ring, with the Cys1 sulfur also contacting a receptor methionine at 3.44 Å.',
      whyItMustBeThere:
        'A linear nonapeptide would sample thousands of conformations and bind nothing. The disulfide pre-organises six of the nine residues into one shape, which is why a molecule this floppy-looking is a potent hormone at all. It is also the molecule’s weakness: reduce the disulfide and the hormone is dead, which is part of why these peptides cannot be given by mouth in their native form.',
      bindingTheory: {
        interactionType: 'covalent',
        partner:
          'Intramolecular — the bond is within the ligand. In the complex the Cys1 sulfur also lies 3.44 Å from Met311 of the receptor.',
        theory:
          'Macrocyclisation is nature’s answer to peptide flexibility, and the same trick is used in drug design. Closing a ring costs entropy once, at synthesis, instead of paying it at every binding event. The penalty is chemical fragility, since a disulfide is reducible and proteases still reach the tail.',
        keyNumber: 'Cys1 SG to Cys6 SG 2.03 Å; Cys1 SG to Met311 SD 3.44 Å (PDB 7R0C, V2 with arg-vasopressin).',
        breaksIf: 'The disulfide is reduced, or replaced by a longer linker that does not hold the same ring geometry.',
      },
    },
    {
      id: 'tyr2-phenol',
      label: 'The Tyr2 phenol (the strongest single contact)',
      roleType: 'PD',
      smarts: '[OX2H]c',
      question:
        'One residue inside the ring makes the shortest hydrogen bond of the whole complex. Click its phenolic –OH.',
      hint: 'The only –OH on an aromatic ring. Two aromatic rings are present; one of them carries it.',
      wrongClickNote: 'That is the Tyr2 phenol.',
      explanation:
        'Its hydroxyl hydrogen-bonds a receptor glutamine at 2.43 Å — the closest contact measured anywhere in the complex. Tyr2 is conserved in vasopressin, oxytocin, desmopressin and terlipressin without exception.',
      whyItMustBeThere:
        'Conservation across every peptide in the family, natural and synthetic, is the signature of a group that cannot be traded. Tyr2 sits inside the ring where every one of these receptors expects it, so it contributes affinity at all four and selectivity at none — which is exactly why the selectivity has to come from positions 3 and 8 instead.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Gln96 of the V2 receptor (PDB 7R0C numbering).',
        theory:
          'In a peptide-receptor complex the conserved residues anchor and the variable residues select. A tyrosine phenol is a good anchor because it donates and accepts, and because an aromatic ring gives hydrophobic burial alongside the hydrogen bond — two interactions for one side chain.',
        keyNumber: 'Tyr2 OH to Gln96 NE2 2.43 Å (PDB 7R0C).',
        breaksIf: 'Tyr2 is replaced by phenylalanine, losing the hydroxyl, or by a non-aromatic residue, losing both.',
      },
    },
    {
      id: 'arg8-guanidine',
      label: 'The Arg8 side chain (position 8 is the selectivity switch)',
      roleType: 'PD',
      smarts: '[NX2]=[CX3]([NX3])[NX3]',
      question:
        'One side chain on the tail decides whether this molecule is vasopressin or oxytocin. Click the group that makes it vasopressin.',
      hint: 'A carbon bonded to three nitrogens, on the tail outside the disulfide ring.',
      wrongClickNote: 'That is the Arg8 guanidine — the residue oxytocin replaces with leucine.',
      explanation:
        'Oxytocin is the same nonapeptide with isoleucine at position 3 and leucine at position 8. Changing Arg8 to Leu8 converts a water-retaining, vasoconstricting hormone into a uterotonic one. In the V2 complex the Arg8 guanidine nitrogen sits 2.86 Å from a receptor arginine, and the Arg8 backbone carbonyl 3.27 Å from the same residue’s backbone nitrogen.',
      whyItMustBeThere:
        'Two residues out of nine separate two hormones with almost no overlapping physiology, and this is the more important of them. It also explains the cross-reactivity that dogs the class: because the scaffold is shared, high-dose oxytocin activates V2 and causes water retention, and vasopressin given for shock retains water whether you want it to or not.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'Arg32 of the V2 receptor — 2.86 Å from the Arg8 guanidine in the co-structure, an unusual arrangement discussed in the flagged claims.',
        theory:
          'Peptide hormone families diverge at the positions their receptors read for selectivity, usually on the flexible tail rather than in the constrained ring. That is a useful general expectation: when two peptide hormones differ at only a couple of positions, those positions are where the receptor discrimination lives and where an analogue chemist will work.',
        keyNumber: 'Arg8 NH2 to Arg32 NH2 2.86 Å; Arg8 backbone O to Arg32 backbone N 3.27 Å (PDB 7R0C).',
        breaksIf:
          'Arg8 becomes leucine, which is oxytocin, or lysine, which is lypressin — the porcine hormone, still active at V2.',
      },
    },
    {
      id: 'primary-amides',
      label: 'The Gln4, Asn5 and C-terminal amides',
      roleType: 'PD',
      smarts: '[NX3;H2][CX3]=O',
      question:
        'Three primary amide groups sit on this molecule — two side chains and the very end of the tail. Click them.',
      hint: 'Each is a C=O with an –NH₂ attached. Ignore the guanidine’s nitrogens.',
      wrongClickNote: 'Those are the Gln4 and Asn5 side-chain amides and the C-terminal glycinamide.',
      explanation:
        'The Gln4 and Asn5 amides make a cluster of measured contacts — Gln4 to a receptor glutamine at 2.77 Å, Asn5 to an arginine at 2.84 Å and 3.00 Å, with further contacts at 3.17 to 3.59 Å. The C-terminal glycinamide reaches an aspartate at 3.54 Å.',
      whyItMustBeThere:
        'They are the ring’s polar face, and they are conserved across the whole family. The C-terminal amide matters for a different reason: capping the C-terminus as an amide removes the free carboxylate a carboxypeptidase would attack, so it is a stability device as well as a contact. Native vasopressin still survives only minutes in plasma, which is the problem every analogue in this lesson was made to solve.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Arg202, Gln291, Ala295 and Asp103 of the V2 receptor (PDB 7R0C numbering).',
        theory:
          'Amide side chains are the workhorses of peptide-receptor recognition because they donate and accept at once and carry no charge to desolvate. A cluster of them on one face of a macrocycle gives a broad, forgiving polar interface — good for affinity, poor for selectivity, which is again why selectivity sits elsewhere.',
        keyNumber: 'Gln4 OE1 to Gln291 OE1 2.77 Å; Asn5 OD1 to Arg202 NE 2.84 Å; Gly9 O to Asp103 OD1 3.54 Å (PDB 7R0C).',
        breaksIf: 'The amides are hydrolysed to acids, which both removes the contacts and opens the C-terminus to proteases.',
      },
    },
  ],
  relatives: [
    {
      drugKey: 'oxytocin',
      name: 'Oxytocin (two residues away)',
      smiles: OXYTOCIN,
      changedSmarts: '[CH3][CH2][CH]([CH3])',
      whatChanged:
        'Phe3 becomes isoleucine and Arg8 becomes leucine. The ring, the disulfide, Tyr2, the amides and the C-terminal glycinamide are all identical.',
      whatItBuys:
        'An entirely different hormone from a two-residue edit. Replacing the aromatic at 3 and the cationic at 8 with aliphatic side chains switches preference from V1a and V2 to the oxytocin receptor, so a vasoconstrictor and antidiuretic becomes a uterotonic. The residual V2 activity is not zero, which is why high-dose oxytocin in labour can cause water intoxication and hyponatraemic seizures.',
    },
    {
      drugKey: 'desmopressin',
      name: 'Desmopressin (DDAVP)',
      smiles: DESMOPRESSIN,
      changedSmarts: '[SX2][SX2]',
      whatChanged:
        'Two changes: the Cys1 amino group is deleted — deamination — and L-arginine at position 8 is replaced by D-arginine.',
      whatItBuys:
        'Everything that makes it a usable drug. Deamination removes the N-terminus that aminopeptidases attack, extending the half-life severalfold; the D-amino acid at position 8 resists proteases and, more importantly, shifts selectivity sharply toward V2 and away from V1a. The result is antidiuresis with little vasoconstriction, given intranasally or orally — which is why desmopressin, not vasopressin, treats diabetes insipidus and enuresis.',
    },
    {
      drugKey: 'terlipressin',
      name: 'Terlipressin (a prodrug)',
      smiles: TERLIPRESSIN,
      changedSmarts: '[NX3;H2][CX4]',
      whatChanged:
        'Three glycines are added to the N-terminus and Arg8 becomes lysine, giving triglycyl-lysine-vasopressin.',
      whatItBuys:
        'A slow-release depot rather than a better receptor ligand. Peptidases trim the glycine residues one at a time, liberating lysine-vasopressin steadily over hours, so a drug whose parent lasts minutes can be given as intermittent boluses. Selectivity favours V1a, which is the point — it is used for bleeding varices and hepatorenal syndrome, where vasoconstriction of the splanchnic bed is the therapeutic aim.',
    },
  ],
  transferCheck: {
    drugKey: 'desmopressin',
    name: 'Desmopressin',
    smiles: DESMOPRESSIN,
    prompt:
      'Desmopressin is vasopressin with two small edits that made it a usable drug. Click the ring-closing bond, then read what was changed at each end of it.',
    answerSmarts: '[SX2][SX2]',
    explanation:
      'The disulfide is unchanged — and so is Tyr2, and so are all the amides. What changed sits at the two ends: the Cys1 amino group was deleted, removing the handle aminopeptidases use, and Arg8 was inverted to the D-isomer, which proteases cannot process and which V1a tolerates far less well than V2 does. Neither edit touches a measured receptor contact. That is the general lesson about peptide drugs — the pharmacophore is usually left alone, and the work goes into the termini and the stereochemistry, because the limiting problem is almost never affinity but survival in plasma.',
    hint: 'The two sulfur atoms bonded to each other, closing the six-residue ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: PARTIAL, with a resolution caveat. RCSB 7R0C: cryo-EM 4.73 A, \'AVP-V2R-arrestin2-ScFv30 complex\' (human V2 receptor, AVP, arrestin2, scFv30). At 4.73 A global resolution, side-chain positions and any distance quoted to 0.01 A are not reliable; the contacts should be read as approximate geometry, not measured hydrogen-bond lengths. Earlier note retained: All distances are measured from PDB 7R0C, a V2 receptor complex with arg-vasopressin present as a nine-residue peptide chain (chain B), whose sequence was read directly from the coordinates and confirmed as Cys-Tyr-Phe-Gln-Asn-Cys-Pro-Arg-Gly. Receptor residues are chain A author numbering.',
    'Checked 2026-12-16: PARTIAL. 7R0C is only 4.73 A resolution (see the 7R0C note), so an Arg8-Arg32 guanidinium contact at 2.86 A is within modelling uncertainty and may well be an artefact of side-chain placement; the note\'s caution that it is odd is warranted. Earlier note retained: THE Arg8-Arg32 CONTACT IS ODD AND IS FLAGGED AS SUCH. The measurement places a vasopressin guanidinium nitrogen 2.86 Å from a receptor arginine guanidinium nitrogen — two like charges closer than a hydrogen bond. That is not a conventional salt bridge; it may reflect a water or anion not modelled, a rotamer error, or the resolution of the structure. The lesson reports the measured distance and does NOT describe it as a salt bridge; the interactionType is recorded as ionic because Arg8 is a cationic side chain, not because this particular pairing is well understood.',
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 7RYC: cryo-EM 2.9 A, oxytocin receptor with oxytocin and a Gq heterotrimer (mouse scFv16 plus human chains). No V1a structure was searched for in this pass. Earlier note retained: Only one vasopressin receptor complex was examined (V2). No V1a or oxytocin-receptor complex was measured, so the claim that positions 3 and 8 confer selectivity is standard pharmacology rather than a structural comparison made here. Oxytocin-bound OXTR structures exist (PDB 7RYC) and were identified but not measured.',
    'Checked 2026-12-16: VERIFIED. 7R0C chain B is the nine-residue peptide Cys1 Tyr2 Phe3 Gln4 Asn5 Cys6 Pro7 Arg8 Gly9, which is the canonical vasopressin sequence. The entry is 4.73 A resolution, so contact assignments are approximate. Earlier note retained: The assignment of individual contacts to Gln4, Asn5 and Gly9 comes from the peptide chain numbering in the deposition, which matches the canonical hormone sequence.',
    'That desmopressin’s deamination resists aminopeptidase and its D-Arg8 shifts selectivity toward V2, and that terlipressin is cleaved stepwise to lysine-vasopressin, are standard teaching and were not verified against primary literature. Half-life figures are not quoted because none were verified.',
    'Water intoxication with high-dose oxytocin, and the clinical indications for each peptide, come from the existing module data.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All four peptides are drawn flat. These are molecules of eight or nine stereocentres whose pharmacology depends on them — desmopressin differs from vasopressin partly BY a stereochemical inversion at position 8, and that difference is invisible in the depiction. The structures teach connectivity and sequence only, and the transfer check says so explicitly rather than asking the student to see what is not drawn.',
  ],
  alsoSee: ['vaptans', 'thiazide_diuretics'],
};
