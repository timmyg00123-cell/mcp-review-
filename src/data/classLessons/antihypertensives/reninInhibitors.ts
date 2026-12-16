import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem (stereocentres dropped for 2D rendering, as
// everywhere else in these lessons).
const ALISKIREN = 'CC(C)C(CC1=CC(=C(C=C1)OC)OCCCOC)CC(C(CC(C(C)C)C(=O)NCC(C)(C)C(=O)N)O)N';
const REMIKIREN = 'CC(C)(C)S(=O)(=O)CC(CC1=CC=CC=C1)C(=O)NC(CC2=CN=CN2)C(=O)NC(CC3CCCCC3)C(C(C4CC4)O)O';
const ZANKIREN = 'CC(C)CC(C(C(CC1CCCCC1)NC(=O)C(CC2=CSC=N2)NC(=O)C(CC3=CC=CC=C3)CS(=O)(=O)N4CCN(CC4)C)O)O';
const ENALKIREN = 'CC(C)CC(C(C(CC1CCCCC1)NC(=O)C(CC2=CN=CN2)NC(=O)C(CC3=CC=C(C=C3)OC)NC(=O)CC(C)(C)N)O)O';

export const RENIN_INHIBITORS_LESSON: ClassLesson = {
  classId: 'renin_inhibitors',
  title: 'Direct Renin Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Renin, the aspartyl protease that makes angiotensin I. Aliskiren lies in its active-site cleft across the catalytic aspartate dyad, Asp32 and Asp215 in the pepsin numbering used by the renin–aliskiren co-crystal (PDB 2V0Z).',
    intendedEffect:
      'Block the first and rate-limiting step of the RAAS — angiotensinogen → angiotensin I. Everything downstream falls with it: Ang I, Ang II, aldosterone. Plasma renin ACTIVITY falls too, which is the opposite of what ACE inhibitors and ARBs do: they interrupt the loop further down, negative feedback is released, and renin activity climbs.',
    problemSolved:
      'Hypertension, blocked at the source rather than downstream. Renin has one known substrate, angiotensinogen, so inhibiting it touches nothing else — there is no bradykinin accumulation and therefore no ACE-inhibitor cough. The catch is delivery: renin sits in plasma, and a molecule big enough to span its cleft is a molecule the gut barely absorbs.',
  },
  prototype: {
    drugKey: 'aliskiren',
    name: 'Aliskiren',
    smiles: ALISKIREN,
    cid: 5493444,
    pharmacophoreSummary:
      'A non-peptidic transition-state mimic. An amino-alcohol — an –NH₂ and an –OH on adjacent carbons — sits on the catalytic aspartate dyad; a 3-methoxypropoxy arm reaches into a sub-pocket only renin has; two isopropyl groups fill the hydrophobic subsites; and two amides are all that is left of its peptide ancestry.',
  },
  pieces: [
    {
      id: 'dyad-amine',
      label: 'Primary amine (the aspartate-dyad bridge)',
      roleType: 'PD',
      smarts: '[NX3;H2][CX4]',
      question:
        'Renin cuts angiotensinogen using two aspartate residues working as a pair. Click the group on aliskiren that reaches across BOTH of them at once.',
      hint: 'There are three nitrogens. The one you want is a bare –NH₂ on a carbon chain, not one attached to a C=O.',
      wrongClickNote:
        'That is the primary amine, the group that bridges renin’s catalytic aspartate dyad.',
      explanation:
        'In the renin–aliskiren co-crystal this nitrogen hydrogen-bonds to both carboxylate oxygens of Asp215 (2.79 Å and 3.14 Å), to Asp32 (2.98 Å) and to the Gly217 backbone carbonyl (3.00 Å). No other atom in the molecule makes as many contacts.',
      whyItMustBeThere:
        'Protonated at physiological pH, it is exactly the positive charge a pair of facing carboxylates is built to hold. With the hydroxyl on the next carbon it forms the amino-alcohol that stands in for the tetrahedral intermediate of peptide hydrolysis: the enzyme grips it as though it had caught a substrate mid-reaction, but there is no scissile bond to break, so renin is simply occupied.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'The catalytic aspartate dyad of renin — Asp32 and Asp215 (pepsin numbering, as deposited in PDB 2V0Z) — with the Gly217 backbone carbonyl alongside.',
        theory:
          'Aspartyl proteases work by activating a water molecule between two aspartates to attack the substrate carbonyl, giving a tetrahedral gem-diol intermediate. A transition-state mimic replaces that intermediate with something uncleavable: here a protonated amine takes the position the developing positive charge would occupy, so the dyad binds it far more tightly than it binds the ground-state substrate.',
        keyNumber: 'Asp215 2.79 Å, Asp32 2.98 Å, Gly217 C=O 3.00 Å (measured in PDB 2V0Z).',
        breaksIf:
          'The amine is acylated, alkylated to a non-basic tertiary form, or deleted — the dyad then has nothing to hold and affinity collapses to that of a plain peptide fragment.',
      },
    },
    {
      id: 'transition-state-hydroxyl',
      label: 'Secondary hydroxyl (the other half of the isostere)',
      roleType: 'PD',
      smarts: '[OX2H]',
      question:
        'The amine has a partner on the very next carbon that completes the transition-state mimicry. Click the single –OH group.',
      hint: 'Six oxygens are in this molecule, but only one of them carries a hydrogen.',
      wrongClickNote:
        'That is the lone hydroxyl, the second half of the amino-alcohol transition-state isostere.',
      explanation:
        'This oxygen hydrogen-bonds to Asp32 (2.71 Å, its closest contact in the structure, and 3.09 Å to the second carboxylate oxygen) and to the Gly34 backbone carbonyl (3.33 Å). The amine holds Asp215 and bridges across; the hydroxyl pins Asp32.',
      whyItMustBeThere:
        'Hydroxyl and amine sit 2.71 Å apart on adjacent carbons, so the pair presents two hydrogen-bond donors at just the spacing the dyad expects of a tetrahedral intermediate. This amino-alcohol is aliskiren’s version of the hydroxyethylene isostere every renin inhibitor before it used — the conserved idea of the whole class, on a scaffold that is no longer a peptide.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Asp32 of the catalytic dyad, plus the Gly34 backbone carbonyl (PDB 2V0Z numbering).',
        theory:
          'Where the amine supplies charge, the hydroxyl supplies geometry: a neutral donor placed where the gem-diol’s second oxygen would sit. Splitting the job across two adjacent atoms lets one scaffold satisfy both aspartates at once, which is why amino-alcohols and diols recur across aspartyl-protease inhibitors generally.',
        keyNumber: 'Asp32 2.71 Å; Gly34 C=O 3.33 Å; O to N across the isostere 2.71 Å (PDB 2V0Z).',
        breaksIf:
          'The hydroxyl is etherified, oxidised to a ketone, or moved away from the amine — the two-donor spacing is lost and with it the tetrahedral-intermediate resemblance.',
      },
    },
    {
      id: 's3-methoxypropoxy-arm',
      label: '3-Methoxypropoxy arm (the renin-only sub-pocket)',
      roleType: 'PD',
      smarts: '[CH3][OX2][CH2][CH2][CH2][OX2]c',
      question:
        'One long flexible arm leaves the aromatic ring and threads into a channel that other aspartyl proteases do not have. Click that arm — it is the reason this drug is renin-selective.',
      hint: 'Follow the chain of three CH₂ groups that runs from an oxygen on the benzene ring out to a terminal –OCH₃.',
      wrongClickNote:
        'That is the 3-methoxypropoxy arm, the group that occupies renin’s S3 sub-pocket.',
      explanation:
        'Structure-based design found an unfilled channel branching off renin’s S3 subsite. This arm threads into it, and its far ether oxygen hydrogen-bonds to the Tyr14 backbone nitrogen (3.01 Å) and the Thr12 backbone carbonyl (3.25 Å) at the far end — contacts no earlier inhibitor was making.',
      whyItMustBeThere:
        'Filling this channel is what let a non-peptidic scaffold reach nanomolar potency, and it is the selectivity story: pepsin and cathepsin D have no equivalent pocket, so the arm buys renin specificity at the same time as affinity. It is also a large share of the molecule’s size and flexibility, and therefore part of why absorption is so poor.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner:
          'The S3 sub-pocket of renin, lined by Tyr14, Thr12, Pro111, Phe112, Leu114 and Ala115, with the arm’s distal ether oxygen hydrogen-bonding to the Tyr14 and Thr12 backbone.',
        theory:
          'A sub-pocket that exists in one enzyme of a family is the best possible selectivity handle: an arm that fills it gains binding energy in the target and clashes, or simply gains nothing, in the relatives. The flexible propoxy tether is long enough to reach without strain, and the terminal methyl ether converts the last of that reach into two backbone hydrogen bonds.',
        keyNumber: 'Distal ether O to Tyr14 N 3.01 Å and to Thr12 C=O 3.25 Å (PDB 2V0Z).',
        breaksIf:
          'The arm is shortened to a simple methoxy or removed — the channel empties and both potency and the margin over other aspartyl proteases fall away.',
      },
    },
    {
      id: 'backbone-amide',
      label: 'Secondary amide (the two backbone hydrogen bonds)',
      roleType: 'PD',
      smarts: '[NX3;H1][CX3]=O',
      question:
        'Aliskiren is called non-peptidic, yet one amide still behaves exactly like a peptide backbone inside the cleft. Click the amide that has an N–H.',
      hint: 'Two amide groups are present. This one sits between two carbon chains; the other ends in –NH₂.',
      wrongClickNote:
        'That is the secondary amide, the one piece of true peptide backbone mimicry left in the molecule.',
      explanation:
        'Its carbonyl oxygen accepts a hydrogen bond from the Ser76 backbone N–H (2.90 Å) and its own N–H donates to the Gly34 backbone carbonyl (2.98 Å). That is precisely the donor–acceptor pattern a real substrate strand would make along the cleft.',
      whyItMustBeThere:
        'These two bonds are how the molecule is registered along the cleft rather than merely dropped into it: they fix the direction of the chain so the amino-alcohol arrives at the dyad and the arm arrives at the sub-pocket. Calling aliskiren non-peptidic describes its synthesis and its metabolic stability, not its binding — in the cleft it still reads as a short strand.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The Ser76 backbone amide N–H and the Gly34 backbone carbonyl of renin (PDB 2V0Z numbering).',
        theory:
          'Protease active sites recognise the substrate backbone, not its side chains, so an inhibitor that keeps a couple of backbone-like hydrogen bonds inherits that recognition cheaply. Keeping only two — rather than the four or five a true peptide offers — is the compromise: enough to orient the molecule, few enough that peptidases no longer see a substrate.',
        keyNumber: 'C=O to Ser76 N 2.90 Å; N–H to Gly34 C=O 2.98 Å (PDB 2V0Z).',
        breaksIf:
          'The amide is N-methylated or reversed — the N–H donor is lost, the strand no longer registers, and the two pharmacophores downstream of it stop arriving in the right places.',
      },
    },
    {
      id: 'terminal-carboxamide',
      label: 'Terminal primary carboxamide (the absorption problem)',
      roleType: 'PK',
      smarts: '[NX3;H2][CX3]=O',
      question:
        'Aliskiren’s oral bioavailability is about 2.5 per cent — swallow forty parts to absorb one. Click the most polar end of the molecule, the clearest marker of the peptide it used to be.',
      hint: 'The amide whose nitrogen carries two hydrogens and sits at the very end of the chain.',
      wrongClickNote:
        'That is the terminal primary carboxamide, the molecule’s most polar end.',
      explanation:
        'It does contribute to binding — its N–H reaches the Arg74 backbone carbonyl at 2.99 Å — but its main consequence is pharmacokinetic. A terminal primary amide is a strong hydrogen-bond donor and acceptor, and together with the amine, the hydroxyl and four ether oxygens it makes a molecule that crosses membranes badly and is recognised by P-glycoprotein.',
      whyItMustBeThere:
        'No single group owns the 2.5 per cent figure: it is the whole polar, 551-dalton, peptide-descended molecule. This amide is the clearest place to see the trade-off the class never escaped — the features that let a drug span a protease cleft are the same features that stop it crossing the gut wall. A high-fat meal cuts absorption by about 70 per cent, so aliskiren is taken consistently with or without it, never alternating.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The Arg74 backbone carbonyl of renin (PDB 2V0Z numbering).',
        theory:
          'A polar terminus that makes one real contact and otherwise sits in solvent is a common endgame in protease-inhibitor design: it adds a little affinity and a lot of polar surface area. Here the exchange was accepted because potency at renin was the hard problem, and once-daily dosing can be reached through a long terminal half-life instead of good absorption.',
        breaksIf:
          'Capping the amide as an ester or nitrile would improve permeability and lose the Arg74 contact — the permeability-versus-potency trade this scaffold is built around.',
      },
    },
    {
      id: 'isopropyl-pair',
      label: 'The two isopropyl groups (the hydrophobic subsites)',
      roleType: 'CORE',
      smarts: '[CH3][CH]([CH3])[CX4]',
      question:
        'Two identical branched groups fill the greasy pockets that normally hold the substrate’s leucine and valine side chains. Click them.',
      hint: 'Look for –CH(CH₃)₂ groups; there are two, one near each end of the central chain.',
      wrongClickNote:
        'Those are the two isopropyl groups that fill renin’s hydrophobic subsites.',
      explanation:
        'Renin cleaves angiotensinogen between a leucine and a valine, so its S1 and S1′ subsites are shaped for branched hydrocarbon side chains. Aliskiren simply supplies them directly, as isopropyl groups on its own backbone rather than as amino-acid residues.',
      whyItMustBeThere:
        'They are the scaffold’s link back to the substrate it imitates, and they carry much of the binding energy — buried hydrocarbon in a greasy pocket is cheap affinity. They are also the reason the molecule is as lipophilic as it is despite all the polar groups, and part of why it distributes slowly and clears slowly, giving a terminal half-life long enough for once-daily dosing.',
    },
  ],
  relatives: [
    {
      drugKey: 'enalkiren',
      name: 'Enalkiren (abandoned)',
      smiles: ENALKIREN,
      changedSmarts: '[NX3;H1][CX3]=O',
      whatChanged:
        'A frank peptide: three amide bonds strung between real amino-acid side chains, ending in a 1,2-diol instead of aliskiren’s amino-alcohol.',
      whatItBuys:
        'Nothing orally — it had to be given intravenously. It proves the pharmacology was right long before the chemistry was: blocking renin does lower angiotensin II and blood pressure. The problem was never the target, it was that a peptide is digested and not absorbed, which is the whole reason the field spent two decades hunting a non-peptidic scaffold.',
    },
    {
      drugKey: 'remikiren',
      name: 'Remikiren (abandoned)',
      smiles: REMIKIREN,
      changedSmarts: '[OX2H][CX4][CX4][OX2H]',
      whatChanged:
        'Two peptide bonds remain, the amino-alcohol is replaced by a vicinal diol, and a tert-butylsulfonyl group stands in for the N-terminal residue.',
      whatItBuys:
        'A step closer: capping the ends with non-amino-acid groups blunted peptidase attack and it was orally active, but bioavailability stayed around 1 per cent. Two amides was still one too many — compare aliskiren, which keeps exactly one N–H amide for backbone registration and builds everything else from carbon.',
    },
    {
      drugKey: 'zankiren',
      name: 'Zankiren (abandoned)',
      smiles: ZANKIREN,
      changedSmarts: '[OX2H][CX4][CX4][OX2H]',
      whatChanged:
        'The same two-amide, diol design as remikiren, with a thiazole in place of the imidazole and a methylpiperazinyl sulfonamide cap.',
      whatItBuys:
        'The best of the peptidomimetics and still not enough — better oral absorption than its predecessors, but development stopped. Set beside aliskiren it isolates the variable that mattered: both engage the dyad through a transition-state isostere, but only aliskiren abandoned the peptide backbone wholesale and filled the S3 sub-pocket instead.',
    },
  ],
  transferCheck: {
    drugKey: 'remikiren',
    name: 'Remikiren (the peptidomimetic predecessor)',
    smiles: REMIKIREN,
    prompt:
      'This earlier renin inhibitor reaches the same catalytic aspartate dyad with a different group. Click the feature that does the job aliskiren’s amino-alcohol does.',
    answerSmarts: '[OX2H][CX4][CX4][OX2H]',
    explanation:
      'The vicinal diol — two hydroxyls on adjacent carbons. Aliskiren pairs an –NH₂ with an –OH; remikiren pairs two –OH groups. Either way the inhibitor presents two hydrogen-bonding atoms at roughly tetrahedral-intermediate spacing, which is the one idea every drug in this class shares. What changed between them was not the dyad contact but everything around it: the peptide backbone, and whether the S3 sub-pocket gets filled.',
    hint: 'Ignore the amide oxygens and the sulfonyl group. Look at the chain’s end for two –OH groups on neighbouring carbons.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 2V0Z: X-ray 2.2 A, human renin with aliskiren (\'inhibitor 10\', component C41), pepsin-type numbering as the note says; 11 quoted values reproduce to 0.01 A. The note\'s mapping to UniProt P00797 was not re-derived. Earlier note retained: Residue numbers (Asp32, Asp215, Gly217, Gly34, Ser76, Arg74, Tyr14, Thr12) and every distance quoted are measured from the renin–aliskiren co-crystal PDB 2V0Z, which uses pepsin numbering. UniProt P00797 annotates the same two catalytic aspartates as residues 104 and 292 of preprorenin; mature renin numbering (UniProt chain 67..406) makes them Asp38 and Asp226. Pepsin numbering is a structural alignment, not a fixed offset, so the three systems cannot be interconverted by arithmetic — if a lesson or exam uses mature-renin numbering these labels must be translated, not shifted.',
    'Checked 2026-12-16: PARTIAL, with a CORRECTION, against the TEKTURNA FDA label (openFDA, 2024): aliskiren is poorly absorbed with bioavailability about 2.5% (VERIFIED) and an accumulation half-life of about 24 h. CORRECTED: a high-fat meal decreases mean AUC by 71% and Cmax by 85% (not a halving), so the lesson now says a high-fat meal cuts absorption by about 70 per cent. Label advice is to take it consistently with regard to meals.',
    'Checked 2026-12-16: VERIFIED. In 2V0Z (chain C) Pro111, Phe112, Leu114, Ala115, Tyr14 and Thr12 all have an atom within 4.5 A of aliskiren; the 4.5 A shell also contains Ala218, Ala303, Arg74, Asp32, Asp215, Gln13, Gln128, Gly34, Gly217, Ile130, Ile291, Leu213, Phe117, Ser35, Ser76, Ser219, Thr77, Thr216, Thr295, Tyr75, Tyr155, Val30 and Val120. Earlier note retained: The S3 sub-pocket lining residues (Pro111, Phe112, Leu114, Ala115 alongside Tyr14 and Thr12) are those within 4.5 Å of the ligand in 2V0Z; which of them medicinal chemists conventionally name as "S3sp" was not checked.',
    'That renin’s only known physiological substrate is angiotensinogen, and the resulting absence of a bradykinin-mediated cough, is standard teaching and was not verified here.',
    'The accounts of why enalkiren, remikiren and zankiren were abandoned, and the ~1 per cent bioavailability quoted for remikiren, are literature summary rather than a verified regulatory record.',
    'Checked 2026-12-16: VERIFIED against PubChem: aliskiren CID 5493444 has 4 defined stereocentres (C30H53N3O6). Earlier note retained: Aliskiren is drawn flat: it has four stereocentres (2S,4S,5S,7S) and the SMILES used here carries none of them, so the structure teaches connectivity only.',
    'The claim that P-glycoprotein contributes to the low bioavailability is the standard explanation but was not verified against a transport study here.',
  ],
  alsoSee: ['ace_inhibitors', 'arbs'],
};
