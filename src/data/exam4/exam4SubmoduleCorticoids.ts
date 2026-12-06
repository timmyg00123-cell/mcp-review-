// ============================================================================
// EXAM 4 SUB-MODULE 2: MINERALOCORTICOIDS & ANTAGONISTS (LECTURE 13)
// ============================================================================

import { ReviewModule, AntiplateletQuestion } from '../../types/reviewModule';
import { EXAM4_STRUCTURES, getExam4StructureById } from './exam4Structures';

const s = (id: string) => {
  const found = getExam4StructureById(id);
  if (found) return found;
  console.warn(`[Exam4 Corticoids] Structure not found: ${id}`);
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

export const EXAM4_CORTICOID_QUESTIONS: AntiplateletQuestion[] = [
  {
    id: 201,
    questionNumberLabel: 'Mineralocorticoid Question 1',
    category: 'Adrenal Zonal Architecture & Biosynthesis',
    type: 'multiple-choice',
    questionStem:
      'A medicinal chemist is mapping steroidogenesis across the adrenal cortex. Which adrenal zone exclusively expresses aldosterone synthase (CYP11B2) to synthesize mineralocorticoids, and what physiological secretagogues primarily stimulate its release?',
    options: [
      'Zona glomerulosa; stimulated predominantly by Angiotensin II and elevated serum potassium (K⁺)',
      'Zona fasciculata; stimulated predominantly by Adrenocorticotropic Hormone (ACTH) and cortisol',
      'Zona reticularis; stimulated predominantly by Dehydroepiandrosterone (DHEA) and LH',
      'Adrenal medulla; stimulated predominantly by sympathetic preganglionic acetylcholine release',
    ],
    correctIndex: 0,
    correctAnswer: 'Zona glomerulosa; stimulated predominantly by Angiotensin II and elevated serum potassium (K⁺)',
    optionExplanations: [
      'CORRECT: The outermost adrenal layer, the zona glomerulosa, uniquely contains CYP11B2 (aldosterone synthase), which catalyzes the 18-hydroxylation and 18-oxidation of corticosterone to aldosterone. Its primary physiological secretagogues are Angiotensin II (via AT₁ receptors) and hyperkalemia (direct membrane depolarization of glomerulosa cells). ACTH plays only a minor, permissive role in aldosterone secretion.',
      'Incorrect: Zona fasciculata synthesizes glucocorticoids (cortisol) via CYP17A1 and CYP11B1 under ACTH regulation.',
      'Incorrect: Zona reticularis produces adrenal androgens (DHEA/DHEA-S) via CYP17A1 17,20-lyase activity.',
      'Incorrect: Adrenal medulla is neuroendocrine chromaffin tissue synthesizing catecholamines (epinephrine, norepinephrine).',
    ],
    explanation:
      'Direct Answer: Option A is correct. The zona glomerulosa exclusively expresses CYP11B2 (aldosterone synthase) because it lacks 17α-hydroxylase (CYP17A1). Aldosterone secretion is primarily stimulated by Angiotensin II and hyperkalemia (K⁺), not ACTH.\n\nMechanism & SAR: CYP11B2 converts corticosterone to 18-hydroxycorticosterone and then oxidizes it to aldosterone at C18. Zona fasciculata expresses CYP11B1 and CYP17A1 to make cortisol.\n\nDistractor Breakdown: Glomerulosa = Mineralocorticoids; Fasciculata = Glucocorticoids; Reticularis = Androgens; Medulla = Catecholamines.',
    highYieldPearl:
      'Adrenal Zonal Rule: G-F-R ("Salt, Sugar, Sex"). Glomerulosa = Aldosterone (Ang II/K⁺). Fasciculata = Cortisol (ACTH). Reticularis = DHEA/Androgens.',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 4-7',
    structuresDisplayed: [s('aldosterone'), s('cortisol')],
  },
  {
    id: 202,
    questionNumberLabel: 'Mineralocorticoid Question 2',
    category: 'Aldosterone Structure & Hemiacetal Equilibrium',
    type: 'multiple-choice',
    questionStem:
      'Aldosterone possesses a unique functional group at carbon-18 that exists in dynamic chemical equilibrium in aqueous solution. Which statement correctly describes the predominant solution structure of aldosterone and its biological significance?',
    options: [
      'It exists predominantly as a stable C11–C18 cyclic hemiacetal, protecting the 11β-hydroxyl from spontaneous chemical oxidation',
      'It exists exclusively as a free C18-carboxylic acid, creating an irreversible electrostatic salt bridge with Arg817 of the MR',
      'It exists predominantly as an open C18-aldehyde that rapidly dimerizes into an inactive steroid polymer in plasma',
      'It undergoes spontaneous decarboxylation at C18 to yield 18-nor-corticosterone under physiological pH',
    ],
    correctIndex: 0,
    correctAnswer: 'It exists predominantly as a stable C11–C18 cyclic hemiacetal, protecting the 11β-hydroxyl from spontaneous chemical oxidation',
    optionExplanations: [
      'CORRECT: Aldosterone contains an aldehyde group at C18 and a β-hydroxyl at C11. In aqueous solution at pH 7.4, it exists in equilibrium (>90%) as an intramolecular cyclic hemiacetal formed between the 11β-hydroxyl and the 18-aldehyde. This cyclic hemiacetal protects the 11β-oxygen and sterically shields the molecule, defining its high-affinity conformation for the mineralocorticoid receptor.',
      'Incorrect: Aldosterone does not contain a carboxylic acid at C18; it is an aldehyde (formyl group).',
      'Incorrect: Only a tiny fraction exists as the free aldehyde in water, and it does not form polymers in plasma.',
      'Incorrect: Decarboxylation cannot occur because no carboxylate group exists at C18.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Aldosterone exists >90% as an intramolecular C11–C18 cyclic hemiacetal in aqueous solution.\n\nMechanism & SAR: Proximity between the C11β-hydroxyl and C18-aldehyde leads to spontaneous nucleophilic addition, forming a 5-membered cyclic hemiacetal. This prevents oxidation by 11β-HSD2.\n\nDistractor Breakdown: There is no carboxylic acid at C18. It does not polymerize or spontaneously decarboxylate.',
    highYieldPearl:
      'Aldosterone exists >90% as a C11–C18 cyclic hemiacetal, which shields its 11β-OH from enzymatic inactivation by 11β-HSD2.',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 8-9',
    structuresDisplayed: [s('aldosterone')],
  },
  {
    id: 203,
    questionNumberLabel: 'Mineralocorticoid Question 3',
    category: 'Cortisol vs Aldosterone MR Specificity',
    type: 'multiple-choice',
    questionStem:
      'Circulating cortisol concentrations are 100- to 1000-fold higher than aldosterone, yet both bind the mineralocorticoid receptor (MR) with equal high affinity (Kd ~0.5–1 nM). What enzymatic mechanism prevents cortisol from overwhelming the MR in renal principal cells?',
    options: [
      '11β-Hydroxysteroid Dehydrogenase Type 2 (11β-HSD2) rapidly metabolizes cortisol into inactive cortisone, which has low MR affinity',
      '11β-Hydroxysteroid Dehydrogenase Type 1 (11β-HSD1) oxidizes aldosterone into inactive 18-hydroxycorticosterone',
      'CYP3A4 in the apical brush border membrane hydrolyzes cortisol to 6β-hydroxycortisol before nuclear entry',
      'Renal corticosteroid-binding globulin (CBG) selectively encapsulates cortisol inside the principal cell cytoplasm',
    ],
    correctIndex: 0,
    correctAnswer: '11β-Hydroxysteroid Dehydrogenase Type 2 (11β-HSD2) rapidly metabolizes cortisol into inactive cortisone, which has low MR affinity',
    optionExplanations: [
      'CORRECT: The Mineralocorticoid Receptor (MR) in renal principal cells cannot distinguish cortisol from aldosterone. Renal selectivity is maintained by 11β-HSD2, an NAD⁺-dependent high-affinity dehydrogenase that rapidly oxidizes cortisol\'s active 11β-hydroxyl into an inactive 11-keto group (cortisone). Cortisone cannot bind the MR. Aldosterone\'s 11β-hydroxyl is masked as a C11–C18 cyclic hemiacetal, shielding it from 11β-HSD2 inactivation.',
      'Incorrect: 11β-HSD1 is primarily a reductase in liver/adipose that regenerates active cortisol from cortisone.',
      'Incorrect: CYP3A4 does not serve as the renal MR gatekeeper.',
      'Incorrect: Plasma CBG does not prevent free cortisol from diffusing into principal cells.',
    ],
    explanation:
      'Direct Answer: Option A is correct. 11β-HSD2 acts as an enzymatic gatekeeper in renal principal cells, converting active cortisol into inactive cortisone (11-keto).\n\nMechanism & SAR: Cortisol and aldosterone have identical affinity for MR (Kd ~0.5-1 nM). Because circulating cortisol is 1000-fold higher, 11β-HSD2 is essential to prevent permanent MR hyperactivation.\n\nDistractor Breakdown: 11β-HSD1 acts in the opposite direction (cortisone → cortisol). CBG only binds cortisol in blood, not inside the renal tubular cells.',
    highYieldPearl:
      '11β-HSD2 in principal cells oxidizes Cortisol (active 11β-OH) → Cortisone (inactive 11-keto), preventing cortisol from swamping the mineralocorticoid receptor.',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 10-13',
    structuresDisplayed: [s('cortisol'), s('cortisone'), s('aldosterone')],
  },
  {
    id: 204,
    questionNumberLabel: 'Mineralocorticoid Question 4',
    category: 'Endocrine Pathology & 11β-HSD2 Inhibition',
    type: 'multiple-choice',
    questionStem:
      'A patient presents with severe hypertension, hypokalemia, metabolic alkalosis, and suppressed plasma renin and aldosterone levels after consuming large amounts of traditional black licorice. What is the active chemical constituent responsible, and what is its mechanism?',
    options: [
      'Glycyrrhetinic acid; potently inhibits 11β-HSD2, allowing endogenous cortisol to inappropriately saturate and activate renal MR',
      'Quercetin; directly binds and irreversibly activates the epithelial sodium channel (ENaC)',
      'Coumarin; inhibits CYP11B2 in the adrenal cortex, triggering a compensatory surge in 11-deoxycorticosterone',
      'Sinigrin; acts as a covalent competitive agonist at the mineralocorticoid receptor ligand-binding domain',
    ],
    correctIndex: 0,
    correctAnswer: 'Glycyrrhetinic acid; potently inhibits 11β-HSD2, allowing endogenous cortisol to inappropriately saturate and activate renal MR',
    optionExplanations: [
      'CORRECT: Black licorice contains glycyrrhizin, which is hydrolyzed in vivo to glycyrrhetinic acid. Glycyrrhetinic acid potently and reversibly inhibits 11β-HSD2. Without 11β-HSD2 activity, cortisol cannot be converted to cortisone in the kidney; cortisol saturates renal MR, causing pseudohyperaldosteronism (Apparent Mineralocorticoid Excess): hypertension, severe Na⁺ retention, hypokalemia, and feedback suppression of renin and aldosterone.',
      'Incorrect: Quercetin does not irreversibly activate ENaC.',
      'Incorrect: Coumarin is an anticoagulant/aroma constituent, not an aldosterone synthase blocker.',
      'Incorrect: Sinigrin is an unrelated glucosinolate from mustard seeds.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Glycyrrhetinic acid (from licorice) inhibits 11β-HSD2, causing the syndrome of Apparent Mineralocorticoid Excess (AME).\n\nMechanism & SAR: Glycyrrhetinic acid is a pentacyclic triterpenoid resembling the steroid core that competitively binds the 11β-HSD2 active site. Without 11β-HSD2 protection, cortisol floods MR, driving maximal ENaC expression and potassium excretion.\n\nDistractor Breakdown: Aldosterone and renin are suppressed by negative feedback from severe volume expansion and sodium retention.',
    highYieldPearl:
      'Licorice Toxicity = Glycyrrhetinic acid blocks 11β-HSD2 → Cortisol floods MR → Hypertension, hypokalemia, metabolic alkalosis, LOW renin, and LOW aldosterone.',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 14-16',
    structuresDisplayed: [s('cortisol'), s('aldosterone')],
  },
  {
    id: 205,
    questionNumberLabel: 'Mineralocorticoid Question 5',
    category: 'Mineralocorticoid SAR & Fludrocortisone',
    type: 'multiple-choice',
    questionStem:
      'Fludrocortisone is a synthetic corticosteroid displaying ~300- to 800-fold higher mineralocorticoid potency than hydrocortisone. Which structural modification is responsible for this dramatic enhancement in mineralocorticoid activity, and through what chemical mechanism?',
    options: [
      'Introduction of a 9α-fluorine atom; its intense electronegativity induces electron-withdrawing effects that acidify and strengthen hydrogen bonding of the 11β-hydroxyl while reducing hepatic clearance',
      'Introduction of a 16α,17α-acetonide ring; prevents metabolic conversion to 20-hydroxy derivatives',
      'Substitution of the C3-ketone with an oxime; protects the A-ring from hepatic reduction by 5β-reductase',
      'Addition of a 1,2-double bond; selectively abolishes glucocorticoid receptor binding while preserving MR affinity',
    ],
    correctIndex: 0,
    correctAnswer: 'Introduction of a 9α-fluorine atom; its intense electronegativity induces electron-withdrawing effects that acidify and strengthen hydrogen bonding of the 11β-hydroxyl while reducing hepatic clearance',
    optionExplanations: [
      'CORRECT: In fludrocortisone (9α-fluorohydrocortisone), the strongly electronegative 9α-fluorine atom withdraws electron density inductively through the steroid nucleus. This acidifies the neighboring 11β-hydroxyl group, markedly strengthening its hydrogen bonding interactions within the MR ligand-binding pocket. Furthermore, 9α-F retards metabolic oxidation of the 11β-OH and reduces systemic clearance, amplifying MR potency by ~300- to 800-fold and GR potency by ~10-fold.',
      'Incorrect: 16α,17α-acetonide is found in topical glucocorticoids (e.g. triamcinolone acetonide) to eliminate MR activity.',
      'Incorrect: Modifying the 3-keto group destroys steroid receptor recognition; a 3-keto-4-ene system is mandatory.',
      'Incorrect: A 1,2-double bond (prednisone/prednisolone) increases GR potency relative to MR potency.',
    ],
    explanation:
      'Direct Answer: Option A is correct. The 9α-fluoro substituent dramatically boosts mineralocorticoid activity through inductive electron withdrawal.\n\nMechanism & SAR: 9α-F polarizes the 11β-O-H bond, enhancing its hydrogen bond donor capability to Asn770 in the MR. It also protects against 11β-dehydrogenation and slows clearance.\n\nDistractor Breakdown: Fludrocortisone retains glucocorticoid activity (~10x cortisol), but its mineralocorticoid activity is boosted by 300-800x, making it the drug of choice for mineralocorticoid replacement in Addison disease.',
    highYieldPearl:
      'Fludrocortisone: 9α-Fluoro group inductively enhances 11β-OH hydrogen bonding → boosts MR potency ~300-800x (and GR potency ~10x). Used for Addison disease & orthostatic hypotension.',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 17-20',
    structuresDisplayed: [s('fludrocortisone'), s('cortisol')],
  },
  {
    id: 206,
    questionNumberLabel: 'Mineralocorticoid Question 6',
    category: 'Deoxycorticosterone (DOC) SAR',
    type: 'multiple-choice',
    questionStem:
      '11-Deoxycorticosterone (DOC) is a biosynthetic precursor of aldosterone. Compared to cortisol and aldosterone, what is the endocrine profile of DOC, and why does it lack glucocorticoid activity?',
    options: [
      'It possesses potent mineralocorticoid activity but zero glucocorticoid activity because it lacks an 11β-hydroxyl group required for GR activation',
      'It possesses potent glucocorticoid activity but zero mineralocorticoid activity because it lacks a C21-hydroxyl group',
      'It acts as an antagonist at both MR and GR due to steric hindrance from a bulky C18 methyl group',
      'It has identical potency to aldosterone at the MR and equal potency to dexamethasone at the GR',
    ],
    correctIndex: 0,
    correctAnswer: 'It possesses potent mineralocorticoid activity but zero glucocorticoid activity because it lacks an 11β-hydroxyl group required for GR activation',
    optionExplanations: [
      'CORRECT: 11-Deoxycorticosterone (DOC) possesses a 21-hydroxy-pregn-4-ene-3,20-dione scaffold lacking an oxygen function at C11. An 11β-hydroxyl group is an absolute requirement for glucocorticoid receptor (GR) binding and anti-inflammatory activity. However, the mineralocorticoid receptor (MR) does not require an 11β-oxygen for binding and agonism; thus DOC is a pure, potent mineralocorticoid agonist with virtually zero glucocorticoid activity.',
      'Incorrect: DOC possesses a C21-hydroxyl; it lacks an 11-hydroxyl.',
      'Incorrect: DOC is a full agonist at the MR; when it accumulates in 11β-hydroxylase deficiency, it causes severe mineralocorticoid hypertension.',
      'Incorrect: DOC has negligible affinity for the GR and is far less potent than dexamethasone.',
    ],
    explanation:
      'Direct Answer: Option A is correct. 11-DOC is a pure mineralocorticoid because it lacks an 11β-hydroxyl group.\n\nMechanism & SAR: An 11β-OH group is mandatory for glucocorticoid receptor activation (forming H-bonds with Gln570 and Asn564 in GR). The MR pocket does not require an 11β-OH for agonism.\n\nDistractor Breakdown: In Congenital Adrenal Hyperplasia (CAH) due to CYP11B1 (11β-hydroxylase) deficiency, 11-DOC accumulates upstream and causes severe mineralocorticoid hypertension despite low aldosterone.',
    highYieldPearl:
      '11β-OH is an absolute requirement for Glucocorticoid (GR) activity. 11-Deoxycorticosterone (DOC) lacks 11β-OH → pure MR agonist, zero GR activity.',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 21-23',
    structuresDisplayed: [s('deoxycorticosterone'), s('aldosterone')],
  },
  {
    id: 207,
    questionNumberLabel: 'Mineralocorticoid Question 7',
    category: 'Renal Mechanism of Aldosterone Action',
    type: 'multiple-choice',
    questionStem:
      'Upon crossing the basolateral membrane of renal principal cells, aldosterone binds the cytosolic MR. Which sequence of molecular events accurately describes its physiological mechanism of action?',
    options: [
      'MR dissociation from HSP90 → homodimerization and nuclear translocation → binding HREs → transcriptional up-regulation of SGK1, ENaC, and basolateral Na⁺/K⁺-ATPase → enhanced Na⁺ reabsorption and K⁺/H⁺ excretion',
      'MR phosphorylation by PKA → plasma membrane translocation → direct allosteric opening of ROMK channels → rapid cellular uptake of K⁺ and Cl⁻',
      'MR binding to G_q/11 → activation of phospholipase C → IP₃ release → opening of basolateral calcium channels and direct Na⁺ extrusion',
      'MR dimerization → nuclear export → direct inhibition of the Na⁺/H⁺ antiporter NHE3 in the proximal convoluted tubule',
    ],
    correctIndex: 0,
    correctAnswer: 'MR dissociation from HSP90 → homodimerization and nuclear translocation → binding HREs → transcriptional up-regulation of SGK1, ENaC, and basolateral Na⁺/K⁺-ATPase → enhanced Na⁺ reabsorption and K⁺/H⁺ excretion',
    optionExplanations: [
      'CORRECT: Aldosterone binds cytoplasmic MR, triggering dissociation of HSP90. The ligand-MR complex homodimerizes, translocates into the nucleus, and binds hormone response elements (HREs) on target genes. This stimulates transcription of SGK1 (serum- and glucocorticoid-regulated kinase 1), which phosphorylates and inhibits Nedd4-2 (an E3 ubiquitin ligase), preventing internalization and degradation of apical ENaC channels. It also directly induces transcription of ENaC and basolateral Na⁺/K⁺-ATPase, driving Na⁺ reabsorption and creating a lumen-negative gradient that promotes K⁺ (ROMK) and H⁺ excretion.',
      'Incorrect: MR is a classic nuclear steroid receptor, not a plasma membrane PKA target.',
      'Incorrect: Aldosterone does not act via a G_q/11 PLC-IP₃ cascade in principal cells.',
      'Incorrect: Aldosterone acts in late distal tubules and collecting ducts, not proximal tubule NHE3 down-regulation.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Aldosterone activates a genomic transcriptional cascade leading to SGK1 induction, ENaC apical stabilization, and basolateral Na⁺/K⁺-ATPase upregulation.\n\nMechanism & SAR: SGK1 phosphorylates Nedd4-2, preventing Nedd4-2 from ubiquitinating ENaC subunits. This stabilizes ENaC at the apical membrane, dramatically increasing sodium influx.\n\nDistractor Breakdown: Sodium reabsorption creates a lumen-negative transepithelial potential that pulls potassium out through ROMK channels and protons through intercalated cell H⁺-ATPases.',
    highYieldPearl:
      'Aldosterone Mechanism: MR translocation → SGK1 up-regulation → inhibits Nedd4-2 ubiquitin ligase → preserves apical ENaC + induces basolateral Na⁺/K⁺-ATPase → Na⁺ retention & K⁺/H⁺ excretion.',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 24-27',
    structuresDisplayed: [s('aldosterone')],
  },
  {
    id: 208,
    questionNumberLabel: 'Mineralocorticoid Question 8',
    category: 'Spironolactone SAR & Receptor Antagonism',
    type: 'multiple-choice',
    questionStem:
      'Spironolactone is a classic steroidal mineralocorticoid receptor antagonist. What specific structural feature at position 17 is responsible for its competitive antagonism at the MR, and what is its primary active metabolite?',
    options: [
      'A 17-spiro-γ-lactone ring; active metabolite is canrenone (formed by dethioacetylation/cleavage of the 7α-acetylthio group)',
      'A 17α-ethinyl group; active metabolite is mestranol (formed by 3-O-demethylation)',
      'A 17β-carboxamide; active metabolite is finerenone (formed by lactonase hydrolysis)',
      'A 17α-hydroxyl; active metabolite is 11-deoxycortisol (formed by 21-hydroxylation)',
    ],
    correctIndex: 0,
    correctAnswer: 'A 17-spiro-γ-lactone ring; active metabolite is canrenone (formed by dethioacetylation/cleavage of the 7α-acetylthio group)',
    optionExplanations: [
      'CORRECT: Spironolactone incorporates a 17-spiro-γ-lactone ring (where C17 is part of a spirocyclic 5-membered lactone) in place of the natural 17β-ketol side chain. This bulky spiro-lactone clashes sterically with Helix 12 of the MR, preventing the receptor from adopting its active transcriptional conformation. In vivo, spironolactone undergoes extensive hepatic dethioacetylation, eliminating its 7α-acetylthio group to form canrenone (and canrenoic acid salts), which retains potent MR antagonist activity and has a prolonged half-life (16–22 hours).',
      'Incorrect: 17α-ethinyl is found in synthetic estrogens; mestranol is a prodrug of ethinyl estradiol.',
      'Incorrect: Finerenone is a non-steroidal dihydropyridine, not a spironolactone metabolite.',
      'Incorrect: 11-Deoxycortisol is a steroid intermediate, not an antagonist metabolite.',
    ],
    explanation:
      'Direct Answer: Option A is correct. The 17-spiro-γ-lactone ring confers MR antagonism; dethioacetylation of the 7α-acetylthio group yields the active metabolite canrenone.\n\nMechanism & SAR: The rigid 17-spiro-lactone protrudes into the space occupied by Helix 12 in the active MR conformation, locking Helix 12 in an open antagonist conformation. Canrenone retains the lactone and contributes to long-term clinical efficacy.\n\nDistractor Breakdown: Spironolactone has a short half-life (~1.4 h), but its active metabolite canrenone has a half-life of 16-22 hours.',
    highYieldPearl:
      'Spironolactone: 17-spiro-γ-lactone clashes with MR Helix 12. Dethioacetylation cleaves the 7α-acetylthio to form active metabolite canrenone (t½ 16–22 h).',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 28-31',
    structuresDisplayed: [s('spironolactone'), s('canrenone')],
  },
  {
    id: 209,
    questionNumberLabel: 'Mineralocorticoid Question 9',
    category: 'Spironolactone Adverse Effect SAR',
    type: 'multiple-choice',
    questionStem:
      'Spironolactone frequently causes endocrine adverse effects in men (painful gynecomastia, erectile dysfunction, decreased libido) and women (menstrual irregularities). Which receptor interaction profile explains these off-target effects?',
    options: [
      'It acts as an antagonist at the Androgen Receptor (AR) and a partial agonist at the Progesterone Receptor (PR)',
      'It acts as a potent full agonist at the Estrogen Receptor alpha (ERα) and antagonist at the Glucocorticoid Receptor (GR)',
      'It stimulates aromatase (CYP19A1) activity, increasing peripheral conversion of testosterone to estradiol by 500%',
      'It selectively down-regulates 5α-reductase type 1 without interacting with steroid nuclear hormone receptors',
    ],
    correctIndex: 0,
    correctAnswer: 'It acts as an antagonist at the Androgen Receptor (AR) and a partial agonist at the Progesterone Receptor (PR)',
    optionExplanations: [
      'CORRECT: Spironolactone is structurally non-selective due to its steroidal A/B/C/D ring scaffold. In addition to blocking MR, it competitively antagonizes the Androgen Receptor (AR), blocking testosterone/DHT binding in breast and genital tissue. It also inhibits 17α-hydroxylase/17,20-lyase (CYP17A1), decreasing androgen synthesis. Furthermore, it binds the Progesterone Receptor (PR) as a partial agonist. This combination of antiandrogenic activity (causing gynecomastia and erectile dysfunction) and progestogenic activity (causing menstrual irregularities and breast tenderness) limits its tolerability.',
      'Incorrect: Spironolactone does not directly bind or activate ERα; gynecomastia is driven by androgen blockade.',
      'Incorrect: It does not induce aromatase activity.',
      'Incorrect: Spironolactone directly binds AR and PR; it is not merely a 5α-reductase down-regulator.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Spironolactone causes endocrine side effects because it is an Androgen Receptor antagonist and a Progesterone Receptor partial agonist.\n\nMechanism & SAR: Its steroidal backbone closely mimics testosterone and progesterone. Blockade of AR in breast tissue removes androgenic suppression, causing painful gynecomastia in up to 10% of men. Partial agonism at PR causes breakthrough bleeding and amenorrhea in women.\n\nDistractor Breakdown: These off-target effects prompted the development of the 9,11-epoxysteroid eplerenone and nonsteroidal MRAs like finerenone.',
    highYieldPearl:
      'Spironolactone Endocrine Toxicity: AR Antagonist → Gynecomastia, ED, loss of libido. PR Partial Agonist → Menstrual irregularities and breast tenderness.',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 32-34',
    structuresDisplayed: [s('spironolactone'), s('testosterone')],
  },
  {
    id: 210,
    questionNumberLabel: 'Mineralocorticoid Question 10',
    category: 'Eplerenone SAR & Receptor Selectivity',
    type: 'multiple-choice',
    questionStem:
      'Eplerenone was engineered to eliminate the endocrine side effects of spironolactone while retaining mineralocorticoid receptor antagonism. What structural modification was introduced, and how does it confer high MR selectivity?',
    options: [
      'Introduction of a 9,11α-epoxy bridge and a 7α-methoxycarbonyl ester; this sterically disrupts binding to AR and PR while preserving high affinity for the MR',
      'Removal of the C3-carbonyl group; prevents recognition by steroid dehydrogenases',
      'Substitution of the 17-spiro-lactone with an open dicarboxylic acid salt; restricts access strictly to renal proximal tubules',
      'Addition of a 17α-propynyl group; locks the steroid core into a flat conformation that cannot enter androgen receptors',
    ],
    correctIndex: 0,
    correctAnswer: 'Introduction of a 9,11α-epoxy bridge and a 7α-methoxycarbonyl ester; this sterically disrupts binding to AR and PR while preserving high affinity for the MR',
    optionExplanations: [
      'CORRECT: Eplerenone (Inspra) is a structural derivative of spironolactone where the 7α-acetylthio group is replaced with a 7α-methoxycarbonyl (carbomethoxy) group and an oxygen atom is bridged across carbons 9 and 11 as a 9,11α-epoxide. This 9,11α-epoxy bridge introduces a stereochemical bulge that causes severe steric clash within the narrower ligand-binding pockets of the Androgen Receptor (AR) and Progesterone Receptor (PR). Consequently, eplerenone exhibits >1,000-fold lower affinity for AR and PR than spironolactone, virtually eliminating gynecomastia and menstrual disorders.',
      'Incorrect: Removing the C3-carbonyl destroys MR binding entirely.',
      'Incorrect: Eplerenone retains the 17-spiro-lactone ring; it is not an open dicarboxylic acid.',
      'Incorrect: Mifepristone contains a 17α-propynyl group; eplerenone does not.',
    ],
    explanation:
      'Direct Answer: Option A is correct. The 9,11α-epoxy bridge and 7α-methoxycarbonyl ester confer >1,000-fold selectivity for MR over AR and PR.\n\nMechanism & SAR: The 9,11α-epoxide projects above the steroid α-face, creating steric hindrance that prevents eplerenone from fitting into AR and PR binding pockets. While eplerenone has ~40-fold lower absolute affinity for MR than spironolactone, its selectivity eliminates gynecomastia.\n\nDistractor Breakdown: Eplerenone is metabolized by CYP3A4 to inactive metabolites and does not form active canrenone.',
    highYieldPearl:
      'Eplerenone = Spironolactone + 9,11α-Epoxy + 7α-carbomethoxy → >1000x MR selectivity over AR/PR → Zero gynecomastia or menstrual irregularities.',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 35-37',
    structuresDisplayed: [s('eplerenone'), s('spironolactone')],
  },
  {
    id: 211,
    questionNumberLabel: 'Mineralocorticoid Question 11',
    category: 'Nonsteroidal MRAs: Finerenone',
    type: 'multiple-choice',
    questionStem:
      'Finerenone is a modern, nonsteroidal selective mineralocorticoid receptor antagonist approved for chronic kidney disease associated with type 2 diabetes. What chemical class does finerenone belong to, and how does its receptor interaction differ fundamentally from spironolactone and eplerenone?',
    options: [
      '1,4-Dihydropyridine-derived nonsteroidal antagonist; acts as an inverse agonist that binds as a bulky, non-planar clamp, preventing recruitment of transcriptional coactivators even if Helix 12 moves',
      'Pyrazolone derivative; covalently alkylates Cys810 in the MR ligand-binding pocket',
      'Triazole-fused cyclopenta[a]phenanthrene; competitively displaces aldosterone without altering nuclear translocation',
      'Benzothiadiazine sulfonamide; selectively blocks renal MR via allosteric inhibition of the extracellular domain',
    ],
    correctIndex: 0,
    correctAnswer: '1,4-Dihydropyridine-derived nonsteroidal antagonist; acts as an inverse agonist that binds as a bulky, non-planar clamp, preventing recruitment of transcriptional coactivators even if Helix 12 moves',
    optionExplanations: [
      'CORRECT: Finerenone is completely nonsteroidal, derived from a substituted 1,4-dihydropyridine-4-carboxamide scaffold. Unlike spironolactone and eplerenone (which rely on passive steric clash via their 17-spiro-lactone), finerenone binds deeply within the MR ligand-binding cavity with a unique non-planar shape. It acts as an inverse agonist, locking the receptor in an inactive state and actively blocking the recruitment of coactivators (such as SRC-1), leading to more potent anti-inflammatory and antifibrotic gene suppression in both renal and cardiac tissues with balanced kidney/heart distribution.',
      'Incorrect: Finerenone is not a pyrazolone covalent alkylator; it binds reversibly with high affinity.',
      'Incorrect: Finerenone has no steroidal or phenanthrene rings.',
      'Incorrect: Benzothiadiazines are thiazides; MR is an intracellular receptor with no extracellular domain.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Finerenone is a nonsteroidal 1,4-dihydropyridine inverse agonist at the MR.\n\nMechanism & SAR: Finerenone has a bulky, non-planar dihydropyridine structure that occupies both the steroid-binding pocket and contacts the coactivator groove. It has equal heart and kidney tissue distribution, whereas spironolactone concentrates heavily in the kidney, resulting in lower hyperkalemia risk while providing superior antifibrotic cardiorenal protection.\n\nDistractor Breakdown: Approved for CKD in type 2 diabetes (FIDELIO-DKD and FIGARO-DKD trials).',
    highYieldPearl:
      'Finerenone: Nonsteroidal 1,4-Dihydropyridine MRA; inverse agonist with balanced kidney/heart distribution, providing potent anti-inflammatory/antifibrotic cardiorenal protection with lower hyperkalemia risk than spironolactone.',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 38-41',
    structuresDisplayed: [s('finerenone')],
  },
  {
    id: 212,
    questionNumberLabel: 'Mineralocorticoid Question 12',
    category: 'Comparative SAR Summary of MR Ligands',
    type: 'multiple-choice',
    questionStem:
      'Review the chemical structures and pharmacological properties of aldosterone, fludrocortisone, spironolactone, and eplerenone. Which of the following statements is chemically and pharmacologically ACCURATE?',
    options: [
      'Fludrocortisone possesses both potent MR and GR agonism; spironolactone has high MR affinity but low receptor selectivity; eplerenone has moderate MR affinity but exquisite receptor selectivity',
      'Aldosterone has a 17-spiro-lactone; spironolactone has a 11β–18 cyclic hemiacetal; eplerenone lacks a ring A ketone',
      'Eplerenone is a prodrug requiring hepatic CYP2C19 bioactivation to an active 9,11-diol, whereas spironolactone is directly excreted unchanged in urine',
      'Fludrocortisone has zero glucocorticoid activity due to fluoride displacement of the 11β-hydroxyl oxygen',
    ],
    correctIndex: 0,
    correctAnswer: 'Fludrocortisone possesses both potent MR and GR agonism; spironolactone has high MR affinity but low receptor selectivity; eplerenone has moderate MR affinity but exquisite receptor selectivity',
    optionExplanations: [
      'CORRECT: Fludrocortisone is a dual agonist: its 9α-fluoro group amplifies MR activity (~300–800x cortisol) while retaining significant GR activity (~10x cortisol). Spironolactone is a potent steroidal MR antagonist (high affinity), but cross-reacts heavily with AR and PR due to structural resemblance to progesterone/testosterone (low selectivity). Eplerenone has ~40-fold lower absolute affinity for MR compared to spironolactone, but exhibits >1,000-fold higher selectivity for MR over AR/PR, giving it a vastly superior side-effect profile without antiandrogenic gynecomastia.',
      'Incorrect: Aldosterone has the cyclic hemiacetal; spironolactone has the 17-spiro-lactone.',
      'Incorrect: Eplerenone is active as parent drug; spironolactone is metabolized to active canrenone.',
      'Incorrect: Fludrocortisone retains the 11β-OH and has ~10x cortisol glucocorticoid potency.',
    ],
    explanation:
      'Direct Answer: Option A is correct. This summarizes the core medicinal chemistry trade-offs across MR agonists and antagonists.\n\nMechanism & SAR:\n- Fludrocortisone: 9α-F enhances both MR (300-800x) and GR (10x).\n- Spironolactone: High MR affinity, low selectivity (AR antagonist, PR agonist).\n- Eplerenone: Moderate MR affinity, >1000x selectivity over AR/PR (9,11-epoxide clash).\n- Finerenone: Nonsteroidal dihydropyridine inverse agonist, high selectivity.\n\nDistractor Breakdown: Fludrocortisone is an agonist, spironolactone and eplerenone are steroidal antagonists.',
    highYieldPearl:
      'MRA Selectivity Spectrum: Spironolactone (high MR affinity, low AR/PR selectivity → gynecomastia) → Eplerenone (9,11α-epoxy → >1000x MR selectivity, no gynecomastia) → Finerenone (nonsteroidal dihydropyridine inverse agonist).',
    sourceReference: 'Lecture 13 (Mineralocorticoids) - Slides 42-45',
    structuresDisplayed: [s('aldosterone'), s('fludrocortisone'), s('spironolactone'), s('eplerenone')],
  },
];

export const exam4SubmoduleCorticoids: ReviewModule = {
  id: 'exam4_submodule_corticoids',
  title: 'Sub-Module 2: Mineralocorticoids, Antagonists & Adrenal Steroidogenesis',
  subtitle:
    'Comprehensive guided review for Lecture 13 covering adrenal zoning, aldosterone cyclic hemiacetal, 11β-HSD2 barrier, fludrocortisone, 11-DOC, spironolactone, eplerenone, and finerenone.',
  course: 'Medicinal Chemistry (MCP II)',
  semester: 'Fall 2026',
  code: 'Exam 4 - Submodule 2',
  examId: 'exam_4',
  examTitle: 'Exam 4: Endocrine Medicinal Chemistry',
  isBuiltIn: true,
  createdAt: '2026-11-25',
  version: '1.0.0',
  sarSummaryCard: {
    title: 'Mineralocorticoids & MR Antagonists Core Pearls',
    subtitle: 'High-yield structural rules, enzyme targets, and mechanism pearls from Lecture 13',
    matrixFilterCategory: 'Endocrine',
    pearls: [
      'Zona Glomerulosa Specificity: Aldosterone synthase (CYP11B2) is uniquely expressed in the zona glomerulosa; stimulated by Angiotensin II and hyperkalemia (K⁺).',
      'Aldosterone Solution Structure: C11–C18 cyclic hemiacetal equilibrium (>90%) shields the 11β-OH and confers resistance to 11β-HSD2 oxidation.',
      '11β-HSD2 Renal Shield: High-affinity gatekeeper converting active cortisol (11β-OH) to inactive cortisone (11-keto) in principal cells, protecting MR from cortisol saturation. Blockade by glycyrrhetinic acid (licorice) induces Apparent Mineralocorticoid Excess (AME).',
      'Fludrocortisone SAR: 9α-fluorine atom withdraws electrons, strengthening 11β-OH hydrogen bonding and reducing metabolic clearance; boosts MR potency ~300-800x and GR potency ~10x.',
      '11-Deoxycorticosterone (DOC): Pure MR agonist lacking 11β-OH (absolute prerequisite for GR activity; zero glucocorticoid effect).',
      'MR Transcriptional Cascade: Aldosterone-MR homodimer binds HREs → activates SGK1 → phosphorylates/inhibits Nedd4-2 ubiquitin ligase → preserves apical ENaC channels + induces basolateral Na⁺/K⁺-ATPase.',
      'Spironolactone SAR & Canrenone: 17-spiro-γ-lactone clashes with MR Helix 12. Extensively dethioacetylated to active metabolite canrenone. Steroid cross-reactivity blocks AR (gynecomastia) and activates PR (menstrual irregularities).',
      'Eplerenone Selectivity: 9,11α-epoxy bridge and 7α-methoxycarbonyl create steric clash in AR/PR binding pockets; provides >1,000-fold selectivity for MR over AR/PR, eliminating antiandrogenic adverse effects.',
      'Finerenone (Nonsteroidal MRA): Substituted 1,4-dihydropyridine inverse agonist for diabetic CKD; bulky non-planar clamp blocking coactivator recruitment.',
    ],
  },
  chemicalStructures: EXAM4_STRUCTURES.filter((s) =>
    [
      'aldosterone',
      'fludrocortisone',
      'deoxycorticosterone',
      'spironolactone',
      'canrenone',
      'eplerenone',
      'finerenone',
      'cortisol',
      'cortisone',
      'prednisone',
      'dexamethasone',
    ].includes(s.id)
  ),
  pages: [
    {
      pageNumber: 1,
      pageTitle: 'Biosynthesis, 11β-HSD2 & Agonist SAR',
      title: 'Mineralocorticoid Biosynthesis, Renal Shielding & Agonists',
      subtitle: 'Questions 1 through 6 covering adrenal zoning, hemiacetal chemistry, 11β-HSD2, and fludrocortisone/DOC SAR.',
      sections: [
        {
          id: 'sec_sub_corticoids_pt1',
          sectionTitle: 'Questions 1–6: Biosynthesis, 11β-HSD2 & Agonist SAR',
          questions: EXAM4_CORTICOID_QUESTIONS.slice(0, 6),
          structures: [
            s('aldosterone'),
            s('cortisol'),
            s('cortisone'),
            s('fludrocortisone'),
            s('deoxycorticosterone'),
          ],
        },
      ],
    },
    {
      pageNumber: 2,
      pageTitle: 'MR Signaling & Receptor Antagonists',
      title: 'MR Transcriptional Cascades & Receptor Antagonists',
      subtitle: 'Questions 7 through 12 covering genomic signaling, spironolactone, eplerenone, and finerenone SAR.',
      sections: [
        {
          id: 'sec_sub_corticoids_pt2',
          sectionTitle: 'Questions 7–12: MR Signaling & Antagonist SAR',
          questions: EXAM4_CORTICOID_QUESTIONS.slice(6, 12),
          structures: [
            s('spironolactone'),
            s('canrenone'),
            s('eplerenone'),
            s('finerenone'),
          ],
        },
      ],
    },
  ],
};
