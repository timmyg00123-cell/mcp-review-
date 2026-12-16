import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem (stereocentres dropped for 2D rendering).
// PubChem draws aldosterone in the open 18-aldehyde form; in solution and in the
// receptor it is largely the 11,18-hemiketal.
const ALDOSTERONE = 'CC12CCC(=O)C=C1CCC3C2C(CC4(C3CCC4C(=O)CO)C=O)O';
const FLUDROCORTISONE = 'CC12CCC(=O)C=C1CCC3C2(C(CC4(C3CCC4(C(=O)CO)O)C)O)F';
const DESOXYCORTICOSTERONE = 'CC12CCC3C(C1CCC2C(=O)CO)CCC4=CC(=O)CCC34C';
const HYDROCORTISONE = 'CC12CCC(=O)C=C1CCC3C2C(CC4(C3CCC4(C(=O)CO)O)C)O';

export const MINERALOCORTICOIDS_LESSON: ClassLesson = {
  classId: 'mineralocorticoids',
  title: 'Mineralocorticoids',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The mineralocorticoid receptor (MR, UniProt P08235) in the principal cells of the distal nephron and collecting duct. Its ligand pocket is close kin to the glucocorticoid receptor’s and grips the steroid at the same two ends.',
    intendedEffect:
      'Switch on the sodium-retaining programme: more epithelial sodium channel at the apical surface and more Na⁺/K⁺-ATPase at the basolateral, so sodium is reabsorbed and potassium and hydrogen ion are lost. Water follows the sodium, and extracellular volume rises. In heart and vessel the same receptor drives fibrosis, which is why blocking it helps in heart failure.',
    problemSolved:
      'Replacement when the adrenal cortex fails. In Addison’s disease a glucocorticoid alone leaves the patient losing salt, so fludrocortisone is added. The interesting pharmacology here is mostly the reverse problem — too much mineralocorticoid activity, whether from the drug, from an adenoma, or as an unwanted side of a glucocorticoid.',
  },
  prototype: {
    drugKey: 'aldosterone',
    name: 'Aldosterone',
    smiles: ALDOSTERONE,
    cid: 5839,
    pharmacophoreSummary:
      'The same steroid skeleton and the same two anchors as cortisol — an A-ring enone and a C21 ketol side chain — but with an aldehyde at C18 in place of the usual methyl, and no 17α-hydroxyl. That aldehyde is the whole difference between the two hormones, and it does something unexpected with it.',
  },
  pieces: [
    {
      id: 'a-ring-enone',
      label: 'The A-ring 3-ketone (the shared anchor)',
      roleType: 'PD',
      smarts: '[CX3](=O)[CX3]=[CX3]',
      question:
        'Click the conjugated ketone at the far end from the side chain — the same group you anchored in the glucocorticoid lesson.',
      hint: 'A C=O in the first ring with a C=C beside it.',
      wrongClickNote: 'That is the A-ring 3-ketone.',
      explanation:
        'Held by Gln776 at 2.95 Å and Arg817 at 3.07 Å. Those are the mineralocorticoid receptor’s equivalents of the glucocorticoid receptor’s Gln570 and Arg611, which hold dexamethasone’s 3-ketone at 2.96 Å and 2.90 Å — the same pair of residue types, the same geometry, the same job.',
      whyItMustBeThere:
        'Measuring both receptors makes the central problem of this area concrete. The anchor is identical, so a molecule that satisfies one will usually satisfy the other, and cross-reactivity is the default rather than a surprise. Cortisol binds MR about as well as aldosterone does; everything that keeps the two hormones apart in the body happens outside the receptor.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Gln776 and Arg817 of MR (PDB 2AA2 numbering), the counterparts of GR’s Gln570 and Arg611.',
        theory:
          'Receptors that arose by duplication keep their shared anchor and diverge at the edges of the pocket. Selectivity therefore has to be engineered where they differ, and in this pair the difference is small — which is why the most important selectivity device in mineralocorticoid biology is not a receptor contact at all, but an enzyme that destroys the competitor before it arrives.',
        keyNumber: '3-ketone O to Gln776 NE2 2.95 Å and Arg817 NH2 3.07 Å (PDB 2AA2, MR with aldosterone).',
        breaksIf: 'The enone is reduced; as in GR, no useful steroid alters this end.',
      },
    },
    {
      id: 'c21-hydroxyl',
      label: 'The C21 hydroxyl (the deep anchor)',
      roleType: 'PD',
      smarts: '[OX2H][CH2][CX3]=O',
      question:
        'Click the primary alcohol on the side chain, beside its ketone, at the deep end of the pocket.',
      hint: 'An –OH on a CH₂ next to a C=O.',
      wrongClickNote: 'That is the C21 hydroxyl.',
      explanation:
        'It hydrogen-bonds Thr945 at 2.83 Å and Asn770 at 3.08 Å, and the neighbouring C20 ketone adds a second Thr945 contact at 2.90 Å. Thr945 is MR’s counterpart of the Thr739 that held dexamethasone’s C21 hydroxyl at 2.80 Å in GR.',
      whyItMustBeThere:
        'Remember this threonine. It is the contact at the end of the pocket that moves, and whether a ligand reaches it turns out to be what separates the agonists in this lesson from the antagonists in the next one — spironolactone gets nowhere near it.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Thr945 and Asn770 of MR, at the deep end of the pocket (PDB 2AA2 numbering).',
        theory:
          'In nuclear receptors the deep end of the pocket abuts the helices whose rearrangement creates the coactivator surface. A hydrogen bond there is therefore not just affinity but signal: it is part of how occupancy becomes activation, which makes it the natural place to look when asking why one ligand activates and another does not.',
        keyNumber: 'C21-OH to Thr945 OG1 2.83 Å and Asn770 ND2 3.08 Å; C20 ketone to Thr945 OG1 2.90 Å (PDB 2AA2).',
        breaksIf: 'The C21 alcohol is removed or permanently esterified.',
      },
    },
    {
      id: 'c18-aldehyde',
      label: 'The C18 aldehyde (which is usually not an aldehyde)',
      roleType: 'PD',
      smarts: '[CX3H1]=O',
      question:
        'One carbon that is a plain methyl group in cortisol has been oxidised all the way to an aldehyde here. Click it — it is the only structural difference that matters between the two hormones.',
      hint: 'A C=O carrying a hydrogen, on a carbon sticking out from a ring junction.',
      wrongClickNote:
        'That is the C18 aldehyde, the group that distinguishes aldosterone from every other corticosteroid.',
      explanation:
        'As drawn it is an aldehyde, but in solution and in the receptor it closes onto the nearby 11β-hydroxyl to form a five-membered hemiketal ring. The deposited structure shows that closed form: the hemiketal hydroxyl hydrogen-bonds Asn770 at 2.79 Å and the ring oxygen contacts it again at 3.31 Å.',
      whyItMustBeThere:
        'It is the molecule’s defining feature and a genuine chemical curiosity — a hormone that carries its own protecting group. Closing the hemiketal ties the C18 and C11 oxygens together into one rigid bicyclic unit, which both fixes the shape of that face and masks an aldehyde that would otherwise be chemically reactive. Aldosterone is named for it.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Asn770 of MR, contacted by both the hemiketal hydroxyl and the hemiketal ring oxygen (PDB 2AA2 numbering).',
        theory:
          'An intramolecular equilibrium can be a design feature. Ring-chain tautomerism converts a reactive aldehyde and a free alcohol into a stable cyclic unit with a new hydroxyl in a fixed position, so the molecule gains rigidity and a well-placed hydrogen-bond donor at the cost of nothing the receptor needs.',
        keyNumber: 'Hemiketal OH to Asn770 OD1 2.79 Å; hemiketal ring O to Asn770 OD1 3.31 Å (PDB 2AA2).',
        breaksIf:
          'The aldehyde is reduced or the 11β-hydroxyl removed, so the hemiketal can no longer close — compare 11-deoxycorticosterone, which has neither and is still an effective mineralocorticoid.',
      },
    },
    {
      id: 'c11-hydroxyl',
      label: 'The 11β-hydroxyl (half of the hemiketal)',
      roleType: 'PD',
      smarts: '[OX2H][CX4H1]',
      question:
        'Click the hydroxyl on a ring CH — the partner the aldehyde reaches for when it closes its ring.',
      hint: 'The –OH on a ring carbon that still carries one hydrogen.',
      wrongClickNote: 'That is the 11β-hydroxyl.',
      explanation:
        'In the open form it is a free secondary alcohol, as in cortisol. In the closed hemiketal it has become the ring oxygen joining C11 to C18, so in the receptor it is not a free hydroxyl at all.',
      whyItMustBeThere:
        'It is what makes the hemiketal possible, and it is also the group the body uses to tell these hormones apart. 11β-hydroxysteroid dehydrogenase type 2, expressed in exactly the tissues that have mineralocorticoid receptors, oxidises cortisol’s 11β-hydroxyl to the inactive 11-keto form — so cortisol never reaches the receptor there, even though it would bind perfectly well. Aldosterone, with that oxygen locked up in the hemiketal, is not a substrate and survives.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Asn770 of MR, as the hemiketal ring oxygen (PDB 2AA2 numbering).',
        theory:
          'When two ligands bind a receptor equally well, selectivity has to be imposed before the receptor — by a gatekeeper enzyme that destroys one of them in the target tissue. This is prereceptor selectivity, and it is the cleanest example of it in human physiology.',
        keyNumber: 'As the hemiketal ring O, 3.31 Å to Asn770 OD1 (PDB 2AA2).',
        breaksIf:
          'Inhibit 11β-HSD2 and the gatekeeper fails: glycyrrhetinic acid from liquorice does exactly this, and enough liquorice produces hypertension and hypokalaemia with a normal aldosterone level — cortisol acting on an unprotected receptor.',
      },
    },
  ],
  relatives: [
    {
      drugKey: 'fludrocortisone',
      name: 'Fludrocortisone (the drug you actually prescribe)',
      smiles: FLUDROCORTISONE,
      changedSmarts: '[F]',
      whatChanged:
        'Cortisol plus a single 9α-fluorine. No aldehyde, no hemiketal — this is not an aldosterone analogue at all.',
      whatItBuys:
        'A usable oral mineralocorticoid. One fluorine raises mineralocorticoid potency enormously — on the order of a hundredfold over cortisol — while raising glucocorticoid potency only about tenfold, so at replacement doses the salt-retaining effect dominates. It is the same atom that makes dexamethasone a potent glucocorticoid, put on a skeleton that lacks the 17α-hydroxyl and the 16-methyl which would have steered it the other way.',
    },
    {
      drugKey: 'desoxycorticosterone',
      name: '11-Deoxycorticosterone (DOC)',
      smiles: DESOXYCORTICOSTERONE,
      changedSmarts: '[OX2H][CH2][CX3]=O',
      whatChanged:
        'Neither an 11β-hydroxyl nor a 17α-hydroxyl, and no C18 aldehyde. Just the enone and the C21 ketol.',
      whatItBuys:
        'Proof of how little is required. With only the two shared anchors it is still a potent mineralocorticoid, which shows the hemiketal is not what makes aldosterone work — it is what makes aldosterone survive 11β-HSD2. DOC matters clinically in the 11β- and 17α-hydroxylase deficiencies, where it accumulates and causes hypertension with low renin and low aldosterone.',
    },
    {
      drugKey: 'hydrocortisone',
      name: 'Cortisol (the competitor that is kept out)',
      smiles: HYDROCORTISONE,
      changedSmarts: '[OX2H][CX4]([CX4])([CX4])[CX3]=O',
      whatChanged:
        'A 17α-hydroxyl where aldosterone has none, and a free 11β-hydroxyl with a plain C18 methyl instead of the hemiketal.',
      whatItBuys:
        'The most important comparison in the lesson. Cortisol binds MR with roughly the affinity aldosterone does, and circulates at perhaps a thousand times the concentration — so on receptor chemistry alone aldosterone should be irrelevant. It is not, only because 11β-HSD2 destroys cortisol inside the target cell. Receptor selectivity here is enzymatic, not structural.',
    },
  ],
  transferCheck: {
    drugKey: 'hydrocortisone',
    name: 'Cortisol',
    smiles: HYDROCORTISONE,
    prompt:
      'Cortisol binds this receptor as well as aldosterone and circulates far more abundantly, yet it is not the mineralocorticoid. Click the group an enzyme attacks to keep it out.',
    answerSmarts: '[OX2H][CX4H1]',
    explanation:
      'The 11β-hydroxyl. In mineralocorticoid target tissues 11β-HSD2 oxidises it to an 11-ketone, which cannot make the Asn770 contact, so cortisol is inactivated before it ever reaches the receptor. Aldosterone has the same carbon, but its oxygen is tied up in the hemiketal with C18 and is not available to the enzyme. The lesson generalises: when two ligands fit one receptor equally, look for an enzyme rather than a better-fitting drug — and test the idea by inhibiting it, which is what liquorice does, producing hypertension and hypokalaemia with entirely normal aldosterone.',
    hint: 'A hydroxyl on a ring carbon bearing one hydrogen. Not the one on the CH₂ of the side chain, and not the one on the fully substituted carbon.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 2AA2: X-ray 1.95 A, human mineralocorticoid receptor ligand-binding domain (C808S engineered change) with aldosterone (AS4); the 9 quoted values in the lesson file reproduce to 0.01 A as pair distances. Earlier note retained: All distances are measured from PDB 2AA2 (MR with aldosterone). Ligand oxygens were assigned from connectivity in the deposited coordinates: the oxygen bridging two carbons, one of which bears a second oxygen, is the hemiketal ring oxygen; the terminal oxygen on that same carbon is the hemiketal hydroxyl; the terminal oxygen on a ring carbon with two ring neighbours is the 3-ketone; the oxygen on a two-neighbour carbon is C21. The deposited ligand is therefore the CLOSED hemiketal, while the PubChem SMILES used for the figure is the OPEN 18-aldehyde form — the lesson states this discrepancy rather than hiding it.',
    'The GR/MR equivalence of Gln776/Arg817 to Gln570/Arg611, and of Thr945 to Thr739, was established by measuring the parallel contacts in 2AA2 and 4UDC, not by a sequence alignment of the two receptors.',
    'That cortisol binds MR with affinity comparable to aldosterone, and circulates at roughly a thousandfold higher concentration, is standard teaching; no binding constants were checked here.',
    'Checked 2026-12-16: PARTIAL. A review, Walker and Stewart, \'Cortisol metabolism in hypertension\' (PMID 16980198), covers corticosteroid control of blood pressure and cortisol metabolism; the abstract fragment retrieved did not state the 11beta-HSD2 or liquorice mechanism, so the claim is supported only at review level and not read in detail. Earlier note retained: The 11β-HSD2 prereceptor gatekeeper mechanism, and the liquorice/glycyrrhetinic acid syndrome of apparent mineralocorticoid excess, are standard teaching and were not verified against primary sources.',
    'Checked 2026-12-16: OPEN for the potency ratios. The fludrocortisone acetate FDA label (openFDA, 2025) gives the usual dose 0.1 mg daily (0.1 mg three times a week to 0.2 mg daily) and states mineralocorticoids act on the distal tubule, but the searched sections contained no relative potency figures (hundredfold mineralocorticoid, tenfold glucocorticoid). Unverified.',
    'The role of DOC in 11β- and 17α-hydroxylase deficiency is standard endocrinology, stated without a cited source.',
    'That the hemiketal makes aldosterone a non-substrate for 11β-HSD2 is the usual explanation and is consistent with the oxygen being tied into a ring, but no enzymology was checked.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All four structures are drawn flat, and the 11β configuration this lesson turns on cannot be seen in a 2D depiction.',
  ],
  alsoSee: ['glucocorticoids', 'mr_antagonists'],
};
