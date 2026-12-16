import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const ARGATROBAN = 'CC1CCN(C(C1)C(=O)O)C(=O)C(CCCN=C(N)N)NS(=O)(=O)C2=CC=CC3=C2NCC(C3)C';
const DABIGATRAN =
  'CN1C2=C(C=C(C=C2)C(=O)N(CCC(=O)O)C3=CC=CC=N3)N=C1CNC4=CC=C(C=C4)C(=N)N';
const DABIGATRAN_ETEXILATE =
  'CCCCCCOC(=O)NC(=N)C1=CC=C(C=C1)NCC2=NC3=C(N2C)C=CC(=C3)C(=O)N(CCC(=O)OCC)C4=CC=CC=N4';
const APIXABAN =
  'COC1=CC=C(C=C1)N2C3=C(CCN(C3=O)C4=CC=C(C=C4)N5CCCCC5=O)C(=N2)C(=O)N';

export const DIRECT_THROMBIN_INHIBITORS_LESSON: ClassLesson = {
  classId: 'direct_thrombin_inhibitors',
  title: 'Direct Thrombin Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The active site of thrombin (factor IIa) — the S1 specificity pocket with its Asp189 at the bottom, and the catalytic Ser195. Unlike heparin, these drugs bind thrombin directly and need no antithrombin, so they also inhibit thrombin already bound within a clot.',
    intendedEffect:
      'Stop thrombin cleaving fibrinogen to fibrin, and stop it activating factors V, VIII, XI and XIII and platelets through PAR-1. Blocking a single enzyme at the convergence of both coagulation pathways suppresses the amplification loop that makes clotting explosive.',
    problemSolved:
      'Anticoagulation without heparin — in heparin-induced thrombocytopenia, where argatroban is a first choice, and in stroke prevention in atrial fibrillation and in venous thromboembolism, where oral dabigatran replaced warfarin for many patients. The class also has the only specific reversal agent among the direct oral anticoagulants.',
  },
  prototype: {
    drugKey: 'argatroban',
    name: 'Argatroban',
    smiles: ARGATROBAN,
    cid: 92722,
    pharmacophoreSummary:
      'An arginine derivative, barely disguised: a guanidine on a three-carbon chain, an α-amino nitrogen capped as a sulfonamide, and a carboxylate — with a quinoline sulfonyl and a methylpiperidine carboxylic acid completing it. It is a substrate mimic, and the guanidine is why.',
  },
  pieces: [
    {
      id: 'guanidine',
      label: 'The guanidine (arginine’s side chain)',
      roleType: 'PD',
      smarts: '[NX2]=[CX3]([NX3])[NX3]',
      question:
        'Thrombin cleaves its substrates after an arginine. Click the group that lets this drug pretend to be that arginine.',
      hint: 'One carbon bonded to three nitrogens, at the end of a three-carbon chain.',
      wrongClickNote: 'That is the guanidine, the arginine mimic that fills the S1 pocket.',
      explanation:
        'In the thrombin co-structure this guanidine forms a bidentate salt bridge with Asp189 at the bottom of the S1 pocket — 2.93 Å and 3.05 Å to the two carboxylate oxygens — with a further contact to the Gly219 backbone carbonyl at 3.21 Å.',
      whyItMustBeThere:
        'Thrombin, like every trypsin-family protease, has an aspartate at the base of S1 that selects for a basic residue. A drug that wants that pocket must bring a cation. The consequence is pharmacokinetic and severe: a permanently charged guanidine cannot be absorbed orally, which is why argatroban is an infusion — and why the entire subsequent history of this class is about finding a less basic way to fill S1.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'Asp189 at the base of the thrombin S1 pocket, with Gly219 backbone alongside (PDB 1DWC numbering).',
        theory:
          'Substrate mimicry is the most direct route to a protease inhibitor and the one with the worst drug-like properties, because the specificity determinant a protease reads is usually a charged side chain. Every oral anticoagulant in this area is an attempt to satisfy S1 without a permanent charge.',
        keyNumber: 'Guanidine NH2 to Asp189 OD2 2.93 Å and OD1 3.05 Å; NE to Gly219 backbone O 3.21 Å (PDB 1DWC).',
        breaksIf: 'The guanidine is removed or acylated; affinity for S1 collapses.',
      },
    },
    {
      id: 'carboxylate',
      label: 'The piperidine carboxylate (at the catalytic serine)',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question:
        'Click the carboxylic acid on the saturated ring — then note which residue it sits beside.',
      hint: 'A –COOH on the six-membered saturated ring carrying a methyl group.',
      wrongClickNote: 'That is the piperidine carboxylate.',
      explanation:
        'Its oxygen lies 3.00 Å from Ser195 OG — the catalytic serine itself. The drug therefore reaches from the S1 pocket right up to the catalytic machinery, without being cleaved.',
      whyItMustBeThere:
        'Occupying the catalytic site as well as the specificity pocket is what makes the inhibition competitive and complete. It is also why argatroban is a univalent inhibitor — it binds the active site only, unlike bivalent inhibitors such as hirudin and bivalirudin that also engage exosite I. Univalent binding is reversible and shorter-acting, which suits an infusion titrated against the activated partial thromboplastin time.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Ser195, the catalytic serine of thrombin (PDB 1DWC numbering).',
        theory:
          'A substrate mimic that reaches the catalytic serine but presents no scissile bond is the classic reversible protease inhibitor: the enzyme assembles around it correctly and then has nothing to cut. Affinity comes from occupying several subsites at once rather than from any single strong contact.',
        keyNumber: 'Carboxylate oxygen to Ser195 OG 3.00 Å (PDB 1DWC).',
        breaksIf: 'The acid is esterified, which loses the contact and the charge.',
      },
    },
    {
      id: 'sulfonamide',
      label: 'The quinoline sulfonamide (the backbone mimic)',
      roleType: 'PD',
      smarts: '[SX4](=O)(=O)[NX3;H1]',
      question: 'Click the sulfonamide joining the arginine-like portion to the quinoline.',
      hint: 'A sulfur with two double-bonded oxygens, attached to an N–H.',
      wrongClickNote: 'That is the sulfonamide capping the amino group.',
      explanation:
        'The region around it makes a tight set of backbone hydrogen bonds to Gly216 — three separate contacts at 2.78, 2.85 and 2.99 Å, plus the Gly216 backbone nitrogen at 3.01 Å. That is an antiparallel β-strand interaction, exactly what a peptide substrate would form.',
      whyItMustBeThere:
        'It reproduces a substrate’s backbone hydrogen bonding while being chemically a sulfonamide rather than an amide, so proteases cannot process it. Gly216 recurs across this whole lesson and the next: the same glycine backbone makes the strand interaction with apixaban in factor Xa, because both enzymes share the trypsin fold.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The Gly216 backbone of thrombin, forming an antiparallel β-strand with the inhibitor (PDB 1DWC numbering).',
        theory:
          'Serine proteases recognise substrate backbone, not side chains, so an inhibitor that keeps a few backbone-like hydrogen bonds inherits that recognition cheaply. Replacing the amide with a sulfonamide keeps the hydrogen bonds and removes the cleavable bond — the same trick aliskiren uses on renin.',
        keyNumber: 'Three contacts to the Gly216 backbone carbonyl at 2.78, 2.85 and 2.99 Å, plus Gly216 N at 3.01 Å (PDB 1DWC).',
        breaksIf: 'The sulfonamide N–H is methylated, losing the donor that completes the strand.',
      },
    },
    {
      id: 'piperidine-methyl',
      label: 'The methylpiperidine',
      roleType: 'CORE',
      smarts: '[CH3][CX4H1]',
      question: 'Click the methyl groups on the saturated rings.',
      hint: 'Methyl groups attached to ring CH carbons — one on the piperidine, one on the quinoline’s saturated ring.',
      wrongClickNote: 'Those are the ring methyl groups.',
      explanation:
        'Small lipophilic substituents filling the S2 region of the active site. They also create stereocentres — argatroban is supplied as a mixture of two diastereomers at the methylpiperidine carbon.',
      whyItMustBeThere:
        'They contribute modest affinity and are the reason argatroban is a diastereomeric mixture rather than a single compound, which is unusual for a modern drug. Argatroban is also cleared hepatically rather than renally, so unlike most anticoagulants it is the drug of choice in renal failure and must be reduced in liver disease.',
    },
  ],
  relatives: [
    {
      drugKey: 'dabigatran',
      name: 'Dabigatran (the oral answer, almost)',
      smiles: DABIGATRAN,
      changedSmarts: '[NX3;H2][CX3]=[NX2]',
      whatChanged:
        'The guanidine becomes a benzamidine on a benzimidazole scaffold — still strongly basic, still filling S1 with a cation.',
      whatItBuys:
        'Potency and oral dosing, but only with help. The amidine is as charged as argatroban’s guanidine, so dabigatran itself has a bioavailability of a few per cent; it is given as a prodrug. It is also the one direct oral anticoagulant with a specific antidote, idarucizumab — an antibody fragment, and the reason the PDB entry for dabigatran is a complex with an antibody rather than with thrombin.',
    },
    {
      drugKey: 'dabigatranetexilate',
      name: 'Dabigatran etexilate (the prodrug)',
      smiles: DABIGATRAN_ETEXILATE,
      changedSmarts: '[CX3](=O)[OX2][CH2][CH2][CH2]',
      whatChanged:
        'Two masks on dabigatran: the amidine is capped as a hexyl carbamate and the carboxylic acid as an ethyl ester.',
      whatItBuys:
        'Oral absorption, by hiding both charges at once. Esterases unmask them after absorption. The cost is a bioavailability of only 3 to 7 per cent even so, dependence on an acidic stomach — so proton pump inhibitors reduce absorption — and P-glycoprotein transport, which brings interactions with verapamil and others. It is the clearest double-prodrug in the module.',
    },
    {
      drugKey: 'apixaban',
      name: 'Apixaban (the solution to the charge problem)',
      smiles: APIXABAN,
      changedSmarts: '[CH3][OX2]c',
      whatChanged:
        'A different enzyme — factor Xa — and, critically, no basic group at all. The S1 pocket is filled by a neutral methoxyphenyl.',
      whatItBuys:
        'Genuine oral bioavailability, around 50 per cent, with no prodrug required. In its factor Xa structure apixaban comes no closer than 3.59 Å to Asp189, and then only with a carbon — it does not engage the aspartate at all. Set beside argatroban’s 2.93 Å salt bridge, that single comparison is the whole evolution of oral anticoagulants.',
    },
  ],
  transferCheck: {
    drugKey: 'dabigatranetexilate',
    name: 'Dabigatran etexilate',
    smiles: DABIGATRAN_ETEXILATE,
    prompt:
      'Dabigatran cannot be absorbed because it carries two charges. Click the carbamate that hides one of them.',
    answerSmarts: '[CX3](=O)[OX2][CH2][CH2][CH2]',
    explanation:
      'The hexyl carbamate masking the amidine. Dabigatran needs a strongly basic amidine to fill thrombin’s S1 pocket against Asp189, and that same basicity makes it unabsorbable — so the molecule is given with the amidine capped as a carbamate and the carboxylate capped as an ethyl ester, both removed by esterases after absorption. Even then bioavailability is only a few per cent. Apixaban shows the alternative: abandon the basic group entirely and fill S1 with a neutral aromatic, which needs no prodrug at all.',
    hint: 'A carbonyl joined to an oxygen on one side and a nitrogen on the other, carrying a long unbranched chain.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 1DWC: X-ray 3.0 A, human alpha-thrombin with hirudin III fragment and argatroban (component MIT). Quoted values reproduce to 0.01 A (7 values across 1DWC and 2P16). The chymotrypsin numbering is a convention that was not mapped to UniProt P00734 here. Earlier note retained: Argatroban distances are measured from PDB 1DWC, human thrombin with argatroban (ligand MIT) bound, chain H. Thrombin uses chymotrypsin numbering, so Asp189, Ser195, Gly216 and Gly219 are that conventional numbering rather than sequential positions in the gene product; this is standard for the protease field but does not correspond to UniProt P00734 positions.',
    'Checked 2026-12-16: VERIFIED. Recomputed from 2P16: the nearest apixaban atom to an Asp189 carboxylate oxygen is carbon C15 at 3.59 A (next 4.52 A, then O4 at 4.53 A), so the nearest atom is a carbon as stated. RCSB 2P16 is X-ray 2.3 A, human factor Xa with apixaban (GG2). Earlier note retained: The comparison with apixaban is measured from PDB 2P16 (factor Xa with apixaban), where the nearest approach to Asp189 is 3.59 Å and is to a ligand CARBON, not a nitrogen — so no ionic contact. Factor Xa uses the same chymotrypsin numbering, which is what makes the Asp189 and Gly216 comparison meaningful across the two enzymes.',
    'Checked 2026-12-16: PARTIAL, with an addition. RCSB name and text searches (2026-12-16) show dabigatran (component 4CC) in 4JN1, 4JN2, 4YGV, 4YHI-4YHO (anti-dabigatran Fab entries, reversal agent) as stated, and also in 8TQS (\'human thrombin (S195A) bound to a bivalent inhibitor comprised of a DNA aptamer and a dabigatran-based ligand\', X-ray 2.2 A), a thrombin complex with a dabigatran-derived component. Not examined for this lesson, so \'no dabigatran-thrombin co-structure was used\' stands, but \'the dabigatran entries located are Fab complexes\' is not the whole picture. Earlier note retained: NO dabigatran-thrombin co-structure was used: the dabigatran entries located (4YHM, 4YHO and relatives) are complexes with an antibody Fab, the reversal agent, not with thrombin.',
    'Checked 2026-12-16: VERIFIED (entry facts only). RCSB 3VXE: X-ray 1.25 A, human alpha-thrombin-bivalirudin complex. The univalent-versus-bivalent statement itself was not checked against the literature here. Earlier note retained: The univalent-versus-bivalent distinction (argatroban binding the active site only, hirudin and bivalirudin also binding exosite I) is standard pharmacology; no bivalent inhibitor structure was examined, and bivalirudin is not in this module’s drug list. Checked 2026-12-15: thrombin-bivalirudin complexes exist (PDB 3VXE, 3VXF); none was examined for this lesson.',
    'Checked 2026-12-15 against the FDA label: dabigatran absolute bioavailability is about 3 to 7% and apixaban about 50%. The proton pump inhibitor interaction and P-glycoprotein transport were not checked.',
    'Checked 2026-12-16: PARTIAL against the argatroban FDA label (openFDA, 2026): the label has a separate lower dosing section for hepatic impairment (dose given \'without hepatic impairment\' is 2 mcg/kg/min), consistent with hepatic clearance and with reducing the dose in liver disease. NOT RETRIEVED: the label statements about renal clearance and the diastereomeric (64:36 R/S) composition, so those two parts remain unsourced here.',
    'Checked 2026-12-15: argatroban has four stereocentres (PubChem: three defined, one undefined, the diastereomer mixture) and apixaban has none; the earlier statement of one was wrong. The flat depiction cannot show the diastereomer mixture the lesson mentions.',
  ],
  alsoSee: ['factor_xa_inhibitors', 'heparins'],
};
