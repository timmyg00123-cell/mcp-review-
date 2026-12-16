import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem. RDKit aromatises these rings, so the C=S is
// drawn from an aromatic carbon (methimazole canonicalises to Cn1cc[nH]c1=S).
const METHIMAZOLE = 'CN1C=CNC1=S';
const PROPYLTHIOURACIL = 'CCCC1=CC(=O)NC(=S)N1';
const CARBIMAZOLE = 'CCOC(=O)N1C=CN(C1=S)C';

export const THIONAMIDES_LESSON: ClassLesson = {
  classId: 'thionamides',
  title: 'Thionamides',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Thyroid peroxidase (TPO, UniProt P07202), the heme enzyme at the apical membrane of the follicular cell that oxidises iodide and attaches it to tyrosine residues of thyroglobulin. No experimental structure of human TPO exists, so this lesson names no residues — the mechanism here is chemistry, not a binding-site map.',
    intendedEffect:
      'Starve the gland of the oxidised iodine it needs. TPO cannot iodinate tyrosine with iodide as it stands; it must first oxidise it. A thionamide is oxidised preferentially in iodide’s place, which consumes the enzyme’s oxidising equivalents. Organification stops, then coupling, and hormone synthesis falls. Whether the enzyme is also permanently inactivated is contested: purified TPO is inactivated in vitro, but in rat thyroid the inhibition fits reversible competition.',
    problemSolved:
      'Hyperthyroidism, above all Graves’ disease. The crucial point for a prescriber is what these drugs do NOT do: they block synthesis, not release, so the gland’s existing store of hormone — several weeks’ worth — must be exhausted before the patient improves. Nothing about the dose changes that lag, which is why a β-blocker covers the interval.',
  },
  prototype: {
    drugKey: 'methimazole',
    name: 'Methimazole',
    smiles: METHIMAZOLE,
    cid: 1349907,
    pharmacophoreSummary:
      'A five-membered ring carrying two nitrogens and an exocyclic sulfur — a cyclic thiourea, or thioureylene. There is almost nothing else to it: seven heavy atoms, of which the sulfur does the work. This is one of the smallest drugs in the curriculum and among the most effective.',
  },
  pieces: [
    {
      id: 'thione-sulfur',
      label: 'The thione sulfur (the sacrificial substrate)',
      roleType: 'PD',
      smarts: '[c]=[SX1]',
      question:
        'This drug works by being destroyed instead of iodide. Click the atom that gets oxidised — the one element here that is neither carbon, nitrogen nor hydrogen.',
      hint: 'The single sulfur, double-bonded to a ring carbon.',
      wrongClickNote:
        'That is the thione sulfur, the atom thyroid peroxidase oxidises in iodide’s place.',
      explanation:
        'Sulfur in a thiourea is easily oxidised — far more easily than iodide. TPO’s activated heme takes the drug rather than the halide, and the sulfur is carried up through sulfenic and sulfinic oxidation states. The oxidised products no longer inhibit; the enzyme has been kept busy and, in purified-enzyme experiments, can be irreversibly damaged.',
      whyItMustBeThere:
        'The whole class is this sulfur and a scaffold to carry it. Oxidation is the mechanism, so the drug is consumed doing its job — which is why the effect does not track plasma concentration closely. Methimazole’s half-life is short, yet once-daily dosing works.',
      bindingTheory: {
        interactionType: 'covalent',
        partner:
          'The activated heme of thyroid peroxidase, and on repeated turnover the enzyme itself. No residue is named here because no human TPO structure exists to measure.',
        theory:
          'A mechanism-based inhibitor is one the enzyme has to act on before it does any harm, so selectivity comes free: only a tissue running this particular oxidation is affected. The trade is that the drug is consumed, so the duration of effect is set by how fast the enzyme is replaced rather than by how fast the drug is cleared.',
        breaksIf:
          'The sulfur is replaced by oxygen, giving an ordinary urea or an imidazolone, which is not oxidised and does not inhibit at all. This is the single most informative change you can make to the molecule.',
      },
    },
    {
      id: 'thioureylene-nh',
      label: 'The ring N–H (the tautomer that makes the sulfur reactive)',
      roleType: 'PD',
      smarts: '[nX3;H1]',
      question:
        'Two nitrogens flank the sulfur-bearing carbon, but only one carries a hydrogen. Click that nitrogen and ask what it does for the sulfur next door.',
      hint: 'The ring nitrogen with an N–H, not the one carrying the methyl group.',
      wrongClickNote: 'That is the N–H of the thioureylene group.',
      explanation:
        'With a hydrogen available, the group sits in a thione–thiol equilibrium: N–H with C=S on one side, N with C–S–H on the other. That equilibrium is what keeps the sulfur electron-rich and easily oxidised, and the nitrogen lone pairs either side of the carbon push electron density onto it.',
      whyItMustBeThere:
        'A sulfur flanked by two nitrogens is the definition of the thioureylene pharmacophore, and the whole class shares it — methimazole, propylthiouracil and carbimazole after hydrolysis all contain exactly this N–C(=S)–N arrangement on some ring. If a molecule has it, suspect an antithyroid drug; if it does not, it is not in this class however much else it resembles them.',
      bindingTheory: {
        interactionType: 'covalent',
        partner:
          'Not a protein partner: this nitrogen tunes the sulfur’s own reactivity, which is what the enzyme then acts on.',
        theory:
          'Reactivity can be engineered electronically instead of through binding affinity. Two flanking nitrogens raise the energy of the sulfur lone pairs so oxidation happens at lower potential than iodide requires — the drug wins the competition on chemistry, not on concentration.',
        breaksIf:
          'The N–H is alkylated on both nitrogens, blocking the tautomer. Carbimazole is the instructive near-exception: it caps this position with a carbamate and is inactive as given, until esterases remove the cap.',
      },
    },
    {
      id: 'n-methyl',
      label: 'The N-methyl group',
      roleType: 'PK',
      smarts: '[CH3][nX3]',
      question:
        'One of the two nitrogens carries a small alkyl group instead of a hydrogen. Click it, and consider what a molecule this small and this polar would do without it.',
      hint: 'The only carbon not in the ring.',
      wrongClickNote: 'That is the N-methyl group.',
      explanation:
        'It caps one nitrogen and adds a little lipophilicity to a very small, polar molecule. Methimazole is almost completely absorbed, barely bound to plasma protein, and distributes freely — including across the placenta and into breast milk.',
      whyItMustBeThere:
        'It is the difference between the two drugs in daily use. Methimazole is small, neutral and freely distributed, which makes it roughly ten times as potent as propylthiouracil and suitable once daily — and it has been linked to birth defects when used in the first trimester, which is why propylthiouracil is preferred then despite being the weaker and more hepatotoxic drug. Both drugs cross the placenta.',
    },
    {
      id: 'imidazole-ring',
      label: 'The imidazole ring (the scaffold)',
      roleType: 'CORE',
      smarts: '[cH]',
      question:
        'Click the two plain ring carbons that complete the five-membered ring, and ask why the scaffold barely matters in this class.',
      hint: 'The two ring carbons that each carry a single hydrogen.',
      wrongClickNote: 'Those are the two CH carbons of the imidazole ring.',
      explanation:
        'They close the ring and hold the N–C(=S)–N group in one plane, and they do essentially nothing else. The ring is a frame; the pharmacophore is bolted to it.',
      whyItMustBeThere:
        'The honest answer is that it hardly must. Propylthiouracil carries the same thioureylene on a six-membered pyrimidinedione instead and works by the same mechanism, so the ring is interchangeable in a way the sulfur is not. That is worth knowing as a general habit: when two drugs in a class share a small functional group and nothing else, the small group is the drug.',
    },
  ],
  relatives: [
    {
      drugKey: 'propylthiouracil',
      name: 'Propylthiouracil (PTU)',
      smiles: PROPYLTHIOURACIL,
      changedSmarts: '[CH2][CH2][CH3]',
      whatChanged:
        'The same N–C(=S)–N group on a six-membered thiouracil ring instead of an imidazole, with a propyl chain and a ring carbonyl added.',
      whatItBuys:
        'A second mechanism and a different place in therapy. Beyond blocking TPO, PTU also inhibits type 1 deiodinase, so it reduces the peripheral conversion of T₄ to T₃ — useful within hours, when the TPO effect would take weeks. That is why PTU, not methimazole, is used in thyroid storm, and why it is preferred in the first trimester. It is also about ten times less potent, needs three-times-daily dosing, and carries a boxed warning for liver failure.',
    },
    {
      drugKey: 'carbimazole',
      name: 'Carbimazole (a prodrug of methimazole)',
      smiles: CARBIMAZOLE,
      changedSmarts: '[CX3](=O)[OX2][CH2]',
      whatChanged:
        'Methimazole with the N–H capped as an ethyl carbamate — the one modification that blocks the thione–thiol tautomer.',
      whatItBuys:
        'Nothing pharmacodynamically, which is the point: as drawn it cannot work, because the capped nitrogen cannot support the tautomer that makes the sulfur reactive. Plasma esterases remove the carbamate and release methimazole, so carbimazole is simply a delivery form — the drug prescribed in much of the world for exactly the same effect. Roughly 10 mg of carbimazole yields about 6 mg of methimazole.',
    },
  ],
  transferCheck: {
    drugKey: 'propylthiouracil',
    name: 'Propylthiouracil',
    smiles: PROPYLTHIOURACIL,
    prompt:
      'PTU has a different ring, an extra carbonyl and a propyl chain that methimazole lacks. Click the one feature that makes it the same kind of drug.',
    answerSmarts: '[c]=[SX1]',
    explanation:
      'The thione sulfur, flanked as always by two nitrogens. Almost nothing else about these two molecules matches — different ring size, different substituents, a tenfold difference in potency, different dosing and a different safety profile — yet both are oxidised by thyroid peroxidase in iodide’s place because both present the same sulfur in the same electronic setting. Find the N–C(=S)–N and you have found the antithyroid drug, whatever it is drawn on.',
    hint: 'The single sulfur atom. Ignore the ring oxygen and the propyl chain.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED. UniProt P07202 (TPO) has no PDB cross-references (2026-12-16); an RCSB text search for thyroid peroxidase returns other peroxidases and oxidases (e.g. 6WXU DUOX1), not human TPO. Earlier note retained: No residue-level claim is made anywhere in this lesson, deliberately. Human thyroid peroxidase (UniProt P07202) has no experimental structure: PDBe’s SIFTS mapping returns none, and a PDB text search for "thyroid peroxidase" returns other peroxidases and dual oxidases (6WXU, for example, is DUOX1) rather than TPO itself. Any residue numbers quoted for TPO elsewhere should be treated with suspicion.',
    'Checked 2026-12-15: Taurog and Dorris (Endocrinology 1989;124:3038, PMID 2656250) withdrew their earlier proposal that propylthiouracil inactivates TPO in rat thyroid and concluded that inhibition there is more likely reversible competition for oxidised iodine, while inactivation of purified TPO under certain in vitro conditions had been shown earlier. The lesson now presents inactivation as contested. The sulfenic/sulfinic oxidation sequence for methimazole is still the standard account; its listing of methimazole sulfinic acid in the module is not a mechanistic study.',
    'The thione-thiol tautomer being what makes the sulfur readily oxidisable is standard thiourea chemistry; the claim that capping the N-H is why carbimazole is inactive is inference from that chemistry, not a measured result.',
    'Checked 2026-12-16: PARTIAL against FDA labels (openFDA). Methimazole label: maintenance dosage 5 to 15 mg daily; propylthiouracil label: initial 300 mg daily and usual maintenance 100 to 150 mg daily, so the dose ratio is roughly ten-fold or more, which supports (but is not a potency measurement of) the lesson\'s tenfold figure. Not stated in either US label: that methimazole is suitable once daily (the methimazole label gives initial doses divided into three at 8-hour intervals and a maintenance range \'daily\'), the carbimazole 10 mg to methimazole 6 mg conversion (carbimazole is not a US-labelled drug; one PubMed search for the conversion returned no usable abstract), and a methimazole half-life. Those remain unsourced.',
    'Checked 2026-12-16: PARTIAL. The propylthiouracil FDA label (openFDA, 2023) says PTU inhibits the conversion of thyroxine to triiodothyronine in peripheral tissues and may therefore be an effective treatment for thyroid storm. The label does not name type 1 deiodinase specifically. Earlier note retained: PTU’s inhibition of type 1 deiodinase, and that this is why it is chosen in thyroid storm, is standard teaching and was not verified against a primary source.',
    'Checked 2026-12-16: CORRECTED against FDA labels (openFDA). The propylthiouracil label says PTU \'readily crosses placental membranes\' and can cause fetal goiter and cretinism, and its boxed warning says PTU may be the treatment of choice when an antithyroid drug is needed during or just before the first trimester. The methimazole label (2025) says methimazole also crosses the placenta and can cause fetal harm in the first trimester, listing aplasia cutis, craniofacial, oesophageal and other malformations, and that other agents may be appropriate. So both drugs cross the placenta; the first-trimester preference for PTU rests on methimazole\'s malformation risk, not on a placental transfer difference. The lesson sentence blaming methimazole\'s placental crossing and PTU\'s protein binding is corrected. Guidance changes over time (PTU also carries a liver-injury warning). Earlier note retained: The preference for PTU in the first trimester is attributed here to placental transfer differences and to methimazole embryopathy; the relative placental transfer of the two drugs was not verified, and guidance on trimester-specific choice has changed over time.',
    'That the gland holds several weeks of stored hormone, and that this sets the lag before clinical improvement, is standard teaching stated without a cited figure.',
    'Checked 2026-12-16: VERIFIED that all 3 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: The structures are drawn in the thione tautomer as PubChem supplies them; RDKit aromatises both rings, so the depiction shows the exocyclic C=S from an aromatic carbon. Which tautomer predominates in solution is not asserted.',
  ],
  alsoSee: ['thyroid_hormones', 'inorganic_antithyroid_agents'],
};
