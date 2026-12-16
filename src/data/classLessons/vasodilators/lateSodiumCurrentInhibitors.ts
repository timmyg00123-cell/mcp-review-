import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const RANOLAZINE = 'CC1=C(C(=CC=C1)C)NC(=O)CN2CCN(CC2)CC(COC3=CC=CC=C3OC)O';
const LIDOCAINE = 'CCN(CC)CC(=O)NC1=C(C=CC=C1C)C';
const MEXILETINE = 'CC1=C(C(=CC=C1)C)OCC(C)N';
const AMIODARONE = 'CCCCC1=C(C2=CC=CC=C2O1)C(=O)C3=CC(=C(C(=C3)I)OCCN(CC)CC)I';

export const LATE_SODIUM_CURRENT_INHIBITORS_LESSON: ClassLesson = {
  classId: 'late_sodium_current_inhibitors',
  title: 'Late Sodium Current Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The late (persistent) component of the cardiac sodium current through Nav1.5 — the small fraction of channels that fail to inactivate and leak sodium throughout the plateau. The only ranolazine entry in the PDB is a green-fluorescent-protein fusion construct, so no residue is named in this lesson.',
    intendedEffect:
      'Block the leak without touching the peak. Normal channels open and inactivate in a millisecond and are unaffected; the persistent current, which is increased in ischaemia and in long-QT type 3, is suppressed. Less sodium entering during the plateau means less reverse-mode sodium–calcium exchange, so diastolic calcium overload is relieved and the stiff, poorly relaxing ischaemic ventricle fills better.',
    problemSolved:
      'Chronic stable angina that persists on conventional therapy. What makes it unusual is what it does not do: heart rate and blood pressure are essentially unchanged, so it can be added when a beta-blocker or a calcium blocker cannot be pushed further. It is an anti-anginal that does not work by reducing oxygen demand through haemodynamics.',
  },
  prototype: {
    drugKey: 'ranolazine',
    name: 'Ranolazine',
    smiles: RANOLAZINE,
    cid: 56959,
    pharmacophoreSummary:
      'A piperazine with an acetamide arm to a 2,6-dimethylphenyl ring on one nitrogen, and a hydroxypropyl ether to a 2-methoxyphenyl on the other. Look at the left-hand end and you are looking at lidocaine — the same dimethylanilide, carried on a much larger molecule.',
  },
  pieces: [
    {
      id: 'piperazine-core',
      label: 'The piperazine (the two-armed centre)',
      roleType: 'PD',
      smarts: 'N1CCN(CC1)',
      question:
        'Click the saturated six-membered ring with two nitrogens that joins the two halves of this molecule.',
      hint: 'The non-aromatic ring; both of its nitrogens are fully substituted.',
      wrongClickNote: 'That is the piperazine core.',
      explanation:
        'Both nitrogens are substituted, and one remains weakly basic, so ranolazine carries some positive charge at physiological pH. The ring holds the two arms at a fixed separation.',
      whyItMustBeThere:
        'It is the scaffold that lets one molecule present a lidocaine-like anilide and a separate aryl ether at once. Its basicity also matters for access: like every sodium-channel blocker, ranolazine must reach an intracellular site, which requires a neutral fraction to cross the membrane and a charged fraction to block.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'The inner-pore region of Nav1.5. In the one ranolazine structure (8F6P, rat Nav1.5, 3.2 Å) the drug lies against Phe1762 (Phe1760 in human numbering), Phe1420 and several valines, with no acidic residue within 4 Å of its basic nitrogens.',
        theory:
          'State-dependent block is the whole basis of selectivity for the late current. A drug with much higher affinity for the inactivated state than the resting state binds the channels that are failing to inactivate properly and leaves normal ones alone — so the same molecule can block a pathological current and spare the physiological one, without any difference in the binding site.',
        breaksIf: 'Both piperazine nitrogens are acylated, removing the basicity and with it membrane access.',
      },
    },
    {
      id: 'dimethylanilide',
      label: 'The 2,6-dimethylanilide (lidocaine, embedded)',
      roleType: 'PD',
      smarts: '[CH3]c',
      question:
        'Two methyl groups flank an aromatic ring attached through an amide. Click them, then compare with the class Ib lesson.',
      hint: 'The two methyls on the benzene ring nearer the amide, not the single methoxy on the other ring.',
      wrongClickNote: 'Those are the 2,6-dimethyl groups of the anilide — lidocaine’s pharmacophore.',
      explanation:
        'A 2,6-dimethylphenyl ring joined to an amide is precisely lidocaine’s arrangement, and mexiletine’s. Ranolazine carries that fragment unchanged and hangs the rest of the molecule off it.',
      whyItMustBeThere:
        'It is the sodium-channel-blocking half, and recognising it tells you what kind of drug this is before reading anything else. The difference from lidocaine is not the pharmacophore but the state preference: lidocaine blocks the peak current strongly enough to slow conduction, while ranolazine at therapeutic concentrations acts mostly on the persistent current. Same recognition element, different kinetic tuning.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner:
          'The hydrophobic inner cavity of Nav1.5, by analogy with the local anaesthetic site. In the rat Nav1.5 ranolazine structure (8F6P) Phe1762 (human Phe1760) is 3.48 Å from the drug; the link to the local anaesthetic site otherwise rests on analogy.',
        theory:
          'When a new drug contains a recognisable pharmacophore from an older class, the safest assumption is a shared site and a different residence time, because that is how the class I subdivisions themselves arose. It remains an assumption until a structure settles it.',
        breaksIf: 'The methyls are removed, exposing the amide to hydrolysis and weakening the hydrophobic fit.',
      },
    },
    {
      id: 'hydroxyl',
      label: 'The secondary hydroxyl',
      roleType: 'PD',
      smarts: '[OX2H][CX4]',
      question: 'Click the single –OH, on the chain between the piperazine and the second aromatic ring.',
      hint: 'The only hydroxyl in the molecule, on a saturated carbon.',
      wrongClickNote: 'That is the secondary hydroxyl on the propyl linker.',
      explanation:
        'A hydrogen-bond donor and acceptor on an otherwise lipophilic arm, and the molecule’s stereocentre. Ranolazine is used as the racemate.',
      whyItMustBeThere:
        'It supplies polarity to a large molecule and, with the ether beside it, makes the right-hand arm resemble the aryloxypropanolamine of a beta-blocker — though the nitrogen here is in a ring rather than a simple secondary amine, so it is not that pharmacophore. Worth noticing as a near-miss: the arrangement is similar enough to invite the comparison and different enough that ranolazine has no beta-blocking activity.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The only polar contact in the rat structure (8F6P) is the anilide N–H to Ser1712 at 3.44 Å, a weak one at this resolution.',
        theory:
          'A single polar group on a large lipophilic drug tends to be both a binding contact and the metabolic handle. Here the metabolic story dominates: ranolazine is heavily metabolised by CYP3A4 and partly CYP2D6.',
        breaksIf: 'The hydroxyl is removed or etherified.',
      },
    },
    {
      id: 'aryl-methoxy',
      label: 'The 2-methoxyphenyl ether',
      roleType: 'PK',
      smarts: '[CH3][OX2]c',
      question:
        'Ranolazine prolongs the QT interval and interacts with a long list of drugs. Click the group that is the clearest metabolic handle.',
      hint: 'A methyl joined through an oxygen to the second aromatic ring.',
      wrongClickNote: 'That is the 2-methoxy group on the distal aryl ether.',
      explanation:
        'O-demethylation by CYP3A4 is a major clearance route, and ranolazine is also a P-glycoprotein substrate and a weak CYP3A4 inhibitor and a moderate CYP2D6 and P-glycoprotein inhibitor. Absorption is highly variable, and the drug is given as a sustained-release tablet.',
      whyItMustBeThere:
        'It completes the right-hand arm and it puts the drug squarely in the middle of the interaction tables. The practical consequences are specific: strong CYP3A4 inhibitors are contraindicated, the dose is capped with moderate ones, and because ranolazine itself blocks hERG and prolongs QT, anything that raises its concentration raises that risk. It also roughly doubles digoxin levels through P-glycoprotein — the same interaction verapamil and quinidine have.',
    },
  ],
  relatives: [
    {
      drugKey: 'lidocaine',
      name: 'Lidocaine (the fragment, as a drug)',
      smiles: LIDOCAINE,
      changedSmarts: '[NX3;H1][CX3]=O',
      whatChanged:
        'Strip ranolazine back to its anilide end and replace the piperazine with a diethylamine, and this is what remains.',
      whatItBuys:
        'The comparison that explains ranolazine’s existence. Lidocaine blocks both peak and late sodium current and must be infused; ranolazine, built around the same anilide, is tuned to the late current and taken orally for angina. The shared fragment is why the drugs look related; the state preference is why one is an antiarrhythmic and the other an anti-anginal.',
    },
    {
      drugKey: 'mexiletine',
      name: 'Mexiletine (the other late-current drug)',
      smiles: MEXILETINE,
      changedSmarts: '[CH3]c',
      whatChanged:
        'The same 2,6-dimethylphenyl ring on an ether rather than an amide, with a small primary amine and nothing else.',
      whatItBuys:
        'Confirmation that the dimethylphenyl is the shared element. Mexiletine is used in long-QT type 3 for the same reason ranolazine is studied there — both suppress a persistent sodium current caused by failure of inactivation. Three drugs, one aromatic fragment, and the differences lie entirely in what is attached to it.',
    },
    {
      drugKey: 'amiodarone',
      name: 'Amiodarone (for contrast on QT)',
      smiles: AMIODARONE,
      changedSmarts: '[I]c',
      whatChanged: 'A quite unrelated iodinated benzofuran that also prolongs QT.',
      whatItBuys:
        'A useful discrimination. Both drugs prolong the QT interval, but amiodarone does so while being among the least likely to cause torsades, and ranolazine likewise prolongs QT without a proarrhythmic signal in its outcome trials. QT prolongation is a risk marker rather than a mechanism, and two drugs can share the marker without sharing the hazard — a distinction worth holding onto whenever a QT warning appears.',
    },
  ],
  transferCheck: {
    drugKey: 'lidocaine',
    name: 'Lidocaine',
    smiles: LIDOCAINE,
    prompt:
      'Ranolazine is a much larger molecule than lidocaine, yet contains it. Click the fragment the two share.',
    answerSmarts: '[CH3]c',
    explanation:
      'The 2,6-dimethylphenyl ring attached through an amide — lidocaine’s whole aromatic pharmacophore, carried unchanged inside ranolazine. Both drugs reach the inner pore of Nav1.5 and both need a basic nitrogen to get there. What differs is state preference: lidocaine blocks enough of the peak current to slow conduction in depolarised tissue, while ranolazine at therapeutic concentrations suppresses mainly the persistent current, which is why it treats angina without altering heart rate or blood pressure. An embedded pharmacophore tells you the target, not the indication.',
    hint: 'Two methyl groups attached directly to the benzene ring, flanking the nitrogen’s attachment point.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: CORRECTED. RCSB 8F6P is titled \'Rat Cardiac Sodium Channel with Ranolazine Bound\' (cryo-EM 3.2 A; polymer \'Sodium channel protein type 5 subunit alpha, Green fluorescent protein\'; ligand XHO = (R)-ranolazine). The earlier note called it a GFP fusion construct \'rather than a cardiac sodium channel\' and said no Nav1.5 co-structure with ranolazine was located: both statements were wrong. It is a rat Nav1.5 (SCN5A) with a GFP tag, and it was not measured for this lesson, so the lesson still names no residue. A text and chemical-name search of the RCSB for ranolazine returns only this entry. No lidocaine- or mexiletine-bound cardiac channel entry was found. MEASURED 2026-12-16 from the 8F6P mmCIF (hydrogens excluded, chain A ligand 2211, one ranolazine; cryo-EM 3.2 A). Numbering frame: author residue numbers equal UniProt P15389 (rat Nav1.5); residue letters were checked against that sequence, and rat-to-human (Q14524) numbers come from a global sequence alignment, with identical residue letters at every contact. Closest residues (A): Cys899 3.10 (human 896), Val1765 3.31 (1763), Val1766 3.34 (1764), Phe1420 3.45 (1418), Phe1762 3.48 (1760), Gln372 3.60 (371), Val406 3.67 (405), Thr371 3.71 (370), Lys1421 3.86 (1419). The only polar contact under 3.6 A is the anilide N-H to Ser1712 OG at 3.44 A (human Ser1710); no acidic residue is within 4.0 A of the piperazine nitrogens. Phe1762 (human Phe1760) is the residue the local anaesthetic site is conventionally built around and is in contact (3.48 A). Caveats: 3.2 A resolution, one ligand copy, rat channel with a GFP fusion; contacts are approximate and the transfer to human is by sequence identity at these positions only.',
    'Checked 2026-12-16: VERIFIED for the structural observation. Re-run with RDKit (minimal build) on the PubChem ConnectivitySMILES of the drug fetched today, using a SMARTS written for the stated feature: ranolazine and lidocaine each match the 2,6-dimethylphenyl anilide Cc1cccc(C)c1NC(=O) (1 match each). Shared binding site stays an assumption. Earlier note retained: The shared 2,6-dimethylphenyl anilide fragment between ranolazine and lidocaine is a structural observation confirmed here by SMARTS. The inference that they therefore share the local anaesthetic site is an assumption, stated as such, not a structural result.',
    'The mechanism chain — persistent sodium current, reverse-mode sodium-calcium exchange, diastolic calcium overload, impaired relaxation — is the standard account of ranolazine’s anti-ischaemic action and was not verified against primary literature.',
    'State-dependent selectivity for the inactivated state as the basis for sparing the peak current is standard electrophysiology; no kinetic data were checked.',
    'Checked 2026-12-16: PARTIAL, with CORRECTIONS, against the ranolazine FDA label (openFDA, 2026). VERIFIED: metabolised mainly by CYP3A and to a lesser extent CYP2D6; P-glycoprotein substrate; extended-release tablet; strong CYP3A inhibitors contraindicated; dose limited to 500 mg twice daily with moderate CYP3A inhibitors (diltiazem, verapamil, erythromycin). CORRECTED: the label says ranolazine and its O-demethylated metabolite are WEAK CYP3A inhibitors and MODERATE inhibitors of CYP2D6 and P-gp (lesson said moderate for CYP3A4); digoxin concentrations rise by 50% (not doubled; the figure is not in the student text); the label says absorption is highly variable and bioavailability from the tablet is 76% relative to solution, so \'low\' is dropped and \'variable\' kept.',
    'Checked 2026-12-15: MERLIN-TIMI 36: symptomatic documented arrhythmias 3.0% on ranolazine vs 3.1% on placebo (PMID 17456819); the ranolazine label warns of QT prolongation. For amiodarone, a cohort of 2,944 patients given intravenous amiodarone for AF recorded QTc prolongation in 1.12% and torsades de pointes in 0.54% (PMID 41399339), consistent with torsades being rare despite QT prolongation. The interpretation that QT prolongation is a marker rather than a mechanism remains an interpretation.',
    'The near-resemblance of ranolazine’s right-hand arm to a beta-blocker aryloxypropanolamine is noted as a near-miss and explicitly NOT claimed as that pharmacophore, since the amine is a ring nitrogen.',
    'Checked 2026-12-16: VERIFIED against PubChem: ranolazine CID 56959 has 1 stereocentre, undefined (racemate); mexiletine likewise. Earlier note retained: Ranolazine has a stereocentre the flat SMILES does not carry; it is used as the racemate, as is mexiletine.',
  ],
  alsoSee: ['class_ib_antiarrhythmics', 'class_iii_antiarrhythmics'],
};
