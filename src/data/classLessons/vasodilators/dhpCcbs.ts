import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const AMLODIPINE = 'CCOC(=O)C1=C(NC(=C(C1C2=CC=CC=C2Cl)C(=O)OC)C)COCCN';
const NIFEDIPINE = 'CC1=C(C(C(=C(N1)C)C(=O)OC)C2=CC=CC=C2[N+](=O)[O-])C(=O)OC';
const CLEVIDIPINE = 'CCCC(=O)OCOC(=O)C1=C(NC(=C(C1C2=C(C(=CC=C2)Cl)Cl)C(=O)OC)C)C';
const NICARDIPINE =
  'CC1=C(C(C(=C(N1)C)C(=O)OCCN(C)CC2=CC=CC=C2)C3=CC(=CC=C3)[N+](=O)[O-])C(=O)OC';
const VERAPAMIL = 'CC(C)C(CCCN(C)CCC1=CC(=C(C=C1)OC)OC)(C#N)C2=CC(=C(C=C2)OC)OC';

export const DHP_CCBS_LESSON: ClassLesson = {
  classId: 'dhp_ccbs',
  title: 'Dihydropyridine Calcium Channel Blockers',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The L-type calcium channel Cav1.2 (the alpha-1C subunit) in vascular smooth muscle — but at a site distinct from the one verapamil and diltiazem use, reached from within the lipid bilayer through a fenestration rather than from the cytoplasm.',
    intendedEffect:
      'Reduce calcium entry into arteriolar smooth muscle so the vessel relaxes, lowering peripheral resistance and afterload. Preference for vascular over cardiac tissue is the defining property: at therapeutic doses these drugs dilate without slowing the node or weakening the ventricle.',
    problemSolved:
      'Hypertension and angina, with the best evidence base of any vasodilator class and no contraindication in asthma, diabetes or renal impairment. The adverse effects all follow from the mechanism: ankle oedema from arteriolar dilatation without venous dilatation, flushing and headache, and reflex tachycardia if the onset is fast.',
  },
  prototype: {
    drugKey: 'amlodipine',
    name: 'Amlodipine',
    smiles: AMLODIPINE,
    cid: 2162,
    pharmacophoreSummary:
      'A 1,4-dihydropyridine ring carrying two ester groups and two methyls, with an aryl group on carbon 4 held perpendicular to the ring. Amlodipine adds one thing nifedipine lacks — a basic primary amine on a flexible ether arm — and that single addition is most of why it is the drug people actually take.',
  },
  pieces: [
    {
      id: 'dihydropyridine-nh',
      label: 'The dihydropyridine N–H (the class in one bond)',
      roleType: 'PD',
      smarts: '[NX3;H1]([CX3])[CX3]',
      question:
        'The ring that names this class is not aromatic, and the proof is a hydrogen. Click the ring nitrogen that still carries one.',
      hint: 'The nitrogen inside the six-membered ring bearing the two ester groups.',
      wrongClickNote: 'That is the 1,4-dihydropyridine N–H, the conserved contact of the class.',
      explanation:
        'In a Cav1.2 structure with amlodipine bound, this N–H hydrogen-bonds the Ser1132 hydroxyl at 2.90 Å — the closest contact the drug makes. Oxidise the ring to a pyridine and the hydrogen is gone, and so is the drug.',
      whyItMustBeThere:
        'It is the single feature every member of the class shares and the one that cannot be altered, which is exactly the signature of a pharmacophore. It also explains why these drugs are light-sensitive: aromatisation to the pyridine is spontaneous under ultraviolet light and gives an inactive metabolite, which is why nifedipine capsules are supplied in opaque packaging.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Ser1132 of Cav1.2, in the pocket reached through the domain III–IV fenestration (PDB 8WE8 numbering).',
        theory:
          'A non-aromatic ring that keeps one N–H donor in a fixed position is a cheap way to anchor an otherwise greasy molecule. The cost is chemical: a 1,4-dihydropyridine sits one oxidation step away from a stable aromatic ring, so the pharmacophore is also the molecule’s instability.',
        keyNumber: 'Dihydropyridine N–H to Ser1132 OG 2.90 Å (PDB 8WE8, human Cav1.2 with amlodipine).',
        breaksIf: 'The ring aromatises to a pyridine — losing the donor — which is both the photodegradation route and the main metabolic one.',
      },
    },
    {
      id: 'primary-amine',
      label: 'The primary amine (amlodipine’s addition)',
      roleType: 'PD',
      smarts: '[NX3;H2][CX4]',
      question:
        'One group on this molecule is absent from nifedipine and accounts for most of the clinical difference. Click the –NH₂.',
      hint: 'A nitrogen with two hydrogens, at the end of the flexible chain containing an ether oxygen.',
      wrongClickNote: 'That is the primary amine on the aminoethoxymethyl arm.',
      explanation:
        'In the co-structure it reaches two backbone carbonyls — Ser1132 at 3.26 Å and Ala1174 at 3.36 Å. More importantly it is basic, so amlodipine is largely protonated at physiological pH while nifedipine is neutral.',
      whyItMustBeThere:
        'A charged drug partitions into membranes slowly and leaves slowly. Amlodipine’s half-life is 30 to 50 hours against nifedipine’s two, its onset is gradual, and it therefore causes almost no reflex tachycardia — the problem that made short-acting nifedipine dangerous. One basic group converted a three-times-daily drug with a safety signal into the most prescribed antihypertensive in the world.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'The Ser1132 and Ala1174 backbone carbonyls of Cav1.2 (PDB 8WE8 numbering).',
        theory:
          'Adding a basic centre to a lipophilic drug slows every kinetic process it undergoes — absorption into membranes, diffusion to the site, and dissociation from it. Where the therapeutic problem is an onset that is too abrupt, that is a direct fix, and it does not require touching the pharmacophore at all.',
        keyNumber: 'Primary amine N to Ser1132 backbone O 3.26 Å and Ala1174 backbone O 3.36 Å (PDB 8WE8).',
        breaksIf: 'The amine is acylated or removed — which gives, in effect, nifedipine, with its fast onset and reflex tachycardia.',
      },
    },
    {
      id: 'c4-aryl-chloride',
      label: 'The C4 aryl group',
      roleType: 'PD',
      smarts: '[Cl]c',
      question:
        'Click the chlorine on the ring hanging off carbon 4 — the ring that sits perpendicular to the dihydropyridine.',
      hint: 'The single halogen, on the benzene ring attached to the middle of the dihydropyridine.',
      wrongClickNote: 'That is the chlorine on the C4 aryl group.',
      explanation:
        'The C4 aryl is held roughly perpendicular to the dihydropyridine ring, and it fills the hydrophobic part of the pocket — the lining includes Phe1129, Tyr1169, Ile1173, Tyr1508 and Met1509. An ortho substituent is what enforces the perpendicular geometry.',
      whyItMustBeThere:
        'The perpendicular arrangement is the shape the channel recognises, and every member of the class has an ortho- or meta-substituted aryl at C4 to enforce it. The substituent itself varies freely — chlorine in amlodipine, nitro in nifedipine, dichloro in felodipine and clevidipine — which tells you the geometry matters and the atom does not.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The hydrophobic lining of the Cav1.2 dihydropyridine site — Phe1129, Tyr1169, Ile1173, Tyr1508, Met1509, Phe1513 (PDB 8WE8).',
        theory:
          'Two flat systems held at ninety degrees present two independent surfaces, letting one small molecule fill a pocket that bends. Orthogonal biaryl geometry recurs wherever that is needed, and it is almost always enforced by an ortho substituent rather than by the ring itself.',
        breaksIf: 'The aryl is unsubstituted, letting it rotate toward coplanarity with the dihydropyridine.',
      },
    },
    {
      id: 'ester-pair',
      label: 'The two ester groups',
      roleType: 'PK',
      smarts: '[CX3](=O)[OX2][CX4]',
      question:
        'Click the two ester groups flanking the dihydropyridine ring, and ask what varying them buys.',
      hint: 'Two –C(=O)O– groups, one on each side of the ring.',
      wrongClickNote: 'Those are the two ring ester groups.',
      explanation:
        'They are the variable positions of the class. Nifedipine has two identical methyl esters; amlodipine has a methyl and an ethyl; nicardipine hangs a basic benzylmethylamino chain off one; clevidipine makes one an acyloxymethyl ester that blood esterases cleave in minutes.',
      whyItMustBeThere:
        'The esters tune everything except the mechanism. Clevidipine is the clearest case — its ester is deliberately labile, giving a half-life of about one minute, so it can be titrated by infusion in hypertensive emergency and stopped instantly. Same pharmacophore, half-life spanning from one minute to fifty hours, entirely through this position.',
    },
  ],
  relatives: [
    {
      drugKey: 'nifedipine',
      name: 'Nifedipine (the original)',
      smiles: NIFEDIPINE,
      changedSmarts: 'c[N+](=O)[O-]',
      whatChanged:
        'Two identical methyl esters, a nitro group instead of chlorine on the C4 aryl, and no basic amine anywhere.',
      whatItBuys:
        'The cautionary tale of the class. Being neutral and small, nifedipine acts within minutes — so immediate-release capsules caused abrupt vasodilatation, reflex tachycardia and, in the published analyses, excess cardiac events. The drug was not wrong; the kinetics were. Long-acting formulations and, better, amlodipine’s basic amine fixed it.',
    },
    {
      drugKey: 'clevidipine',
      name: 'Clevidipine (one minute long)',
      smiles: CLEVIDIPINE,
      changedSmarts: '[CX3](=O)[OX2][CH2][OX2]',
      whatChanged:
        'One methyl ester is replaced by a butyryloxymethyl ester — an ester of an ester — on a dichlorophenyl scaffold.',
      whatItBuys:
        'Deliberate instability. Blood and tissue esterases cleave that linkage within about a minute, so clevidipine is given only as an infusion and its effect disappears as soon as the infusion stops. It is the soft-drug strategy applied to a dihydropyridine: build the metabolic weakness in on purpose, so the duration is set by chemistry rather than by renal or hepatic function.',
    },
    {
      drugKey: 'nicardipine',
      name: 'Nicardipine',
      smiles: NICARDIPINE,
      changedSmarts: '[NX3]([CH3])([CX4])[CX4]',
      whatChanged: 'One ester carries a benzyl(methyl)aminoethyl chain, adding a basic tertiary amine.',
      whatItBuys:
        'A basic centre like amlodipine’s, reached a different way — on the ester rather than on a separate arm. Nicardipine is available intravenously and is used in hypertensive emergency and in subarachnoid haemorrhage. It also shows the ester position tolerating very large substituents without losing the pharmacophore.',
    },
    {
      drugKey: 'verapamil',
      name: 'Verapamil (the other site on the same channel)',
      smiles: VERAPAMIL,
      changedSmarts: '[CX2]#[NX1]',
      whatChanged:
        'A quite different chemotype — a cationic amphiphile with a nitrile — binding the inner pore from the cytoplasmic side rather than the fenestration site.',
      whatItBuys:
        'The comparison that justifies dividing the calcium blockers in two. Verapamil blocks the open pore and so slows the node and reduces contractility; dihydropyridines occupy a lipid-facing site and act almost purely on vessels. That is why amlodipine combines safely with a beta-blocker and verapamil does not, and why only verapamil and diltiazem treat arrhythmia.',
    },
  ],
  transferCheck: {
    drugKey: 'nifedipine',
    name: 'Nifedipine',
    smiles: NIFEDIPINE,
    prompt:
      'Nifedipine and amlodipine share the same pharmacophore, yet one caused excess cardiac events and the other is the most prescribed antihypertensive. Click what nifedipine has at C4 — then recall what it does NOT have anywhere.',
    answerSmarts: 'c[N+](=O)[O-]',
    explanation:
      'The nitro group — which is simply nifedipine’s version of amlodipine’s chlorine, and changes nothing important. What matters is the absence: nifedipine has no basic amine. Amlodipine’s primary amine makes it protonated, slow to enter membranes and slow to leave, giving a 30 to 50 hour half-life and a gentle onset. Nifedipine is neutral and acts in minutes, which produced reflex tachycardia and the excess events seen with immediate-release capsules. Identical pharmacodynamics, opposite safety — decided by one amine.',
    hint: 'The group on the C4 benzene ring with a positively charged nitrogen and two oxygens.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 8WE8: cryo-EM 2.9 A, human Cav1.2 with calciseptine and amlodipine (component 6UB). The 3 quoted distances reproduce to 0.01 A as pair distances; the nitrogen assignment (dihydropyridine N-H versus piperazine-free amine) was not re-derived. Earlier note retained: Amlodipine distances are measured from PDB 8WE8, human Cav1.2 (alpha-1C) with amlodipine (ligand 6UB) bound — the correct clinical isoform, unlike the rabbit Cav1.1 structure used in the non-dihydropyridine lesson. Ligand atoms were assigned from connectivity in the deposited coordinates: the nitrogen bonded to two ring carbons is the dihydropyridine N-H, and the nitrogen bonded to a single saturated carbon is the primary amine.',
    'The description of the dihydropyridine site as lipid-facing and reached through a fenestration, distinct from the verapamil pore site, is standard pharmacology; the fenestration route was not verified from this structure.',
    'Checked 2026-12-15 against the FDA label: amlodipine terminal elimination half-life is about 30 to 50 hours and clevidipine initial-phase half-life about 1 minute. The nifedipine figure was not confirmed: the label retrieved is the extended-release product (about 7 hours).',
    'The attribution of amlodipine’s slow onset and lack of reflex tachycardia specifically to its basic amine and resulting protonation is standard medicinal-chemistry reasoning rather than a measured result.',
    'Checked 2026-12-16: PARTIAL. Furberg and Psaty, Circulation 1995 (PMID 7648682), found that short-acting nifedipine in moderate to high doses increased total mortality in coronary disease patients; the abstract\'s conclusion also raises the possibility of similar effects with other dihydropyridines and says long-term safety data are lacking for most calcium antagonists. This supports \'excess cardiac events\' (it reports mortality), and the lesson already notes the interpretation is debated; the original analyses were not read in full.',
    'Photodegradation of dihydropyridines by aromatisation to the pyridine is standard and consistent with the chemistry, but no stability data were checked.',
    'The perpendicular C4-aryl geometry is standard dihydropyridine SAR; it was NOT measured from the structure here, and the flat SMILES cannot show it.',
    'Checked 2026-12-16: VERIFIED against PubChem: amlodipine (CID 2162), nicardipine (4474), clevidipine (153994) and nimodipine (4497) each have 1 undefined stereocentre at C4 in the record; nifedipine (CID 4485) has none. The enantiomer potency differences and amlodipine\'s use as the racemate were not re-checked. Earlier note retained: All five structures are drawn flat. Amlodipine, nicardipine, clevidipine and nimodipine each have a stereocentre at C4 that the SMILES does not carry, and the enantiomers differ substantially in potency — amlodipine is used as the racemate.',
  ],
  alsoSee: ['non_dhp_ccbs', 'katp_openers'],
};
