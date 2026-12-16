import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const DIAZOXIDE = 'CC1=NS(=O)(=O)C2=C(N1)C=CC(=C2)Cl';
const MINOXIDIL = 'C1CCN(CC1)C2=NC(=N)N(C(=C2)N)O';
const MINOXIDIL_SULFATE = 'C1CCN(CC1)C2=NC(=[N+](C(=C2)N)OS(=O)(=O)[O-])N';
const HYDROCHLOROTHIAZIDE = 'C1NC2=CC(=C(C=C2S(=O)(=O)N1)S(=O)(=O)N)Cl';

export const KATP_OPENERS_LESSON: ClassLesson = {
  classId: 'katp_openers',
  title: 'K-ATP Channel Openers',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'ATP-sensitive potassium channels — a Kir6 pore ringed by four sulfonylurea receptor subunits. Vascular smooth muscle uses Kir6.1 with SUR2B; the pancreatic β cell uses Kir6.2 with SUR1. Structures of the channel exist, but none with either of these drugs bound, so this lesson names no residues.',
    intendedEffect:
      'Hold the channel open so potassium leaves the cell. The membrane hyperpolarises, voltage-gated calcium channels stay shut, and smooth muscle relaxes — a direct arteriolar dilatation that no amount of sympathetic tone opposes. In the β cell the same hyperpolarisation stops insulin release, which is the other half of this class’s story.',
    problemSolved:
      'Two unrelated problems from one mechanism. For minoxidil: hypertension so resistant that nothing else works, plus the scalp. For diazoxide: hyperinsulinaemic hypoglycaemia, where switching off insulin secretion is the point and the vasodilatation is the nuisance. Both drugs cause reflex tachycardia and florid sodium retention, so neither is ever given alone.',
  },
  prototype: {
    drugKey: 'diazoxide',
    name: 'Diazoxide',
    smiles: DIAZOXIDE,
    cid: 3019,
    pharmacophoreSummary:
      'A benzothiadiazine with a chlorine — which is to say, a thiazide skeleton. Look for the free sulfamoyl that every thiazide needs and it is not there. That single absence is why this molecule is not a diuretic at all, and the best SAR lesson in the module.',
  },
  pieces: [
    {
      id: 'missing-sulfamoyl-ring',
      label: 'The ring sulfonyl — and the group that is NOT here',
      roleType: 'PD',
      smarts: '[SX4](=O)(=O)[NX2]',
      question:
        'Compare this molecule with hydrochlorothiazide. Click the sulfonyl it does have, then look for the one it is missing.',
      hint: 'The –SO₂– built into the six-membered ring fused to the benzene.',
      wrongClickNote:
        'That is the ring sulfonyl. Note what the benzene ring does NOT carry: a free –SO₂NH₂.',
      explanation:
        'Diazoxide is a 1,2,4-benzothiadiazine 1,1-dioxide with a chlorine — the thiazide scaffold exactly. What it lacks is the free sulfamoyl group on the benzene ring, and that group is the thiazide pharmacophore. Without it the molecule has no affinity for NCC and no diuretic action whatever.',
      whyItMustBeThere:
        'This is the single most instructive negative result in the module. Two molecules can share a ring system, a halogen and a drug-class name and have no pharmacology in common, because the pharmacophore was the substituent rather than the scaffold. Diazoxide in fact does the opposite of a diuretic — it retains sodium so aggressively that it causes oedema.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner:
          'The sulfonylurea receptor subunit (SUR1 or SUR2B) of the K-ATP complex. No residue is named: PDB structures of Kir6.2/SUR1 exist (6C3O, 7S5V and relatives) but contain only nucleotides, with no diazoxide or minoxidil sulfate bound.',
        theory:
          'SUR is an ABC-transporter-fold protein that acts as a regulatory subunit rather than a transporter, and drugs binding it act allosterically — sulfonylureas close the channel from this subunit and openers hold it open. Because the site is on the regulator rather than the pore, selectivity between vascular and pancreatic channels comes from which SUR isoform the drug prefers.',
        breaksIf:
          'Adding a free sulfamoyl to the benzene ring would make it a thiazide instead; removing the chlorine costs potency.',
      },
    },
    {
      id: 'ring-nh',
      label: 'The ring N–H',
      roleType: 'PD',
      smarts: '[NX3;H1]c',
      question: 'Click the nitrogen that carries a hydrogen and joins the ring system to the benzene.',
      hint: 'An N–H attached directly to the aromatic ring.',
      wrongClickNote: 'That is the ring N–H of the benzothiadiazine.',
      explanation:
        'Flanked by a sulfonyl on one side and an imine on the other, this N–H is only weakly acidic (pKa about 8.7), so at blood pH diazoxide is mostly un-ionised. It is also extensively bound to plasma protein — above 90 per cent.',
      whyItMustBeThere:
        'Heavy protein binding may explain the drug’s odd clinical behaviour. Given as a rapid intravenous bolus it produced dangerous hypotension, probably because the binding sites saturate; given slowly or orally for hypoglycaemia it is well tolerated. The same molecule was abandoned as an antihypertensive and kept as an antihypoglycaemic, on pharmacokinetics rather than pharmacodynamics.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Unassigned — no co-structure exists. The group is discussed for its ionisation and protein binding, not an asserted contact.',
        theory:
          'An acidic N–H between two electron-withdrawing groups is only weakly acidic (pKa about 8.7, so mostly un-ionised at blood pH), yet the drug is largely albumin-bound and confined to plasma. For a drug given by bolus that creates a saturable buffer, and saturating it converts a predictable dose into an unpredictable one.',
        breaksIf: 'The nitrogen is alkylated, removing both the acidity and the protein binding.',
      },
    },
    {
      id: 'methyl-group',
      label: 'The 3-methyl group',
      roleType: 'PK',
      smarts: '[CH3][CX3]',
      question: 'Click the single methyl group on the ring system.',
      hint: 'The only carbon with three hydrogens, attached to the ring carbon bearing the double bond.',
      wrongClickNote: 'That is the 3-methyl group.',
      explanation:
        'A small lipophilic substituent at the position that in hydrochlorothiazide is an unsubstituted CH₂. It blocks the metabolic route available at that position and contributes to the long half-life — some 20 to 45 hours.',
      whyItMustBeThere:
        'It is the difference between a drug dosed three times a day and one dosed once. For hyperinsulinism, where treatment runs for months, that matters more than potency. It also contributes to the hypertrichosis both drugs in this class share — a chronic, stable plasma concentration acting on hair follicles everywhere.',
    },
    {
      id: 'aryl-chloride',
      label: 'The aryl chloride',
      roleType: 'CORE',
      smarts: '[Cl]c',
      question: 'Click the chlorine — the last feature shared with the thiazides.',
      hint: 'The single halogen on the benzene ring.',
      wrongClickNote: 'That is the aryl chloride.',
      explanation:
        'In the same ring position thiazides use, doing the same two jobs: filling a lipophilic pocket and withdrawing electron density, which here acidifies the ring N–H.',
      whyItMustBeThere:
        'Seen beside hydrochlorothiazide it completes the picture. Ring, chlorine and sulfonyl are all shared; only the free sulfamoyl differs, and the pharmacology is entirely different. If you can explain that, you understand what a pharmacophore is.',
    },
  ],
  relatives: [
    {
      drugKey: 'minoxidil',
      name: 'Minoxidil (a prodrug)',
      smiles: MINOXIDIL,
      changedSmarts: '[OX2H]',
      whatChanged:
        'Nothing in common structurally — a pyrimidine N-oxide bearing a piperidine and two amino groups, with no benzothiadiazine anywhere.',
      whatItBuys:
        'The same channel opened by an unrelated scaffold, and a prodrug requirement. Minoxidil itself is inactive; hepatic sulfotransferase converts the N-oxide to minoxidil N-O-sulfate, and that is the species that opens the channel. It is the most powerful oral vasodilator available, reserved for hypertension nothing else controls, and it must be given with a β-blocker and a loop diuretic to contain the reflex tachycardia and fluid retention.',
    },
    {
      drugKey: 'minoxidilsulfate',
      name: 'Minoxidil sulfate (the active species)',
      smiles: MINOXIDIL_SULFATE,
      changedSmarts: '[OX2][SX4](=O)(=O)[OX1]',
      whatChanged:
        'The N-oxide oxygen has been esterified with sulfate, giving a zwitterion with a formally positive ring nitrogen and an anionic sulfate.',
      whatItBuys:
        'All the activity. The sulfate is what the channel responds to, which explains the topical story: scalp sulfotransferase activity varies between people, so response to topical minoxidil for alopecia varies with how much active drug the skin can make. The hair growth is not a side effect in the usual sense — it is the same mechanism acting where the drug is applied.',
    },
    {
      drugKey: 'hydrochlorothiazide',
      name: 'Hydrochlorothiazide (the molecule it is NOT)',
      smiles: HYDROCHLOROTHIAZIDE,
      changedSmarts: '[SX4](=O)(=O)[NX3;H2]',
      whatChanged:
        'The same benzothiadiazine ring and the same aryl chloride, plus one free sulfamoyl group on the benzene ring.',
      whatItBuys:
        'A completely different drug. With the sulfamoyl it inhibits NCC and is a first-line antihypertensive diuretic; without it, as diazoxide, it opens K-ATP channels, retains sodium and treats hypoglycaemia. One substituent separates a drug that makes you urinate from one that makes you swell. Nothing else in the module makes the point so cleanly.',
    },
  ],
  transferCheck: {
    drugKey: 'hydrochlorothiazide',
    name: 'Hydrochlorothiazide',
    smiles: HYDROCHLOROTHIAZIDE,
    prompt:
      'This molecule shares diazoxide’s ring system and chlorine but is a diuretic, which diazoxide is not. Click the group that accounts for the whole difference.',
    answerSmarts: '[SX4](=O)(=O)[NX3;H2]',
    explanation:
      'The free sulfamoyl. Put the two structures side by side: benzothiadiazine ring, aryl chloride, ring sulfonyl — all identical. The only addition is this –SO₂NH₂, and with it the molecule inhibits the NCC cotransporter and becomes a diuretic; without it, it opens K-ATP channels and retains sodium. The scaffold determined the class NAME, and the substituent determined the pharmacology. Whenever two drugs look alike and behave differently, this is the first comparison worth making.',
    hint: 'The sulfonyl whose nitrogen carries two hydrogens and sits outside any ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED for existence. RCSB: 6C3O (human KATP, cryo-EM 3.9 A) holds ATP, ADP, K and Mg; 7S5V (human SUR1, 3.3 A) holds ATP, Mg, ADP; no diazoxide complex exists (the only diazoxide hit is NAMPT 4LV9, unrelated) and minoxidil appears only in prostacyclin synthase 3B6H and androgen receptor 4K7A. SUR isoform preference of each drug remains unverified. Earlier note retained: No residue-level claim is made, deliberately. Kir6.2/SUR1 K-ATP structures exist (PDB 6C3O, 7S5V and related entries) but the ones checked contain only ATP, ADP and magnesium — no diazoxide and no minoxidil sulfate — so there is no co-structure to measure. Which SUR isoform each drug prefers (SUR1 for diazoxide, SUR2B for minoxidil sulfate) is standard teaching and was not verified here.',
    'Checked 2026-12-16: PARTIAL. Re-run with RDKit (minimal build) on the PubChem ConnectivitySMILES of the drug fetched today, using a SMARTS written for the stated feature: diazoxide has no free primary sulfonamide ([NH2]S(=O)(=O)c gives no match) while hydrochlorothiazide does (1 match), confirming the absence. The causal link to lack of diuretic action is inference. Earlier note retained: The claim that diazoxide lacks the free sulfamoyl and that this is why it has no diuretic action is structural fact plus standard pharmacology: the absence is visible in the SMILES and was confirmed by SMARTS, but the causal link to NCC affinity is inference from the thiazide lesson rather than a measured binding comparison.',
    'Checked 2026-12-16: PARTIAL, with a CORRECTION, against FDA labels (openFDA) and PubChem. Plasma protein binding: the VYKAT XR (diazoxide choline) label gives 91-93%, consistent with above 90 per cent. Half-life: that label gives a terminal half-life of 28.7-32.4 h in healthy subjects (106 h estimated in Prader-Willi patients), which falls inside the lesson\'s 20-45 h range but is a different product and population; the oral-suspension (hyperinsulinism) label text retrieved gave no half-life. The history of hypotension with rapid intravenous bolus is not in any current label retrieved (the injectable is no longer marketed) and remains unsourced, as does the idea that bolus hypotension arises from saturating protein binding. Ionisation: PubChem Dissociation Constants for diazoxide (CID 3019) lists pKa 8.74, so only about 4 per cent is ionised at pH 7.4; the lesson\'s \'largely ionised\' was wrong and now says mostly un-ionised.',
    'That the 3-methyl group specifically blocks a metabolic route and accounts for the long half-life is plausible SAR reasoning, not a verified metabolic study.',
    'Minoxidil’s activation by hepatic sulfotransferase to minoxidil N-O-sulfate, and the attribution of variable topical response to scalp sulfotransferase activity, are standard teaching and were not verified against primary literature.',
    'The mechanism chain (K-ATP opening to hyperpolarisation to closed voltage-gated calcium channels to smooth-muscle relaxation) is standard physiology, stated without a cited source.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All structures are drawn flat. Minoxidil sulfate is drawn as the zwitterion PubChem supplies, with a formally positive ring nitrogen; the predominant ionisation state in vivo is not asserted.',
  ],
  alsoSee: ['thiazide_diuretics', 'dhp_ccbs'],
};
