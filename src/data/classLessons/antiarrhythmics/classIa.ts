import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const QUINIDINE = 'COC1=CC2=C(C=CN=C2C=C1)C(C3CC4CCN3CC4C=C)O';
const PROCAINAMIDE = 'CCN(CC)CCNC(=O)C1=CC=C(C=C1)N';
const DISOPYRAMIDE = 'CC(C)N(CCC(C1=CC=CC=C1)(C2=CC=CC=N2)C(=O)N)C(C)C';
const LIDOCAINE = 'CCN(CC)CC(=O)NC1=C(C=CC=C1C)C';

export const CLASS_IA_ANTIARRHYTHMICS_LESSON: ClassLesson = {
  classId: 'class_ia_antiarrhythmics',
  title: 'Class Ia Antiarrhythmics',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The local anaesthetic receptor site in the inner pore of the cardiac sodium channel Nav1.5 (UniProt Q14524), reached from the cytoplasmic side. Class Ia agents block potassium channels as well, which is why they prolong the action potential rather than merely slowing conduction.',
    intendedEffect:
      'Slow phase 0 upstroke by blocking Nav1.5 with intermediate kinetics — binding and unbinding over a few seconds, so block accumulates at fast heart rates and relaxes at slow ones. Simultaneous potassium blockade lengthens repolarisation, so both conduction velocity and refractory period change together.',
    problemSolved:
      'Historically almost every arrhythmia; now very little. Quinidine survives for Brugada syndrome and short-QT, procainamide for stable wide-complex tachycardia and accessory-pathway conduction. The retreat was driven by the same property that defines the class: lengthening repolarisation causes torsades de pointes, and lengthening it in a diseased ventricle causes more arrhythmia than it prevents.',
  },
  prototype: {
    drugKey: 'quinidine',
    name: 'Quinidine',
    smiles: QUINIDINE,
    cid: 441074,
    pharmacophoreSummary:
      'A cinchona alkaloid: a methoxyquinoline joined through a secondary alcohol to a bicyclic quinuclidine carrying a vinyl group. The protonatable quinuclidine nitrogen is the cation, the quinoline is the aromatic bulk — the same two-part plan as every class I agent, built from a natural product rather than designed.',
  },
  pieces: [
    {
      id: 'quinuclidine-nitrogen',
      label: 'The quinuclidine nitrogen (the cation)',
      roleType: 'PD',
      smarts: '[NX3]([CX4])([CX4])[CX4]',
      question:
        'Two nitrogens sit in this molecule. Click the basic one — bonded to three saturated carbons, inside the cage-like bicyclic ring.',
      hint: 'Not the one in the flat aromatic ring system. The one in the saturated bicycle.',
      wrongClickNote: 'That is the quinuclidine nitrogen, the protonatable centre.',
      explanation:
        'Protonated at physiological pH, this is the cation every class I antiarrhythmic carries. But measuring the quinidine–Nav1.5 complex gives a surprise: this nitrogen is 7.08 Å from the centroid of Phe1760, the phenylalanine the local anaesthetic site is supposed to be built around — far too distant for a cation–π interaction.',
      whyItMustBeThere:
        'Basicity is what makes the drug use-dependent. The charged form cannot cross the membrane, so the drug must enter the cell as the neutral base and then protonate to reach its site from inside; and the charged form leaves the pore slowly. That is the mechanism behind frequency-dependent block. Note what the structure does not support, though — the tidy picture of this cation stacking on Phe1760.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner:
          'The inner-pore local anaesthetic cavity of Nav1.5, lined in the co-structure by Val405, Phe402, Thr1417, Phe1418, Ser1710, Ser1759, Phe1760, Val1763 and Ile1756.',
        theory:
          'The honest reading of this structure is that quinidine is held by shape and hydrophobic burial, not by any hydrogen bond — the search for polar contacts under 3.6 Å returns nothing at all. Pore blockers of this kind work by occluding a cavity, and the charge matters more for how the drug gets there and how slowly it leaves than for a specific contact once inside.',
        keyNumber:
          'No polar contact under 3.6 Å anywhere in the complex; quinuclidine N to Phe1760 ring centroid 7.08 Å; nearest lining residue Val405 at 2.85 Å (PDB 6LQA).',
        breaksIf:
          'The nitrogen is quaternised — the drug then cannot cross the membrane to reach the site at all, which is the classic QX-314 experiment, and is why these drugs must be able to exist as a neutral base.',
      },
    },
    {
      id: 'carbinol-hydroxyl',
      label: 'The secondary alcohol bridging the two ring systems',
      roleType: 'PD',
      smarts: '[OX2H][CX4]',
      question: 'Click the –OH on the carbon that joins the aromatic system to the bicyclic cage.',
      hint: 'The only hydroxyl in the molecule, on a saturated carbon between the two ring systems.',
      wrongClickNote: 'That is the carbinol hydroxyl linking the quinoline to the quinuclidine.',
      explanation:
        'It holds the two ring systems at a defined distance and angle, and carries a stereocentre. Quinine and quinidine are diastereomers differing here, and quinidine is the more potent antiarrhythmic while quinine is the antimalarial — the same two fragments, assembled with opposite geometry.',
      whyItMustBeThere:
        'It is the molecule’s hinge, and the clearest natural-product illustration in the module that geometry alone can redirect a drug between two therapeutic areas. In the co-structure its oxygen makes no hydrogen bond to the channel, so its role here is conformational rather than contact-forming.',
      bindingTheory: {
        interactionType: 'steric-mimic',
        partner: 'No measured hydrogen-bond partner — the group fixes the geometry between the cation and the aromatic bulk.',
        theory:
          'In a two-pharmacophore molecule the linker decides whether both parts can reach their subsites at once. When that linker carries a stereocentre, diastereomers become genuinely different drugs, which is why quinine and quinidine diverge despite identical connectivity.',
        breaksIf: 'The alcohol is oxidised to a ketone, flattening the linkage, or the stereocentre inverted — which gives quinine.',
      },
    },
    {
      id: 'quinoline-nitrogen',
      label: 'The quinoline ring system',
      roleType: 'PD',
      smarts: '[nX2]',
      question:
        'Click the nitrogen built into the flat fused aromatic rings — the one that is NOT basic enough to matter.',
      hint: 'Inside the two fused aromatic rings.',
      wrongClickNote: 'That is the quinoline ring nitrogen.',
      explanation:
        'Weakly basic and largely unprotonated at physiological pH, it marks the aromatic half of the molecule. In the structure the quinoline fills the hydrophobic cavity, lying 5.16 Å from the Phe1760 centroid — closer than the quinuclidine cation is, which is the opposite of the usual account.',
      whyItMustBeThere:
        'Flat aromatic bulk is the second half of the class I pharmacophore: a cation alone washes out of the pore, and the aryl system supplies the residence time. Quinidine is also where the class’s worst features come from — it blocks potassium channels and alpha-1 receptors too, giving QT prolongation and hypotension, because a natural product was never designed for selectivity.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The aromatic and aliphatic lining of the Nav1.5 inner cavity — Phe402, Phe1418, Phe1760, Val405, Val1763.',
        theory:
          'Burying a flat aromatic surface in a lipid-facing cavity is cheap, non-specific affinity, which is exactly why class I drugs are promiscuous. The lack of any hydrogen bond in the measured complex is consistent: nothing about this interaction is selective, and selectivity among channels has to come from kinetics rather than from binding chemistry.',
        keyNumber: 'Quinoline N to Phe1760 centroid 5.16 Å; Phe402 and Phe1418 in the lining at 3.54 and 4.05 Å (PDB 6LQA).',
        breaksIf: 'The fused bicycle is cut to a single ring, losing most of the hydrophobic burial.',
      },
    },
    {
      id: 'methoxy-group',
      label: 'The 6′-methoxy group',
      roleType: 'PK',
      smarts: '[CH3][OX2]c',
      question: 'Click the small –OCH₃ on the aromatic ring.',
      hint: 'A methyl attached through an oxygen to the aromatic system.',
      wrongClickNote: 'That is the 6′-methoxy group.',
      explanation:
        'A metabolic soft spot. Quinidine is cleared largely by CYP3A4, and it is itself a potent inhibitor of CYP2D6 — a combination that makes it one of the more interaction-prone drugs in the formulary.',
      whyItMustBeThere:
        'The practical consequence outweighs any binding contribution. Quinidine doubles digoxin concentrations by inhibiting P-glycoprotein, and converts CYP2D6 extensive metabolisers into poor ones, which is why it is used experimentally as a 2D6 probe. For a drug with a narrow margin and a torsades liability, that interaction profile is much of why it fell out of use.',
    },
    {
      id: 'vinyl-group',
      label: 'The vinyl group',
      roleType: 'CORE',
      smarts: '[CX3]=[CH2]',
      question: 'Click the terminal alkene on the bicyclic cage.',
      hint: 'A –CH=CH₂ on the saturated bicycle.',
      wrongClickNote: 'That is the vinyl group of the quinuclidine.',
      explanation:
        'A remnant of the cinchona biosynthesis, contributing a little lipophilicity and no known specific interaction. Reducing it gives dihydroquinidine, a minor component of commercial quinidine preparations that is also active.',
      whyItMustBeThere:
        'Mostly it is a reminder of what kind of molecule this is. Quinidine is bark chemistry pressed into cardiology, not a designed drug — which is the underlying reason the class is so unselective, and why the designed agents in classes Ib and Ic have cleaner profiles even though they are no safer.',
    },
  ],
  relatives: [
    {
      drugKey: 'procainamide',
      name: 'Procainamide',
      smiles: PROCAINAMIDE,
      changedSmarts: '[NX3;H2]c',
      whatChanged:
        'An entirely synthetic molecule: an aminobenzamide with a diethylaminoethyl tail. The ester of procaine has been replaced by an amide, which is the whole design.',
      whatItBuys:
        'A drug that survives in plasma. Procaine, the local anaesthetic it came from, is hydrolysed by plasma esterases within minutes; swapping the ester for an amide gives a half-life long enough for antiarrhythmic use. The cost is the aromatic amine you just clicked: it is N-acetylated at a rate set by acetylator genotype, and the metabolite N-acetylprocainamide is often described as a class III agent. Slow acetylators accumulate the parent; antinuclear antibodies become common with long-term use, and a lupus-like syndrome follows more often in them.',
    },
    {
      drugKey: 'disopyramide',
      name: 'Disopyramide',
      smiles: DISOPYRAMIDE,
      changedSmarts: '[NX3;H2][CX3]=O',
      whatChanged:
        'A primary amide on a quaternary carbon bearing a phenyl and a pyridyl, with a diisopropylaminoethyl tail — same cation-plus-aryl plan, different scaffold.',
      whatItBuys:
        'The strongest negative inotropy and the strongest antimuscarinic action in the class. The anticholinergic effects — dry mouth, urinary retention, constipation, blurred vision — are predictable and often limiting, and the negative inotropy makes it dangerous in heart failure. Its one modern niche turns that liability into a use: hypertrophic obstructive cardiomyopathy, where reducing contractility relieves outflow obstruction.',
    },
    {
      drugKey: 'lidocaine',
      name: 'Lidocaine (the class Ib comparison)',
      smiles: LIDOCAINE,
      changedSmarts: '[NX3;H1][CX3]=O',
      whatChanged:
        'A much smaller molecule — a dimethylanilide with a diethylaminoethyl group — carrying the same cation and aryl pairing with far less bulk.',
      whatItBuys:
        'The kinetic contrast that defines the Vaughan Williams subclasses. Lidocaine binds and unbinds the same site within milliseconds, so block is gone by the next beat at normal rates and only accumulates in fast or depolarised tissue. Quinidine, bulkier, takes seconds. Same site, same pharmacophore, different residence time — and the whole Ia/Ib/Ic division is residence time, not mechanism.',
    },
  ],
  transferCheck: {
    drugKey: 'procainamide',
    name: 'Procainamide',
    smiles: PROCAINAMIDE,
    prompt:
      'Procainamide shares no ring system with quinidine. Click the basic nitrogen that does the same job as quinidine’s quinuclidine.',
    answerSmarts: '[NX3]([CX4])([CX4])[CX4]',
    explanation:
      'The diethylamino nitrogen on the tail. Every class I antiarrhythmic reduces to the same two parts — a protonatable amine and an aromatic system, joined by a short linker — and quinidine’s cinchona cage, lidocaine’s diethylamine and procainamide’s are interchangeable solutions to the same requirement. Notice the nitrogen you were NOT asked to click: the aromatic amine on the ring is not basic enough to carry the charge, and its role is metabolic, being the site of N-acetylation that helps determine who develops drug-induced lupus.',
    hint: 'Two nitrogens plus an amide nitrogen. You want the one bonded to three saturated carbons, not the one on the aromatic ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 6LQA: cryo-EM 3.3 A, human Nav1.5 with quinidine (component QDN). Four of the five quoted values reproduce as ligand-environment pair distances; the fifth, 7.08 A from a quinidine nitrogen (atom N1) to the Phe1760 ring centroid, was recomputed from chain B Phe1760 ring atoms (CG, CD1, CD2, CE1, CE2, CZ) and equals 7.08 A (the other quinidine nitrogen is 5.16 A). Phe1760 is Phe in UniProt Q14524. Which nitrogen is the quinuclidine nitrogen was not re-derived. Earlier note retained: Quinidine distances are measured from PDB 6LQA, a Nav1.5 structure with quinidine (ligand QDN) bound. Ligand atoms were assigned from connectivity in the deposited coordinates: the nitrogen bonded to three saturated carbons is the quinuclidine amine, the nitrogen bonded to two aromatic carbons is the quinoline nitrogen, the terminal oxygen on a saturated carbon is the carbinol, and the bridging oxygen is the methyl ether.',
    'Checked 2026-12-16: VERIFIED by recomputation from 6LQA (chain B quinidine): no ligand N/O to protein N/O pair under 3.6 A; the quinuclidine-side nitrogen (atom N1) to the Phe1760 ring centroid is 7.08 A (the other nitrogen 5.16 A). The state-dependence caveat stands. Earlier note retained: A NOTABLE NEGATIVE RESULT, reported rather than smoothed over: the search for polar contacts under 3.6 Å between quinidine and the channel returns NOTHING, and the protonated quinuclidine nitrogen lies 7.08 Å from the Phe1760 ring centroid — too far for a cation-π interaction. The common teaching that the class I cation stacks on Phe1760 is therefore NOT supported by this structure. An important alternative the lesson does not exclude: 6LQA captures one conformational state, and because these drugs are state-dependent blockers the pose in the open or inactivated channel they actually prefer may differ. Only one structure was examined.',
    'Checked 2026-12-16: VERIFIED by recomputation from 6LQA: the closest Phe1760 atom to quinidine is 3.92 A. Caution: the nearest atom of any residue is Val405 at 2.85 A, which is shorter than a normal non-polar van der Waals contact (about 3.4 A or more); at 3.3 A cryo-EM resolution that suggests a modelling imperfection, so contact distances below about 3 A to non-polar atoms in this entry should not be over-read. Earlier note retained: Phe1760 is named because it appears in the measured pocket lining at 3.92 Å and is the residue the local anaesthetic site is conventionally built around; its functional importance was not verified here.',
    'Checked 2026-12-16: PARTIAL. VERIFIED: serum digoxin roughly doubles on average during therapeutic quinidine (Bigger and Leahey, Drugs 1982, PMID 6751790; and 0.48 to 1.13 ng/mL in Belz 1982, PMID 7075104); quinidine is metabolised by CYP3A4 and inhibits CYP2D6 competitively (NUEDEXTA FDA label, openFDA 2025); quinidine gluconate elimination half-life 6 to 8 h (label, 2018). NOT VERIFIED: that the digoxin rise is due to P-glycoprotein inhibition (PMID 6751790 reports reduced renal clearance of digoxin and often reduced volume of distribution, mechanism not named in the abstract); quinidine\'s potassium-channel and alpha-1 blockade were not re-checked.',
    'Checked 2026-12-15: the procainamide FDA label says antinuclear antibodies and a lupus erythematosus-like syndrome are fairly common after prolonged use, perhaps more often in slow acetylators. A prospective study found positive antideoxyribonucleoprotein antibodies in 55% of 55 long-term patients (J Natl Med Assoc 1983, PMID 6887275), so the lesson no longer quotes "up to a third" for lupus. N-acetylprocainamide as a "pure class III" agent comes from dog data; Sigler and Oliveira 2023 (PMID 36722655) found class IA-like sodium-channel effects in guinea pig muscle, so the lesson now says "often described as".',
    'Checked 2026-12-16: VERIFIED against PubChem: quinidine CID 441074 and quinine CID 3034034 each have 4 defined stereocentres (both C20H24N2O2); the diastereomer relationship at the carbinol centre is standard and not re-derived here. Earlier note retained: That quinine and quinidine are diastereomers differing at the carbinol centre, with divergent therapeutic uses, is standard; the SMILES used here is FLAT and carries none of quinidine’s four stereocentres, so the very difference the lesson describes is invisible in the figure.',
    'The characterisation of Ia/Ib/Ic as a difference in binding kinetics rather than mechanism is the standard Vaughan Williams interpretation and is the lesson’s main conceptual claim; no kinetic data were checked.',
  ],
  alsoSee: ['class_ib_antiarrhythmics', 'class_ic_antiarrhythmics'],
};
