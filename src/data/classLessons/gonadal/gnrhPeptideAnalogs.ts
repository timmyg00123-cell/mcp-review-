import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const GOSERELIN =
  'CC(C)CC(C(=O)NC(CCCN=C(N)N)C(=O)N1CCCC1C(=O)NNC(=O)N)NC(=O)C(COC(C)(C)C)NC(=O)C(CC2=CC=C(C=C2)O)NC(=O)C(CO)NC(=O)C(CC3=CNC4=CC=CC=C43)NC(=O)C(CC5=CN=CN5)NC(=O)C6CCC(=O)N6';
const LEUPROLIDE =
  'CCNC(=O)C1CCCN1C(=O)C(CCCN=C(N)N)NC(=O)C(CC(C)C)NC(=O)C(CC(C)C)NC(=O)C(CC2=CC=C(C=C2)O)NC(=O)C(CO)NC(=O)C(CC3=CNC4=CC=CC=C43)NC(=O)C(CC5=CN=CN5)NC(=O)C6CCC(=O)N6';
const DEGARELIX =
  'CC(C)CC(C(=O)NC(CCCCNC(C)C)C(=O)N1CCCC1C(=O)NC(C)C(=O)N)NC(=O)C(CC2=CC=C(C=C2)NC(=O)N)NC(=O)C(CC3=CC=C(C=C3)NC(=O)C4CC(=O)NC(=O)N4)NC(=O)C(CO)NC(=O)C(CC5=CN=CC=C5)NC(=O)C(CC6=CC=C(C=C6)Cl)NC(=O)C(CC7=CC8=CC=CC=C8C=C7)NC(=O)C';
const ELAGOLIX =
  'CC1=C(C(=O)N(C(=O)N1CC2=C(C=CC=C2F)C(F)(F)F)CC(C3=CC=CC=C3)NCCCC(=O)O)C4=C(C(=CC=C4)OC)F';

export const GNRH_PEPTIDE_ANALOGS_LESSON: ClassLesson = {
  classId: 'gnrh_peptide_analogs',
  title: 'GnRH Peptide Analogs',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The GnRH receptor on pituitary gonadotrophs. The natural ligand is a decapeptide, pGlu-His-Trp-Ser-Tyr-Gly-Leu-Arg-Pro-Gly-NH₂, and every drug here is that sequence with two or three residues changed. No co-structure was examined.',
    intendedEffect:
      'Paradoxically, to switch the axis OFF. Physiological GnRH release is pulsatile, and continuous receptor occupancy desensitises and down-regulates the gonadotroph — so an agonist given continuously first causes a surge of LH and FSH and then profound suppression. An antagonist suppresses immediately, with no surge.',
    problemSolved:
      'Medical castration in prostate cancer, suppression in endometriosis and fibroids, central precocious puberty, and controlled ovarian stimulation. The agonist flare is clinically dangerous — it can precipitate spinal cord compression in metastatic prostate cancer — which is why antagonists exist and why an antiandrogen covers the first weeks of agonist therapy.',
  },
  prototype: {
    drugKey: 'goserelin',
    name: 'Goserelin',
    smiles: GOSERELIN,
    cid: 5311128,
    pharmacophoreSummary:
      'The GnRH decapeptide with two changes: glycine at position 6 replaced by D-serine carrying a tert-butyl ether, and the C-terminal glycinamide replaced by an azaglycine semicarbazide. Both changes do the same thing — stop peptidases.',
  },
  pieces: [
    {
      id: 'pyroglutamate',
      label: 'The N-terminal pyroglutamate',
      roleType: 'PD',
      smarts: '[NX3;H1]1[CX3](=O)[CH2][CH2][CX4]1',
      question:
        'Click the five-membered lactam at the start of the chain — the residue that is already cyclised in the natural hormone.',
      hint: 'A five-membered ring with an N–H and a C=O, at one end of the peptide.',
      wrongClickNote: 'That is the N-terminal pyroglutamate residue.',
      explanation:
        'GnRH begins with pyroglutamate — glutamate cyclised onto its own amino group — so the peptide has no free N-terminus. Every agonist in this class keeps it unchanged.',
      whyItMustBeThere:
        'It is both a recognition element and a built-in protection: aminopeptidases need a free α-amino group, and a pyroglutamate has none. Nature solved half the stability problem before the chemists arrived, which is why the synthetic modifications are all at positions 6 and 10.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The GnRH receptor binding site. No residue is named: no co-structure was examined for this lesson.',
        theory:
          'Peptide hormones that circulate are usually protected at their termini, by cyclisation, amidation or an unusual residue. Recognising those features tells you which parts of a peptide drug are inherited and which were engineered.',
        breaksIf: 'The ring is opened to glutamate, exposing a free N-terminus to aminopeptidases.',
      },
    },
    {
      id: 'arginine-guanidine',
      label: 'The arginine at position 8',
      roleType: 'PD',
      smarts: '[NX2]=[CX3]([NX3])[NX3]',
      question: 'Click the guanidine — the cationic side chain near the C-terminal end.',
      hint: 'One carbon bonded to three nitrogens, on a side chain.',
      wrongClickNote: 'That is the arginine 8 guanidine side chain.',
      explanation:
        'Conserved in GnRH and in every agonist analogue. Compare the vasopressin lesson, where position 8 is also an arginine and also the selectivity determinant — two unrelated peptide hormone families, both discriminating at residue 8.',
      whyItMustBeThere:
        'It is part of the core recognition the analogues could not alter. The design logic of this class is visible in what was and was not changed: positions 1 through 5 and 7 through 9 are untouched because they are the pharmacophore, and the engineering is confined to 6 and 10 where the peptidases attack.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'Not asserted — no co-structure.',
        theory:
          'In a peptide drug, the residues left unmodified across a whole analogue series are the pharmacophore, and the modified ones are the pharmacokinetics. Reading an analogue against its parent sequence is the fastest way to tell which is which.',
        breaksIf: 'Position 8 is substituted, which the clinical agonists do not do.',
      },
    },
    {
      id: 'tert-butyl-ether',
      label: 'The position-6 tert-butyl ether (the main fix)',
      roleType: 'PK',
      smarts: '[CH3][CX4]([CH3])([CH3])[OX2]',
      question:
        'Natural GnRH has a glycine at position 6, and the enzyme that destroys it cuts right there. Click what goserelin has instead.',
      hint: 'Three methyls on a carbon attached to an oxygen, in a side chain.',
      wrongClickNote: 'That is the tert-butyl ether of the D-serine at position 6.',
      explanation:
        'Endopeptidase cleaves GnRH between residues 6 and 7. Replacing glycine 6 with a bulky D-amino acid blocks that cleavage both sterically and by stereochemistry — proteases are specific for L-residues — and it also raises receptor affinity.',
      whyItMustBeThere:
        'It is why these drugs exist at all. Native GnRH has a half-life of two to four minutes; a D-residue at position 6 extends it to hours and makes depot formulations possible, so a monthly or three-monthly implant can deliver the continuous occupancy that desensitises the receptor. The therapeutic effect depends on a pharmacokinetic modification, which is unusual and worth stating plainly.',
    },
    {
      id: 'azaglycine',
      label: 'The C-terminal azaglycine',
      roleType: 'PK',
      smarts: '[NX3][NX3][CX3](=O)[NX3;H2]',
      question:
        'Click the group at the far end with two nitrogens bonded to each other.',
      hint: 'An N–N linkage next to a carbonyl and an –NH₂, at the end of the chain.',
      wrongClickNote: 'That is the azaglycine semicarbazide at the C-terminus.',
      explanation:
        'Goserelin replaces the C-terminal glycinamide with azaglycine, where a nitrogen takes the place of the α-carbon. Leuprolide instead deletes glycine 10 entirely and caps proline 9 as an ethylamide — a different solution to the same problem.',
      whyItMustBeThere:
        'It blocks carboxypeptidase at the other end. Between the position-6 D-residue and this C-terminal modification, both proteolytic routes are closed — which is the general pattern for peptide drugs, and the same two-ended strategy desmopressin uses on vasopressin.',
    },
  ],
  relatives: [
    {
      drugKey: 'leuprolide',
      name: 'Leuprolide (the other agonist)',
      smiles: LEUPROLIDE,
      changedSmarts: '[CH3][CH2][NX3;H1][CX3]=O',
      whatChanged:
        'D-leucine at position 6 instead of goserelin’s tert-butyl-D-serine, and the C-terminus truncated to a proline ethylamide rather than azaglycine.',
      whatItBuys:
        'The same pharmacology by the same logic. Both drugs put a D-residue at 6 and cap the C-terminus; the particular choices differ and the clinical behaviour does not. Comparing them shows that the engineering positions matter and the exact substituents do not — which is the clearest evidence that these are pharmacokinetic rather than pharmacodynamic modifications.',
    },
    {
      drugKey: 'degarelix',
      name: 'Degarelix (an antagonist, not an agonist)',
      smiles: DEGARELIX,
      changedSmarts: '[NX3;H1][CX3](=O)[NX3;H2]',
      whatChanged:
        'Five or more residues replaced with unnatural D-amino acids — chlorophenylalanine, naphthylalanine, pyridylalanine, ureido-substituted phenylalanines — so little of the original sequence remains.',
      whatItBuys:
        'Immediate suppression with no flare. Because it blocks the receptor rather than occupying it productively, testosterone falls within days instead of rising first — which matters when a patient has spinal metastases and cannot tolerate a surge. The cost is injection-site reactions from its gel-forming depot, and the lesson in the structure is that converting a peptide agonist into an antagonist took wholesale replacement, not one substitution.',
    },
    {
      drugKey: 'elagolix',
      name: 'Elagolix (abandoning the peptide altogether)',
      smiles: ELAGOLIX,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged: 'Not a peptide at all — a small non-peptide antagonist of the same receptor, taken orally.',
      whatItBuys:
        'Everything the peptide route costs. Every drug above must be injected, because peptides are not absorbed; elagolix is a tablet. It also allows partial rather than complete suppression by dose, which is useful in endometriosis where total estrogen deprivation causes bone loss. It is the endpoint this whole class was working toward.',
    },
  ],
  transferCheck: {
    drugKey: 'leuprolide',
    name: 'Leuprolide',
    smiles: LEUPROLIDE,
    prompt:
      'Leuprolide and goserelin are modified at the same two positions by different means. Click leuprolide’s C-terminal cap.',
    answerSmarts: '[CH3][CH2][NX3;H1][CX3]=O',
    explanation:
      'The ethylamide on proline 9 — leuprolide has deleted glycine 10 entirely and capped what remains, where goserelin instead replaced glycine 10 with azaglycine. Both block carboxypeptidase; neither changes the receptor pharmacology. The same is true at position 6, where leuprolide uses D-leucine and goserelin tert-butyl-D-serine. Two drugs, the same two engineering sites, different chemistry at each, and clinically interchangeable — which tells you these modifications buy survival in plasma, not affinity.',
    hint: 'An N–H amide carrying a two-carbon chain, at the end of the peptide.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: PARTIAL. No GnRH-receptor complex with leuprolide, goserelin, triptorelin, nafarelin or buserelin is in the RCSB (name searches return only receptor-free peptide entries: 1YY2 leuprolide by NMR; 4D5M triptorelin by X-ray). A GnRHR complex with native GnRH (gonadorelin) DOES exist: 9U4W (cryo-EM 3.18 A, pig GnRHR with mammalian GnRH) and 9U4Y (Xenopus GnRHR), found in this pass; the human receptor structure 7BR3 (X-ray 2.79 A) holds a small-molecule ligand, not a peptide. So the note is correct for the analogues named and incomplete for native GnRH. Earlier note retained: NO co-structure was examined and NO residue is named. No GnRH receptor complex with any of these peptides was located or measured.',
    'The GnRH sequence, the position 6-7 endopeptidase cleavage site, and the identification of positions 6 and 10 as the engineering sites are standard peptide pharmacology stated without a cited source.',
    'The native GnRH half-life of two to four minutes, and the extension achieved by D-substitution, come from the existing module data and standard references.',
    'The agonist flare mechanism (initial surge then desensitisation and down-regulation with continuous occupancy) is standard endocrinology; the spinal cord compression risk and the practice of antiandrogen cover are standard clinical teaching, neither verified here.',
    'The structural descriptions of degarelix\u2019s unnatural residues are read from its SMILES, but the claim that antagonism required wholesale replacement rather than a single substitution is interpretation.',
    'Checked 2026-12-16: VERIFIED: PubChem CID 5311128 is goserelin (C59H84N18O14, 9 defined stereocentres). Earlier note retained: Goserelin’s CID 5311128 was confirmed by a separate PubChem lookup.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All four structures are drawn FLAT. These are peptides built deliberately from D-amino acids — the entire stability strategy is stereochemical — and a 2D depiction cannot distinguish D from L at any position. This is the most severe depiction limitation of any lesson in the project, and the transfer check deliberately asks about a feature that IS visible.',
  ],
  alsoSee: ['nonpeptide_gnrh_antagonists', 'neurohypophyseal_peptides'],
};
