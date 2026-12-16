import type { ClassLesson } from '../../../types/classLesson';

const PROPRANOLOL = 'CC(C)NCC(O)COc1cccc2ccccc12';
const METOPROLOL = 'COCCC1=CC=C(C=C1)OCC(CNC(C)C)O';
const CARVEDILOL = 'COC1=CC=CC=C1OCCNCC(COC2=CC=CC3=C2C4=CC=CC=C4N3)O';
const ATENOLOL = 'CC(C)NCC(O)COc1ccc(CC(N)=O)cc1';
const ESMOLOL = 'CC(C)NCC(O)COc1ccc(CCC(=O)OC)cc1';

export const BETA_BLOCKERS_LESSON: ClassLesson = {
  classId: 'beta_blockers',
  title: 'β-Adrenergic Blockers',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target: 'β₁-adrenoceptors in the myocardium and in the juxtaglomerular cells of the kidney (β₂ as well, for the non-selective members).',
    intendedEffect:
      'Occupy the β₁ orthosteric site without activating it → less cAMP → ↓ heart rate, ↓ contractility, ↓ AV conduction, and ↓ renin release. Over months this reverses catecholamine-driven remodelling and restores β-receptor density.',
    problemSolved:
      'Chronic HFrEF, where the sympathetic "help" has become the disease. Acutely a β-blocker makes the failing heart weaker, which is why it is started low and titrated slowly; over time it is one of the few therapies that lowers mortality.',
  },
  prototype: {
    drugKey: 'propranolol',
    name: 'Propranolol',
    smiles: PROPRANOLOL,
    cid: 4946,
    pharmacophoreSummary:
      'The aryloxypropanolamine: Ar–O–CH₂–CH(OH)–CH₂–NH–R. It is norepinephrine\u2019s side chain pulled one atom further from the ring by an ether oxygen, with the catechol replaced by a plain lipophilic aromatic — binding kept, activation removed.',
  },
  pieces: [
    {
      id: 'ethanolamine-head',
      label: 'β-Hydroxyl + secondary amine (the ethanolamine head)',
      roleType: 'PD',
      smarts: '[NX3;H1][CX4][CX4][OX2H]',
      question:
        'Propranolol has to occupy the same pocket norepinephrine uses. Click the two-group unit that copies the transmitter: one charged centre plus one hydrogen-bond donor.',
      hint: 'Look for the nitrogen and the nearby OH on the flexible side chain — not the ring.',
      wrongClickNote:
        'That is the ethanolamine head (β-OH plus secondary amine): the part that copies norepinephrine.',
      explanation:
        'The protonated amine makes the salt bridge to the conserved TM3 aspartate and the β-OH hydrogen bonds to the TM7 asparagine — the same two contacts norepinephrine makes. What is missing is the catechol, so the receptor binds but never switches on.',
      whyItMustBeThere:
        'This is the minimum recognition element of the entire class: no β-blocker on the market lacks a β-hydroxyl plus a basic nitrogen. The (S)-enantiomer carries essentially all the β-blocking activity; the (R)-enantiomer is a spectator (in propranolol it also blocks thyroxine deiodination).',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'The conserved TM3 aspartate (Asp113 in β₂, Asp138 in β₁) for the ammonium; the TM7 asparagine (Asn312 in β₂, Asn363 in β₁) for the β-OH. The pair is measured here with carazolol, another aryloxypropanolamine with the same head group: β-OH to Asp113 2.61 Å and Asn312 2.77 Å (PDB 2RH1, β₂), to Asp138 2.54 Å and Asn363 2.95 Å (PDB 7BVQ, β₁).',
        theory:
          'A salt bridge plus one short H-bond. With an amine pKa ≈ 9.5 the ammonium is ~99% populated at pH 7.4, so nearly every molecule arrives in the binding-competent form; the receptor pays the desolvation cost in exchange for the charge pairing. Only antagonism results because the catechol-to-TM5-serine hydrogen bonds that drive activation are absent.',
        keyNumber: 'Amine pKa ≈ 9.5 → ~99% protonated at pH 7.4.',
        breaksIf:
          'The nitrogen is acylated or the β-OH is removed/oxidized; or the (R)-enantiomer is used alone.',
      },
    },
    {
      id: 'n-isopropyl',
      label: 'Bulky N-substituent (isopropyl)',
      roleType: 'PD',
      smarts: '[CX4H;$(C[NX3])]([CH3])[CH3]',
      question:
        'Norepinephrine\u2019s nitrogen is unsubstituted and it hits α receptors as well as β. Click the group on propranolol\u2019s nitrogen that removes α activity.',
      hint: 'A small branched hydrocarbon hanging off the nitrogen: two methyls on one carbon.',
      wrongClickNote:
        'That is the N-isopropyl group, the bulk on nitrogen that trades α affinity for β.',
      explanation:
        'Bulk on the nitrogen is the α/β switch: isopropyl (or larger) fills a lipophilic sub-pocket that β receptors have and α₁ does not, so α affinity falls away while β affinity rises.',
      whyItMustBeThere:
        'Shrink it back to N-H or N-methyl and α activity returns; grow it (t-butyl, aralkyl) and β affinity is retained or improved. This single rule explains isoproterenol, propranolol and dobutamine alike.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The small lipophilic cleft adjacent to the TM3 aspartate in β-adrenoceptors.',
        theory:
          'A purely entropic, desolvation-driven contact: burying ~3 carbons of hydrocarbon buys affinity cheaply, and the selectivity comes from the fact that the α₁ pocket cannot accommodate the same bulk. No directionality is needed, which is why so many different alkyl groups work.',
        breaksIf: 'The substituent is cut back to H or methyl (α activity returns) or made polar/charged.',
      },
    },
    {
      id: 'naphthalene',
      label: 'Naphthalene ring (lipophilic anchor)',
      roleType: 'PK',
      smarts: 'c1ccc2ccccc2c1',
      question:
        'One half of propranolol is a flat, fat, two-ring aromatic. It explains why propranolol causes vivid dreams and why its oral dose is much larger than its IV dose. Click it.',
      hint: 'The fused double aromatic ring at the opposite end from the nitrogen.',
      wrongClickNote:
        'That is the naphthalene: a lipophilic anchor, and the reason for CNS effects and heavy first-pass metabolism.',
      explanation:
        'The naphthalene fills the aromatic slot of the receptor, but its main clinical consequence is pharmacokinetic: with XLogP ≈ 3.0 propranolol crosses membranes freely, enters the CNS (fatigue, nightmares) and is heavily extracted on first pass by CYP2D6/1A2, so oral bioavailability is only around a quarter of the dose.',
      whyItMustBeThere:
        'It is the simplest replacement for the catechol that keeps affinity and discards activation. Swap it for a para-substituted single ring and you get the cardioselective, less lipophilic generation — metoprolol and atenolol.',
    },
    {
      id: 'aryl-ether',
      label: 'Aryloxy–methylene link (the O–CH₂ spacer)',
      roleType: 'CORE',
      smarts: 'c[OX2][CX4]',
      question:
        'Between the ring and the ethanolamine head sits one extra oxygen that norepinephrine does not have. Click it, and ask what inserting an atom there buys.',
      hint: 'The oxygen bridging the aromatic ring to the side chain.',
      wrongClickNote:
        'That is the aryloxy ether bridge, the one-atom spacer that sets the ring-to-nitrogen distance in this class.',
      explanation:
        'The ether oxygen lengthens the ring-to-nitrogen distance by one atom relative to the catecholamines and adds a weak acceptor. It is a geometry and synthesis decision, not the reason the drug is an antagonist: antagonism comes from the missing catechol (piece 1), and aryl-ethanolamines without this oxygen — pronethalol, the first β-blocker — block β receptors too.',
      whyItMustBeThere:
        'It is the defining bond of the aryloxypropanolamine class: it sets the geometry, it is chemically robust, and it is where almost every β-blocker is assembled from an aryl phenol plus epichlorohydrin plus an amine.',
    },
  ],
  relatives: [
    {
      drugKey: 'metoprolol',
      name: 'Metoprolol',
      smiles: METOPROLOL,
      changedSmarts: '[CH3][OX2][CX4][CX4]c',
      whatChanged: 'The naphthalene is replaced by a benzene carrying a para-(2-methoxyethyl) group.',
      whatItBuys:
        'β₁ selectivity at ordinary doses (safer in COPD/asthma, and selectivity is dose-dependent — it fades as the dose rises) and lower lipophilicity (XLogP ≈ 1.9). It is cleared by CYP2D6, so poor metabolizers run higher levels; the succinate salt in an extended-release form is the HFrEF-proven product.',
    },
    {
      drugKey: 'carvedilol',
      name: 'Carvedilol',
      smiles: CARVEDILOL,
      changedSmarts: 'c1ccc2c(c1)[nH]c1ccccc12',
      whatChanged:
        'A carbazole replaces the naphthalene and the nitrogen carries a 2-(2-methoxyphenoxy)ethyl arm.',
      whatItBuys:
        'Non-selective β₁/β₂ block plus α₁ blockade from the long aryloxyethyl arm, so afterload falls instead of rising at the start of therapy; the electron-rich carbazole also scavenges radicals. The cost is lipophilicity (XLogP ≈ 4.2), heavy first-pass metabolism (CYP2D6/2C9) and orthostatic hypotension. See the α₁-blocker class for the vascular half of its action.',
    },
    {
      drugKey: 'atenolol',
      name: 'Atenolol',
      smiles: ATENOLOL,
      changedSmarts: '[CX3](=O)[NX3;H2]',
      whatChanged: 'A para-acetamide (–CH₂C(=O)NH₂) on a single benzene ring.',
      whatItBuys:
        'A polar, β₁-selective blocker (XLogP ≈ 0.2) that barely enters the CNS and is excreted largely unchanged by the kidney — predictable, no CYP interactions, but it accumulates in renal failure and has no mortality benefit in HFrEF.',
    },
    {
      drugKey: 'esmolol',
      name: 'Esmolol',
      smiles: ESMOLOL,
      changedSmarts: '[CX3](=O)[OX2][CH3]',
      whatChanged: 'A methyl ester is built into the para side chain.',
      whatItBuys:
        'A deliberate soft drug: red-cell esterases hydrolyse the ester to an inactive acid, so the half-life is about 9 minutes. That makes it the β-blocker you can titrate (or abort) minute by minute in an unstable patient.',
    },
  ],
  transferCheck: {
    drugKey: 'metoprolol',
    name: 'Metoprolol',
    smiles: METOPROLOL,
    prompt:
      'Metoprolol is the β-blocker this module actually teaches. Click the part that binds β₁.',
    answerSmarts: '[NX3;H1][CX4][CX4][OX2H]',
    explanation:
      'The same ethanolamine head: secondary amine plus β-OH. Metoprolol changes only the aromatic end (para-methoxyethyl benzene instead of naphthalene), which is why it binds the same way but is β₁-selective and less lipophilic.',
    hint: 'Ignore the ring and its methoxy tail; find the nitrogen and the hydroxyl on the side chain.',
  },
  alsoSee: ['alpha1_blockers'],
  flaggedClaims: [
    'Checked 2026-12-15: propranolol-bound beta2 structures exist (PDB 6PS5, 9ZJH) and were not used; none was found for metoprolol. The beta-OH contact pair in piece 1 is measured from carazolol, an aryloxypropanolamine with the same ethanolamine head (beta2: PDB 2RH1; beta1: PDB 7BVQ), so transferring it to propranolol and metoprolol rests on the identical head group, not on a structure of those drugs.',
    'The claim that propranolol\u2019s (R)-enantiomer inhibits thyroxine deiodination is literature-reported and not verified here.',
    'Checked 2026-12-16: VERIFIED against PubChem (PUG-View Dissociation Constants, propranolol CID 4946): 9.42, 9.45, 9.53. At pH 7.4 the protonated fraction is 99.0-99.2%, as stated. Earlier note retained: Propranolol amine pKa ≈ 9.5 is the conventional value (reported ~9.4–9.5); the 99% protonated figure follows from it.',
    'Checked 2026-12-16: VERIFIED against PubChem computed XLogP (CIDs): propranolol 3.0 (4946), metoprolol 1.9 (4171), atenolol 0.2 (2249), esmolol 1.9 (59768), carvedilol 4.2 (2585). They are computed values, as the note says. Earlier note retained: XLogP values (propranolol 3.0, metoprolol 1.9, atenolol 0.2, esmolol 1.9, carvedilol 4.2) are PubChem computed values, not measured logP.',
    'Checked 2026-12-15 against the FDA label: esmolol elimination half-life is about 9 minutes, and only about 25% of an oral propranolol dose reaches the circulation because of first-pass metabolism.',
    '"The lipophilic cleft adjacent to the TM3 aspartate" is a structural interpretation of the N-bulk α/β selectivity rule rather than a cited contact map.',
    'Checked 2026-12-16: VERIFIED (existence of the report). Yue et al., 1992 (PMID 1357162): carvedilol inhibited iron-initiated lipid peroxidation and was shown to be an antioxidant and free radical scavenger, compared with five other beta blockers. Clinical contribution not assessed. Earlier note retained: Carvedilol radical-scavenging by the carbazole is reported in the literature but its clinical contribution is unsettled.',
  ],
};
