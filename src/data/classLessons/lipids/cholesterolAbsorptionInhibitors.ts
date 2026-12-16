import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const EZETIMIBE =
  'C1=CC(=CC=C1C2C(C(=O)N2C3=CC=C(C=C3)F)CCC(C4=CC=C(C=C4)F)O)O';
const ATORVASTATIN =
  'CC(C)C1=C(C(=C(N1CCC(CC(CC(=O)O)O)O)C2=CC=C(C=C2)F)C3=CC=CC=C3)C(=O)NC4=CC=CC=C4';
const CHOLESTYRAMINE = 'C[N+](C)(C)CC1=CC=C(C=C1)CC.[Cl-]';

export const CHOLESTEROL_ABSORPTION_INHIBITORS_LESSON: ClassLesson = {
  classId: 'cholesterol_absorption_inhibitors',
  title: 'Cholesterol Absorption Inhibitors (NPC1L1)',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Niemann-Pick C1-like 1 protein (NPC1L1) in the brush border of the jejunal enterocyte — the transporter that takes up dietary and biliary cholesterol. This lesson names no residue.',
    intendedEffect:
      'Block sterol uptake at the intestinal brush border. Less cholesterol reaches the liver, hepatic sterol content falls, and the LDL receptor is up-regulated — the same final step a statin reaches by blocking synthesis instead. Monotherapy lowers LDL by about 18 per cent; added to a statin it lowers it by a further 25 or so.',
    problemSolved:
      'LDL reduction when a statin alone is insufficient or not tolerated. IMPROVE-IT showed that adding ezetimibe to simvastatin reduced cardiovascular events, which mattered beyond the drug itself: it was evidence that lowering LDL by a non-statin mechanism also lowers risk, supporting the LDL hypothesis rather than a statin-specific effect.',
  },
  prototype: {
    drugKey: 'ezetimibe',
    name: 'Ezetimibe',
    smiles: EZETIMIBE,
    cid: 150311,
    pharmacophoreSummary:
      'A 2-azetidinone — a four-membered beta-lactam — carrying a fluorophenyl on nitrogen, a hydroxyphenyl on carbon 4, and a chain to a second fluorophenyl bearing a benzylic hydroxyl. It began as a beta-lactam cholesterol absorption lead and kept the ring long after the original rationale was abandoned.',
  },
  pieces: [
    {
      id: 'azetidinone',
      label: 'The beta-lactam ring (the scaffold, not a warhead)',
      roleType: 'PD',
      smarts: '[NX3]([CX4])([c])[CX3]=O',
      question:
        'Click the four-membered ring containing a nitrogen and a C=O — and then ask what it does NOT do.',
      hint: 'The smallest ring in the molecule, with a nitrogen and a carbonyl.',
      wrongClickNote: 'That is the 2-azetidinone (beta-lactam) ring.',
      explanation:
        'A beta-lactam here is purely conformational. Unlike penicillins, ezetimibe does not acylate anything — the ring holds its three substituents at fixed angles and is not opened by the target. It is strained enough to be rigid and stable enough not to react.',
      whyItMustBeThere:
        'It is a useful corrective to a habit students acquire early. A beta-lactam is not automatically an acylating warhead; here the same ring that makes penicillin a covalent inhibitor is doing nothing but geometry. Ezetimibe is a reversible binder, and the ring survives in plasma and bile for days.',
      bindingTheory: {
        interactionType: 'steric-mimic',
        partner:
          'NPC1L1 in the enterocyte brush border. No residue is named.',
        theory:
          'A small strained ring is one of the cheapest ways to fix the relative orientation of three substituents. When the pharmacophore is a particular spatial arrangement rather than a particular contact, scaffolds like this are chosen for rigidity and then kept even after the mechanism turns out to be different from the one that inspired them.',
        breaksIf:
          'The ring is opened to the corresponding amino acid, which loses the geometry and the activity.',
      },
    },
    {
      id: 'phenol',
      label: 'The phenol (and where the drug actually ends up)',
      roleType: 'PD',
      smarts: '[OX2H]c',
      question:
        'Click the hydroxyl attached directly to a benzene ring — the group the body modifies rather than destroys.',
      hint: 'An –OH on an aromatic ring, not the one on a saturated carbon.',
      wrongClickNote: 'That is the 4-hydroxyphenyl group.',
      explanation:
        'This phenol is glucuronidated in the intestinal wall, and the glucuronide is the predominant circulating species — and it is MORE potent at NPC1L1 than the parent, not less. It is then secreted in bile back into the gut.',
      whyItMustBeThere:
        'It turns metabolism into a delivery mechanism. The glucuronide is actively returned to the intestinal lumen through enterohepatic recirculation, so the active drug is repeatedly delivered to the brush border where its target is. That is why ezetimibe has a half-life of about 22 hours and works at 10 mg once daily with essentially no systemic pharmacology.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Not asserted — no residue is named. The group is taught for its conjugation and enterohepatic cycling.',
        theory:
          'Glucuronidation normally inactivates and eliminates. When the conjugate is both active and secreted into the compartment containing the target, the usual logic inverts and phase II metabolism becomes targeting. It is rare and worth recognising.',
        breaksIf: 'The phenol is methylated, removing the conjugation site and the recirculation.',
      },
    },
    {
      id: 'benzylic-hydroxyl',
      label: 'The benzylic hydroxyl',
      roleType: 'PD',
      smarts: '[OX2H][CX4]',
      question: 'Click the other hydroxyl — the one on a saturated carbon next to a ring.',
      hint: 'An –OH on a CH carbon, at the end of the three-carbon chain.',
      wrongClickNote: 'That is the benzylic hydroxyl on the side chain.',
      explanation:
        'One of three oxygen-bearing positions that proved essential in the development series, and a stereocentre. Ezetimibe is a single enantiomer, and its activity is strongly configuration-dependent.',
      whyItMustBeThere:
        'With the phenol and the lactam carbonyl it completes a three-point polar array at fixed spacing. The optimisation of this molecule was almost entirely about where those oxygens sit, which is why the final compound is a single stereoisomer rather than a racemate.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Not asserted — no residue is named.',
        theory:
          'When a lead is optimised by moving hydroxyls around a rigid scaffold and the result is strongly stereospecific, the binding site is reading a three-dimensional hydrogen-bonding pattern. That is consistent with a sterol-handling protein, which must recognise the oxygen of cholesterol in a particular place.',
        breaksIf: 'The hydroxyl is removed or its configuration inverted.',
      },
    },
    {
      id: 'fluorophenyl-pair',
      label: 'The two fluorophenyl groups',
      roleType: 'PK',
      smarts: '[F]c',
      question: 'Click the two fluorines — one on each of two separate benzene rings.',
      hint: 'Two halogens, on two different aromatic rings.',
      wrongClickNote: 'Those are the two 4-fluorophenyl groups.',
      explanation:
        'Fluorine at the para position of each ring blocks the oxidative metabolism that would otherwise occur there, directing clearance almost entirely to glucuronidation of the phenol.',
      whyItMustBeThere:
        'They are why the glucuronide pathway dominates. Block the oxidative routes and the only remaining one is the conjugation that happens to produce an active, enterohepatically recycled metabolite. The fluorines therefore do not just extend the half-life — they select which metabolic fate the molecule has.',
    },
  ],
  relatives: [
    {
      drugKey: 'atorvastatin',
      name: 'Atorvastatin (the complementary mechanism)',
      smiles: ATORVASTATIN,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged:
        'An enzyme inhibitor acting on cholesterol synthesis in the liver, rather than a transporter blocker acting on absorption in the gut.',
      whatItBuys:
        'The rationale for combining them. Block synthesis alone and the liver compensates by absorbing more; block absorption alone and it compensates by synthesising more. Doing both closes the escape route, which is why ezetimibe added to a statin lowers LDL by a further fifth and why the combination is standard when a statin alone falls short.',
    },
    {
      drugKey: 'cholestyramine',
      name: 'Cholestyramine (the blunt version of the same idea)',
      smiles: CHOLESTYRAMINE,
      changedSmarts: '[NX4+]',
      whatChanged:
        'Not a molecule that binds a protein at all — a non-absorbed polymer that sequesters bile acids in the gut lumen. The structure shown is its repeat unit.',
      whatItBuys:
        'The contrast between targeting a transporter and interrupting the same physiology by brute force. Both act in the intestinal lumen and neither needs systemic absorption, but ezetimibe is a 10 mg tablet acting on a specific protein while cholestyramine is a dose measured in grams that binds bile acids indiscriminately — with the gastrointestinal effects and drug interactions that follow.',
    },
  ],
  transferCheck: {
    drugKey: 'ezetimibe',
    name: 'Ezetimibe',
    smiles: EZETIMIBE,
    prompt:
      'Ezetimibe’s main circulating form is a metabolite that is more potent than the drug. Click the group that gets conjugated.',
    answerSmarts: '[OX2H]c',
    explanation:
      'The phenol. Intestinal glucuronidation of this hydroxyl produces ezetimibe glucuronide, which is more active at NPC1L1 than the parent and is secreted in bile straight back into the gut — exactly where the target is. Phase II metabolism normally inactivates a drug and prepares it for excretion; here it produces the active species and delivers it to the right compartment. The two para-fluorines matter for the same reason: by blocking oxidative routes they ensure glucuronidation is the dominant fate.',
    hint: 'An –OH attached directly to a benzene ring. Not the one on the saturated chain carbon.',
  },
  flaggedClaims: [
    'Checked 2026-12-15: human NPC1L1 with ezetimibe has been solved (PDB 7DFZ; also mouse AsterC with ezetimibe, 8AXW). The earlier statement that a search returned nothing was wrong. The lesson still names no residue, so every statement about how ezetimibe binds remains inference from its structure-activity history.',
    'That the beta-lactam acts purely conformationally and does not acylate the target is the standard account and is consistent with the drug’s reversible, long-lived behaviour, but no mechanistic study was checked.',
    'Checked 2026-12-15 against the FDA label: ezetimibe-glucuronide is 80 to 90% of drug in plasma, and the half-life is about 22 hours for both ezetimibe and its glucuronide. Not found in the label: that the glucuronide is MORE potent than the parent, and the details of enterohepatic recirculation.',
    'Checked 2026-12-16: CORRECTED against the ezetimibe FDA label (openFDA, 2026), section 14. Monotherapy: pooled trials 1 and 2 give LDL-C -18% from untreated baseline (placebo +1%), matching the lesson. Added to a statin: the 8-week trial of ezetimibe added to ongoing statin lowered LDL-C by 25% relative to the on-statin baseline, so the lesson\'s further 20 or so is changed to about 25. Single-trial figure; other trials differ.',
    'Checked 2026-12-16: VERIFIED from the primary paper, Cannon et al., N Engl J Med 2015;372:2387-97 (PMID 26039521): adding ezetimibe to simvastatin after acute coronary syndrome lowered median time-weighted LDL-C to 53.7 vs 69.5 mg/dL and the 7-year primary event rate was 32.7% vs 34.7% (HR 0.936, 95% CI 0.89-0.99, P=0.016). The authors conclude that lowering LDL below previous targets gave additional benefit. \'Evidence that a non-statin mechanism lowers risk, supporting the LDL hypothesis\' is the usual interpretation; it is not a statement made in the abstract itself.',
    'The claim that para-fluorines direct clearance toward glucuronidation by blocking oxidation is standard medicinal-chemistry reasoning, not a verified metabolic study.',
    'The depicted CHOLESTYRAMINE structure is its repeat unit, not the polymer; this is flagged again in the bile acid sequestrant lesson.',
    'Checked 2026-12-16: VERIFIED against PubChem: ezetimibe CID 150311 has 3 defined stereocentres. Earlier note retained: Ezetimibe is drawn FLAT and has three stereocentres; it is marketed as a single enantiomer and the lesson states that its activity is strongly configuration-dependent, which the depiction cannot show.',
  ],
  alsoSee: ['statins', 'bile_acid_sequestrants'],
};
