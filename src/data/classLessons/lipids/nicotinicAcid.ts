import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const NIACIN = 'C1=CC(=CN=C1)C(=O)O';
const FENOFIBRIC_ACID = 'CC(C)(C(=O)O)OC1=CC=C(C=C1)C(=O)C2=CC=C(C=C2)Cl';
const ASPIRIN = 'CC(=O)OC1=CC=CC=C1C(=O)O';

export const NICOTINIC_ACID_LESSON: ClassLesson = {
  classId: 'nicotinic_acid',
  title: 'Nicotinic Acid (Niacin)',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'HCAR2 (GPR109A), a Gi-coupled receptor on adipocytes — for the flushing and the antilipolytic effect. Whether that receptor also explains the lipid changes is genuinely unsettled, and this lesson does not pretend otherwise. No co-structure was located, so no residue is named.',
    intendedEffect:
      'Suppress adipocyte lipolysis, so fewer free fatty acids reach the liver and less VLDL is assembled. LDL falls modestly, triglycerides fall substantially, and HDL rises more than with any other oral agent — which is what made niacin interesting for fifty years.',
    problemSolved:
      'Historically, the full range of dyslipidaemia. Now almost nothing: AIM-HIGH and HPS2-THRIVE both failed to show benefit when niacin was added to a statin, and HPS2-THRIVE also found more serious side effects, such as diabetes problems. It remains in the curriculum because its mechanism and its flushing are instructive, and because it is the clearest example in the module of a drug that improves every number and no outcome.',
  },
  prototype: {
    drugKey: 'niacin',
    name: 'Niacin (nicotinic acid)',
    smiles: NIACIN,
    cid: 938,
    pharmacophoreSummary:
      'A pyridine with a carboxylic acid at position 3. Eight heavy atoms — the smallest drug in the project, and also a vitamin. Everything interesting about it follows from the fact that the same molecule is vitamin B3, a receptor agonist, and at a hundred times the vitamin dose a lipid drug.',
  },
  pieces: [
    {
      id: 'carboxylic-acid',
      label: 'The carboxylic acid',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question: 'Click the acid group — essentially half of this molecule.',
      hint: 'The –COOH on the ring.',
      wrongClickNote: 'That is the carboxylic acid at position 3 of the pyridine.',
      explanation:
        'Ionised at physiological pH, the carboxylate is required for HCAR2 agonism. Nicotinamide — the same molecule with the acid converted to an amide — is an equally good vitamin and has no lipid effect and causes no flushing.',
      whyItMustBeThere:
        'That comparison is the whole lesson. Niacin and nicotinamide are interchangeable as vitamin B3 because both are converted to NAD, but only the acid activates the receptor. A student who treats the two as the same drug will not understand why one causes flushing and the other does not, or why only one was ever a lipid agent.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'HCAR2 (GPR109A) on adipocytes and on Langerhans cells. No residue is named.',
        theory:
          'A receptor that evolved to sense a small carboxylate metabolite — beta-hydroxybutyrate is the proposed endogenous ligand for HCAR2 — will read the charge first. Any agonist must therefore be an acid, which immediately explains why the amide analogue is inactive at the receptor while remaining a perfectly good vitamin.',
        breaksIf:
          'The acid is converted to an amide, giving nicotinamide: still a vitamin, no longer a receptor agonist.',
      },
    },
    {
      id: 'pyridine-nitrogen',
      label: 'The pyridine nitrogen',
      roleType: 'PD',
      smarts: '[nX2]',
      question: 'Click the ring nitrogen.',
      hint: 'The single nitrogen inside the aromatic ring.',
      wrongClickNote: 'That is the pyridine nitrogen.',
      explanation:
        'It makes the ring electron-poor and weakly basic, and it is the atom that becomes the business end of NAD — nicotinic acid is incorporated into nicotinamide adenine dinucleotide, where this nitrogen carries the positive charge of NAD⁺.',
      whyItMustBeThere:
        'It is why one molecule has two unrelated pharmacologies. At the 15 mg vitamin dose niacin is a precursor of NAD; at 1.5 to 2 g it saturates that pathway and acts as a receptor agonist. Dose does not merely change the magnitude of the effect here — it changes which mechanism is operating, which is unusual and worth recognising.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Not asserted at the receptor; the nitrogen is discussed for its role in NAD biochemistry.',
        theory:
          'When a vitamin is given at a hundred times its nutritional requirement, the enzymes that normally consume it are saturated and the free molecule reaches concentrations at which lower-affinity targets become relevant. That is a general principle for high-dose vitamin therapy, and niacin is its cleanest illustration.',
        breaksIf: 'The ring nitrogen is removed, giving benzoic acid — neither a vitamin nor an agonist.',
      },
    },
  ],
  relatives: [
    {
      drugKey: 'aspirin',
      name: 'Aspirin (the flushing antidote)',
      smiles: ASPIRIN,
      changedSmarts: '[CH3][CX3](=O)[OX2]c',
      whatChanged: 'A COX inhibitor, unrelated structurally, given alongside rather than instead.',
      whatItBuys:
        'The mechanistic explanation of niacin\u2019s worst tolerability problem. HCAR2 on skin Langerhans cells drives prostaglandin D2 release, which dilates cutaneous vessels — so the flushing is prostaglandin-mediated and aspirin 325 mg half an hour beforehand blunts it. The flush is on-target pharmacology at a different cell type, not an allergy, and the fact that a COX inhibitor fixes it is the proof.',
    },
    {
      drugKey: 'fenofibricacid',
      name: 'Fenofibric acid (the other triglyceride drug)',
      smiles: FENOFIBRIC_ACID,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged:
        'A much larger molecule, but note what it shares: a carboxylic acid, and a mechanism centred on fatty-acid handling.',
      whatItBuys:
        'A comparison of two ways to lower triglycerides. Fibrates increase clearance by activating PPARα; niacin reduces production by cutting the free fatty acid supply to the liver. Both lower triglycerides substantially, both raise HDL, and neither has convincingly reduced cardiovascular events when added to a statin — which is the uncomfortable common ground.',
    },
  ],
  transferCheck: {
    drugKey: 'niacin',
    name: 'Niacin',
    smiles: NIACIN,
    prompt:
      'Nicotinamide is the same molecule with one change and has no lipid effect at all. Click the group that would have to change.',
    answerSmarts: '[CX3](=O)[OX2H]',
    explanation:
      'The carboxylic acid. Convert it to a primary amide and you have nicotinamide: still vitamin B3, still a precursor of NAD, and completely inactive at HCAR2 — no flushing, no antilipolytic effect, no lipid changes. The receptor reads the carboxylate, and the vitamin pathway does not care. One functional group separates a vitamin supplement from a lipid-modifying drug built on the same eight-atom scaffold, and it is the most economical demonstration of a pharmacophore anywhere in this project.',
    hint: 'The –COOH group. The ring nitrogen is needed for the vitamin function, not for the receptor.',
  },
  flaggedClaims: [
    'Checked 2026-12-15: human HCA2 (HCAR2) with niacin has been solved (PDB 8H2G; the receptor has dozens of entries). The earlier statement that none was located was wrong. The lesson names no residue.',
    'That HCAR2 (GPR109A) mediates the antilipolytic effect and the flushing is standard pharmacology, but whether receptor-mediated antilipolysis fully explains the LIPID changes is genuinely contested — the lesson says so rather than asserting the mechanism.',
    'Beta-hydroxybutyrate as the proposed endogenous HCAR2 ligand is stated as a proposal, not a fact.',
    'That nicotinamide is inactive at the receptor while remaining an effective vitamin is standard teaching and is the lesson\u2019s central comparison; it was not verified against binding data.',
    'Checked 2026-12-16: OPEN. Searched openFDA for generic name niacin (returned only multivitamin-with-fluoride labels) and brand NIASPAN (HTTP 404); no niacin prescribing label was retrievable, so the 15 mg vitamin dose, the 1.5-2 g lipid dose and the aspirin 325 mg pretreatment are unverified.',
    'The prostaglandin D2 mechanism of niacin flushing via Langerhans cells is standard teaching, supported clinically by the efficacy of COX inhibition.',
    'Checked 2026-12-16: PARTIAL, with a CORRECTION, from primary abstracts. AIM-HIGH (N Engl J Med 2011, PMID 22085343): 3414 patients on statin therapy; stopped at about 3 years for lack of efficacy; primary endpoint 16.4% niacin vs 16.2% placebo (HR 1.02) despite HDL up and triglycerides and LDL down. HPS2-THRIVE (N Engl J Med 2014, PMID 25014686): niacin-laropiprant lowered LDL by 10 mg/dL and raised HDL by 6 mg/dL but had no significant effect on major vascular events (13.2% vs 13.7%, rate ratio 0.96), with more serious diabetes-control problems (+3.7 points), new diabetes diagnoses (+1.3 points) and gastrointestinal serious adverse events. So \'harm\' is a harm signal in side effects, not in vascular events; the lesson now says that. Note HPS2-THRIVE used niacin combined with laropiprant.',
    'Checked 2026-12-16: VERIFIED that all 3 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: Neither structure has a stereocentre, so the flat depiction loses nothing here.',
  ],
  alsoSee: ['fibrates', 'statins'],
};
