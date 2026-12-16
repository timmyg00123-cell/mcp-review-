import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem (stereocentres dropped for 2D rendering).
const DEXAMETHASONE = 'CC1CC2C3CCC4=CC(=O)C=CC4(C3(C(CC2(C1(C(=O)CO)O)C)O)F)C';
const HYDROCORTISONE = 'CC12CCC(=O)C=C1CCC3C2C(CC4(C3CCC4(C(=O)CO)O)C)O';
const PREDNISOLONE = 'CC12CC(C3C(C1CCC2(C(=O)CO)O)CCC4=CC(=O)C=CC34C)O';
const PREDNISONE = 'CC12CC(=O)C3C(C1CCC2(C(=O)CO)O)CCC4=CC(=O)C=CC34C';
const FLUTICASONE = 'CC1CC2C3CC(C4=CC(=O)C=CC4(C3(C(CC2(C1(C(=O)SCF)O)C)O)F)C)F';

export const GLUCOCORTICOIDS_LESSON: ClassLesson = {
  classId: 'glucocorticoids',
  title: 'Glucocorticoids',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The glucocorticoid receptor (GR, UniProt P04150), a cytoplasmic nuclear receptor held folded around chaperones until hormone arrives. Ligand binding releases it, it dimerises and enters the nucleus, and the ligand-binding pocket closes completely around the steroid.',
    intendedEffect:
      'Two transcriptional programmes at once. Transactivation switches genes on — including the metabolic ones that cause the adverse effects — while transrepression damps NF-κB and AP-1 and delivers most of the anti-inflammatory benefit. Separating the two has been the goal of the field for forty years and has never been achieved in a marketed drug, which is why the side effects are not a formulation problem.',
    problemSolved:
      'Almost everything inflammatory or immune, plus genuine adrenal replacement. The cost is a predictable syndrome: hyperglycaemia, osteoporosis, skin and muscle thinning, and suppression of the patient’s own axis, so chronic therapy cannot simply be stopped. Dose, duration and route are therefore the whole clinical art of this class.',
  },
  prototype: {
    drugKey: 'dexamethasone',
    name: 'Dexamethasone',
    smiles: DEXAMETHASONE,
    cid: 5743,
    pharmacophoreSummary:
      'The four-ring steroid skeleton with an enone at one end and a two-carbon ketol side chain at the other, carrying hydroxyls at C11, C17 and C21. Every oxygen on this molecule makes a measured hydrogen bond to the receptor. The added fluorine and methyl are the synthetic improvements on cortisol.',
  },
  pieces: [
    {
      id: 'a-ring-enone',
      label: 'The A-ring 3-ketone (the anchor every steroid shares)',
      roleType: 'PD',
      smarts: '[CX3](=O)[CX3]=[CX3]',
      question:
        'One end of every steroid hormone is gripped the same way. Click the ketone conjugated to a ring double bond, at the far end from the side chain.',
      hint: 'A C=O inside the first ring, with a C=C right next to it.',
      wrongClickNote:
        'That is the A-ring 3-ketone, the conserved anchor of the steroid pharmacophore.',
      explanation:
        'Its oxygen is held by two residues at once: Arg611 at 2.90 Å and Gln570 at 2.96 Å, with a second Gln570 contact at 3.15 Å. The conjugated double bond holds this end of the molecule flat and fixes the ketone’s direction.',
      whyItMustBeThere:
        'This is the contact that defines a steroid receptor ligand. The same arginine-plus-glutamine pair grips the same 3-ketone in the mineralocorticoid receptor, at almost identical distances, which is exactly why selectivity between the two receptors is so hard to engineer: the anchor the chemist cannot remove is the one both receptors share.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Arg611 and Gln570 of GR, at the mouth of the ligand-binding pocket (PDB 4UDC numbering).',
        theory:
          'A buried nuclear-receptor pocket pins its ligand at both ends so that only one orientation is possible. An arginine and a glutamine converging on one carbonyl give a strong, directional anchor; conjugating that carbonyl into a ring enone removes the rotational freedom that would blur it.',
        keyNumber: '3-ketone O to Arg611 NH2 2.90 Å and Gln570 NE2 2.96 Å (PDB 4UDC).',
        breaksIf:
          'The ketone is reduced to an alcohol or the conjugation is removed — both cost most of the affinity, and no marketed glucocorticoid alters this end of the molecule.',
      },
    },
    {
      id: 'c21-hydroxyl',
      label: 'The C21 hydroxyl (the other end of the clamp)',
      roleType: 'PD',
      smarts: '[OX2H][CH2][CX3]=O',
      question:
        'Now click the opposite end: the primary alcohol on the short side chain, next to its ketone.',
      hint: 'An –OH on a CH₂ group, immediately beside a C=O, hanging off the last ring.',
      wrongClickNote: 'That is the C21 hydroxyl of the ketol side chain.',
      explanation:
        'It hydrogen-bonds to Thr739 at 2.80 Å, the shortest contact dexamethasone makes. The neighbouring C20 ketone adds two more at 3.28 Å, to Thr739 and to the Cys736 backbone nitrogen.',
      whyItMustBeThere:
        'With the 3-ketone it completes the two-point clamp, and its position at the deep end puts it against the part of the receptor that moves. This is also where esterification happens: hydrocortisone sodium succinate and the various phosphates are C21 esters, made water-soluble for injection and hydrolysed back to the free alcohol before they can bind anything.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Thr739 of GR, with the Cys736 backbone nitrogen contacting the adjacent C20 ketone (PDB 4UDC numbering).',
        theory:
          'The deep end of a nuclear-receptor pocket sits against helix 11 and the loop leading to helix 12, so contacts made there are the ones most directly coupled to whether the activation surface forms. A ligand that anchors the entrance but not the deep end tends to bind well and activate poorly.',
        keyNumber: 'C21-OH to Thr739 OG1 2.80 Å; C20 ketone to Thr739 OG1 and Cys736 N both 3.28 Å (PDB 4UDC).',
        breaksIf:
          'The C21 alcohol is removed — compare 11-deoxycorticosterone, which keeps it and is a mineralocorticoid, against analogues lacking it, which lose activity at both receptors.',
      },
    },
    {
      id: 'c11-hydroxyl',
      label: 'The 11β-hydroxyl (the one that must be reduced in, not out)',
      roleType: 'PD',
      smarts: '[OX2H][CX4H1]',
      question:
        'One hydroxyl sits on a ring carbon that still carries a hydrogen — a secondary alcohol in the middle of the skeleton. Click it.',
      hint: 'Three hydroxyls are present. This is the one on a ring CH, not the one on a CH₂ or the one on a fully substituted carbon.',
      wrongClickNote: 'That is the 11β-hydroxyl.',
      explanation:
        'It hydrogen-bonds to Asn564 at 2.91 Å, the third of the three polar anchors. Its orientation matters: the 11β configuration points it at the asparagine, and the 11α epimer does not reach.',
      whyItMustBeThere:
        'It is the switch that makes a glucocorticoid active, and the body uses it as one. Cortisone and prednisone carry an 11-ketone instead and are inactive until 11β-hydroxysteroid dehydrogenase type 1, mostly in liver, reduces it. That is why prednisone fails in severe liver disease where prednisolone works, and why topical hydrocortisone works on skin while topical cortisone does less.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Asn564 of GR (PDB 4UDC numbering).',
        theory:
          'A hydrogen bond to an amide side chain is geometrically fussy in a way a salt bridge is not — the donor has to arrive from the right direction. That is why stereochemistry at C11 is decisive here, and why an enzyme that simply changes the oxidation state at that carbon can act as an on-off switch for a whole drug class.',
        keyNumber: '11β-OH to Asn564 OD1 2.91 Å (PDB 4UDC).',
        breaksIf:
          'The hydroxyl is oxidised to the 11-ketone, which is precisely what makes cortisone and prednisone prodrugs.',
      },
    },
    {
      id: 'c17-hydroxyl',
      label: 'The 17α-hydroxyl (what makes it a glucocorticoid and not a mineralocorticoid)',
      roleType: 'PD',
      smarts: '[OX2H][CX4]([CX4])([CX4])[CX3]=O',
      question:
        'The last hydroxyl sits on a carbon with no hydrogen at all, where the side chain joins the rings. Click it, and ask what distinguishes this class from the mineralocorticoids.',
      hint: 'The –OH on the fully substituted carbon carrying the side chain.',
      wrongClickNote: 'That is the 17α-hydroxyl.',
      explanation:
        'It reaches Gln642 at 3.05 Å. Aldosterone has no 17α-hydroxyl, and 11-deoxycorticosterone has none either — the presence of this group is one of the features that shifts a steroid’s balance toward glucocorticoid rather than mineralocorticoid activity.',
      whyItMustBeThere:
        'It supplies a fourth anchor and, more importantly, it is a selectivity handle. Mineralocorticoid activity is the dose-limiting nuisance of the older steroids — hydrocortisone causes real sodium retention — and adding the 17α-hydroxyl plus the 16-methyl you can see next to it is much of how dexamethasone became essentially free of it.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Gln642 of GR (PDB 4UDC numbering).',
        theory:
          'Two receptors that share an anchor must be separated somewhere else. Substituents around C16 and C17 sit where GR and MR pockets genuinely differ, so this is the region medicinal chemistry has exploited to build steroids that act on one and not the other.',
        keyNumber: '17α-OH to Gln642 OE1 3.05 Å (PDB 4UDC).',
        breaksIf:
          'The hydroxyl is removed or esterified, which raises mineralocorticoid activity relative to glucocorticoid.',
      },
    },
    {
      id: 'nine-alpha-fluorine',
      label: 'The 9α-fluorine (one atom, a large multiplier)',
      roleType: 'PK',
      smarts: '[F]',
      question:
        'A single halogen was added to the cortisol skeleton and multiplied its potency several-fold. Click it.',
      hint: 'The only halogen on the molecule, on a ring-junction carbon.',
      wrongClickNote: 'That is the 9α-fluorine.',
      explanation:
        'Fluorine is small enough to sit at a ring-junction carbon without distorting the skeleton, and electronegative enough to withdraw electron density from the neighbouring 11β-hydroxyl, strengthening it as a hydrogen-bond donor to Asn564. It also slows metabolic inactivation at that end of the molecule.',
      whyItMustBeThere:
        'It is the most efficient single substitution in steroid chemistry, and it is indiscriminate: the same fluorine that raises glucocorticoid potency raises mineralocorticoid potency too. Fludrocortisone is cortisol plus this one atom and is used purely as a mineralocorticoid. Dexamethasone needs the 16-methyl and the 17α-hydroxyl alongside it to keep the balance where it wants it.',
    },
  ],
  relatives: [
    {
      drugKey: 'hydrocortisone',
      name: 'Hydrocortisone (cortisol, the natural hormone)',
      smiles: HYDROCORTISONE,
      changedSmarts: '[OX2H][CX4H1]',
      whatChanged:
        'The parent. No fluorine, no 16-methyl, and a single C4–C5 double bond instead of the 1,4-diene.',
      whatItBuys:
        'It is the reference point everything else is measured against — potency 1, duration about 8 hours, and appreciable mineralocorticoid activity, which is exactly what you want for adrenal replacement and exactly what you do not want for treating inflammation. Its C21 esters, the succinate and phosphate, are the injectable forms.',
    },
    {
      drugKey: 'prednisolone',
      name: 'Prednisolone',
      smiles: PREDNISOLONE,
      changedSmarts: '[CX3](=O)([CX3]=[CX3])[CX3]=[CX3]',
      whatChanged:
        'One extra double bond, between C1 and C2, turning the A-ring enone into a cross-conjugated dienone.',
      whatItBuys:
        'About four times the glucocorticoid potency with mineralocorticoid activity roughly halved, and a longer duration. The Δ1 bond flattens the A ring slightly, which fits GR better than MR — the single cheapest selectivity improvement available on this skeleton, and the reason almost every synthetic corticosteroid has it.',
    },
    {
      drugKey: 'prednisone',
      name: 'Prednisone (a prodrug)',
      smiles: PREDNISONE,
      changedSmarts: '[CX3](=O)([CX4H2])[CX4H1]',
      whatChanged:
        'Prednisolone with the 11β-hydroxyl oxidised to an 11-ketone — the one change that removes a measured receptor contact.',
      whatItBuys:
        'Nothing until the liver acts. 11β-HSD1 reduces the ketone back to the alcohol, so prednisone and prednisolone are clinically interchangeable in most patients. The exception is the instructive one: in severe hepatic impairment the conversion is unreliable, so prednisolone is given directly.',
    },
    {
      drugKey: 'fluticasone',
      name: 'Fluticasone (built to stay where it is put)',
      smiles: FLUTICASONE,
      changedSmarts: '[SX2][CH2][F]',
      whatChanged:
        'A second fluorine at C6, and the C21 hydroxyl replaced entirely by a fluoromethyl thioester.',
      whatItBuys:
        'Topical and inhaled therapy. Extreme receptor affinity and extreme lipophilicity keep it in the airway, and whatever is swallowed is destroyed almost completely on first pass — oral bioavailability is close to nil. That is the whole design: an anti-inflammatory that acts in the lung and barely exists systemically. Note what it gave up to get there — the C21 hydroxyl that Thr739 held at 2.80 Å.',
    },
  ],
  transferCheck: {
    drugKey: 'prednisone',
    name: 'Prednisone',
    smiles: PREDNISONE,
    prompt:
      'This is one of the most prescribed drugs in the world and it cannot bind the receptor as drawn. Click the feature that has to change first.',
    answerSmarts: '[CX3](=O)([CX4H2])[CX4H1]',
    explanation:
      'The 11-ketone. In prednisolone that carbon carries a hydroxyl which hydrogen-bonds Asn564 at 2.91 Å; here it is oxidised to a ketone, which cannot donate. 11β-HSD1 in the liver reduces it and the active drug appears. Notice what this means clinically: prednisone and prednisolone are the same drug separated by one liver enzyme, which is why they are interchangeable in most patients and why they are not in severe liver disease — and why a topical 11-keto steroid is much weaker than its 11-hydroxy partner, since skin does little of this conversion.',
    hint: 'A ring C=O flanked by a CH₂ on one side and a CH on the other. Not the one conjugated to a double bond, and not the one next to the CH₂OH.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 4UDC: X-ray 2.5 A, human glucocorticoid receptor ligand-binding domain (engineered mutant construct) with dexamethasone (DEX), CHAPS and a NCOA2 coactivator peptide; the quoted distances reproduce to 0.01 A. Earlier note retained: All distances are measured from PDB 4UDC, a GR ligand-binding domain with dexamethasone and a coactivator peptide. Ligand oxygens were assigned from connectivity in the deposited coordinates — O1 on C3 with two ring neighbours is the 3-ketone, O2 on C11 (a CH) the 11β-hydroxyl, O3 on the four-coordinate C17 the 17α-hydroxyl, O4 on C20 the ketone, O5 on C21 the primary alcohol — and that ligand happens to use conventional steroid numbering, which was checked rather than assumed.',
    'Checked 2026-12-16: VERIFIED. Residue letters confirmed in UniProt: GR P04150 Arg611 and Gln570; MR P08235 Arg817 and Gln776. RCSB 2AA2 is X-ray 1.95 A, MR ligand-binding domain (C808S mutant) with aldosterone (AS4). Measured values reproduce. Earlier note retained: The claim that GR and MR grip the same 3-ketone with an equivalent arginine/glutamine pair is supported by measuring both: Arg611/Gln570 at 2.90/2.96 Å in 4UDC against Arg817/Gln776 at 3.07/2.95 Å in 2AA2 (MR with aldosterone). The residue-level equivalence was established by the parallel contacts, not by a sequence alignment.',
    'Relative potencies (prednisolone about 4x hydrocortisone), durations and the halving of mineralocorticoid activity come from the existing module data and were not re-verified against the labels.',
    'That the Δ1 double bond improves GR-over-MR selectivity BY flattening the A ring is a standard structural rationalisation; no Δ1-versus-Δ4 structure pair was compared here.',
    'The 11β-HSD1 activation of prednisone and cortisone, and the unreliability of that conversion in severe hepatic impairment, is standard teaching and was not verified against a clinical study.',
    'The account of the 9α-fluorine acting by withdrawing electron density from the 11β-hydroxyl is the usual explanation; it was not verified computationally or by a structure pair.',
    'The transactivation-versus-transrepression division of glucocorticoid effects is a useful teaching model that is known to be an oversimplification; the lesson states it as the framing the field has used, not as settled mechanism.',
    'Checked 2026-12-16: PARTIAL. VERIFIED that all distinct SMILES strings in this lesson contain no @, / or backslash stereo marks, i.e. are stored flat as the note says. VERIFIED: the fluticasone propionate FDA labels (Flovent Diskus 2024, openFDA) give oral systemic bioavailability as negligible (<1%) from incomplete absorption and presystemic metabolism. Earlier note retained: Fluticasone\'s near-zero oral bioavailability is taken from the module data. All five structures are drawn flat, and steroids are molecules whose entire pharmacology is stereochemical; the 11beta-versus-11alpha point the lesson makes cannot be seen in the 2D depiction at all.',
  ],
  alsoSee: ['mineralocorticoids', 'mr_antagonists'],
};
