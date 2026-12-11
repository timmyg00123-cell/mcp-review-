import type { ClassLesson } from '../../../types/classLesson';

const SACUBITRIL = 'CCOC(=O)C(C)CC(CC1=CC=C(C=C1)C2=CC=CC=C2)NC(=O)CCC(=O)O';
const SACUBITRILAT = 'CC(CC(CC1=CC=C(C=C1)C2=CC=CC=C2)NC(=O)CCC(=O)O)C(=O)O';
const SACUBITRIL_VALSARTAN =
  'CCOC(=O)C(C)CC(CC1=CC=C(C=C1)C2=CC=CC=C2)NC(=O)CCC(=O)O.CCCCC(=O)N(CC1=CC=C(C=C1)C2=CC=CC=C2C3=NNN=N3)C(C(C)C)C(=O)O';
const OMAPATRILAT = 'C1CC(N2C(C1)SCCC(C2=O)NC(=O)C(CC3=CC=CC=C3)S)C(=O)O';
const THIORPHAN = 'C1=CC=C(C=C1)CC(CS)C(=O)NCC(=O)O';

export const NEPRILYSIN_INHIBITORS_LESSON: ClassLesson = {
  classId: 'neprilysin_inhibitors',
  title: 'Neprilysin Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target: 'Neprilysin (neutral endopeptidase, NEP) — another zinc metallopeptidase, this one on the surface of kidney, lung, vascular and cardiac cells.',
    intendedEffect:
      'Stop the breakdown of the natriuretic peptides (ANP, BNP, CNP) and related vasodilator peptides → more cGMP → natriuresis, vasodilation, less fibrosis and less sympathetic drive. The failing heart\u2019s own counter-regulatory hormone system is left in place instead of being digested.',
    problemSolved:
      'In HFrEF the heart secretes natriuretic peptides but neprilysin clears them as fast as they appear. Blocking the enzyme amplifies an endogenous good signal rather than adding a new one — but neprilysin also clears bradykinin, so what it is paired with matters enormously.',
  },
  prototype: {
    drugKey: 'sacubitril',
    name: 'Sacubitril',
    smiles: SACUBITRIL,
    cid: 9811834,
    pharmacophoreSummary:
      'A succinic-acid half-amide on a biphenylalanine-like backbone: a zinc-binding carboxylate (shipped masked as an ethyl ester), an amide that reads as a peptide bond, a free succinate carboxylate for the arginine clamp, and a biphenyl that fills neprilysin\u2019s big hydrophobic S1′ pocket.',
  },
  pieces: [
    {
      id: 'biphenyl',
      label: 'Biphenylmethyl arm (the S1′ filler)',
      roleType: 'PD',
      smarts: 'c1ccccc1-c1ccccc1',
      question:
        'Neprilysin prefers to cut peptides on the N-terminal side of a bulky hydrophobic residue, so its S1′ pocket is large and greasy. Click the part of sacubitril built to fill it.',
      hint: 'Two directly bonded benzene rings.',
      wrongClickNote:
        'That is a polar group making electrostatic contacts. The S1′ filler is the large aromatic system.',
      explanation:
        'The biphenyl occupies the deep hydrophobic S1′ channel that normally accepts a Phe or Tyr side chain. It is the single largest source of binding energy and the main reason sacubitrilat is selective for neprilysin over ACE.',
      whyItMustBeThere:
        'Cut it back to a single phenyl (as in thiorphan) and potency and selectivity both drop. It is also why the molecule is lipophilic enough to be absorbed once one acid is masked.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The S1′ hydrophobic pocket of neprilysin, the deepest subsite of the catalytic cleft.',
        theory:
          'A large buried-surface interaction: two rings bury roughly 150–200 Å² of hydrocarbon, which dominates the binding free energy. Selectivity comes from pocket size rather than chemistry — ACE\u2019s corresponding subsite cannot accept a whole biphenyl.',
        breaksIf: 'The distal ring is removed, or polar substituents are added that must be desolvated inside the pocket.',
      },
    },
    {
      id: 'succinate-acid',
      label: 'Free succinate carboxylate',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question:
        'Sacubitril carries one acid already unmasked. Click it — then ask why the molecule needs two acidic groups at opposite ends.',
      hint: 'A –COOH at the end of the short chain attached to the amide nitrogen, away from the biphenyl.',
      wrongClickNote:
        'That is the ester (a masked acid), not the free one. Look for the terminal –COOH.',
      explanation:
        'This carboxylate makes a salt bridge with the arginine that normally binds a substrate\u2019s carbonyl/terminal charge, holding the molecule in register while the other end reaches the zinc.',
      whyItMustBeThere:
        'It is a second anchor: a one-point zinc binder would dissociate quickly. Two charged contacts plus the biphenyl give sacubitrilat a slow off-rate and a once-to-twice-daily duration. The same two charges are why sacubitrilat is cleared renally and barely metabolized.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'The conserved active-site arginine of neprilysin (Arg102 in the common numbering) in the S2′/S1 region.',
        theory:
          'A bidentate salt bridge. At carboxylic-acid pKa ≈ 4 the group is >99.9% anionic at pH 7.4, so no ionization penalty is paid; the arginine guanidinium is permanently charged, giving a geometry-tolerant, strong pairing.',
        keyNumber: 'pKa ≈ 4 → essentially fully ionized at pH 7.4.',
        breaksIf: 'It is esterified or amidated, or the chain length changes so the arginine is out of reach.',
      },
    },
    {
      id: 'amide',
      label: 'Amide bond (the peptide-bond mimic)',
      roleType: 'PD',
      smarts: '[NX3;H1][CX3]=O',
      question:
        'Neprilysin is a peptidase; it has to believe this molecule is a peptide. Click the group that supplies that illusion.',
      hint: 'An N–H next to a C=O, joining the succinate chain to the main backbone.',
      wrongClickNote:
        'That group is an acid or an ester. Look for the N–H beside a carbonyl.',
      explanation:
        'The secondary amide gives both an H-bond donor (N–H) and an acceptor (C=O) in the geometry the enzyme uses to read a substrate backbone, so the drug is recognized as a peptide analogue it cannot cleave.',
      whyItMustBeThere:
        'Replace it with an ester and it is hydrolysed; replace it with a hydrocarbon and backbone recognition is lost. Amide planarity costs no conformational entropy, which makes it an efficient way to buy two H-bonds.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The backbone-recognition H-bond network of the neprilysin catalytic cleft (around Asn542/Arg717 in human NEP numbering).',
        theory:
          'Two short, directional H-bonds on a rigid planar unit. Their value is positional: they fix the distance between the zinc-binding carboxylate and the biphenyl so both engage at once, which is the hallmark of a transition-state-analogue inhibitor.',
        breaksIf: 'The amide is N-methylated (donor lost), reduced to an amine, or swapped for an ester.',
      },
    },
    {
      id: 'ethyl-ester',
      label: 'Ethyl ester — the prodrug mask on the zinc binder',
      roleType: 'PRODRUG',
      smarts: '[CH3][CH2][OX2][CX3]=O',
      question:
        'Sacubitril itself is a weak neprilysin inhibitor. Click the group that is deliberately covering up the active one.',
      hint: 'A C=O with an –O–CH₂CH₃ attached: an ester, not an acid.',
      wrongClickNote:
        'That is a free acid or an amide. The mask is the ester — look for the ethyl group on an oxygen.',
      explanation:
        'The carboxylate that will chelate the catalytic Zn²⁺ is shipped as an ethyl ester. Carboxylesterase (mainly CES1) cleaves it after absorption to give sacubitrilat (LBQ657), the real inhibitor.',
      whyItMustBeThere:
        'A di-anion would hardly cross the gut wall. Masking one acid raises lipophilicity enough for oral absorption (XLogP ≈ 3.7 as the ester) and the body then unmasks it — classic ester-prodrug logic, the same move enalapril makes. Sacubitrilat has a half-life around 11.5 h and is largely renally excreted.',
    },
  ],
  relatives: [
    {
      drugKey: 'sacubitrilat',
      name: 'Sacubitrilat (LBQ657)',
      smiles: SACUBITRILAT,
      changedSmarts: '[CH3][CX4H]([CX3](=O)[OX2H])',
      whatChanged: 'The ethyl ester has been hydrolysed, exposing the second carboxylate.',
      whatItBuys:
        'The active drug: the freed carboxylate coordinates the catalytic Zn²⁺, which with the succinate salt bridge and the biphenyl gives potent, long-lasting neprilysin inhibition. Being a di-anion it stays extracellular and is cleared by the kidney.',
    },
    {
      drugKey: 'sacubitril/valsartan',
      name: 'Sacubitril/valsartan (Entresto)',
      smiles: SACUBITRIL_VALSARTAN,
      whatChanged:
        'Sacubitril co-crystallized with valsartan and sodium in a single supramolecular complex (6 : 6 : 18 sacubitril : valsartan : Na⁺).',
      whatItBuys:
        'One tablet, two mechanisms, with the two components absorbed in a fixed ratio. The partner must be an ARB: pairing neprilysin inhibition with an ACE inhibitor removes two bradykinin-clearing routes at once, which is why omapatrilat failed and why a 36-hour washout is required when switching from an ACE inhibitor.',
    },
    {
      drugKey: 'omapatrilat',
      name: 'Omapatrilat (withdrawn)',
      smiles: OMAPATRILAT,
      changedSmarts: '[SX2H]',
      whatChanged:
        'A single molecule designed to inhibit ACE and neprilysin together, using a captopril-style thiol as the zinc binder.',
      whatItBuys:
        'A cautionary tale. Dual ACE + NEP inhibition lowered blood pressure well but produced unacceptable angioedema, because both enzymes that clear bradykinin were blocked at once. This failure is the direct reason Entresto pairs an ARB, not an ACE inhibitor, with sacubitril.',
    },
    {
      drugKey: 'thiorphan',
      name: 'Thiorphan (and racecadotril, its prodrug)',
      smiles: THIORPHAN,
      changedSmarts: '[SX2H]',
      whatChanged: 'A minimal NEP inhibitor: thiol zinc binder, one phenyl, a glycine tail.',
      whatItBuys:
        'The pharmacophore stripped to essentials — enough to inhibit neprilysin (used as an antidiarrhoeal via enkephalin sparing), but without the biphenyl it lacks the potency, selectivity and duration needed in heart failure.',
    },
  ],
  transferCheck: {
    drugKey: 'sacubitrilat',
    name: 'Sacubitrilat (LBQ657)',
    smiles: SACUBITRILAT,
    prompt:
      'This is sacubitril after esterase cleavage. Click the group that now coordinates the catalytic Zn²⁺ of neprilysin.',
    answerSmarts: '[CH3][CX4H]([CX3](=O)[OX2H])',
    explanation:
      'The carboxylate on the methyl-bearing carbon — the one the ethyl ester was covering. The other acid (on the succinate chain) was free all along and binds the active-site arginine instead; only the unmasked one reaches the zinc.',
    hint: 'There are two –COOH groups now. The zinc binder is the one closer to the biphenyl, on the carbon that also carries a methyl.',
  },
  alsoSee: ['arbs'],
  flaggedClaims: [
    'Neprilysin residue numbers (Arg102, Asn542, Arg717) are taken from general NEP literature and labelled as such; they were not verified against a structure here.',
    'Sacubitrilat t½ ≈ 11.5 h and the 36-hour ACE-inhibitor washout come from the existing curated content/label and were not independently re-checked.',
    'The 6 : 6 : 18 sacubitril : valsartan : Na⁺ co-crystal stoichiometry is as stated in the existing module content.',
    'Buried-surface estimate for the biphenyl (~150–200 Å²) is an illustrative figure, not computed.',
    'Carboxylic-acid pKa ≈ 4 for the succinate arm is a generic value for an aliphatic half-amide acid.',
    'The module\u2019s own stored SMILES for sacubitril (MW ≈ 469.5) does not match PubChem CID 9811834 sacubitril (MW ≈ 411.5); this lesson uses the PubChem structure. The module structure record should be corrected separately.',
    'Omapatrilat and thiorphan SMILES are written flat (stereochemistry dropped) for rendering.',
  ],
  extraBlocks: [
    {
      type: 'perturbation-lab',
      id: 'sacubitril-entresto-activation-lab',
      title: 'Sacubitril Ester Prodrug Activation & Entresto Complex',
      prompt:
        'Step from the oral Sacubitril ethyl ester prodrug to active Sacubitrilat (LBQ657) and the Valsartan Na⁺ supramolecular co-crystal.',
      baselineStateId: 'sacubitril-prodrug',
      states: [
        {
          id: 'sacubitril-prodrug',
          label: '1. Sacubitril (Ethyl Ester Prodrug)',
          badge: 'PRODRUG',
          category: 'structural',
          smiles:
            'CCOC(=O)C(C)CC(CC1=CC=C(C=C1)C2=CC=CC=C2)NC(=O)CCC(=O)O',
          highlightSmarts: 'CCOC(=O)',
          highlightColor: '#d97706',
          metrics: [
            { label: 'Drug State', value: 'Oral Ethyl Ester Prodrug', tone: 'warning' },
            { label: 'Activation', value: 'Hepatic CES1 esterases', tone: 'neutral' },
            { label: 'Direct NEP Affinity', value: 'Low (masked Zn²⁺ binder)', tone: 'neutral' },
          ],
          explanation:
            'Masking one carboxylate as an ethyl ester improves oral membrane permeability. After absorption, hepatic carboxylesterases (CES1) cleave the ester to release active LBQ657.',
        },
        {
          id: 'sacubitrilat-active',
          label: '2. Sacubitrilat / LBQ657 (Active Di-Acid)',
          badge: 'Active NEP Inhibitor',
          category: 'structural',
          smiles:
            'CC(CC(CC1=CC=C(C=C1)C2=CC=CC=C2)NC(=O)CCC(=O)O)C(=O)O',
          highlightSmarts: 'CC(C(=O)O)C',
          highlightColor: '#16a34a',
          metrics: [
            { label: 'Target', value: 'Neprilysin catalytic Zn²⁺', tone: 'positive' },
            { label: 'Effect', value: 'Preserves ANP / BNP', tone: 'positive' },
            { label: 'Half-Life', value: '~11.5 hours', tone: 'neutral' },
          ],
          explanation:
            'Ester hydrolysis exposes the free carboxylate of Sacubitrilat (LBQ657), enabling potent Zn²⁺ coordination in neprilysin and preserving vasodilatory natriuretic peptides (ANP/BNP).',
        },
        {
          id: 'valsartan-na-cryst',
          label: '3. Valsartan + Na⁺ Co-Crystal (Entresto 6:6:18 Na⁺)',
          badge: 'Supramolecular Salt',
          category: 'salt-form',
          smiles:
            'CCCCC(=O)N(CC1=CC=C(C=C1)C2=CC=CC=C2C3=NNN=N3)C(C(C)C)C(=O)[O-].[Na+]',
          highlightSmarts: 'C(=O)[O-]',
          highlightColor: '#2563eb',
          preserveCounterion: true,
          metrics: [
            { label: 'Co-Crystal Ratio', value: '6 Sacubitril : 6 Valsartan : 18 Na⁺', tone: 'positive' },
            { label: 'Valsartan Bioavailability', value: 'Higher than Diovan alone', tone: 'positive' },
            { label: 'Angioedema Mitigation', value: 'ACE remains active', tone: 'positive' },
          ],
          explanation:
            'Entresto crystallizes 6 sacubitril, 6 valsartan, and 18 Na⁺ ions (plus water) into a single supramolecular salt complex, synchronizing oral absorption and preventing bradykinin-mediated angioedema caused by dual ACEi + neprilysin blockade.',
        },
      ],
    },
  ],
};
