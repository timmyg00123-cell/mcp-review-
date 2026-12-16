import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem (stereocentres dropped for 2D rendering).
const PRAZOSIN = 'COC1=C(C=C2C(=C1)C(=NC(=N2)N3CCN(CC3)C(=O)C4=CC=CO4)N)OC';
const TERAZOSIN = 'COC1=C(C=C2C(=C1)C(=NC(=N2)N3CCN(CC3)C(=O)C4CCCO4)N)OC';
const DOXAZOSIN = 'COC1=C(C=C2C(=C1)C(=NC(=N2)N3CCN(CC3)C(=O)C4COC5=CC=CC=C5O4)N)OC';
const TAMSULOSIN = 'CCOC1=CC=CC=C1OCCNC(C)CC2=CC(=C(C=C2)OC)S(=O)(=O)N';

export const ALPHA1_BLOCKERS_LESSON: ClassLesson = {
  classId: 'alpha1_blockers',
  title: 'α1-Adrenergic Blockers',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'α1-adrenoceptors on arteriolar and venous smooth muscle, and on the prostate and bladder neck. Antagonists occupy the same orthosteric pocket adrenaline uses and anchor on the same TM3 aspartate — Asp106 in α1A (UniProt P35348), Asp125 in α1B.',
    intendedEffect:
      'Deny noradrenaline its Gq receptor. No phospholipase C, no IP₃, no calcium release, so smooth muscle that was being held contracted relaxes. In resistance arterioles and capacitance veins that is a fall in both afterload and preload; in the prostatic stroma and bladder neck it is a fall in the tone obstructing urine flow.',
    problemSolved:
      'Two problems that happen to share a receptor. For hypertension these are now add-on rather than first-line agents, because in ALLHAT the doxazosin arm fared worse than the thiazide for heart failure. For benign prostatic hyperplasia they remain first-line and work within days, which is why the subtype-selective members of the class exist at all.',
  },
  prototype: {
    drugKey: 'prazosin',
    name: 'Prazosin',
    smiles: PRAZOSIN,
    cid: 4893,
    pharmacophoreSummary:
      'A 4-amino-6,7-dimethoxyquinazoline — the piece every member of this family keeps — joined through a piperazine to an acyl group that every member changes. The quinazoline carries the charge and the receptor contacts; the acyl group carries the pharmacokinetics. Learn the split and the whole class follows.',
  },
  pieces: [
    {
      id: 'quinazoline-ring-nitrogens',
      label: 'The quinazoline ring nitrogens (the cation, hiding in a ring)',
      roleType: 'PD',
      smarts: '[nX2]',
      question:
        'This drug has no basic amine of the kind adrenaline uses, yet it still salt-bridges the same aspartate. Click the two nitrogens built into the aromatic ring system.',
      hint: 'Both are inside the fused aromatic rings. Ignore the –NH₂ and the two nitrogens of the saturated ring.',
      wrongClickNote:
        'Those are the quinazoline ring nitrogens — one of them carries the positive charge.',
      explanation:
        'One of these ring nitrogens is protonated at physiological pH and makes the salt bridge to the TM3 aspartate. In the α1A structure solved with doxazosin — the same quinazoline head — a ring nitrogen sits 2.77 Å from Asp106.',
      whyItMustBeThere:
        'This is the class’s central trick. A ring nitrogen is normally too weakly basic to be charged at pH 7.4, but the 4-amino group next to it feeds electron density in, making the pair behave like an amidine and pushing the pKa up to where the molecule is substantially ionised. The charge the receptor demands is therefore delivered by an aromatic ring rather than by a flexible side chain.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'Asp106, the conserved TM3 aspartate of α1A (UniProt P35348, annotated as an adrenaline-binding residue); Asp125 is the equivalent in α1B.',
        theory:
          'The TM3 aspartate accepts any cation of roughly the right size, so the medicinal-chemistry question is only how to present one. Presenting it on a rigid aromatic ring rather than a rotatable chain costs less binding entropy and, critically, removes the agonist-like flexibility — the molecule fills the pocket and cannot drive the conformational change that activates the receptor.',
        keyNumber: 'Ring nitrogen to Asp106 2.77 Å (PDB 9M4Q, α1A with doxazosin).',
        breaksIf:
          'The 4-amino group is removed, which drops the ring nitrogen’s basicity so the molecule is neutral at physiological pH and the salt bridge is never made.',
      },
    },
    {
      id: 'four-amino',
      label: 'The 4-amino group (it does two jobs)',
      roleType: 'PD',
      smarts: '[NX3;H2]',
      question:
        'One small group both creates the charge you just found and makes a hydrogen bond of its own. Click the –NH₂.',
      hint: 'A nitrogen carrying two hydrogens, attached directly to the aromatic ring system.',
      wrongClickNote: 'That is the 4-amino group of the quinazoline.',
      explanation:
        'Electronically it donates into the ring and raises the adjacent nitrogen’s pKa. Sterically it is a hydrogen-bond donor in its own right: with doxazosin bound to α1A it reaches the Tyr184 hydroxyl at 3.06 Å.',
      whyItMustBeThere:
        'It is conserved across prazosin, terazosin and doxazosin without exception, and the two jobs explain why. Lose it and you lose the charge and a hydrogen bond at the same time, which is more than any single modification elsewhere on the molecule costs. When a group survives unchanged across a whole drug family, that is usually the signature of a group doing more than one thing.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The Tyr184 hydroxyl of α1A (PDB 9M4Q numbering).',
        theory:
          'A substituent that tunes the ionisation of its neighbour and also makes a direct contact is worth far more than the sum of either, because the medicinal chemist cannot trade one away without losing the other. This is the usual reason a group is absolutely conserved in a series where everything else is varied.',
        keyNumber: '4-amino N to Tyr184 OH 3.06 Å (PDB 9M4Q).',
        breaksIf: 'The amine is acylated or dialkylated — the donor is lost and so is the electronic push into the ring.',
      },
    },
    {
      id: 'dimethoxy-pair',
      label: 'The 6,7-dimethoxy pair (adrenaline’s serine, borrowed)',
      roleType: 'PD',
      smarts: '[CH3][OX2]',
      question:
        'Two methyl ethers sit on the far benzene ring in every quinazoline in this family. Click them and ask which receptor contact they are standing in for.',
      hint: 'Two –O–CH₃ groups, on adjacent positions of the benzene ring.',
      wrongClickNote: 'Those are the 6,7-dimethoxy groups.',
      explanation:
        'One of them hydrogen-bonds to Ser188 — the same TM5 serine that UniProt lists as an adrenaline-binding residue in α1A. With doxazosin bound the distance is 2.65 Å, the shortest contact in that whole structure.',
      whyItMustBeThere:
        'The antagonist is borrowing the contact the agonist’s catechol would have made, using an ether oxygen instead of a phenol. An ether can accept a hydrogen bond but cannot donate one, so it takes the serine contact without reproducing the full catechol interaction that helps switch the receptor on — a neat illustration of how an antagonist can occupy an agonist’s pocket without acting like one.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Ser188 of α1A (UniProt P35348 annotates it as adrenaline-binding; PDB 9M4Q numbering).',
        theory:
          'Agonist and antagonist share a pocket, so they compete for the same polar partners. Swapping a donor-and-acceptor phenol for an acceptor-only ether keeps most of the binding energy while removing part of the hydrogen-bond network the activation mechanism relies on. Affinity is retained; efficacy is not.',
        keyNumber: 'Methoxy O to Ser188 OG 2.65 Å (PDB 9M4Q).',
        breaksIf:
          'The ethers are demethylated to free phenols or removed entirely — affinity drops sharply, which is why all three quinazolines keep the pair untouched.',
      },
    },
    {
      id: 'piperazine-linker',
      label: 'The piperazine (the hinge between the two halves)',
      roleType: 'PD',
      smarts: 'N1CCN(CC1)',
      question:
        'A saturated six-membered ring with two nitrogens joins the business end to the variable end. Click it.',
      hint: 'The non-aromatic ring; both of its nitrogens are fully substituted, with no N–H.',
      wrongClickNote: 'That is the piperazine linker.',
      explanation:
        'It holds the quinazoline and the acyl group at a fixed distance and angle. Neither of its nitrogens is appreciably basic here: one is conjugated into the quinazoline and the other is an amide nitrogen, so despite appearances the piperazine contributes no second positive charge.',
      whyItMustBeThere:
        'It is the modular joint that makes the whole series possible. Because the linker is constant and rigid, chemists could vary the acyl group freely and know that the quinazoline would still land correctly in the pocket — which is exactly how terazosin and doxazosin were obtained from prazosin without redesigning the pharmacophore.',
      bindingTheory: {
        interactionType: 'steric-mimic',
        partner:
          'No specific polar partner — it spans the channel between the orthosteric pocket and the receptor’s extracellular vestibule.',
        theory:
          'A linker’s contribution is geometric, not energetic: it fixes the distance and angle between two binding elements. Rigidifying it into a ring rather than leaving a flexible chain reduces the entropy lost on binding and removes conformations that would place the quinazoline wrongly.',
        breaksIf:
          'The ring is opened to a flexible diamine chain, or either nitrogen is made genuinely basic, adding a charge the pocket has nowhere to put.',
      },
    },
    {
      id: 'furoyl-cap',
      label: 'The furoyl group (the half-life, and nothing else)',
      roleType: 'PK',
      smarts: '[CX3](=O)c1ccco1',
      question:
        'Prazosin must be taken two or three times a day while doxazosin is once daily, and the receptor end of both molecules is identical. Click the part that differs.',
      hint: 'The carbonyl plus the five-membered aromatic ring containing an oxygen.',
      wrongClickNote: 'That is the furoyl cap — the part that varies across the family.',
      explanation:
        'This acyl group makes no important receptor contact. Its job is pharmacokinetic: prazosin’s furan gives a half-life of two to three hours, terazosin’s saturated tetrahydrofuran gives around twelve, and doxazosin’s benzodioxane around twenty-two.',
      whyItMustBeThere:
        'It is the clearest example in the module of a group that exists purely to be optimised. Because it sits outside the pharmacophore, chemists could tune metabolic stability without touching affinity — which is why the three drugs have near-identical potency and wholly different dosing. It also drives first-dose syncope: the faster a drug reaches peak concentration, the harder the first dose hits, so prazosin is the one that most needs a low bedtime start.',
    },
    {
      id: 'benzo-ring',
      label: 'The benzo ring of the quinazoline (the flat scaffold)',
      roleType: 'CORE',
      smarts: 'c1ccccc1',
      question:
        'Click the all-carbon aromatic ring that carries the two methyl ethers and completes the fused bicycle.',
      hint: 'Six aromatic carbons and no nitrogen — the other half of the fused ring system.',
      wrongClickNote: 'That is the benzo ring of the quinazoline core.',
      explanation:
        'Fusing a benzene to the pyrimidine ring gives one flat, rigid, electron-rich plate that stacks against the aromatic residues lining the pocket and positions the methoxy groups where the serine can reach them.',
      whyItMustBeThere:
        'It is the board the other pieces are bolted to. Flatness fixes the geometry of the amino group, the ring nitrogens and the two ethers all at once, so no part has to find its position independently — the reason this scaffold has survived unchanged through fifty years of α1 blockers.',
    },
  ],
  relatives: [
    {
      drugKey: 'terazosin',
      name: 'Terazosin',
      smiles: TERAZOSIN,
      changedSmarts: '[CH3][OX2]',
      whatChanged:
        'The furan of the furoyl cap is saturated to a tetrahydrofuran. The quinazoline head is untouched.',
      whatItBuys:
        'A half-life of about twelve hours instead of two to three, so once-daily dosing becomes possible, and much better oral bioavailability. The receptor end is unchanged, so potency and subtype profile are essentially prazosin’s — proof that the acyl cap really is a pharmacokinetic handle and not part of the pharmacophore.',
    },
    {
      drugKey: 'doxazosin',
      name: 'Doxazosin',
      smiles: DOXAZOSIN,
      changedSmarts: 'C1COc2ccccc2O1',
      whatChanged:
        'The cap becomes a 1,4-benzodioxane — a benzene ring fused to a dioxane — in place of the small furan.',
      whatItBuys:
        'The longest half-life of the three, about twenty-two hours, and the gentlest onset, so first-dose hypotension is least troublesome. This is the molecule whose α1A co-structure supplies the distances in this lesson, and it is also the one ALLHAT singled out: the arm was stopped early for excess cardiovascular events, mostly heart failure, which is why the quinazolines are no longer first-line for hypertension.',
    },
    {
      drugKey: 'tamsulosin',
      name: 'Tamsulosin (a different chemotype entirely)',
      smiles: TAMSULOSIN,
      changedSmarts: 'S(=O)(=O)[NX3;H2]',
      whatChanged:
        'The quinazoline, the piperazine and the acyl cap are all gone. What remains is a flexible phenethylamine with a basic secondary amine, a sulfonamide and an aryloxy tail.',
      whatItBuys:
        'Selectivity for α1A, the subtype that dominates the prostate, over the α1B that dominates vascular smooth muscle. The clinical consequence is the point of the whole redesign: urinary symptoms improve with far less postural hypotension. It also shows the receptor contact can be made in two ways — tamsulosin supplies an ordinary basic amine where the quinazolines supply a charged ring nitrogen, and both reach the same aspartate.',
    },
  ],
  transferCheck: {
    drugKey: 'tamsulosin',
    name: 'Tamsulosin (the α1A-selective redesign)',
    smiles: TAMSULOSIN,
    prompt:
      'Nothing of prazosin’s quinazoline survives in this molecule, yet it binds the same aspartate. Click the group that does the job prazosin’s ring nitrogen does.',
    answerSmarts: '[NX3;H1]([CX4])[CX4]',
    explanation:
      'The secondary amine. Prazosin delivers its cation on a rigid aromatic ring propped up by a 4-amino group; tamsulosin simply uses a plain basic aliphatic amine, the same solution adrenaline itself uses. In the α1A structure solved with silodosin — tamsulosin’s close chemotype relative — that secondary amine nitrogen sits 2.35 Å from Asp106 and 2.73 Å from Tyr316. One aspartate, two entirely different ways to hand it a positive charge, and the choice between them is what sets subtype selectivity.',
    hint: 'Find the nitrogen with exactly one hydrogen, joined to two saturated carbons. Ignore the sulfonamide –NH₂ at the other end.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 9M4Q: cryo-EM 2.99 A, human alpha-1A adrenergic receptor with doxazosin (component A1EM4). The 5 Angstrom values quoted in this lesson (from 9M4Q and 9M4T together) were all reproduced from the mmCIF files to 0.01 A as ligand-to-environment pair distances; atom assignments not re-derived. Earlier note retained: Every distance quoted for the quinazolines is measured on DOXAZOSIN in PDB 9M4Q (α1A), not on prazosin, for which no co-structure was located. The quinazoline head is identical across prazosin, terazosin and doxazosin, so the contacts are taken to transfer; the pose of prazosin itself is inferred, not observed. Ligand atom identities were assigned from bond distances in the deposited coordinates.',
    'Checked 2026-12-16: VERIFIED against UniProt. Sequence letters confirmed: P35348 Asp106 and Ser188 are D and S; P35368 Asp125 and Ser207 are D and S. UniProt\'s annotation of them as adrenaline-binding was not re-read in this pass. Earlier note retained: Asp106 and Ser188 are annotated in UniProt P35348 as (R)-adrenaline-binding residues and their identities were confirmed against the sequence. Asp125 and Ser207 are the α1B equivalents from UniProt P35368, by annotation only — no α1B structure is available.',
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 9M4T: cryo-EM 3.19 A, human alpha-1A adrenergic receptor with silodosin (component A1EMV); the quoted distances reproduce (see the 9M4Q note). Silodosin is not tamsulosin; the transfer remains an assumption. Earlier note retained: The transfer-check distances are measured on SILODOSIN in PDB 9M4T, not on tamsulosin. The two share the arylsulfonamide-phenethylamine chemotype and a basic secondary amine, but they are different molecules.',
    'Which specific ring nitrogen of the quinazoline is the protonated one is stated from the structure showing a ring nitrogen 2.77 Å from Asp106; the protonation state itself is inferred from that geometry and from the known basicity of 4-aminoquinazolines, not measured.',
    'Checked 2026-12-15 against the FDA label: prazosin plasma half-life two to three hours, terazosin about 12 hours, doxazosin terminal half-life about 22 hours.',
    'Checked 2026-12-16: VERIFIED with a refinement, from the primary paper: ALLHAT Collaborative Research Group, JAMA 2000;283:1967-75 (PMID 10789664). The doxazosin arm was stopped after an interim analysis; versus chlorthalidone, doxazosin had equal fatal CHD or nonfatal MI (RR 1.03), a higher risk of stroke (RR 1.19) and combined cardiovascular disease (RR 1.25), and heart failure was doubled (4-year rate 8.13% vs 4.45%, RR 2.04). The arm was stopped on the combined-events comparison, of which heart failure was the largest component, so the lesson now says excess cardiovascular events, mostly heart failure. The abstract does not state a mechanism and the lesson asserts none.',
    'That α1A predominates in prostatic and α1B in vascular smooth muscle is the standard account behind tamsulosin’s selectivity rationale; the expression data were not checked here.',
    'Checked 2026-12-16: VERIFIED against PubChem: tamsulosin CID 129211 has 1 defined stereocentre; doxazosin CID 3157 has 1 undefined stereocentre. The deposited ligand in 9M4Q (component A1EM4) is a distinct component; its chirality was not re-checked here. Earlier note retained: All four structures are drawn flat. Tamsulosin and doxazosin each have a stereocentre that the SMILES used here does not carry, and the deposited doxazosin ligand is the (S)-enantiomer.',
  ],
  alsoSee: ['beta_blockers', 'central_alpha2_agonists'],
};
