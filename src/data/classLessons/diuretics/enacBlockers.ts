import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const AMILORIDE = 'C1(=C(N=C(C(=N1)Cl)N)N)C(=O)N=C(N)N';
const TRIAMTERENE = 'C1=CC=C(C=C1)C2=NC3=C(N=C(N=C3N=C2N)N)N';

export const ENAC_BLOCKERS_LESSON: ClassLesson = {
  classId: 'enac_blockers',
  title: 'Potassium-Sparing ENaC Blockers',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The epithelial sodium channel ENaC, in the apical membrane of principal cells in the late distal tubule and collecting duct. The drug plugs the pore from the luminal side. No structure of ENaC with either of these drugs bound exists, so this lesson names no residues.',
    intendedEffect:
      'Stop sodium entering the principal cell. Because that entry is what makes the lumen electrically negative, blocking it removes the driving force for potassium and hydrogen ion to be secreted — so sodium is lost and potassium is kept. The natriuresis is small; the potassium sparing is the reason these drugs are used.',
    problemSolved:
      'Almost always the hypokalaemia caused by another diuretic, which is why these appear mostly in combination tablets. Alone they treat Liddle syndrome, where the channel itself is overactive and a mineralocorticoid antagonist would be useless. The danger is the mirror image of the benefit: combined with an ACE inhibitor, an ARB or a potassium supplement, they cause hyperkalaemia.',
  },
  prototype: {
    drugKey: 'amiloride',
    name: 'Amiloride',
    smiles: AMILORIDE,
    cid: 16231,
    pharmacophoreSummary:
      'A chlorinated pyrazine ring carrying two amino groups and an acylguanidine. The acylguanidine is protonated at physiological pH, so the molecule is a permanent organic cation — and that charge, sitting in a channel built to conduct Na⁺, is the entire mechanism.',
  },
  pieces: [
    {
      id: 'acylguanidine',
      label: 'The acylguanidine (a sodium ion with a handle)',
      roleType: 'PD',
      smarts: '[NX2]=[CX3]([NX3])[NX3]',
      question:
        'This drug blocks a channel that conducts sodium ions. Click the group that lets it pretend to be one.',
      hint: 'One carbon bonded to three nitrogens, attached through a C=O to the ring.',
      wrongClickNote: 'That is the acylguanidine, the permanently charged group that plugs the pore.',
      explanation:
        'A guanidine is among the most basic groups in organic chemistry; acylating it lowers the pKa but leaves it still largely protonated at pH 7.4. The result is a flat, delocalised cation of roughly the size of a hydrated sodium ion, which lodges in the narrowest part of the channel and stops conduction.',
      whyItMustBeThere:
        'The charge is the drug. Block is voltage-dependent and competitive with sodium — raise luminal sodium and the block weakens — which is exactly the behaviour expected of a cation competing for a site in the conduction pathway rather than binding a receptor. It also explains the specificity: nothing about this molecule resembles aldosterone, so it works whether or not the mineralocorticoid receptor is involved, and in Liddle syndrome it is the only thing that works.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'The narrow outer vestibule of the ENaC pore, approached from the luminal side. No residue is named because no amiloride-bound ENaC structure exists.',
        theory:
          'A pore blocker needs to match the channel’s selectivity filter in size and charge, not to fit a binding pocket. Delocalising the positive charge over a flat guanidinium gives a cation that is large enough to jam a sodium-selective constriction and too large to pass through it. Voltage dependence follows automatically, since the blocker is driven into the field along with the permeant ion.',
        breaksIf:
          'The guanidine is removed or made non-basic, or the drug is applied to the basolateral side, where it cannot reach the pore mouth at all.',
      },
    },
    {
      id: 'ring-amines',
      label: 'The two ring amino groups',
      roleType: 'PD',
      smarts: '[NX3;H2]c',
      question:
        'Two small –NH₂ groups sit directly on the ring. Click them.',
      hint: 'Nitrogens carrying two hydrogens attached straight to the aromatic ring — not the ones in the three-nitrogen group.',
      wrongClickNote: 'Those are the ring amino groups.',
      explanation:
        'They donate electron density into the pyrazine ring and provide hydrogen-bond donors flanking the cationic head. Together with the ring nitrogens they make this a very polar, highly hydrogen-bonding small molecule.',
      whyItMustBeThere:
        'They tune the basicity of the acylguanidine and add contacts in the vestibule, but their larger consequence is pharmacokinetic. This much polarity on a permanently charged molecule means amiloride is not metabolised at all and is eliminated unchanged by the kidney — so in renal impairment it accumulates, and the hyperkalaemia that is already its main risk becomes considerably more likely.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Polar groups lining the outer vestibule of the ENaC pore; no residue is asserted.',
        theory:
          'A charged blocker usually carries polar substituents that increase its residence time without changing the charge that does the blocking. The cost is that such a molecule cannot cross membranes or be metabolised, so the kidney becomes its only route out — which matters most in precisely the patients who need it.',
        breaksIf: 'The amines are alkylated or removed, lowering affinity and altering the acylguanidine’s ionisation.',
      },
    },
    {
      id: 'ring-chloride',
      label: 'The ring chloride',
      roleType: 'CORE',
      smarts: '[Cl]c',
      question: 'Click the single chlorine on the pyrazine ring.',
      hint: 'The only halogen in the molecule.',
      wrongClickNote: 'That is the pyrazine chloride.',
      explanation:
        'Electron-withdrawing, so it lowers the electron density of the ring and with it the basicity of the attached groups, and it adds a little bulk to a very small molecule.',
      whyItMustBeThere:
        'It is a tuning substituent rather than a pharmacophore. Triamterene is the proof: a completely different ring system with no chlorine and no acylguanidine, blocking the same channel. The two drugs share a mechanism and almost no chemistry, which is the point of looking at them together.',
    },
  ],
  relatives: [
    {
      drugKey: 'triamterene',
      name: 'Triamterene (same channel, different molecule)',
      smiles: TRIAMTERENE,
      changedSmarts: '[NX3;H2]c',
      whatChanged:
        'A pteridine — a fused bicyclic ring with four nitrogens — carrying three amino groups and a phenyl. No chlorine, no acylguanidine, no pyrazine.',
      whatItBuys:
        'The same potassium-sparing block by the same pore-plugging mechanism, reached from a quite different starting point: here the basic ring system itself carries the charge instead of a separate guanidine. It is less potent, shorter-acting and, unlike amiloride, extensively metabolised. Triamterene itself can crystallise in the urine and form kidney stones, a hazard listed for triamterene but not for amiloride.',
    },
    {
      drugKey: 'spironolactone',
      name: 'Spironolactone (for contrast — the other way to spare potassium)',
      smiles: 'CC(=O)SC1CC2=CC(=O)CCC2(C3C1C4CCC5(C4(CC3)C)CCC(=O)O5)C',
      changedSmarts: '[CX3](=O)[OX2][CX4]',
      whatChanged:
        'A steroid, not a cation. It does not touch the channel; it blocks the receptor that makes the cell build more channel.',
      whatItBuys:
        'The comparison that makes both mechanisms clear. Spironolactone works upstream, by preventing transcription of ENaC and the Na⁺/K⁺-ATPase, so it needs aldosterone to be driving the system and takes days to act. Amiloride works on the channel protein itself, immediately, and regardless of aldosterone — which is why only amiloride treats Liddle syndrome, where the channel is constitutively open and the receptor is irrelevant.',
    },
  ],
  transferCheck: {
    drugKey: 'triamterene',
    name: 'Triamterene',
    smiles: TRIAMTERENE,
    prompt:
      'Triamterene has no acylguanidine and no chlorine, yet it blocks the same channel as amiloride. Click the groups that let it carry the charge instead.',
    answerSmarts: '[NX3;H2]c',
    explanation:
      'The three amino groups on the pteridine ring. Amiloride concentrates its positive charge in a separate acylguanidine bolted to the ring; triamterene spreads basicity across a nitrogen-rich fused ring system decorated with amines, and the protonated result is again a flat organic cation of about the right size to jam a sodium-selective pore. Same mechanism, same clinical effect, two unrelated scaffolds — which tells you the pharmacophore here is a physical property, a cation of a particular size and shape, rather than a specific functional group.',
    hint: 'The nitrogens carrying two hydrogens each, attached directly to the ring system. There are three.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 6BQN: cryo-EM 3.9 A ENaC (mouse and human chains with Fab fragments); 6WTH: cryo-EM 3.06 A \'full-length human ENaC ECD\' with Fab fragments; neither has an inhibitor ligand, consistent with making no residue-level claim. Earlier note retained: No residue-level claim is made, deliberately. ENaC structures exist (PDB 6BQN and 6WTH, the alpha/beta/gamma heterotrimer with Fab fragments) but neither contains amiloride or triamterene, so there is no co-structure to measure. Amiloride-bound structures in the PDB belong to the related acid-sensing ion channels rather than to ENaC, and were not used here because that is a different channel.',
    'The description of block as voltage-dependent and competitive with luminal sodium is standard electrophysiology for amiloride and was not verified against a primary source.',
    'That the protonated acylguanidine approximates the size of a hydrated sodium ion is the usual explanation for pore block; no radius calculation was performed.',
    'Checked 2026-12-16: PARTIAL against FDA labels (openFDA). Amiloride: VERIFIED, label states it is not metabolised by the liver and is excreted unchanged by the kidneys (about 50% in urine and 40% in stool within 72 h of a 20 mg dose). Triamterene: VERIFIED that it is primarily metabolised to the sulfate conjugate of hydroxytriamterene, which is pharmacologically active and reaches plasma and urine levels well above the parent. CORRECTED: the triamterene/hydrochlorothiazide label\'s adverse-reactions section lists renal stones composed of triamterene (the parent drug) with other calculus materials; it does not say the metabolite is the poorly soluble species, so the lesson now names the drug, not its metabolite, and no longer links stones to metabolism. Searched the amiloride and triamterene labels for crystalluria / poor solubility: no such wording found (amiloride label has no stone warning in the sections searched; absence of a label warning is not proof of absence of risk).',
    'Checked 2026-12-16: PARTIAL. Duration: amiloride\'s label gives onset-to-peak 6-10 h and effect lasting about 24 h; the triamterene/hydrochlorothiazide label says triamterene\'s onset and duration of activity is similar to hydrochlorothiazide (diuretic activity about 6-12 h), so triamterene being shorter-acting is supported. Potency: no label figure compares the two; \'less potent\' remains unsourced teaching.',
    'The Liddle syndrome argument — that only a channel blocker works because the defect is in the channel rather than the receptor — is standard teaching and is the lesson’s main conceptual claim; it was not verified against a clinical source.',
    'Checked 2026-12-16: VERIFIED against PubChem: amiloride CID 16231 and triamterene CID 5546 each have 0 stereocentres. Earlier note retained: Both structures are drawn flat; neither drug has a stereocentre, so nothing is lost. Amiloride is drawn in one tautomer of the acylguanidine and the predominant tautomer is not asserted.',
  ],
  alsoSee: ['mr_antagonists', 'loop_diuretics'],
};
