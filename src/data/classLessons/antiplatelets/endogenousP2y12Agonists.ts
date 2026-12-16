import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const ADP = 'C1=NC(=C2C(=N1)N(C=N2)C3C(C(C(O3)COP(=O)(O)OP(=O)(O)O)O)O)N';
const CANGRELOR =
  'CSCCNC1=C2C(=NC(=N1)SCCC(F)(F)F)N(C=N2)C3C(C(C(O3)COP(=O)(O)OP(=O)(C(P(=O)(O)O)(Cl)Cl)O)O)O';
const TICAGRELOR =
  'CCCSC1=NC(=C2C(=N1)N(N=N2)C3CC(C(C3O)O)OCCO)NC4CC4C5=CC(=C(C=C5)F)F';

export const ENDOGENOUS_P2Y12_AGONISTS_LESSON: ClassLesson = {
  classId: 'endogenous_p2y12_agonists',
  title: 'Endogenous P2Y12 Agonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The P2Y12 receptor (UniProt Q9H244). This class is the natural ligand rather than a drug — it is here because every antiplatelet agent acting at this receptor was designed from it, and because the structure solved with an ADP analogue is the evidence those lessons rest on.',
    intendedEffect:
      'Amplify platelet activation. ADP released from dense granules of already-activated platelets acts back on P2Y12, a Gi-coupled receptor, lowering cyclic AMP and sustaining the conformational change in integrin αIIbβ3 that makes aggregation stable. It is positive feedback, which is why interrupting it is so effective.',
    problemSolved:
      'Nothing — this is the physiology the drugs oppose. Understanding it is what makes the rest of the antiplatelet module coherent: aspirin blocks one amplifier (thromboxane), the P2Y12 drugs block the other (ADP), and the GP IIb/IIIa antagonists block the final common step both amplifiers converge on.',
  },
  prototype: {
    drugKey: 'adenosinediphosphate',
    name: 'ADP (adenosine diphosphate)',
    smiles: ADP,
    cid: 6022,
    pharmacophoreSummary:
      'Adenine, ribose, and two phosphates. Twenty-seven heavy atoms of which the diphosphate makes every important receptor contact — which is precisely why turning this molecule into an oral drug proved so difficult, and why the attempts split into two incompatible strategies.',
  },
  pieces: [
    {
      id: 'diphosphate',
      label: 'The diphosphate (where all the binding energy is)',
      roleType: 'PD',
      smarts: '[PX4](=O)([OX2H])[OX2H]',
      question:
        'Click the phosphate groups — and then note how many receptor contacts they account for.',
      hint: 'The two phosphorus atoms with their oxygens, at the end of the chain from the sugar.',
      wrongClickNote: 'Those are the two phosphate groups of ADP.',
      explanation:
        'In the P2Y12 structure solved with 2-methylthio-ADP, the phosphate oxygens make six contacts between 2.50 and 2.85 Å: Tyr259 at 2.50 Å, Tyr105 at 2.66 Å, Arg256 at 2.72 Å, Lys280 at 2.78 and 2.84 Å, Gln263 at 2.82 Å and Arg93 at 2.83 Å. The adenine and ribose together contribute far less.',
      whyItMustBeThere:
        'It explains the whole shape of P2Y12 pharmacology. A binding site that concentrates its energy in a charged phosphate basin cannot be addressed by a drug-like neutral molecule competing on equal terms, so the successful agents either kept the phosphates and accepted intravenous use, or abandoned them and found a different binding mode. Both routes exist because of what you just clicked.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'Arg93, Tyr105, Arg256, Tyr259, Gln263 and Lys280 of P2Y12 — a basin of two arginines, a lysine, two tyrosines and a glutamine (PDB 4PXZ numbering).',
        theory:
          'Nucleotide receptors bind their ligands mainly through the phosphate charge, which is energetically efficient for a signalling molecule present at micromolar concentrations and disastrous for medicinal chemistry. The same basin that makes ADP potent makes it undruggable in the ordinary oral sense.',
        keyNumber:
          'Tyr259 OH 2.50 Å, Tyr105 OH 2.66 Å, Arg256 NH2 2.72 Å, Lys280 NZ 2.78 Å, Gln263 NE2 2.82 Å, Arg93 NH2 2.83 Å — all to phosphate oxygens (PDB 4PXZ).',
        breaksIf:
          'The phosphates are hydrolysed by ectonucleotidases such as CD39, which is how the signal is terminated physiologically, within seconds.',
      },
    },
    {
      id: 'ribose-diol',
      label: 'The ribose 2′,3′-diol',
      roleType: 'PD',
      smarts: '[OX2H][CX4][CX4][OX2H]',
      question: 'Click the two adjacent hydroxyls on the sugar.',
      hint: 'Two –OH groups on neighbouring carbons of the five-membered ring containing an oxygen.',
      wrongClickNote: 'Those are the ribose 2′,3′-hydroxyls.',
      explanation:
        'His187 hydrogen-bonds one of them at 2.85 Å. It is a real contact but a modest one beside the phosphate basin — which is exactly why it was the feature the drug designers could afford to keep.',
      whyItMustBeThere:
        'It is the cheapest recognition element in the molecule: it costs almost nothing in charge or molecular weight and buys a genuine hydrogen bond. Both cangrelor and ticagrelor retained it, cangrelor as a real ribose and ticagrelor as a carbocyclic imitation. When you see a feature conserved across an agonist and two structurally divergent antagonists, that is usually the reason.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'His187 of P2Y12 (PDB 4PXZ numbering).',
        theory:
          'A neutral hydrogen-bonding group adjacent to a charged recognition element is the part a medicinal chemist keeps, because it contributes affinity without contributing the charge that ruins absorption. Identifying which contacts are affordable and which are not is most of what nucleotide-mimetic design consists of.',
        keyNumber: 'His187 ND1 to the 2′-hydroxyl 2.85 Å (PDB 4PXZ).',
        breaksIf: 'Either hydroxyl is removed or the ring opened.',
      },
    },
    {
      id: 'adenine-amine',
      label: 'The adenine amino group',
      roleType: 'PD',
      smarts: '[NX3;H2]c',
      question:
        'Click the –NH₂ on the purine, and note what both antagonist classes do to this position.',
      hint: 'A nitrogen with two hydrogens attached directly to the fused aromatic ring system.',
      wrongClickNote: 'That is the 6-amino group of adenine.',
      explanation:
        'The purine sits in an aromatic pocket with Tyr105, Tyr109, Phe106 and Phe252 nearby. Both cangrelor and ticagrelor carry bulky substituents around this region, and bulk there is what converts an agonist into an antagonist.',
      whyItMustBeThere:
        'It is the recognition element for the purine, and it is the position the drugs deliberately spoil. Cangrelor replaces the free amine with a methylthioethylamino group and adds a trifluoropropylthio on the other side; ticagrelor substitutes a cyclopropylamine. In both cases the molecule still binds and no longer activates — the clearest available demonstration that occupancy and activation are separable properties.',
      bindingTheory: {
        interactionType: 'pi-stacking',
        partner: 'The aromatic pocket of P2Y12 — Tyr105, Tyr109, Phe106 and Phe252 (PDB 4PXZ and 4NTJ linings).',
        theory:
          'A purine in an aromatic box is a recurring motif across nucleotide-binding proteins, and it is usually the position where antagonism can be engineered: the box accommodates extra bulk but the activating conformational change does not.',
        breaksIf:
          'The amine is substituted with something large — which is what both antagonist classes do, on purpose.',
      },
    },
  ],
  relatives: [
    {
      drugKey: 'cangrelor',
      name: 'Cangrelor (ADP, spoiled deliberately)',
      smiles: CANGRELOR,
      changedSmarts: '[Cl][CX4]([Cl])([PX4])[PX4]',
      whatChanged:
        'Three phosphates instead of two with a non-hydrolysable dichloromethylene bridge, and bulky thioethers on the purine.',
      whatItBuys:
        'Direct competition at every contact you have just measured, with the hydrolysis that terminates the natural signal engineered out. The cost is that all the charge is retained, so the drug cannot be absorbed and must be infused — which turns out to be exactly what is wanted when blockade has to be immediate and quickly reversible.',
    },
    {
      drugKey: 'ticagrelor',
      name: 'Ticagrelor (ADP, with the phosphates deleted)',
      smiles: TICAGRELOR,
      changedSmarts: '[OX2H][CX4][CX4][OX2H]',
      whatChanged:
        'The phosphates removed entirely, the ribose replaced by a cyclopentane keeping the diol, and the purine replaced by a triazolopyrimidine with a lipophilic arm.',
      whatItBuys:
        'An oral drug, by giving up the contacts that carry the binding energy. Having abandoned the phosphate basin it had to find affinity elsewhere, which is why it carries a large lipophilic arm with no counterpart in ADP, and why it is reported as non-competitive rather than as a direct rival.',
    },
  ],
  transferCheck: {
    drugKey: 'cangrelor',
    name: 'Cangrelor',
    smiles: CANGRELOR,
    prompt:
      'Cangrelor keeps ADP’s phosphates but survives in plasma, which ADP does not. Click the modification that makes the difference.',
    answerSmarts: '[Cl][CX4]([Cl])([PX4])[PX4]',
    explanation:
      'The dichloromethylene bridge. ADP’s signal is terminated within seconds by ectonucleotidases cutting the P–O–P phosphoanhydride bond; replacing that bridging oxygen with a CCl₂ group gives a P–C–P linkage no phosphatase can cleave. The two chlorines restore the electron withdrawal the oxygen provided, so the phosphate charge state is preserved and the molecule still fits the basin. Keeping a natural ligand’s binding chemistry while removing its degradation chemistry is the whole idea — and the reason cangrelor has a usable few-minute half-life rather than a few-second one.',
    hint: 'A carbon bearing two chlorines, sitting between two phosphorus atoms.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 4PXZ: X-ray 2.5 A human P2Y12-b562RIL with 2MeSADP (6AD). The 8 quoted values reproduce to 0.01 A as ligand-environment pair distances. Earlier note retained: All contacts are measured from PDB 4PXZ, which contains 2-METHYLTHIO-ADP rather than ADP itself — an agonist analogue carrying a methylthio substituent at the purine 2-position. The contacts quoted are to the diphosphate and ribose, which that substituent does not affect, but it is not ADP.',
    'Ligand atom assignment relied on the deposited atom names for the phosphate and ribose positions (O1A/O2A/O1B/O3B and the primed sugar oxygens), which follow standard nucleotide conventions; unlike other lessons in this project, these were NOT re-derived from bond distances.',
    'Checked 2026-12-16: VERIFIED. Recomputed from the mmCIFs: aromatic residues within 4.2 A of the ligand: 4PXZ (2MeSADP) Tyr105 2.7, Phe106 3.8, Tyr109 3.9, His187 2.8, Tyr259 2.5, Phe277 4.1 A; 4NTJ (AZD1283) Tyr105 3.4, Phe106 3.5, Tyr109 3.3, Phe252 3.6, His187 4.0, Tyr259 3.7 A. So Tyr105, Tyr109 and Phe106 are in both pockets and Phe252 is in 4NTJ only. Their role in purine stacking remains unverified. Earlier note retained: The aromatic pocket residues (Tyr105, Tyr109, Phe106, Phe252) are taken from the measured pocket linings of 4PXZ and 4NTJ; their role in purine stacking specifically was not verified.',
    'That bulky purine substituents convert P2Y12 agonists into antagonists is standard nucleotide-receptor SAR, supported here by the structural observation that both antagonists carry such bulk, but not independently verified.',
    'The physiological account — dense-granule ADP release, Gi coupling, cyclic AMP suppression, integrin αIIbβ3 conformational maintenance, and CD39 terminating the signal — is standard platelet biology stated without cited sources.',
    'This class is the endogenous ligand rather than a therapeutic agent; adenosine diphosphate is included in the module as a reference structure, and the lesson is written as the physiology the other classes oppose.',
    'Checked 2026-12-16: VERIFIED that all 3 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: ADP has several stereocentres the flat SMILES does not carry, and the ribose configuration is the recognition element His187 reads.',
  ],
  alsoSee: ['nucleotide_p2y12_antagonists', 'gp2b3a_antagonists'],
};
