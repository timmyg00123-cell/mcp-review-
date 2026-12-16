import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const FONDAPARINUX =
  'COC1C(C(C(C(O1)COS(=O)(=O)O)OC2C(C(C(C(O2)C(=O)O)OC3C(C(C(C(O3)COS(=O)(=O)O)OC4C(C(C(C(O4)C(=O)O)OC5C(C(C(C(O5)COS(=O)(=O)O)O)O)NS(=O)(=O)O)O)O)OS(=O)(=O)O)NS(=O)(=O)O)O)OS(=O)(=O)O)O)NS(=O)(=O)O';
const APIXABAN =
  'COC1=CC=C(C=C1)N2C3=C(CCN(C3=O)C4=CC=C(C=C4)N5CCCCC5=O)C(=N2)C(=O)N';
const ARGATROBAN = 'CC1CCN(C(C1)C(=O)O)C(=O)C(CCCN=C(N)N)NS(=O)(=O)C2=CC=CC3=C2NCC(C3)C';

export const HEPARINS_LESSON: ClassLesson = {
  classId: 'heparins',
  title: 'Heparins & Pentasaccharides',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Antithrombin III — not a clotting factor. Heparin binds the serpin and forces a conformational change that converts it from a sluggish inhibitor into a fast one. Everything about this class follows from the target being the inhibitor rather than the enzyme.',
    intendedEffect:
      'Accelerate antithrombin’s inhibition of factor Xa by around a thousandfold. To accelerate its inhibition of thrombin as well, the chain must be long enough to bind thrombin at the same time — a bridge, not just an activator — and that single geometric requirement separates unfractionated heparin from the low-molecular-weight agents and fondaparinux.',
    problemSolved:
      'Immediate parenteral anticoagulation: venous thromboembolism, acute coronary syndrome, bridging, extracorporeal circuits, and pregnancy, where these drugs do not cross the placenta. Monitoring, reversibility and heparin-induced thrombocytopenia all trace back to chain length and charge.',
  },
  prototype: {
    drugKey: 'fondaparinux',
    name: 'Fondaparinux',
    smiles: FONDAPARINUX,
    cid: 5282448,
    pharmacophoreSummary:
      'Five sugars carrying eight sulfate groups and two carboxylates — a defined synthetic molecule, unlike heparin itself, which is a polydisperse mixture extracted from animal tissue. It is the minimum fragment that activates antithrombin, and nothing more.',
  },
  pieces: [
    {
      id: 'n-sulfates',
      label: 'The N-sulfate groups',
      roleType: 'PD',
      smarts: '[NX3;H1][SX4](=O)(=O)[OX2H]',
      question:
        'This molecule works by being extremely negatively charged. Click the sulfates attached to nitrogen.',
      hint: 'Sulfate groups bonded to an N–H rather than to an oxygen; there are three.',
      wrongClickNote: 'Those are the N-sulfate groups on the glucosamine units.',
      explanation:
        'N-sulfation is what distinguishes heparin from other glycosaminoglycans: the glucosamine nitrogens carry sulfate rather than acetyl. Together with the O-sulfates they give the chain the highest negative charge density of any biological molecule.',
      whyItMustBeThere:
        'Antithrombin’s heparin-binding site is a basic helix, and the interaction is essentially electrostatic — which is why it is so dependent on charge and so easily reversed. Protamine, a strongly basic protein, neutralises unfractionated heparin by simple ion pairing, and the fact that it works poorly on fondaparinux is a consequence of chain length rather than charge.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'The basic heparin-binding helix of antithrombin III, rich in arginine and lysine. No antithrombin co-structure was measured for this lesson, so no residue is named.',
        theory:
          'A polyanion binding a basic protein surface is recognition by charge density rather than by shape, so affinity scales with how many sulfates are present and in what pattern. That makes the interaction strong, non-specific, and reversible by any sufficiently basic counter-ion.',
        breaksIf:
          'The sulfates are removed or the nitrogens acetylated instead, which is the difference between heparin and heparan sulfate.',
      },
    },
    {
      id: 'o-sulfates',
      label: 'The O-sulfate groups (and the one that matters most)',
      roleType: 'PD',
      smarts: '[CX4][OX2][SX4](=O)(=O)[OX2H]',
      question:
        'Click the sulfates attached through oxygen. One of them, on the central sugar, is the single most important group in the molecule.',
      hint: 'Sulfate groups bonded to a ring carbon through an oxygen; there are five.',
      wrongClickNote: 'Those are the O-sulfate groups.',
      explanation:
        'The critical one is the 3-O-sulfate on the central glucosamine. Only about a third of heparin chains carry it, and only those chains activate antithrombin at all — the rest are pharmacologically inert however long and however sulfated.',
      whyItMustBeThere:
        'It is the reason this class is dosed by activity rather than by weight. Unfractionated heparin is a mixture in which only the minority of chains bearing the right pentasaccharide sequence work, so potency is defined in international units measured by bioassay, not in milligrams. Fondaparinux, being a single synthetic molecule with the sequence guaranteed, is dosed in milligrams.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'The antithrombin heparin-binding site; the 3-O-sulfate is the established specificity determinant for activation.',
        theory:
          'Within a polyanion, one substituent can still be a specific recognition element if the protein reads a pattern rather than just a charge. Here the pattern is a pentasaccharide sequence, and the 3-O-sulfate is the part of it the serpin cannot do without — specificity hidden inside an otherwise indiscriminate interaction.',
        breaksIf:
          'The 3-O-sulfate is absent, which is the case for most heparin chains and for all of heparan sulfate.',
      },
    },
    {
      id: 'carboxylates',
      label: 'The uronic acid carboxylates',
      roleType: 'PD',
      smarts: '[CX4][CX3](=O)[OX2H]',
      question: 'Click the two carboxylic acids on the sugar rings.',
      hint: 'Two –COOH groups, each on a ring carbon of an alternating sugar unit.',
      wrongClickNote: 'Those are the uronic acid carboxylates.',
      explanation:
        'Heparin alternates glucosamine with a uronic acid — iduronic or glucuronic — and the carboxylate is what makes those units acids. They add to the charge and the iduronate ring is conformationally flexible, which lets the chain adapt its shape to the protein.',
      whyItMustBeThere:
        'They complete the charge array, and the iduronate flexibility is a genuine part of the mechanism: a rigid polyanion would bind less well. It is also where the class’s polydispersity originates, since the enzymatic epimerisation and sulfation that produce heparin in the mast cell are incomplete and variable.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'The same basic surface of antithrombin; no residue is named.',
        theory:
          'Mixing two kinds of anion — sulfate and carboxylate — along a flexible backbone gives a ligand that can match a basic surface of almost any spacing. It is efficient recognition and poor selectivity, which is why heparin binds dozens of plasma proteins besides antithrombin and why its pharmacokinetics are so unpredictable.',
        breaksIf: 'The acids are esterified or reduced, lowering charge density.',
      },
    },
    {
      id: 'methyl-glycoside',
      label: 'The methyl glycoside cap',
      roleType: 'CORE',
      smarts: '[CH3][OX2][CX4]',
      question:
        'Click the small methyl group capping one end of the chain, and ask what a synthetic molecule gains from it.',
      hint: 'A methyl attached through an oxygen to the end sugar ring.',
      wrongClickNote: 'That is the methyl glycoside cap at the reducing end.',
      explanation:
        'A synthetic cap that is not present in natural heparin. It blocks the reducing-end chemistry a free anomeric hydroxyl would have, giving a single stable, defined compound.',
      whyItMustBeThere:
        'It marks fondaparinux as a designed molecule rather than an extract, and that distinction carries the clinical differences. Fondaparinux is one compound of known structure with a half-life of 17 to 21 hours, so it is dosed once daily by weight, needs no monitoring, and does not cause heparin-induced thrombocytopenia because it is too short to form the platelet factor 4 complexes that trigger it. It is also not reversed by protamine, for the same reason.',
    },
  ],
  relatives: [
    {
      drugKey: 'unfractionatedheparin',
      name: 'Unfractionated heparin (the mixture)',
      smiles: FONDAPARINUX,
      changedSmarts: '[NX3;H1][SX4](=O)(=O)[OX2H]',
      whatChanged:
        'Nothing in the depicted structure — the figure shown is the pentasaccharide. Real unfractionated heparin is a polydisperse polymer of 5000 to 30000 daltons containing this sequence in only a minority of chains.',
      whatItBuys:
        'Thrombin inhibition as well as factor Xa inhibition, because long chains can bind antithrombin and thrombin simultaneously and bridge them. That requires about 18 saccharide units; fondaparinux has five and so accelerates only the anti-Xa activity. Length also brings the problems: binding to plasma proteins and endothelium gives an unpredictable dose-response requiring aPTT monitoring, and the long chains form immunogenic complexes with platelet factor 4, causing heparin-induced thrombocytopenia.',
    },
    {
      drugKey: 'apixaban',
      name: 'Apixaban (the direct comparison)',
      smiles: APIXABAN,
      changedSmarts: '[CH3][OX2]c',
      whatChanged:
        'A small neutral orally active molecule binding factor Xa itself, rather than a polyanion activating its inhibitor.',
      whatItBuys:
        'Everything the indirect mechanism costs. Apixaban does not need antithrombin to be present, reaches factor Xa already assembled in the prothrombinase complex, is taken by mouth, requires no monitoring, and causes no thrombocytopenia. That is why the direct oral anticoagulants displaced the heparins for chronic use, leaving them where immediate parenteral action or pregnancy makes them necessary.',
    },
    {
      drugKey: 'argatroban',
      name: 'Argatroban (what you use when heparin fails)',
      smiles: ARGATROBAN,
      changedSmarts: '[NX2]=[CX3]([NX3])[NX3]',
      whatChanged: 'A small-molecule direct thrombin inhibitor with no polysaccharide character at all.',
      whatItBuys:
        'The answer to this class’s worst adverse effect. In heparin-induced thrombocytopenia every heparin is contraindicated — including fondaparinux in most guidance — so anticoagulation must switch to a direct inhibitor that cannot form platelet factor 4 complexes. Argatroban is the usual choice, and it is cleared hepatically, which also makes it the option in renal failure.',
    },
  ],
  transferCheck: {
    drugKey: 'unfractionatedheparin',
    name: 'Unfractionated heparin',
    smiles: FONDAPARINUX,
    prompt:
      'Unfractionated heparin inhibits thrombin as well as factor Xa, while this pentasaccharide inhibits only factor Xa. Click the sulfates — then read why clicking them cannot show you the answer.',
    answerSmarts: '[NX3;H1][SX4](=O)(=O)[OX2H]',
    explanation:
      'The N-sulfates are correct for antithrombin activation, and they are identical in both — which is the point. The difference between the two drugs is not any functional group but CHAIN LENGTH: inhibiting thrombin requires the heparin to bind antithrombin and thrombin at the same time, which needs roughly 18 sugar units. Five is enough to activate the serpin against factor Xa and too short to bridge to thrombin. This is the one lesson in the module where the pharmacology is invisible in the structure, because the variable is size.',
    hint: 'The sulfate groups attached to nitrogen rather than to oxygen.',
  },
  flaggedClaims: [
    'THE DEPICTED STRUCTURE FOR UNFRACTIONATED HEPARIN IS FONDAPARINUX. Heparin is a polydisperse polymer of 5000-30000 daltons with no single structure, so no SMILES can represent it; the pentasaccharide is shown as the active sequence it contains. The lesson states this explicitly in the relative and in the transfer check rather than letting the figure imply heparin is a defined molecule.',
    'NO antithrombin co-structure was measured and NO residue is named. Antithrombin-pentasaccharide structures exist in the PDB but were not examined for this lesson, so the basic heparin-binding helix is described without residue numbers.',
    'Checked 2026-12-16: PARTIAL, with a CORRECTION, against the fondaparinux FDA label (openFDA, 2021). CORRECTED: the label gives an elimination half-life of 17 to 21 hours (lesson said about 17). NOT CHECKED: the roughly thousandfold acceleration of antithrombin, the 18-saccharide requirement for the thrombin bridge, and that about a third of heparin chains carry the pentasaccharide; none of these is in a drug label and no primary paper was retrieved for them in this pass.',
    'That the 3-O-sulfate on the central glucosamine is the critical specificity determinant is standard glycobiology; the SMARTS used here matches all five O-sulfates and cannot single it out, so the lesson identifies it in prose only.',
    'The platelet factor 4 mechanism of heparin-induced thrombocytopenia, its chain-length dependence, and the guidance that fondaparinux is generally avoided in established HIT are standard teaching stated without cited sources.',
    'Checked 2026-12-16: PARTIAL against FDA labels (openFDA). VERIFIED: protamine sulfate label says each mg neutralises not less than 100 USP heparin units; fondaparinux label overdosage section says there is no known antidote. The label does not state that protamine fails against fondaparinux, so that part of the claim is consistent with the \'no known antidote\' wording but not directly sourced.',
    'Checked 2026-12-16: VERIFIED that all 3 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: Fondaparinux is drawn FLAT, and it is a pentasaccharide with more than twenty stereocentres whose anomeric and ring configurations are the whole of its identity. The 2D depiction cannot distinguish it from any other sulfated pentasaccharide, which is a severe limitation for this class specifically.',
    'Low-molecular-weight heparins (enoxaparin, dalteparin) are not in this module’s drug list and are not covered, although they are the usual clinical representatives of the intermediate chain length the lesson discusses.',
  ],
  alsoSee: ['factor_xa_inhibitors', 'direct_thrombin_inhibitors'],
};
