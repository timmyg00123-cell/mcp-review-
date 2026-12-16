import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const HYDROCHLOROTHIAZIDE = 'C1NC2=CC(=C(C=C2S(=O)(=O)N1)S(=O)(=O)N)Cl';
const CHLOROTHIAZIDE = 'C1=C2C(=CC(=C1Cl)S(=O)(=O)N)S(=O)(=O)N=CN2';
const CHLORTHALIDONE = 'C1=CC=C2C(=C1)C(=O)NC2(C3=CC(=C(C=C3)Cl)S(=O)(=O)N)O';
const INDAPAMIDE = 'CC1CC2=CC=CC=C2N1NC(=O)C3=CC(=C(C=C3)Cl)S(=O)(=O)N';
const METOLAZONE = 'CC1NC2=CC(=C(C=C2C(=O)N1C3=CC=CC=C3C)S(=O)(=O)N)Cl';

export const THIAZIDE_DIURETICS_LESSON: ClassLesson = {
  classId: 'thiazide_diuretics',
  title: 'Thiazide & Thiazide-like Diuretics',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The sodium–chloride cotransporter NCC (SLC12A3, UniProt P55017) in the apical membrane of the distal convoluted tubule — the transporter that recovers the last few per cent of filtered sodium, and the one whose loss causes Gitelman syndrome.',
    intendedEffect:
      'Block NaCl reabsorption in the distal tubule, so sodium and chloride, and the water with them, are lost. The diuresis is modest because only about 5 per cent of filtered sodium passes this way. The sustained fall in blood pressure is larger than the diuresis explains and develops over weeks, by a vasodilatory mechanism still not fully accounted for.',
    problemSolved:
      'First-line hypertension, for which the evidence base is as strong as any in medicine, and the paradoxical treatment of nephrogenic diabetes insipidus. The predictable costs follow from the site of action: potassium and magnesium are lost, calcium is retained — useful in osteoporosis and stone disease — and uric acid and glucose rise.',
  },
  prototype: {
    drugKey: 'hydrochlorothiazide',
    name: 'Hydrochlorothiazide',
    smiles: HYDROCHLOROTHIAZIDE,
    cid: 3639,
    pharmacophoreSummary:
      'A benzene ring carrying a chlorine and two sulfonamide groups — one free, one closed into a ring to make the benzothiadiazine. The free sulfamoyl is the business end. Everything called "thiazide-like" keeps that group and abandons the ring entirely.',
  },
  pieces: [
    {
      id: 'free-sulfamoyl',
      label: 'The free sulfamoyl group (the one that must stay free)',
      roleType: 'PD',
      smarts: '[SX4](=O)(=O)[NX3;H2]',
      question:
        'Two sulfonyl groups sit on this ring. Click the one whose nitrogen carries two hydrogens and belongs to no ring.',
      hint: 'An –SO₂NH₂ hanging off the benzene ring, not the –SO₂– built into the second ring.',
      wrongClickNote: 'That is the free sulfamoyl group, the essential pharmacophore of the whole class.',
      explanation:
        'In an NCC structure solved with polythiazide bound, this nitrogen hydrogen-bonds an asparagine at 2.88 Å — in both copies of the transporter — and its sulfonyl oxygens reach a backbone nitrogen at 2.82 Å and the same asparagine at 3.01 Å.',
      whyItMustBeThere:
        'It is the one group no member of the class can do without. Chlorthalidone, indapamide and metolazone throw away the thiadiazine ring that gives thiazides their name and keep this; none of them is a thiazide in the chemical sense, and all of them work. If you learn one fact about this class, learn that the free sulfamoyl plus an aryl chloride is the pharmacophore and the ring is optional.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner:
          'An asparagine in the NCC substrate pathway (Asn227, in the human numbering used by PDB 8FHO), with a backbone amide taking the sulfonyl oxygens.',
        theory:
          'A sulfonamide gives a tetrahedral centre carrying two hydrogen-bond-accepting oxygens and a donating NH₂ in a compact, rigid arrangement — rather like a chloride ion with handles. In a transporter whose job is to move Na⁺ and Cl⁻, that is an efficient way to occupy the anion pathway and be recognised by the residues that normally handle the ion.',
        keyNumber: 'Sulfamoyl N to Asn227 OD1 2.88 Å; sulfonyl O to Ala356 backbone N 2.82 Å (PDB 8FHO, human NCC with polythiazide, copy A).',
        breaksIf:
          'The sulfamoyl nitrogen is substituted or the group removed — activity is lost. It is also why sulfonamide cross-reactivity gets raised, though the clinical relevance of that for non-antibiotic sulfonamides is doubtful.',
      },
    },
    {
      id: 'ring-sulfonamide',
      label: 'The ring sulfonyl (the half that is optional)',
      roleType: 'PD',
      smarts: '[SX4](=O)(=O)[NX3;H1][CX4]',
      question:
        'Click the other sulfonyl — the one built into the second ring, with its nitrogen joined to a CH₂.',
      hint: 'The –SO₂– inside the six-membered ring fused to the benzene.',
      wrongClickNote: 'That is the ring sulfonyl of the benzothiadiazine system.',
      explanation:
        'Its oxygens reach a histidine at 2.98 Å and the adjacent ring N–H a threonine at 2.66 Å in the polythiazide structure, so it does contribute real contacts — but every thiazide-like drug replaces this ring with something else and still works.',
      whyItMustBeThere:
        'Strictly it need not, and that is the point worth taking away. This group adds affinity and the 3,4-dihydro ring adds roughly tenfold potency over chlorothiazide, but it is a refinement rather than a requirement. The class name describes the first molecules found, not the pharmacophore — which is why the most prescribed drug in the group, chlorthalidone, is not a thiazide at all.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'A histidine and a threonine lining the NCC pathway (His234 and Thr352, human numbering as used in PDB 8FHO).',
        theory:
          'Secondary contacts in a transporter pathway are often made by whatever the ligand happens to present there, which is why they can be swapped for quite different chemistry. A contact that several unrelated scaffolds can satisfy is a contact you can redesign around; one that only a single group satisfies is not.',
        keyNumber: 'Ring sulfonyl O to His234 NE2 2.98 Å; ring N–H to Thr352 OG1 3.01 Å (PDB 8FHO, copy A).',
        breaksIf:
          'The ring is opened — which is exactly what chlorthalidone, indapamide and metolazone do, with no loss of clinical effect.',
      },
    },
    {
      id: 'aryl-chloride',
      label: 'The aryl chloride',
      roleType: 'PD',
      smarts: '[Cl]c',
      question:
        'One halogen sits on the benzene ring in every drug in this class. Click it.',
      hint: 'The single chlorine on the aromatic ring.',
      wrongClickNote: 'That is the aryl chloride.',
      explanation:
        'It fills a lipophilic part of the pathway and tunes the electronics of the ring, raising the acidity of the sulfonamide so more of it is ionised at physiological pH. It is conserved as rigorously as the sulfamoyl.',
      whyItMustBeThere:
        'Two groups are conserved across every member of this class — the free sulfamoyl and this chlorine — and conservation across a series where everything else changes is the best evidence available that a group is doing essential work. Removing the chlorine costs most of the potency.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'A lipophilic region of the NCC substrate pathway; in 8FHO a methionine (Met233) sits near polythiazide’s trifluoromethyl group in one of the two copies (2.5 Å) but 4.6 Å away in the other.',
        theory:
          'A halogen on an aromatic ring does two jobs at once — it fills space and it withdraws electron density from substituents around the ring. For an acidic sulfonamide, that second effect shifts the ionisation toward the charged form the transporter pathway recognises.',
        breaksIf: 'The chlorine is removed, or replaced by an electron-donating group.',
      },
    },
  ],
  relatives: [
    {
      drugKey: 'chlorothiazide',
      name: 'Chlorothiazide (the original)',
      smiles: CHLOROTHIAZIDE,
      changedSmarts: '[NX2]=[CX3]',
      whatChanged: 'The thiadiazine ring is unsaturated — no 3,4-dihydro — so the ring carries a C=N.',
      whatItBuys:
        'Historical interest and a potency comparison. Saturating that one bond to give hydrochlorothiazide raises potency roughly tenfold and improves absorption, which is why nobody prescribes the parent any more. It is the cleanest demonstration that the ring is a tunable refinement rather than the pharmacophore.',
    },
    {
      drugKey: 'chlorthalidone',
      name: 'Chlorthalidone (not a thiazide)',
      smiles: CHLORTHALIDONE,
      changedSmarts: '[OX2H][CX4]',
      whatChanged:
        'The thiadiazine ring is gone entirely, replaced by a phthalimidine bearing a tertiary alcohol. Only the sulfamoyl and the aryl chloride survive.',
      whatItBuys:
        'The longest duration in the class — a half-life of 40 to 60 hours against hydrochlorothiazide’s 6 to 15 — and, in the outcome trials, better blood-pressure control and arguably better cardiovascular protection per milligram. It concentrates in red cells, which is part of why it lasts. The trade is more hypokalaemia.',
    },
    {
      drugKey: 'indapamide',
      name: 'Indapamide',
      smiles: INDAPAMIDE,
      changedSmarts: '[NX3;H1][CX3]=O',
      whatChanged:
        'The ring is replaced by an open amide linking the sulfamoyl-bearing benzene to a methylindoline.',
      whatItBuys:
        'More vasodilatation for less diuresis. At low dose it lowers blood pressure with little measurable natriuresis, which supports the idea that the antihypertensive effect of this class is not simply volume depletion. It is also the member with least adverse effect on glucose and lipids.',
    },
    {
      drugKey: 'metolazone',
      name: 'Metolazone',
      smiles: METOLAZONE,
      changedSmarts: '[NX3;H1]c',
      whatChanged:
        'A quinazolinone in place of the thiadiazine, with the sulfamoyl and chlorine kept in their usual positions.',
      whatItBuys:
        'The one thiazide-like drug that still works when the glomerular filtration rate is low, and it acts partly on the proximal tubule as well. Added to a loop diuretic it produces sequential nephron blockade and a diuresis far larger than either drug alone — powerful, and the standard way to provoke dangerous electrolyte loss if unmonitored.',
    },
  ],
  transferCheck: {
    drugKey: 'chlorthalidone',
    name: 'Chlorthalidone',
    smiles: CHLORTHALIDONE,
    prompt:
      'This drug contains no thiazide ring and no sulfur-nitrogen ring of any kind, yet it is used interchangeably with hydrochlorothiazide. Click the group that makes that possible.',
    answerSmarts: '[SX4](=O)(=O)[NX3;H2]',
    explanation:
      'The free sulfamoyl. Set the two molecules side by side and only two features survive: this group and the aryl chlorine. The benzothiadiazine ring that named the class is absent, and the drug is if anything the more effective antihypertensive. That is the general lesson about drug-class names — they record which molecule was found first, not which atoms do the work, and a student who learns the ring instead of the sulfonamide will fail to recognise half the class.',
    hint: 'An –SO₂NH₂ on the benzene ring. Ignore the tertiary alcohol and the five-membered lactam.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: CORRECTED from RCSB metadata and the deposited coordinates. PDB 8FHO is titled \'Cryo-EM structure of human NCC (class 1)\', 2.95 A, with polythiazide (component XZF), sodium and ATP. Its single polymer entity is a chimera: the first stretch (about 117 residues) comes from zebrafish (Danio rerio) SLC12A2 and the rest aligns to human SLC12A3 (UniProt P55017; entity residues 202-1092 align to P55017 residues 131-1021); the deposition also carries a mutation labelled E240A. The earlier note that the structure is zebrafish NCC and that its numbers do not transfer to human was wrong: the author residue numbers in the binding pocket equal UniProt P55017 numbering, and the residue letters match the human sequence (Asn227, His234, Met233, Thr352, Ala356 all confirmed against P55017). Distances re-measured from the mmCIF in both ligand copies (chains A and B). Copy A: sulfamoyl N to Asn227 OD1 2.88 A; sulfonyl O to Ala356 N 2.82 A; sulfonyl O to His234 NE2 2.98 A; ring N-H (the nitrogen bonded to two ring carbons) to Thr352 OG1 3.01 A; Met233 sulfur to the nearest CF3 fluorine 4.55 A. Copy B: Asn227 OD1 2.88 A; Ala356 N 3.15 A; Thr352 OG1 2.66 A; Met233 S to F 2.53 A. So the two copies disagree on three of five contacts at this resolution; the lesson now quotes copy A, and describes the methionine contact as present in one copy only (a 2.53 A S...F distance is also shorter than a normal van der Waals contact and is not strong evidence). Ligand atoms assigned from connectivity as before.',
    'The attribution of specific contacts to the free sulfamoyl versus the ring sulfonyl rests on those connectivity assignments; polythiazide carries three sulfurs, so distinguishing the free sulfamoyl, the ring sulfonyl and the thioether was necessary and was done by bond pattern.',
    'That the aryl chlorine raises sulfonamide acidity, and that this favours the ionised form the pathway recognises, is standard reasoning and was not verified by pKa measurement here.',
    'Checked 2026-12-16: PARTIAL against FDA labels (openFDA). VERIFIED: chlorthalidone label gives a mean half-life of 40 h after 50-200 mg (elimination half-life 53 h at 50 mg, 60 h at 100 mg), and attributes its long action to greater affinity for erythrocyte carbonic anhydrase (red-cell accumulation); hydrochlorothiazide plasma half-life observed 5.6 to 14.8 h in the lisinopril/hydrochlorothiazide label (about 10 h elimination in the olmesartan/hydrochlorothiazide label), consistent with 6-15 h. NOT FOUND: the roughly tenfold potency of hydrochlorothiazide over chlorothiazide in any label text retrieved; it remains an unsourced teaching figure.',
    'The claim that chlorthalidone gives better cardiovascular protection per milligram is contested in the literature; the lesson hedges it deliberately.',
    'The vasodilatory component of the antihypertensive effect, and indapamide’s unusually large share of it, is standard teaching without an agreed mechanism; no mechanism is asserted.',
    'Metolazone’s retained efficacy at low GFR and its proximal-tubule action are standard teaching, stated without a cited source.',
    'That thiazides cause calcium retention and magnesium loss, and raise urate and glucose, is standard; no figures are given because none were verified.',
  ],
  alsoSee: ['loop_diuretics', 'carbonic_anhydrase_inhibitors'],
};
