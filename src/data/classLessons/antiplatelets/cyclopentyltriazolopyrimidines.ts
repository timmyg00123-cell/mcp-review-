import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const TICAGRELOR =
  'CCCSC1=NC(=C2C(=N1)N(N=N2)C3CC(C(C3O)O)OCCO)NC4CC4C5=CC(=C(C=C5)F)F';
const ADP = 'C1=NC(=C2C(=N1)N(C=N2)C3C(C(C(O3)COP(=O)(O)OP(=O)(O)O)O)O)N';
const CLOPIDOGREL = 'COC(=O)C(C1=CC=CC=C1Cl)N2CCC3=C(C2)C=CS3';
const CANGRELOR =
  'CSCCNC1=C2C(=NC(=N1)SCCC(F)(F)F)N(C=N2)C3C(C(C(O3)COP(=O)(O)OP(=O)(C(P(=O)(O)O)(Cl)Cl)O)O)O';

export const CYCLOPENTYLTRIAZOLOPYRIMIDINES_LESSON: ClassLesson = {
  classId: 'cyclopentyltriazolopyrimidine_p2y12_antagonists',
  title: 'Cyclopentyltriazolopyrimidine P2Y12 Antagonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The P2Y12 receptor (UniProt Q9H244), bound reversibly and — unusually — at a site that only partly overlaps the one ADP uses. Ticagrelor is widely described as a non-competitive or allosteric antagonist rather than a simple competitor.',
    intendedEffect:
      'Block ADP-driven amplification of platelet activation without modifying the receptor. Because nothing is consumed and no covalent bond is formed, inhibition tracks plasma concentration: it is deeper than clopidogrel’s at steady state and it wears off within days of stopping rather than requiring new platelets.',
    problemSolved:
      'Acute coronary syndrome, where in PLATO it reduced cardiovascular death compared with clopidogrel. It solves clopidogrel’s two structural problems at once — no prodrug activation and therefore no CYP2C19 genotype dependence, and reversibility that allows surgery after a shorter interruption.',
  },
  prototype: {
    drugKey: 'ticagrelor',
    name: 'Ticagrelor',
    smiles: TICAGRELOR,
    cid: 9871419,
    pharmacophoreSummary:
      'A triazolopyrimidine bearing a propylthio group and a difluorophenylcyclopropylamine, attached to a cyclopentane diol with a hydroxyethoxy arm. Look at it beside ADP: same purine-like bicycle, same five-membered ring with a diol, and no phosphates at all. It is a nucleoside shape without the nucleotide charge.',
  },
  pieces: [
    {
      id: 'triazolopyrimidine',
      label: 'The triazolopyrimidine (ADP’s bicycle, redrawn)',
      roleType: 'PD',
      smarts: '[nX2]',
      question:
        'Click the ring nitrogens of the fused bicycle, then set this molecule beside ADP and look for the resemblance.',
      hint: 'The nitrogens inside the two fused aromatic rings.',
      wrongClickNote: 'Those are the ring nitrogens of the triazolopyrimidine.',
      explanation:
        'A triazolopyrimidine is an aza-analogue of the adenine purine — an extra ring nitrogen in place of a carbon. The receptor’s nucleotide-binding basin is lined with basic and aromatic residues: Arg93, Tyr105, His187, Arg256, Tyr259, Gln263 and Lys280 in the structure solved with an ADP analogue.',
      whyItMustBeThere:
        'It is the recognition element inherited from the natural ligand, and it is why a drug designed from ADP ended up at a partly different site. Ticagrelor keeps enough of the nucleoside shape to be recognised and discards the phosphates, which is what makes it orally absorbable where a real nucleotide is not.',
      bindingTheory: {
        interactionType: 'pi-stacking',
        partner:
          'The aromatic and basic lining of the P2Y12 pocket — Tyr105, Tyr109, Tyr259, Phe106 and Phe252 among them, with Arg256 and Lys280 nearby.',
        theory:
          'Designing an antagonist from an agonist usually means keeping the recognition scaffold and removing whatever drives activation. Here the phosphates were removed, and the resulting molecule binds in a manner reported as non-competitive — a reminder that keeping a ligand’s shape does not guarantee keeping its binding mode.',
        keyNumber:
          'In the non-nucleotide antagonist structure the same basin is used more loosely: Arg256 3.18 Å, Lys280 3.20 Å, Tyr109 3.29 Å, Asn159 3.52 Å (PDB 4NTJ), against 2.50-2.85 Å for the ADP analogue (PDB 4PXZ).',
        breaksIf: 'The bicycle is replaced by a single ring, losing the nucleoside recognition entirely.',
      },
    },
    {
      id: 'cyclopentane-diol',
      label: 'The cyclopentane diol (the ribose that is not a ribose)',
      roleType: 'PD',
      smarts: '[OX2H][CX4][CX4][OX2H]',
      question:
        'Click the two adjacent hydroxyls on the five-membered ring, and ask what ADP has in exactly that position.',
      hint: 'Two –OH groups on neighbouring carbons of the saturated five-membered ring.',
      wrongClickNote: 'That is the cyclopentane diol — ADP’s ribose hydroxyls, on a carbocycle.',
      explanation:
        'ADP carries a ribose with a 2′,3′-diol; ticagrelor carries a cyclopentane with the same diol. In the ADP-analogue structure His187 hydrogen-bonds one of those ribose hydroxyls at 2.85 Å, so the diol is a genuine recognition feature and not decoration.',
      whyItMustBeThere:
        'Replacing the ribose oxygen with a carbon is the classic carbocyclic-nucleoside trick: the shape and the hydroxyls are preserved while the glycosidic bond, which nucleosidases and phosphorylases attack, is removed. The molecule looks enough like a nucleoside to bind and is not metabolised like one.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'His187 of P2Y12, which contacts the corresponding ribose hydroxyl of the ADP analogue at 2.85 Å (PDB 4PXZ).',
        theory:
          'A carbocyclic ring is isosteric with a furanose but chemically inert at the position that matters. It is the standard way to build a nucleoside mimic with metabolic stability, and the retained diol is what keeps the recognition.',
        keyNumber: 'His187 ND1 to the ADP-analogue 2′-hydroxyl 2.85 Å (PDB 4PXZ).',
        breaksIf: 'Either hydroxyl is removed or inverted, costing the recognition contact.',
      },
    },
    {
      id: 'difluorophenyl-cyclopropyl',
      label: 'The difluorophenylcyclopropylamine arm',
      roleType: 'PD',
      smarts: '[F]c',
      question:
        'Click the two fluorines, on the arm that has no counterpart in ADP at all.',
      hint: 'Two halogens on the benzene ring at the end of the cyclopropyl arm.',
      wrongClickNote: 'Those are the fluorines on the difluorophenylcyclopropyl arm.',
      explanation:
        'This arm is pure medicinal chemistry with no natural-ligand counterpart. The rigid cyclopropyl holds the difluorophenyl in a lipophilic region, and the fluorines add binding and block metabolism on that ring.',
      whyItMustBeThere:
        'It is where the affinity and the non-competitive character are generally attributed, since it reaches beyond the nucleotide basin. It is also one reason ticagrelor is dosed twice daily: the molecule is large and substantially metabolised by CYP3A4 to an active metabolite, so strong CYP3A4 inhibitors and inducers both matter.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'A lipophilic region adjacent to the nucleotide basin; the specific subpocket was not verified from a ticagrelor structure.',
        theory:
          'Extending a ligand beyond the natural binding site is the usual route to both higher affinity and a changed mechanism. A substituent that occupies space the agonist never touches can block activation without competing for the agonist contacts — which is what non-competitive antagonism means structurally.',
        breaksIf: 'The arm is removed, leaving a weak nucleoside analogue.',
      },
    },
    {
      id: 'propylthio-group',
      label: 'The propylthio group',
      roleType: 'PK',
      smarts: '[CH2][SX2]c',
      question: 'Click the sulfur-containing chain on the pyrimidine ring.',
      hint: 'A three-carbon chain attached through a sulfur to the aromatic ring.',
      wrongClickNote: 'That is the propylthio group.',
      explanation:
        'A thioether substituent at the position ADP analogues often carry a methylthio group — 2-methylthio-ADP, the ligand in the reference structure, has exactly that. Extending it to propyl adds lipophilicity and affinity.',
      whyItMustBeThere:
        'It is a direct borrowing from nucleotide pharmacology, and it illustrates how the molecule was built: take the agonist, keep the bicycle, the diol and the 2-thioether, delete the phosphates, and add a lipophilic arm. The result is orally active where the parent nucleotide is not, because the phosphates were the obstacle all along.',
    },
  ],
  relatives: [
    {
      drugKey: 'adenosinediphosphate',
      name: 'ADP (the natural agonist)',
      smiles: ADP,
      changedSmarts: '[PX4](=O)([OX2H])[OX2H]',
      whatChanged:
        'The phosphates ticagrelor discarded, and a genuine ribose and adenine in place of the carbocycle and triazolopyrimidine.',
      whatItBuys:
        'The reason the drug is shaped as it is. Every contact measured in the P2Y12 structure is to the diphosphate — Tyr259 at 2.50 Å, Tyr105 2.66 Å, Arg256 2.72 Å, Lys280 2.78 Å, Arg93 2.83 Å. Ticagrelor keeps the recognition scaffold and throws away precisely the part that makes the strongest contacts, which is why it is reported as non-competitive rather than as a simple rival for the same contacts.',
    },
    {
      drugKey: 'clopidogrel',
      name: 'Clopidogrel (the irreversible comparison)',
      smiles: CLOPIDOGREL,
      changedSmarts: 'c1ccsc1',
      whatChanged:
        'A thienopyridine prodrug that forms a covalent disulfide, with no resemblance to a nucleotide at all.',
      whatItBuys:
        'The contrast that explains why both drugs exist. Clopidogrel must be activated by CYP2C19 and then blocks the receptor permanently; ticagrelor needs no activation and blocks reversibly. One gives once-daily dosing and a genotype problem, the other twice-daily dosing and dyspnoea — and ticagrelor allows surgery after a shorter interruption because function returns as the drug clears.',
    },
    {
      drugKey: 'cangrelor',
      name: 'Cangrelor (the nucleotide kept whole)',
      smiles: CANGRELOR,
      changedSmarts: '[Cl][CX4]([Cl])([PX4])[PX4]',
      whatChanged:
        'The opposite design choice — keep the triphosphate and make it indestructible, rather than discard it.',
      whatItBuys:
        'The complementary solution. Cangrelor retains the charged phosphate chain, so it competes directly at the ADP contacts and cannot be given orally; its compensation is a half-life of minutes and intravenous titration. Set beside ticagrelor it shows two valid answers to the same problem — remove the phosphates for oral use, or stabilise them for instant onset and offset.',
    },
  ],
  transferCheck: {
    drugKey: 'adenosinediphosphate',
    name: 'ADP',
    smiles: ADP,
    prompt:
      'Ticagrelor was designed from this molecule. Click the part of ADP that ticagrelor deliberately does NOT have.',
    answerSmarts: '[PX4](=O)([OX2H])[OX2H]',
    explanation:
      'The diphosphate. Every strong contact in the P2Y12 structure is made by these phosphate oxygens — six hydrogen bonds and salt bridges between 2.50 and 2.85 Å to a basin of tyrosines, arginines and a lysine. They are also what makes a nucleotide impossible to give by mouth: too charged to absorb, and hydrolysed by ectonucleotidases within seconds. Ticagrelor keeps the bicycle, the diol and the 2-thioether and throws the phosphates away, which costs it the agonist contacts and buys oral activity — and is why it is described as non-competitive rather than as a direct rival.',
    hint: 'The two phosphorus atoms and their oxygens, at the end of the chain leaving the sugar.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED. RCSB ticagrelor component TIQ occurs only in 5ALB and 5ALC, both antibody-Fab complexes (ticagrelor antidote candidates, X-ray 2.16 and 1.7 A). 4PXZ holds 2MeSADP; 4NTJ (X-ray 2.62 A) is human P2Y12 with the antagonist AZD1283 (component AZJ). The 10 quoted distances reproduce from the mmCIF to 0.01 A. Earlier note retained: NO ticagrelor-bound P2Y12 structure was used. The PDB component for ticagrelor (TIQ) appears only in entries 5ALB and 5ALC, which are complexes with MEDI2452 — the antibody reversal agent — not with the receptor. All P2Y12 contacts quoted come from PDB 4PXZ (2-methylthio-ADP, an agonist) and PDB 4NTJ (AZD1283, an unrelated non-nucleotide antagonist), neither of which is ticagrelor.',
    'The description of ticagrelor as non-competitive or allosteric, and the attribution of that to the difluorophenylcyclopropyl arm reaching beyond the nucleotide basin, is standard literature summary and is NOT supported by any structure examined here.',
    'The structural parallels drawn with ADP — aza-purine bicycle, cyclopentane replacing ribose while keeping the diol, propylthio echoing 2-methylthio — are genuine observations from the two SMILES and were confirmed by SMARTS matching.',
    'Checked 2026-12-16: VERIFIED from the primary abstract, Wallentin et al., N Engl J Med 2009 (PMID 19717846): at 12 months the composite of vascular death, MI or stroke was 9.8% with ticagrelor vs 11.7% with clopidogrel (HR 0.84, P<0.001); vascular death 4.0% vs 5.1% (P=0.001); all-cause death 4.5% vs 5.9%; total major bleeding similar (11.6% vs 11.2%), but non-CABG major bleeding higher with ticagrelor (4.5% vs 3.8%, P=0.03).',
    'Checked 2026-12-15 against the FDA label: ticagrelor is dosed 90 mg twice daily, and dyspnoea is reported more often than with control agents. The CYP3A4 route to an active metabolite and the dyspnoea incidence figure were not found in the text retrieved.',
    'Checked 2026-12-16: PARTIAL. The ticagrelor FDA label (openFDA, 2026) has a boxed warning that stopping ticagrelor increases the risk of subsequent cardiovascular events, and describes an offset-of-inhibition study against clopidogrel after 6 weeks of treatment; the specific preoperative interruption interval was not retrieved. Earlier note retained: The claim that reversibility permits a shorter preoperative interruption is standard practice guidance, not verified here.',
    'Checked 2026-12-15: PubChem gives ticagrelor six defined stereocentres (four on the cyclopentane, two on the cyclopropane), not four; ADP has several, none of which the flat SMILES carries. For a molecule whose design rests on mimicking a ribose diol in three dimensions, the 2D depiction understates the argument considerably.',
  ],
  alsoSee: ['thienopyridines', 'nucleotide_p2y12_antagonists'],
};
