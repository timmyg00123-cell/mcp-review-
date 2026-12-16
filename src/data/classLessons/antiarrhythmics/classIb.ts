import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const LIDOCAINE = 'CCN(CC)CC(=O)NC1=C(C=CC=C1C)C';
const MEXILETINE = 'CC1=C(C(=CC=C1)C)OCC(C)N';
const QUINIDINE = 'COC1=CC2=C(C=CN=C2C=C1)C(C3CC4CCN3CC4C=C)O';
const FLECAINIDE = 'C1CCNC(C1)CNC(=O)C2=C(C=CC(=C2)OCC(F)(F)F)OCC(F)(F)F';

export const CLASS_IB_ANTIARRHYTHMICS_LESSON: ClassLesson = {
  classId: 'class_ib_antiarrhythmics',
  title: 'Class Ib Antiarrhythmics',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The same inner-pore local anaesthetic site on Nav1.5 that class Ia and Ic agents use. No lidocaine-bound cardiac sodium channel structure was located, so this lesson names no residues; what distinguishes the class is not where it binds but how long it stays.',
    intendedEffect:
      'Block sodium channels with the fastest kinetics in the Vaughan Williams scheme — on and off within milliseconds. At a normal heart rate the channel is free again before the next beat, so conduction in healthy myocardium is essentially untouched. In fast or depolarised tissue the drug cannot clear in time and block accumulates, which is the whole therapeutic idea.',
    problemSolved:
      'Ventricular arrhythmia in ischaemic tissue, and almost nothing else. Lidocaine is useless in atrial fibrillation, which is the clearest evidence that this is a drug for depolarised ventricle rather than a general sodium-channel blocker. Mexiletine extends the same action to oral therapy, mainly in long-QT syndrome type 3 and in some inherited myotonias.',
  },
  prototype: {
    drugKey: 'lidocaine',
    name: 'Lidocaine',
    smiles: LIDOCAINE,
    cid: 3676,
    pharmacophoreSummary:
      'A 2,6-dimethylanilide joined to a diethylamino group through two atoms. Fourteen heavy atoms of drug: a cation, a small aryl, and almost nothing else. Compare quinidine’s bulk — the entire class difference is that this molecule is small enough to leave the pore quickly.',
  },
  pieces: [
    {
      id: 'tertiary-amine',
      label: 'The diethylamino nitrogen (the cation)',
      roleType: 'PD',
      smarts: '[NX3]([CX4])([CX4])[CX4]',
      question:
        'Click the basic nitrogen — the one bonded to three saturated carbons and no hydrogen.',
      hint: 'Two nitrogens are present. The other one is part of an amide.',
      wrongClickNote: 'That is the tertiary amine, the protonatable centre.',
      explanation:
        'With a pKa near 7.9, lidocaine is roughly a quarter neutral at physiological pH — the neutral fraction crosses the membrane, the protonated fraction blocks the pore from inside. That split is unusually balanced, and it is what gives the drug both rapid access and rapid clearance.',
      whyItMustBeThere:
        'The pKa is the drug. A more basic amine would be almost entirely charged and would enter cells too slowly; a less basic one would be mostly neutral and would not block. It also explains a bedside observation: in acidotic, ischaemic tissue more of the drug is protonated and trapped inside, so lidocaine concentrates exactly where the arrhythmia is.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'The inner-pore local anaesthetic cavity of Nav1.5, approached from the cytoplasm. No residue is named: no lidocaine-bound cardiac sodium channel structure was located.',
        theory:
          'For a use-dependent pore blocker, the ionisation equilibrium is the pharmacology. Access requires a neutral species, block requires a charged one, and a pKa near physiological pH supplies both. Shifting that pKa in either direction degrades the drug, which is why this class is chemically conservative.',
        breaksIf:
          'The amine is quaternised — the permanently charged analogue cannot reach the site from outside at all, which is the classic demonstration that access is intracellular.',
      },
    },
    {
      id: 'amide-linkage',
      label: 'The amide (not an ester, and that is the point)',
      roleType: 'PD',
      smarts: '[NX3;H1][CX3]=O',
      question:
        'Click the linkage joining the amine side to the aromatic ring — and ask what it would mean if this were an ester instead.',
      hint: 'A C=O with an N–H, between the ring and the chain.',
      wrongClickNote: 'That is the amide linkage.',
      explanation:
        'An amide resists the plasma esterases that destroy ester local anaesthetics within minutes. Lidocaine is instead cleared by hepatic CYP, which is slower and makes systemic therapy possible, though still only by infusion.',
      whyItMustBeThere:
        'The whole amide-versus-ester distinction in local anaesthetics runs through this one group, and so does a piece of clinical trivia worth knowing: true allergy is largely an ester phenomenon, because ester hydrolysis liberates para-aminobenzoic acid. Lidocaine allergy is rare and usually turns out to be something else.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Not asserted — no co-structure. The group is taught for its hydrolytic stability and its linker geometry.',
        theory:
          'Replacing a hydrolysable linker with a stable isostere is one of the oldest moves in medicinal chemistry, and it changes the route of elimination rather than the pharmacology. The drug binds no better; it simply survives long enough to be given systemically.',
        breaksIf: 'The amide is replaced by an ester, which gives a local anaesthetic with no useful antiarrhythmic life.',
      },
    },
    {
      id: 'dimethylphenyl',
      label: 'The 2,6-dimethyl groups (small on purpose)',
      roleType: 'PD',
      smarts: '[CH3]c',
      question:
        'Two methyl groups flank the ring’s attachment point. Click them, and ask what they protect and what they prevent.',
      hint: 'The two methyls directly on the aromatic ring, one either side of the nitrogen’s attachment.',
      wrongClickNote: 'Those are the 2,6-dimethyl groups of the xylidide ring.',
      explanation:
        'They shield the amide from hydrolysis sterically, and they keep the aromatic system small. In the Nav1.5 structure solved with quinidine, the cavity holding the drug is lined by Phe402, Phe1418 and Phe1760 — a cavity a big aromatic fills snugly and a small one leaves quickly.',
      whyItMustBeThere:
        'This is where the class lives. Quinidine fills the cavity with a fused bicycle and takes seconds to leave; lidocaine fills it with one small ring and leaves in milliseconds. Nothing else about the two drugs differs in kind, yet one is used for ventricular ischaemia and the other causes torsades. Residence time, set by molecular bulk, is the entire Vaughan Williams subdivision.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner:
          'The hydrophobic inner-pore cavity of Nav1.5. The lining is described from the quinidine co-structure (PDB 6LQA), not from a lidocaine complex.',
        theory:
          'Residence time scales with buried surface. A small aromatic in a large greasy cavity binds weakly and dissociates fast, giving block that recovers between beats — which is precisely what is wanted if the aim is to spare healthy tissue and hit only the depolarised. Potency and safety point in opposite directions here, and the class chose safety.',
        breaksIf:
          'The ring is enlarged to a naphthalene or a fused bicycle, which slows dissociation and converts the drug into something closer to class Ia.',
      },
    },
  ],
  relatives: [
    {
      drugKey: 'mexiletine',
      name: 'Mexiletine (lidocaine you can swallow)',
      smiles: MEXILETINE,
      changedSmarts: '[NX3;H2][CX4]',
      whatChanged:
        'The amide is replaced by an ether and the tertiary amine by a primary amine, keeping the same 2,6-dimethylphenyl ring.',
      whatItBuys:
        'Oral bioavailability. Lidocaine is almost entirely removed on first pass, so it must be infused; replacing the amide with an ether removes that soft spot and mexiletine survives the liver well enough to be taken by mouth. The pharmacodynamics are essentially lidocaine’s, which is why mexiletine is the chronic agent in long-QT type 3 and in myotonia, where the arrhythmia or the muscle defect is a persistent sodium current.',
    },
    {
      drugKey: 'quinidine',
      name: 'Quinidine (the class Ia contrast)',
      smiles: QUINIDINE,
      changedSmarts: '[nX2]',
      whatChanged:
        'A far larger molecule — a fused methoxyquinoline on a bicyclic amine cage — presenting the same cation and aryl pairing with several times the bulk.',
      whatItBuys:
        'The comparison that defines both classes. Quinidine dissociates over seconds rather than milliseconds, so block persists between beats and conduction slows even at normal rates; it also blocks potassium channels and prolongs QT. Lidocaine does neither. Same site, same pharmacophore, opposite clinical profiles — and the difference is size.',
    },
    {
      drugKey: 'flecainide',
      name: 'Flecainide (the class Ic extreme)',
      smiles: FLECAINIDE,
      changedSmarts: '[F][CX4]([F])([F])[CH2][OX2]c',
      whatChanged:
        'A benzamide carrying two trifluoroethoxy groups and a piperidinylmethyl tail — bulkier still, and much more lipophilic.',
      whatItBuys:
        'The far end of the kinetic spectrum: dissociation so slow that block persists at every heart rate, which is why class Ic drugs slow conduction markedly and why CAST found they increase mortality after myocardial infarction. Arranged by residence time, lidocaine, quinidine and flecainide are the same drug idea tuned over three orders of magnitude — and the clinical consequences could hardly differ more.',
    },
  ],
  transferCheck: {
    drugKey: 'mexiletine',
    name: 'Mexiletine',
    smiles: MEXILETINE,
    prompt:
      'Mexiletine has no amide, yet it behaves almost identically to lidocaine. Click the feature the two molecules share that explains why.',
    answerSmarts: '[CH3]c',
    explanation:
      'The 2,6-dimethylphenyl ring. Mexiletine keeps lidocaine’s small aromatic group and its basic nitrogen, and swaps only the linkage — amide for ether — which changes metabolism and not pharmacodynamics. Because the ring is the same size, the residence time in the pore is similar, and residence time is what class Ib means. The amide was never the pharmacophore; it was the reason the drug had to be given intravenously, and removing it is what made an oral class Ib agent possible.',
    hint: 'Two methyl groups attached directly to the benzene ring, flanking the point where the oxygen joins it.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED, with a correction to scope. RCSB text and chemical-name searches (search.rcsb.org, 2026-12-16): lidocaine returns no sodium-channel entry (hits are unrelated proteins) and mexiletine none; so no lidocaine- or mexiletine-bound cardiac channel structure was found. NOTE: cardiac sodium channel structures with ranolazine (8F6P) and flecainide (6UZ0), both rat Nav1.5 fusions, DO exist, so the sentence \'No Nav1.5 co-structure with ranolazine, lidocaine or mexiletine was located\' is wrong for ranolazine (see the late sodium current and class Ic notes). 6LQA is human Nav1.5 with quinidine. Earlier note retained: NO lidocaine-bound cardiac sodium channel structure was located, so no residue is named for lidocaine itself. The cavity lining quoted (Phe402, Phe1418, Phe1760 and neighbours) is measured from PDB 6LQA, which contains QUINIDINE, not lidocaine. The transfer of that lining to lidocaine rests on the standard assumption that class I agents share the inner-pore local anaesthetic site, which was not verified here.',
    'Checked 2026-12-16: VERIFIED against PubChem (PUG-View Dissociation Constants, lidocaine CID 3676): 7.86, 7.93, 7.94, 7.95, 8.01. At pH 7.4 and pKa 7.9 the neutral fraction is 1/(1+10^(7.9-7.4)) = 24%, roughly one quarter, as stated. Earlier note retained: Lidocaine pKa of about 7.9, and the resulting roughly one-quarter neutral fraction at pH 7.4, come from the existing module data and were not re-verified.',
    'The ion-trapping argument — that acidosis in ischaemic tissue concentrates the protonated drug intracellularly — is standard teaching and follows from the pKa, but no measurement supports the clinical magnitude claimed.',
    'The millisecond-versus-second dissociation kinetics that define Ib against Ia and Ic are the standard Vaughan Williams account and are the lesson’s central claim; no kinetic data were checked, and the attribution of that difference specifically to molecular BULK is a structural inference, not a measured structure-kinetics relationship.',
    'That ester local anaesthetics cause allergy through liberated para-aminobenzoic acid, and that amide allergy is rare, is standard teaching stated without a cited source.',
    'Checked 2026-12-15: the mexiletine FDA label gives about 90% oral absorption and low first-pass metabolism unlike lidocaine, and indicates it only for life-threatening ventricular arrhythmias. Myotonia use is supported by a randomised trial in non-dystrophic myotonia (Statland 2012, PMID 23032552); long-QT type 3 use is listed in the StatPearls mexiletine review (2026) and tested in a patient-derived iPSC model (J Am Heart Assoc 2024, PMID 39377211). Both are off-label uses, not label indications.',
    'Checked 2026-12-16: VERIFIED from the primary CAST reports (N Engl J Med 1989, PMID 2473403; N Engl J Med 1991;324:781-8, PMID 1900101). Encainide and flecainide, given to post-myocardial-infarction patients with suppressed ventricular ectopy, were associated with more deaths from arrhythmia than placebo (43 vs 16, P=0.0004) and more non-arrhythmic cardiac deaths (17 vs 5) after about 10 months, in 1498 patients. CAST tested encainide, flecainide and (separately) moricizine; propafenone was not studied, so \'class Ic agents\' is an extrapolation from flecainide and encainide.',
    'Checked 2026-12-16: VERIFIED against PubChem: mexiletine CID 4178 has 1 stereocentre, undefined in the record (racemate). Earlier note retained: Mexiletine has a stereocentre that the flat SMILES does not carry; it is used as the racemate.',
  ],
  alsoSee: ['class_ia_antiarrhythmics', 'class_ic_antiarrhythmics'],
};
