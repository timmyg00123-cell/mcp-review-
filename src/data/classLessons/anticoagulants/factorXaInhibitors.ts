import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const APIXABAN =
  'COC1=CC=C(C=C1)N2C3=C(CCN(C3=O)C4=CC=C(C=C4)N5CCCCC5=O)C(=N2)C(=O)N';
const RIVAROXABAN = 'C1COCC(=O)N1C2=CC=C(C=C2)N3CC(OC3=O)CNC(=O)C4=CC=C(S4)Cl';
const ARGATROBAN = 'CC1CCN(C(C1)C(=O)O)C(=O)C(CCCN=C(N)N)NS(=O)(=O)C2=CC=CC3=C2NCC(C3)C';
const FONDAPARINUX =
  'COC1C(C(C(C(O1)COS(=O)(=O)O)OC2C(C(C(C(O2)C(=O)O)OC3C(C(C(C(O3)COS(=O)(=O)O)OC4C(C(C(C(O4)C(=O)O)OC5C(C(C(C(O5)COS(=O)(=O)O)O)O)NS(=O)(=O)O)O)O)OS(=O)(=O)O)NS(=O)(=O)O)O)OS(=O)(=O)O)O)NS(=O)(=O)O';

export const FACTOR_XA_INHIBITORS_LESSON: ClassLesson = {
  classId: 'factor_xa_inhibitors',
  title: 'Factor Xa Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The active site of factor Xa — the same trypsin fold as thrombin, with the same Asp189 at the base of S1 and the same Gly216 backbone strand, but a differently shaped S4 pocket that these drugs exploit.',
    intendedEffect:
      'Block the enzyme that converts prothrombin to thrombin. Because one molecule of factor Xa generates many of thrombin, inhibiting upstream suppresses more thrombin per molecule of drug than inhibiting thrombin itself — and it leaves the thrombin already formed free to maintain basal haemostasis.',
    problemSolved:
      'Stroke prevention in atrial fibrillation and treatment of venous thromboembolism, orally, without monitoring. These drugs displaced warfarin for most of those indications, and the reason is structural: they are the first anticoagulants that fill S1 without a charged group, so they are absorbed without a prodrug.',
  },
  prototype: {
    drugKey: 'apixaban',
    name: 'Apixaban',
    smiles: APIXABAN,
    cid: 10182969,
    pharmacophoreSummary:
      'A pyrazolo-dihydropyridinone core with a primary carboxamide, carrying a methoxyphenyl on one side and a phenyl-oxopiperidine on the other. Look for a basic nitrogen — there is none. That absence is the single most important fact about the molecule.',
  },
  pieces: [
    {
      id: 'methoxyphenyl',
      label: 'The methoxyphenyl (S1, filled without a charge)',
      roleType: 'PD',
      smarts: '[CH3][OX2]c',
      question:
        'Argatroban fills this enzyme family’s S1 pocket with a guanidine. Click the group apixaban uses instead — and notice it carries no charge at all.',
      hint: 'A methyl joined through an oxygen to a benzene ring.',
      wrongClickNote: 'That is the 4-methoxyphenyl group that occupies the S1 pocket.',
      explanation:
        'Factor Xa has the same Asp189 at the base of S1 that thrombin does, and apixaban does not touch it: the closest the molecule comes is 3.59 Å, and that is to a carbon, not a nitrogen. Compare argatroban’s guanidine, which sits 2.93 Å from the equivalent aspartate.',
      whyItMustBeThere:
        'It is the discovery the whole class rests on. For decades it was assumed S1 required a basic group because the aspartate is there; it turned out an electron-rich neutral aromatic fills the pocket well enough, with the aspartate simply left unengaged. Removing the charge removed the absorption problem — apixaban has about 50 per cent oral bioavailability and needs no prodrug, where dabigatran manages 3 to 7 per cent even as a double prodrug.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner:
          'The S1 pocket of factor Xa, with Asp189 at its base left unengaged — nearest approach 3.59 Å, to a carbon (PDB 2P16).',
        theory:
          'A pocket’s most prominent residue need not be the one a ligand must satisfy. Aromatic groups can occupy an anion-selective pocket through shape and dispersion alone, and giving up that one salt bridge in exchange for neutrality is overwhelmingly worth it when oral absorption is the goal.',
        keyNumber: 'Nearest apixaban atom to Asp189 3.59 Å (a carbon); argatroban guanidine to thrombin Asp189 2.93 Å (PDB 2P16 against 1DWC).',
        breaksIf: 'The aryl is replaced by a small aliphatic group, leaving S1 empty.',
      },
    },
    {
      id: 'carboxamide',
      label: 'The primary carboxamide',
      roleType: 'PD',
      smarts: '[NX3;H2][CX3]=O',
      question: 'Click the small amide with two hydrogens on its nitrogen.',
      hint: 'A C=O with an –NH₂, on the pyrazole ring.',
      wrongClickNote: 'That is the primary carboxamide on the pyrazole.',
      explanation:
        'Its nitrogen contacts the Gln192 backbone nitrogen at 3.20 Å and the Cys220 sulfur at 3.41 Å, and the amide oxygen reaches the Gly216 backbone — nitrogen at 2.92 Å and carbonyl at 3.09 Å.',
      whyItMustBeThere:
        'Gly216 is the same residue that anchors argatroban in thrombin, because both enzymes share the trypsin fold and both read substrate backbone there. Apixaban makes that strand interaction with a small neutral amide instead of a sulfonamide-capped peptide. It is the conserved anchor of the fold, and recognising it lets you predict roughly where any inhibitor of this family will sit.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The Gly216 backbone of factor Xa, with Gln192 and Cys220 nearby (PDB 2P16 numbering).',
        theory:
          'Trypsin-fold proteases all present a backbone edge at residue 216 that substrates pair with as a β-strand. Any competitive inhibitor of the family needs something there, and a primary amide is the smallest and least polar group that does the job.',
        keyNumber: 'Amide O to Gly216 N 2.92 Å and Gly216 O 3.09 Å; amide N to Gln192 N 3.20 Å and Cys220 SG 3.41 Å (PDB 2P16).',
        breaksIf: 'The amide is N,N-disubstituted, removing the donors that complete the strand.',
      },
    },
    {
      id: 'oxopiperidinyl-phenyl',
      label: 'The phenyl-oxopiperidine (the S4 arm)',
      roleType: 'PD',
      smarts: '[NX3]([CX4])([c])[CX3]=O',
      question:
        'Click the arm ending in a lactam ring — the part that reaches the pocket where factor Xa differs from thrombin.',
      hint: 'A six-membered ring with a nitrogen and a C=O, attached to a benzene ring.',
      wrongClickNote: 'That is the 2-oxopiperidinyl-phenyl arm occupying S4.',
      explanation:
        'Factor Xa’s S4 pocket is a box lined with aromatic residues, and it is shaped differently from thrombin’s. An aryl group placed there supplies much of the selectivity between the two enzymes, which are otherwise closely similar.',
      whyItMustBeThere:
        'S1 is nearly identical across the trypsin family, so selectivity has to be found elsewhere, and S4 is where. This is the same principle as the renin S3 sub-pocket and the α1A-versus-α1B story: when two targets share their main anchor, the drug discriminates at a secondary site. Rivaroxaban uses a chlorothiophene in the equivalent position.',
      bindingTheory: {
        interactionType: 'pi-stacking',
        partner: 'The aromatic box of the factor Xa S4 pocket; Glu146 backbone contacts the lactam region at 3.06 Å (PDB 2P16).',
        theory:
          'A sub-pocket that differs between two otherwise similar enzymes is the natural place to build selectivity. Occupying it costs molecular weight and buys discrimination, which is why inhibitors of closely related proteases are usually larger than substrate mimics would need to be.',
        keyNumber: 'Glu146 backbone O to a lactam nitrogen 3.06 Å (PDB 2P16).',
        breaksIf: 'The arm is truncated, which costs the selectivity for Xa over thrombin.',
      },
    },
    {
      id: 'pyrazole-core',
      label: 'The pyrazolo-dihydropyridinone core',
      roleType: 'CORE',
      smarts: '[nX2]',
      question: 'Click the ring nitrogen of the fused bicyclic core.',
      hint: 'A nitrogen inside the fused ring system with no hydrogen and no substituent other than ring bonds.',
      wrongClickNote: 'That is the pyrazole nitrogen of the bicyclic core.',
      explanation:
        'The fused pyrazolo-dihydropyridinone holds the three substituents — the methoxyphenyl, the carboxamide and the S4 arm — at fixed angles so all three reach their subsites at once.',
      whyItMustBeThere:
        'It is the geometric chassis, and it is the only part of apixaban that rivaroxaban does not share in some form. Rivaroxaban uses an oxazolidinone instead, with the same three-point arrangement: an aryl into S1, a polar linker at the Gly216 strand, and an aryl arm into S4. Two unrelated cores, one pharmacophore.',
    },
  ],
  relatives: [
    {
      drugKey: 'rivaroxaban',
      name: 'Rivaroxaban (the same plan, a different core)',
      smiles: RIVAROXABAN,
      changedSmarts: '[Cl]c1ccc(s1)',
      whatChanged:
        'An oxazolidinone core with a morpholinone-phenyl arm and a chlorothiophene carboxamide, in place of apixaban’s pyrazole core and methoxyphenyl.',
      whatItBuys:
        'The same three-point binding with a different scaffold, and once-daily rather than twice-daily dosing. The chlorothiophene is notable: a chlorine on an aromatic ring filling S1, which is the neutral-P1 idea taken further — a halogen rather than an ether as the S1 occupant. Rivaroxaban must be taken with food at treatment doses, where apixaban need not.',
    },
    {
      drugKey: 'argatroban',
      name: 'Argatroban (the charged ancestor)',
      smiles: ARGATROBAN,
      changedSmarts: '[NX2]=[CX3]([NX3])[NX3]',
      whatChanged:
        'A guanidine filling S1 and a peptide-like backbone — a substrate mimic rather than a designed scaffold, and aimed at thrombin rather than factor Xa.',
      whatItBuys:
        'The contrast that defines this lesson. Argatroban satisfies Asp189 with a salt bridge at 2.93 Å and pays for it with intravenous-only administration; apixaban leaves Asp189 alone at 3.59 Å and is absorbed orally. Same fold, same S1 pocket, same conserved Gly216 anchor — and opposite decisions about whether to engage the aspartate.',
    },
    {
      drugKey: 'fondaparinux',
      name: 'Fondaparinux (the indirect route to the same enzyme)',
      smiles: FONDAPARINUX,
      changedSmarts: '[NX3;H1][SX4](=O)(=O)[OX2H]',
      whatChanged:
        'Not an active-site binder at all — a sulfated pentasaccharide that binds antithrombin and lets antithrombin inhibit factor Xa.',
      whatItBuys:
        'The comparison between direct and indirect inhibition. Fondaparinux needs antithrombin present to work and cannot reach factor Xa already incorporated into a prothrombinase complex; apixaban binds the enzyme itself and does both. That is the general advantage of the direct oral anticoagulants, and the reason they displaced the heparins for most chronic indications.',
    },
  ],
  transferCheck: {
    drugKey: 'rivaroxaban',
    name: 'Rivaroxaban',
    smiles: RIVAROXABAN,
    prompt:
      'Rivaroxaban shares no ring system with apixaban. Click the group it uses to fill the S1 pocket — the job apixaban gives its methoxyphenyl.',
    answerSmarts: '[Cl]c1ccc(s1)',
    explanation:
      'The chlorothiophene. Apixaban fills S1 with a methoxyphenyl and rivaroxaban with a chlorine-substituted thiophene, and neither carries a basic group — both leave Asp189 at the base of the pocket unengaged. That shared decision is what makes both drugs orally bioavailable without a prodrug, and it is the single structural idea that separates this generation of anticoagulants from argatroban and dabigatran. The cores differ completely; the three-point plan of S1 aryl, Gly216 strand contact and S4 arm does not.',
    hint: 'A five-membered aromatic ring containing sulfur, carrying a chlorine.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 2P16: X-ray 2.3 A, human factor Xa (chymotrypsin numbering) with apixaban (GG2); quoted values reproduce to 0.01 A. Earlier note retained: Apixaban distances are measured from PDB 2P16, activated factor Xa with apixaban (ligand GG2) bound. Factor Xa and thrombin are both quoted in chymotrypsin numbering, which is what makes the Asp189 and Gly216 comparison across the two enzymes meaningful; those numbers do not correspond to UniProt positions.',
    'Checked 2026-12-16: VERIFIED by recomputation: nearest apixaban atom to Asp189 carboxylate is carbon C15 at 3.59 A (see the direct thrombin inhibitors note). Earlier note retained: The central claim — that apixaban does NOT engage Asp189 — is measured: the nearest ligand atom is 3.59 Å away and is a carbon. This is an absence, so it is weaker evidence than a contact, but 3.59 Å to a carbon cannot be an ionic interaction under any interpretation.',
    'Checked 2026-12-15: rivaroxaban-bound factor Xa structures exist (PDB 2W26; also 5VOF). The earlier statement that a PDB search returned nothing was wrong. None was examined for this lesson, so the rivaroxaban statements remain inference from its structure and from the published description of the class.',
    'The S4 pocket being the site of thrombin-versus-Xa selectivity is standard medicinal chemistry; the S4 lining was not itemised from the structure here beyond the measured Glu146 contact.',
    'Checked 2026-12-16: VERIFIED against FDA labels (openFDA). Apixaban: absolute bioavailability about 50% for doses up to 10 mg and food does not affect it; apparent half-life about 12 h. Rivaroxaban (Xarelto 2026): the 15 mg and 20 mg doses are to be taken with food (20 mg with the evening meal in atrial fibrillation); the 10 mg dose can be taken with or without food. Dosing frequency: apixaban is twice daily; rivaroxaban is once daily at its 20 mg maintenance dose but twice daily (15 mg) for the first 21 days of VTE treatment, so once-daily is the usual not the only schedule.',
    'The argument that inhibiting factor Xa suppresses more thrombin per molecule than inhibiting thrombin, and spares already-formed thrombin, is standard teaching stated without a cited source.',
    'Andexanet alfa, the reversal agent for this class, is not covered because it is not in the module drug list.',
    'Checked 2026-12-15: rivaroxaban has one stereocentre the flat SMILES does not carry and is the (S)-enantiomer clinically; apixaban has none (PubChem CID 10182969), so the earlier statement that both do was wrong.',
  ],
  alsoSee: ['direct_thrombin_inhibitors', 'heparins'],
};
