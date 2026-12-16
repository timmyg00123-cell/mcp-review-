import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const ELAGOLIX =
  'CC1=C(C(=O)N(C(=O)N1CC2=C(C=CC=C2F)C(F)(F)F)CC(C3=CC=CC=C3)NCCCC(=O)O)C4=C(C(=CC=C4)OC)F';
const RELUGOLIX =
  'CN(C)CC1=C(SC2=C1C(=O)N(C(=O)N2CC3=C(C=CC=C3F)F)C4=NN=C(C=C4)OC)C5=CC=C(C=C5)NC(=O)NOC';
const LEUPROLIDE =
  'CCNC(=O)C1CCCN1C(=O)C(CCCN=C(N)N)NC(=O)C(CC(C)C)NC(=O)C(CC(C)C)NC(=O)C(CC2=CC=C(C=C2)O)NC(=O)C(CO)NC(=O)C(CC3=CNC4=CC=CC=C43)NC(=O)C(CC5=CN=CN5)NC(=O)C6CCC(=O)N6';

export const NONPEPTIDE_GNRH_ANTAGONISTS_LESSON: ClassLesson = {
  classId: 'nonpeptide_gnrh_antagonists',
  title: 'Non-Peptide GnRH Antagonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The same GnRH receptor the peptide analogs bind, blocked competitively by a small molecule that shares nothing with a decapeptide. No residue is named here.',
    intendedEffect:
      'Block the receptor immediately and reversibly, suppressing LH and FSH without the agonist flare. Because suppression is dose-dependent rather than all-or-nothing, these drugs can achieve partial estrogen suppression — enough to treat endometriosis without the bone loss of complete deprivation.',
    problemSolved:
      'Endometriosis pain, heavy bleeding from fibroids, and prostate cancer — and the problem they really solve is the route of administration. Every GnRH drug before them required injection or a depot implant; these are tablets.',
  },
  prototype: {
    drugKey: 'elagolix',
    name: 'Elagolix',
    smiles: ELAGOLIX,
    cid: 11250647,
    pharmacophoreSummary:
      'A pyrimidine-2,4-dione — a uracil — carrying three aryl groups and a carboxylic acid on a secondary amine chain. Five fluorines, a methoxy, and nothing resembling an amino acid. Compare the peptides it replaces: fifty-nine carbons of decapeptide against thirty-two of drug.',
  },
  pieces: [
    {
      id: 'uracil-core',
      label: 'The pyrimidinedione core',
      roleType: 'PD',
      smarts: 'O=c',
      question:
        'Click the two carbonyls of the central ring — the scaffold both drugs in this class are built on.',
      hint: 'Two C=O groups attached to the six-membered ring carrying the nitrogens.',
      wrongClickNote: 'Those are the two carbonyls of the pyrimidine-2,4-dione core.',
      explanation:
        'A uracil-like ring bearing substituents on both nitrogens and both remaining ring positions. Relugolix uses the same arrangement fused to a thiophene, so the core is conserved across the class while every substituent varies.',
      whyItMustBeThere:
        'It is the chassis that holds three aryl groups at defined angles, which is what a small molecule needs to span a pocket evolved for a decapeptide. The pattern recurs throughout this project: when a small molecule displaces a peptide, it does so by presenting a few well-placed hydrophobic and polar groups on a rigid frame rather than by mimicking the peptide.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The GnRH receptor pocket. No residue is named.',
        theory:
          'Peptide receptors have large pockets with several subsites, and a rigid small molecule that happens to fill two or three of them can outcompete the natural ligand without resembling it. The vaptan lesson makes the same point about vasopressin, and the P2Y12 lesson about ADP.',
        breaksIf:
          'The ring is opened or its substitution pattern changed, since every substituent position depends on the core geometry.',
      },
    },
    {
      id: 'carboxylic-acid',
      label: 'The carboxylic acid',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question: 'Click the acid at the end of the flexible chain.',
      hint: 'A –COOH at the end of a short chain from a secondary amine.',
      wrongClickNote: 'That is the carboxylic acid on the butanoic acid chain.',
      explanation:
        'Ionised at physiological pH, it supplies the molecule’s only negative charge and is a major determinant of how it is handled — elagolix is a substrate for OATP1B1 hepatic uptake and is cleared largely by CYP3A4.',
      whyItMustBeThere:
        'The acid gives solubility and transporter recognition, and it is the feature relugolix abandoned — relugolix has no acid at all, using a urea and a dimethylamino group instead. Comparing the two shows that the acid is a property of elagolix rather than a requirement of the receptor.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'Not asserted — no co-structure.',
        theory:
          'An acid on an otherwise lipophilic antagonist usually serves solubility and transport more than affinity, and the test is whether related drugs keep it. Relugolix does not, so it is not a pharmacophore element.',
        breaksIf: 'Esterified, which would change the distribution more than the receptor binding.',
      },
    },
    {
      id: 'secondary-amine',
      label: 'The secondary amine',
      roleType: 'PD',
      smarts: '[NX3;H1]([CX4])[CX4]',
      question: 'Click the nitrogen with one hydrogen, joining the benzylic carbon to the acid chain.',
      hint: 'An N–H between two saturated carbons, in the chain bearing the acid.',
      wrongClickNote: 'That is the secondary amine of the side chain.',
      explanation:
        'It links the aryl-bearing stereocentre to the acid chain and provides a hydrogen-bond donor. It also sits on the molecule’s only stereocentre, and elagolix is a single enantiomer.',
      whyItMustBeThere:
        'It positions the acid relative to the core. The stereocentre is the more important point: a single-enantiomer small molecule replacing a peptide built from D-amino acids is the same stereochemical problem solved a different way — and unlike the peptides, this one is a tablet.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Not asserted — no co-structure.',
        theory:
          'A donor in a flexible linker usually contributes less than the groups it positions. Its real function is geometric, which is why it survives in elagolix and is absent from relugolix.',
        breaksIf: 'N-methylated, losing the donor, or the stereocentre inverted.',
      },
    },
    {
      id: 'trifluoromethyl',
      label: 'The fluorinated aryl groups',
      roleType: 'PK',
      smarts: '[F][CX4]([F])([F])',
      question:
        'Click the trifluoromethyl group — one of five fluorines on this molecule.',
      hint: 'A carbon bearing three fluorines, on one of the benzene rings.',
      wrongClickNote: 'That is the trifluoromethyl group.',
      explanation:
        'Fluorine blocks oxidative metabolism at the positions it occupies and raises lipophilicity. Elagolix carries a trifluoromethyl and two ring fluorines; relugolix carries two ring fluorines of its own.',
      whyItMustBeThere:
        'It is a large part of why an oral GnRH drug is possible. A molecule that must survive first pass and reach the pituitary needs its aryl rings protected, and fluorination is the cheapest protection. The remaining metabolism falls on CYP3A4, so strong inducers reduce efficacy and strong inhibitors raise exposure — and elagolix itself induces CYP3A4, which matters for oral contraceptives taken alongside it.',
    },
  ],
  relatives: [
    {
      drugKey: 'relugolix',
      name: 'Relugolix (the same idea, no acid)',
      smiles: RELUGOLIX,
      changedSmarts: '[NX3;H1][CX3](=O)[NX3][OX2][CH3]',
      whatChanged:
        'The pyrimidinedione is fused to a thiophene, the acid chain is gone, and the molecule carries a dimethylaminomethyl group and a methoxyurea instead.',
      whatItBuys:
        'Once-daily oral androgen deprivation in prostate cancer, in a field where injections had been the only option for decades — and in its outcome trial fewer cardiovascular events than the depot agonist comparator. Note what it keeps: the pyrimidinedione core and the fluorinated benzyl group. Note what it drops: the carboxylic acid, confirming that was elagolix\u2019s property and not the class\u2019s.',
    },
    {
      drugKey: 'leuprolide',
      name: 'Leuprolide (the peptide being replaced)',
      smiles: LEUPROLIDE,
      changedSmarts: '[NX2]=[CX3]([NX3])[NX3]',
      whatChanged:
        'A nine-residue peptide agonist, injected as a depot, with a conserved arginine guanidine and a D-amino acid at position 6.',
      whatItBuys:
        'The comparison that explains why this class exists. Leuprolide works by continuous occupancy, so it causes a testosterone surge before it suppresses; the antagonists suppress at once. Leuprolide must be injected; these are tablets. And leuprolide suppresses completely, while an oral antagonist can be dosed for partial suppression — which is what makes elagolix usable in endometriosis without add-back therapy at lower doses.',
    },
  ],
  transferCheck: {
    drugKey: 'relugolix',
    name: 'Relugolix',
    smiles: RELUGOLIX,
    prompt:
      'Relugolix and elagolix share a scaffold but not a side chain. Click relugolix’s methoxyurea — the group that replaced elagolix’s acid.',
    answerSmarts: '[NX3;H1][CX3](=O)[NX3][OX2][CH3]',
    explanation:
      'The N-methoxyurea. Elagolix carries a carboxylic acid on a flexible amine chain and relugolix carries this neutral urea instead, while both keep the pyrimidinedione core and a fluorinated benzyl group. That tells you which features belong to the class and which to the individual drug: the core and the fluorinated aryl are the pharmacophore, and the acid was elagolix\u2019s solubility and transport solution, not a receptor requirement. Both are oral, which is the whole point — every GnRH drug before them had to be injected.',
    hint: 'A urea whose nitrogen carries an –OCH₃, at the end of the molecule furthest from the dimethylamino group.',
  },
  flaggedClaims: [
    'Checked 2026-12-15: the GnRH receptor with elagolix has been solved (PDB 7BR3); none was found for relugolix. No co-structure was examined for this lesson and no residue is named.',
    'The assignment of the pyrimidinedione core as the conserved pharmacophore, and the carboxylic acid as elagolix-specific, is structural reasoning from comparing the two molecules — supported by the observation that relugolix lacks the acid, but not by any binding data.',
    'Checked 2026-12-16: PARTIAL against the ORILISSA and ORIAHNN FDA labels (openFDA, 2025). VERIFIED: CYP3A is the major metabolic pathway (minor CYP2D6, CYP2C8, glucuronidation); hepatic uptake involves OATP1B1 and reduced-function SLCO1B1 521T>C carriers have higher elagolix concentrations; ketoconazole raised elagolix AUC 2.20-fold; elagolix raised digoxin Cmax 1.71-fold and AUC 1.26-fold. NOT CONFIRMED: elagolix CYP3A induction and the oral contraceptive interaction (the table rows were not read).',
    'Checked 2026-12-15: the elagolix label states that it causes dose-dependent suppression of LH and FSH and so of estradiol and progesterone, and dose-dependent bone loss. That supports titratable partial suppression as the rationale; the endometriosis indication is in the same label.',
    'Checked 2026-12-16: VERIFIED from the primary abstract, Shore et al. (HERO), N Engl J Med 2020 (PMID 32469183): 930 men with advanced prostate cancer; castration maintained through 48 weeks in 96.7% on relugolix vs 88.8% on leuprolide; major adverse cardiovascular events 2.9% vs 6.2% (HR 0.46, 95% CI 0.24-0.88). The cardiovascular result was a safety comparison in a trial not powered for it; the abstract does not claim a mechanism.',
    'That these are the first oral GnRH-axis drugs is accurate as far as this project checked but was not verified against a regulatory record.',
    'Checked 2026-12-16: VERIFIED against PubChem: elagolix CID 11250647 has 1 defined stereocentre; relugolix CID 10348973 has 0. Earlier note retained: Both structures are drawn FLAT. Elagolix is a single enantiomer with one stereocentre, which the depiction cannot show.',
  ],
  alsoSee: ['gnrh_peptide_analogs', 'nk3_antagonists'],
};
