import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const GEMFIBROZIL = 'CC1=CC(=C(C=C1)C)OCCCC(C)(C)C(=O)O';
const FENOFIBRATE = 'CC(C)OC(=O)C(C)(C)OC1=CC=C(C=C1)C(=O)C2=CC=C(C=C2)Cl';
const FENOFIBRIC_ACID = 'CC(C)(C(=O)O)OC1=CC=C(C=C1)C(=O)C2=CC=C(C=C2)Cl';
const BEMPEDOIC_ACID = 'CC(C)(CCCCCC(CCCCCC(C)(C)C(=O)O)O)C(=O)O';

export const FIBRATES_LESSON: ClassLesson = {
  classId: 'fibrates',
  title: 'Fibrates (PPARα Agonists)',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Peroxisome proliferator-activated receptor alpha (PPARα, UniProt Q07869), a nuclear receptor that heterodimerises with RXR. This lesson names no residue; PPARα has a famously large, Y-shaped ligand pocket that accommodates fatty acids, which is the clue to how these drugs are shaped.',
    intendedEffect:
      'Switch on the fatty-acid oxidation programme. PPARα activation raises lipoprotein lipase and lowers apolipoprotein C-III, so triglyceride-rich lipoproteins are cleared faster; it also raises apoA-I and apoA-II, which raises HDL. Triglycerides fall by roughly a quarter to a half or more depending on the starting level, far more than any statin achieves.',
    problemSolved:
      'Severe hypertriglyceridaemia, where the aim is preventing pancreatitis rather than preventing atherosclerosis. Cardiovascular outcome benefit has been hard to demonstrate except in patients with high triglycerides and low HDL, which is why fibrates are a second-line lipid drug despite doing something statins cannot.',
  },
  prototype: {
    drugKey: 'gemfibrozil',
    name: 'Gemfibrozil',
    smiles: GEMFIBROZIL,
    cid: 3463,
    pharmacophoreSummary:
      'A carboxylic acid on a gem-dimethyl carbon, joined by a three-carbon chain and an ether to a dimethylphenyl ring. Read it as a branched fatty acid: an acid head, a hydrocarbon body, and a blocked alpha carbon. That is the whole design.',
  },
  pieces: [
    {
      id: 'carboxylic-acid',
      label: 'The carboxylic acid (the fatty-acid head)',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question:
        'PPARα evolved to sense fatty acids. Click the group that makes this molecule look like one.',
      hint: 'The –COOH at the end of the chain.',
      wrongClickNote: 'That is the carboxylic acid — the fatty-acid head group.',
      explanation:
        'Ionised at physiological pH, it occupies the polar arm of PPARα’s Y-shaped pocket where a fatty acid carboxylate would sit, hydrogen-bonding the conserved tyrosine and histidine network that stabilises the active conformation of helix 12.',
      whyItMustBeThere:
        'Every fibrate is an acid, and the two that are marketed as esters — fenofibrate and clofibrate — are prodrugs hydrolysed to the acid before they work. It is also the source of the class’s interactions: as an acid it is glucuronidated, and gemfibrozil glucuronide inhibits OATP1B1 and CYP2C8, which is why gemfibrozil plus a statin causes rhabdomyolysis far more often than fenofibrate plus a statin does.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner:
          'The polar arm of the PPARα ligand-binding pocket. No residue is named here.',
        theory:
          'A nuclear receptor that senses metabolites will recognise the metabolite’s charged head group, so any synthetic agonist keeps that group and varies everything else. The pocket here is unusually large and Y-shaped, which is why fibrates can be structurally loose and still work — and why they are weak, non-selective agonists rather than tight binders.',
        breaksIf:
          'The acid is esterified — which is how fenofibrate is supplied, making it a prodrug rather than an inactive analogue.',
      },
    },
    {
      id: 'gem-dimethyl',
      label: 'The gem-dimethyl group (the metabolic block)',
      roleType: 'PD',
      smarts: '[CH3][CX4]([CH3])([CX3])',
      question:
        'Two methyl groups sit on the carbon next to the acid. Click them, and ask what a fatty acid does at that position that this molecule must not.',
      hint: 'Two methyls on the carbon directly attached to the –COOH.',
      wrongClickNote: 'Those are the gem-dimethyl groups alpha to the carboxylic acid.',
      explanation:
        'A fatty acid is degraded by beta-oxidation, which requires hydrogens on the alpha and beta carbons. Putting two methyls on the alpha carbon removes them, so the molecule cannot enter the pathway it is designed to activate.',
      whyItMustBeThere:
        'It is the defining trick of the class and the reason every fibrate has it. Build a fatty-acid mimic without blocking the alpha carbon and the body simply burns it. The quaternary centre is also what makes these molecules branched rather than linear, which suits the Y-shaped pocket.',
      bindingTheory: {
        interactionType: 'steric-mimic',
        partner: 'Not a specific contact — the group blocks metabolism and shapes the molecule.',
        theory:
          'When a drug imitates a metabolite, the first problem is that it will be metabolised like one. Blocking the degradation pathway with substituents the enzymes cannot process is the standard solution, and gem-dimethylation alpha to a carboxylic acid is the classic example.',
        breaksIf:
          'Either methyl is removed, restoring beta-oxidation and destroying the drug before it can act.',
      },
    },
    {
      id: 'aryl-ether',
      label: 'The aryl ether linkage',
      roleType: 'PD',
      smarts: 'c[OX2][CH2]',
      question: 'Click the oxygen joining the chain to the aromatic ring.',
      hint: 'An oxygen with an aromatic carbon on one side and a CH₂ on the other.',
      wrongClickNote: 'That is the aryl ether linking the acid chain to the ring.',
      explanation:
        'A hydrolysis-resistant connector that places the aromatic group at a fixed distance from the acid head, filling the hydrophobic arms of the pocket as a fatty acid’s tail would.',
      whyItMustBeThere:
        'Every fibrate is an aryloxy-isobutyric acid or close variant — the ether is as conserved as the gem-dimethyl. Note that gemfibrozil separates the ether from the quaternary carbon by three methylenes while fenofibrate attaches them directly; both work, because the pocket is tolerant.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The hydrophobic arms of the PPARα pocket; no residue asserted.',
        theory:
          'An ether is the cheapest rigid, metabolically stable link between a polar head and a lipophilic tail. Its oxygen also contributes a weak acceptor, which costs nothing.',
        breaksIf: 'Replaced by an ester, which would be hydrolysed, or by a carbon, which loses the conformational preference.',
      },
    },
    {
      id: 'ring-methyls',
      label: 'The 2,5-dimethylphenyl group',
      roleType: 'PK',
      smarts: '[CH3]c',
      question: 'Click the two methyls on the aromatic ring.',
      hint: 'Methyl groups attached directly to the benzene ring.',
      wrongClickNote: 'Those are the ring methyl groups of the dimethylphenoxy group.',
      explanation:
        'Lipophilic bulk filling a hydrophobic arm, and sites of oxidative metabolism — gemfibrozil is cleared partly by oxidation of these methyls and partly by glucuronidation of the acid.',
      whyItMustBeThere:
        'This is the position where fenofibrate differs most, carrying a 4-chlorobenzoyl group instead of two methyls. That larger, more lipophilic tail gives a longer half-life and, importantly, a different metabolic fate: fenofibrate does not produce the glucuronide that inhibits OATP1B1 and CYP2C8, which is why it is the fibrate of choice when a statin is also needed.',
    },
  ],
  relatives: [
    {
      drugKey: 'fenofibrate',
      name: 'Fenofibrate (an ester prodrug)',
      smiles: FENOFIBRATE,
      changedSmarts: '[CX3](=O)[OX2][CX4H1]([CH3])[CH3]',
      whatChanged:
        'The acid is capped as an isopropyl ester, the ether attaches directly to the quaternary carbon, and the ring carries a 4-chlorobenzoyl group.',
      whatItBuys:
        'Better absorption of a very lipophilic molecule, and a safer combination with statins. Esterases release fenofibric acid rapidly, so the prodrug status is a formulation device rather than a pharmacological one. The important practical difference is metabolic: unlike gemfibrozil it does not inhibit OATP1B1 or CYP2C8, so the myopathy risk when added to a statin is much lower.',
    },
    {
      drugKey: 'fenofibricacid',
      name: 'Fenofibric acid (the active form)',
      smiles: FENOFIBRIC_ACID,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged: 'Fenofibrate after esterase hydrolysis — the free acid, which is the species that acts.',
      whatItBuys:
        'Confirmation that the acid is the pharmacophore. It is also marketed in its own right, which removes the hydrolysis step and the food-dependent absorption of the ester. Set the two side by side and the only difference is three carbons of isopropyl, yet one is inactive until the gut and liver act on it.',
    },
    {
      drugKey: 'bempedoicacid',
      name: 'Bempedoic acid (the same alpha-carbon trick)',
      smiles: BEMPEDOIC_ACID,
      changedSmarts: '[CH3][CX4]([CH3])([CX4])[CX3]',
      whatChanged:
        'A different target entirely — ATP-citrate lyase — but look at the ends: two carboxylic acids, each on a gem-dimethyl carbon.',
      whatItBuys:
        'A demonstration that the gem-dimethyl block is a general strategy rather than a fibrate quirk. Bempedoic acid is also a fatty-acid-like molecule that must survive beta-oxidation, and it solves the problem the same way at both ends. Recognising the motif tells you something about a molecule even when the target is unrelated.',
    },
  ],
  transferCheck: {
    drugKey: 'fenofibrate',
    name: 'Fenofibrate',
    smiles: FENOFIBRATE,
    prompt:
      'Fenofibrate is inactive as drawn. Click the group that has to be removed before it can activate PPARα.',
    answerSmarts: '[CX3](=O)[OX2][CX4H1]([CH3])[CH3]',
    explanation:
      'The isopropyl ester. PPARα recognises a fatty-acid carboxylate, and an ester cannot ionise or make that contact, so esterases must release fenofibric acid first. Notice what was NOT changed: the gem-dimethyl alpha carbon is still there, because without it the liberated acid would simply be beta-oxidised. The class needs an acid to bind and a blocked alpha carbon to survive, and fenofibrate masks the first temporarily while keeping the second permanently.',
    hint: 'A C=O joined to an oxygen that carries a branched three-carbon group.',
  },
  flaggedClaims: [
    'Checked 2026-12-15: PPARalpha ligand-binding domain structures with fenofibric acid exist (PDB 6LX4, 7BQ0). The earlier statement that a search returned nothing was wrong. None was used, so the lesson names no residue.',
    'The description of the PPARα pocket as large and Y-shaped, with a conserved tyrosine and histidine network stabilising helix 12, is standard nuclear-receptor pharmacology stated without a cited source and without residue numbers.',
    'Checked 2026-12-15: the fenofibrate label confirms activation of lipoprotein lipase and reduced apoprotein C-III. It reports triglyceride falls of 23.5% to 35.9% in hypercholesterolaemic and mixed cohorts and 46.2% to 54.5% at baseline triglycerides of 350 to 1500 mg/dL, so the lesson now says roughly a quarter to a half or more. The apoA-I and apoA-II rise was not checked.',
    'That gem-dimethylation blocks beta-oxidation is standard metabolic reasoning, consistent with the structure but not independently verified here.',
    'Checked 2026-12-16: PARTIAL. The gemfibrozil FDA label (openFDA, 2021) says about 70% of a dose is excreted in urine mostly as the glucuronide conjugate, that concomitant gemfibrozil and simvastatin is contraindicated, and that combination with HMG-CoA reductase inhibitors raises the risk of rhabdomyolysis, markedly raised CK and myoglobinuria. The OATP1B1 and CYP2C8 inhibition by gemfibrozil glucuronide is not in the label text retrieved, and the fenofibrate comparison was not checked. Earlier note retained: The gemfibrozil-versus-fenofibrate myopathy difference, attributed to gemfibrozil glucuronide inhibiting OATP1B1 and CYP2C8, is standard teaching and clinically important; it was not verified against primary literature.',
    'Checked 2026-12-15: FIELD found no significant reduction in the primary end point of coronary events (HR 0.89, p=0.16; Keech 2005, PMID 16310551), and ACCORD Lipid showed a possible benefit only in the high-triglyceride, low-HDL subgroup (PMID 20228404).',
    'Clofibrate is mentioned as an ester prodrug but is not in this module’s drug list.',
    'Bempedoic acid is included as a relative to make a structural point about the gem-dimethyl motif; its own target and prodrug requirement are covered in the ACL inhibitor lesson.',
  ],
  alsoSee: ['statins', 'acl_inhibitors'],
};
