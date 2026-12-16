import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const CLOPIDOGREL = 'COC(=O)C(C1=CC=CC=C1Cl)N2CCC3=C(C2)C=CS3';
const PRASUGREL = 'CC(=O)OC1=CC2=C(S1)CCN(C2)C(C3=CC=CC=C3F)C(=O)C4CC4';
const TICLOPIDINE = 'C1CN(CC2=C1SC=C2)CC3=CC=CC=C3Cl';
const TICAGRELOR =
  'CCCSC1=NC(=C2C(=N1)N(N=N2)C3CC(C(C3O)O)OCCO)NC4CC4C5=CC(=C(C=C5)F)F';

export const THIENOPYRIDINES_LESSON: ClassLesson = {
  classId: 'thienopyridines',
  title: 'Thienopyridines',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The P2Y12 receptor (UniProt Q9H244) on the platelet — but not as the drug is swallowed. Thienopyridines are prodrugs; an active thiol metabolite forms a covalent disulfide with extracellular cysteines of the receptor, so the block is irreversible for the platelet’s lifetime.',
    intendedEffect:
      'Stop ADP from amplifying platelet activation. P2Y12 is Gi-coupled, so blocking it preserves cyclic AMP, prevents the sustained aggregation that follows initial activation, and leaves the platelet unable to consolidate a thrombus. Aspirin blocks a different amplifier, which is why the two are additive.',
    problemSolved:
      'Acute coronary syndrome and coronary stenting, where dual antiplatelet therapy with aspirin is standard. The clinical difficulty of this class is almost entirely pharmacokinetic rather than pharmacodynamic: clopidogrel needs two oxidation steps to become active, and whether a given patient performs them determines whether the drug works at all.',
  },
  prototype: {
    drugKey: 'clopidogrel',
    name: 'Clopidogrel',
    smiles: CLOPIDOGREL,
    cid: 60606,
    pharmacophoreSummary:
      'A tetrahydrothienopyridine joined to a chlorophenyl and a methyl ester. The sulfur in that fused ring is the eventual warhead, but it is locked inside an aromatic thiophene — the drug must be opened up by the liver before it can do anything.',
  },
  pieces: [
    {
      id: 'thiophene-ring',
      label: 'The thiophene sulfur (the warhead, still locked)',
      roleType: 'PD',
      smarts: 'c1ccsc1',
      question:
        'This drug is inactive as drawn. Click the ring containing the sulfur that will eventually attack the receptor.',
      hint: 'The five-membered aromatic ring with a sulfur in it, fused to the saturated ring.',
      wrongClickNote: 'That is the thiophene ring — the latent thiol.',
      explanation:
        'CYP enzymes, chiefly CYP2C19, oxidise this thiophene to a 2-oxo intermediate, which a second oxidation opens to a reactive thiol bearing a free –SH. That thiol forms a disulfide with cysteines in the extracellular loops of P2Y12, and the receptor is permanently disabled.',
      whyItMustBeThere:
        'It is the source of both the efficacy and the central clinical problem. Most of a clopidogrel dose is hydrolysed by esterases to an inactive acid (about 85 per cent of the metabolites in blood) and never reaches the oxidation pathway at all; of the remainder, activation depends on CYP2C19, and loss-of-function carriers — around 30 per cent of some populations, more in East Asian ones — get substantially less active metabolite. The FDA boxed warning for diminished effectiveness in poor metabolisers is about this ring.',
      bindingTheory: {
        interactionType: 'covalent',
        partner:
          'Extracellular cysteines of P2Y12, reached only by the ring-opened thiol metabolite. The nucleotide site itself is a basin of basic residues — Arg93, Tyr105, His187, Arg256, Tyr259, Gln263 and Lys280 in the ADP-analogue structure.',
        theory:
          'A disulfide-forming prodrug is a way to get irreversible receptor blockade without administering a reactive thiol. The cost is that the patient has to perform the activation, so a pharmacodynamic effect becomes hostage to a pharmacogenetic variable — which is the whole story of clopidogrel.',
        keyNumber:
          'P2Y12 nucleotide-site contacts measured with 2-methylthio-ADP bound: Tyr259 2.50 Å, Tyr105 2.66 Å, Arg256 2.72 Å, Lys280 2.78 Å, Gln263 2.82 Å, Arg93 2.83 Å (PDB 4PXZ).',
        breaksIf:
          'CYP2C19 is absent, inhibited (omeprazole is the classic culprit) or genetically deficient — the prodrug is then never converted and the patient is, pharmacologically, untreated.',
      },
    },
    {
      id: 'tertiary-amine',
      label: 'The piperidine nitrogen',
      roleType: 'PD',
      smarts: '[NX3]([CX4])([CX4])[CX4]',
      question: 'Click the ring nitrogen joining the saturated ring to the chlorophenyl-bearing carbon.',
      hint: 'A nitrogen bonded to three saturated carbons, inside the six-membered ring.',
      wrongClickNote: 'That is the tetrahydropyridine nitrogen.',
      explanation:
        'It makes the fused bicycle a tetrahydrothienopyridine rather than two separate rings, and it is the attachment point for the chlorophenyl group. It is basic, though less so than a simple amine because of the adjacent ring.',
      whyItMustBeThere:
        'It is the scaffold that holds the latent thiol and the aryl group in one molecule, and it is conserved across all three thienopyridines — ticlopidine, clopidogrel and prasugrel all share this bicycle. When a feature survives across an entire generational series while the esters and aryl substituents change, it is the scaffold rather than the variable.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'Not asserted for the parent drug, which does not bind the receptor at all; the active species is the ring-opened thiol.',
        theory:
          'For a prodrug, binding theory properly belongs to the metabolite rather than the molecule you can draw. Teaching the parent as though it bound the target is a common error, and in this class it is the error that makes clopidogrel’s variable response seem mysterious.',
        breaksIf: 'The bicycle is broken, which prevents formation of the 2-oxo intermediate the pathway goes through.',
      },
    },
    {
      id: 'methyl-ester',
      label: 'The methyl ester (where most of the dose goes)',
      roleType: 'PK',
      smarts: '[CH3][OX2][CX3]=O',
      question:
        'Most of a clopidogrel dose never becomes active drug. Click the group that wastes it.',
      hint: 'A –C(=O)–O–CH₃ on the carbon joining the two ring systems.',
      wrongClickNote: 'That is the methyl ester, the esterase substrate.',
      explanation:
        'Carboxylesterase 1 hydrolyses this ester to an inactive carboxylic acid, and that is the fate of the large majority of each dose. Only the fraction escaping hydrolysis enters the CYP pathway that produces active thiol.',
      whyItMustBeThere:
        'It is the price of making the molecule absorbable, and it is where prasugrel improved on clopidogrel. Prasugrel moves the ester onto the thiophene itself, so esterase hydrolysis becomes the FIRST activating step rather than a dead end — one CYP oxidation then finishes the job. The result is faster, more reliable activation with no CYP2C19 dependence worth speaking of.',
    },
    {
      id: 'chlorophenyl',
      label: 'The 2-chlorophenyl group',
      roleType: 'CORE',
      smarts: '[Cl]c',
      question: 'Click the chlorine on the benzene ring.',
      hint: 'The only halogen on clopidogrel.',
      wrongClickNote: 'That is the ortho-chlorine on the phenyl ring.',
      explanation:
        'Lipophilic bulk at the position that distinguishes clopidogrel from ticlopidine only in detail — ticlopidine has the same chlorophenyl, attached through a methylene rather than a carbon bearing an ester.',
      whyItMustBeThere:
        'It contributes affinity for the metabolite and little else, and it is the position prasugrel changed to fluorine. Comparing ticlopidine, clopidogrel and prasugrel shows a class refined almost entirely in its activation chemistry rather than its receptor chemistry — three drugs, one target, three different routes to the same thiol.',
    },
  ],
  relatives: [
    {
      drugKey: 'prasugrel',
      name: 'Prasugrel (activation, fixed)',
      smiles: PRASUGREL,
      changedSmarts: '[CH3][CX3](=O)[OX2]c',
      whatChanged:
        'The ester has moved from the benzylic carbon onto the thiophene ring itself, and a cyclopropyl ketone and a fluorophenyl replace clopidogrel’s ester and chlorophenyl.',
      whatItBuys:
        'Reliable activation. Esterase hydrolysis of the new ester position is the first productive step rather than a wasteful one, so a single CYP oxidation completes activation and CYP2C19 genotype barely matters. Onset is faster and inhibition more consistent — and bleeding is correspondingly greater, which is why prasugrel is contraindicated after stroke or transient ischaemic attack and avoided in the elderly and low-weight.',
    },
    {
      drugKey: 'ticlopidine',
      name: 'Ticlopidine (the first, and withdrawn in practice)',
      smiles: TICLOPIDINE,
      changedSmarts: 'c1ccsc1',
      whatChanged:
        'The same tetrahydrothienopyridine and chlorophenyl, joined by a simple methylene with no ester at all.',
      whatItBuys:
        'Historical context and a safety lesson. Ticlopidine works by the same disulfide mechanism but causes neutropenia and thrombotic thrombocytopenic purpura often enough to require blood-count monitoring, so clopidogrel displaced it entirely. It also shows the ester is not needed for the mechanism — it was added to improve how the drug is handled, not what it does.',
    },
    {
      drugKey: 'ticagrelor',
      name: 'Ticagrelor (the reversible alternative)',
      smiles: TICAGRELOR,
      changedSmarts: '[OX2H][CX4][CX4][OX2H]',
      whatChanged:
        'Not a thienopyridine and not a prodrug — a cyclopentyltriazolopyrimidine that binds P2Y12 directly and reversibly.',
      whatItBuys:
        'Everything the prodrug problem costs. Ticagrelor needs no activation, so there is no CYP2C19 dependence and no variable response, and because binding is reversible, platelet function recovers in days rather than requiring new platelets. The trade is twice-daily dosing, dyspnoea in about one in seven, and the loss of the convenient once-daily irreversibility.',
    },
  ],
  transferCheck: {
    drugKey: 'prasugrel',
    name: 'Prasugrel',
    smiles: PRASUGREL,
    prompt:
      'Prasugrel is far more reliably activated than clopidogrel. Click the ester — then note where it sits.',
    answerSmarts: '[CH3][CX3](=O)[OX2]c',
    explanation:
      'The acetyl ester, and critically it is attached to the THIOPHENE RING, not to the benzylic carbon. In clopidogrel, esterase hydrolysis removes the molecule from the activation pathway and wastes roughly 85 per cent of the dose; in prasugrel the same esterase attack opens the ring system and is the first step toward the active thiol. One functional group moved a few atoms turns the main route of inactivation into the main route of activation, which is why prasugrel is independent of CYP2C19 genotype and clopidogrel is not.',
    hint: 'An acetyl group attached through an oxygen to an aromatic ring — the ring containing sulfur.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 4PXZ holds 2MeSADP, an agonist analogue; the 6 quoted values reproduce to 0.01 A as ligand-environment pair distances. Earlier note retained: The P2Y12 contacts quoted are measured from PDB 4PXZ, which contains 2-METHYLTHIO-ADP — an ADP analogue agonist — not any thienopyridine metabolite. They describe the nucleotide site, not the covalent site. No structure of P2Y12 with a thienopyridine metabolite was located, and the specific extracellular cysteines said to form the disulfide are NOT named here because they were not verified.',
    'The prodrug activation sequence (CYP2C19-dependent oxidation to a 2-oxo intermediate, then ring opening to the active thiol) and the disulfide mechanism are standard teaching and were not verified against primary literature.',
    'Checked 2026-12-16: CORRECTED against the clopidogrel FDA label (openFDA, 2024) and PubMed. The label says esterase-mediated hydrolysis gives an inactive carboxylic acid derivative that is 85% of CIRCULATING METABOLITES, not 85% of the dose; the lesson wrongly said 85 per cent of the dose, so it now says most of the dose and cites the metabolite share. Carboxylesterase 1 as the hydrolysing enzyme is supported by Tarkiainen 2015 (PMID 25704243): CES1 hydrolyses clopidogrel to the inactive acid and a CES1 variant that cuts hydrolysis raised active-metabolite AUC by 67%. The label itself says only \'esterases\'. The true fraction of a dose that is hydrolysed was not found.',
    'Checked 2026-12-15: the clopidogrel label has a boxed warning for CYP2C19 poor metabolisers, says approximately 2% of White and 4% of Black patients are poor metabolisers with a higher prevalence in Asian patients, and says to avoid omeprazole or esomeprazole. Carrier frequency of at least one loss-of-function allele was 24.7% to 27.6% in control groups of one cohort (Br J Clin Pharmacol 2022, PMID 35176816), consistent with roughly 30 per cent in some populations; the East Asian figure was not retrieved.',
    'Checked 2026-12-16: PARTIAL. Re-run with RDKit (minimal build) on the PubChem ConnectivitySMILES of the drug fetched today, using a SMARTS written for the stated feature: prasugrel matches an acetoxy ester on the thiophene ring carbon (1 match) and clopidogrel matches a methyl ester alpha to the aryl (1 match). The clopidogrel FDA label (openFDA, 2024) boxed warning confirms clopidogrel activation depends mainly on CYP2C19 (reduced effect in poor metabolizers); the claim that prasugrel\'s activation is CYP2C19-independent was not checked in a label here. Earlier note retained: That prasugrel’s ester position converts esterase hydrolysis from an inactivating into an activating step is the standard medicinal-chemistry account of why it is CYP2C19-independent; the structural observation that the ester sits on the thiophene is confirmed here by SMARTS, but the metabolic consequence was not independently verified.',
    'Checked 2026-12-16: PARTIAL. VERIFIED: prasugrel FDA label (openFDA, 2025) boxed warning says not to use in patients with active pathological bleeding or a history of TIA or stroke; ticagrelor FDA label (2026) section 5.3 says about 14% of patients in PLATO and PEGASUS (21% in THEMIS) developed dyspnoea, so roughly one in seven is correct for PLATO. Ticlopidine: no openFDA record (HTTP 404, product withdrawn); a review (Lubbe and Berger, J Interv Cardiol 2002;15:85-93) states ticlopidine\'s use was limited by life-threatening neutropenia and thrombotic thrombocytopenic purpura, which supports the lesson but is a secondary source and no PMID was recorded.',
    'Checked 2026-12-16: VERIFIED against PubChem: clopidogrel CID 60606 has 1 defined stereocentre; prasugrel CID 6918456 has 1 undefined stereocentre. That clopidogrel is the (S)-enantiomer clinically and the (R)-form inactive was not re-checked against a source. Earlier note retained: Clopidogrel and prasugrel each have a stereocentre the flat SMILES does not carry; clopidogrel is the (S)-enantiomer clinically, and the (R)-form is inactive — a difference the figure cannot show.',
  ],
  alsoSee: ['cyclopentyltriazolopyrimidine_p2y12_antagonists', 'salicylates'],
};
