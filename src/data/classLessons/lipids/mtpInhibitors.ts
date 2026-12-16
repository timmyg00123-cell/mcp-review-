import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const LOMITAPIDE =
  'C1CN(CCC1NC(=O)C2=CC=CC=C2C3=CC=C(C=C3)C(F)(F)F)CCCCC4(C5=CC=CC=C5C6=CC=CC=C64)C(=O)NCC(F)(F)F';
const ATORVASTATIN =
  'CC(C)C1=C(C(=C(N1CCC(CC(CC(=O)O)O)O)C2=CC=C(C=C2)F)C3=CC=CC=C3)C(=O)NC4=CC=CC=C4';
const EZETIMIBE =
  'C1=CC(=CC=C1C2C(C(=O)N2C3=CC=C(C=C3)F)CCC(C4=CC=C(C=C4)F)O)O';

export const MTP_INHIBITORS_LESSON: ClassLesson = {
  classId: 'mtp_inhibitors',
  title: 'MTP Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Microsomal triglyceride transfer protein, inside the endoplasmic reticulum of hepatocytes and enterocytes. MTP loads lipid onto apolipoprotein B as it is being made; without it, apoB cannot be lipidated and is degraded. No lomitapide co-structure was located, so no residue is named.',
    intendedEffect:
      'Prevent assembly of apoB-containing lipoproteins at source. VLDL cannot be secreted by the liver and chylomicrons cannot be assembled by the gut, so LDL falls by around 40 per cent — and does so without needing any LDL receptor, which is the entire point.',
    problemSolved:
      'Homozygous familial hypercholesterolaemia. These patients have little or no functional LDL receptor, so statins, ezetimibe and PCSK9 inhibitors — all of which work by up-regulating or sparing that receptor — have limited effect. Blocking production rather than enhancing clearance is the only mechanism left, and lomitapide is the oral drug that does it.',
  },
  prototype: {
    drugKey: 'lomitapide',
    name: 'Lomitapide',
    smiles: LOMITAPIDE,
    cid: 9853053,
    pharmacophoreSummary:
      'A very large, very lipophilic molecule: a fluorene bearing a trifluoroethylamide, a four-carbon chain to a piperidine, and a biphenyl amide carrying a trifluoromethyl. Two trifluoro groups, three aromatic ring systems, and not a single ionisable acid.',
  },
  pieces: [
    {
      id: 'trifluoromethyl-groups',
      label: 'The two trifluoro groups',
      roleType: 'PD',
      smarts: '[F][CX4]([F])([F])',
      question:
        'Click the fluorinated groups. There are two, at opposite ends, and between them they carry six fluorines.',
      hint: 'Carbons bearing three fluorines each — one on an aromatic ring, one on a CH₂ next to an amide.',
      wrongClickNote: 'Those are the trifluoromethyl and trifluoroethyl groups.',
      explanation:
        'Fluorine raises lipophilicity sharply and blocks oxidative metabolism at the positions it occupies. MTP handles lipid in a hydrophobic cavity, so a ligand for it has to be greasy enough to belong there.',
      whyItMustBeThere:
        'The target dictates the chemistry, and the chemistry dictates the toxicity. A drug lipophilic enough to compete in a lipid-transfer cavity accumulates in the liver, and hepatic steatosis and transaminase elevation are the predictable result — lomitapide carries a boxed warning for them and is available only through a restricted programme. The adverse effect is not separable from the mechanism.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner:
          'The lipid-binding cavity of microsomal triglyceride transfer protein. No residue is named: no lomitapide co-structure was located.',
        theory:
          'Inhibiting a lipid-transfer protein means competing with lipid, so the inhibitor must be at least as lipophilic as the cargo. That constraint is unusually punishing: it forces high molecular weight and high logP, which in turn force hepatic accumulation. Some targets cannot be addressed by a drug-like molecule, and this is close to one of them.',
        breaksIf:
          'The fluorines are replaced by hydrogen, lowering lipophilicity and metabolic stability together.',
      },
    },
    {
      id: 'piperidine-nitrogen',
      label: 'The piperidine nitrogen (the only basic centre)',
      roleType: 'PD',
      smarts: '[NX3]([CX4])([CX4])[CX4]',
      question:
        'In a molecule of thirty-nine carbons there is exactly one basic nitrogen. Click it.',
      hint: 'A nitrogen bonded to three saturated carbons, inside the six-membered ring.',
      wrongClickNote: 'That is the piperidine nitrogen.',
      explanation:
        'The piperidine joins the fluorene-bearing chain to the biphenyl amide and provides the molecule’s only ionisable group. It is what makes lomitapide a cationic amphiphile rather than a pure lipid.',
      whyItMustBeThere:
        'It is the one concession to drug-likeness in an otherwise lipid-like molecule, giving enough solubility for an oral formulation. It is also part of the problem: a basic centre on a highly lipophilic scaffold produces the classic cationic amphiphile, which is trapped in lysosomes and associated with phospholipidosis — the same physicochemical pattern that drives amiodarone’s tissue accumulation.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'Not asserted — no co-structure.',
        theory:
          'Adding a single basic nitrogen to a very lipophilic scaffold is the standard way to make it formulable. The predictable cost is lysosomal trapping, so the same modification that makes the drug administrable makes it accumulate.',
        breaksIf: 'The nitrogen is acylated, giving a molecule too insoluble to administer.',
      },
    },
    {
      id: 'amide-linkages',
      label: 'The two amide linkages',
      roleType: 'PD',
      smarts: '[NX3;H1]([CX3]=O)[CX4]',
      question: 'Click the amide groups that join the three ring systems together.',
      hint: 'C=O groups with an N–H, linking the rings to the central scaffold.',
      wrongClickNote: 'Those are the amide linkages.',
      explanation:
        'Rigid, planar, hydrolysis-resistant connectors holding the fluorene, the piperidine and the biphenyl at fixed angles. They are also the molecule’s only hydrogen-bond donors.',
      whyItMustBeThere:
        'In a molecule this large the geometry has to be controlled or nothing reaches its subsite. The amides are also where almost all the remaining polarity lives — which is why, despite them, lomitapide still has a logP high enough to cause the hepatic accumulation the label warns about.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Not asserted — no co-structure.',
        theory:
          'An amide between two bulky groups buys rotational restriction cheaply and contributes a donor and an acceptor. In large lipophilic inhibitors they are usually the only polar features, so they carry both the geometry and whatever solubility the molecule has.',
        breaksIf: 'The amides are N-methylated, freeing the rotation and losing the donors.',
      },
    },
    {
      id: 'fluorene-core',
      label: 'The fluorene core',
      roleType: 'CORE',
      smarts: 'c1ccc2c(c1)-c1ccccc1C2',
      question: 'Click the large tricyclic aromatic system.',
      hint: 'Two benzene rings joined by a CH₂ bridge into a rigid three-ring system.',
      wrongClickNote: 'That is the fluorene core.',
      explanation:
        'A flat, rigid, highly lipophilic tricyclic. The quaternary carbon of its CH₂ bridge carries both the trifluoroethylamide and the chain to the piperidine, so the fluorene is the junction of the whole molecule.',
      whyItMustBeThere:
        'It is a large share of the lipophilicity that lets the molecule compete with triglyceride. Lomitapide has a molecular weight near 700 and would fail every conventional drug-likeness filter — which is worth noticing: a target that handles lipid can only be inhibited by something lipid-like, and the usual rules simply do not apply.',
    },
  ],
  relatives: [
    {
      drugKey: 'atorvastatin',
      name: 'Atorvastatin (what does not work here)',
      smiles: ATORVASTATIN,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged:
        'A synthesis inhibitor that lowers LDL by up-regulating the LDL receptor — the receptor these patients do not have.',
      whatItBuys:
        'The explanation for the whole class. Statins, ezetimibe and the PCSK9 agents all converge on LDL receptor activity, so in homozygous familial hypercholesterolaemia they achieve little. Lomitapide blocks assembly of the particle instead, which requires no receptor at all. It is a reminder that a shared endpoint does not mean interchangeable mechanisms.',
    },
    {
      drugKey: 'ezetimibe',
      name: 'Ezetimibe (the other gut-acting drug)',
      smiles: EZETIMIBE,
      changedSmarts: '[OX2H]c',
      whatChanged:
        'A small molecule blocking sterol uptake at the brush border, rather than a large one blocking lipoprotein assembly inside the cell.',
      whatItBuys:
        'A comparison of two intestinal mechanisms. Both reduce the lipid leaving the gut, but ezetimibe stops cholesterol entering the enterocyte while lomitapide stops the enterocyte packaging it into chylomicrons. Lomitapide\u2019s gastrointestinal adverse effects follow directly from that: unabsorbed fat accumulates, causing steatorrhoea, so a low-fat diet is mandatory rather than advisory.',
    },
  ],
  transferCheck: {
    drugKey: 'atorvastatin',
    name: 'Atorvastatin',
    smiles: ATORVASTATIN,
    prompt:
      'In homozygous familial hypercholesterolaemia a statin barely works. Click the group that makes atorvastatin a statin — then recall what its effect depends on.',
    answerSmarts: '[CX3](=O)[OX2H]',
    explanation:
      'The carboxylate of the dihydroxy acid, which mimics HMG and inhibits the reductase. But inhibiting synthesis only lowers plasma LDL because the depleted hepatocyte up-regulates its LDL RECEPTOR, and in homozygous familial hypercholesterolaemia that receptor is absent or non-functional. The mechanism has nowhere to go. Lomitapide works in the same patients because blocking MTP prevents the particle from ever being assembled, which needs no receptor. Two drugs, one endpoint, and only one of them works when the final step is missing.',
    hint: 'The –COOH at the end of the flexible dihydroxy chain.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED. RCSB full-text and chemical-component searches for lomitapide return nothing (2026-12-16). Human MTTP structures 6I7S (X-ray 2.5 A) and 8EOJ (cryo-EM 3.07 A) exist (UniProt P55157) but contain no lomitapide (ligands are buffer components or none). Earlier note retained: NO residue is named and NO co-structure was used: a PDB chemical-dictionary search for lomitapide returns nothing, and no MTP complex with the drug was located. All binding statements are inference from the molecule’s physicochemistry and the known function of the target.',
    'The MTP mechanism (lipidation of nascent apoB, with unlipidated apoB degraded) is standard cell biology stated without a cited source.',
    'Checked 2026-12-16: VERIFIED against the JUXTAPID FDA label (openFDA, 2026). Boxed warning: risk of hepatotoxicity (transaminase elevations and hepatic steatosis); available only through the JUXTAPID REMS programme; low-fat diet (<20% of energy from fat, or under 30 g fat) required. LDL-C: mean change -40% from baseline at week 26 in the HoFH trial (n=29, last observation carried forward; median -50%). That is a single small uncontrolled trial figure.',
    'The cationic amphiphile and lysosomal phospholipidosis argument is physicochemical reasoning by analogy with amiodarone, not a verified finding for lomitapide.',
    'That statins, ezetimibe and PCSK9 inhibitors all depend on LDL receptor activity and therefore underperform in homozygous familial hypercholesterolaemia is standard teaching and is the lesson\u2019s central clinical claim; it was not verified against trial data here.',
    'Checked 2026-12-15: PubChem lists no stereocentre for lomitapide (CID 9853053); the earlier statement that it has one was wrong.',
    'PCSK9 inhibitors are mentioned for contrast but are monoclonal antibodies and are not in this module\u2019s drug list.',
  ],
  alsoSee: ['statins', 'cholesterol_absorption_inhibitors'],
};
