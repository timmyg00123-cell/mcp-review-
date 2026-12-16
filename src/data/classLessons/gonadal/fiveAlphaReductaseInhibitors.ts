import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const FINASTERIDE = 'CC12CCC3C(C1CCC2C(=O)NC(C)(C)C)CCC4C3(C=CC(=O)N4)C';
const TESTOSTERONE = 'CC12CCC3C(C1CCC2O)CCC4=CC(=O)CCC34C';
const DIHYDROTESTOSTERONE = 'CC12CCC(=O)CC1CCC3C2CCC4(C3CCC4O)C';
const BICALUTAMIDE = 'CC(CS(=O)(=O)C1=CC=C(C=C1)F)(C(=O)NC2=CC(=C(C=C2)C#N)C(F)(F)F)O';

export const FIVE_ALPHA_REDUCTASE_INHIBITORS_LESSON: ClassLesson = {
  classId: 'five_alpha_reductase_inhibitors',
  title: '5α-Reductase Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Steroid 5α-reductase type 2 (SRD5A2), the NADPH-dependent enzyme that reduces testosterone’s A-ring double bond to give dihydrotestosterone. A structure of the human enzyme with NADPH exists but none with finasteride was located, so no residue is named.',
    intendedEffect:
      'Lower dihydrotestosterone without lowering testosterone. Because DHT is the androgen of prostate, scalp and skin while testosterone itself serves muscle, bone and libido, blocking the conversion produces a tissue-selective androgen blockade that no receptor antagonist can match.',
    problemSolved:
      'Benign prostatic hyperplasia, where it shrinks the gland over months rather than merely relaxing it, and male pattern baldness. The selectivity is the whole value: unlike an antiandrogen it does not castrate. Its risks — sexual dysfunction and the reported persistence of symptoms after stopping — are the reason the risk-benefit discussion matters.',
  },
  prototype: {
    drugKey: 'finasteride',
    name: 'Finasteride',
    smiles: FINASTERIDE,
    cid: 57363,
    pharmacophoreSummary:
      'A 4-azasteroid: testosterone’s A ring with carbon 4 replaced by nitrogen, giving an α,β-unsaturated lactam, and the 17β-hydroxyl replaced by a tert-butyl amide. One atom substitution in the ring converts a substrate into a mechanism-based inhibitor.',
  },
  pieces: [
    {
      id: 'aza-lactam',
      label: 'The 4-aza lactam (one atom, the whole drug)',
      roleType: 'PD',
      smarts: '[NX3;H1][CX3]=O',
      question:
        'Compare the first ring with testosterone’s. Click the N–H next to a carbonyl — and note that testosterone has a carbon there.',
      hint: 'A nitrogen with one hydrogen, adjacent to a C=O, inside the first ring.',
      wrongClickNote: 'That is the 4-aza lactam nitrogen of the A ring.',
      explanation:
        'Replacing C4 with nitrogen turns the A-ring enone into an α,β-unsaturated lactam. The enzyme begins to reduce it as it would testosterone, and the hydride transfer produces an enolate intermediate that forms an essentially irreversible NADP⁺-dihydrofinasteride adduct — so finasteride is a mechanism-based inhibitor, not a competitive one.',
      whyItMustBeThere:
        'It is the single atom that makes the drug. A 4-carbon steroid with the same substituents is a substrate; a 4-aza steroid is a suicide inhibitor. This is the most economical example of mechanism-based inhibition in the project — one nitrogen for one carbon, and turnover becomes inactivation.',
      bindingTheory: {
        interactionType: 'covalent',
        partner:
          'SRD5A2 and its NADPH cofactor, forming a covalent adduct with NADP⁺ — and the structure proves it: PDB 7BW1 is human SRD5A2 solved with that very adduct in the active site (finasteride covalently attached to NADP, component NDX). Measured from it, the adduct is held by Arg227 NH2 at 2.52 Å, His231 NE2 at 2.77 Å, Tyr178 OH at 2.80 Å and Glu57 OE1 at 2.87 Å, in SRD5A2 numbering, which the deposition follows directly (UniProt P31213).',
        theory:
          'A mechanism-based inhibitor of a reductase works by being reducible into something that cannot leave. Here the drug is reduced and then captures the oxidised cofactor, so a single catalytic event permanently consumes both enzyme turnover and cofactor — which is why the inhibition behaves as irreversible and why the effect takes months to reverse.',
        breaksIf:
          'The nitrogen is replaced by carbon, giving a substrate; or the ring double bond removed, so there is nothing to reduce.',
      },
    },
    {
      id: 'tert-butyl-amide',
      label: 'The 17β tert-butyl amide',
      roleType: 'PD',
      smarts: '[CH3][CX4]([CH3])([CH3])[NX3]',
      question:
        'Click the bulky group at the far end — where testosterone carries a plain hydroxyl.',
      hint: 'Three methyls on one carbon, attached to an amide nitrogen.',
      wrongClickNote: 'That is the tert-butyl group of the C17 carboxamide.',
      explanation:
        'A bulky amide in place of the 17β-hydroxyl. The enzyme tolerates it, which is informative — it means SRD5A2 reads the A ring closely and the D-ring end loosely, the opposite of the androgen receptor.',
      whyItMustBeThere:
        'It is what keeps finasteride out of the androgen receptor. The receptor lesson measures testosterone\u2019s 17β-hydroxyl against Asn705 at 2.66 Å and Thr877 at 2.82 Å; a tert-butyl amide cannot make those contacts, so finasteride has essentially no direct androgenic or antiandrogenic activity. It blocks the enzyme and leaves the receptor alone — the structural basis of a drug that lowers DHT without being an antiandrogen.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The D-ring region of the SRD5A2 substrate site; not verified from a structure.',
        theory:
          'When two proteins handle the same steroid, the one that reads a given end loosely is the one you can modify there. Bulking up a position the enzyme ignores and the receptor requires is a clean way to separate enzyme inhibition from receptor activity.',
        breaksIf:
          'Replaced by a 17β-hydroxyl, which would restore androgen receptor binding and make the molecule a hormone again.',
      },
    },
    {
      id: 'a-ring-enone-comparison',
      label: 'The lactam carbonyl and ring alkene',
      roleType: 'CORE',
      smarts: '[CX3](=O)[CX3]=[CX3]',
      question:
        'Click the carbonyl with the double bond beside it — the arrangement the enzyme reduces.',
      hint: 'A C=O conjugated to a C=C, in the first ring.',
      wrongClickNote: 'That is the α,β-unsaturated system of the lactam.',
      explanation:
        'The conjugated alkene is what 5α-reductase reduces in testosterone, and it is retained here so the enzyme still attempts the reaction. Everything about the drug depends on it being a plausible substrate right up to the moment it is not.',
      whyItMustBeThere:
        'Without the unsaturation there is nothing to reduce and no mechanism-based inhibition — only a 4-azasteroid that sits in the site. Dutasteride, the dual type 1 and type 2 inhibitor, keeps exactly this arrangement and changes the C17 amide, confirming which end is which.',
    },
  ],
  relatives: [
    {
      drugKey: 'testosterone',
      name: 'Testosterone (the substrate)',
      smiles: TESTOSTERONE,
      changedSmarts: '[OX2H][CX4H1]',
      whatChanged:
        'Carbon at position 4 instead of nitrogen, and a 17β-hydroxyl instead of a tert-butyl amide.',
      whatItBuys:
        'The comparison that makes the design visible. Finasteride is testosterone with one ring carbon swapped for nitrogen and the C17 end bulked up — the first change converts substrate into suicide inhibitor, the second removes receptor activity. Two modifications, two entirely separate purposes.',
    },
    {
      drugKey: 'dihydrotestosterone',
      name: 'Dihydrotestosterone (the product being prevented)',
      smiles: DIHYDROTESTOSTERONE,
      changedSmarts: '[CX4][CX3](=O)[CX4]',
      whatChanged:
        'Testosterone after the reduction finasteride blocks — the A-ring alkene is gone and the ketone is saturated.',
      whatItBuys:
        'The reason the whole class works. DHT binds the androgen receptor several times more tightly than testosterone and is the dominant androgen in prostate and hair follicle. Preventing its formation lowers androgen signalling where DHT matters and leaves it intact where testosterone suffices — a selectivity achieved by targeting an enzyme rather than a receptor.',
    },
    {
      drugKey: 'bicalutamide',
      name: 'Bicalutamide (the receptor alternative)',
      smiles: BICALUTAMIDE,
      changedSmarts: '[CX2]#[NX1]',
      whatChanged: 'A non-steroidal receptor antagonist rather than an enzyme inhibitor.',
      whatItBuys:
        'The contrast that explains why both exist. An antiandrogen blocks the receptor everywhere, so it blocks testosterone and DHT alike and causes gynaecomastia and loss of libido. Finasteride removes only DHT, so prostate and scalp are affected and muscle and libido largely are not. For benign prostatic hyperplasia that selectivity is decisive; for prostate cancer, where complete blockade is wanted, it is insufficient.',
    },
  ],
  transferCheck: {
    drugKey: 'testosterone',
    name: 'Testosterone',
    smiles: TESTOSTERONE,
    prompt:
      'Finasteride differs from this molecule at two positions. Click testosterone’s 17β-hydroxyl — then recall what the OTHER difference is, and which one makes finasteride a drug.',
    answerSmarts: '[OX2H][CX4H1]',
    explanation:
      'The 17β-hydroxyl, which finasteride replaces with a tert-butyl amide — and that change is the one that keeps finasteride OUT of the androgen receptor, since the bulky amide cannot make the Asn705 and Thr877 contacts measured at 2.66 and 2.82 Å. The change that makes it a drug is elsewhere: carbon 4 of the A ring is replaced by nitrogen, turning the enone into an α,β-unsaturated lactam that 5α-reductase tries to reduce and is inactivated by. One atom creates the inhibition; the other modification prevents an unwanted hormonal activity.',
    hint: 'An –OH on a CH of the five-membered D ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED. RCSB 7BW1: X-ray 2.8 A, human 3-oxo-5-alpha-steroid 4-dehydrogenase 2 (SRD5A2) \'in complex with finasteride\', ligand component NDX (the NADP-finasteride adduct). Re-measured from the mmCIF: Arg227 NH2 2.52 A, His231 NE2 2.77 A, Tyr178 OH 2.80 A, Glu57 OE1 2.87 A to the adduct. Numbering frame: deposition numbering equals UniProt P31213 (letters R227, H231, Y178, E57 confirmed in the sequence). Earlier note retained: CORRECTED 2026-12-13: a finasteride co-structure DOES exist — PDB 7BW1 is human SRD5A2 with the covalent NADP–finasteride adduct (component NDX) bound in the active site, and the piece-1 contacts are measured from it. An earlier version of this flag wrongly said the entry contained bare NADPH and no inhibitor; a chemical-dictionary search for the free drug misses the deposit because it contains the adduct, not free finasteride.',
    'Checked 2026-12-16: VERIFIED. 7BW1 contains NDX, the covalent NADP-finasteride adduct, as stated (RCSB component list OLC, NDX, SO4). Earlier note retained: The mechanism-based inhibition account is the standard published mechanism; the adduct itself, however, is a structural fact — PDB 7BW1 is solved with the NADP+-dihydrofinasteride adduct in the SRD5A2 active site. The mechanistic sequence (hydride transfer, enolate capture) remains literature, which a static structure cannot show.',
    'Checked 2026-12-16: VERIFIED. The comparison values (Asn705 2.66 A, Thr877 2.82 A) reproduce from 2AM9; numbering is the PDB frame (one lower than UniProt P10275: N706, T878). Earlier note retained: The androgen receptor contacts quoted for comparison (Asn705 2.66 Å, Thr877 2.82 Å) ARE measured, from PDB 2AM9 with testosterone, in the androgens lesson of this project. The inference that a tert-butyl amide cannot make them is structural reasoning, not an observation.',
    'The claim that SRD5A2 reads the A ring closely and the D ring loosely is inferred from the tolerance of the bulky C17 amide, not from a structure.',
    'The tissue division between DHT and testosterone, and the resulting selectivity of this class, is standard endocrinology stated without cited figures.',
    'Dutasteride is named as the dual type 1 and 2 inhibitor but is not in this module\u2019s drug list.',
    'The reported persistence of sexual adverse effects after discontinuation is contested in the literature; the lesson mentions it without asserting causality or incidence.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All four structures are drawn FLAT. The lesson refers to 17β and to 5α reduction, and neither is visible in a 2D depiction.',
  ],
  alsoSee: ['androgens', 'ar_antagonists'],
};
