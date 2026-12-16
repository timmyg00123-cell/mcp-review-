import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const CANGRELOR =
  'CSCCNC1=C2C(=NC(=N1)SCCC(F)(F)F)N(C=N2)C3C(C(C(O3)COP(=O)(O)OP(=O)(C(P(=O)(O)O)(Cl)Cl)O)O)O';
const ADP = 'C1=NC(=C2C(=N1)N(C=N2)C3C(C(C(O3)COP(=O)(O)OP(=O)(O)O)O)O)N';
const TICAGRELOR =
  'CCCSC1=NC(=C2C(=N1)N(N=N2)C3CC(C(C3O)O)OCCO)NC4CC4C5=CC(=C(C=C5)F)F';

export const NUCLEOTIDE_P2Y12_ANTAGONISTS_LESSON: ClassLesson = {
  classId: 'nucleotide_p2y12_antagonists',
  title: 'Nucleotide P2Y12 Antagonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The P2Y12 nucleotide-binding site itself (UniProt Q9H244) — the same basin of arginines, tyrosines and a lysine that grips ADP’s diphosphate. Cangrelor is a direct competitor, which is what distinguishes it from every other drug acting here.',
    intendedEffect:
      'Occupy the ADP site reversibly and with an affinity high enough to displace the agonist, producing near-complete P2Y12 blockade within two minutes of starting an infusion and allowing platelet function to return within an hour of stopping it.',
    problemSolved:
      'The gap no oral antiplatelet can fill: a patient going to the catheter laboratory who needs full P2Y12 blockade now, and may need surgery immediately afterwards. Oral agents take hours to work and days to wear off. Cangrelor is the bridge, and it is given only intravenously because its structure makes that unavoidable.',
  },
  prototype: {
    drugKey: 'cangrelor',
    name: 'Cangrelor',
    smiles: CANGRELOR,
    cid: 9854012,
    pharmacophoreSummary:
      'An ATP analogue, kept almost intact: adenine, ribose and a triphosphate chain. Two modifications make it a drug rather than a substrate — a dichloromethylene replacing the bridging oxygen between the last two phosphates, and bulky thioether substituents on the purine.',
  },
  pieces: [
    {
      id: 'triphosphate-chain',
      label: 'The triphosphate chain (the agonist’s own grip)',
      roleType: 'PD',
      smarts: '[PX4](=O)([OX2H])[OX2H]',
      question:
        'Unlike ticagrelor, this drug keeps the part of ADP that does the binding. Click the phosphate groups.',
      hint: 'The chain of phosphorus atoms with their oxygens, leaving the sugar.',
      wrongClickNote: 'Those are the phosphate groups of the triphosphate chain.',
      explanation:
        'In the P2Y12 structure solved with an ADP analogue, every strong contact is to these phosphate oxygens: Tyr259 at 2.50 Å, Tyr105 at 2.66 Å, Arg256 at 2.72 Å, Lys280 at 2.78 and 2.84 Å, Gln263 at 2.82 Å and Arg93 at 2.83 Å. Cangrelor presents the same chain to the same residues.',
      whyItMustBeThere:
        'Keeping the phosphates is the design decision that defines this drug, and every clinical property follows from it. A molecule with three phosphate groups carries four or more negative charges, so it cannot cross the gut wall and must be infused — but it also competes directly at the agonist contacts, which is why blockade is essentially complete and arrives within minutes.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'The P2Y12 phosphate-binding basin — Arg93, Tyr105, Arg256, Tyr259, Gln263 and Lys280 (PDB 4PXZ numbering, measured with 2-methylthio-ADP bound).',
        theory:
          'A charged competitor at a charged site gives the highest achievable occupancy and the worst achievable oral bioavailability, and the two cannot be separated. When the therapeutic requirement is immediate, complete and quickly reversible blockade, accepting intravenous-only administration is the right trade — and that is the only situation in which this design wins.',
        keyNumber: 'Phosphate oxygens to Tyr259 2.50 Å, Tyr105 2.66 Å, Arg256 2.72 Å, Lys280 2.78 Å, Arg93 2.83 Å (PDB 4PXZ).',
        breaksIf:
          'The phosphates are removed — which is exactly what ticagrelor does, trading direct competition for oral absorption.',
      },
    },
    {
      id: 'dichloromethylene-bridge',
      label: 'The dichloromethylene bridge (why it is not hydrolysed)',
      roleType: 'PD',
      smarts: '[Cl][CX4]([Cl])([PX4])[PX4]',
      question:
        'A real triphosphate would be destroyed in seconds. Click the group that replaces the bond the enzymes cut.',
      hint: 'A carbon carrying two chlorines, sitting between two phosphorus atoms.',
      wrongClickNote: 'That is the dichloromethylene bridge replacing a phosphoanhydride oxygen.',
      explanation:
        'Ectonucleotidases hydrolyse the P–O–P phosphoanhydride bond. Replacing that bridging oxygen with a CCl₂ group gives a P–C–P linkage, which no phosphatase can cleave, and the two chlorines tune the acidity of the remaining phosphates to match the natural ligand.',
      whyItMustBeThere:
        'Without it the drug would have the pharmacodynamics it has and a half-life of seconds in the wrong sense — destroyed by enzymes rather than cleared. The bisphosphonate-style P–C–P linkage is the standard way to make a non-hydrolysable nucleotide, and it is what converts an ATP analogue into something with a usable three-to-six-minute half-life governed by plasma dephosphorylation of the remaining labile positions.',
      bindingTheory: {
        interactionType: 'steric-mimic',
        partner: 'The same phosphate basin — the bridge is isosteric with the oxygen it replaces and sits in its place.',
        theory:
          'Replacing a hydrolysable heteroatom bridge with a substituted carbon is the classic non-hydrolysable-nucleotide strategy. Halogenating that carbon restores the electron withdrawal the oxygen provided, so the phosphate pKa values stay close to the natural ligand’s and the charge state at physiological pH is preserved.',
        breaksIf:
          'The bridge reverts to oxygen, making the molecule an ordinary nucleotide that ectonucleotidases destroy before it can act.',
      },
    },
    {
      id: 'purine-thioethers',
      label: 'The purine thioether substituents',
      roleType: 'PD',
      smarts: '[F][CX4]([F])([F])',
      question:
        'Click the trifluoropropyl group — part of the bulk that converts an agonist into an antagonist.',
      hint: 'A carbon bearing three fluorines, at the end of a chain attached through a sulfur to the purine.',
      wrongClickNote: 'That is the trifluoropropylthio group on the purine.',
      explanation:
        'Cangrelor carries two large thioether substituents on the adenine — a methylthioethylamino group and this trifluoropropylthio group. Bulky substituents at these purine positions are what turn ADP analogues from agonists into antagonists: the molecule still binds, but can no longer drive the conformational change that activates the receptor.',
      whyItMustBeThere:
        'Binding and activating are separable, and this is where they were separated. Ticagrelor carries a propylthio group at the equivalent position and 2-methylthio-ADP, the agonist in the reference structure, carries a methylthio — the progression from small to large substituent at that one position tracks the progression from full agonist to antagonist.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'Lipophilic regions bordering the nucleotide basin; the specific subpocket was not verified from a cangrelor structure.',
        theory:
          'Adding bulk to an agonist at a position the receptor can accommodate but not close around is a general route to antagonism. The ligand occupies the site and prevents the agonist-induced rearrangement, which is why so many nucleotide-receptor antagonists are simply substituted versions of the natural ligand.',
        breaksIf: 'The substituents are reduced to small groups, which gives an agonist back.',
      },
    },
    {
      id: 'ribose-diol',
      label: 'The ribose diol',
      roleType: 'CORE',
      smarts: '[OX2H][CX4][CX4][OX2H]',
      question: 'Click the two adjacent hydroxyls on the sugar ring.',
      hint: 'Two –OH groups on neighbouring carbons of the five-membered oxygen-containing ring.',
      wrongClickNote: 'Those are the 2′,3′-hydroxyls of the ribose.',
      explanation:
        'A genuine ribose, unlike ticagrelor’s carbocyclic imitation. In the reference structure His187 hydrogen-bonds one of these hydroxyls at 2.85 Å.',
      whyItMustBeThere:
        'It is the part of the nucleotide that did not need changing. Comparing the three drugs in this family is instructive: cangrelor keeps the real ribose and the real phosphates, ticagrelor keeps a diol on a carbocycle and no phosphates, and the thienopyridines keep nothing at all. The further a drug departs from the agonist, the more orally usable it becomes and the less directly it competes.',
    },
  ],
  relatives: [
    {
      drugKey: 'adenosinediphosphate',
      name: 'ADP (the agonist being displaced)',
      smiles: ADP,
      changedSmarts: '[NX3;H2]c',
      whatChanged:
        'A free adenine amino group where cangrelor carries a bulky thioether, two phosphates instead of three, and a hydrolysable P–O–P bridge.',
      whatItBuys:
        'The template. Cangrelor is ADP with three defects engineered in — bulk at the purine so it cannot activate, a non-hydrolysable bridge so it survives, and an extra phosphate for affinity. It is one of the clearest examples in pharmacology of an antagonist built by deliberately spoiling an agonist rather than by screening.',
    },
    {
      drugKey: 'ticagrelor',
      name: 'Ticagrelor (the opposite trade)',
      smiles: TICAGRELOR,
      changedSmarts: '[OX2H][CX4][CX4][OX2H]',
      whatChanged:
        'The phosphates are gone entirely and the ribose is replaced by a cyclopentane, while the purine-like bicycle and the diol are kept.',
      whatItBuys:
        'Oral activity, at the cost of direct competition. The pair makes the design space explicit: keep the phosphates and you get complete, instant, intravenous-only blockade; remove them and you get an oral drug that binds elsewhere and is reported as non-competitive. There is no version that is both.',
    },
  ],
  transferCheck: {
    drugKey: 'ticagrelor',
    name: 'Ticagrelor',
    smiles: TICAGRELOR,
    prompt:
      'Ticagrelor and cangrelor both block P2Y12 and were both designed from ADP, yet one is oral and one intravenous. Click the feature ticagrelor kept that cangrelor also kept.',
    answerSmarts: '[OX2H][CX4][CX4][OX2H]',
    explanation:
      'The adjacent diol — ADP’s ribose hydroxyls, which His187 contacts at 2.85 Å in the receptor structure. Both drugs retained it, because it is cheap recognition that costs nothing in absorption. What they did differently is the phosphates: cangrelor kept them and made them indestructible, gaining direct competition and losing oral activity; ticagrelor deleted them and put a carbocycle under the diol, gaining oral activity and a non-competitive mechanism. Same starting molecule, same retained recognition element, opposite decisions about the charged end.',
    hint: 'Two –OH groups on adjacent carbons of the five-membered ring. On ticagrelor that ring is all carbon.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB name search for cangrelor returns nothing (2026-12-16). RCSB 4PXZ: X-ray 2.5 A, human P2Y12-b562RIL with 2MeSADP (component 6AD, a 2-methylthio-ADP). The 8 quoted values reproduce from the mmCIF as pair distances to 0.01 A. Earlier note retained: NO cangrelor-bound structure exists — a PDB chemical-dictionary search for "cangrelor" returns nothing. Every contact quoted is measured from PDB 4PXZ, which contains 2-METHYLTHIO-ADP, an agonist analogue. The claim that cangrelor presents the same phosphate chain to the same residues is inference from the close structural similarity, not an observation.',
    'The assignment of antagonism specifically to bulky purine thioether substituents is standard nucleotide-receptor SAR and was not verified here; the progression from methylthio (agonist) through propylthio (ticagrelor) to the larger cangrelor substituents is a structural observation offered as supporting evidence, not proof.',
    'That ectonucleotidases hydrolyse the phosphoanhydride bond and that a P-C-P bridge resists them is standard nucleotide chemistry, stated without a cited source.',
    'Checked 2026-12-16: VERIFIED against the KENGREAL FDA label (openFDA, 2025): platelet inhibition occurs within 2 minutes of the bolus plus infusion; platelet function returns to normal within 1 hour of stopping; average elimination half-life about 3-6 minutes.',
    'The attribution of the dichloro substitution to restoring phosphate acidity is chemical reasoning, not a measured pKa comparison.',
    'Checked 2026-12-16: VERIFIED that all 3 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: Cangrelor and ADP each carry several stereocentres that the flat SMILES does not carry. For a ribose whose 2′,3′ configuration is the recognition element, the 2D depiction cannot show what the lesson argues.',
  ],
  alsoSee: ['endogenous_p2y12_agonists', 'cyclopentyltriazolopyrimidine_p2y12_antagonists'],
};
