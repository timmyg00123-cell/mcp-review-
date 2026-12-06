import { ReviewModule, ReviewPage, AntiplateletQuestion } from '../../types/reviewModule';
import { EXAM4_STRUCTURES, getExam4StructureById } from './exam4Structures';

// Helper to safely extract structures
const s = (id: string) => {
  const found = getExam4StructureById(id);
  if (found) return found;
  console.warn(`[Exam4 Master] Structure not found: ${id}`);
  return {
    id,
    name: id.replace(/_/g, ' '),
    genericName: id.replace(/_/g, ' '),
    smiles: '',
    formula: '',
    molecularWeight: 0,
    chemicalClass: 'Endocrine Structure',
    pharmacologicalClass: 'Endocrine Agent',
    keyFunctionalGroups: [],
    sarNotes: '',
  } as any;
};

export const EXAM4_MASTER_QUESTIONS: AntiplateletQuestion[] = [
  // ==========================================
  // QUESTION 1: GnRH Agonists & Antagonists Pharmacology
  // ==========================================
  {
    id: 1,
    questionNumberLabel: 'Question 1',
    category: 'HPG Axis Pharmacology',
    type: 'multiple-choice',
    questionStem:
      'Regarding the pharmacology of gonadotropin-releasing hormone (GnRH) and its synthetic analogs, choose the FALSE statement:',
    options: [
      'Continuous administration of GnRH agonists produces an initial stimulation of LH and FSH secretion, followed by down-regulation and desensitization of GnRH receptors.',
      'GnRH antagonists cause an immediate, dose-dependent decrease in LH and FSH levels without an initial flare effect.',
      'Synthetic peptide GnRH agonists such as leuprolide and goserelin contain D-amino acid substitutions at position 6 to protect against proteolytic degradation.',
      'GnRH antagonists require 2-3 weeks of continuous administration before suppressing testosterone or estrogen to castrate levels.',
      'Pulsatile administration of GnRH stimulates the synthesis and release of LH and FSH, whereas continuous administration inhibits their secretion.',
    ],
    correctIndex: 3,
    correctAnswer:
      'GnRH antagonists require 2-3 weeks of continuous administration before suppressing testosterone or estrogen to castrate levels.',
    optionExplanations: [
      'True statement: GnRH agonists act as superagonists. Continuous non-pulsatile exposure initially surges LH and FSH release (the "flare" phenomenon), followed by receptor internalization, phosphorylation, and uncoupling from G-proteins, leading to profound desensitization and castrate sex steroid levels within 2 to 4 weeks.',
      'True statement: GnRH antagonists competitively occupy pituitary GnRH receptors without activating receptor signaling, blocking endogenous GnRH instantly and producing an immediate, dose-dependent decline in LH/FSH without any initial flare.',
      'True statement: In native GnRH, Gly6 is the primary cleavage site for neutral endopeptidases. Replacing Gly6 with bulky, hydrophobic D-amino acids (e.g. D-Leu in leuprolide, D-Ser(tBu) in goserelin) stabilizes the active β-turn conformation and confers high resistance to enzymatic proteolysis.',
      'FALSE (CORRECT ANSWER): GnRH antagonists (such as degarelix, relugolix) do NOT require 2-3 weeks. Because they are competitive blockers rather than down-regulators, they achieve rapid androgen or estrogen deprivation within 24 to 48 hours of administration. It is the AGONISTS that require 2-4 weeks to produce full desensitization.',
      'True statement: Physiological GnRH is released from the arcuate nucleus of the hypothalamus in pulses every 60-90 minutes. Pulsatile stimulation maintains receptor sensitivity and drives gonadotropin release; continuous administration abolishes pulsatility and causes receptor downregulation.',
    ],
    explanation:
      'Direct Answer: Option D is false. GnRH receptor antagonists (e.g., degarelix, relugolix, elagolix) produce rapid, dose-dependent suppression of gonadotropins and gonadal sex steroids within 24 to 48 hours without causing a flare. In contrast, GnRH agonists (leuprolide, goserelin) require 2 to 4 weeks to induce receptor down-regulation and desensitization after an initial stimulatory flare.',
    highYieldPearl:
      'GnRH Agonists (leuprolide, goserelin): Flare first, down-regulate over 2-4 weeks. GnRH Antagonists (degarelix, relugolix): Immediate competitive blockade within 24-48 hours, zero flare.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 8-15',
    structuresDisplayed: [s('goserelin'), s('leuprolide'), s('degarelix')],
  },

  // ==========================================
  // QUESTION 2: Nonpeptide GnRH Antagonists
  // ==========================================
  {
    id: 2,
    questionNumberLabel: 'Question 2',
    category: 'HPG Axis Pharmacology',
    type: 'multiple-choice',
    questionStem:
      'Regarding nonpeptide GnRH receptor antagonists (e.g., elagolix, relugolix), which of the following is CORRECT?',
    options: [
      'They must be administered via deep intramuscular depot injection because their peptide backbone is rapidly digested by pepsin.',
      'They are orally active small molecules that competitively inhibit the GnRH receptor without causing an initial surge in LH/FSH.',
      'They function as irreversible covalent inactivators of pituitary gonadotrope GnRH receptors.',
      'They cross-react heavily with oxytocin and V2 vasopressin receptors, leading to severe fluid overload.',
      'Unlike peptide antagonists, they produce a dangerous hormonal flare lasting 7 to 10 days.',
    ],
    correctIndex: 1,
    correctAnswer:
      'They are orally active small molecules that competitively inhibit the GnRH receptor without causing an initial surge in LH/FSH.',
    optionExplanations: [
      'Incorrect: Elagolix and relugolix are nonpeptide synthetic small molecules possessing high oral bioavailability; they are NOT peptides and do not require depot injections.',
      'CORRECT: Elagolix and relugolix are orally bioavailable nonpeptide competitive antagonists that directly block human pituitary GnRH receptors, suppressing LH, FSH, and gonadal steroids immediately without causing an initial hormonal surge.',
      'Incorrect: They are reversible competitive antagonists that bind transmembrane domains of the GnRH GPCR; they do not form covalent bonds.',
      'Incorrect: They are highly selective for the GnRH GPCR over neurohypophyseal peptide receptors (oxytocin, V1a, V2).',
      'Incorrect: Nonpeptide antagonists do not produce any hormonal flare because they have zero intrinsic agonist efficacy.',
    ],
    explanation:
      'Direct Answer: Option B is correct. Elagolix (Orilissa) and relugolix (Orgovyx) are orally active small-molecule competitive antagonists that bind the GnRH GPCR directly. They provide rapid, reversible, and dose-dependent suppression of gonadotropins and gonadal steroids without an initial flare.',
    highYieldPearl:
      'Oral Nonpeptide GnRH Antagonists: Elagolix (endometriosis) and Relugolix (prostate cancer/fibroids) provide oral convenience, titratable suppression, immediate onset, and rapid recovery upon discontinuation.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 16-19',
    structuresDisplayed: [s('elagolix'), s('relugolix')],
  },

  // ==========================================
  // QUESTION 3: Anterior Pituitary Hormones Matching
  // ==========================================
  {
    id: 3,
    questionNumberLabel: 'Question 3',
    category: 'Pituitary Endocrinology',
    type: 'matching',
    questionStem:
      'Match each anterior pituitary hormone to its principal physiological regulation and target tissue response:',
    matchingTargets: [
      {
        id: 'a',
        label: 'Growth Hormone (GH / Somatotropin)',
        acceptedStructureIds: ['GH'],
        target: 'Promotes somatic growth and IGF-1 release; stimulated by GHRH, inhibited by somatostatin.',
        rationale: 'Secreted by somatotropes; drives hepatic IGF-1 synthesis; regulated positively by GHRH and negatively by somatostatin.',
      },
      {
        id: 'b',
        label: 'Adrenocorticotropic Hormone (ACTH / Corticotropin)',
        acceptedStructureIds: ['ACTH'],
        target: 'Stimulates adrenal cortex steroidogenesis (cortisol, androgens); stimulated by CRH.',
        rationale: 'Secreted by corticotropes; binds MC2R in zona fasciculata and reticularis; stimulated by hypothalamic CRH.',
      },
      {
        id: 'c',
        label: 'Thyroid-Stimulating Hormone (TSH / Thyrotropin)',
        acceptedStructureIds: ['TSH'],
        target: 'Stimulates thyroid gland growth and thyroid hormone (T4/T3) synthesis; stimulated by TRH.',
        rationale: 'Glycoprotein secreted by thyrotropes; drives NIS trapping, TPO iodination, and thyroglobulin proteolysis.',
      },
      {
        id: 'd',
        label: 'Luteinizing Hormone (LH)',
        acceptedStructureIds: ['LH'],
        target: 'Triggers ovulation and corpus luteum progesterone in females; drives Leydig cell testosterone in males.',
        rationale: 'Secreted by gonadotropes in response to pulsatile GnRH; controls final gonadal steroidogenesis.',
      },
      {
        id: 'e',
        label: 'Follicle-Stimulating Hormone (FSH)',
        acceptedStructureIds: ['FSH'],
        target: 'Stimulates ovarian follicular growth and aromatase in females; regulates Sertoli cell spermatogenesis in males.',
        rationale: 'Drives gametogenesis and induces aromatase (CYP19A1) expression in granulosa cells.',
      },
      {
        id: 'f',
        label: 'Prolactin (PRL)',
        acceptedStructureIds: ['PRL'],
        target: 'Stimulates mammary gland development and lactation; tonically inhibited by hypothalamic dopamine.',
        rationale: 'Unique among anterior pituitary hormones in being tonically inhibited by dopamine (prolactin-inhibiting factor) via D2 receptors.',
      },
    ],
    explanation:
      'Direct Answer: Each anterior pituitary hormone is tightly regulated by hypothalamic releasing or inhibiting factors: GH (GHRH vs Somatostatin), ACTH (CRH), TSH (TRH), LH/FSH (pulsatile GnRH), and PRL (tonic inhibition by dopamine).',
    highYieldPearl:
      'Prolactin is the only anterior pituitary hormone whose primary hypothalamic regulation is TONIC INHIBITION (by dopamine acting on D2 receptors). Dopamine antagonists (antipsychotics) cause hyperprolactinemia.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 3-7',
  },

  // ==========================================
  // QUESTION 4: Oxytocin vs Vasopressin Nonapeptide SAR
  // ==========================================
  {
    id: 4,
    questionNumberLabel: 'Question 4',
    category: 'Neurohypophyseal Hormones',
    type: 'multiple-choice',
    questionStem:
      'Regarding oxytocin and arginine vasopressin (AVP) nonapeptide hormones, identify the TRUE statement concerning their structure-activity relationship (SAR):',
    options: [
      'Oxytocin contains Phe at position 3 and Arg at position 8, whereas Vasopressin contains Ile at position 3 and Leu at position 8.',
      'Oxytocin contains Ile at position 3 and Leu at position 8, whereas Vasopressin contains Phe at position 3 and Arg at position 8.',
      'Both hormones are linear decapeptides that lack internal disulfide cross-links.',
      'Deamination of Cys1 in vasopressin completely abolishes its antidiuretic activity.',
      'Replacing L-Arg at position 8 with D-Arg in vasopressin produces selective V1a vasoconstriction.',
    ],
    correctIndex: 1,
    correctAnswer:
      'Oxytocin contains Ile at position 3 and Leu at position 8, whereas Vasopressin contains Phe at position 3 and Arg at position 8.',
    optionExplanations: [
      'Incorrect: Reverses the identities of positions 3 and 8.',
      'CORRECT: Oxytocin has Ile3 (conferring uterotonic activity) and neutral Leu8 (minimizing vasopressor activity). Arginine vasopressin has aromatic Phe3 and basic L-Arg8 (essential for high-affinity V1a and V2 vasopressin receptor binding).',
      'Incorrect: Both oxytocin and vasopressin are CYCLIC NONAPEPTIDES containing an intramolecular Cys1-Cys6 disulfide bond that forms a 6-amino acid ring and a 3-amino acid tail (Pro-Leu/Arg-Gly-NH2).',
      'Incorrect: Deamination of Cys1 (as in desmopressin / dDAVP) INCREASES antidiuretic potency and extends plasma half-life by preventing aminopeptidase degradation.',
      'Incorrect: Inversion of L-Arg8 to D-Arg8 (as in desmopressin) selectively abolishes V1a pressor activity while retaining potent V2 antidiuretic action.',
    ],
    explanation:
      'Direct Answer: Option B is correct. Both oxytocin and arginine vasopressin (AVP) are cyclic nonapeptides containing a Cys1-Cys6 disulfide bridge. The two critical residues distinguishing them are at positions 3 and 8: Oxytocin possesses Ile3 and Leu8, while Vasopressin possesses Phe3 and Arg8. The basic residue at position 8 (Arg) is vital for vasopressin antidiuretic and pressor activities.',
    highYieldPearl:
      'Nonapeptide SAR: Oxytocin = Ile3 + Leu8 (uterus/breast). Vasopressin = Phe3 + Arg8 (vessels/kidney). Desmopressin (dDAVP) = 1-deamino + 8-D-Arg (pure V2 selectivity, no pressor effect).',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 20-25',
    structuresDisplayed: [s('oxytocin'), s('arginine_vasopressin'), s('desmopressin')],
  },

  // ==========================================
  // QUESTION 5: V2 Antagonists (Tolvaptan vs Conivaptan)
  // ==========================================
  {
    id: 5,
    questionNumberLabel: 'Question 5',
    category: 'Vasopressin Antagonists',
    type: 'multiple-choice',
    questionStem:
      'Regarding vasopressin receptor antagonists (vaptans), identify the CORRECT clinical and pharmacologic distinction:',
    options: [
      'Tolvaptan is an oral, selective V2 receptor antagonist, whereas Conivaptan is an intravenous dual V1a/V2 receptor antagonist.',
      'Conivaptan is an orally bioavailable V2-selective antagonist used indefinitely for polycystic kidney disease.',
      'Tolvaptan stimulates renal V2 receptors to insert aquaporin-2 water channels into the collecting duct.',
      'Both tolvaptan and conivaptan promote massive natriuresis without causing free water excretion.',
      'Tolvaptan lacks any warnings regarding hepatotoxicity and may be prescribed without duration limits.',
    ],
    correctIndex: 0,
    correctAnswer:
      'Tolvaptan is an oral, selective V2 receptor antagonist, whereas Conivaptan is an intravenous dual V1a/V2 receptor antagonist.',
    optionExplanations: [
      'CORRECT: Tolvaptan (Samsca) is an oral, highly selective V2 receptor antagonist (29x selectivity over V1a). Conivaptan (Vaprisol) is an intravenous agent that blocks both V1a and V2 receptors with high affinity.',
      'Incorrect: Conivaptan is IV only and is a dual V1a/V2 antagonist; tolvaptan (Jynarque) is the oral agent indicated for ADPKD.',
      'Incorrect: Tolvaptan is an ANTAGONIST of V2; it prevents aquaporin-2 translocation, promoting aquaresis (pure water excretion).',
      'Incorrect: Vaptans are "aquaretics", not natriuretics; they promote electrolyte-free water excretion, raising serum sodium without wasting electrolytes.',
      'Incorrect: Tolvaptan carries a Black Box Warning for severe, potentially fatal hepatotoxicity, restricting its use for hyponatremia (Samsca) to a maximum of 30 days.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Tolvaptan is an oral, selective V2 receptor antagonist used for hypervolemic/euvolemic hyponatremia and ADPKD. Conivaptan is an intravenous dual V1a/V2 receptor antagonist indicated for hospitalized hyponatremic patients.',
    highYieldPearl:
      'Vaptans (Aquaretics): Tolvaptan = Oral, Selective V2 antagonist (max 30 days due to hepatotoxicity). Conivaptan = IV, Dual V1a/V2 antagonist. Both cause aquaresis without wasting sodium.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 26-29',
    structuresDisplayed: [s('tolvaptan'), s('conivaptan')],
  },

  // ==========================================
  // QUESTION 6: Estrogen Potency Ranking
  // ==========================================
  {
    id: 6,
    questionNumberLabel: 'Question 6',
    category: 'Estrogen SAR',
    type: 'ranking',
    questionStem:
      'Rank the following estrogens in order of DECREASING estrogenic receptor binding affinity / in vivo potency (Most Potent to Least Potent):',
    rankingPrompt: 'Order the estrogens from Rank 1 (Most Potent) to Rank 4 (Least Potent):',
    rankingLabels: {
      top: 'Rank 1: Most Potent',
      bottom: 'Rank 4: Least Potent',
    },
    rankingItems: [
      {
        id: 'estradiol',
        label: 'Estradiol (17β-Estradiol / E2)',
        correctRank: 1,
        rationale: 'Most potent endogenous estrogen; possesses phenolic 3-OH and 17β-OH optimal for ER binding.',
      },
      {
        id: 'estrone',
        label: 'Estrone (E1)',
        correctRank: 2,
        rationale: 'Possesses a 17-ketone instead of 17β-OH; binding affinity is ~10-15% that of estradiol.',
      },
      {
        id: 'estriol',
        label: 'Estriol (E3)',
        correctRank: 3,
        rationale: 'Contains 16α,17β-diol; weak short-acting estrogen with ~1-5% affinity and rapid clearance.',
      },
      {
        id: 'estradiol_3_sulfate',
        label: 'Estradiol-3-Sulfate',
        correctRank: 4,
        rationale: 'Bulky, highly ionized sulfate conjugate; biologically inactive at ER until hydrolyzed by steroid sulfatase.',
      },
    ],
    explanation:
      'Direct Answer: The ranking from most potent to least potent is Estradiol (E2) > Estrone (E1) > Estriol (E3) > Estradiol-3-sulfate. Estradiol possesses the optimal distance and geometry between its 3-phenolic OH and 17β-OH for hydrogen bonding in the ER pocket. Estrone has a 17-carbonyl that weakens binding (~10x less potent). Estriol has an extra 16α-OH that increases clearance and shortens receptor occupancy time. Estradiol-3-sulfate is an inactive circulating prodrug/conjugate with virtually zero intrinsic ER affinity.',
    highYieldPearl:
      'Natural Estrogen Potency Hierarchy: E2 (Estradiol, 100%) > E1 (Estrone, 10%) > E3 (Estriol, 1%) >> Sulfated conjugates (0% intrinsic activity until desulfated).',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 31-36',
    structuresDisplayed: [s('estradiol'), s('estrone'), s('estriol'), s('estradiol_3_sulfate')],
  },

  // ==========================================
  // QUESTION 7: Androgen Potency Ranking
  // ==========================================
  {
    id: 7,
    questionNumberLabel: 'Question 7',
    category: 'Androgen SAR',
    type: 'ranking',
    questionStem:
      'Rank the following steroids in order of INCREASING androgenic potency (Least Potent to Most Potent):',
    rankingPrompt: 'Order the steroids from Rank 1 (Least Potent) to Rank 4 (Most Potent):',
    rankingLabels: {
      top: 'Rank 1: Least Potent',
      bottom: 'Rank 4: Most Potent',
    },
    rankingItems: [
      {
        id: 'dimethisterone',
        label: 'Dimethisterone',
        correctRank: 1,
        rationale: 'Bulky 17α-(1-propynyl) substitution abolishes androgen receptor activity; used historically as a progestin with negligible androgenic potency.',
      },
      {
        id: 'androstenedione',
        label: 'Androstenedione',
        correctRank: 2,
        rationale: 'Contains a 17-ketone instead of 17β-OH; weak androgenic precursor with only ~10% affinity of testosterone.',
      },
      {
        id: 'testosterone',
        label: 'Testosterone',
        correctRank: 3,
        rationale: 'Primary circulating male sex hormone; binds AR with high affinity (Ki ~1 nM).',
      },
      {
        id: 'dihydrotestosterone',
        label: 'Dihydrotestosterone (DHT / 5α-DHT)',
        correctRank: 4,
        rationale: '5α-reduced steroid with trans-fused A/B ring; binds AR with 2-3x higher affinity and 10x slower dissociation rate than testosterone.',
      },
    ],
    explanation:
      'Direct Answer: Ordered from least potent to most potent: Dimethisterone < Androstenedione < Testosterone < Dihydrotestosterone (DHT). Dimethisterone bears a bulky 17α-propynyl group that causes steric clash in the AR pocket, abolishing androgenic activity. Androstenedione has a 17-ketone (lacking 17β-OH) and is a weak prohormone. Testosterone is the benchmark androgen. DHT is 5α-reduced, locking the A/B rings into a rigid trans planar conformation that maximizes hydrophobic and hydrogen-bonding contacts in the AR pocket, making it the most potent natural androgen.',
    highYieldPearl:
      'Androgen Potency Order: Dimethisterone (negligible) < Androstenedione (weak 17-keto precursor) < Testosterone (standard) < DHT (5α-reduced super-androgen, trans A/B fusion).',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 60-66',
    structuresDisplayed: [s('dimethisterone'), s('androstenedione'), s('testosterone'), s('dihydrotestosterone')],
  },

  // ==========================================
  // QUESTION 8: Estrogen Prodrugs & Derivatives Matching
  // ==========================================
  {
    id: 8,
    questionNumberLabel: 'Question 8',
    category: 'Estrogen Medicinal Chemistry',
    type: 'matching',
    questionStem:
      'Match each synthetic or modified estrogen derivative to its key structural modification and pharmacological rationale:',
    matchingTargets: [
      {
        id: 'a',
        label: 'Mestranol',
        acceptedStructureIds: ['mestranol'],
        target: '3-Methyl ether prodrug of ethinyl estradiol requiring hepatic CYP-mediated O-demethylation for bioactivation.',
        rationale: 'The 3-methoxy ether must be oxidatively O-demethylated in the liver by CYPs to generate free 3-OH ethinyl estradiol.',
      },
      {
        id: 'b',
        label: 'Estradiol Cypionate',
        acceptedStructureIds: ['estradiol_cypionate'],
        target: '17β-Cyclopentylpropionate lipophilic ester prodrug formulated in oil for slow, sustained IM release over 3-4 weeks.',
        rationale: 'Highly lipophilic ester partitions into adipose depots after IM injection; slowly cleaved by tissue esterases to free estradiol.',
      },
      {
        id: 'c',
        label: 'Estropipate',
        acceptedStructureIds: ['estropipate'],
        target: 'Crystalline piperazine estrone sulfate salt providing enhanced water solubility and stable, predictable oral bioavailability.',
        rationale: 'Piperazine serves as a stabilizing counterion for estrone-3-sulfate, preventing gastric acid degradation and yielding uniform absorption.',
      },
      {
        id: 'd',
        label: 'Diethylstilbestrol (DES)',
        acceptedStructureIds: ['diethylstilbestrol'],
        target: 'Synthetic nonsteroidal trans-stilbene mimicking the spatial distance (~12 Å) between the dual phenolic hydroxyls of estradiol.',
        rationale: 'The trans-isomer positions two phenolic rings at ~12 Å, perfectly docking in the ER. Historical teratogen causing clear-cell adenocarcinoma.',
      },
    ],
    explanation:
      'Direct Answer: Mestranol is the 3-methyl ether prodrug of ethinyl estradiol (bioactivated by CYP O-demethylation). Estradiol cypionate is a 17β-cyclopentylpropionate depot ester in oil for sustained monthly IM delivery. Estropipate is a stable piperazine salt of estrone sulfate for reliable oral absorption. Diethylstilbestrol (DES) is the classic nonsteroidal trans-stilbene estrogen.',
    highYieldPearl:
      'Estrogen Prodrug Modifications: 3-Methyl ether = Mestranol (CYP demethylation). 17β-Cypionate = Depot IM in oil. Piperazine sulfate salt = Estropipate. trans-Stilbene = DES (teratogenic nonsteroid).',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 37-43',
    structuresDisplayed: [s('mestranol'), s('estradiol_cypionate'), s('estropipate'), s('diethylstilbestrol')],
  },

  // ==========================================
  // QUESTION 9: Progestin Generations Classification
  // ==========================================
  {
    id: 9,
    questionNumberLabel: 'Question 9',
    category: 'Progestin SAR & Generations',
    type: 'multiple-choice',
    questionStem:
      'Regarding the evolutionary generations of synthetic progestins used in hormonal contraception, which pair correctly matches the progestin to its structural generation and pharmacological profile?',
    options: [
      'Norethindrone — 4th Generation progestin with strong anti-aldosterone properties.',
      'Levonorgestrel — 2nd Generation 13-ethyl gonane with high progestational potency but persistent androgenic side effects.',
      'Drospirenone — 1st Generation estranes derived directly from testosterone with high androgenicity.',
      'Desogestrel — 1st Generation pregnane requiring oral micronization to avoid gastrointestinal breakdown.',
      'Norgestimate — 4th Generation spironolactone derivative that carries zero risk of venous thromboembolism.',
    ],
    correctIndex: 1,
    correctAnswer:
      'Levonorgestrel — 2nd Generation 13-ethyl gonane with high progestational potency but persistent androgenic side effects.',
    optionExplanations: [
      'Incorrect: Norethindrone is a 1st Generation 19-norandrostane (estrane) progestin; drospirenone is the 4th generation anti-aldosterone progestin.',
      'CORRECT: Levonorgestrel is the prototype 2nd Generation progestin featuring a 13-ethyl substituent (gonane skeleton). It possesses ~4x higher progestational potency than norethindrone, but retains significant androgen receptor cross-reactivity (acne, hirsutism, lipid changes).',
      'Incorrect: Drospirenone is a 4th Generation progestin derived from spironolactone; it is an anti-androgen and anti-mineralocorticoid.',
      'Incorrect: Desogestrel is a 3rd Generation 13-ethyl gonane prodrug with low androgenicity, bioactivated to etonogestrel.',
      'Incorrect: Norgestimate is a 3rd Generation oxime prodrug (metabolized to norelgestromin); all combined oral contraceptives carry some VTE risk.',
    ],
    explanation:
      'Direct Answer: Option B is correct. Progestin generations: 1st Gen (Norethindrone, MPA) = estranes/pregnanes with low potency or residual androgenicity. 2nd Gen (Levonorgestrel) = 13-ethyl gonane with high progestational potency and notable androgenic side effects. 3rd Gen (Desogestrel, Norgestimate) = 13-ethyl gonanes engineered with modified C3/C11 positions to minimize androgenic affinity. 4th Gen (Drospirenone) = spironolactone-derived 17-spirolactone with anti-mineralocorticoid and anti-androgenic activity.',
    highYieldPearl:
      'Progestin Generations: 1st Gen (Norethindrone) -> 2nd Gen (Levonorgestrel: potent, androgenic) -> 3rd Gen (Desogestrel, Norgestimate: low androgenicity) -> 4th Gen (Drospirenone: anti-androgenic, anti-aldosterone, K+ sparing).',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 45-52',
    structuresDisplayed: [s('norethindrone'), s('levonorgestrel'), s('desogestrel'), s('drospirenone')],
  },

  // ==========================================
  // QUESTION 10: Gonadal SAR & Derivatives Matching
  // ==========================================
  {
    id: 10,
    questionNumberLabel: 'Question 10',
    category: 'Gonadal Hormone Modulators',
    type: 'matching',
    questionStem:
      'Match each gonadal hormone modulator / derivative to its distinguishing chemical structure and primary therapeutic application:',
    matchingTargets: [
      {
        id: 'a',
        label: 'Megestrol Acetate',
        acceptedStructureIds: ['megestrol_acetate'],
        target: '6-Methyl-Δ6-dien-3-one pregnane derivative used orally as an appetite stimulant in AIDS/cancer cachexia.',
        rationale: 'The 6-methyl-Δ6 system stabilizes the steroid against metabolic degradation; stimulates hypothalamic NPY to enhance appetite.',
      },
      {
        id: 'b',
        label: 'Mifepristone (RU-486)',
        acceptedStructureIds: ['mifepristone'],
        target: '11β-(4-Dimethylaminophenyl) 19-norsteroid competitive antagonist of PR and GR used for early pregnancy termination.',
        rationale: 'The bulky 11β-aryl group clashes with Helix 12, preventing coactivator recruitment and inducing decidual breakdown; at high doses treats Cushing syndrome.',
      },
      {
        id: 'c',
        label: 'Quinestrol',
        acceptedStructureIds: ['quinestrol'],
        target: '3-Cyclopentyl ether lipophilic prodrug of ethinyl estradiol stored in adipose tissue for once-weekly oral administration.',
        rationale: 'Extremely lipophilic 3-ether partitions into body fat and slowly releases into plasma for hepatic dealkylation to ethinyl estradiol.',
      },
      {
        id: 'd',
        label: 'Ulipristal Acetate',
        acceptedStructureIds: ['ulipristal_acetate'],
        target: 'Selective Progesterone Receptor Modulator (SPRM) with 11β-aryl substituent used for emergency contraception up to 120 hours post-coitus.',
        rationale: 'Selective PR partial agonist/antagonist that delays or prevents ovulation even after the LH surge has started, unlike levonorgestrel.',
      },
    ],
    explanation:
      'Direct Answer: Megestrol acetate is the 6-methyl-Δ6 pregnane appetite stimulant. Mifepristone is the dual PR/GR antagonist bearing an 11β-dimethylaminophenyl substituent. Quinestrol is the 3-cyclopentyl ether lipophilic depot estrogen. Ulipristal acetate is the 120-hour emergency contraceptive SPRM.',
    highYieldPearl:
      'Mifepristone vs Ulipristal: Both possess the bulky 11β-(4-dimethylaminophenyl) group that blocks PR activation. Mifepristone is a full PR/GR antagonist (abortion/Cushing). Ulipristal is a tissue-selective SPRM (120-hr emergency contraception).',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 53-59',
    structuresDisplayed: [s('megestrol_acetate'), s('mifepristone'), s('quinestrol'), s('ulipristal_acetate')],
  },

  // ==========================================
  // QUESTION 11: Steroidal Modulators Matching
  // ==========================================
  {
    id: 11,
    questionNumberLabel: 'Question 11',
    category: 'Steroidal Enzyme/Receptor Modulators',
    type: 'matching',
    questionStem:
      'Match each steroidal modulator to its molecular target, mechanism, and therapeutic role:',
    matchingTargets: [
      {
        id: 'a',
        label: 'Fulvestrant',
        acceptedStructureIds: ['fulvestrant'],
        target: '7α-Alkylsulfinyl steroidal pure ER antagonist (SERD) that binds ER, blocks dimerization, and triggers proteasomal degradation.',
        rationale: 'Contains a bulky fluorinated 7α-side chain that destabilizes ER conformation, causing rapid degradation; indicated in advanced ER+ breast cancer.',
      },
      {
        id: 'b',
        label: 'Exemestane',
        acceptedStructureIds: ['exemestane'],
        target: 'Type I steroidal suicide substrate (6-methylidene androstenedione) that irreversibly inactivates aromatase (CYP19A1).',
        rationale: 'Aromatase processes the 6-methylene steroid into a reactive intermediate that permanently covalently alkylates the catalytic pocket.',
      },
      {
        id: 'c',
        label: 'Abiraterone',
        acceptedStructureIds: ['abiraterone_acetate'],
        target: 'Steroidal 3-pyridyl inhibitor that coordinates heme iron of CYP17A1 (17α-hydroxylase/17,20-lyase), blocking androgen synthesis.',
        rationale: 'Pyridine nitrogen lone pair coordinates directly to Fe2+ of CYP17A1 heme, halting testicular and adrenal androgen biosynthesis in CRPC.',
      },
      {
        id: 'd',
        label: 'Finasteride',
        acceptedStructureIds: ['finasteride'],
        target: '4-Azasteroid transition-state analog that forms a covalent NADP-adduct selectively inhibiting Type II 5α-reductase.',
        rationale: 'Inhibits conversion of testosterone to DHT in prostate and scalp hair follicles; used for BPH and male androgenic alopecia.',
      },
      {
        id: 'e',
        label: 'DHEA (Dehydroepiandrosterone)',
        acceptedStructureIds: ['dhea'],
        target: 'Endogenous C19 adrenal steroid precursor converted peripherally by 3β-HSD and 17β-HSD into active androgens and estrogens.',
        rationale: 'Weak endogenous adrenal androgen that serves as the major circulating precursor for peripheral tissue sex steroid synthesis.',
      },
    ],
    explanation:
      'Direct Answer: Fulvestrant is a pure steroidal SERD (degrader). Exemestane is a Type I steroidal suicide inactivator of aromatase. Abiraterone is a 3-pyridyl steroidal heme-coordinating CYP17A1 inhibitor. Finasteride is a 4-azasteroid Type II 5α-reductase inhibitor. DHEA is an adrenal steroid precursor.',
    highYieldPearl:
      'Steroidal Modulator Mechanisms: Fulvestrant = SERD (ER degradation via 7α-chain). Exemestane = Suicide aromatase inactivator. Abiraterone = 3-pyridyl CYP17A1 inhibitor (co-administered with prednisone). Finasteride = 4-azasteroid 5α-reductase blocker.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 67-75',
    structuresDisplayed: [s('fulvestrant'), s('exemestane'), s('abiraterone_acetate'), s('finasteride')],
  },

  // ==========================================
  // QUESTION 12: Nonsteroidal Modulators Matching
  // ==========================================
  {
    id: 12,
    questionNumberLabel: 'Question 12',
    category: 'Nonsteroidal Endocrine Modulators',
    type: 'matching',
    questionStem:
      'Match each nonsteroidal endocrine modulator to its chemical class, target receptor/enzyme, and clinical indication:',
    matchingTargets: [
      {
        id: 'a',
        label: 'Bazedoxifene',
        acceptedStructureIds: ['bazedoxifene'],
        target: '3rd Generation indole-based SERM that neutralizes endometrial stimulation, combined with CEE (Duavee) without progestins.',
        rationale: 'Indole scaffold with azepane basic side chain; prevents osteoporosis and hot flashes while acting as a complete antagonist in breast and endometrium.',
      },
      {
        id: 'b',
        label: 'Ketoconazole',
        acceptedStructureIds: ['ketoconazole'],
        target: 'Imidazole antifungal that non-selectively coordinates heme iron in steroidogenic CYPs (CYP11A1, CYP17A1) to treat Cushing syndrome.',
        rationale: 'Broadly inhibits adrenal and gonadal steroid hormone synthesis; oral inhibitor used off-label for severe hypercortisolemia.',
      },
      {
        id: 'c',
        label: 'Bicalutamide / Enzalutamide',
        acceptedStructureIds: ['bicalutamide', 'enzalutamide'],
        target: 'Nonsteroidal antiandrogen (NSAA) competitively blocking AR ligand binding, nuclear translocation, and DNA recruitment in prostate cancer.',
        rationale: 'Bicalutamide (toluidide) and Enzalutamide (thiohydantoin) block androgen receptor signaling; enzalutamide also blocks nuclear translocation.',
      },
      {
        id: 'd',
        label: 'Fezolinetant',
        acceptedStructureIds: ['fezolinetant'],
        target: 'Non-hormonal NK3 receptor antagonist that blocks neurokinin B signaling on hypothalamic KNDy neurons to treat hot flashes.',
        rationale: 'First-in-class small molecule targeting hypothalamic thermoregulatory center without hormonal or estrogen receptor activity.',
      },
      {
        id: 'e',
        label: 'Letrozole',
        acceptedStructureIds: ['letrozole'],
        target: 'Type II reversible nonsteroidal bis-cyanophenyl triazole aromatase inhibitor suppressing estrogen synthesis by >98%.',
        rationale: 'Triazole ring coordinates heme Fe2+ while dual 4-cyanophenyl rings occupy substrate binding pocket; first-line in postmenopausal ER+ breast cancer.',
      },
    ],
    explanation:
      'Direct Answer: Bazedoxifene is the 3rd gen indole SERM (Duavee). Ketoconazole is the non-selective imidazole CYP steroidogenesis inhibitor (Cushing syndrome). Bicalutamide/Enzalutamide are NSAAs (prostate cancer). Fezolinetant is the non-hormonal NK3 antagonist for vasomotor symptoms. Letrozole is the Type II reversible triazole aromatase inhibitor.',
    highYieldPearl:
      'Type I vs Type II Aromatase Inhibitors: Type I = Exemestane (steroidal suicide substrate, irreversible). Type II = Letrozole / Anastrozole (nonsteroidal triazoles, reversible heme coordination).',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 76-85',
    structuresDisplayed: [s('bazedoxifene'), s('ketoconazole'), s('bicalutamide'), s('enzalutamide'), s('fezolinetant'), s('letrozole')],
  },

  // ==========================================
  // QUESTION 13: Mineralocorticoid Potency Ranking
  // ==========================================
  {
    id: 13,
    questionNumberLabel: 'Question 13',
    category: 'Mineralocorticoid SAR',
    type: 'ranking',
    questionStem:
      'Rank the following corticosteroids in order of DECREASING mineralocorticoid potency (Most Potent to Least Potent in promoting sodium retention):',
    rankingPrompt: 'Order the corticosteroids from Rank 1 (Most Potent) to Rank 4 (Least Potent):',
    rankingLabels: {
      top: 'Rank 1: Most Potent',
      bottom: 'Rank 4: Least Potent',
    },
    rankingItems: [
      {
        id: 'aldosterone',
        label: 'Aldosterone',
        correctRank: 1,
        rationale: 'Endogenous master mineralocorticoid; C11-C18 cyclic hemiacetal protects 11β-OH from 11β-HSD2 inactivation.',
      },
      {
        id: 'fludrocortisone',
        label: 'Fludrocortisone (9α-Fluorohydrocortisone)',
        correctRank: 2,
        rationale: 'Synthetic corticosteroid with 9α-fluoro group; mineralocorticoid potency is ~300-800x that of hydrocortisone.',
      },
      {
        id: 'deoxycorticosterone',
        label: '11-Deoxycorticosterone (DOC)',
        correctRank: 3,
        rationale: 'Mineralocorticoid intermediate lacking 11β-OH; ~1/30th potency of aldosterone; cannot be oxidized by 11β-HSD2.',
      },
      {
        id: 'cortisol',
        label: 'Cortisol (Hydrocortisone)',
        correctRank: 4,
        rationale: 'Endogenous glucocorticoid; rapidly oxidized by renal 11β-HSD2 to inactive cortisone, exhibiting very weak in vivo mineralocorticoid potency.',
      },
    ],
    explanation:
      'Direct Answer: Ordered from most potent to least potent mineralocorticoid: Aldosterone > Fludrocortisone > 11-Deoxycorticosterone (DOC) > Cortisol. Aldosterone is the natural hormone with highest potency (~3000x cortisol). Fludrocortisone possesses an electron-withdrawing 9α-fluoro group that dramatically magnifies mineralocorticoid activity (~300-800x cortisol). DOC retains substantial sodium-retaining activity but lacks 11-oxygenation. Cortisol has high intrinsic MR affinity in vitro, but is rapidly inactivated in vivo by renal 11β-HSD2 to cortisone, rendering it the least potent mineralocorticoid clinically.',
    highYieldPearl:
      'Why Cortisol Does Not Cause Mineralocorticoid Excess Normally: Renal tubular cells express 11β-HSD2, which converts active cortisol (11β-OH) to inactive cortisone (11-keto). If 11β-HSD2 is saturated (Cushing) or inhibited (licorice / glycyrrhizic acid), cortisol acts as a massive mineralocorticoid (hypokalemia, hypertension).',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 4-12',
    structuresDisplayed: [s('aldosterone'), s('fludrocortisone'), s('deoxycorticosterone'), s('cortisol')],
  },

  // ==========================================
  // QUESTION 14: Aldosterone Antagonists (MRAs)
  // ==========================================
  {
    id: 14,
    questionNumberLabel: 'Question 14',
    category: 'Mineralocorticoid Receptor Antagonists',
    type: 'multiple-choice',
    questionStem:
      'Regarding aldosterone antagonists (mineralocorticoid receptor antagonists), identify the TRUE statement:',
    options: [
      'Spironolactone is a 17-spirolactone prodrug bioactivated to canrenone, but causes gynecomastia due to cross-reactivity with androgen and progesterone receptors.',
      'Eplerenone contains a 9,11-epoxy bridge that markedly decreases its selectivity for the mineralocorticoid receptor over sex steroid receptors.',
      'Canrenone is an inactive excretory metabolite that lacks a lactone ring and does not contribute to diuresis.',
      'Spironolactone is completely selective for MR and has zero affinity for androgen receptors.',
      'Eplerenone is a nonsteroidal dihydropyridine derivative that permanently destroys aldosterone synthase (CYP11B2).',
    ],
    correctIndex: 0,
    correctAnswer:
      'Spironolactone is a 17-spirolactone prodrug bioactivated to canrenone, but causes gynecomastia due to cross-reactivity with androgen and progesterone receptors.',
    optionExplanations: [
      'CORRECT: Spironolactone is a steroidal 17-spirolactone bearing a 7α-acetylthio group. It is rapidly metabolized into canrenone and 7α-thiomethylspironolactone. It competitively antagonizes MR, but also binds androgen receptors (as an antagonist) and progesterone receptors (as an agonist), frequently leading to painful gynecomastia, decreased libido, and menstrual irregularities.',
      'Incorrect: The 9,11α-epoxy bridge of eplerenone DRAMATICALLY INCREASES selectivity for MR (>1000-fold lower affinity for AR and PR than spironolactone), preventing gynecomastia.',
      'Incorrect: Canrenone is the principal ACTIVE metabolite of spironolactone, retaining the 17-spirolactone ring and accounting for much of its long-term clinical efficacy.',
      'Incorrect: Spironolactone is notably unselective, cross-reacting with androgen and progesterone receptors.',
      'Incorrect: Eplerenone is a STEROIDAL 9,11-epoxy-17-spirolactone MRA; finerenone is the nonsteroidal dihydropyridine MRA.',
    ],
    explanation:
      'Direct Answer: Option A is true. Spironolactone is a 17-spirolactone competitive MRA that undergoes dethioacetylation to canrenone. Because of its lack of selectivity, it blocks androgen receptors and stimulates progesterone receptors, causing gynecomastia in ~10% of men. Eplerenone solves this problem with its 9,11α-epoxy bridge, which sterically excludes binding to AR and PR.',
    highYieldPearl:
      'MRA Selectivity: Spironolactone = Non-selective 17-spirolactone (blocks AR -> gynecomastia, impotence). Eplerenone = 9,11α-epoxy bridge confers 1000x selectivity for MR over AR/PR (zero gynecomastia).',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 14-22',
    structuresDisplayed: [s('spironolactone'), s('canrenone'), s('eplerenone')],
  },

  // ==========================================
  // QUESTION 15: Thyroid Hormone Precursor Amino Acid
  // ==========================================
  {
    id: 15,
    questionNumberLabel: 'Question 15',
    category: 'Thyroid Hormone Biosynthesis',
    type: 'multiple-choice',
    questionStem:
      'What is the primary precursor amino acid required for the biosynthesis of thyroid hormones (T4 and T3)?',
    options: [
      'L-Tryptophan',
      'L-Phenylalanine',
      'L-Tyrosine',
      'L-Histidine',
      'L-Cysteine',
    ],
    correctIndex: 2,
    correctAnswer: 'L-Tyrosine',
    optionExplanations: [
      'Incorrect: L-Tryptophan is the indole precursor for serotonin, melatonin, and niacin.',
      'Incorrect: L-Phenylalanine is an essential amino acid converted by phenylalanine hydroxylase to tyrosine, but tyrosine itself is the direct iodinated building block in thyroglobulin.',
      'CORRECT: L-Tyrosine residues incorporated into thyroglobulin (TG) provide the phenolic aromatic rings iodinated by thyroid peroxidase (TPO) to form MIT and DIT, which then couple into T4 and T3.',
      'Incorrect: L-Histidine is the precursor for histamine.',
      'Incorrect: L-Cysteine provides thiol groups for disulfide linkages.',
    ],
    explanation:
      'Direct Answer: L-Tyrosine is the direct precursor amino acid. Thyroglobulin (TG) contains approximately 120-140 tyrosine residues, of which a specialized subset (~20-25) are accessible for iodination by thyroid peroxidase (TPO) at positions 3 and 5 to yield monoiodotyrosine (MIT) and diiodotyrosine (DIT).',
    highYieldPearl:
      'Thyroid Biosynthesis: L-Tyrosine on thyroglobulin + Oxidized Iodide (I+) catalyzed by TPO -> MIT (3-iodotyrosine) and DIT (3,5-diiodotyrosine). Coupling of DIT + DIT = T4. Coupling of MIT + DIT = T3.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 3-8',
    structuresDisplayed: [s('l_tyrosine')],
  },

  // ==========================================
  // QUESTION 16: Thyromimetic Anti-Goiter Potency Ranking
  // ==========================================
  {
    id: 16,
    questionNumberLabel: 'Question 16',
    category: 'Thyroid Hormone SAR',
    type: 'ranking',
    questionStem:
      'Rank the following thyromimetics in order of DECREASING anti-goiter potency / Thyroid Hormone Receptor (TR) binding affinity (Most Potent to Least Potent):',
    rankingPrompt: 'Order the thyromimetics from Rank 1 (Most Potent) to Rank 4 (Least Potent):',
    rankingLabels: {
      top: 'Rank 1: Most Potent',
      bottom: 'Rank 4: Least Potent',
    },
    rankingItems: [
      {
        id: 'isopropyl_diiodothyronine',
        label: "3'-Isopropyl-3,5-diiodothyronine (3'-iPr-T2)",
        correctRank: 1,
        rationale: "The bulky, branched lipophilic isopropyl group at 3' provides superior van der Waals filling of the outer TR pocket compared to iodine; more potent than T3.",
      },
      {
        id: 'liothyronine',
        label: 'Liothyronine (T3 / 3,5,3\'-Triiodo-L-thyronine)',
        correctRank: 2,
        rationale: "Active natural hormone; unsubstituted 5'-position allows single 3'-iodine to adopt high-affinity distal conformation; ~4x more potent than T4.",
      },
      {
        id: 'levothyroxine',
        label: 'Levothyroxine (T4 / 3,5,3\',5\'-Tetraiodo-L-thyronine)',
        correctRank: 3,
        rationale: "Natural prohormone; bulky 5'-iodine causes steric hindrance in TR pocket, reducing binding affinity to ~10-15% of T3.",
      },
      {
        id: 'reverse_t3',
        label: 'Reverse T3 (rT3 / 3,3\',5\'-Triiodo-L-thyronine)',
        correctRank: 4,
        rationale: "Inner-ring 5-deiodinated metabolite; lacks the perpendicular orthogonal ring geometry; virtually inactive (<1% of T3).",
      },
    ],
    explanation:
      'Direct Answer: Ordered from most potent to least potent thyromimetic: 3\'-Isopropyl-3,5-diiodothyronine (3\'-iPr-T2) > Liothyronine (T3) > Levothyroxine (T4) >> Reverse T3 (rT3). In thyroid hormone SAR, the outer-ring pocket of the thyroid receptor accommodates a lipophilic group at the 3\'-position. An isopropyl group [-CH(CH3)2] fits this pocket better than an iodine atom, making 3\'-iPr-T2 ~1.5 to 2 times more potent than T3 in anti-goiter assays. T3 is ~4 times more potent than T4 because T4 has a second outer-ring iodine at 5\' that creates steric hindrance. Reverse T3 lacks the 5-iodine on the inner ring, altering ring perpendicularity and eliminating receptor binding (<1% of T3).',
    highYieldPearl:
      "Thyroid SAR Potency Hierarchy: 3'-iPr-T2 > T3 > T4 >> rT3. The 3'-isopropyl group fills the hydrophobic outer TR pocket better than iodine. rT3 is biologically inert.",
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 14-20',
    structuresDisplayed: [
      s('isopropyl_diiodothyronine'),
      s('liothyronine'),
      s('levothyroxine'),
      s('reverse_t3'),
      s('ethyl_3p_diiodothyronine'),
      s('methyl_3p_diiodothyronine'),
      s('nitro_3p_diiodothyronine'),
    ],
  },

  // ==========================================
  // QUESTION 17: Thyroid Biochemistry Sub-Statements
  // ==========================================
  {
    id: 17,
    questionNumberLabel: 'Question 17',
    category: 'Thyroid Biochemistry',
    type: 'sub-statements',
    questionStem:
      'Evaluate the following statements regarding thyroid gland biochemistry and pharmacology as True or False:',
    subStatements: [
      {
        id: '17a',
        text: 'Thyroid peroxidase (TPO) utilizes hydrogen peroxide (H2O2) produced by Dual Oxidase 2 (DUOX2) to oxidize iodide (I-) to active iodinating species (I+ / I2) and iodinate tyrosine residues on thyroglobulin.',
        isCorrect: true,
        explanation:
          'True: TPO is a membrane-bound apical heme peroxidase that requires H2O2 generated by DUOX2/DUOXA2 at the apical follicular membrane to oxidize iodide and catalyze organification.',
      },
      {
        id: '17b',
        text: 'Liothyronine (T3) binds nuclear thyroid hormone receptors (TRα, TRβ) with approximately 10- to 15-fold higher affinity than levothyroxine (T4).',
        isCorrect: true,
        explanation:
          'True: The TR ligand-binding domain accommodates T3 with much higher affinity (Kd ~0.1 nM) than T4 (Kd ~1-2 nM). T4 functions primarily as a circulating prohormone for T3.',
      },
      {
        id: '17c',
        text: "The outer ring 5'-iodine atom of levothyroxine (T4) is essential for maximal Thyroid Hormone Receptor binding and activation.",
        isCorrect: false,
        explanation:
          "False: The 5'-iodine actually creates steric hindrance in the TR pocket! Removal of the 5'-iodine (generating T3) INCREASES receptor affinity by ~10-15 fold and potency by ~4-fold.",
      },
      {
        id: '17d',
        text: 'Radioactive iodine-131 (131-I) emits primarily beta (β-) particles that destroy thyroid follicular cells locally with minimal damage to adjacent parathyroid glands.',
        isCorrect: true,
        explanation:
          'True: 131-I decays by emitting short-range beta particles (mean path length ~1 mm) that selectively ablate hyperfunctioning thyroid parenchyma while sparing surrounding cervical tissues.',
      },
    ],
    explanation:
      'Direct Answer: Statements 17a, 17b, and 17d are TRUE; statement 17c is FALSE. TPO requires H2O2 from DUOX2 for organification. T3 has 10-15x higher affinity for TR than T4. The outer-ring 5\'-iodine of T4 is NOT essential for maximal binding; its removal by 5\'-deiodinase generates T3, which is far more active. Radioactive 131-I emits beta particles for local thyroid ablation.',
    highYieldPearl:
      "T4 is a Prohormone: T4 has 4 iodines (3,5,3',5'). Deiodination at 5' generates T3 (3,5,3'), which has ~10-15x higher affinity for TR. Deiodination at 5 generates rT3 (3,3',5'), which is inactive.",
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 9-18',
    structuresDisplayed: [s('levothyroxine'), s('liothyronine'), s('reverse_t3')],
  },

  // ==========================================
  // QUESTION 18: Thionamides (Methimazole vs PTU)
  // ==========================================
  {
    id: 18,
    questionNumberLabel: 'Question 18',
    category: 'Antithyroid Thionamides',
    type: 'multiple-choice',
    questionStem:
      'Regarding the thionamides methimazole (MMI) and propylthiouracil (PTU), which statement is FALSE?',
    options: [
      'Both methimazole and PTU inhibit thyroid peroxidase (TPO), preventing iodide organification and iodotyrosine coupling.',
      'Methimazole is approximately 10 times more potent than PTU and has a longer intrathyroidal half-life, allowing once-daily dosing.',
      'Methimazole inhibits peripheral conversion of T4 to T3 by 5\'-deiodinase, whereas PTU acts exclusively within the thyroid gland.',
      'PTU carries a Black Box Warning for severe fulminant hepatotoxicity and acute liver failure, making methimazole the drug of choice in non-pregnant adults.',
      'PTU is preferred over methimazole during the first trimester of pregnancy due to methimazole-associated embryopathy (aplasia cutis, choanal atresia).',
    ],
    correctIndex: 2,
    correctAnswer:
      "Methimazole inhibits peripheral conversion of T4 to T3 by 5'-deiodinase, whereas PTU acts exclusively within the thyroid gland.",
    optionExplanations: [
      'True statement: Both drugs contain a thioureylene (thiourea) moiety that acts as a substrate decoy for oxidized TPO intermediates, blocking organification and coupling.',
      'True statement: Methimazole is 10x more potent on a mg-for-mg basis and accumulates in the thyroid gland for >24 hours, permitting once-daily dosing. PTU requires dosing every 8 hours.',
      'FALSE (CORRECT ANSWER): The statement is completely inverted! PTU inhibits peripheral type 1 5\'-deiodinase (D1), reducing T4-to-T3 conversion in peripheral tissues. METHIMAZOLE DOES NOT INHIBIT 5\'-DEIODINASE and acts solely within the thyroid gland.',
      'True statement: PTU causes sudden, unpredictable autoimmune fulminant hepatic necrosis, prompting an FDA Black Box Warning. Methimazole typically causes milder cholestatic jaundice.',
      'True statement: Methimazole is a teratogen in early organogenesis (causing aplasia cutis congenita and choanal/esophageal atresia). PTU is preferred in the 1st trimester; patients often switch to MMI for the 2nd and 3rd trimesters to avoid PTU liver toxicity.',
    ],
    explanation:
      'Direct Answer: Option C is false. PTU (Propylthiouracil) inhibits both thyroidal TPO AND peripheral type 1 5\'-deiodinase (D1), rapidly lowering circulating active T3 levels. Methimazole (MMI) inhibits TPO ONLY and does not inhibit peripheral deiodination.',
    highYieldPearl:
      'Thionamides Face-Off: PTU = Dual action (TPO + Peripheral 5\'-deiodinase D1), Black box hepatotoxicity, preferred in Thyroid Storm & 1st Trimester. MMI = 10x more potent, once daily, TPO only, 1st-trimester teratogen (aplasia cutis).',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 22-28',
    structuresDisplayed: [s('methimazole'), s('propylthiouracil'), s('carbimazole')],
  },

  // ==========================================
  // QUESTION 19: T3 vs T4 Pharmacological Properties
  // ==========================================
  {
    id: 19,
    questionNumberLabel: 'Question 19',
    category: 'Thyroid PK/PD',
    type: 'multiple-choice',
    questionStem:
      'Regarding the pharmacokinetic and pharmacodynamic comparison between T3 (Liothyronine) and T4 (Levothyroxine), which statement is CORRECT?',
    options: [
      'T4 has a longer elimination half-life (~7 days) and higher serum protein binding than T3 (~1 day), providing more uniform serum concentrations.',
      'T3 has a 7-day half-life and is 99.96% bound to thyroxine-binding globulin (TBG).',
      'T4 is 4 times more potent than T3 at the nuclear thyroid hormone receptor.',
      'Liothyronine is the preferred first-line maintenance therapy for routine hypothyroidism due to its minimal peak-and-valley cardiac effects.',
      'Levothyroxine must be administered intravenously because it is completely destroyed by gastric acid.',
    ],
    correctIndex: 0,
    correctAnswer:
      'T4 has a longer elimination half-life (~7 days) and higher serum protein binding than T3 (~1 day), providing more uniform serum concentrations.',
    optionExplanations: [
      'CORRECT: T4 has 4 iodines, binds TBG with extreme avidity (>99.96% bound), and has an elimination half-life of 7 days (168 hours). T3 is less tightly bound (~99.5%) and has a half-life of only ~1 day (24 hours). T4 acts as a smooth buffer reservoir.',
      'Incorrect: Reverses T3 and T4 values. T4 has the 7-day half-life and 99.96% TBG binding; T3 has a 1-day half-life.',
      'Incorrect: T3 is 4 times more potent in vivo and binds TR with 10-15x higher affinity than T4.',
      'Incorrect: Liothyronine (T3) causes sharp peak concentrations with rapid onset, posing significant cardiotoxicity risks (tachycardia, palpitations, angina); T4 is the undisputed first-line agent.',
      'Incorrect: Levothyroxine is administered orally; oral bioavailability is ~70-80% when taken on an empty stomach.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Levothyroxine (T4) is the drug of choice for hypothyroidism because its 7-day half-life and high protein binding provide stable, uniform serum hormone levels through peripheral conversion to T3. Liothyronine (T3) has a short half-life (~1 day), rapid onset, and produces peak-related cardiac side effects.',
    highYieldPearl:
      'T4 vs T3 PK/PD: T4 = t½ 7 days, >99.96% bound to TBG, prodrug buffer, once-daily standard of care. T3 = t½ 1 day, 4x more potent, rapid spikes, risk of arrhythmias/angina.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 17-21',
    structuresDisplayed: [s('levothyroxine'), s('liothyronine')],
  },

  // ==========================================
  // QUESTION 20: Thyroid Replacement Preparations Matching
  // ==========================================
  {
    id: 20,
    questionNumberLabel: 'Question 20',
    category: 'Thyroid Hormone Formulations',
    type: 'matching',
    questionStem:
      'Match each thyroid replacement preparation to its active composition, clinical characteristics, and therapeutic place in therapy:',
    matchingTargets: [
      {
        id: 'a',
        label: 'Levothyroxine (Synthroid, Levoxyl, Tirosint)',
        acceptedStructureIds: ['levothyroxine'],
        target: 'Synthetic sodium L-T4; drug of choice for hypothyroidism with ~7-day half-life and reliable predictable bioequivalence.',
        rationale: 'Standard of care; serves as a circulating prohormone smoothly converted by peripheral deiodinases to active T3.',
      },
      {
        id: 'b',
        label: 'Liothyronine (Cytomel, Triostat)',
        acceptedStructureIds: ['liothyronine'],
        target: 'Synthetic sodium L-T3; rapid onset with ~1-day half-life; used for myxedema coma (IV) or short-term TSH suppression.',
        rationale: 'Active hormone; produces rapid clinical response but carries high cardiac risk (arrhythmias, angina) from serum peaks.',
      },
      {
        id: 'c',
        label: 'Liotrix (Thyrolar)',
        acceptedStructureIds: ['liotrix'],
        target: 'Synthetic mixture of T4 and T3 in a fixed 4:1 ratio designed to mimic natural glandular secretion; expensive with no proven benefit.',
        rationale: 'Provides 4 parts levothyroxine to 1 part liothyronine; generally unnecessary because peripheral tissues regulate T4-to-T3 conversion.',
      },
      {
        id: 'd',
        label: 'Desiccated Thyroid Extract (Armour Thyroid, Nature-Throid)',
        acceptedStructureIds: ['armour_thyroid'],
        target: 'Dried animal (porcine) thyroid powder containing variable ratios of T4, T3, and unpurified animal thyroglobulin proteins.',
        rationale: 'Natural product with a supra-physiological T4:T3 ratio (~4.2:1 vs human 14:1) that may cause T3 peaks and allergic sensitization.',
      },
    ],
    explanation:
      'Direct Answer: Levothyroxine (T4) is the synthetic single-agent standard of care (7-day t½). Liothyronine (T3) is the synthetic rapid-acting agent (1-day t½) for myxedema coma. Liotrix is a synthetic 4:1 T4:T3 mixture. Desiccated Thyroid (Armour) is derived from porcine thyroid glands containing variable T4:T3 ratios and animal proteins.',
    highYieldPearl:
      'Thyroid Hormone Products: Levothyroxine (pure synthetic T4) is preferred over desiccated thyroid (Armour) because porcine thyroid contains excess T3 relative to T4, resulting in supra-physiologic T3 surges and variable batch potency.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 20-22',
    structuresDisplayed: [s('levothyroxine'), s('liothyronine')],
  },

  // ==========================================
  // QUESTION 21: Thyroid Biosynthesis Diagram Matching
  // ==========================================
  {
    id: 21,
    questionNumberLabel: 'Question 21',
    category: 'Thyroid Follicle Cell Biosynthesis',
    type: 'matching',
    questionStem:
      'Referring to the vector diagram of the thyroid follicular cell and colloid lumen below, match each anatomical/functional step (a through g) to its specific biochemical event:',
    diagramUrl: '/diagrams/exam4/q21_thyroid_biosynthesis.svg',
    diagramAlt: 'Thyroid Follicular Cell Biosynthesis Diagram showing steps a through g from basolateral blood to colloid lumen',
    matchingTargets: [
      {
        id: 'a',
        label: 'Step a (Basolateral membrane uptake)',
        acceptedStructureIds: ['step_a'],
        target: 'Active transport of iodide (I-) from blood into follicular cell via Sodium-Iodide Symporter (NIS / SLC5A5).',
        rationale: 'Secondary active transport powered by Na+/K+-ATPase gradient; inhibited by perchlorate and thiocyanate.',
      },
      {
        id: 'b',
        label: 'Step b (Apical membrane efflux)',
        acceptedStructureIds: ['step_b'],
        target: 'Efflux of iodide across apical membrane into colloid lumen via Pendrin (SLC26A4) and other anion channels.',
        rationale: 'Chloride/iodide exchanger at apical membrane; mutations cause Pendred syndrome.',
      },
      {
        id: 'c',
        label: 'Step c (Thyroglobulin production & exocytosis)',
        acceptedStructureIds: ['step_c'],
        target: 'Synthesis of high-molecular-weight thyroglobulin (TG) in rough ER/Golgi and exocytosis into follicular colloid.',
        rationale: 'Dimeric glycoprotein containing ~120-140 tyrosine residues that serves as the biosynthetic scaffold.',
      },
      {
        id: 'd',
        label: 'Step d (Iodide oxidation & organification)',
        acceptedStructureIds: ['step_d'],
        target: 'Oxidation of iodide and iodination of thyroglobulin tyrosine residues by Thyroid Peroxidase (TPO) using H2O2 from DUOX2.',
        rationale: 'Yields 3-monoiodotyrosine (MIT) and 3,5-diiodotyrosine (DIT); inhibited by thionamides (MMI, PTU).',
      },
      {
        id: 'e',
        label: 'Step e (Coupling reaction)',
        acceptedStructureIds: ['step_e'],
        target: 'TPO-catalyzed oxidative coupling of iodotyrosines within thyroglobulin (DIT + DIT -> T4; MIT + DIT -> T3).',
        rationale: 'Ether linkage formation within the matrix of thyroglobulin; also inhibited by thionamides.',
      },
      {
        id: 'f',
        label: 'Step f (Colloid resorption / endocytosis)',
        acceptedStructureIds: ['step_f'],
        target: 'Macropinocytosis / endocytosis of iodinated thyroglobulin colloid droplets back into the follicular cell cytoplasm.',
        rationale: 'Stimulated by TSH binding to its GPCR; inhibited acutely by high concentrations of iodide (Wolff-Chaikoff).',
      },
      {
        id: 'g',
        label: 'Step g (Proteolysis & hormone release)',
        acceptedStructureIds: ['step_g'],
        target: 'Lysosomal fusion and endopeptidase proteolysis of thyroglobulin, releasing free T4 and T3 into bloodstream.',
        rationale: 'Lysosomal proteases cleave peptide bonds, liberating free T4/T3 into blood; uncoupled MIT/DIT are deiodinated by DEHAL1 to recycle iodide.',
      },
    ],
    explanation:
      'Direct Answer: The sequence of thyroid hormone biosynthesis across the thyroid follicular cell: Step a = Basolateral iodide trapping via NIS (inhibited by perchlorate). Step b = Apical iodide efflux into colloid via Pendrin. Step c = Thyroglobulin synthesis and exocytosis. Step d = Iodide oxidation and tyrosine organification by TPO/DUOX2 (inhibited by MMI/PTU). Step e = Coupling of MIT and DIT by TPO into T3 and T4. Step f = Endocytosis of colloid droplets into follicular cell. Step g = Lysosomal proteolysis releasing free T4 and T3 into blood.',
    highYieldPearl:
      'Drug Targets in Thyroid Biosynthesis: NIS inhibitor = Perchlorate (Step a). TPO inhibitors = Methimazole & PTU (Steps d and e). Colloid proteolysis / release inhibitors = High-dose Iodide / SSKI / Lugol (Step g).',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 5-13',
    structuresDisplayed: [s('l_tyrosine'), s('methimazole'), s('propylthiouracil'), s('potassium_iodide'), s('potassium_perchlorate')],
  },

  // ==========================================
  // QUESTION 22: Methimazole Multi-Metabolite Classification
  // ==========================================
  {
    id: 22,
    questionNumberLabel: 'Question 22',
    category: 'Antithyroid Metabolism & Toxicology',
    type: 'matching',
    questionStem:
      'Classify the following metabolic products and reactive intermediates of Methimazole (MMI) into either Hepatotoxic Reactive Intermediates or Non-Toxic / Stable Metabolites:',
    matchingTargets: [
      {
        id: 'a',
        label: 'Methimazole Sulfenic Acid (MMI-SOH)',
        acceptedStructureIds: ['toxic_intermediate'],
        target: 'Hepatotoxic Reactive Intermediate (Soft electrophile that covalently modifies hepatic and neutrophil proteins).',
        rationale: 'Formed by flavin-containing monooxygenase (FMO) or CYP S-oxidation; reactive soft electrophile that reacts with nucleophilic cysteines.',
      },
      {
        id: 'b',
        label: 'Methimazole Sulfinic Acid (MMI-SO2H)',
        acceptedStructureIds: ['toxic_intermediate'],
        target: 'Hepatotoxic Reactive Intermediate (Further S-oxygenation intermediate prone to ring cleavage and haptenation).',
        rationale: 'Unstable oxy-sulfur intermediate linked to immune-mediated hepatic idiosyncratic reactions and agranulocytosis.',
      },
      {
        id: 'c',
        label: 'Glyoxal / Glyoxylic acid derivatives',
        acceptedStructureIds: ['toxic_intermediate'],
        target: 'Hepatotoxic Reactive Intermediate (Reactive α-dicarbonyl electrophile generated upon imidazole ring fission).',
        rationale: 'Potent dialdehyde electrophile that cross-links cellular proteins and nucleic acids, causing cytotoxicity.',
      },
      {
        id: 'd',
        label: '1-Methylimidazole',
        acceptedStructureIds: ['stable_metabolite'],
        target: 'Non-Toxic / Stable Inactive Metabolite (Desulfurated imidazole ring excreted safely in urine).',
        rationale: 'Generated upon complete oxidative extrusion of sulfur; stable heteroaromatic ring eliminated renally.',
      },
      {
        id: 'e',
        label: 'N-Methylthiourea',
        acceptedStructureIds: ['stable_metabolite'],
        target: 'Non-Toxic / Stable Inactive Metabolite (Ring-opened hydrolysis fragment eliminated renally).',
        rationale: 'Stable, water-soluble metabolic degradation product that undergoes urinary excretion without electrophilic attack.',
      },
      {
        id: 'f',
        label: 'Inorganic Sulfate (SO4 2-)',
        acceptedStructureIds: ['stable_metabolite'],
        target: 'Non-Toxic / Stable Inactive Metabolite (Ultimate non-reactive sulfur oxidation product).',
        rationale: 'Fully oxidized, completely inert inorganic oxyanion cleared into urine.',
      },
    ],
    explanation:
      'Direct Answer: Hepatotoxic Reactive Intermediates include Methimazole Sulfenic Acid (MMI-SOH), Methimazole Sulfinic Acid (MMI-SO2H), and Glyoxal. These electrophilic species covalently bind nucleophilic sulfhydryl groups on liver microsomal proteins and glutathione, triggering oxidative stress and idiosyncratic immune-mediated hepatotoxicity or agranulocytosis. Non-Toxic / Stable Metabolites include 1-Methylimidazole, N-Methylthiourea, and Inorganic Sulfate, which are safely eliminated in urine.',
    highYieldPearl:
      'Thionamide Toxicity Mechanism: Bioactivation of the thioureylene sulfur by FMO3/CYPs generates reactive sulfenic (SOH) and sulfinic (SO2H) acids plus reactive glyoxal. These electrophiles deplete hepatic glutathione and modify cellular proteins, causing agranulocytosis and hepatotoxicity.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 29-33',
    structuresDisplayed: [s('methimazole')],
  },

  // ==========================================
  // QUESTION 23: T4 Metabolism Pathways Diagram Matching
  // ==========================================
  {
    id: 23,
    questionNumberLabel: 'Question 23',
    category: 'Thyroid Hormone Metabolism',
    type: 'matching',
    questionStem:
      'Referring to the peripheral metabolic pathway map of Levothyroxine (T4) below, match each numbered pathway callout (1 through 8) to its specific enzyme and metabolic transformation:',
    diagramUrl: '/diagrams/exam4/q23_t4_metabolism_map.svg',
    diagramAlt: 'T4 Peripheral Metabolism Map showing pathways 1 through 8 around the central Levothyroxine molecule',
    matchingTargets: [
      {
        id: '1',
        label: 'Pathway 1 (Outer-ring 5\'-deiodination)',
        acceptedStructureIds: ['pathway_1'],
        target: 'Type 1 and Type 2 iodothyronine deiodinases (D1 / D2) cleaving 5\'-iodine to generate active T3 (Liothyronine).',
        rationale: 'Principal bioactivation pathway generating ~80% of daily active T3 in humans.',
      },
      {
        id: '2',
        label: 'Pathway 2 (Inner-ring 5-deiodination)',
        acceptedStructureIds: ['pathway_2'],
        target: 'Type 3 iodothyronine deiodinase (D3) cleaving 5-iodine to generate inactive Reverse T3 (rT3).',
        rationale: 'Major physiological inactivating clearance pathway; upregulated in catabolism and severe illness.',
      },
      {
        id: '3',
        label: 'Pathway 3 (Phenolic glucuronidation)',
        acceptedStructureIds: ['pathway_3'],
        target: 'Hepatic UDP-glucuronosyltransferases (UGT1A9) conjugating the 4\'-phenolic OH for biliary secretion.',
        rationale: 'Adds hydrophilic glucuronic acid at 4\'-OH, facilitating elimination into bile and enterohepatic recirculation.',
      },
      {
        id: '4',
        label: 'Pathway 4 (Phenolic sulfation)',
        acceptedStructureIds: ['pathway_4'],
        target: 'Sulfotransferases (SULT1A1) conjugating the 4\'-phenolic OH, marking the hormone for rapid deiodination.',
        rationale: 'Sulfation of 4\'-OH accelerates inner-ring deiodination by D1 by >50-fold, accelerating terminal degradation.',
      },
      {
        id: '5',
        label: 'Pathway 5 (Oxidative deamination)',
        acceptedStructureIds: ['pathway_5'],
        target: 'Hepatic transaminases and oxidative deaminases converting alanine side chain to Tetraiodothyroacetic acid (Tetrac / TA4).',
        rationale: 'Converts alanine amino acid chain to an acetic acid side chain; Tetrac has low metabolic activity.',
      },
      {
        id: '6',
        label: 'Pathway 6 (Decarboxylation)',
        acceptedStructureIds: ['pathway_6'],
        target: 'Aromatic L-amino acid decarboxylase (AADC) removing carboxylic acid to form Thyronamine derivatives.',
        rationale: 'Yields trace biogenic amines (e.g. T0AM) that act on trace amine-associated receptors (TAAR1).',
      },
      {
        id: '7',
        label: 'Pathway 7 (Ether bond cleavage)',
        acceptedStructureIds: ['pathway_7'],
        target: 'Microsomal peroxidase-catalyzed scission of the central diphenyl ether bridge yielding Diiodotyrosine (DIT).',
        rationale: 'Minor oxidative pathway cleaving the diphenyl ether bond connecting the inner and outer aromatic rings.',
      },
      {
        id: '8',
        label: 'Pathway 8 (Secondary outer-ring deiodination of rT3)',
        acceptedStructureIds: ['pathway_8'],
        target: 'D1 / D2 outer-ring deiodination of Reverse T3 to biologically inactive 3,3\'-diiodothyronine (3,3\'-T2).',
        rationale: 'Rapid disposal pathway for rT3 preventing accumulation in peripheral tissues.',
      },
    ],
    explanation:
      'Direct Answer: The peripheral metabolism of Levothyroxine (T4): Pathway 1 = Bioactivation to active T3 via outer-ring 5\'-deiodination by D1 and D2 (inhibited by PTU, propranolol, amiodarone, dexamethasone). Pathway 2 = Inactivation to Reverse T3 (rT3) via inner-ring 5-deiodination by D3. Pathways 3 and 4 = Hepatic conjugation (glucuronidation via UGTs into bile; sulfation via SULTs promoting rapid breakdown). Pathways 5 and 6 = Side-chain modifications (oxidative deamination to Tetrac; decarboxylation to thyronamines). Pathway 7 = Ether bridge scission to DIT. Pathway 8 = Secondary deiodination of rT3 to inactive 3,3\'-T2.',
    highYieldPearl:
      'Deiodinase Isozymes: D1 (liver/kidney) = outer & inner ring, inhibited by PTU. D2 (brain/pituitary/heart) = outer ring bioactivation to T3, resists PTU. D3 (placenta/fetal/skin) = inner ring terminator, creates rT3.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 14-19',
    structuresDisplayed: [s('levothyroxine'), s('liothyronine'), s('reverse_t3')],
  },
];

// Assemble master pages organized into 3 high-yield thematic sections
export const EXAM4_MASTER_PAGES: ReviewPage[] = [
  {
    pageNumber: 1,
    pageTitle: 'Part 1: HPG Axis & Gonadal Hormones',
    title: 'Hypothalamic-Pituitary-Gonadal Axis, Sex Steroids & Modulators',
    subtitle: 'Verbatim course questions 1 through 12 covering GnRH, Pituitary Hormones, Oxytocin/AVP, Estrogens, Progestins, Androgens, and Receptor Modulators.',
    sections: [
      {
        id: 'sec_master_hpg',
        sectionTitle: 'Questions 1–12: HPG Axis & Gonadal Medicinal Chemistry',
        headerNote: 'Carefully study each question stem, structure, and mechanism. These 12 questions are drawn verbatim from Dr. Al-Horani\'s Exam 4 Review.',
        questions: EXAM4_MASTER_QUESTIONS.slice(0, 12),
        structures: [
          s('goserelin'),
          s('leuprolide'),
          s('degarelix'),
          s('elagolix'),
          s('relugolix'),
          s('oxytocin'),
          s('arginine_vasopressin'),
          s('desmopressin'),
          s('tolvaptan'),
          s('conivaptan'),
          s('estradiol'),
          s('estrone'),
          s('estriol'),
          s('estradiol_3_sulfate'),
          s('mestranol'),
          s('estradiol_cypionate'),
          s('estropipate'),
          s('diethylstilbestrol'),
          s('norethindrone'),
          s('levonorgestrel'),
          s('desogestrel'),
          s('drospirenone'),
          s('testosterone'),
          s('dihydrotestosterone'),
          s('androstenedione'),
          s('dimethisterone'),
          s('fulvestrant'),
          s('exemestane'),
          s('abiraterone_acetate'),
          s('finasteride'),
          s('bazedoxifene'),
          s('ketoconazole'),
          s('bicalutamide'),
          s('enzalutamide'),
          s('fezolinetant'),
          s('letrozole'),
          s('pregnenolone'),
          s('methyl_6alpha_norethindrone'),
          s('flugestone'),
        ],
      },
    ],
  },
  {
    pageNumber: 2,
    pageTitle: 'Part 2: Mineralocorticoids & Adrenocorticosteroids',
    title: 'Mineralocorticoids & Adrenocorticosteroids',
    subtitle: 'Verbatim course questions 13 and 14 covering Aldosterone, Fludrocortisone, 11β-HSD2 selectivity, Spironolactone, and Eplerenone.',
    sections: [
      {
        id: 'sec_master_corticoids',
        sectionTitle: 'Questions 13–14: Mineralocorticoid SAR & Antagonists',
        headerNote: 'Pay close attention to 11β-HSD2 enzymatic protection and the structural differences between spironolactone and eplerenone.',
        questions: EXAM4_MASTER_QUESTIONS.slice(12, 14),
        structures: [
          s('aldosterone'),
          s('fludrocortisone'),
          s('deoxycorticosterone'),
          s('cortisol'),
          s('spironolactone'),
          s('canrenone'),
          s('eplerenone'),
        ],
      },
    ],
  },
  {
    pageNumber: 3,
    pageTitle: 'Part 3: Thyroid & Antithyroid Drugs',
    title: 'Thyroid Hormones, Biosynthesis, SAR & Antithyroid Agents',
    subtitle: 'Verbatim course questions 15 through 23 covering Precursors, Thyromimetic SAR, Thionamides, Follicular Cell Biosynthesis, Toxic Metabolites, and T4 Metabolism.',
    sections: [
      {
        id: 'sec_master_thyroid',
        sectionTitle: 'Questions 15–23: Thyroid Medicinal Chemistry & Biosynthesis',
        headerNote: 'Includes high-resolution vector diagrams for Question 21 (Follicle Cell Biosynthesis) and Question 23 (T4 Peripheral Metabolism Map).',
        questions: EXAM4_MASTER_QUESTIONS.slice(14, 23),
        structures: [
          s('l_tyrosine'),
          s('levothyroxine'),
          s('liothyronine'),
          s('reverse_t3'),
          s('isopropyl_diiodothyronine'),
          s('methimazole'),
          s('propylthiouracil'),
          s('carbimazole'),
          s('potassium_iodide'),
          s('potassium_perchlorate'),
          s('nitro_3p_diiodothyronine'),
          s('methyl_3p_diiodothyronine'),
          s('ethyl_3p_diiodothyronine'),
        ],
      },
    ],
  },
];

export const exam4MasterReviewModule: ReviewModule = {
  id: 'exam4_master_review',
  title: 'Exam 4 Master Review: Endocrine Medicinal Chemistry',
  subtitle:
    'Comprehensive examination review containing all 23 verbatim questions from Reviews.pdf covering HPG axis, gonadal steroids, mineralocorticoids, and thyroid/antithyroid pharmacology.',
  course: 'Medicinal Chemistry (MCP II)',
  semester: 'Fall 2026',
  code: 'Exam 4',
  examId: 'exam_4',
  examTitle: 'Exam 4: Endocrine Medicinal Chemistry',
  isBuiltIn: true,
  createdAt: '2026-11-25',
  version: '1.0.0',
  sarSummaryCard: {
    title: 'High-Yield Endocrine SAR & Mechanism Pearls',
    subtitle: 'Core structural tenets across Lectures 12, 13, and 14 for Exam 4',
    matrixFilterCategory: 'Endocrine',
    pearls: [
      'GnRH Agonists vs Antagonists: Agonists (Leuprolide, Goserelin) feature D-amino acids at pos 6 (D-Leu, D-Ser(tBu)) resisting endopeptidases; cause initial surge/flare before desensitizing receptors over 2-4 weeks. Antagonists (Degarelix, Relugolix, Elagolix) block immediately without flare.',
      'Nonapeptides (Oxytocin vs AVP): Oxytocin = Ile3 + Leu8 (uterotonic). Vasopressin = Phe3 + Arg8 (V1a pressor + V2 antidiuretic). Desmopressin (dDAVP) = 1-deamino + 8-D-Arg (pure V2 selective, no pressor effect).',
      'Estrogen Potency & Modifications: Estradiol (E2) > Estrone (E1, 17-keto) > Estriol (E3, 16α,17β-diol) >> Estradiol-3-sulfate (inactive prodrug). 17α-Ethinyl group blocks 17β-HSD oxidation for oral bioavailability. Mestranol = 3-methyl ether prodrug.',
      'Progestin Generations: 1st Gen (Norethindrone, MPA); 2nd Gen (Levonorgestrel, 13-ethyl gonane: potent + androgenic); 3rd Gen (Desogestrel, Norgestimate: low androgenic); 4th Gen (Drospirenone: spironolactone-derived, anti-mineralocorticoid + anti-androgenic, monitor K+).',
      'Androgen Potency Order: Dimethisterone (17α-propynyl steric clash = least potent) < Androstenedione (17-keto precursor) < Testosterone < Dihydrotestosterone (DHT: 5α-reduced trans A/B fusion = most potent).',
      'Mineralocorticoids & 11β-HSD2: Aldosterone C11-C18 hemiacetal resists 11β-HSD2. Fludrocortisone 9α-fluoro magnifies MR potency 300-800x. Cortisol is inactivated in renal tubules by 11β-HSD2 to cortisone. Spironolactone is a 17-spirolactone MRA (cross-reacts with AR -> gynecomastia); Eplerenone 9,11α-epoxide confers 1000x MR selectivity (no gynecomastia).',
      "Thyroid Hormone SAR: Outer-ring pocket favors lipophilic substitution: 3'-iPr-T2 > T3 ~ 3'-Et-T2 > 3'-Me-T2 > T4 >> 3'-NO2-T2 >> rT3 (polar 3'-nitro reduces TR affinity, whereas 3'-alkyls retain potent agonism). T4 has 7-day half-life (>99.96% TBG bound); T3 has 1-day half-life (4x more potent). PTU has dual mechanism (TPO + peripheral 5'-deiodinase D1) with black-box hepatotoxicity; MMI is 10x more potent, once-daily, TPO only.",
      'Steroidogenesis & Progestin SAR Additions: Pregnenolone (delta-5-3beta-ol C21 universal precursor) -> progesterone via 3beta-HSD; 6alpha-methylnorethindrone pairs 19-nor/17alpha-ethynyl oral stability with 6alpha-methyl blockade of C6 hydroxylation; Flugestone pairs 9alpha-F/11beta-OH with C21-desoxy selectivity for PR over MR/GR.',
    ],
  },
  chemicalStructures: EXAM4_STRUCTURES,
  pages: EXAM4_MASTER_PAGES,
};
