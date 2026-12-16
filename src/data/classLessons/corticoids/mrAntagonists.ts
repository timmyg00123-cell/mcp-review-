import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem (stereocentres dropped for 2D rendering).
const SPIRONOLACTONE = 'CC(=O)SC1CC2=CC(=O)CCC2(C3C1C4CCC5(C4(CC3)C)CCC(=O)O5)C';
const CANRENONE = 'CC12CCC(=O)C=C1C=CC3C2CCC4(C3CCC45CCC(=O)O5)C';
const EPLERENONE = 'CC12CCC(=O)C=C1CC(C3C24C(O4)CC5(C3CCC56CCC(=O)O6)C)C(=O)OC';
const FINERENONE = 'CCOC1=NC=C(C2=C1C(C(=C(N2)C)C(=O)N)C3=C(C=C(C=C3)C#N)OC)C';

export const MR_ANTAGONISTS_LESSON: ClassLesson = {
  classId: 'mr_antagonists',
  title: 'Mineralocorticoid Receptor Antagonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The same mineralocorticoid receptor pocket aldosterone occupies (MR, UniProt P08235). These are orthosteric competitors: they do not block the sodium channel or the pump, they take the hormone’s seat.',
    intendedEffect:
      'Prevent the sodium-retaining and fibrotic programme from switching on. Sodium is excreted and potassium retained — a weak diuretic effect, and a potentially dangerous one, since the same mechanism that spares potassium can raise it to arrhythmic levels. The anti-fibrotic effect in heart and vessel is the part that saves lives.',
    problemSolved:
      'Mortality in heart failure with reduced ejection fraction, where these drugs are one of the four pillars; resistant hypertension, where spironolactone outperforms almost everything added fourth; primary hyperaldosteronism; and the oedema of cirrhosis, where the raised aldosterone makes this the diuretic of choice. Hyperkalaemia is the limit in every one of those settings.',
  },
  prototype: {
    drugKey: 'spironolactone',
    name: 'Spironolactone',
    smiles: SPIRONOLACTONE,
    cid: 5833,
    pharmacophoreSummary:
      'A steroid that keeps the A-ring enone and throws away everything at the other end, replacing the C17 side chain with a spiro-fused γ-lactone and adding a 7α-acetylthio group. It anchors exactly where the hormone does and then fails, measurably, to reach the contact that would switch the receptor on.',
  },
  pieces: [
    {
      id: 'a-ring-enone',
      label: 'The A-ring 3-ketone (the anchor it keeps)',
      roleType: 'PD',
      smarts: '[CX3](=O)[CX3]=[CX3]',
      question:
        'This antagonist is still a steroid, and it holds on to the pocket the same way the hormone does. Click the group that does it.',
      hint: 'The conjugated C=O in the first ring, as in every steroid in this module.',
      wrongClickNote: 'That is the A-ring 3-ketone, the anchor spironolactone shares with aldosterone.',
      explanation:
        'Its oxygen sits 2.73 Å from Arg817 — measured in all six copies of the receptor in the crystal, from 2.73 to 2.84 Å. Aldosterone’s 3-ketone reaches the same arginine at 3.07 Å. The antagonist grips this anchor at least as tightly as the hormone.',
      whyItMustBeThere:
        'Competition requires it. An antagonist that cannot hold the anchor cannot hold the pocket against a hormone that can, and the consistency of this contact across six independent chains makes it the most reliably measured interaction in the whole module.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Arg817 of MR, with Gln776 further off at 3.54 Å (PDB 2OAX numbering).',
        theory:
          'Agonist and antagonist for a nuclear receptor usually share the entrance anchor, because that is what makes them compete at all. The difference between them is almost never the anchor — it is what happens at the other end of the pocket.',
        keyNumber: '3-ketone O to Arg817 NH2 2.73 Å (chain A; 2.73-2.84 Å across all six chains of PDB 2OAX).',
        breaksIf: 'The enone is reduced, which would cost the competition with aldosterone.',
      },
    },
    {
      id: 'spiro-lactone',
      label: 'The spiro γ-lactone (the contact it does NOT make)',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2][CX4]',
      question:
        'Where the hormone has a hydroxyl that reaches deep into the pocket, this molecule has a rigid ring fused at right angles. Click it — then read the distance, because the number is the answer to why this drug blocks instead of activating.',
      hint: 'A five-membered ring containing an oxygen and a C=O, joined to the steroid at a single shared carbon.',
      wrongClickNote: 'That is the spiro-fused γ-lactone replacing the C17 side chain.',
      explanation:
        'Its carbonyl oxygen reaches Asn770 at 3.35 Å — a weak contact; aldosterone makes 2.79 Å there. More tellingly, the nearest it comes to Thr945 is 4.16 Å, where aldosterone’s C21 hydroxyl sits at 2.83 Å. The deep anchor is simply not made.',
      whyItMustBeThere:
        'This is antagonism, visible as a number. Thr945 sits at the end of the pocket against the helices that must rearrange to build the coactivator surface; a ligand that fills the pocket, grips the entrance and leaves that contact unmade occupies the receptor without activating it. The spiro geometry is what guarantees the failure — fusing the lactone through a single shared carbon holds it perpendicular, so it cannot extend along the axis the hormone’s side chain uses.',
      bindingTheory: {
        interactionType: 'steric-mimic',
        partner:
          'Asn770 at 3.35 Å, with Thr945 left at 4.16 Å — the deep anchor aldosterone makes at 2.83 Å (PDB 2OAX against 2AA2).',
        theory:
          'A competitive antagonist is a ligand that satisfies the recognition contacts and not the activation ones. Filling a pocket is necessary for affinity; reaching the mobile end is what converts occupancy into signal. Separating those two is the whole design problem, and here it was solved by replacing a flexible side chain with a ring locked at ninety degrees.',
        keyNumber: 'Lactone C=O to Asn770 ND2 3.35 Å; closest approach to Thr945 OG1 4.16 Å (PDB 2OAX chain A).',
        breaksIf:
          'The lactone is opened — which the body does. Hydrolysis gives canrenone and then canrenoate, still active antagonists, so this ring is a pharmacophore rather than a prodrug cap.',
      },
    },
    {
      id: 'acetylthio',
      label: 'The 7α-acetylthio group (the metabolic liability)',
      roleType: 'PK',
      smarts: '[CH3][CX3](=O)[SX2]',
      question:
        'One sulfur-containing group hangs off the steroid and is gone within hours of swallowing the drug. Click it.',
      hint: 'A thioester: a methyl, a C=O and a sulfur, attached to the second ring.',
      wrongClickNote: 'That is the 7α-acetylthio group.',
      explanation:
        'It is cleaved rapidly, giving canrenone as the major circulating metabolite. Spironolactone itself has a half-life of under two hours; canrenone’s is around sixteen, so most of the clinical effect belongs to the metabolite rather than the drug.',
      whyItMustBeThere:
        'It is better understood as something the molecule has to lose. The group contributes little to the receptor contact, and in the structure its sulfur sits 4.50 Å from the nearest residue — too far to matter. What it does contribute is the drug’s worst feature: spironolactone is a promiscuous steroid that also blocks the androgen receptor and agonises the progesterone receptor, producing gynaecomastia in up to a tenth of men. Eplerenone was built to fix exactly that.',
    },
  ],
  relatives: [
    {
      drugKey: 'canrenone',
      name: 'Canrenone (the active metabolite)',
      smiles: CANRENONE,
      changedSmarts: '[CX3](=O)[OX2][CX4]',
      whatChanged:
        'The acetylthio group is gone and an extra ring double bond has appeared; the lactone and the A-ring enone are untouched.',
      whatItBuys:
        'Most of the actual therapy. With a half-life around sixteen hours against the parent’s two, canrenone carries the bulk of the effect and explains why spironolactone can be dosed once daily despite disappearing quickly. It is marketed as potassium canrenoate, the open-lactone salt, where an injectable form is needed.',
    },
    {
      drugKey: 'eplerenone',
      name: 'Eplerenone (selectivity bought with an epoxide)',
      smiles: EPLERENONE,
      changedSmarts: 'C1OC1',
      whatChanged:
        'The 7α-acetylthio is replaced by a methyl ester, and a 9,11-epoxide bridge is added across the steroid.',
      whatItBuys:
        'Freedom from the endocrine side effects. The epoxide and the ester between them spoil the fit at the androgen and progesterone receptors, so gynaecomastia largely disappears. The price is potency — eplerenone is the weaker MR antagonist, perhaps half as potent — and a shorter duration, so it is often the second choice unless the patient cannot tolerate spironolactone.',
    },
    {
      drugKey: 'finerenone',
      name: 'Finerenone (not a steroid at all)',
      smiles: FINERENONE,
      changedSmarts: '[NX3;H2][CX3]=O',
      whatChanged:
        'Everything. A dihydropyridine-fused naphthyridine carboxamide with a cyanophenyl group — no steroid nucleus, no enone, no lactone.',
      whatItBuys:
        'A different kind of blockade. Being non-steroidal it has essentially no affinity for the other steroid receptors, and it binds MR in a way reported to be bulkier than the steroids, destabilising the activation surface rather than merely failing to build it. In diabetic kidney disease it reduces progression and cardiovascular events, which the steroidal antagonists were never shown to do in that population. It also distributes more evenly between heart and kidney, so the hyperkalaemia risk per unit of benefit is lower.',
    },
  ],
  transferCheck: {
    drugKey: 'eplerenone',
    name: 'Eplerenone',
    smiles: EPLERENONE,
    prompt:
      'Eplerenone was designed to keep spironolactone’s action and lose its gynaecomastia. Click the small strained ring that is the main reason it succeeded.',
    answerSmarts: 'C1OC1',
    explanation:
      'The 9,11-epoxide. A three-membered oxygen-containing ring, added across a face of the steroid where the androgen and progesterone receptors are less tolerant than MR is. Note the lesson it teaches about selectivity: eplerenone keeps both of spironolactone’s MR pharmacophores untouched — the A-ring enone and the spiro lactone are identical — and adds a group whose only job is to be unwelcome somewhere else. Selectivity was won by adding a liability for the off-targets, not by improving the fit at the target, and the cost shows up as roughly half the potency.',
    hint: 'The smallest ring in the molecule: two carbons and an oxygen. Not the five-membered lactone, and not the methyl ester.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts), with an important caveat the earlier note omitted. RCSB 2OAX is X-ray 2.29 A, \'the S810L mutant mineralocorticoid receptor associated with SC9420\' (spironolactone, component SNL); the polymer carries S810L and C910A changes. S810L is the activating mutation; Bledsoe et al. 2005 (J Biol Chem, PMID 15967794) report that spironolactone weakly activates this mutant. The spironolactone distances are therefore measured in a mutant where the drug behaves partly as an agonist, not in wild-type MR. The quoted values reproduce from the mmCIF; Arg817, Gln776, Asn770 and Thr945 letters are confirmed in UniProt P08235. Earlier note retained: Spironolactone distances are measured from PDB 2OAX (MR with spironolactone, six copies in the asymmetric unit); aldosterone comparisons are from PDB 2AA2. Ligand oxygens were assigned from connectivity in the deposited coordinates: the oxygen bridging the spiro carbon and the lactone carbonyl carbon is the lactone ring oxygen, the terminal oxygen on that carbonyl carbon is the lactone C=O, the terminal oxygen on a ring carbon with two ring neighbours is the 3-ketone, and the remaining terminal oxygen on a two-neighbour carbon is the thioester carbonyl.',
    'Checked 2026-12-16: PARTIAL. Supporting source: Bledsoe et al. 2005 (J Biol Chem 280:31283, PMID 15967794) report from MR crystal structures and mutagenesis that maximal activation needs a ligand-mediated hydrogen-bond network with Asn770, and that most activating ligands also hydrogen-bond Thr945 on helix 10; this matches the lesson\'s Asn770/Thr945 argument. But the spironolactone structure used (2OAX) is the S810L mutant, in which the paper says spironolactone weakly activates, so the \'unmade Thr945 contact explains antagonism\' inference is drawn from a mutant structure where activation is partly restored. The wild-type spironolactone structure was not located. Earlier note retained: The central claim — that spironolactone fails to make the Thr945 contact (4.16 Å versus aldosterone’s 2.83 Å) and that THIS is why it antagonises — is a structural inference drawn across two depositions. The distances are measured and the asymmetry is large, but no apo-versus-holo helix 12 comparison was made, so the causal step from "deep contact unmade" to "activation surface not formed" is reasoning from the general nuclear-receptor mechanism rather than from these structures.',
    'Checked 2026-12-16: PARTIAL against the spironolactone FDA label (openFDA, 2026). VERIFIED: mean half-life of spironolactone is 1.4 h; canrenone 16.5 h (other active metabolites TMS 13.8 h and HTMS 15 h). NOT VERIFIED: that canrenone carries most of the clinical effect; the label names canrenone, TMS and HTMS as active metabolites without apportioning effect.',
    'Checked 2026-12-16: VERIFIED for the incidence. The spironolactone FDA label (openFDA, 2026) section 5.4 states that in RALES, at a mean dose of 26 mg once daily, about 9% of male subjects developed gynecomastia, with a dose-dependent risk and onset from 1-2 months to over a year, consistent with up to about 10 per cent. NOT verified: the attribution to androgen-receptor antagonism plus progesterone-receptor agonism (no binding data retrieved). Earlier note retained: Gynaecomastia in up to about 10 per cent of men, and its attribution to androgen-receptor antagonism plus progesterone-receptor agonism, is standard teaching; no receptor binding data were checked.',
    'That eplerenone is roughly half as potent as spironolactone at MR, and that the 9,11-epoxide is the main reason for its steroid-receptor selectivity, is the standard account and was not verified against binding data or a structure.',
    'Checked 2026-12-15: finerenone has a balanced distribution between heart and kidney compared with spironolactone (Eur Heart J 2021, PMID 33099609), and reduced CKD progression and cardiovascular events in CKD with type 2 diabetes (FIDELIO-DKD family, PMID 33264825). Still unchecked: the bulkier binding mode and destabilised activation surface, for which no finerenone co-structure was examined.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All four structures are drawn flat. Spironolactone’s spiro centre and eplerenone’s epoxide stereochemistry are exactly the three-dimensional features the lesson argues from, and neither is visible in the 2D depiction.',
  ],
  alsoSee: ['mineralocorticoids', 'glucocorticoids'],
};
