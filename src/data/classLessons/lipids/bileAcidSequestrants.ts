import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES: the REPEAT UNIT of the polymer, as the module stores it.
// Cholestyramine is a styrene-divinylbenzene resin bearing benzyltrimethylammonium
// groups; no single SMILES can represent the polymer itself.
const CHOLESTYRAMINE = 'C[N+](C)(C)CC1=CC=C(C=C1)CC.[Cl-]';
const EZETIMIBE =
  'C1=CC(=CC=C1C2C(C(=O)N2C3=CC=C(C=C3)F)CCC(C4=CC=C(C=C4)F)O)O';
const ATORVASTATIN =
  'CC(C)C1=C(C(=C(N1CCC(CC(CC(=O)O)O)O)C2=CC=C(C=C2)F)C3=CC=CC=C3)C(=O)NC4=CC=CC=C4';

export const BILE_ACID_SEQUESTRANTS_LESSON: ClassLesson = {
  classId: 'bile_acid_sequestrants',
  title: 'Bile Acid Sequestrants',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Bile acids themselves, in the lumen of the gut. There is no protein target and no receptor: these are insoluble polymers that exchange their counter-ion for the carboxylate or sulfonate of a bile acid and carry it out in the faeces.',
    intendedEffect:
      'Interrupt enterohepatic circulation. Normally a major portion of bile acids is reabsorbed and returned to the liver; binding them forces the liver to make more from cholesterol, which depletes hepatic sterol, up-regulates the LDL receptor and lowers plasma LDL by roughly 10 to 20 per cent.',
    problemSolved:
      'LDL reduction without any systemic exposure — so these are the lipid drugs of choice in pregnancy and in children, and an option when statins cannot be tolerated at all. They also relieve the pruritus of cholestasis by removing the bile acids causing it, and colesevelam happens to lower HbA1c. The costs are constipation, raised triglycerides, and interference with the absorption of everything else.',
  },
  prototype: {
    drugKey: 'cholestyramine',
    name: 'Cholestyramine',
    smiles: CHOLESTYRAMINE,
    pharmacophoreSummary:
      'The repeat unit of a crosslinked polystyrene resin: a benzyltrimethylammonium group with a chloride counter-ion. The real drug is a macroscopic insoluble bead carrying millions of these. The pharmacophore is a fixed positive charge, repeated.',
  },
  pieces: [
    {
      id: 'quaternary-ammonium',
      label: 'The quaternary ammonium (the fixed charge)',
      roleType: 'PD',
      smarts: '[NX4+]',
      question:
        'This drug binds an anion by being permanently cationic. Click the nitrogen that carries the charge.',
      hint: 'The nitrogen with four bonds and a positive charge.',
      wrongClickNote: 'That is the quaternary ammonium group — the anion-exchange site.',
      explanation:
        'A quaternary nitrogen has no lone pair and cannot be deprotonated, so it carries a positive charge at every pH from stomach to colon. Bile acid anions pair with it electrostatically and are retained on the resin.',
      whyItMustBeThere:
        'Permanence is the point. A basic amine would lose its charge somewhere along the gut and release its cargo; a quaternary ammonium cannot. It is also why the polymer is not absorbed — a fixed charge on an insoluble matrix cannot cross a membrane, which is exactly the safety property that makes these drugs usable in pregnancy.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'The carboxylate or taurine sulfonate of a bile acid, in the intestinal lumen. There is no protein partner, and none is asserted.',
        theory:
          'Ion exchange is recognition by charge alone, so selectivity is poor and capacity is everything. A drug that works this way must be dosed in grams rather than milligrams, cannot distinguish its intended anion from other anions, and will therefore bind other drugs too.',
        keyNumber: 'Dosing is in grams — typically 4 to 24 g daily of cholestyramine — because the effect is stoichiometric.',
        breaksIf:
          'The nitrogen is made trivalent and basic, so it deprotonates in the alkaline small intestine and releases the bile acids.',
      },
    },
    {
      id: 'chloride-counterion',
      label: 'The chloride (what gets exchanged)',
      roleType: 'PD',
      smarts: '[Cl-]',
      question:
        'Click the ion the resin gives up when it picks up a bile acid.',
      hint: 'The negatively charged halide, not bonded to anything.',
      wrongClickNote: 'That is the chloride counter-ion.',
      explanation:
        'Cholestyramine is supplied as the chloride salt. Each bile acid bound releases one chloride, so a substantial chloride load is delivered to the gut — enough, at high doses and over time, to produce a hyperchloraemic metabolic acidosis.',
      whyItMustBeThere:
        'It makes the exchange explicit. The adverse effect follows directly from the stoichiometry: give grams of a chloride salt that releases its chloride in exchange for an organic anion, and the acid-base consequence is predictable. Colestipol and colesevelam are formulated differently in part to reduce this.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'The quaternary ammonium it accompanies, until a bile acid displaces it.',
        theory:
          'In an ion-exchange drug the counter-ion is not inert packaging; it is released in a one-for-one exchange and becomes part of the pharmacology. Thinking about where the displaced ion goes is the habit this piece is meant to teach.',
        breaksIf:
          'A different counter-ion is used, which is one of the differences between cholestyramine and the later sequestrants.',
      },
    },
    {
      id: 'styrene-backbone',
      label: 'The polystyrene backbone',
      roleType: 'CORE',
      smarts: 'c1ccccc1',
      question: 'Click the aromatic ring, and ask what makes this a bead rather than a solution.',
      hint: 'The benzene ring of the styrene unit.',
      wrongClickNote: 'That is the styrene aromatic ring of the polymer backbone.',
      explanation:
        'In the real drug these rings are part of a polystyrene chain crosslinked with divinylbenzene, giving an insoluble three-dimensional network. The single unit drawn here is a repeat unit, not the molecule.',
      whyItMustBeThere:
        'Insolubility is a therapeutic property. Because the polymer cannot dissolve or be absorbed it has no systemic pharmacology whatever — no hepatic metabolism, no renal clearance, no teratogenicity. Every adverse effect is local: constipation from the bulk, and impaired absorption of fat-soluble vitamins and of any drug that happens to be an anion, which is why other medicines are given an hour before or four hours after.',
    },
  ],
  relatives: [
    {
      drugKey: 'ezetimibe',
      name: 'Ezetimibe (the precise version)',
      smiles: EZETIMIBE,
      changedSmarts: '[OX2H]c',
      whatChanged:
        'A 10 mg small molecule acting on a specific brush-border transporter, instead of grams of indiscriminate polymer.',
      whatItBuys:
        'The same compartment and a far better experience. Both act only in the gut lumen and neither needs systemic exposure, but ezetimibe blocks one protein at a milligram dose while a sequestrant binds anions in bulk. That is why ezetimibe displaced the sequestrants for routine LDL lowering, leaving them where total absence of systemic exposure is the requirement.',
    },
    {
      drugKey: 'atorvastatin',
      name: 'Atorvastatin (the combination partner)',
      smiles: ATORVASTATIN,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged: 'A systemic enzyme inhibitor acting on hepatic synthesis.',
      whatItBuys:
        'A genuinely additive combination, and a cautionary interaction. Both converge on LDL receptor up-regulation from different directions, so the effects add — but the sequestrant will bind the statin too if they are taken together, so the timing rule matters. It is the clearest case in the module where a pharmacodynamic synergy and a pharmacokinetic interaction exist between the same two drugs.',
    },
  ],
  transferCheck: {
    drugKey: 'cholestyramine',
    name: 'Cholestyramine',
    smiles: CHOLESTYRAMINE,
    prompt:
      'This drug has no protein target and is never absorbed, yet it lowers LDL. Click the group that does the work — then read why the structure cannot show you the drug.',
    answerSmarts: '[NX4+]',
    explanation:
      'The quaternary ammonium, repeated millions of times on an insoluble crosslinked bead. What you are looking at is one repeat unit, not the molecule: cholestyramine is a polymer with no definable structure or molecular weight, so no SMILES can represent it. The pharmacology is entirely stoichiometric — a fixed positive charge exchanges its chloride for a bile acid anion, the bile acid leaves in the faeces, the liver makes more from cholesterol, hepatic sterol falls and the LDL receptor is up-regulated. Dose in grams, no systemic exposure, and every adverse effect local.',
    hint: 'The nitrogen carrying four bonds and a positive charge.',
  },
  flaggedClaims: [
    'THE DEPICTED STRUCTURE IS A REPEAT UNIT, NOT THE DRUG. Cholestyramine is a styrene-divinylbenzene copolymer bearing benzyltrimethylammonium groups, with no single molecular structure or molecular weight; the SMILES shown is the functional monomer as the module stores it. The lesson states this in the pharmacophore summary, in a piece and in the transfer check rather than letting the figure imply a defined molecule. No CID is given, because the polymer has no single PubChem record and the monomer record would misidentify it.',
    'COLESEVELAM IS NOT COVERED as a relative despite being in the module drug list, because no SMILES exists for it either and inventing one would repeat the problem. It differs by having a longer alkylated side chain giving higher bile-acid affinity, fewer gastrointestinal effects and fewer drug interactions, and it is the member that lowers HbA1c.',
    'No protein target and no residue is asserted anywhere, because the mechanism genuinely has none.',
    'Checked 2026-12-15 against FDA labels: cholestyramine is started at 4 g and capped at 24 g of resin a day; a major portion of bile acids is normally reabsorbed (the label gives no percentage, so none is quoted); LDL-C fell 10.4% beyond placebo with cholestyramine in LRC-CPPT and 15-18% with colesevelam monotherapy, so the lesson says roughly 10 to 20 per cent.',
    'Checked 2026-12-16: PARTIAL. The cholestyramine FDA label (openFDA, 2026) lists hyperchloremic acidosis among less frequent adverse reactions, which confirms the effect exists; the chloride-load mechanism and the absence of a dose threshold were not found in the label text retrieved, so the lesson\'s mechanism is unsourced and no threshold is quoted.',
    'Checked 2026-12-16: VERIFIED against the cholestyramine FDA label (openFDA, 2026): may prevent absorption of fat-soluble vitamins A, D, E and K and long-term supplementation should be considered; other drugs should be taken at least 1 hour before or 4 to 6 hours after cholestyramine (the lesson\'s four hours is the lower end of the label\'s 4 to 6); may be useful where LDL is raised with hypertriglyceridaemia but is not indicated where triglycerides are the main problem. Colesevelam label: give narrow-therapeutic-index drugs at least 4 hours before. The label wording on raised triglycerides is indirect (indication limits), so the claim is supported but not by a quoted incidence.',
    'Colesevelam\u2019s glycaemic effect is noted without a proposed mechanism, which is honest: it is not well explained.',
  ],
  alsoSee: ['cholesterol_absorption_inhibitors', 'statins'],
};
