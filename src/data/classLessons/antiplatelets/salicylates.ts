import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const ASPIRIN = 'CC(=O)OC1=CC=CC=C1C(=O)O';
const SALICYLIC_ACID = 'C1=CC=C(C(=C1)C(=O)O)O';
const IBUPROFEN = 'CC(C)CC1=CC=C(C=C1)C(C)C(=O)O';
const CLOPIDOGREL = 'COC(=O)C(C1=CC=CC=C1Cl)N2CCC3=C(C2)C=CS3';

export const SALICYLATES_LESSON: ClassLesson = {
  classId: 'salicylates',
  title: 'Salicylates',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Cyclooxygenase-1 in the platelet (PTGS1, UniProt P23219), and specifically Ser529 — the residue UniProt annotates, in those words, as the "aspirin-acetylated serine". Aspirin does not occupy the active site; it leaves an acetyl group covalently attached to that serine and departs.',
    intendedEffect:
      'Permanently acetylate platelet COX-1 so thromboxane A₂ cannot be made. Because the platelet has no nucleus it cannot synthesise replacement enzyme, so a single dose disables that platelet for its entire 7-to-10-day life. Aggregation recovers only as new platelets are produced, at roughly 10 per cent per day.',
    problemSolved:
      'Secondary prevention of arterial thrombosis — myocardial infarction, stroke, and every acute coronary syndrome — where the benefit is large and undisputed. The cost is equally mechanistic: COX-1 in gastric mucosa makes the prostaglandins that protect it, and the same irreversible acetylation causes the ulcers and bleeding that limit the drug.',
  },
  prototype: {
    drugKey: 'aspirin',
    name: 'Aspirin (acetylsalicylic acid)',
    smiles: ASPIRIN,
    cid: 2244,
    pharmacophoreSummary:
      'Salicylic acid with its phenol acetylated — thirteen heavy atoms, of which the acetyl group is the drug and the rest is the delivery system. Aspirin is the oldest drug in the module and the only one here that works by chemically modifying its target rather than binding it.',
  },
  pieces: [
    {
      id: 'acetyl-group',
      label: 'The acetyl group (the part that stays behind)',
      roleType: 'PD',
      smarts: '[CH3][CX3](=O)[OX2]c',
      question:
        'This drug transfers a piece of itself to its target and then leaves. Click the piece that gets transferred.',
      hint: 'The ester group: a methyl, a carbonyl, and the oxygen joining them to the ring.',
      wrongClickNote: 'That is the acetyl group — the fragment aspirin donates to COX-1.',
      explanation:
        'The serine hydroxyl of COX-1 attacks this ester carbonyl, so the acetyl group is transferred onto the enzyme and salicylate is released. UniProt records Ser529 of human COX-1 as the aspirin-acetylated serine, and the residue at position 529 is indeed a serine.',
      whyItMustBeThere:
        'It is the whole pharmacology of aspirin as an antiplatelet drug. Everything unusual about this drug follows from the transfer being covalent and irreversible: a dose lasting minutes in plasma produces an effect lasting a week; the duration is set by platelet turnover, not by half-life; and 75 mg daily is enough, because you only need to acetylate the platelets made since yesterday.',
      bindingTheory: {
        interactionType: 'covalent',
        partner:
          'Ser529 of human COX-1 (UniProt P23219, annotated "Aspirin-acetylated serine"), which sits in the channel leading to the catalytic Tyr384.',
        theory:
          'Covalent inhibition decouples duration from pharmacokinetics entirely. Once the enzyme is modified, the drug’s own concentration is irrelevant, and recovery depends only on how fast the target is replaced. In a cell with no nucleus that is never, which is why the platelet is the ideal target for this mechanism and the gastric mucosa, which does replace its enzyme, is the collateral.',
        keyNumber:
          'Acetylation at Ser529 of 529 residues of mature COX-1 numbering; residue identity confirmed as serine from UniProt P23219. The catalytic machinery sits nearby: His206 the proton acceptor, Tyr384 required for cyclooxygenase activity.',
        breaksIf:
          'The ester is hydrolysed to salicylic acid before it reaches the platelet — which is exactly what happens on first pass, and is why the antiplatelet effect is achieved in the portal circulation and why low doses work.',
      },
    },
    {
      id: 'carboxylic-acid',
      label: 'The carboxylic acid (the steering)',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question:
        'An acetyl group alone would acetylate anything. Click the group that gets this one to the right serine.',
      hint: 'The –COOH attached directly to the ring, next to the ester.',
      wrongClickNote: 'That is the carboxylic acid that positions the drug in the COX channel.',
      explanation:
        'Ionised at physiological pH, it binds in the mouth of the cyclooxygenase channel the way every acidic NSAID does, which brings the acetyl group alongside Ser529. Without it the molecule has no reason to be in that channel at all.',
      whyItMustBeThere:
        'It supplies the selectivity that a reactive acyl donor otherwise lacks. It is also why aspirin shares the whole acidic-NSAID profile — gastric irritation, renal effects, competition at albumin and at renal organic anion transporters, and the urate interaction that makes low-dose aspirin raise urate while high doses lower it.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'Arg119 of human COX-1 — the arginine at the mouth of the cyclooxygenase channel where the carboxylate of every acidic NSAID binds. Measured with ibuprofen in the ovine COX-1 structure (PDB 1EQG): carboxylate oxygens to Arg120 NH2 2.91 Å and NE 2.83 Å, with Tyr355 OH 2.78 Å alongside.',
        theory:
          'A reactive group needs an address. Pairing an acyl donor with a recognition element that binds one specific channel converts indiscriminate chemistry into a targeted drug — the general design of covalent inhibitors, and the reason aspirin acetylates COX rather than everything in the cell.',
        keyNumber:
          'Ibuprofen carboxylate to Arg120 2.91/2.83 Å in ovine COX-1 (PDB 1EQG); Arg120 ovine = Arg119 in human numbering (UniProt P23219, verified from the sequences: the same −1 offset as the classic Ser530→Ser529).',
        breaksIf:
          'The acid is esterified or removed; the molecule then no longer docks in the channel and the acetyl group has nothing to hand itself to.',
      },
    },
  ],
  relatives: [
    {
      drugKey: 'salicylicacid',
      name: 'Salicylic acid (what is left afterwards)',
      smiles: SALICYLIC_ACID,
      changedSmarts: '[OX2H]c',
      whatChanged: 'The acetyl group is gone, leaving a free phenol — this is aspirin after it has done its work.',
      whatItBuys:
        'A clean separation of two pharmacologies. Salicylate still inhibits COX reversibly and competitively, so it retains analgesic and anti-inflammatory activity, but it cannot acetylate anything and has essentially no useful antiplatelet effect. The aspirin molecule therefore contains two drugs: the acetyl group is the antithrombotic and the salicylate is the analgesic.',
    },
    {
      drugKey: 'ibuprofen',
      name: 'Ibuprofen (the competitor, literally)',
      smiles: IBUPROFEN,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged:
        'An arylpropionic acid — the same carboxylate recognition element on a different scaffold, with no acetyl group to donate.',
      whatItBuys:
        'A clinically important interaction that follows directly from the structure. Ibuprofen occupies the same channel reversibly, and if it is in the channel when aspirin arrives, aspirin cannot reach Ser529 — so regular ibuprofen can abolish aspirin’s cardioprotection. The advice to take aspirin first, or to separate the doses, is a structural consequence, not a precaution.',
    },
    {
      drugKey: 'clopidogrel',
      name: 'Clopidogrel (the other irreversible antiplatelet)',
      smiles: CLOPIDOGREL,
      changedSmarts: '[CH3][OX2][CX3]=O',
      whatChanged:
        'A thienopyridine prodrug acting on a receptor rather than an enzyme, by forming a disulfide rather than transferring an acetyl group.',
      whatItBuys:
        'The comparison that explains dual antiplatelet therapy. Aspirin blocks thromboxane synthesis; clopidogrel blocks ADP signalling at P2Y12. Two independent activation pathways, two irreversible drugs, additive benefit and additive bleeding — and both last the life of the platelet for the same reason, that a cell without a nucleus cannot repair covalent damage.',
    },
  ],
  transferCheck: {
    drugKey: 'salicylicacid',
    name: 'Salicylic acid',
    smiles: SALICYLIC_ACID,
    prompt:
      'Salicylic acid relieves pain and inflammation but is useless as an antiplatelet drug. Click the group that has replaced the one responsible.',
    answerSmarts: '[OX2H]c',
    explanation:
      'The free phenol — the hydroxyl that was acetylated in aspirin. With the acetyl group gone there is nothing to transfer to Ser529, so inhibition is merely reversible and competitive: enough to relieve pain while the drug is present, and nothing at all once it clears. The platelet, which cannot make new enzyme, is unaffected. One acetyl group is the entire difference between an analgesic and a drug that prevents heart attacks, and it is also the difference between an effect lasting hours and one lasting a week.',
    hint: 'An –OH attached directly to the aromatic ring. Not the one that is part of the carboxylic acid.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED against UniProt P23219 (PTGS1, human COX-1): sequence residues S529, H206 and Y384 are Ser, His and Tyr; features: site 529 \'Aspirin-acetylated serine\' (mutagenesis at 529 abolishes cyclooxygenase activity), active site 206 \'Proton acceptor\', active site 384 \'For cyclooxygenase activity\'. Earlier note retained: Ser529 is verified as far as it can be without a structure: UniProt P23219 annotates SITE 529 with the note "Aspirin-acetylated serine", and the residue at position 529 of the canonical sequence was confirmed to be a serine. His206 (proton acceptor) and Tyr384 (required for cyclooxygenase activity) were likewise confirmed as histidine and tyrosine from the sequence.',
    'Checked 2026-12-15: aspirin appears as a component in several unrelated entries (for example PDB 1OXR and 6MQF); none with COX-1 or COX-2 was found, and the earlier statement that no component exists was wrong. No co-structure was measured for this lesson. Literature numbering for the acetylated serine is often given as Ser530 in ovine COX-1; the human P23219 number is 529, and the two must not be mixed.',
    'Platelet lifespan of 7-10 days and recovery of about 10 per cent per day, and the 75 mg daily dose rationale, come from the existing module data and were not re-verified.',
    'That the antiplatelet effect is achieved largely presystemically in the portal circulation is standard teaching and explains the low-dose efficacy, but was not verified against primary literature.',
    'The ibuprofen-aspirin interaction is standard and follows structurally from competition for the same channel; the clinical magnitude was not verified.',
    'The biphasic urate effect of aspirin is mentioned as part of the acidic-NSAID profile without quantification.',
    'Checked 2026-12-16: VERIFIED against PubChem: ibuprofen CID 3672 has 1 undefined stereocentre (racemate); aspirin CID 2244 and salicylic acid CID 338 have 0. Earlier note retained: Ibuprofen has a stereocentre the flat SMILES does not carry and is used as the racemate; aspirin and salicylic acid have none.',
  ],
  alsoSee: ['thienopyridines', 'gp2b3a_antagonists'],
};
