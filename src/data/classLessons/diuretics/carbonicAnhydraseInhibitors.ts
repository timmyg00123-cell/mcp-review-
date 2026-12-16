import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const ACETAZOLAMIDE = 'CC(=O)NC1=NN=C(S1)S(=O)(=O)N';
const METHAZOLAMIDE = 'CC(=O)N=C1N(N=C(S1)S(=O)(=O)N)C';
const DORZOLAMIDE = 'CCNC1CC(S(=O)(=O)C2=C1C=C(S2)S(=O)(=O)N)C';
const HYDROCHLOROTHIAZIDE = 'C1NC2=CC(=C(C=C2S(=O)(=O)N1)S(=O)(=O)N)Cl';

export const CARBONIC_ANHYDRASE_INHIBITORS_LESSON: ClassLesson = {
  classId: 'carbonic_anhydrase_inhibitors',
  title: 'Carbonic Anhydrase Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Carbonic anhydrase (CA II, UniProt P00918 — the fast cytosolic isoform), a zinc metalloenzyme that hydrates CO₂ to bicarbonate. The catalytic zinc is held by three histidines and normally carries a hydroxide ion; the drug takes the hydroxide’s place.',
    intendedEffect:
      'In the proximal tubule, stop the enzyme and bicarbonate can no longer be reclaimed, so sodium bicarbonate is lost in the urine — an alkaline diuresis with a metabolic acidosis to match. Because the same enzyme makes aqueous humour and cerebrospinal fluid, inhibiting it also lowers intraocular pressure and shifts cerebral acid-base balance.',
    problemSolved:
      'Glaucoma, acute mountain sickness, and alkalinisation of the urine. As a diuretic it is weak and self-limiting — the acidosis it produces removes its own substrate within days — so the renal indication is largely historical. The lesson is worth learning anyway, because the mechanism is the cleanest example of metal coordination in pharmacology.',
  },
  prototype: {
    drugKey: 'acetazolamide',
    name: 'Acetazolamide',
    smiles: ACETAZOLAMIDE,
    cid: 1986,
    pharmacophoreSummary:
      'A thiadiazole ring with a sulfonamide at one end and an acetamido group at the other. Thirteen heavy atoms, one of which does the entire job: the sulfonamide nitrogen, which binds the catalytic zinc directly.',
  },
  pieces: [
    {
      id: 'zinc-binding-sulfonamide',
      label: 'The sulfonamide (which binds the zinc itself)',
      roleType: 'PD',
      smarts: '[SX4](=O)(=O)[NX3;H2]',
      question:
        'This enzyme works through a zinc ion carrying a hydroxide. Click the group on the drug that takes that hydroxide’s place.',
      hint: 'The –SO₂NH₂ at one end of the five-membered ring.',
      wrongClickNote:
        'That is the sulfonamide, the group that coordinates the catalytic zinc.',
      explanation:
        'Measured in a carbonic anhydrase II structure with acetazolamide bound, the sulfonamide nitrogen sits 2.13 Å from the zinc — direct coordination. The zinc’s three protein ligands are there too, at 2.04, 2.13 and 1.95 Å, so the drug’s nitrogen simply becomes the fourth ligand in place of the catalytic hydroxide. The same nitrogen also hydrogen-bonds a threonine at 2.51 Å.',
      whyItMustBeThere:
        'There is nothing else. The sulfonamide nitrogen must be deprotonated to bind zinc, so this group has to be an unsubstituted, acidic primary sulfonamide — substitute the nitrogen and the drug stops working entirely. Every carbonic anhydrase inhibitor in clinical use, from acetazolamide to the topical eye drops, carries exactly this group for exactly this reason.',
      bindingTheory: {
        interactionType: 'coordination',
        partner:
          'The catalytic Zn²⁺ of carbonic anhydrase II, held by His94, His96 and His119, with Thr199 hydrogen-bonding the same nitrogen (PDB 1ZSB numbering).',
        theory:
          'A metalloenzyme inhibitor needs a group that can replace whatever the metal normally holds. Here the native ligand is hydroxide, so the drug needs an anion of similar size and charge: a deprotonated sulfonamide nitrogen. This is why the pharmacophore is so narrow — the requirement is not shape complementarity but the chemistry of a zinc-binding anion, and remarkably few groups qualify.',
        keyNumber:
          'Sulfonamide N to Zn²⁺ 2.13 Å; Zn to His94 NE2 2.04 Å, His96 NE2 2.13 Å, His119 ND1 1.95 Å; sulfonamide N to Thr199 OG1 2.51 Å (PDB 1ZSB).',
        breaksIf:
          'The sulfonamide nitrogen is alkylated or acylated so it can no longer ionise, or the group is replaced by a carboxamide, which does not bind zinc.',
      },
    },
    {
      id: 'thiadiazole-nitrogens',
      label: 'The ring nitrogens',
      roleType: 'PD',
      smarts: '[nX2]',
      question:
        'The ring is not just a handle for the sulfonamide. Click the two nitrogens built into it.',
      hint: 'The two adjacent nitrogens inside the five-membered ring.',
      wrongClickNote: 'Those are the thiadiazole ring nitrogens.',
      explanation:
        'One of them hydrogen-bonds a threonine at 2.75 Å and the other reaches the same residue at 3.10 Å. The electron-poor ring also pulls electron density away from the sulfonamide, lowering its pKa so more of it exists as the zinc-binding anion.',
      whyItMustBeThere:
        'The ring does two things that compound each other: it makes contacts in the narrow cone-shaped active site, and it acidifies the sulfonamide. Both matter, because the fraction of drug present as the anion determines how much is available to bind the zinc at all. An electron-rich ring in the same position would be a far weaker inhibitor carrying the same functional group.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Thr200 in the active-site cone of carbonic anhydrase II (PDB 1ZSB numbering).',
        theory:
          'Carbonic anhydrase has a deep conical site with the zinc at its apex, so an inhibitor is a zinc-binding group on a stalk. The stalk’s electronic character tunes the ionisation of the head group, and its substituents decide isoform selectivity — which is the entire basis of designing a drug for the eye that does not act on the kidney.',
        keyNumber: 'Ring N to Thr200 OG1 2.75 Å and 3.10 Å (PDB 1ZSB).',
        breaksIf: 'The ring is replaced by an electron-rich aromatic, raising the sulfonamide pKa and cutting the active fraction.',
      },
    },
    {
      id: 'acetamido-tail',
      label: 'The acetamido tail',
      roleType: 'PK',
      smarts: '[CH3][CX3](=O)[NX3;H1]',
      question:
        'Click the small amide at the far end of the molecule, pointing out of the active site.',
      hint: 'A methyl, a C=O and an N–H, at the opposite end from the sulfonamide.',
      wrongClickNote: 'That is the acetamido tail.',
      explanation:
        'It sits at the mouth of the site rather than in it, making no important contact. Its sulfonyl oxygen neighbour reaches a backbone nitrogen at 2.97 Å, but the acetamido group itself is doing solubility and distribution work, not binding.',
      whyItMustBeThere:
        'It is the position where everything clinically interesting was changed. Acetazolamide given systemically hits carbonic anhydrase everywhere — hence the paraesthesiae, the taste disturbance and the acidosis — so the topical agents were made by rebuilding this end into something that stays in the eye. Dorzolamide is the result: same zinc-binding sulfonamide, a tail designed for corneal penetration and local retention.',
    },
  ],
  relatives: [
    {
      drugKey: 'methazolamide',
      name: 'Methazolamide',
      smiles: METHAZOLAMIDE,
      changedSmarts: '[CH3][nX3]',
      whatChanged:
        'A ring nitrogen is methylated and the acetamido becomes an acetimido; the zinc-binding sulfonamide is untouched.',
      whatItBuys:
        'Better lipid solubility and so better penetration into the eye, with less renal elimination and a longer half-life. It is the systemic agent of choice where acetazolamide is poorly tolerated — the same pharmacophore with the periphery adjusted for distribution.',
    },
    {
      drugKey: 'dorzolamide',
      name: 'Dorzolamide (built to stay in the eye)',
      smiles: DORZOLAMIDE,
      changedSmarts: '[NX3;H1]([CX4])[CX4]',
      whatChanged:
        'The thiadiazole is replaced by a fused thienothiopyran bearing an ethylamino group and a methyl, with a cyclic sulfone. The primary sulfonamide is kept exactly as it is.',
      whatItBuys:
        'Topical therapy. It is potent enough and absorbs through cornea well enough to work as a drop, so systemic exposure — and the acidosis, paraesthesiae and taste disturbance that come with it — is largely avoided. Note what was and was not changed: the zinc-binding group is identical across forty years of this class, and every improvement was made somewhere else on the molecule.',
    },
    {
      drugKey: 'hydrochlorothiazide',
      name: 'Hydrochlorothiazide (for contrast)',
      smiles: HYDROCHLOROTHIAZIDE,
      changedSmarts: '[SX4](=O)(=O)[NX3;H2]',
      whatChanged:
        'A benzothiadiazine carrying the same free primary sulfonamide, on an aromatic carbocycle instead of an electron-poor azole.',
      whatItBuys:
        'The explanation for a piece of history. Thiazides were discovered while looking for better carbonic anhydrase inhibitors, and they do retain weak activity at the enzyme — same functional group, different scaffold. Their diuretic action turned out to run through NCC instead, which is why the useful drug and the original target parted company. It is the clearest case in this module of a pharmacophore being shared across two mechanisms.',
    },
  ],
  transferCheck: {
    drugKey: 'dorzolamide',
    name: 'Dorzolamide',
    smiles: DORZOLAMIDE,
    prompt:
      'Dorzolamide shares no ring system with acetazolamide and is given as an eye drop rather than a tablet. Click the one group the two molecules have in common.',
    answerSmarts: '[SX4](=O)(=O)[NX3;H2]',
    explanation:
      'The unsubstituted primary sulfonamide. It is the only part of acetazolamide that survives into dorzolamide, because it is the only part that can deprotonate and coordinate the catalytic zinc at 2.13 Å in place of the hydroxide. Everything else — ring system, substituents, the whole second sulfonyl — was rebuilt to change where the drug goes, not what it does. When a single functional group is conserved unchanged across an entire drug class while everything around it is redesigned, that group is not part of the pharmacophore; it is the pharmacophore.',
    hint: 'Two sulfonyl groups are present here. You want the one whose nitrogen carries two hydrogens, not the one inside the ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED, with a caveat. RCSB 1ZSB: X-ray 2.0 A, human carbonic anhydrase II with zinc and acetazolamide (AZM), but the protein is the E117Q MUTANT (title: \'carbonic anhydrase II mutant E117Q, transition state analogue acetazolamide\'), which the earlier note did not say. Re-measured from the mmCIF: sulfonamide N to Zn 2.13 A, Zn to His94 NE2 2.04 A, His96 NE2 2.13 A, His119 ND1 1.95 A, sulfonamide N to Thr199 OG1 2.51 A. The other quoted values also reproduce. Earlier note retained: All distances are measured from PDB 1ZSB, human carbonic anhydrase II with zinc and acetazolamide. Ligand atoms were assigned from connectivity in the deposited coordinates: the nitrogen bonded only to sulfur is the sulfonamide nitrogen, the two nitrogens bonded to each other and to ring carbons are the thiadiazole nitrogens, and the nitrogen bonded to two carbons is the acetamido nitrogen. The 2.13 Å Zn-N distance and the three His-Zn distances were measured directly.',
    'That the sulfonamide nitrogen binds as the DEPROTONATED anion, displacing the catalytic hydroxide, is the standard mechanism and is consistent with the measured 2.13 Å coordination distance, but the protonation state itself was not determined here.',
    'CA II is named as the principal target isoform; which isoforms matter most in proximal tubule, ciliary body and choroid plexus respectively was not verified, and acetazolamide inhibits several.',
    'That the electron-poor thiadiazole lowers the sulfonamide pKa and so raises the active anion fraction is standard physical-organic reasoning; no pKa values were measured or quoted.',
    'The self-limiting nature of the diuresis (acidosis removing the drug’s own substrate within days), and the systemic adverse effects of paraesthesiae, taste disturbance and acidosis, are standard teaching from the module data.',
    'Checked 2026-12-16: PARTIAL against FDA labels (openFDA). VERIFIED: methazolamide mean steady-state elimination half-life about 14 h; IOP onset 2-4 h, peak 6-8 h, duration 10-18 h; dorzolamide washes out of red cells with a half-life of about four months and corneal endothelium is mentioned in warnings. NOT FOUND: an acetazolamide half-life for comparison, methazolamide\'s lipid solubility, and dorzolamide corneal penetration in the label text retrieved, so \'longer half-life than acetazolamide\' and the penetration statements remain unsourced here.',
    'The historical claim that thiazides arose from a carbonic anhydrase inhibitor programme, and that they retain weak activity at the enzyme, is standard history of pharmacology stated without a cited source.',
    'Checked 2026-12-16: VERIFIED against PubChem: dorzolamide CID 5284549 has 2 defined stereocentres. Earlier note retained: Methazolamide and dorzolamide SMILES are from PubChem but neither drug is in this class’s module list, so they appear only as relatives. Dorzolamide has two stereocentres that the flat SMILES does not carry.',
  ],
  alsoSee: ['thiazide_diuretics', 'osmotic_diuretics'],
};
