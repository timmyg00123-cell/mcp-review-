import type { ClassLesson } from '../../../types/classLesson';

const LOSARTAN = 'CCCCC1=NC(=C(N1CC2=CC=C(C=C2)C3=CC=CC=C3C4=NNN=N4)CO)Cl';
const EXP3174 = 'CCCCC1=NC(=C(N1CC2=CC=C(C=C2)C3=CC=CC=C3C4=NNN=N4)C(=O)O)Cl';
const VALSARTAN = 'CCCCC(=O)N(CC1=CC=C(C=C1)C2=CC=CC=C2C3=NNN=N3)C(C(C)C)C(=O)O';
const CANDESARTAN_CILEXETIL =
  'CCOC1=NC2=CC=CC(=C2N1CC3=CC=C(C=C3)C4=CC=CC=C4C5=NNN=N5)C(=O)OC(C)OC(=O)OC6CCCCC6';
const IRBESARTAN = 'CCCCC1=NC2(CCCC2)C(=O)N1CC3=CC=C(C=C3)C4=CC=CC=C4C5=NNN=N5';
const TELMISARTAN = 'CCCC1=NC2=C(N1CC3=CC=C(C=C3)C4=CC=CC=C4C(=O)O)C=C(C=C2C)C5=NC6=CC=CC=C6N5C';
const SACUBITRIL_VALSARTAN =
  'CCOC(=O)C(C)CC(CC1=CC=C(C=C1)C2=CC=CC=C2)NC(=O)CCC(=O)O.CCCCC(=O)N(CC1=CC=C(C=C1)C2=CC=CC=C2C3=NNN=N3)C(C(C)C)C(=O)O';

export const ARBS_LESSON: ClassLesson = {
  classId: 'arbs',
  title: 'Angiotensin Receptor Blockers (ARBs)',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target: 'The AT₁ receptor (a Gq-coupled GPCR) — blocked at the receptor, downstream of wherever the angiotensin II came from.',
    intendedEffect:
      'Block AT₁ → no Ang II-driven vasoconstriction, aldosterone release, sympathetic facilitation, or hypertrophic signalling. Losartan itself is a surmountable (competitive) antagonist; its EXP3174 metabolite and most later ARBs dissociate so slowly that the block is effectively insurmountable. Bradykinin metabolism is untouched, so there is no bradykinin-mediated cough.',
    problemSolved:
      'The same RAAS problem ACE inhibitors treat, for patients who cannot tolerate an ACE inhibitor — and the problem of "ACE escape", where Ang II is still made by chymase and other non-ACE routes. Hyperkalemia, GFR drop and fetal toxicity remain.',
  },
  prototype: {
    drugKey: 'losartan',
    name: 'Losartan',
    smiles: LOSARTAN,
    cid: 3961,
    pharmacophoreSummary:
      'An acidic tetrazole on a biphenyl, carried on an N-benzyl imidazole with a lipophilic n-butyl chain: the tetrazole copies the carboxy-terminal acid of angiotensin II, the biphenyl spans the distance to it, and the imidazole is the handle everything hangs on.',
  },
  pieces: [
    {
      id: 'tetrazole',
      label: 'Tetrazole (the acid bioisostere)',
      roleType: 'PD',
      smarts: 'c1nnnn1',
      question:
        'Angiotensin II ends in a free carboxylic acid (Phe8), and AT₁ has a cationic residue waiting for it. Click the ring on losartan that plays that acid.',
      hint: 'A five-membered ring made almost entirely of nitrogens, on the far ring of the biphenyl.',
      wrongClickNote:
        'That is the tetrazole, the acidic group that copies angiotensin II\u2019s C-terminal carboxylate.',
      explanation:
        'A tetrazole is a classic carboxylate bioisostere: similar pKa, similar planar geometry, similar charge delocalization — but about ten times more lipophilic and far more resistant to metabolism than a –COOH.',
      whyItMustBeThere:
        'It is the anchor that makes the blockade tight. Remove or esterify it and affinity collapses; candesartan cilexetil does exactly that on purpose, as a prodrug. Choosing tetrazole over carboxylate is also why ARBs are orally usable at low doses.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'The cationic AT₁ pocket that normally holds the angiotensin II C-terminal carboxylate (the Arg167/Lys199 region in AT₁ numbering).',
        theory:
          'A salt bridge with delocalized charge: at tetrazole pKa ≈ 4.9 the ring is ~99.7% anionic at pH 7.4, and the negative charge is spread over four nitrogens, which lowers the desolvation penalty compared with a point-charge carboxylate. That is the reason the bioisostere actually binds better, not just differently.',
        keyNumber: 'Tetrazole pKa ≈ 4.9 → ~99.7% ionized at pH 7.4; ~10× more lipophilic than the matching COOH.',
        breaksIf: 'The tetrazole is N-alkylated or esterified (candesartan cilexetil, inactive until hydrolysed), or replaced by a neutral amide.',
      },
    },
    {
      id: 'biphenyl',
      label: 'Biphenyl spacer',
      roleType: 'PD',
      smarts: 'c1ccccc1-c1ccccc1',
      question:
        'The acidic group has to reach deep into AT₁ while the rest of the molecule stays in a different subsite. Click the rigid two-ring unit that measures that distance.',
      hint: 'Two benzene rings joined directly to each other, between the imidazole and the tetrazole.',
      wrongClickNote:
        'That is the biphenyl spacer, the rigid ruler that sets the distance to the acid-binding site.',
      explanation:
        'The biphenyl is a rigid, twisted ruler: it places the tetrazole roughly where angiotensin II\u2019s C-terminus sits while keeping the imidazole in its own hydrophobic groove, and it makes aromatic contacts of its own on the way.',
      whyItMustBeThere:
        'Early single-ring leads were weak. Adding the second ring — and with it ~5 Å of reach — is the step that took the series from micromolar to nanomolar, and every marketed ARB except telmisartan still carries this biphenyl.',
      bindingTheory: {
        interactionType: 'pi-stacking',
        partner: 'The aromatic/hydrophobic channel of AT₁ between TM3 and TM6 that leads to the carboxylate-binding site.',
        theory:
          'Stacking plus a large hydrophobic burial, but the dominant contribution is geometric: the inter-ring twist (~40–50° in biphenyls) is what holds the tetrazole at the right angle. Flatten or break the biaryl bond and the anchor no longer lands correctly.',
        breaksIf: 'The biaryl bond is broken, saturated, or over-substituted so the rings cannot adopt their twist.',
      },
    },
    {
      id: 'imidazole-cl',
      label: 'Chloro-imidazole ring',
      roleType: 'PD',
      smarts: 'c1([#17])[nX2]c[nX3]c1',
      question:
        'Losartan grew out of an imidazole lead. Click the ring (with its halogen) that the rest of the molecule is built on.',
      hint: 'The five-membered ring with two nitrogens that carries a chlorine.',
      wrongClickNote:
        'That is the chloro-imidazole core, the scaffold the benzyl, butyl and hydroxymethyl groups hang on.',
      explanation:
        'The imidazole is the scaffold that positions the benzyl, the butyl and the hydroxymethyl, and its C4 chlorine fills a small lipophilic pocket while withdrawing electrons from the ring.',
      whyItMustBeThere:
        'It is the historical and structural core: the first AT₁ leads (S-8307/S-8308) were imidazoles, and the entire "-sartan" series is a decoration of this ring. The chlorine is worth several-fold potency over the unsubstituted ring.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'A small lipophilic subpocket of AT₁ adjacent to the biphenyl channel.',
        theory:
          'Halogen-filled hydrophobic contact: chlorine is polarizable and nearly isosteric with a methyl, so it buys contact area plus a mild electron-withdrawing effect on the imidazole without adding rotatable bonds. Cheap affinity, no entropy cost.',
        breaksIf: 'The ring is opened, or the C4 substituent is made polar/charged so the pocket cannot be filled.',
      },
    },
    {
      id: 'butyl',
      label: 'n-Butyl chain on the imidazole',
      roleType: 'PD',
      smarts: '[CH3][CH2][CH2][CH2]c',
      question:
        'One last lipophilic arm mimics a hydrophobic side chain of the natural peptide. Click the straight hydrocarbon chain.',
      hint: 'A four-carbon chain hanging off the imidazole ring.',
      wrongClickNote:
        'That is the n-butyl chain filling the aliphatic cleft of AT₁.',
      explanation:
        'The n-butyl occupies the lipophilic cleft that angiotensin II fills with an aliphatic side chain. Chain length is tuned, not arbitrary: shorter loses contact, much longer gains nothing and costs solubility.',
      whyItMustBeThere:
        'It supplies a large share of binding energy for a very simple group. Note it is also the reason the series is lipophilic enough to be absorbed, despite carrying an anion.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The aliphatic subsite of AT₁ that accepts the Ile/Val-like side chain of angiotensin II.',
        theory:
          'Desolvation-driven binding that scales with buried surface: roughly 0.1–0.2 kJ per Å² of hydrocarbon, which is why four carbons already matter. There is no directionality, so the chain tolerates branching (valsartan keeps a valeryl, irbesartan a butyl).',
        breaksIf: 'The chain is shortened to methyl, made polar, or branched so bulkily that it cannot enter the cleft.',
      },
    },
    {
      id: 'hydroxymethyl',
      label: 'C5 hydroxymethyl (–CH₂OH), the metabolic switch',
      roleType: 'PK',
      smarts: '[OX2H][CX4H2]',
      question:
        'Losartan is only part of its own effect: an oxidation in the liver makes something 10–40× more potent. Click the group that gets oxidized.',
      hint: 'A single –CH₂–OH on the imidazole ring.',
      wrongClickNote:
        'That is the –CH₂OH that CYP2C9 oxidizes to EXP3174: a metabolic handle, not a binding contact.',
      explanation:
        'CYP2C9 (with CYP3A4) oxidizes this primary alcohol to the carboxylic acid EXP3174, an insurmountable AT₁ antagonist 10–40 times more potent than losartan, with a 6–9 h half-life versus ~2 h for the parent.',
      whyItMustBeThere:
        'It makes losartan a partial prodrug — and a pharmacogenetic one: CYP2C9 poor metabolizers form less EXP3174. Other ARBs skip the step by carrying the acid (candesartan, olmesartan after ester cleavage) or a different acid entirely (valsartan).',
    },
  ],
  relatives: [
    {
      drugKey: 'exp3174',
      name: 'EXP3174 (losartan carboxylic acid)',
      smiles: EXP3174,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged: 'The –CH₂OH has been oxidized to –COOH by CYP2C9.',
      whatItBuys:
        '10–40× the potency of losartan and a 6–9 h half-life, with insurmountable (slowly dissociating) blockade. Most of a losartan dose\u2019s effect, especially late in the dosing interval, is this metabolite.',
    },
    {
      drugKey: 'valsartan',
      name: 'Valsartan',
      smiles: VALSARTAN,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged:
        'The imidazole is gone: an acylated amino acid (N-valeryl-N-benzyl valine) carries the same biphenyl-tetrazole.',
      whatItBuys:
        'Proof that the imidazole was scaffolding, not pharmacophore — the tetrazole, the biphenyl and a lipophilic arm are enough. Valsartan is active as given (no CYP activation), is not a CYP2C9 substrate for activity, and is the ARB used in the ARNI combination.',
    },
    {
      drugKey: 'candesartancilexetil',
      name: 'Candesartan cilexetil',
      smiles: CANDESARTAN_CILEXETIL,
      changedSmarts: '[CX3](=O)[OX2][CX4]',
      whatChanged:
        'A benzimidazole core with a carboxylic acid, masked as a cilexetil (1-cyclohexyloxycarbonyloxyethyl) double ester.',
      whatItBuys:
        'The ester is cleaved during absorption in the gut wall to candesartan, which binds AT₁ very tightly and dissociates very slowly — the longest-acting and among the most potent of the series. The prodrug exists only to get an extra acid across the gut.',
    },
    {
      drugKey: 'irbesartan',
      name: 'Irbesartan',
      smiles: IRBESARTAN,
      changedSmarts: 'C1(CCCC1)',
      whatChanged: 'An imidazolinone ring with a spiro-cyclopentane replaces losartan\u2019s imidazole.',
      whatItBuys:
        'High oral bioavailability (~60–80%), a long half-life (11–15 h) and no activation step. The spiro ring is a rigid lipophilic filler for the same subsite losartan\u2019s butyl and chlorine occupy.',
    },
    {
      drugKey: 'telmisartan',
      name: 'Telmisartan',
      smiles: TELMISARTAN,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged:
        'A carboxylic acid instead of the tetrazole, on a bis-benzimidazole frame.',
      whatItBuys:
        'The most lipophilic ARB, with the longest half-life (~24 h) and partial PPARγ agonism. It shows the tetrazole is replaceable if the rest of the molecule supplies enough binding energy.',
    },
    {
      drugKey: 'sacubitrilvalsartan',
      name: 'Sacubitril/valsartan (Entresto)',
      smiles: SACUBITRIL_VALSARTAN,
      whatChanged:
        'Not a new molecule: valsartan co-crystallized with sacubitril as a sodium-containing complex (6 : 6 : 18 sacubitril : valsartan : Na⁺).',
      whatItBuys:
        'AT₁ blockade plus neprilysin inhibition in one tablet, so natriuretic peptides survive while Ang II is blocked. An ARB — not an ACE inhibitor — has to be the partner: adding neprilysin inhibition on top of ACE inhibition blocks two bradykinin-clearing routes at once and the angioedema risk becomes unacceptable (hence the 36 h washout rule).',
    },
  ],
  transferCheck: {
    drugKey: 'valsartan',
    name: 'Valsartan',
    smiles: VALSARTAN,
    prompt:
      'Valsartan has no imidazole at all. Click the group that still anchors it to AT₁, exactly as in losartan.',
    answerSmarts: 'c1nnnn1',
    explanation:
      'The tetrazole on the distal phenyl of the biphenyl. Valsartan replaces the imidazole scaffold with an acylated valine but keeps the two things that matter: the acidic tetrazole and the biphenyl that positions it. Its own carboxylate is a second acidic group, but the tetrazole is the angiotensin-mimicking anchor.',
    hint: 'Valsartan has two acidic groups. Only one of them is a ring — pick that one.',
  },
  alsoSee: ['neprilysin_inhibitors'],
  flaggedClaims: [
    'Checked 2026-12-16: PARTIAL. PubChem\'s Dissociation Constants for losartan (CID 3961) list 5.5 (range quoted 5-6), consistent with an acidic tetrazole in the pKa 4.5-6 region, though not exactly 4.9 for the drug itself. The ten-fold lipophilicity advantage over carboxylic acid was not sourced here. Earlier note retained: Tetrazole pKa ≈ 4.9 and "~10× more lipophilic than COOH" are standard bioisostere teaching values, not measured here.',
    'Checked 2026-12-15 against the FDA label: losartan terminal half-life about 2 hours and its active metabolite 6 to 9 hours. The 10-40x potency figure was not found in the label.',
    'Checked 2026-12-15 against the FDA label: irbesartan absolute bioavailability 60 to 80% and terminal half-life 11 to 15 hours; telmisartan terminal half-life about 24 hours.',
    'The "~5 Å of reach" from the second phenyl ring and the ~40–50° biphenyl twist are illustrative geometry, not computed for these ligands.',
    'The hydrophobic-burial figure (~0.1–0.2 kJ per Å²) is a general physical-organic estimate.',
    'Checked 2026-12-16: VERIFIED (existence of the report). Benson et al., Hypertension 2004 (PMID 15007034): \'Identification of telmisartan as a unique angiotensin II receptor antagonist with selective PPARgamma-modulating activity\' (in vitro and cell-based). Clinical relevance remains unsettled. Earlier note retained: Telmisartan partial PPARγ agonism is reported in vitro; its clinical relevance is unsettled.',
  ],
};
