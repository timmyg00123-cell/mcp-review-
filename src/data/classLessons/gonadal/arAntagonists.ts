import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const BICALUTAMIDE = 'CC(CS(=O)(=O)C1=CC=C(C=C1)F)(C(=O)NC2=CC(=C(C=C2)C#N)C(F)(F)F)O';
const ENZALUTAMIDE =
  'CC1(C(=O)N(C(=S)N1C2=CC(=C(C=C2)C(=O)NC)F)C3=CC(=C(C=C3)C#N)C(F)(F)F)C';
const TESTOSTERONE = 'CC12CCC3C(C1CCC2O)CCC4=CC(=O)CCC34C';
const ABIRATERONE = 'CC12CCC(CC1=CCC3C2CCC4(C3CC=C4C5=CN=CC=C5)C)O';

export const AR_ANTAGONISTS_LESSON: ClassLesson = {
  classId: 'ar_antagonists',
  title: 'Androgen Receptor Antagonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The androgen receptor ligand pocket — the one testosterone occupies, where Arg752 holds the 3-ketone (Gln711 nearby) and Asn705 and Thr877 hold the 17β-hydroxyl. No co-structure of either drug was examined; the comparison is with the measured testosterone complex.',
    intendedEffect:
      'Block androgen-driven transcription in prostate tissue. The newer agents go further than competitive occupancy: they also impair nuclear translocation of the receptor and its recruitment to DNA, which is why they retain activity when the older antiandrogens fail.',
    problemSolved:
      'Prostate cancer, at every stage from first-line androgen blockade to castration-resistant disease. The structural interest of the class is that it abandoned the steroid scaffold entirely — these drugs look nothing like testosterone and bind the same pocket.',
  },
  prototype: {
    drugKey: 'bicalutamide',
    name: 'Bicalutamide',
    smiles: BICALUTAMIDE,
    cid: 2375,
    pharmacophoreSummary:
      'A non-steroidal anilide: a tertiary alcohol on a carbon bearing a methyl and a sulfonyl-linked fluorophenyl, amide-linked to a cyanophenyl with a trifluoromethyl. Flat, small, and with no ring system in common with a steroid at all.',
  },
  pieces: [
    {
      id: 'anilide',
      label: 'The anilide (the steroid substitute)',
      roleType: 'PD',
      smarts: '[NX3;H1]([CX3]=O)c',
      question:
        'This drug binds the pocket testosterone occupies while sharing none of its rings. Click the amide that replaces the steroid core.',
      hint: 'A C=O with an N–H, joining the two halves of the molecule.',
      wrongClickNote: 'That is the anilide linkage.',
      explanation:
        'A rigid planar amide holds a polar centre and two aryl groups at fixed angles, spanning roughly the length of a steroid. The receptor reads polar groups at both ends of a hydrophobic body, and an anilide with substituted arenes supplies exactly that without any fused rings.',
      whyItMustBeThere:
        'It is the scaffold, and the fact that it works is the point of the lesson. The androgen receptor pocket was long assumed to require a steroid; it turns out to require a particular distribution of polar and hydrophobic surface. Bicalutamide and enzalutamide both deliver that from flat acyclic frameworks, which also removes the cross-reactivity with the other steroid receptors that any steroid-based antiandrogen would have.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner:
          'The androgen receptor pocket, where testosterone\u2019s anchors are Arg752 at the A-ring end and Asn705 and Thr877 at the D-ring end (PDB 2AM9). No bicalutamide structure was examined.',
        theory:
          'Non-steroidal ligands for steroid receptors work because what the pocket recognises is a pattern of contacts at a spacing, not a ring system. Abandoning the steroid is usually worth it, because a steroid scaffold brings affinity for the whole receptor family with it.',
        breaksIf: 'The amide is N-methylated or reduced, freeing the rotation that fixes the geometry.',
      },
    },
    {
      id: 'tertiary-hydroxyl',
      label: 'The tertiary hydroxyl',
      roleType: 'PD',
      smarts: '[OX2H][CX4]([CH3])',
      question: 'Click the hydroxyl on the fully substituted carbon.',
      hint: 'An –OH on a carbon bearing a methyl and no hydrogen.',
      wrongClickNote: 'That is the tertiary alcohol.',
      explanation:
        'The molecule’s principal hydrogen-bond donor, occupying the role testosterone’s 17β-hydroxyl plays at the Asn705 and Thr877 end of the pocket. Being tertiary, it also cannot be oxidised.',
      whyItMustBeThere:
        'It is both a contact and a metabolic block — the same dual role the tertiary alcohols in tiotropium and montelukast play. It is also the molecule\u2019s stereocentre, and bicalutamide is marketed as the racemate even though the (R)-enantiomer carries essentially all the activity.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Inferred to be the Asn705 and Thr877 region, where testosterone\u2019s 17β-hydroxyl binds at 2.66 and 2.82 Å (PDB 2AM9).',
        theory:
          'When a non-steroidal ligand replaces a steroid, the polar groups usually map onto the steroid\u2019s own anchors even when the scaffold does not. Identifying which group plays which role is the quickest way to rationalise an unfamiliar antagonist.',
        breaksIf: 'The hydroxyl is removed, or the active (R)-configuration inverted.',
      },
    },
    {
      id: 'cyano-cf3-aryl',
      label: 'The cyano and trifluoromethyl aryl ring',
      roleType: 'PD',
      smarts: '[CX2]#[NX1]',
      question:
        'Click the nitrile — on the ring that both drugs in this class share almost exactly.',
      hint: 'A carbon triple-bonded to a nitrogen, on the aromatic ring.',
      wrongClickNote: 'That is the nitrile on the cyanophenyl ring.',
      explanation:
        'A 4-cyano-3-trifluoromethylphenyl group appears in bicalutamide, enzalutamide, nilutamide and apalutamide — the entire non-steroidal antiandrogen class. The nitrile is a compact hydrogen-bond acceptor and the trifluoromethyl is lipophilic bulk that blocks metabolism.',
      whyItMustBeThere:
        'Conservation across an entire class while the rest of the molecule is redesigned is the signature of a genuine pharmacophore. If you recognise a 4-cyano-3-trifluoromethylphenyl anilide, you are looking at an antiandrogen — it is one of the most reliable structural tells in oncology pharmacology.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Inferred to occupy the A-ring end of the pocket, near Arg752 and Gln711; not measured.',
        theory:
          'A nitrile is among the smallest hydrogen-bond acceptors available and substitutes well for a ketone where space is tight. Pairing it with an ortho trifluoromethyl both tunes the ring electronics and protects the position from oxidation.',
        breaksIf: 'The nitrile is removed or the trifluoromethyl replaced by hydrogen, costing affinity and metabolic stability.',
      },
    },
    {
      id: 'sulfonyl-fluorophenyl',
      label: 'The sulfonyl-linked fluorophenyl',
      roleType: 'PK',
      smarts: '[SX4](=O)(=O)c',
      question: 'Click the sulfonyl group joining the second aromatic ring.',
      hint: 'A sulfur with two double-bonded oxygens, attached to a benzene ring.',
      wrongClickNote: 'That is the sulfonyl linking the fluorophenyl group.',
      explanation:
        'A metabolically robust polar linker. Bicalutamide is cleared slowly — a half-life of around a week — and is given once daily, with the (R)-enantiomer accumulating because it is cleared much more slowly than the (S).',
      whyItMustBeThere:
        'It is the part enzalutamide replaced. Where bicalutamide has a sulfonyl-linked fluorophenyl, enzalutamide has a thiohydantoin ring, and that change converted a drug that fails in castration-resistant disease into one that works. Bicalutamide can even become an AGONIST when AR is amplified or mutated at Thr877 — the residue the androgen lesson measures at 2.82 Å — which is the classic withdrawal response.',
    },
  ],
  relatives: [
    {
      drugKey: 'enzalutamide',
      name: 'Enzalutamide (the second generation)',
      smiles: ENZALUTAMIDE,
      changedSmarts: '[NX3][CX3]=[SX1]',
      whatChanged:
        'The sulfonyl-fluorophenyl arm is replaced by a thiohydantoin ring bearing a methylamide-substituted fluorophenyl; the cyano-trifluoromethylphenyl is kept exactly.',
      whatItBuys:
        'Activity where bicalutamide fails. Enzalutamide binds with higher affinity and, crucially, also blocks nuclear translocation of the receptor and its binding to DNA — so it does not become an agonist when AR is amplified. It improves survival in castration-resistant prostate cancer. The price is seizures in a small fraction, from off-target GABA-A antagonism, and marked fatigue.',
    },
    {
      drugKey: 'testosterone',
      name: 'Testosterone (the ligand being displaced)',
      smiles: TESTOSTERONE,
      changedSmarts: '[CX3](=O)[CX3]=[CX3]',
      whatChanged:
        'A fused tetracyclic steroid with a 3-ketone and a 17β-hydroxyl — no rings in common with either antagonist.',
      whatItBuys:
        'The measurement these lessons rest on. Testosterone\u2019s anchors are Arg752 at 2.82 Å and Asn705 and Thr877 at 2.66 and 2.82 Å; Gln711 is 5.05 Å away in this structure. The antiandrogens must satisfy those same regions with a nitrile and a tertiary alcohol on a flat anilide — which they evidently do, and which is why a non-steroidal scaffold can displace a steroid.',
    },
    {
      drugKey: 'abiraterone',
      name: 'Abiraterone (blocking supply instead)',
      smiles: ABIRATERONE,
      changedSmarts: '[nX2]',
      whatChanged:
        'A steroid again, but aimed at CYP17A1 — the enzyme that makes androgens — rather than at the receptor.',
      whatItBuys:
        'The complementary strategy, and the reason both exist. Blocking the receptor leaves androgen synthesis intact and selects for receptor amplification; blocking synthesis leaves the receptor intact and selects for ligand-independent signalling. The two are used in sequence in castration-resistant disease, and understanding why requires seeing that they act at different points on the same axis.',
    },
  ],
  transferCheck: {
    drugKey: 'enzalutamide',
    name: 'Enzalutamide',
    smiles: ENZALUTAMIDE,
    prompt:
      'Enzalutamide replaced the half of bicalutamide that was failing. Click the thiocarbonyl of its new ring — then recall which half was kept unchanged.',
    answerSmarts: '[NX3][CX3]=[SX1]',
    explanation:
      'The thiohydantoin\u2019s C=S. Enzalutamide keeps bicalutamide\u2019s 4-cyano-3-trifluoromethylphenyl group exactly — the conserved pharmacophore of every non-steroidal antiandrogen — and replaces the sulfonyl-fluorophenyl arm with this thiohydantoin. That change raises affinity and adds blockade of nuclear translocation and DNA binding, so the drug does not flip to agonism when the receptor is amplified or mutated at Thr877. Half the molecule is the recognition element and was untouchable; the other half was the problem, and was redesigned.',
    hint: 'A carbon double-bonded to sulfur, inside the five-membered ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). 2AM9 is human AR with testosterone (see androgens note). The bicalutamide-containing entry 1Z95 (RCSB: X-ray 1.8 A, AR ligand-binding domain W741L MUTANT with R-bicalutamide, component 198) exists but was not measured; it is a mutant in which the 741 site is changed, so it would need caution if used. No enzalutamide structure was searched for in this pass. Earlier note retained: NO co-structure of bicalutamide or enzalutamide was examined. Every distance quoted belongs to TESTOSTERONE in PDB 2AM9, and the mapping of the nitrile and tertiary alcohol onto testosterone’s anchor regions is INFERENCE from the pharmacophore, not an observation. A reviewer should treat those assignments as hypotheses. Checked 2026-12-15: bicalutamide-bound androgen receptor structures exist (for example PDB 1Z95 and 4OJB); none was found for enzalutamide. None was examined for this lesson.',
    'That enzalutamide additionally blocks nuclear translocation and DNA binding, and that this is why it retains activity when bicalutamide fails, is the standard published account and was not verified here.',
    'The bicalutamide withdrawal response and its attribution to AR amplification or Thr877 mutation is standard prostate cancer pharmacology; Thr877 is named because it appears in the measured testosterone contacts, but the mutation data were not checked.',
    'Checked 2026-12-15 against the FDA label: bicalutamide half-life is about 5.8 days in the label table, consistent with about a week, and seizure is listed in the enzalutamide label. The stereoselective clearance favouring (R)-bicalutamide and the GABA-A attribution were not checked.',
    'Nilutamide and apalutamide are named as sharing the cyano-trifluoromethylphenyl group but are not in this module\u2019s drug list.',
    'The sequencing argument for abiraterone and enzalutamide, and the resistance mechanisms each selects for, is standard clinical reasoning stated without citation.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: Bicalutamide is drawn FLAT and is marketed as the racemate with activity residing in the (R)-enantiomer; the depiction cannot show that.',
  ],
  alsoSee: ['androgens', 'steroidogenesis_inhibitors'],
};
