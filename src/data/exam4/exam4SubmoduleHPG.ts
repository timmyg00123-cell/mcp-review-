import { ReviewModule, ReviewPage, AntiplateletQuestion } from '../../types/reviewModule';
import { EXAM4_STRUCTURES, getExam4StructureById } from './exam4Structures';

const s = (id: string) => {
  const found = getExam4StructureById(id);
  if (found) return found;
  console.warn(`[Exam4 HPG] Structure not found: ${id}`);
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

export const EXAM4_HPG_QUESTIONS: AntiplateletQuestion[] = [
  {
    id: 101,
    questionNumberLabel: 'HPG Question 1',
    category: 'GnRH Physiology & Pulsatility',
    type: 'multiple-choice',
    questionStem:
      'Why does continuous infusion of native GnRH or a long-acting synthetic GnRH agonist ultimately cause profound suppression of LH and FSH secretion rather than persistent stimulation?',
    options: [
      'Continuous exposure down-regulates, internalizes, and uncouples pituitary GnRH receptors from intracellular G-proteins, terminating signaling.',
      'Continuous GnRH stimulates hepatic CYP3A4 to completely eliminate all circulating testosterone and estradiol within minutes.',
      'Continuous GnRH directly inhibits the enzymatic activity of aromatase in ovarian granulosa cells.',
      'Continuous exposure causes antibodies to form that destroy the anterior pituitary gland.',
      'Continuous GnRH causes rapid renal excretion of pituitary gonadotropes into the urine.',
    ],
    correctIndex: 0,
    correctAnswer:
      'Continuous exposure down-regulates, internalizes, and uncouples pituitary GnRH receptors from intracellular G-proteins, terminating signaling.',
    optionExplanations: [
      'CORRECT: Physiological GnRH release is pulsatile (every 60-90 min). Continuous non-pulsatile exposure produces an initial burst of LH/FSH release ("flare"), followed by extensive receptor phosphorylation, internalization, and downregulation, leading to profound pituitary desensitization and castrate sex hormone levels.',
      'Incorrect: GnRH operates at the level of the pituitary gland GPCR, not by inducing hepatic CYPs.',
      'Incorrect: Aromatase inhibition is mediated by aromatase inhibitors (e.g. letrozole, exemestane), not direct GnRH action.',
      'Incorrect: Receptor desensitization is a pharmacological, receptor-mediated downregulation event, not an autoimmune destructive process.',
      'Incorrect: Gonadotropes are pituitary cells, not filtered molecules.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Continuous administration of GnRH agonists disrupts normal physiological pulsatility, causing pituitary GnRH receptor downregulation, receptor internalization, and desensitization, which shuts down LH and FSH secretion within 2 to 4 weeks.',
    highYieldPearl:
      'Pulsatile GnRH = Stimulates LH/FSH (fertility). Continuous GnRH = Down-regulates GnRH receptors, suppressing LH/FSH to castrate levels (prostate cancer, endometriosis).',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 8-11',
    structuresDisplayed: [s('leuprolide'), s('goserelin')],
  },
  {
    id: 102,
    questionNumberLabel: 'HPG Question 2',
    category: 'GnRH Agonist SAR',
    type: 'multiple-choice',
    questionStem:
      'What specific structural modification in synthetic GnRH superagonists like leuprolide and goserelin is responsible for conferring resistance against neutral endopeptidase cleavage?',
    options: [
      'Substitution of the native Gly at position 6 with bulky D-amino acids (e.g., D-Leu or D-Ser(tBu)).',
      'Removal of the N-terminal pyroglutamate ring.',
      'Substitution of Tyr at position 5 with an alanine residue.',
      'Methylation of the Ser residue at position 4 to form an ether linkage.',
      'Conversion of the decapeptide into a cyclic hexapeptide.',
    ],
    correctIndex: 0,
    correctAnswer:
      'Substitution of the native Gly at position 6 with bulky D-amino acids (e.g., D-Leu or D-Ser(tBu)).',
    optionExplanations: [
      'CORRECT: In native GnRH, the Gly6 residue is the primary cleavage site recognized by neutral endopeptidases. Introducing a bulky, non-natural D-amino acid at position 6 (D-Leu in leuprolide, D-Ser(tBu) in goserelin) stabilizes the active β-turn conformation and sterically prevents enzymatic hydrolysis, dramatically increasing receptor affinity and half-life.',
      'Incorrect: The N-terminal pyroglutamate (pGlu1) is essential for receptor activation; modifying it generally results in loss of activity or antagonism.',
      'Incorrect: Tyr5 provides essential aromatic interactions in the receptor binding pocket.',
      'Incorrect: Ser4 is preserved in active peptide agonists.',
      'Incorrect: Leuprolide is a nonapeptide ethylamide and goserelin is a modified decapeptide, not a cyclic hexapeptide.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Position 6 in native GnRH is Glycine, which is the primary site of endopeptidase cleavage. Substituting Gly6 with D-amino acids (D-Leu in leuprolide, D-Ser(tBu) in goserelin) provides enzymatic resistance and stabilizes the bioactive β-turn.',
    highYieldPearl:
      'GnRH Agonist SAR: D-amino acid at position 6 (D-Leu or D-Ser(tBu)) confers protease resistance + stabilizes the β-turn; C-terminal modification (ethylamide or aza-glycine) further prolongs half-life.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 12-14',
    structuresDisplayed: [s('leuprolide'), s('goserelin')],
  },
  {
    id: 103,
    questionNumberLabel: 'HPG Question 3',
    category: 'Clinical GnRH Flare Management',
    type: 'multiple-choice',
    questionStem:
      'A 68-year-old male with advanced metastatic prostate cancer and painful vertebral bone metastases is about to initiate leuprolide therapy. What pharmacological precaution must be taken, and why?',
    options: [
      'Co-administer an androgen receptor antagonist (e.g., bicalutamide) for several weeks prior to and during initiation to prevent symptomatic "tumor flare".',
      'Co-administer high-dose fludrocortisone to prevent fatal mineralocorticoid wasting.',
      'Administer high-dose potassium iodide to block thyroid hormone surges.',
      'Pre-treat with desmopressin to avoid acute central diabetes insipidus.',
      'Leuprolide requires no precautions because it causes an immediate drop in testosterone.',
    ],
    correctIndex: 0,
    correctAnswer:
      'Co-administer an androgen receptor antagonist (e.g., bicalutamide) for several weeks prior to and during initiation to prevent symptomatic "tumor flare".',
    optionExplanations: [
      'CORRECT: During the first 1-2 weeks of GnRH agonist therapy, LH and testosterone surge above baseline (tumor flare). In patients with vertebral metastases, this flare can cause spinal cord compression, paralysis, severe bone pain, or bladder outlet obstruction. An antiandrogen (bicalutamide, flutamide) blocks androgen receptors until testosterone falls to castrate levels.',
      'Incorrect: Fludrocortisone is an MR agonist; mineralocorticoid wasting does not occur with GnRH agonists.',
      'Incorrect: Potassium iodide is for thyroid storm/thyroidectomy, unrelated to prostate cancer.',
      'Incorrect: Desmopressin treats diabetes insipidus, unrelated to GnRH flare.',
      'Incorrect: GnRH agonists do NOT cause an immediate drop; they cause an initial stimulatory surge.',
    ],
    explanation:
      'Direct Answer: Option A is correct. The initial surge in testosterone (tumor flare) caused by GnRH agonists can precipitate life-threatening spinal cord compression in men with bone metastases. Co-administering an antiandrogen (such as bicalutamide) for 2 to 4 weeks blocks the androgen receptor during this vulnerable window.',
    highYieldPearl:
      'Tumor Flare Prevention: GnRH agonists (leuprolide, goserelin) require antiandrogen co-administration (bicalutamide) to prevent vertebral collapse and spinal cord compression. GnRH antagonists (degarelix, relugolix) do NOT cause flare and do not require antiandrogen lead-in.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 14-16',
    structuresDisplayed: [s('leuprolide'), s('bicalutamide')],
  },
  {
    id: 104,
    questionNumberLabel: 'HPG Question 4',
    category: 'GnRH Antagonists vs Agonists',
    type: 'multiple-choice',
    questionStem:
      'Which of the following clinical and pharmacological features distinguishes the GnRH antagonist Degarelix from the GnRH agonist Leuprolide?',
    options: [
      'Degarelix produces immediate suppression of testosterone within 24-48 hours without causing a testosterone flare.',
      'Degarelix requires 4 weeks of continuous daily injections before testosterone reaches castrate levels.',
      'Degarelix causes severe gynecomastia due to its high affinity for estrogen receptors.',
      'Degarelix is an orally bioavailable small molecule that does not require subcutaneous injection.',
      'Degarelix acts as a suicide substrate that irreversibly alkylates pituitary GnRH receptors.',
    ],
    correctIndex: 0,
    correctAnswer:
      'Degarelix produces immediate suppression of testosterone within 24-48 hours without causing a testosterone flare.',
    optionExplanations: [
      'CORRECT: Degarelix is a synthetic decapeptide competitive antagonist of pituitary GnRH receptors. Because it blocks the receptor directly without activating it, LH, FSH, and testosterone drop immediately (<24-48 hours) with zero surge/flare.',
      'Incorrect: Degarelix suppresses testosterone rapidly within 24-48 hours; leuprolide requires 2-4 weeks.',
      'Incorrect: Degarelix does not bind estrogen receptors.',
      'Incorrect: Degarelix is a decapeptide administered via subcutaneous depot injection; relugolix and elagolix are the oral nonpeptide antagonists.',
      'Incorrect: Degarelix is a competitive, reversible antagonist, not a covalent suicide inactivator.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Degarelix competitively blocks pituitary GnRH receptors immediately, achieving castrate levels of testosterone within 1-2 days without the initial flare seen with agonists like leuprolide.',
    highYieldPearl:
      'Degarelix Advantage: Immediate competitive suppression of testosterone without hormonal flare; no antiandrogen pre-treatment required.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 15-18',
    structuresDisplayed: [s('degarelix'), s('leuprolide')],
  },
  {
    id: 105,
    questionNumberLabel: 'HPG Question 5',
    category: 'Oral Nonpeptide GnRH Antagonists',
    type: 'multiple-choice',
    questionStem:
      'Which statement accurately describes the pharmacodynamics and clinical utility of Elagolix (Orilissa)?',
    options: [
      'It is an oral nonpeptide GnRH antagonist that produces dose-dependent suppression of estradiol for managing endometriosis pain.',
      'It is an injectable peptide superagonist that requires monthly intramuscular depot administration.',
      'It irreversibly inhibits aromatase (CYP19A1) in peripheral adipose tissues.',
      'It causes permanent, irreversible chemical castration that cannot be reversed upon drug cessation.',
      'It stimulates pituitary LH release to induce ovulation in polycystic ovary syndrome.',
    ],
    correctIndex: 0,
    correctAnswer:
      'It is an oral nonpeptide GnRH antagonist that produces dose-dependent suppression of estradiol for managing endometriosis pain.',
    optionExplanations: [
      'CORRECT: Elagolix is an orally active, nonpeptide competitive GnRH receptor antagonist. It permits titratable, dose-dependent suppression of LH, FSH, and ovarian estradiol production, allowing symptom relief in endometriosis while titrating to minimize bone mineral density loss.',
      'Incorrect: Elagolix is an oral nonpeptide small molecule, not an injectable peptide.',
      'Incorrect: Elagolix targets the pituitary GnRH receptor GPCR, not aromatase.',
      'Incorrect: Suppression is rapidly reversible upon discontinuation, with normal ovarian function resuming within weeks.',
      'Incorrect: Elagolix inhibits LH/FSH secretion, preventing ovulation rather than inducing it.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Elagolix is an oral nonpeptide competitive antagonist of the GnRH receptor. It provides adjustable, dose-dependent suppression of estrogen production to alleviate endometriosis pain while avoiding the complete bone density loss of full castrate suppression.',
    highYieldPearl:
      'Elagolix: Oral nonpeptide GnRH antagonist. Dose-dependent estrogen suppression for endometriosis; faster recovery than peptide depots.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 17-19',
    structuresDisplayed: [s('elagolix'), s('relugolix')],
  },
  {
    id: 106,
    questionNumberLabel: 'HPG Question 6',
    category: 'Neurohypophyseal Nonapeptides',
    type: 'multiple-choice',
    questionStem:
      'In the structure of neurohypophyseal nonapeptides, what is the critical structural difference between Oxytocin and Arginine Vasopressin (AVP) that dictates their receptor selectivity?',
    options: [
      'Oxytocin contains Ile at position 3 and Leu at position 8; Vasopressin contains Phe at position 3 and Arg at position 8.',
      'Oxytocin lacks a disulfide bridge, whereas Vasopressin contains two internal disulfide bridges.',
      'Oxytocin contains basic Arg at position 8, which prevents it from binding vascular receptors.',
      'Vasopressin contains an open linear chain of 12 amino acids, whereas Oxytocin is a cyclic heptapeptide.',
      'Vasopressin contains a D-amino acid at position 6 that completely blocks water reabsorption.',
    ],
    correctIndex: 0,
    correctAnswer:
      'Oxytocin contains Ile at position 3 and Leu at position 8; Vasopressin contains Phe at position 3 and Arg at position 8.',
    optionExplanations: [
      'CORRECT: Both are cyclic nonapeptides with a Cys1-Cys6 disulfide bond. Position 3: Ile in oxytocin gives uterotonic activity, while Phe in vasopressin enhances pressor/antidiuretic activity. Position 8: neutral Leu in oxytocin prevents interaction with the basic pocket of V1a/V2 receptors; basic Arg in AVP is mandatory for high-affinity V1a vasoconstriction and V2 antidiuresis.',
      'Incorrect: Both hormones possess exactly one internal Cys1-Cys6 disulfide bridge.',
      'Incorrect: Vasopressin contains basic Arg8, not oxytocin.',
      'Incorrect: Both are cyclic nonapeptides (9 amino acids).',
      'Incorrect: Native vasopressin contains natural L-amino acids; D-Arg8 is an engineered synthetic modification found in desmopressin.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Oxytocin has Ile3 and Leu8 (neutral side chain). Vasopressin has Phe3 and Arg8 (strongly basic guanidino side chain). The basic Arg8 is the crucial pharmacophore element enabling high-affinity binding to V1a and V2 receptors.',
    highYieldPearl:
      'Positions 3 & 8 Dictate Nonapeptide Selectivity: Oxytocin = Ile3, Leu8 (uterus). Vasopressin = Phe3, Arg8 (vasculature V1a, collecting duct V2).',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 20-24',
    structuresDisplayed: [s('oxytocin'), s('arginine_vasopressin')],
  },
  {
    id: 107,
    questionNumberLabel: 'HPG Question 7',
    category: 'Desmopressin SAR',
    type: 'multiple-choice',
    questionStem:
      'Desmopressin (dDAVP) is engineered from native vasopressin by two specific modifications: deamination of Cys1 and replacement of L-Arg8 with D-Arg8. What is the pharmacological consequence of these modifications?',
    options: [
      'Dramatic enhancement of V2 antidiuretic selectivity (~2000-fold vs V1a pressor activity) and increased resistance to aminopeptidases, prolonging duration.',
      'Complete loss of antidiuretic activity with selective amplification of V1a vasoconstriction.',
      'Rapid degradation by gastric acid, preventing oral or sublingual administration.',
      'Irreversible blockade of renal aquaporin-2 water channels, producing massive aquaresis.',
      'Selective stimulation of uterine smooth muscle contractions during early pregnancy.',
    ],
    correctIndex: 0,
    correctAnswer:
      'Dramatic enhancement of V2 antidiuretic selectivity (~2000-fold vs V1a pressor activity) and increased resistance to aminopeptidases, prolonging duration.',
    optionExplanations: [
      'CORRECT: 1) 1-Deamination removes the N-terminal amino group, protecting against aminopeptidase degradation and increasing antidiuretic potency ~3-4x. 2) Replacing L-Arg8 with D-Arg8 virtually eliminates V1a-mediated vasoconstriction (~2000-fold lower pressor ratio), producing a clean, selective V2 agonist with prolonged half-life.',
      'Incorrect: It eliminates pressor activity and amplifies antidiuretic activity.',
      'Incorrect: Desmopressin is commercially formulated as oral tablets and sublingual melts with good stability.',
      'Incorrect: It is a V2 AGONIST that inserts aquaporin-2 channels, preventing water excretion.',
      'Incorrect: Uterine contraction is mediated by oxytocin receptors.',
    ],
    explanation:
      'Direct Answer: Option A is correct. The dual modifications in dDAVP (1-deamination + D-Arg8 substitution) achieve two vital pharmacological goals: 1) resistance to enzymatic degradation (longer duration) and 2) >2000:1 selectivity for V2 antidiuresis over V1a pressor activity, avoiding unwanted hypertensive vasoconstriction.',
    highYieldPearl:
      'Desmopressin (dDAVP) SAR: 1-Deamino = enzymatic stability & enhanced antidiuresis. D-Arg8 = abolishes V1a pressor vasoconstriction. Result: Pure, safe V2 antidiuretic/hemostatic agent.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 24-27',
    structuresDisplayed: [s('desmopressin'), s('arginine_vasopressin')],
  },
  {
    id: 108,
    questionNumberLabel: 'HPG Question 8',
    category: 'Vasopressin Antagonists (Vaptans)',
    type: 'multiple-choice',
    questionStem:
      'What is the primary mechanism of action of Tolvaptan in the treatment of euvolemic and hypervolemic hyponatremia?',
    options: [
      'Selective competitive antagonism of basolateral V2 receptors in renal collecting ducts, preventing aquaporin-2 translocation and inducing pure aquaresis.',
      'Inhibition of the Na+/K+/2Cl- cotransporter in the thick ascending limb of Henle.',
      'Direct stimulation of aldosterone synthesis in the adrenal zona glomerulosa.',
      'Blockade of the epithelial sodium channel (ENaC) in cortical collecting ducts.',
      'Stimulation of central thirst osmoreceptors to suppress fluid intake.',
    ],
    correctIndex: 0,
    correctAnswer:
      'Selective competitive antagonism of basolateral V2 receptors in renal collecting ducts, preventing aquaporin-2 translocation and inducing pure aquaresis.',
    optionExplanations: [
      'CORRECT: Tolvaptan competitively blocks vasopressin from binding basolateral V2 receptors, preventing adenylate cyclase activation and blocking intracellular cAMP-PKA signaling. Consequently, aquaporin-2 water channels are not inserted into the apical membrane, resulting in aquaresis (excretion of solute-free water) and elevating serum sodium.',
      'Incorrect: NKCC2 inhibition is the mechanism of loop diuretics (furosemide).',
      'Incorrect: Tolvaptan does not stimulate aldosterone.',
      'Incorrect: ENaC blockade is the mechanism of amiloride and triamterene.',
      'Incorrect: Tolvaptan does not suppress thirst; patients typically experience intense thirst.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Tolvaptan is an oral selective V2 receptor antagonist that prevents aquaporin-2 water channel apical insertion in the renal collecting duct, producing pure water diuresis (aquaresis) without significant loss of electrolytes.',
    highYieldPearl:
      'Tolvaptan Mechanism: V2 Receptor Blocker -> ↓ cAMP -> No Aquaporin-2 insertion -> Pure water excretion (Aquaresis) -> ↑ Serum Na+.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 28-30',
    structuresDisplayed: [s('tolvaptan'), s('conivaptan')],
  },
  {
    id: 109,
    questionNumberLabel: 'HPG Question 9',
    category: 'Estrogen SAR & 17α-Ethinyl Group',
    type: 'multiple-choice',
    questionStem:
      'Ethinyl estradiol (EE) is the estrogenic component in nearly all combined oral contraceptives. Why is ethinyl estradiol orally active whereas natural 17β-estradiol has negligible oral bioavailability?',
    options: [
      'The 17α-ethinyl (-C≡CH) group sterically hinders 17β-hydroxysteroid dehydrogenase (17β-HSD), preventing rapid first-pass oxidative conversion to weak estrone.',
      'The 17α-ethinyl group converts the steroid into a water-soluble quaternary ammonium salt.',
      'The ethinyl group eliminates binding to the estrogen receptor, acting entirely through progesterone receptors.',
      'The ethinyl group undergoes spontaneous non-enzymatic decarboxylation in gastric acid.',
      'The 17α-ethinyl group permanently alkylates hepatic CYP3A4, shutting down all steroid degradation.',
    ],
    correctIndex: 0,
    correctAnswer:
      'The 17α-ethinyl (-C≡CH) group sterically hinders 17β-hydroxysteroid dehydrogenase (17β-HSD), preventing rapid first-pass oxidative conversion to weak estrone.',
    optionExplanations: [
      'CORRECT: Natural 17β-estradiol undergoes extensive (>95%) first-pass hepatic metabolism via 17β-HSD oxidation of the 17β-OH to a 17-ketone (estrone, which has ~10% potency). Adding a linear, non-polar 17α-ethinyl (-C≡CH) group sterically shields the 17β-OH from 17β-HSD oxidation, increasing oral bioavailability to ~45% and extending its half-life to 13-27 hours.',
      'Incorrect: An ethinyl group is an alkyne hydrocarbon, not a quaternary nitrogen salt.',
      'Incorrect: Ethinyl estradiol binds ERα and ERβ with high affinity.',
      'Incorrect: The ethinyl group is stable in gastric acid and does not contain a carboxylic acid to decarboxylate.',
      'Incorrect: EE is a substrate for CYP3A4 (2-hydroxylation), not an irreversible alkylating suicide agent.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Natural estradiol is inactivated on first pass by 17β-HSD oxidizing the 17β-hydroxyl to estrone. The 17α-ethinyl group provides steric hindrance around C17, preventing 17β-HSD oxidation and granting robust oral bioavailability.',
    highYieldPearl:
      '17α-Ethinyl SAR Rule: Placing a 17α-ethinyl (-C≡CH) or 17α-alkyl group on steroid hormones (estrogens, androgens, progestins) sterically blocks 17β-HSD oxidation, converting parenterally restricted steroids into orally active drugs.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 34-37',
    structuresDisplayed: [s('ethinyl_estradiol'), s('estradiol'), s('estrone')],
  },
  {
    id: 110,
    questionNumberLabel: 'HPG Question 10',
    category: 'Mestranol Bioactivation',
    type: 'multiple-choice',
    questionStem:
      'Mestranol was widely used in early oral contraceptives. How is mestranol bioactivated in the human body, and what is its active metabolite?',
    options: [
      'It undergoes hepatic CYP-mediated oxidative O-demethylation at the 3-position to generate free 3-hydroxy ethinyl estradiol.',
      'It is hydrolyzed by intestinal alkaline phosphatase to estrone-3-sulfate.',
      'It undergoes spontaneous esterase hydrolysis at C17 to release estradiol.',
      'It is reduced by 5α-reductase in target tissues into dihydrotestosterone.',
      'It is converted by aromatase from a non-aromatic steroid into estradiol.',
    ],
    correctIndex: 0,
    correctAnswer:
      'It undergoes hepatic CYP-mediated oxidative O-demethylation at the 3-position to generate free 3-hydroxy ethinyl estradiol.',
    optionExplanations: [
      'CORRECT: Mestranol is the 3-methyl ether of ethinyl estradiol. A free phenolic 3-OH group is mandatory for hydrogen bonding in the estrogen receptor ligand-binding domain; the 3-methoxy ether cannot bind ER directly. Hepatic CYP enzymes (primarily CYP2C9 and CYP3A4) oxidatively O-demethylate mestranol to form active ethinyl estradiol.',
      'Incorrect: Mestranol is an ether, not a phosphate or sulfate ester.',
      'Incorrect: The 3-methyl ether is an ether bond, not an ester; esterases cannot cleave ethers.',
      'Incorrect: 5α-reductase acts on Δ4-3-ketosteroids (testosterone), not phenolic aromatic estrogens.',
      'Incorrect: Mestranol already has a fully aromatized A-ring.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Mestranol is an inactive prodrug bearing a 3-methoxy ether (-OCH3). It requires hepatic CYP-mediated oxidative O-demethylation to liberate the free phenolic 3-OH group of active ethinyl estradiol.',
    highYieldPearl:
      'Mestranol Prodrug: 3-Methyl ether of ethinyl estradiol. Must be O-demethylated by liver CYPs to EE. 50 mcg mestranol ≈ 35 mcg ethinyl estradiol.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 38-40',
    structuresDisplayed: [s('mestranol'), s('ethinyl_estradiol')],
  },
  {
    id: 111,
    questionNumberLabel: 'HPG Question 11',
    category: 'Diethylstilbestrol (DES) Pharmacophore',
    type: 'multiple-choice',
    questionStem:
      'Diethylstilbestrol (DES) is a nonsteroidal estrogen with potency exceeding natural estradiol. What stereochemical feature is essential for its high estrogenic activity?',
    options: [
      'The trans-isomer configuration, which positions the two phenolic hydroxyl groups ~12 Å apart to perfectly mimic estradiol.',
      'The cis-isomer configuration, which places the two ethyl groups on opposite sides of the core.',
      'A chiral center at carbon-17 that locks the steroid into a β-conformation.',
      'An intramolecular disulfide bond that holds the two aromatic rings in a parallel plane.',
      'A quaternary ammonium group that binds the polyanionic backbone of the estrogen receptor.',
    ],
    correctIndex: 0,
    correctAnswer:
      'The trans-isomer configuration, which positions the two phenolic hydroxyl groups ~12 Å apart to perfectly mimic estradiol.',
    optionExplanations: [
      'CORRECT: In the trans-isomer (trans-DES), the two ethyl groups project outward, enforcing an extended coplanar orientation where the two phenolic hydroxyl groups are separated by ~12.1 Å. This spatial distance and planar geometry perfectly match the 3-OH to 17β-OH distance of estradiol. In contrast, the cis-isomer forces the aromatic rings to twist out of plane, reducing potency by >90%.',
      'Incorrect: The cis-isomer has ~1/14th the activity of the trans-isomer due to steric clash between the rings.',
      'Incorrect: DES is an achiral nonsteroidal diphenylethylene; it lacks a steroid C17 carbon.',
      'Incorrect: DES contains no sulfur or disulfide bonds.',
      'Incorrect: DES is a non-basic diphenolic small molecule.',
    ],
    explanation:
      'Direct Answer: Option A is correct. The trans-configuration of Diethylstilbestrol (DES) orientates the dual phenolic hydroxyl groups ~12 Å apart, matching the pharmacophoric distance between the 3-OH and 17β-OH of estradiol. The cis-isomer is sterically distorted and has negligible activity.',
    highYieldPearl:
      'DES SAR: trans-DES = Highly potent estrogen (~12 Å distance between phenolic OH groups). cis-DES = Inactive/weak. DES is a historic teratogen linked to clear cell vaginal adenocarcinoma in daughters exposed in utero.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 41-43',
    structuresDisplayed: [s('diethylstilbestrol'), s('estradiol')],
  },
  {
    id: 112,
    questionNumberLabel: 'HPG Question 12',
    category: 'Progestin Generations & Drospirenone',
    type: 'multiple-choice',
    questionStem:
      'Drospirenone is a 4th Generation progestin with unique pharmacological actions distinct from 1st and 2nd generation progestins. What structural origin and clinical property distinguish drospirenone?',
    options: [
      'It is derived from spironolactone and possesses anti-mineralocorticoid (anti-aldosterone) and anti-androgenic activity, reducing bloating and acne.',
      'It is derived from testosterone and has the highest androgenic potency of all commercial progestins.',
      'It is an inactive oxime prodrug that requires bioactivation by intestinal esterases.',
      'It contains a 13β-ethyl gonane core that exclusively activates glucocorticoid receptors.',
      'It stimulates renal sodium retention, making it the drug of choice for Addison disease.',
    ],
    correctIndex: 0,
    correctAnswer:
      'It is derived from spironolactone and possesses anti-mineralocorticoid (anti-aldosterone) and anti-androgenic activity, reducing bloating and acne.',
    optionExplanations: [
      'CORRECT: Unlike estranes and gonanes derived from testosterone, drospirenone is an analog of spironolactone (bearing a 17-spirolactone core and two cyclopropyl rings). It acts as a potent PR agonist, while simultaneously antagonizing the mineralocorticoid receptor (blocking aldosterone-mediated water retention) and antagonizing the androgen receptor (reducing sebum and acne). Serum potassium must be monitored if combined with K+-sparing drugs.',
      'Incorrect: Drospirenone has ANTI-androgenic activity, not high androgenic potency.',
      'Incorrect: Drospirenone is an active drug, not an oxime prodrug (norgestimate is the oxime prodrug).',
      'Incorrect: It is a spirolactone derivative, not a 13-ethyl gonane.',
      'Incorrect: It BLOCKS aldosterone receptors, promoting natriuresis rather than sodium retention.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Drospirenone is derived from spironolactone. It combines progestational contraceptive efficacy with anti-mineralocorticoid (combats fluid retention/weight gain) and anti-androgenic properties (clears acne/hirsutism).',
    highYieldPearl:
      'Drospirenone (4th Gen): Spironolactone analog. PR agonist + MR antagonist (anti-aldosterone, no bloating) + AR antagonist (anti-androgen, clears acne). Caution: Risk of hyperkalemia (monitor K+ with ACEi/ARBs/spironolactone).',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 50-53',
    structuresDisplayed: [s('drospirenone'), s('spironolactone')],
  },
  {
    id: 113,
    questionNumberLabel: 'HPG Question 13',
    category: 'Mifepristone vs Ulipristal SAR',
    type: 'multiple-choice',
    questionStem:
      'Both Mifepristone and Ulipristal Acetate feature a bulky 11β-(4-dimethylaminophenyl) substituent on a 19-norsteroid core. What is the mechanistic function of this bulky 11β-group?',
    options: [
      'It sterically prevents the closing of Helix 12 over the ligand-binding pocket, halting recruitment of transcriptional coactivators and locking the receptor in an antagonist state.',
      'It forms a covalent disulfide bond with the catalytic cysteine of the progesterone receptor.',
      'It allows the molecule to be completely broken down by gastric acid within 30 seconds.',
      'It drives high-affinity binding to thyroid hormone receptors, stimulating metabolic rate.',
      'It converts the steroid into an irreversible suicide substrate of aromatase.',
    ],
    correctIndex: 0,
    correctAnswer:
      'It sterically prevents the closing of Helix 12 over the ligand-binding pocket, halting recruitment of transcriptional coactivators and locking the receptor in an antagonist state.',
    optionExplanations: [
      'CORRECT: In steroid nuclear receptors, agonist binding allows Helix 12 to fold over the ligand-binding cavity like a lid, forming the AF-2 surface that recruits coactivators. The bulky 11β-aryl group protrudes directly into the path of Helix 12, physically obstructing its closure and recruiting corepressors instead, converting the steroid into an antagonist.',
      'Incorrect: The interaction is non-covalent; there is no covalent disulfide bond.',
      'Incorrect: Both drugs are orally stable and well-absorbed.',
      'Incorrect: They target PR and GR, not thyroid hormone receptors.',
      'Incorrect: Aromatase suicide inhibition is the mechanism of exemestane.',
    ],
    explanation:
      'Direct Answer: Option A is correct. The bulky 11β-(4-dimethylaminophenyl) substituent projects out of the hormone-binding pocket, physically preventing Helix 12 from adopting the active agonist conformation required for coactivator recruitment, thereby conferring receptor antagonism.',
    highYieldPearl:
      'Helix 12 Antagonist Switch: Bulky 11β-aryl substituents (Mifepristone, Ulipristal) or bulky 7α-alkyl chains (Fulvestrant) sterically block Helix 12 folding, turning steroid receptor agonists into potent antagonists.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 54-58',
    structuresDisplayed: [s('mifepristone'), s('ulipristal_acetate')],
  },
  {
    id: 114,
    questionNumberLabel: 'HPG Question 14',
    category: 'Androgen SAR: DHT Potency',
    type: 'multiple-choice',
    questionStem:
      'Why is Dihydrotestosterone (DHT) significantly more potent than Testosterone at the human androgen receptor (AR)?',
    options: [
      'Reduction of the Δ4-double bond introduces a 5α-hydrogen that locks the A/B rings into a rigid trans-coplanar conformation, maximizing hydrophobic contacts and slowing receptor dissociation.',
      'DHT is converted into estradiol at a rate 10 times higher than testosterone.',
      'DHT contains two additional methyl groups at carbons 1 and 2 that form covalent bonds with AR.',
      'DHT possesses an open B-ring that allows it to freely rotate inside the nuclear membrane.',
      'DHT cannot enter the cell and acts exclusively on cell-surface tyrosine kinase receptors.',
    ],
    correctIndex: 0,
    correctAnswer:
      'Reduction of the Δ4-double bond introduces a 5α-hydrogen that locks the A/B rings into a rigid trans-coplanar conformation, maximizing hydrophobic contacts and slowing receptor dissociation.',
    optionExplanations: [
      'CORRECT: Testosterone has a planar Δ4-3-one system. 5α-Reductase stereospecifically adds hydrogen to create 5α-DHT, locking the A and B rings into a rigid trans-fused geometry. This extends the steroid core into a flat planar structure that fits the AR ligand-binding pocket with 2-3x higher affinity and ~10x slower dissociation rate than testosterone. Furthermore, DHT cannot be aromatized to estrogen.',
      'Incorrect: DHT CANNOT be aromatized to estradiol because aromatase requires a Δ4 double bond and a C19 methyl to initiate A-ring aromatization.',
      'Incorrect: DHT has the same carbon count as testosterone; it has no extra methyls and does not form covalent bonds.',
      'Incorrect: The steroid rings remain closed.',
      'Incorrect: DHT is a classic lipophilic steroid that crosses the cell membrane to bind the cytoplasmic/nuclear androgen receptor.',
    ],
    explanation:
      'Direct Answer: Option A is correct. 5α-reduction locks the A/B ring junction into a trans-fused conformation, creating a flat, rigid steroid skeleton that maximizes van der Waals interactions in the AR pocket, resulting in higher affinity and slower dissociation compared to testosterone.',
    highYieldPearl:
      'DHT vs Testosterone: DHT is 5α-reduced (trans A/B fusion), binds AR with 2-3x higher affinity, dissociates 10x slower, and CANNOT be aromatized into estrogen.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 61-64',
    structuresDisplayed: [s('dihydrotestosterone'), s('testosterone')],
  },
  {
    id: 115,
    questionNumberLabel: 'HPG Question 15',
    category: '5α-Reductase Inhibitors (Finasteride vs Dutasteride)',
    type: 'multiple-choice',
    questionStem:
      'Regarding the 5α-reductase inhibitors Finasteride and Dutasteride, which statement is CORRECT?',
    options: [
      'Finasteride selectively inhibits Type II 5α-reductase, whereas Dutasteride is a dual inhibitor of both Type I and Type II isozymes.',
      'Finasteride is an irreversible aromatase inactivator that eliminates circulating estradiol.',
      'Dutasteride acts exclusively on the androgen receptor as a competitive antagonist.',
      'Both drugs stimulate hair growth by massively increasing circulating DHT concentrations.',
      'Finasteride has a much longer terminal elimination half-life (~5 weeks) than Dutasteride (~6 hours).',
    ],
    correctIndex: 0,
    correctAnswer:
      'Finasteride selectively inhibits Type II 5α-reductase, whereas Dutasteride is a dual inhibitor of both Type I and Type II isozymes.',
    optionExplanations: [
      'CORRECT: Finasteride is a 4-azasteroid that selectively inhibits the Type II isozyme of 5α-reductase (predominant in prostate and hair follicles), reducing serum DHT by ~70%. Dutasteride possesses a bulky trifluoromethylphenyl group that enables potent inhibition of BOTH Type I (liver, skin) and Type II isozymes, suppressing serum DHT by >90%.',
      'Incorrect: Finasteride inhibits 5α-reductase, not aromatase.',
      'Incorrect: Dutasteride is a 5α-reductase enzyme inhibitor, not a direct AR receptor antagonist.',
      'Incorrect: They promote hair growth and shrink the prostate by LOWERING DHT levels.',
      'Incorrect: Finasteride has a short half-life (~6-8 hours), whereas Dutasteride has an exceptionally long half-life (~5 weeks).',
    ],
    explanation:
      'Direct Answer: Option A is correct. Finasteride is selective for Type II 5α-reductase (~70% DHT suppression; t½ ~6-8 hr). Dutasteride inhibits both Type I and Type II 5α-reductases (>90% DHT suppression; t½ ~5 weeks).',
    highYieldPearl:
      '5α-Reductase Inhibitors: Finasteride = Type II selective (t½ ~6-8 hr, BPH & male pattern baldness). Dutasteride = Dual Type I & II inhibitor (t½ ~5 weeks, >90% DHT suppression).',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 68-71',
    structuresDisplayed: [s('finasteride')],
  },
  {
    id: 116,
    questionNumberLabel: 'HPG Question 16',
    category: 'Nonsteroidal Antiandrogens (NSAAs)',
    type: 'multiple-choice',
    questionStem:
      'Enzalutamide (Xtandi) is a 2nd Generation nonsteroidal antiandrogen that overcomes resistance mechanisms associated with 1st generation agents like bicalutamide. What triple mechanism accounts for its superior efficacy?',
    options: [
      'It competitively inhibits androgen binding, blocks AR nuclear translocation, and inhibits AR association with chromosomal DNA.',
      'It destroys the testes, adrenal glands, and pituitary gland via targeted radionuclide delivery.',
      'It stimulates aromatase to rapidly convert all intracellular testosterone into estradiol.',
      'It acts as an androgen receptor agonist that induces rapid receptor exhaustion and apoptosis.',
      'It inhibits 11β-hydroxylase and promotes severe mineralocorticoid hypertension.',
    ],
    correctIndex: 0,
    correctAnswer:
      'It competitively inhibits androgen binding, blocks AR nuclear translocation, and inhibits AR association with chromosomal DNA.',
    optionExplanations: [
      'CORRECT: Unlike bicalutamide (which only blocks ligand binding and can switch to an agonist in mutated/overexpressed AR), Enzalutamide exerts a 3-fold blockade: 1) high-affinity competitive binding to AR (5-8x affinity of bicalutamide), 2) inhibition of AR translocation from cytoplasm into the nucleus, and 3) impairment of AR binding to androgen response elements (AREs) on DNA.',
      'Incorrect: Enzalutamide is an oral small-molecule thiohydantoin, not a radiopharmaceutical.',
      'Incorrect: It does not affect aromatase.',
      'Incorrect: Enzalutamide has ZERO agonist activity; it does not switch to an agonist.',
      'Incorrect: It does not inhibit 11β-hydroxylase.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Enzalutamide is a 2nd generation NSAA with a thiohydantoin core that blocks androgen binding, prevents nuclear translocation of the ligand-receptor complex, and inhibits recruitment of AR to chromosomal DNA.',
    highYieldPearl:
      'Enzalutamide Triple Action: 1) Competitively blocks AR binding, 2) Prevents AR nuclear translocation, 3) Prevents DNA binding. Does not switch to an agonist under AR overexpression.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 73-77',
    structuresDisplayed: [s('enzalutamide'), s('bicalutamide')],
  },
  {
    id: 117,
    questionNumberLabel: 'HPG Question 17',
    category: 'CYP17A1 Inhibitors: Abiraterone',
    type: 'multiple-choice',
    questionStem:
      'Abiraterone acetate (Zytiga) is co-prescribed with Prednisone in the treatment of metastatic castration-resistant prostate cancer. Why is prednisone co-administration mandatory?',
    options: [
      'Inhibiting CYP17A1 blocks cortisol synthesis, leading to compensatory ACTH hypersecretion that drives excessive mineralocorticoid accumulation (hypokalemia, hypertension, edema).',
      'Prednisone is required to enzymatically cleave the acetate prodrug into active abiraterone in the bloodstream.',
      'Prednisone blocks the visual hallucinations and seizures caused by abiraterone.',
      'Prednisone is an androgen receptor agonist that prevents testicular atrophy.',
      'Prednisone prevents abiraterone from causing fatal lactic acidosis.',
    ],
    correctIndex: 0,
    correctAnswer:
      'Inhibiting CYP17A1 blocks cortisol synthesis, leading to compensatory ACTH hypersecretion that drives excessive mineralocorticoid accumulation (hypokalemia, hypertension, edema).',
    optionExplanations: [
      'CORRECT: CYP17A1 exhibits both 17α-hydroxylase and 17,20-lyase activities. Blocking 17α-hydroxylase shuts down cortisol biosynthesis. The lack of cortisol negative feedback triggers massive pituitary ACTH release. ACTH overstimulates the upstream mineralocorticoid pathway (zona glomerulosa/fasciculata), producing toxic accumulations of deoxycorticosterone (DOC) and corticosterone, resulting in severe hypokalemia, hypertension, and fluid retention. Prednisone replaces cortisol, suppressing ACTH.',
      'Incorrect: Serum esterases hydrolyze abiraterone acetate rapidly and independently of prednisone.',
      'Incorrect: Seizures are an adverse effect of enzalutamide (GABA-A antagonism), not abiraterone.',
      'Incorrect: Prednisone is a glucocorticoid, not an androgen agonist.',
      'Incorrect: Abiraterone does not cause lactic acidosis (that is metformin).',
    ],
    explanation:
      'Direct Answer: Option A is correct. Abiraterone blocks CYP17A1, eliminating cortisol synthesis. Without cortisol negative feedback, pituitary ACTH surges, driving the upstream steroid pathway into massive overproduction of mineralocorticoids (DOC), causing hypertension, fluid retention, and hypokalemia. Co-administering prednisone restores glucocorticoid feedback and suppresses ACTH.',
    highYieldPearl:
      'Why Abiraterone Needs Prednisone: CYP17A1 Block -> ↓ Cortisol -> ↑↑ ACTH -> ↑↑ Deoxycorticosterone (DOC) -> Severe Hypokalemia & Hypertension. Exogenous prednisone provides negative feedback on ACTH, curing the mineralocorticoid storm.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 78-81',
    structuresDisplayed: [s('abiraterone_acetate')],
  },
  {
    id: 118,
    questionNumberLabel: 'HPG Question 18',
    category: 'Aromatase Inhibitors: Type I vs Type II',
    type: 'multiple-choice',
    questionStem:
      'Aromatase inhibitors used in postmenopausal breast cancer are categorized into Type I and Type II. Which of the following correctly pairs the drug with its classification and biochemical mechanism?',
    options: [
      'Exemestane is a Type I steroidal suicide inhibitor (irreversible covalent inactivator), whereas Letrozole is a Type II nonsteroidal competitive inhibitor (reversible heme iron coordination).',
      'Letrozole is a Type I steroidal suicide inhibitor, whereas Exemestane is a Type II nonsteroidal triazole.',
      'Anastrozole is a Type I steroidal prodrug requiring 17β-HSD bioactivation.',
      'Exemestane coordinates the heme iron reversibly without forming covalent adducts.',
      'Both exemestane and letrozole function by down-regulating estrogen receptors like fulvestrant.',
    ],
    correctIndex: 0,
    correctAnswer:
      'Exemestane is a Type I steroidal suicide inhibitor (irreversible covalent inactivator), whereas Letrozole is a Type II nonsteroidal competitive inhibitor (reversible heme iron coordination).',
    optionExplanations: [
      'CORRECT: Exemestane (Aromasin) is a steroidal androstenedione analog (6-methylidene-androsta-1,4-diene-3,17-dione) classified as a Type I suicide substrate; aromatase catalytic processing creates a reactive intermediate that permanently covalently alkylates the active site. Letrozole and Anastrozole are Type II nonsteroidal triazole derivatives; their unhindered triazole nitrogen coordinates reversibly to the Fe2+ atom of the aromatase cytochrome P450 heme group.',
      'Incorrect: Reverses the classifications of exemestane and letrozole.',
      'Incorrect: Anastrozole is a Type II nonsteroidal triazole, not a steroidal prodrug.',
      'Incorrect: Exemestane acts via irreversible covalent modification (suicide inhibition).',
      'Incorrect: Aromatase inhibitors block estrogen synthesis; fulvestrant is the SERD that degrades the receptor.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Exemestane is a Type I steroidal irreversible suicide substrate of aromatase. Letrozole and Anastrozole are Type II nonsteroidal reversible triazole inhibitors whose nitrogen lone pair coordinates directly with the catalytic heme iron of CYP19A1.',
    highYieldPearl:
      'Aromatase Inhibitor Classification: Type I = Exemestane (Steroidal suicide inactivator, permanent covalent bond). Type II = Letrozole & Anastrozole (Nonsteroidal triazoles, reversible heme iron coordination). Both suppress postmenopausal estrogens by >95%.',
    sourceReference: 'Lecture 12 (HPG Hormones) - Slides 82-86',
    structuresDisplayed: [s('exemestane'), s('letrozole')],
  },
];

export const exam4SubmoduleHPG: ReviewModule = {
  id: 'exam4_submodule_hpg_gonadal',
  title: 'Sub-Module 1: HPG Axis, Gonadal Hormones & Modulators',
  subtitle:
    'Comprehensive guided review for Lecture 12 covering GnRH agonists/antagonists, nonapeptides, estrogens, progestins, androgens, and endocrine oncology modulators.',
  course: 'Medicinal Chemistry (MCP II)',
  semester: 'Fall 2026',
  code: 'Exam 4 - Submodule 1',
  examId: 'exam_4',
  examTitle: 'Exam 4: Endocrine Medicinal Chemistry',
  isBuiltIn: true,
  createdAt: '2026-11-25',
  version: '1.0.0',
  sarSummaryCard: {
    title: 'HPG Axis & Gonadal Medicinal Chemistry Core Pearls',
    subtitle: 'High-yield structural rules, enzyme targets, and mechanism pearls from Lecture 12',
    matrixFilterCategory: 'Endocrine',
    pearls: [
      'GnRH Agonist Protease Shield: D-amino acid at position 6 (D-Leu in leuprolide, D-Ser(tBu) in goserelin) blocks endopeptidase cleavage and locks the bioactive β-turn.',
      'Agonist Flare vs Antagonist Block: Agonists (Leuprolide) surge LH/testosterone for 1-2 weeks (requiring bicalutamide lead-in) before desensitizing receptors. Antagonists (Degarelix, Relugolix) competitively block immediately within 24-48 hours with zero flare.',
      'Nonapeptide Selectivity: Oxytocin = Ile3, Leu8 (uterotonic). AVP = Phe3, Arg8 (vasopressor V1a & antidiuretic V2). Desmopressin = 1-deamino + 8-D-Arg (pure V2 antidiuretic, zero pressor).',
      'Vaptans (Aquaretics): Tolvaptan = Oral selective V2 antagonist (max 30 days due to hepatotoxicity). Conivaptan = IV dual V1a/V2 antagonist. Both treat hyponatremia via pure water excretion.',
      'Estrogen Oral Bioavailability: 17α-Ethinyl group (-C≡CH) sterically blocks 17β-HSD oxidation of the 17β-OH, transforming inactive oral estradiol into potent ethinyl estradiol (EE).',
      'Progestin Evolution: 1st Gen (Norethindrone) -> 2nd Gen (Levonorgestrel: potent 13-ethyl gonane, androgenic) -> 3rd Gen (Desogestrel, Norgestimate: low androgenicity) -> 4th Gen (Drospirenone: spironolactone-derived anti-mineralocorticoid + anti-androgenic).',
      'Androgen Potency Order: Dimethisterone (17α-propynyl clash = lowest) < Androstenedione (17-keto precursor) < Testosterone < 5α-DHT (trans A/B ring fusion, non-aromatizable = highest).',
      'Aromatase Inhibitors: Type I = Exemestane (Steroidal suicide substrate, covalent inactivator). Type II = Letrozole & Anastrozole (Nonsteroidal triazoles, reversible heme coordination).',
    ],
  },
  chemicalStructures: EXAM4_STRUCTURES.filter((s) =>
    [
      'goserelin',
      'leuprolide',
      'degarelix',
      'elagolix',
      'relugolix',
      'oxytocin',
      'arginine_vasopressin',
      'desmopressin',
      'tolvaptan',
      'conivaptan',
      'estradiol',
      'estrone',
      'estriol',
      'estradiol_3_sulfate',
      'ethinyl_estradiol',
      'mestranol',
      'estradiol_cypionate',
      'estropipate',
      'diethylstilbestrol',
      'norethindrone',
      'levonorgestrel',
      'desogestrel',
      'drospirenone',
      'testosterone',
      'dihydrotestosterone',
      'androstenedione',
      'dimethisterone',
      'mifepristone',
      'ulipristal_acetate',
      'finasteride',
      'bicalutamide',
      'enzalutamide',
      'abiraterone_acetate',
      'exemestane',
      'letrozole',
      'bazedoxifene',
      'ketoconazole',
      'fezolinetant',
    ].includes(s.id)
  ),
  pages: [
    {
      pageNumber: 1,
      pageTitle: 'HPG Axis, GnRH & Nonapeptides',
      title: 'GnRH Pharmacology & Posterior Pituitary Nonapeptides',
      subtitle: 'Questions 1 through 8 covering GnRH agonists/antagonists, nonpeptide vaptans, and oxytocin/vasopressin SAR.',
      sections: [
        {
          id: 'sec_sub_hpg_pt1',
          sectionTitle: 'Questions 1–8: GnRH & Nonapeptide Pharmacology',
          questions: EXAM4_HPG_QUESTIONS.slice(0, 8),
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
          ],
        },
      ],
    },
    {
      pageNumber: 2,
      pageTitle: 'Sex Steroids & Receptor Modulators',
      title: 'Estrogens, Progestins, Androgens & Antineoplastic Modulators',
      subtitle: 'Questions 9 through 18 covering Estrogen SAR, Progestin generations, SPRMs, DHT, 5α-reductase, and Aromatase Inhibitors.',
      sections: [
        {
          id: 'sec_sub_hpg_pt2',
          sectionTitle: 'Questions 9–18: Gonadal SAR & Oncology Modulators',
          questions: EXAM4_HPG_QUESTIONS.slice(8, 18),
          structures: [
            s('ethinyl_estradiol'),
            s('estradiol'),
            s('mestranol'),
            s('diethylstilbestrol'),
            s('drospirenone'),
            s('mifepristone'),
            s('ulipristal_acetate'),
            s('dihydrotestosterone'),
            s('testosterone'),
            s('finasteride'),
            s('enzalutamide'),
            s('abiraterone_acetate'),
            s('exemestane'),
            s('letrozole'),
          ],
        },
      ],
    },
  ],
};
