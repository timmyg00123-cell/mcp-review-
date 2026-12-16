import type { ClassLesson } from '../../../types/classLesson';

const CAPTOPRIL = 'CC(CS)C(=O)N1CCCC1C(=O)O';
const ENALAPRIL = 'CCOC(=O)C(CCc1ccccc1)NC(C)C(=O)N1CCCC1C(=O)O';
const ENALAPRILAT = 'CC(C(=O)N1CCCC1C(=O)O)NC(CCc1ccccc1)C(=O)O';
const LISINOPRIL = 'C1CC(N(C1)C(=O)C(CCCCN)NC(CCC2=CC=CC=C2)C(=O)O)C(=O)O';
const FOSINOPRIL = 'CCC(=O)OC(C(C)C)OP(=O)(CCCCC1=CC=CC=C1)CC(=O)N2CC(CC2C(=O)O)C3CCCCC3';
const RAMIPRIL = 'CCOC(=O)C(CCc1ccccc1)NC(C)C(=O)N1C(C(=O)O)CC2CCCC12';

export const ACE_INHIBITORS_LESSON: ClassLesson = {
  classId: 'ace_inhibitors',
  title: 'ACE Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target: 'Angiotensin-converting enzyme — a zinc metallopeptidase; the drug sits in the catalytic site and chelates the active-site Zn²⁺.',
    intendedEffect:
      'Block Ang I → Ang II: less vasoconstriction, less aldosterone, less sympathetic facilitation, less myocyte hypertrophy and fibrosis. Because the same enzyme (kininase II) degrades bradykinin, bradykinin also rises — vasodilation, and also the cough and angioedema.',
    problemSolved:
      'The RAAS arm of heart failure. Afterload falls, remodelling slows and mortality falls. The trade-offs are hyperkalemia, a functional fall in GFR, fetal toxicity and the bradykinin side effects.',
  },
  prototype: {
    drugKey: 'captopril',
    name: 'Captopril',
    smiles: CAPTOPRIL,
    cid: 44093,
    pharmacophoreSummary:
      'A tripartite transition-state mimic of the dipeptide ACE would otherwise cleave: a zinc-binding group (here a free thiol), an amide carbonyl that reads as the scissile peptide bond, and a C-terminal carboxylate on a proline that fills the S2′ pocket — with a methyl standing in for an alanine side chain.',
  },
  pieces: [
    {
      id: 'thiol',
      label: 'Free sulfhydryl (–SH), the zinc-binding group',
      roleType: 'PD',
      smarts: '[SX2H][CX4]',
      question:
        'ACE cannot work without its catalytic Zn²⁺. Captopril\u2019s whole design is to take that zinc away from the substrate. Click the atom that grabs it.',
      hint: 'There is exactly one sulfur in the molecule.',
      wrongClickNote:
        'That is the free thiol: the zinc binder, and the source of captopril\u2019s rash and metallic taste.',
      explanation:
        'The thiolate coordinates the active-site Zn²⁺ directly. Sulfur is a soft, polarizable donor and zinc is a borderline-soft acceptor, so the Zn–S bond is unusually strong — captopril reaches low-nanomolar potency with a molecule of only 217 Da.',
      whyItMustBeThere:
        'It is the group that converts a weak peptide analogue into a drug: the thiol-free parent (succinyl-proline) is orders of magnitude weaker. The same reactive sulfur is also captopril\u2019s liability — it forms mixed disulfides and is linked to rash, dysgeusia (metallic taste) and proteinuria, which is why every later ACE inhibitor replaced it with a carboxylate or phosphinate.',
      bindingTheory: {
        interactionType: 'coordination',
        partner: 'The catalytic Zn²⁺ of ACE, held by two histidines and a glutamate in the HEXXH motif.',
        theory:
          'Dative metal–ligand coordination, the strongest non-covalent interaction used in this class. Strength comes from soft–soft matching (S⁻ with Zn²⁺) and from the thiol being partly ionized near the site: with pKa ≈ 9.8 only a small fraction is thiolate in bulk water, but the metal pulls the equilibrium over on binding. Captopril is also the reason the class is dosed on an empty stomach — food blunts its absorption.',
        keyNumber: 'Thiol pKa ≈ 9.8; the C-terminal COOH pKa ≈ 3.7, so the drug is an anion at pH 7.4.',
        breaksIf: 'The thiol is oxidized to a disulfide, S-methylated, or replaced by a group that cannot donate to zinc.',
      },
    },
    {
      id: 'methyl',
      label: 'α-Methyl (the alanine side-chain mimic)',
      roleType: 'PD',
      smarts: '[CH3][CX4H;$(C[CX4][SX2H])]',
      question:
        'ACE works by snipping the C-terminal His-Leu off angiotensin I, so its subsites are shaped for small hydrophobic side chains. Click the small hydrocarbon that occupies one of them.',
      hint: 'A lone methyl group on the carbon next to the thiol-bearing arm.',
      wrongClickNote:
        'That is the α-methyl that fills the S1′ subsite and fixes the stereochemistry of the zinc arm.',
      explanation:
        'The (S)-methyl sits in the S1′ subsite and fixes the stereochemistry of the zinc arm. Its configuration is not optional: the (R)-epimer is roughly 100-fold weaker.',
      whyItMustBeThere:
        'It is the cheapest way to pay for the hydrophobic subsite and to rigidify the chain so the thiol and the carboxylate present simultaneously. Later drugs enlarge this position into a phenylpropyl group (enalapril, lisinopril) and gain potency.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The S1′ subsite of the ACE active site, immediately adjacent to the zinc.',
        theory:
          'A small desolvation-driven contact whose main value is stereochemical: it locks the ligand into the single rotamer in which the Zn-binding sulfur and the S2′ carboxylate both reach their partners. Entropic pre-organization, not enthalpy, is what is being bought.',
        breaksIf: 'The centre is inverted to (R), or the methyl is deleted so the chain becomes floppy.',
      },
    },
    {
      id: 'amide-carbonyl',
      label: 'Amide carbonyl (the scissile-bond mimic)',
      roleType: 'PD',
      smarts: '[CX3](=O)[NX3;R]',
      question:
        'Captopril is a peptide impostor. Click the bond that makes the enzyme read it as a peptide at all.',
      hint: 'A C=O joined to the nitrogen of the ring.',
      wrongClickNote:
        'That is the amide that mimics the peptide bond ACE would cleave.',
      explanation:
        'This amide occupies the position of the peptide bond ACE would hydrolyse and hydrogen bonds to the backbone-recognition residues of the site, so the enzyme engages the drug as substrate — but there is nothing here it can cleave.',
      whyItMustBeThere:
        'Every ACE inhibitor keeps this amide. Delete it (link the two halves by a hydrocarbon) and the enzyme no longer recognizes the ligand as a peptide, which is where most of the affinity comes from.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Backbone/side-chain H-bond donors of the ACE active site (His-513 and Tyr-520 region in human ACE numbering).',
        theory:
          'Two to three directional H-bonds on a planar, conformationally locked amide — cheap in entropy because the amide cannot rotate freely, and precise because the carbonyl lone pairs sit in the plane the enzyme expects for a substrate backbone.',
        breaksIf: 'The amide is replaced by an ester (hydrolysed in vivo) or by a non-polar linker.',
      },
    },
    {
      id: 'carboxylate',
      label: 'C-terminal carboxylate on the proline',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question:
        'ACE is a C-terminal-cutting peptidase: it needs to see the free acid end of its substrate. Click the group that supplies it.',
      hint: 'Go to the end of the molecule opposite the sulfur; one carbon there carries two oxygens.',
      wrongClickNote:
        'That is the C-terminal carboxylate that salt-bridges the substrate-recognition pocket.',
      explanation:
        'Ionized at pH 7.4 (pKa ≈ 3.7), this carboxylate makes a salt bridge to the cationic residues that normally hold a substrate\u2019s C-terminus, orienting the whole molecule so the zinc binder lands on the metal.',
      whyItMustBeThere:
        'Mask it as an ester and affinity collapses — which is precisely the prodrug trick: enalapril is the inactive ethyl ester, and esterases unmask the acid to give enalaprilat. The acid also explains the class pharmacokinetics: polar anions, mostly renally cleared, needing dose reduction in CKD.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'The C-terminal recognition pocket of ACE (the Lys511/Tyr520/Tyr523 cluster, tACE numbering, with His513 close by).',
        theory:
          'A doubly ionic, solvent-exposed interaction: at pH 7.4 the group is >99.9% ionized (pKa ≈ 3.7), so the cost of ionization is zero and only desolvation is paid. Because it is near the surface, this contact drives orientation more than raw affinity.',
        keyNumber: 'pKa ≈ 3.7 → essentially 100% anionic at pH 7.4.',
        breaksIf: 'It is esterified (prodrug, inactive until hydrolysed) or amidated.',
      },
    },
    {
      id: 'proline',
      label: 'Proline ring (the C-terminal scaffold)',
      roleType: 'CORE',
      smarts: 'C1CCCN1',
      question:
        'The last piece is the ring itself. Click it and ask why a proline, of all amino acids, closes every molecule in this class.',
      hint: 'The five-membered ring containing the nitrogen.',
      wrongClickNote:
        'That is the proline ring: the rigid scaffold holding the zinc binder and the terminal acid a fixed distance apart.',
      explanation:
        'Proline came from the snake-venom peptide teprotide, whose ACE-inhibiting fragments all ended in Pro. The ring restricts rotation around the amide and holds the carboxylate at a fixed distance and angle from the zinc binder.',
      whyItMustBeThere:
        'It is the geometric ruler of the class: the Zn-binding group and the C-terminal acid must be a defined distance apart, and a rigid ring is the reliable way to guarantee it. Later drugs swap in bigger rings (ramipril\u2019s bicyclic, quinapril\u2019s tetrahydroisoquinoline) to tune lipophilicity and duration without moving those two anchors.',
    },
  ],
  relatives: [
    {
      drugKey: 'enalapril',
      name: 'Enalapril',
      smiles: ENALAPRIL,
      changedSmarts: '[CH3][CH2][OX2][CX3]=O',
      whatChanged:
        'The thiol is replaced by a carboxylate (on a phenylpropyl arm) and that carboxylate is masked as an ethyl ester.',
      whatItBuys:
        'No sulfur means no rash or metallic taste; the ester means the molecule is lipophilic enough to be absorbed and then hydrolysed by hepatic esterases to the active di-acid. The price is a prodrug step: slower onset and reliance on liver esterase activity.',
    },
    {
      drugKey: 'enalaprilat',
      name: 'Enalaprilat',
      smiles: ENALAPRILAT,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged: 'The active di-acid: the ethyl ester of enalapril has been cleaved.',
      whatItBuys:
        'The actual ACE inhibitor, and the only member usable IV — being a di-anion it is poorly absorbed orally (that is exactly why enalapril exists), and it is cleared renally.',
    },
    {
      drugKey: 'lisinopril',
      name: 'Lisinopril',
      smiles: LISINOPRIL,
      changedSmarts: '[NX3;H2][CX4][CX4][CX4][CX4]',
      whatChanged: 'A lysine-like 4-aminobutyl side chain replaces enalapril\u2019s methyl; no ester.',
      whatItBuys:
        'An active, non-prodrug di-acid with a protonated side-chain amine: one of the most hydrophilic ACE inhibitors (computed logP around −1 to −3 depending on method), not metabolized at all, excreted unchanged renally, long acting (once daily). Liver disease does not matter; kidney disease does.',
    },
    {
      drugKey: 'fosinopril',
      name: 'Fosinopril',
      smiles: FOSINOPRIL,
      changedSmarts: '[PX4](=O)',
      whatChanged: 'The zinc-binding group is a phosphinate, delivered as an acyl ester prodrug.',
      whatItBuys:
        'The phosphinate mimics the tetrahedral transition state of peptide hydrolysis more faithfully than a carboxylate, and fosinoprilat clears by both hepatic and renal routes roughly 50:50 — so it is the member least likely to accumulate in renal impairment.',
    },
    {
      drugKey: 'ramipril',
      name: 'Ramipril (and quinapril, benazepril)',
      smiles: RAMIPRIL,
      changedSmarts: '[CH3][CH2][OX2][CX3]=O',
      whatChanged:
        'Same enalapril chemistry with the proline swapped for a larger fused or aromatic-fused ring, still as an ethyl-ester prodrug.',
      whatItBuys:
        'More lipophilic rings give higher tissue ACE affinity and longer dosing intervals; the group behaves as one family, with ramipril carrying the strongest outcome data outside enalapril.',
    },
  ],
  transferCheck: {
    drugKey: 'fosinopril',
    name: 'Fosinopril',
    smiles: FOSINOPRIL,
    prompt:
      'Fosinopril looks nothing like captopril at first glance. Click the group that will do captopril\u2019s thiol job — coordinating the catalytic Zn²⁺ — once esterases have unmasked it.',
    answerSmarts: '[PX4](=O)',
    explanation:
      'The phosphinate. Note what is drawn: one phosphinate oxygen is still esterified, so this is the prodrug and it cannot chelate zinc yet. After esterases cleave that ester, fosinoprilat presents an anionic, tetrahedral P=O / P–O⁻ pair to the metal, mimicking the transition state of peptide hydrolysis. Everything else — amide, ring, terminal acid — is the familiar pharmacophore; only the metal binder changed (thiol → carboxylate → phosphinate).',
    hint: 'Look for an atom that is neither C, N nor O, carrying a double-bonded oxygen in the middle of the chain.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED against PubChem: lisinopril CID 5362119 XLogP -2.9 (REST property record, 2026-12-16). Earlier note retained: Lisinopril lipophilicity is given as a range ("around −1 to −3 depending on method") because computed logP values for it disagree between predictors. PubChem reports XLogP3 −2.9 for CID 5362119 — the same number through its REST XLogP property and on its compound page (checked 2026-12-11) — while other predictors give less negative values. No single source is adopted.',
    'Checked 2026-12-16: PARTIAL. PubMed shows captopril potency depends heavily on assay: IC50 about 95 nM against ACE-mediated degradation of a heptapeptide in mouse brain membranes (PMID 3001497) and 0.51 nM against purified sheep-lung ACE (PMID 34086160). The earlier 2-25 nM range was not reproduced from a primary paper here. "Low-nanomolar" is a reasonable teaching label but the number is assay-dependent; the original design papers (Ondetti 1977, PMID 191908; Cushman 1977, PMID 200262) had no retrievable abstract figure.',
    'Checked 2026-12-16: VERIFIED against PubChem (PUG-View Dissociation Constants, captopril CID 44093): pKa1 3.7 and pKa2 9.8, matching carboxyl about 3.7 and thiol about 9.8. Earlier note retained: Captopril pKa values (thiol ≈ 9.8, carboxyl ≈ 3.7) are literature-typical; the ionization percentages follow from them.',
    'The "~100-fold weaker (R)-epimer" and "orders of magnitude weaker without the thiol" figures are order-of-magnitude teaching values.',
    'Checked 2026-12-16: VERIFIED against the fosinopril sodium FDA label (openFDA, 2021): after oral radiolabelled fosinopril about half of the absorbed dose is excreted in urine and the remainder in faeces, and the label says hepatobiliary elimination partially compensates for reduced renal elimination so fosinoprilat clearance does not differ appreciably across degrees of renal failure. "Roughly 50:50" is a fair summary of the label\'s urine-versus-faeces split of the absorbed dose.',
    'The teprotide/snake-venom origin of the proline terminus is historical background, not a structural claim.',
    'Whether tissue-ACE affinity differences between ramipril, quinapril and benazepril translate into outcome differences is unsettled; no such claim is made.',
  ],
};
