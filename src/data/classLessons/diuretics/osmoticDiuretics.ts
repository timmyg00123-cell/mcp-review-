import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const MANNITOL = 'C(C(C(C(C(CO)O)O)O)O)O';
const ISOSORBIDE = 'C1C(C2C(O1)C(CO2)O)O';
const GLYCEROL = 'C(C(CO)O)O';
const UREA = 'C(=O)(N)N';

export const OSMOTIC_DIURETICS_LESSON: ClassLesson = {
  classId: 'osmotic_diuretics',
  title: 'Osmotic Diuretics',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'None. Alone among the classes in this module, these drugs have no receptor, no enzyme and no transporter. The target is water, and the mechanism is a colligative property — it depends on how many particles are dissolved, not on what they are.',
    intendedEffect:
      'Be filtered at the glomerulus and then stay in the tubule. Solute that cannot be reabsorbed holds water osmotically wherever the nephron is water-permeable, chiefly the proximal tubule and the descending limb, so water is excreted in excess of sodium. Before reaching the kidney the same solute expands plasma volume and draws water out of cells — which is the effect actually wanted in the brain and the eye.',
    problemSolved:
      'Raised intracranial pressure and acute glaucoma, where the point is to pull water out of a swollen compartment rather than to make urine. The old renal indications have mostly gone. The hazard is the mechanism working in the wrong direction: the initial plasma expansion can precipitate pulmonary oedema in a failing heart, and mannitol that leaks into injured brain pulls water back in.',
  },
  prototype: {
    drugKey: 'mannitol',
    name: 'Mannitol',
    smiles: MANNITOL,
    cid: 6251,
    pharmacophoreSummary:
      'Six carbons and six hydroxyls in a straight chain — a sugar alcohol, with no ring, no charge and no functional group capable of binding anything. The whole molecule is the pharmacophore, and what it does is occupy osmotic space.',
  },
  pieces: [
    {
      id: 'hydroxyl-array',
      label: 'The six hydroxyls (the whole drug)',
      roleType: 'PD',
      smarts: '[OX2H]',
      question:
        'This drug binds no protein at all. Click the groups that nonetheless make it work — there are six of them.',
      hint: 'Every oxygen in the molecule carries a hydrogen. Click any of them; they are one group for this purpose.',
      wrongClickNote: 'Those are the six hydroxyls — collectively, the entire pharmacophore.',
      explanation:
        'Each hydroxyl hydrogen-bonds water, making the molecule freely soluble and thoroughly hydrated, and ensuring it stays in water rather than crossing membranes. A solute that cannot leave the tubular fluid holds its water there, and water follows the solute out of the body.',
      whyItMustBeThere:
        'They do two opposite-looking jobs that are really the same one. They make mannitol soluble enough to give in large amounts, and they make it so polar that it cannot cross a cell membrane, cannot be metabolised and is not reabsorbed. For an osmotic agent, being unable to go anywhere is the therapeutic property — an agent that got into cells would abolish the gradient it was given to create.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner:
          'Water. There is no protein partner, and this is the only lesson in the module where that is the correct answer.',
        theory:
          'Osmotic pressure is colligative: it counts dissolved particles and ignores their identity. So the design requirements are not affinity or selectivity but pharmacokinetic — be filtered freely, be reabsorbed not at all, be metabolised not at all, and be tolerated in gram quantities. Any molecule meeting those four conditions will work, which is why the class contains a sugar alcohol, a cyclic ether, a triol and urea with nothing structural in common.',
        keyNumber:
          'Dose is measured in grams, not milligrams — anywhere from 0.25 to 2 g/kg of mannitol, depending on the use, because the effect depends on the number of particles delivered.',
        breaksIf:
          'The hydroxyls are capped or the molecule made lipophilic: it then enters cells, distributes into total body water, and creates no gradient anywhere.',
      },
    },
    {
      id: 'carbon-backbone',
      label: 'The open carbon chain',
      roleType: 'CORE',
      smarts: '[CX4H2]',
      question:
        'Click the two CH₂ groups at the ends of the chain, and ask why this molecule has no ring.',
      hint: 'The two carbons carrying two hydrogens each, at either end.',
      wrongClickNote: 'Those are the terminal CH₂ groups of the open chain.',
      explanation:
        'An open polyol chain keeps every hydroxyl exposed to solvent and keeps the molecule maximally hydrophilic. Mannitol is simply the reduced form of mannose — a sugar with its aldehyde reduced away, so it cannot cyclise, cannot be glycosylated and cannot enter sugar metabolism.',
      whyItMustBeThere:
        'Compare isosorbide, which closes two rings and loses four of its six oxygens to ether linkages: the result is orally absorbed, which mannitol is not. That is the trade in this class — polarity buys retention in the vascular and tubular space, and costs oral bioavailability. Mannitol must be given intravenously precisely because it is good at its job.',
    },
  ],
  relatives: [
    {
      drugKey: 'isosorbide',
      name: 'Isosorbide (the oral one — and not the nitrate)',
      smiles: ISOSORBIDE,
      changedSmarts: '[OX2H]',
      whatChanged:
        'Two of mannitol’s hydroxyls have condensed into ether bridges, closing a bicyclic system and leaving only two free hydroxyls.',
      whatItBuys:
        'Oral activity, for acute glaucoma, at the cost of some osmotic efficiency per gram. A warning worth taking seriously: this is isosorbide itself, the diol. Isosorbide dinitrate and mononitrate are the same bicyclic core with the hydroxyls nitrated, and they are nitrovasodilators with no osmotic use whatsoever. Three drugs, one scaffold, two entirely unrelated pharmacologies.',
    },
    {
      drugKey: 'glycerol',
      name: 'Glycerol',
      smiles: GLYCEROL,
      changedSmarts: '[OX2H]',
      whatChanged: 'Three carbons and three hydroxyls instead of six and six — the same idea, halved.',
      whatItBuys:
        'Oral osmotic therapy in ophthalmology, and the clearest demonstration of the class’s weakness. Glycerol is metabolised, entering glucose metabolism, so the osmotic gradient decays as the body burns the drug and diabetic patients can become hyperglycaemic from it. It shows why metabolic inertness, not structure, is what the class actually requires.',
    },
    {
      drugKey: 'urea',
      name: 'Urea (the historical agent)',
      smiles: UREA,
      changedSmarts: '[NX3;H2][CX3]=O',
      whatChanged:
        'Not a polyol at all — a single carbon bearing two amino groups and an oxygen, the smallest molecule in the module.',
      whatItBuys:
        'Proof that the class has no pharmacophore. Urea is nothing like mannitol chemically and was used for the same purpose. It failed on the one criterion that matters: it crosses membranes reasonably well, so it equilibrates into cells, and in injured brain it accumulates and causes rebound swelling. Mannitol displaced it by being more completely excluded from cells, not by binding anything better.',
    },
  ],
  transferCheck: {
    drugKey: 'urea',
    name: 'Urea',
    smiles: UREA,
    prompt:
      'Urea was used as an osmotic agent and abandoned. Click the groups that make it water-loving, then read why that was not enough.',
    answerSmarts: '[NX3;H2][CX3]=O',
    explanation:
      'The two amide nitrogens. They make urea extremely water-soluble, which is the first requirement — but solubility was never the problem. Urea is small and uncharged enough to cross cell membranes, so it distributes into total body water instead of staying in the vascular and tubular compartments, and the gradient it was given to create collapses. In injured brain it enters and causes rebound oedema. The requirement this class really imposes is not a functional group but exclusion: be filtered, not reabsorbed, not metabolised, and not permeant. Mannitol satisfies all four; urea fails the last.',
    hint: 'The two nitrogens, each carrying two hydrogens, on either side of the carbonyl.',
  },
  flaggedClaims: [
    'This lesson asserts no structural biology, because the class has no molecular target. The "binding partner" is water and that is stated as such rather than dressed up as a protein interaction.',
    'It has only two pieces, because mannitol genuinely has only two kinds of feature. All six hydroxyls are treated as one piece since they are interchangeable for a colligative effect — teaching them as separate contacts would misrepresent the mechanism.',
    'Checked 2026-12-16: CORRECTED against FDA mannitol labels (openFDA, Osmitrol 2025 and mannitol 2025). The label doses depend on the use: 0.25 g/kg for reducing intracranial pressure (repeatable every 6-8 h), about 0.2 g/kg as a test dose, and 1.5 to 2 g/kg total before or after surgery. The lesson\'s 0.25 to 1 g/kg is replaced by 0.25 to 2 g/kg depending on the use.',
    'The site of osmotic action (proximal tubule and descending limb, where the nephron is water-permeable) is standard renal physiology, stated without a cited source.',
    'The rebound-swelling hazard with mannitol leaking into injured brain, and the same effect with urea, is standard neurosurgical teaching; the lesson does not quantify it and no source was checked.',
    'That glycerol is metabolised through glucose metabolism and can cause hyperglycaemia is standard; the magnitude was not checked.',
    'The claim that mannitol displaced urea because of poorer membrane permeation is the usual historical explanation and was not verified against primary literature.',
    'Checked 2026-12-16: VERIFIED against PubChem: isosorbide CID 12597 is C6H10O4 (the diol, XLogP -1.4), distinct from isosorbide dinitrate CID 6883 (C6H8N2O8). Earlier note retained: Isosorbide here is the DIOL (PubChem CID 12597), the osmotic agent, NOT isosorbide dinitrate or mononitrate. The lesson flags the confusion explicitly because the module also contains nitrovasodilators built on the same bicyclic core.',
    'Checked 2026-12-16: VERIFIED against PubChem: mannitol CID 6251 and isosorbide CID 12597 each have 4 defined stereocentres. Earlier note retained: All structures are drawn flat. Mannitol and isosorbide both have defined stereochemistry that the SMILES used here does not carry; for a colligative mechanism this does not affect the pharmacology, though it does mean mannitol cannot be distinguished from sorbitol or iditol in the figure.',
  ],
  alsoSee: ['carbonic_anhydrase_inhibitors', 'nitrovasodilators'],
};
