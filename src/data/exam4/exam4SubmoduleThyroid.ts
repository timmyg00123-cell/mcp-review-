// ============================================================================
// EXAM 4 SUB-MODULE 3: THYROID & ANTITHYROID AGENTS (LECTURE 14)
// ============================================================================

import { ReviewModule, AntiplateletQuestion } from '../../types/reviewModule';
import { EXAM4_STRUCTURES, getExam4StructureById } from './exam4Structures';

const s = (id: string) => {
  const found = getExam4StructureById(id);
  if (found) return found;
  console.warn(`[Exam4 Thyroid] Structure not found: ${id}`);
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

export const EXAM4_THYROID_QUESTIONS: AntiplateletQuestion[] = [
  {
    id: 301,
    questionNumberLabel: 'Thyroid Question 1',
    category: 'Iodide Trapping & NIS Transport',
    type: 'multiple-choice',
    questionStem:
      'The initial rate-limiting step in thyroid hormone biosynthesis is iodide trapping across the basolateral membrane of thyroid follicular cells. What is the transport mechanism, driving force, and stoichiometry of the Sodium-Iodide Symporter (NIS / SLC5A5)?',
    options: [
      'Secondary active symport of 2 Na⁺ ions down their electrochemical gradient with 1 I⁻ ion against its concentration gradient; powered by the basolateral Na⁺/K⁺-ATPase pump',
      'Primary active ATP-dependent antiport transporting 1 I⁻ inward in direct exchange for 1 Cl⁻ outward; powered directly by ABC transporter ATP hydrolysis',
      'Passive facilitated diffusion through voltage-gated iodide channels driven entirely by the negative intracellular membrane potential',
      'Tertiary active transport coupling 3 Na⁺ ions with 2 I⁻ ions through an electroneutral cotransporter linked to NHE1',
    ],
    correctIndex: 0,
    correctAnswer: 'Secondary active symport of 2 Na⁺ ions down their electrochemical gradient with 1 I⁻ ion against its concentration gradient; powered by the basolateral Na⁺/K⁺-ATPase pump',
    optionExplanations: [
      'CORRECT: NIS (SLC5A5) is an electrogenic secondary active symporter located in the basolateral membrane of follicular cells. It cotransports 2 Na⁺ ions down their steep electrochemical gradient alongside 1 I⁻ ion against its chemical gradient (accumulating thyroidal I⁻ up to 20- to 50-fold above plasma). This sodium gradient is continuously maintained by the basolateral Na⁺/K⁺-ATPase pump consuming ATP.',
      'Incorrect: NIS is not an ABC transporter or an ATP-driven iodide/chloride antiporter.',
      'Incorrect: Iodide trapping is active transport against an adverse chemical and electrical gradient, not passive facilitated diffusion.',
      'Incorrect: The stoichiometry is 2 Na⁺ : 1 I⁻ (electrogenic, net +1 charge inward), not 3:2 or electroneutral.',
    ],
    explanation:
      'Direct Answer: Option A is correct. The Sodium-Iodide Symporter (NIS / SLC5A5) couples 2 Na⁺ inward with 1 I⁻ inward (2:1 stoichiometry), powered by the Na⁺/K⁺-ATPase pump.\n\nMechanism & SAR: NIS concentrates iodide 20-50x above serum concentrations. It is electrogenic (net +1 inward charge). TSH stimulates NIS gene transcription via cAMP/PKA signaling.\n\nDistractor Breakdown: NIS does not directly hydrolyze ATP; it utilizes the electrochemical sodium gradient created by Na⁺/K⁺-ATPase (secondary active transport).',
    highYieldPearl:
      'Iodide Trapping: Basolateral NIS (SLC5A5) uses secondary active symport (2 Na⁺ : 1 I⁻) driven by the Na⁺/K⁺-ATPase pump to concentrate iodide 20–50x above plasma.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 6-8',
    structuresDisplayed: [s('sodium_iodide')],
  },
  {
    id: 302,
    questionNumberLabel: 'Thyroid Question 2',
    category: 'Anionic NIS Competitive Inhibitors',
    type: 'multiple-choice',
    questionStem:
      'Certain monovalent anions act as competitive inhibitors of the Sodium-Iodide Symporter (NIS), blocking iodide trapping. Which group of anions shares the necessary partial molal volume and charge density to competitively inhibit NIS, and what is their relative potency order?',
    options: [
      'Perchlorate (ClO₄⁻) > Pertechnetate (TcO₄⁻) > Thiocyanate (SCN⁻) > Iodide (I⁻)',
      'Phosphate (PO₄³⁻) > Sulfate (SO₄²⁻) > Bicarbonate (HCO₃⁻) > Fluoride (F⁻)',
      'Bromide (Br⁻) > Chloride (Cl⁻) > Acetate (CH₃COO⁻) > Hydroxide (OH⁻)',
      'Nitrate (NO₃⁻) > Carbonate (CO₃²⁻) > Cyanide (CN⁻) > Iodide (I⁻)',
    ],
    correctIndex: 0,
    correctAnswer: 'Perchlorate (ClO₄⁻) > Pertechnetate (TcO₄⁻) > Thiocyanate (SCN⁻) > Iodide (I⁻)',
    optionExplanations: [
      'CORRECT: NIS transports monovalent anions that possess a specific hydration radius and partial molal volume (~35–45 mL/mol) similar to iodide. Perchlorate (ClO₄⁻) is the most potent competitive inhibitor (~30-fold higher affinity for NIS than I⁻ itself), followed by pertechnetate (TcO₄⁻, used in diagnostic scintigraphy) and thiocyanate (SCN⁻, found in cigarette smoke and brassica vegetables, which is also a substrate that competitively impairs organification).',
      'Incorrect: Divalent and trivalent anions (phosphate, sulfate) cannot fit into or be recognized by the monovalent NIS binding pocket.',
      'Incorrect: Chloride and bromide are too small and have excessive charge density to act as potent NIS inhibitors.',
      'Incorrect: Carbonate is divalent; nitrate is a weak competitor, but perchlorate is vastly more potent.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Monovalent anions with matching partial molal volume inhibit NIS in the order: ClO₄⁻ > TcO₄⁻ > SCN⁻ > I⁻.\n\nMechanism & SAR: Perchlorate (KClO₄) was historically used as an antithyroid drug, but causes aplastic anemia at high doses. Thiocyanate (SCN⁻) inhibits both NIS trapping and TPO organification.\n\nDistractor Breakdown: Multivalent ions (sulfate, phosphate) are excluded from the NIS pocket due to steric and electrostatic barriers.',
    highYieldPearl:
      'NIS Inhibitors: Perchlorate (ClO₄⁻) > Pertechnetate (TcO₄⁻) > Thiocyanate (SCN⁻). ClO₄⁻ has ~30x higher affinity for NIS than iodide itself.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 9-11',
    structuresDisplayed: [s('potassium_perchlorate')],
  },
  {
    id: 303,
    questionNumberLabel: 'Thyroid Question 3',
    category: 'Apical Iodide Efflux & Pendrin',
    type: 'multiple-choice',
    questionStem:
      'Once trapped inside the follicular cell, iodide must cross the apical membrane into the follicular colloid lumen. Which apical anion transporter facilitates this transcellular efflux, and what genetic syndrome results from its loss-of-function mutation?',
    options: [
      'Pendrin (SLC26A4, an electroneutral I⁻/Cl⁻ and I⁻/HCO₃⁻ exchanger); loss-of-function causes Pendred syndrome (congenital sensorineural deafness and euthyroid or hypothyroid goiter)',
      'Cystic Fibrosis Transmembrane Conductance Regulator (CFTR); loss-of-function causes cystic fibrosis-associated myxedema coma',
      'Thyroglobulin apical permease (TGAP); loss-of-function causes Hashimoto autoimmune thyroiditis',
      'Aquaporin-4 (AQP4); loss-of-function causes central diabetes insipidus with thyroid enlargement',
    ],
    correctIndex: 0,
    correctAnswer: 'Pendrin (SLC26A4, an electroneutral I⁻/Cl⁻ and I⁻/HCO₃⁻ exchanger); loss-of-function causes Pendred syndrome (congenital sensorineural deafness and euthyroid or hypothyroid goiter)',
    optionExplanations: [
      'CORRECT: Apical iodide efflux into the colloid is mediated predominantly by pendrin (encoded by SLC26A4), an electroneutral anion exchanger that transports I⁻ into the lumen in exchange for Cl⁻ or HCO₃⁻. Autosomal recessive mutations in SLC26A4 cause Pendred syndrome, characterized by congenital bilateral sensorineural hearing loss (due to inner ear endolymphatic hydrops) and goiter with impaired iodide organification (positive perchlorate discharge test).',
      'Incorrect: CFTR is an apical chloride channel in lungs/pancreas, not the primary apical iodide transporter in the thyroid.',
      'Incorrect: TGAP is a fictional term; thyroglobulin is exocytosed via standard secretory vesicles, not a small-molecule permease.',
      'Incorrect: Aquaporin-4 is a water channel, not an iodide efflux carrier.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Pendrin (SLC26A4) mediates apical I⁻/Cl⁻ exchange into the colloid. Mutations cause Pendred syndrome.\n\nMechanism & SAR: In Pendred syndrome, iodide cannot efficiently exit into the colloid. Administering perchlorate discharges accumulated intracellular iodide from the thyroid (positive perchlorate washout test).\n\nDistractor Breakdown: Other candidate apical transporters include anoctamin-1 (ANO1), but pendrin (SLC26A4) is the definitive gene mutated in Pendred syndrome.',
    highYieldPearl:
      'Pendrin (SLC26A4): Apical I⁻/Cl⁻ exchanger pumping iodide into follicular colloid. Mutation → Pendred syndrome (sensorineural deafness + goiter).',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 12-14',
    structuresDisplayed: [s('sodium_iodide')],
  },
  {
    id: 304,
    questionNumberLabel: 'Thyroid Question 4',
    category: 'Colloid H₂O₂ Generation & DUOX2',
    type: 'multiple-choice',
    questionStem:
      'Thyroid peroxidase (TPO) cannot oxidize iodide without an essential stoichiometric electron acceptor at the apical membrane. What enzyme complex generates this crucial cofactor into the follicular colloid lumen?',
    options: [
      'Dual Oxidase 2 (DUOX2) and its maturation factor DUOXA2; a membrane-bound NADPH oxidase producing hydrogen peroxide (H₂O₂)',
      'Catalase; generating hydroxyl radicals through the Fenton reaction in the colloid matrix',
      'Superoxide dismutase 1 (SOD1); generating peroxynitrite from nitric oxide and oxygen',
      'Cytochrome P450 reductase; transferring electrons from NADH directly to thyroglobulin disulfide bonds',
    ],
    correctIndex: 0,
    correctAnswer: 'Dual Oxidase 2 (DUOX2) and its maturation factor DUOXA2; a membrane-bound NADPH oxidase producing hydrogen peroxide (H₂O₂)',
    optionExplanations: [
      'CORRECT: TPO is a heme-peroxidase that strictly requires hydrogen peroxide (H₂O₂) as an electron acceptor to activate its heme iron to the reactive ferryl oxo (Compound I) state. H₂O₂ is generated in situ at the apical membrane by the NADPH oxidase enzyme Dual Oxidase 2 (DUOX2) along with its obligate accessory protein DUOXA2. Mutations in either DUOX2 or DUOXA2 cause congenital hypothyroidism due to defective H₂O₂ generation despite normal TPO.',
      'Incorrect: Catalase degrades H₂O₂ to water and oxygen; it does not generate H₂O₂ for TPO.',
      'Incorrect: Superoxide dismutase produces H₂O₂ from superoxide, but DUOX2 is the specific apical NADPH oxidase complex required for thyroid hormonogenesis.',
      'Incorrect: Cytochrome P450 reductase operates in the endoplasmic reticulum for microsomal CYPs, not at the follicular apical surface.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Dual Oxidase 2 (DUOX2) and DUOXA2 generate H₂O₂ at the apical surface, which is the mandatory oxidant for TPO.\n\nMechanism & SAR: DUOX2 uses NADPH and molecular O₂ to generate H₂O₂ directly into the follicular lumen. Without H₂O₂, TPO cannot advance from resting Fe(III) to Compound I.\n\nDistractor Breakdown: Catalase acts as an antioxidant protecting tissues from excess H₂O₂, opposite to DUOX2\'s synthetic role.',
    highYieldPearl:
      'H₂O₂ Generation: DUOX2 + DUOXA2 (apical NADPH oxidases) supply H₂O₂ into the colloid lumen, enabling TPO to oxidize iodide.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 15-17',
    structuresDisplayed: [s('sodium_iodide')],
  },
  {
    id: 305,
    questionNumberLabel: 'Thyroid Question 5',
    category: 'TPO Organification Mechanism',
    type: 'multiple-choice',
    questionStem:
      'Thyroid Peroxidase (TPO) oxidizes iodide to an active electrophilic intermediate that iodinates specific tyrosyl residues on thyroglobulin. What is this reactive iodinating species, and what intermediate products are formed during organification?',
    options: [
      'Iodonium ion (I⁺) or hypoiodite (IO⁻); reacting with tyrosyl phenolic rings via electrophilic aromatic substitution to form Monoiodotyrosine (MIT) and Diiodotyrosine (DIT)',
      'Free elemental iodine gas (I₂); undergoing spontaneous radical addition to cysteine thiol side chains',
      'Iodate ion (IO₃⁻); acting as a nucleophile to displace tyrosyl hydroxyl groups with iodine',
      'Triiodide ion (I₃⁻); binding non-covalently to the core hydrophobic cavity of thyroglobulin',
    ],
    correctIndex: 0,
    correctAnswer: 'Iodonium ion (I⁺) or hypoiodite (IO⁻); reacting with tyrosyl phenolic rings via electrophilic aromatic substitution to form Monoiodotyrosine (MIT) and Diiodotyrosine (DIT)',
    optionExplanations: [
      'CORRECT: H₂O₂-activated TPO Compound I oxidizes I⁻ to an electrophilic iodinating species (such as enzyme-bound iodonium I⁺, hypoiodite IO⁻, or hypoiodous acid HOI). This reactive electrophile attacks the electron-rich ortho positions of tyrosyl phenolic rings on thyroglobulin (Tg) via electrophilic aromatic substitution (EAS). Iodination at the 3-position produces Monoiodotyrosine (MIT); subsequent iodination at the 5-position yields Diiodotyrosine (DIT).',
      'Incorrect: Gaseous I₂ is not formed as a free intermediate in follicular colloid, and iodination targets tyrosyl rings, not cysteines.',
      'Incorrect: Iodate (IO₃⁻) is an over-oxidized, inactive species that does not participate in physiological organification.',
      'Incorrect: Triiodide (I₃⁻) is an inorganic aqueous complex, not the covalent organification product.',
    ],
    explanation:
      'Direct Answer: Option A is correct. TPO generates an electrophilic iodinating species (I⁺/IO⁻) that performs electrophilic aromatic substitution on thyroglobulin tyrosyl rings to form MIT and DIT.\n\nMechanism & SAR: Tyrosine has an activating phenolic -OH group that directs electrophilic substitution to the ortho positions (C3 and C5). First iodination gives 3-MIT; second iodination gives 3,5-DIT.\n\nDistractor Breakdown: Iodination is covalent and highly site-selective, occurring on only about 20-30 of the 140 tyrosyl residues present in thyroglobulin.',
    highYieldPearl:
      'Organification: TPO + H₂O₂ oxidizes I⁻ → electrophilic I⁺/IO⁻ → attacks tyrosine ortho positions via EAS → MIT (3-iodo) and DIT (3,5-diiodo).',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 18-21',
    structuresDisplayed: [s('monoiodotyrosine'), s('diiodotyrosine')],
  },
  {
    id: 306,
    questionNumberLabel: 'Thyroid Question 6',
    category: 'TPO Coupling Reaction & Hormone Formation',
    type: 'multiple-choice',
    questionStem:
      'Following organification, TPO catalyzes the oxidative coupling of iodotyrosine residues within the thyroglobulin matrix. Which pairing of precursor iodotyrosines yields Levothyroxine (T4) and Liothyronine (T3), respectively?',
    options: [
      'T4 is formed by coupling two Diiodotyrosines (DIT + DIT); T3 is formed by coupling one Monoiodotyrosine with one Diiodotyrosine (MIT + DIT)',
      'T4 is formed by coupling two Monoiodotyrosines (MIT + MIT); T3 is formed by coupling two Diiodotyrosines (DIT + DIT)',
      'T4 is formed by coupling three MITs; T3 is formed by decarboxylation of T4 in the colloid',
      'Both T4 and T3 are formed exclusively by coupling DIT with free inorganic iodide molecules in the lumen',
    ],
    correctIndex: 0,
    correctAnswer: 'T4 is formed by coupling two Diiodotyrosines (DIT + DIT); T3 is formed by coupling one Monoiodotyrosine with one Diiodotyrosine (MIT + DIT)',
    optionExplanations: [
      'CORRECT: TPO couples iodotyrosyl residues via an oxidative radical coupling mechanism. Coupling two molecules of Diiodotyrosine (DIT [2 iodines] + DIT [2 iodines]) yields Thyroxine (T4 [4 iodines]), leaving a dehydroalanine residue on the donor peptide chain. Coupling one Monoiodotyrosine (MIT [1 iodine]) with one Diiodotyrosine (DIT [2 iodines]) yields Triiodothyronine (T3 [3 iodines]). The thyroid gland normally produces a T4:T3 ratio of roughly 14:1 to 20:1.',
      'Incorrect: Coupling two MITs would produce 3,3\'-diiodothyronine (T2), not T4.',
      'Incorrect: T4 contains four iodines and is formed from 2 + 2 iodotyrosines (DIT + DIT), not three MITs. Decarboxylation does not form T3.',
      'Incorrect: Hormones are formed by cross-coupling iodotyrosines within thyroglobulin, not by coupling DIT with free iodide.',
    ],
    explanation:
      'Direct Answer: Option A is correct. DIT + DIT = T4 (Thyroxine, 4 iodines); MIT + DIT = T3 (Triiodothyronine, 3 iodines).\n\nMechanism & SAR: TPO oxidizes the iodotyrosyl residues to phenoxy radicals. The outer ring (donor) is cleaved from its alanine backbone, forming an ether bridge with the inner ring (acceptor) tyrosyl residue. The donor remnant becomes dehydroalanine.\n\nDistractor Breakdown: T4 represents ~80-90% of thyroidal hormone output, while T3 represents ~10-20%.',
    highYieldPearl:
      'Coupling Stoichiometry: DIT (2) + DIT (2) → T4 (Levothyroxine). MIT (1) + DIT (2) → T3 (Liothyronine). Normal thyroid output ratio T4:T3 ≈ 14:1.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 22-25',
    structuresDisplayed: [s('levothyroxine'), s('liothyronine'), s('monoiodotyrosine'), s('diiodotyrosine')],
  },
  {
    id: 307,
    questionNumberLabel: 'Thyroid Question 7',
    category: 'Endocytosis & Hormone Secretion',
    type: 'multiple-choice',
    questionStem:
      'How are mature T4 and T3 released from thyroglobulin storage into systemic circulation?',
    options: [
      'Follicular cells endocytose colloid droplets via pinocytosis or megalin-mediated endocytosis → lysosomes fuse with endosomes → proteases hydrolyze peptide bonds, liberating free T4 and T3 to exit into capillaries',
      'Free T4 and T3 diffuse directly across the apical membrane into the bloodstream without cellular re-entry',
      'Colloid thyroglobulin is secreted intact into thyroid venules where circulating renal brush border enzymes cleave T4',
      'TPO actively pumps T4 and T3 backward into the follicular cytoplasm through a reverse ABC cassette transporter',
    ],
    correctIndex: 0,
    correctAnswer: 'Follicular cells endocytose colloid droplets via pinocytosis or megalin-mediated endocytosis → lysosomes fuse with endosomes → proteases hydrolyze peptide bonds, liberating free T4 and T3 to exit into capillaries',
    optionExplanations: [
      'CORRECT: Stimulated by TSH, apical pseudopods engulf colloid droplets by macropinocytosis (or megalin-mediated endocytosis). The colloid droplets fuse with primary lysosomes to form phagolysosomes. Lysosomal endopeptidases (cathepsins B, L, D) digest thyroglobulin, cleaving peptide bonds to release free T4, T3, uncoupled MIT, and DIT. Free lipophilic T4 and T3 are transported across the basolateral membrane into capillaries by MCT8 and OATP1C1 transporters.',
      'Incorrect: Colloid cannot diffuse directly into the blood; it must be endocytosed and proteolytically processed inside follicular cells.',
      'Incorrect: Thyroglobulin is not normally secreted intact into blood in large amounts (circulating Tg is a marker for thyroid cancer recurrence).',
      'Incorrect: TPO is a membrane-bound peroxidase in the apical lumen, not a reverse ABC transporter.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Endocytosis of colloid → lysosomal proteolysis by cathepsins → release of free T4/T3 across basolateral membrane via MCT8/OATP1C1.\n\nMechanism & SAR: Lysosomes digest Tg backbone, freeing T4 and T3 into the cytosol. Uncoupled MIT and DIT are also liberated but are not secreted into systemic blood.\n\nDistractor Breakdown: Thyroidectomy patients or cancer patients are monitored for thyroglobulin to detect residual or recurring tissue.',
    highYieldPearl:
      'Hormone Release: Colloid pinocytosis → Phagolysosome fusion → Cathepsin proteolysis of Tg → Free T4/T3 exit basolaterally via MCT8 transporters.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 26-28',
    structuresDisplayed: [s('levothyroxine'), s('liothyronine')],
  },
  {
    id: 308,
    questionNumberLabel: 'Thyroid Question 8',
    category: 'Iodine Recycling & DEHAL1 Deiodinase',
    type: 'multiple-choice',
    questionStem:
      'During lysosomal proteolysis of thyroglobulin, substantial amounts of uncoupled MIT and DIT are liberated. What intracellular enzyme salvages the iodide from MIT and DIT, and what clinical pathology occurs if this enzyme is deficient?',
    options: [
      'Iodotyrosine Deiodinase (DEHAL1); dehalogenates MIT and DIT to salvage iodide for hormone re-synthesis; deficiency causes congenital hypothyroidism due to iodine wasting',
      'Type 1 Deiodinase (D1); converts MIT to dopamine; deficiency causes severe Parkinsonian tremor',
      'Thyroid peroxidase (TPO); re-attaches free MIT and DIT directly to circulating albumin; deficiency causes Hashimoto thyroiditis',
      'Monoamine Oxidase A (MAO-A); deaminates MIT to phenylacetic acid; deficiency causes hypertensive crisis',
    ],
    correctIndex: 0,
    correctAnswer: 'Iodotyrosine Deiodinase (DEHAL1); dehalogenates MIT and DIT to salvage iodide for hormone re-synthesis; deficiency causes congenital hypothyroidism due to iodine wasting',
    optionExplanations: [
      'CORRECT: More than 70% of the iodine in thyroglobulin remains as uncoupled MIT and DIT. Inside follicular cells, the microsomal enzyme Iodotyrosine Deiodinase (DEHAL1 / IYD) utilizes NADPH to reductively deiodinate free MIT and DIT, releasing free iodide (I⁻) and tyrosine. This salvaged iodide enters the internal pool to be re-utilized for hormone synthesis. Loss-of-function DEHAL1 mutations cause congenital dyshormonogenic hypothyroidism and goiter due to rapid renal excretion and depletion of salvaged iodide.',
      'Incorrect: D1 acts on iodothyronines (T4/T3/rT3), not iodotyrosines (MIT/DIT), and does not produce dopamine.',
      'Incorrect: TPO does not attach iodotyrosines to albumin.',
      'Incorrect: MAO-A metabolizes biogenic amines (serotonin, norepinephrine), not iodotyrosine recycling in the thyroid.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Iodotyrosine deiodinase (DEHAL1 / IYD) removes iodide from free MIT and DIT, recycling it for hormone synthesis. Deficiency leads to urinary iodine wasting and congenital hypothyroidism.\n\nMechanism & SAR: DEHAL1 is a nitroreductase-family flavoprotein specific for iodotyrosines (MIT and DIT); it cannot deiodinate iodothyronines (T4 and T3).\n\nDistractor Breakdown: Without DEHAL1, up to 70% of ingested iodine is lost in the urine as intact MIT and DIT, depleting the body of iodine.',
    highYieldPearl:
      'DEHAL1 (Iodotyrosine Deiodinase): Deiodinates uncoupled MIT & DIT to recycle iodide. Mutation → Congenital hypothyroidism with goiter from urinary iodine wasting.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 29-31',
    structuresDisplayed: [s('monoiodotyrosine'), s('diiodotyrosine'), s('sodium_iodide')],
  },
  {
    id: 309,
    questionNumberLabel: 'Thyroid Question 9',
    category: 'Thionamides: Methimazole vs PTU Mechanisms',
    type: 'multiple-choice',
    questionStem:
      'Methimazole (MMI) and Propylthiouracil (PTU) are the two primary oral thionamides used to treat hyperthyroidism. How do their molecular mechanisms and potencies differ?',
    options: [
      'MMI is ~10-fold more potent than PTU and inhibits TPO only; PTU has dual action, inhibiting TPO organification/coupling AND blocking peripheral 5\'-deiodinase (D1) conversion of T4 to T3',
      'PTU is ~100-fold more potent than MMI and selectively blocks thyroid hormone release from lysosomes; MMI blocks NIS trapping only',
      'MMI irreversibly destroys follicular cells via covalent alkylation; PTU competitively displaces TSH from its GPCR',
      'Both drugs act identically by selectively opening apical pendrin channels to cause colloid leakage',
    ],
    correctIndex: 0,
    correctAnswer: 'MMI is ~10-fold more potent than PTU and inhibits TPO only; PTU has dual action, inhibiting TPO organification/coupling AND blocking peripheral 5\'-deiodinase (D1) conversion of T4 to T3',
    optionExplanations: [
      'CORRECT: Methimazole (1-methyl-2-mercaptoimidazole) is approximately 10-fold more potent on a milligram basis than propylthiouracil (6-propyl-2-thiouracil). MMI acts exclusively within the thyroid gland by acting as an alternative substrate and competitive/suicide inhibitor of TPO, blocking both organification and coupling. In contrast, PTU possesses a dual mechanism: it inhibits thyroidal TPO AND inhibits peripheral Type 1 iodothyronine deiodinase (D1), acutely blocking the conversion of T4 to active T3 in liver and kidneys.',
      'Incorrect: MMI is more potent than PTU, not the reverse. Neither drug blocks lysosomal release or NIS trapping.',
      'Incorrect: Thionamides do not alkylate or destroy follicular cells (that is the mechanism of radioactive ¹³¹I).',
      'Incorrect: Thionamides inhibit TPO, not pendrin channels.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Methimazole is ~10x more potent than PTU and acts only on TPO. PTU has a dual mechanism: thyroidal TPO inhibition + peripheral 5\'-deiodinase (D1) inhibition.\n\nMechanism & SAR:\n- MMI: Long plasma half-life (~6 h) and high intrathyroidal accumulation → once-daily dosing.\n- PTU: Short half-life (~1-2 h), TID dosing, dual TPO + D1 inhibition.\n\nDistractor Breakdown: Dual action gives PTU an advantage in thyroid storm where immediate reduction of circulating T3 is critical.',
    highYieldPearl:
      'Thionamides: MMI = ~10x more potent, once-daily, blocks TPO only. PTU = Blocks TPO + blocks peripheral D1 deiodinase (T4 → T3 conversion); dosed TID.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 33-36',
    structuresDisplayed: [s('methimazole'), s('propylthiouracil')],
  },
  {
    id: 310,
    questionNumberLabel: 'Thyroid Question 10',
    category: 'Clinical Selection of Thionamides',
    type: 'multiple-choice',
    questionStem:
      'A 28-year-old female at 8 weeks gestation presents with newly diagnosed Graves hyperthyroidism. Which antithyroid drug is preferred during the first trimester of pregnancy, and why?',
    options: [
      'Propylthiouracil (PTU); because PTU is more heavily protein-bound in maternal plasma and crosses the placenta less readily than MMI, avoiding MMI-induced embryopathy (aplasia cutis congenita and choanal atresia)',
      'Methimazole (MMI); because PTU is strictly contraindicated across all trimesters of pregnancy due to complete fetal agenesis',
      'Potassium Iodide (SSKI); because inorganic iodide has zero placental transfer and completely prevents fetal goiter',
      'Radioactive Iodine (¹³¹I); because low-dose gamma radiation selectively treats the mother without fetal exposure',
    ],
    correctIndex: 0,
    correctAnswer: 'Propylthiouracil (PTU); because PTU is more heavily protein-bound in maternal plasma and crosses the placenta less readily than MMI, avoiding MMI-induced embryopathy (aplasia cutis congenita and choanal atresia)',
    optionExplanations: [
      'CORRECT: Propylthiouracil (PTU) is ~75-80% bound to plasma albumin (ionized at pH 7.4), whereas methimazole has negligible protein binding. Consequently, PTU crosses the placenta much less readily than MMI during organogenesis in the first trimester. MMI is associated with specific teratogenic malformations known as methimazole embryopathy (aplasia cutis congenita [scalp defects], choanal atresia, and esophageal atresia). Therefore, guidelines recommend PTU for the 1st trimester, switching to MMI for the 2nd and 3rd trimesters to avoid PTU-induced maternal hepatotoxicity.',
      'Incorrect: MMI is avoided in the first trimester due to teratogenicity.',
      'Incorrect: Potassium iodide crosses the placenta freely and can cause massive fetal goiter and asphyxiation.',
      'Incorrect: Radioactive iodine (¹³¹I) is absolute contraindication in pregnancy (destroys fetal thyroid gland).',
    ],
    explanation:
      'Direct Answer: Option A is correct. PTU is preferred in the 1st trimester because its high plasma protein binding retards placental transfer, avoiding methimazole embryopathy (aplasia cutis congenita).\n\nMechanism & SAR: After week 12 (organogenesis complete), patients are switched from PTU to MMI for trimesters 2 and 3 to protect the mother against PTU fulminant liver failure.\n\nDistractor Breakdown: ¹³¹I and SSKI are contraindicated in pregnancy.',
    highYieldPearl:
      'Pregnancy Rule: 1st Trimester = PTU (avoids MMI aplasia cutis & choanal atresia). 2nd & 3rd Trimesters = MMI (avoids PTU maternal fulminant hepatotoxicity).',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 37-39',
    structuresDisplayed: [s('propylthiouracil'), s('methimazole')],
  },
  {
    id: 311,
    questionNumberLabel: 'Thyroid Question 11',
    category: 'PTU Black Box Warning & Toxicity',
    type: 'multiple-choice',
    questionStem:
      'The FDA issued a prominent Black Box Warning for propylthiouracil (PTU) regarding which life-threatening adverse reaction?',
    options: [
      'Severe, fulminant hepatic necrosis and acute liver failure, sometimes necessitating liver transplantation or resulting in death',
      'Irreversible pulmonary fibrosis due to intra-alveolar collagen cross-linking',
      'Acute angle-closure glaucoma from anticholinergic pupillary dilation',
      'Prolongation of the QT interval causing Torsades de Pointes via hERG potassium channel blockade',
    ],
    correctIndex: 0,
    correctAnswer: 'Severe, fulminant hepatic necrosis and acute liver failure, sometimes necessitating liver transplantation or resulting in death',
    optionExplanations: [
      'CORRECT: PTU carries an FDA Black Box Warning for severe liver injury and acute liver failure, which can develop rapidly and unpredictably (idiosyncratic, immune-mediated hepatotoxicity). It can occur in adults and children, occasionally necessitating emergency liver transplantation or resulting in death. Because MMI carries a significantly lower risk of severe hepatotoxicity (MMI causes predominantly reversible cholestatic jaundice rather than hepatocellular necrosis), MMI is the drug of choice for general hyperthyroidism.',
      'Incorrect: Pulmonary fibrosis is associated with amiodarone, bleomycin, or nitrofurantoin, not PTU.',
      'Incorrect: PTU has no anticholinergic activity and does not cause acute glaucoma.',
      'Incorrect: PTU does not block hERG channels or prolong the QT interval.',
    ],
    explanation:
      'Direct Answer: Option A is correct. PTU carries an FDA Black Box Warning for severe liver injury and acute, fulminant liver failure.\n\nMechanism & SAR: PTU hepatotoxicity is hepatocellular and cytotoxic with immune-mediated features (autoantibodies, ANCA-associated vasculitis). MMI hepatotoxicity is typically cholestatic with elevated alkaline phosphatase.\n\nDistractor Breakdown: Because of this fatal risk, PTU is restricted to: (1) 1st trimester pregnancy, (2) Thyroid Storm, and (3) Patients with adverse reactions to MMI.',
    highYieldPearl:
      'PTU Black Box Warning: Fulminant hepatic necrosis and acute liver failure. MMI is preferred in non-pregnant patients because MMI hepatotoxicity is milder and cholestatic.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 40-42',
    structuresDisplayed: [s('propylthiouracil')],
  },
  {
    id: 312,
    questionNumberLabel: 'Thyroid Question 12',
    category: 'Methimazole Bioactivation & Agranulocytosis',
    type: 'multiple-choice',
    questionStem:
      'A patient taking methimazole presents with high fever, chills, and severe sore throat. A complete blood count reveals absolute neutrophil count (ANC) < 200/µL. What serious idiosyncratic reaction has occurred, and what reactive metabolites are implicated in thionamide toxicity?',
    options: [
      'Agranulocytosis; triggered by bioactivation of the thionamide sulfur atom by FMO3 or CYP enzymes into reactive sulfenic acid (MMI-SOH) and electrophilic glyoxal, which covalently haptenate bone marrow proteins',
      'Immune thrombocytopenic purpura; caused by anti-platelet factor 4 antibodies',
      'Aplastic anemia; caused by direct radioactive destruction of pluripotent CD34⁺ hematopoietic stem cells',
      'Hemolytic uremic syndrome; triggered by Shiga toxin-induced microvascular thrombi in renal glomeruli',
    ],
    correctIndex: 0,
    correctAnswer: 'Agranulocytosis; triggered by bioactivation of the thionamide sulfur atom by FMO3 or CYP enzymes into reactive sulfenic acid (MMI-SOH) and electrophilic glyoxal, which covalently haptenate bone marrow proteins',
    optionExplanations: [
      'CORRECT: Agranulocytosis (ANC < 500/µL) is the most dangerous idiosyncratic adverse effect of both MMI and PTU (incidence ~0.1–0.5%). It typically develops within the first 90 days. The thionamide thioureylene core is bioactivated by myeloperoxidase (MPO) in neutrophils and by hepatic FMO3/CYPs to electrophilic intermediates, including thionamide sulfenic acid (MMI-SOH), sulfinic acid (MMI-SO₂H), and reactive dicarbonyls (glyoxal). These electrophiles modify neutrophil proteins and act as haptens, triggering immune-mediated neutrophil lysis or direct toxic marrow suppression. Sore throat and fever demand immediate CBC testing and drug cessation.',
      'Incorrect: MMI does not cause HIT or PF4 antibodies.',
      'Incorrect: Aplastic anemia from radioactive destruction occurs with ¹³¹I or benzene/perchlorate, not standard thionamide haptenation.',
      'Incorrect: HUS is associated with E. coli O157:H7 Shiga toxin, not thionamides.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Agranulocytosis (ANC < 500/µL) presents as fever and sore throat, caused by reactive electrophilic sulfenic acid and glyoxal metabolites.\n\nMechanism & SAR: The thioureylene sulfur is oxidized by MPO/FMO to MMI-SOH and glyoxal. Patients must be warned to immediately report fever or sore throat; therapy must be stopped permanently if agranulocytosis is confirmed.\n\nDistractor Breakdown: Cross-reactivity between MMI and PTU for agranulocytosis is ~50%, so if a patient develops agranulocytosis on one, the other is contraindicated.',
    highYieldPearl:
      'Thionamide Agranulocytosis: Sore throat + fever in first 90 days → Check immediate CBC. Bioactivation of sulfur → reactive sulfenic acid (MMI-SOH) & glyoxal → bone marrow toxicity. Never switch to other thionamide!',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 43-46',
    structuresDisplayed: [s('methimazole'), s('methimazole_sulfinic_acid'), s('glyoxal')],
  },
  {
    id: 313,
    questionNumberLabel: 'Thyroid Question 13',
    category: 'High-Dose Iodide & Wolff-Chaikoff Effect',
    type: 'multiple-choice',
    questionStem:
      'Potassium iodide solutions (Lugol\'s solution, SSKI) are administered pharmacologically before thyroid surgery. What is the acute physiological effect of supraphysiological iodide concentrations, and why is this therapy limited to 10–14 days?',
    options: [
      'The Wolff-Chaikoff effect: high intrathyroidal iodide acutely suppresses TPO organification, inhibits colloid endocytosis/hormone release, and decreases glandular vascularity; after 10–14 days, the thyroid "escapes" due to down-regulation of NIS',
      'The Jod-Basedow phenomenon: high iodide permanently blocks TSH receptors from binding pituitary TSH for up to 6 months',
      'The Somogyi rebound: high iodide induces massive peripheral deiodinase activity, rapidly eliminating all circulating T4',
      'The Cushing reaction: high iodide precipitates in colloid into insoluble crystals that mechanically rupture follicular walls',
    ],
    correctIndex: 0,
    correctAnswer: 'The Wolff-Chaikoff effect: high intrathyroidal iodide acutely suppresses TPO organification, inhibits colloid endocytosis/hormone release, and decreases glandular vascularity; after 10–14 days, the thyroid "escapes" due to down-regulation of NIS',
    optionExplanations: [
      'CORRECT: Administration of high-dose iodide (Lugol\'s solution or saturated solution of potassium iodide, SSKI) rapidly triggers the Wolff-Chaikoff effect: excess intrathyroidal iodide acutely inhibits TPO-mediated organification and strongly blocks thyroglobulin endocytosis and proteolysis (rapidly shutting down T4/T3 secretion within 24 hours). It also dramatically decreases thyroid blood flow and glandular vascularity, making the gland firm and reducing surgical bleeding. However, within 10–14 days, the thyroid "escapes" from this inhibition because follicular cells down-regulate NIS expression, lowering intracellular iodide concentrations back to baseline.',
      'Incorrect: Jod-Basedow is iodide-induced hyperthyroidism occurring when iodine is given to patients with autonomous multinodular goiter.',
      'Incorrect: High iodide does not induce peripheral deiodinases or cause Somogyi rebound.',
      'Incorrect: Iodide does not precipitate into physical crystals that rupture follicles.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Supraphysiological iodide induces the Wolff-Chaikoff effect (blocks organification and proteolysis) and reduces glandular vascularity before surgery. Escape occurs in 10-14 days due to NIS downregulation.\n\nMechanism & SAR: Intracellular organic iodocompounds (iodo-hexadecanal / iodolipids) form that allosterically shut down TPO and H₂O₂ generation. NIS downregulation reduces intracellular I⁻, allowing escape.\n\nDistractor Breakdown: If given alone long-term, escape allows severe rebound hyperthyroidism. Lugol\'s is always given after thionamides in thyroid storm to prevent iodide from being used as substrate.',
    highYieldPearl:
      'Wolff-Chaikoff Effect: High iodide acutely shuts down TPO organification & blocks hormone release; reduces thyroid vascularity for 10–14 days before "escape" via NIS downregulation.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 47-50',
    structuresDisplayed: [s('potassium_iodide')],
  },
  {
    id: 314,
    questionNumberLabel: 'Thyroid Question 14',
    category: 'Levothyroxine (T4) vs Liothyronine (T3) Pharmacokinetics',
    type: 'multiple-choice',
    questionStem:
      'Why is synthetic Levothyroxine (T4) the universal drug of choice for thyroid hormone replacement therapy, rather than Liothyronine (T3)?',
    options: [
      'T4 has a 7-day half-life, is >99.96% protein-bound to TBG, and acts as a smooth, stable prohormone converted peripherally to active T3 on demand; T3 has a 1-day half-life and causes rapid peak-to-trough plasma spikes with cardiotoxicity (palpitations, arrhythmias)',
      'T4 is 100-fold more potent than T3 at the thyroid hormone receptor (TR) nuclear ligand-binding domain',
      'T3 cannot be absorbed orally because it is completely digested by gastric pepsin in the stomach',
      'T4 is water-soluble and does not require plasma transport proteins, whereas T3 forms insoluble vascular crystals',
    ],
    correctIndex: 0,
    correctAnswer: 'T4 has a 7-day half-life, is >99.96% protein-bound to TBG, and acts as a smooth, stable prohormone converted peripherally to active T3 on demand; T3 has a 1-day half-life and causes rapid peak-to-trough plasma spikes with cardiotoxicity (palpitations, arrhythmias)',
    optionExplanations: [
      'CORRECT: Levothyroxine (T4) has a very long elimination half-life of ~7 days due to high-affinity binding to Thyroxine-Binding Globulin (TBG, >99.96% bound). It provides a large, stable circulating reservoir that is steadily converted peripherally by 5\'-deiodinases into active T3 to meet cellular metabolic demands, yielding steady-state free hormone levels with once-daily dosing. In contrast, Liothyronine (T3) has a half-life of only ~1 day, binds TBG with 10-fold lower affinity, and produces sharp serum concentration peaks after oral ingestion, triggering cardiovascular side effects (palpitations, angina, arrhythmias) especially in elderly patients.',
      'Incorrect: T3 is ~4-fold more potent than T4 at the nuclear receptor TR-LBD; T4 is a prohormone.',
      'Incorrect: T3 is well-absorbed orally (>95% bioavailability); it is not a protein digested by pepsin.',
      'Incorrect: Neither hormone forms vascular crystals; both are lipophilic iodothyronines.',
    ],
    explanation:
      'Direct Answer: Option A is correct. Levothyroxine (T4) has a 7-day half-life and serves as a stable physiological prohormone for peripheral T3 conversion, avoiding cardiac spikes associated with T3.\n\nMechanism & SAR: T4 binding to TBG is 10x tighter than T3 due to the 4th iodine atom on the outer ring. Once-daily dosing of T4 provides rock-steady T3 levels.\n\nDistractor Breakdown: T3 (Cytomel) is reserved for short-term diagnostic scans or severe myxedema coma where rapid action is necessary.',
    highYieldPearl:
      'PK Rule: Levothyroxine (T4): t½ = 7 days, >99.96% bound to TBG, prohormone, once-daily. Liothyronine (T3): t½ = 1 day, 4x more potent, cardiotoxic spikes.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 51-54',
    structuresDisplayed: [s('levothyroxine'), s('liothyronine')],
  },
  {
    id: 315,
    questionNumberLabel: 'Thyroid Question 15',
    category: 'Thyromimetic Outer-Ring SAR & Potency Order',
    type: 'multiple-choice',
    questionStem:
      'Based on the Structure-Activity Relationships (SAR) of thyroid hormone receptor agonists, what is the relative binding affinity and thyromimetic potency ranking across thyroid hormone analogues?',
    options: [
      '3\'-isopropyl-3,5-diiodothyronine (3\'-iPr-T2) > T3 (Liothyronine) > T4 (Levothyroxine) >> Reverse T3 (rT3)',
      'Reverse T3 (rT3) > T4 (Levothyroxine) > T3 (Liothyronine) > 3\'-isopropyl-3,5-diiodothyronine (3\'-iPr-T2)',
      'T4 (Levothyroxine) > 3\'-isopropyl-3,5-diiodothyronine (3\'-iPr-T2) > T3 (Liothyronine) >> Reverse T3 (rT3)',
      'T3 (Liothyronine) > 3\'-isopropyl-3,5-diiodothyronine (3\'-iPr-T2) > Reverse T3 (rT3) >> T4 (Levothyroxine)',
    ],
    correctIndex: 0,
    correctAnswer: '3\'-isopropyl-3,5-diiodothyronine (3\'-iPr-T2) > T3 (Liothyronine) > T4 (Levothyroxine) >> Reverse T3 (rT3)',
    optionExplanations: [
      'CORRECT: Receptor binding affinity at the Thyroid Hormone Receptor ligand-binding domain (TR-LBD) follows the strict hierarchy: 3\'-isopropyl-3,5-diiodothyronine (3\'-iPr-T2) > T3 (Liothyronine) > T4 (Levothyroxine) >> Reverse T3 (rT3). The receptor cavity features a deep, lipophilic pocket that perfectly accommodates a bulky alkyl group like isopropyl (-CH(CH₃)₂) at the 3\'-position with zero steric clash, providing even tighter van der Waals contact than iodine. T3 (one 3\'-iodine) binds ~10-fold tighter than T4 (where the 5\'-iodine creates steric hindrance in the receptor cavity). Reverse T3 (3,3\',5\'-triiodothyronine) lacks the crucial inner-ring 3,5-diiodo configuration and is virtually completely inactive (<0.1% potency).',
      'Incorrect: Reverse T3 is the least active analogue (<0.1% affinity); it cannot head the list.',
      'Incorrect: 3\'-iPr-T2 is more potent than both T4 and T3; T4 is less potent than T3 at the receptor.',
      'Incorrect: 3\'-iPr-T2 is more potent than T3; rT3 is vastly less potent than T4.',
    ],
    explanation:
      'Direct Answer: Option A is correct. 3\'-iPr-T2 > T3 > T4 >> rT3.\n\nMechanism & SAR: This hierarchy reflects Dr. Al-Horani\'s core review rule:\n1. 3\'-isopropyl-3,5-diiodothyronine (3\'-iPr-T2) is the most potent known thyromimetic (~1.5–3x T3).\n2. T3 is ~10x more potent than T4 at the nuclear receptor.\n3. T4 has moderate affinity because the bulky 5\'-iodine sterically hinders receptor pocket closure.\n4. rT3 lacks 3,5-diiodo inner-ring substitution and has virtually zero affinity.\n\nDistractor Breakdown: The 3,5-diiodo inner ring is essential to lock the two phenyl rings into a perpendicular (orthogonal) conformation.',
    highYieldPearl:
      'Thyroid Potency Hierarchy: 3\'-isopropyl-3,5-diiodothyronine (3\'-iPr-T2) > T3 (Liothyronine) > T4 (Levothyroxine) >> rT3 (inactive).',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 55-58; Reviews.pdf Q16',
    structuresDisplayed: [s('liothyronine'), s('levothyroxine'), s('reverse_t3')],
  },
  {
    id: 316,
    questionNumberLabel: 'Thyroid Question 16',
    category: 'Peripheral Iodothyronine Deiodinases (D1, D2, D3)',
    type: 'multiple-choice',
    questionStem:
      'Peripheral activation and inactivation of thyroid hormones is orchestrated by three selenoprotein iodothyronine deiodinases (D1, D2, D3). Which row accurately summarizes their tissue distribution, catalytic direction, and sensitivity to propylthiouracil (PTU)?',
    options: [
      'D1: Liver/kidney, outer & inner deiodination, inhibited by PTU; D2: Brain/pituitary, outer-ring bioactivation (T4 → T3), resistant to PTU; D3: Placenta/CNS, inner-ring inactivation (T4 → rT3, T3 → T2), resistant to PTU',
      'D1: Pituitary only, inner-ring inactivation, resistant to PTU; D2: Liver/kidney, outer-ring bioactivation, inhibited by PTU; D3: Bone marrow, outer-ring bioactivation, inhibited by MMI',
      'D1: Intestine, absorbs T4 directly; D2: Blood vessels, generates thyroglobulin; D3: Heart, converts T3 to adrenaline',
      'All three deiodinases operate exclusively in follicular colloid and are completely blocked by methimazole',
    ],
    correctIndex: 0,
    correctAnswer: 'D1: Liver/kidney, outer & inner deiodination, inhibited by PTU; D2: Brain/pituitary, outer-ring bioactivation (T4 → T3), resistant to PTU; D3: Placenta/CNS, inner-ring inactivation (T4 → rT3, T3 → T2), resistant to PTU',
    optionExplanations: [
      'CORRECT: Deiodinases contain catalytic selenocysteine (Sec) residues:\n- Type 1 Deiodinase (D1): Located predominantly in liver, kidney, and thyroid; catalyzes both outer-ring (5\'-deiodination, T4 → T3) and inner-ring (5-deiodination) reactions; selectively inhibited by propylthiouracil (PTU).\n- Type 2 Deiodinase (D2): Located in brain, anterior pituitary, brown adipose tissue, and skeletal muscle; strictly an outer-ring 5\'-deiodinase converting T4 → active T3 locally for feedback and tissue demands; resistant to PTU inhibition.\n- Type 3 Deiodinase (D3): Located in placenta, fetal tissues, and CNS; strictly an inner-ring 5-deiodinase inactivating T4 → rT3 and T3 → T2; protects fetus from excess maternal hormone; resistant to PTU.',
      'Incorrect: D1 is in liver/kidney and is inhibited by PTU. D2 is in brain/pituitary and resists PTU.',
      'Incorrect: Deiodinases do not absorb T4 or synthesize adrenaline.',
      'Incorrect: Deiodinases are peripheral enzymes outside the colloid, and MMI does NOT inhibit peripheral deiodinases.',
    ],
    explanation:
      'Direct Answer: Option A is correct. D1 is in liver/kidney (PTU-sensitive, generates systemic T3). D2 is in brain/pituitary (PTU-resistant, local T3). D3 is in placenta/fetal tissues (PTU-resistant, inactivating).\n\nMechanism & SAR: PTU forms an enzyme-PTU mixed disulfide intermediate with the catalytic selenocysteine in D1, halting catalytic turnover. D2 has a different active-site conformation that resists PTU adduct formation.\n\nDistractor Breakdown: Methimazole does NOT inhibit any of the peripheral deiodinases (MMI is purely a thyroidal TPO inhibitor).',
    highYieldPearl:
      'Deiodinase Triad: D1 = Liver/kidney, outer/inner, INHIBITED by PTU. D2 = Brain/pituitary, outer bioactivation (T4 → T3), RESISTANT to PTU. D3 = Placenta/CNS, inner inactivation (T4 → rT3), RESISTANT to PTU.',
    sourceReference: 'Lecture 14 (Thyroid & Antithyroid) - Slides 59-63; Reviews.pdf Q23',
    structuresDisplayed: [s('levothyroxine'), s('liothyronine'), s('reverse_t3'), s('propylthiouracil')],
  },
];

export const exam4SubmoduleThyroid: ReviewModule = {
  id: 'exam4_submodule_thyroid',
  title: 'Sub-Module 3: Thyroid & Antithyroid Agents (Lecture 14)',
  subtitle:
    'Comprehensive guided review for Lecture 14 covering iodide trapping (NIS), pendrin, TPO organification/coupling, thionamides (MMI vs PTU), Lugol solution, levothyroxine/liothyronine SAR, and peripheral deiodinases.',
  course: 'Medicinal Chemistry (MCP II)',
  semester: 'Fall 2026',
  code: 'Exam 4 - Submodule 3',
  examId: 'exam_4',
  examTitle: 'Exam 4: Endocrine Medicinal Chemistry',
  isBuiltIn: true,
  createdAt: '2026-11-25',
  version: '1.0.0',
  sarSummaryCard: {
    title: 'Thyroid & Antithyroid Agents Core Pearls',
    subtitle: 'High-yield structural rules, enzyme targets, and mechanism pearls from Lecture 14',
    matrixFilterCategory: 'Endocrine',
    pearls: [
      'Iodide Trapping: Basolateral NIS (SLC5A5) uses secondary active symport (2 Na⁺ : 1 I⁻) driven by Na⁺/K⁺-ATPase to concentrate iodide 20–50x above plasma. Competitively inhibited by ClO₄⁻ > TcO₄⁻ > SCN⁻.',
      'Pendrin (SLC26A4): Apical I⁻/Cl⁻ exchanger pumping iodide into follicular colloid. Mutation → Pendred syndrome (sensorineural deafness + goiter).',
      'H₂O₂ & TPO Organification: DUOX2/DUOXA2 generate apical H₂O₂. TPO Compound I oxidizes I⁻ → electrophilic I⁺/IO⁻, which attacks thyroglobulin tyrosyl rings via EAS to form MIT (3-iodo) and DIT (3,5-diiodo).',
      'Coupling Stoichiometry: DIT + DIT → T4 (Levothyroxine). MIT + DIT → T3 (Liothyronine). Normal thyroid output ratio T4:T3 ≈ 14:1.',
      'DEHAL1 Salvage: Iodotyrosine deiodinase reductively cleaves iodide from uncoupled MIT & DIT to recycle internal iodine. Loss of function → congenital hypothyroidism with goiter.',
      'Thionamides (MMI vs PTU): MMI is ~10x more potent, once-daily, inhibits TPO only. PTU has dual action: inhibits TPO + blocks peripheral D1 5\'-deiodinase (T4 → T3 conversion); TID dosing.',
      'Pregnancy & Black Box Warnings: 1st Trimester = PTU (avoids MMI aplasia cutis embryopathy). 2nd & 3rd Trimesters = MMI (avoids PTU Black Box fulminant hepatotoxicity).',
      'Agranulocytosis & Reactive Metabolites: Sulfur bioactivation by MPO/CYPs forms reactive electrophilic sulfenic acid (MMI-SOH) and glyoxal → immune bone marrow haptenation. Fever + sore throat → immediate CBC!',
      'Wolff-Chaikoff Effect: High iodide acutely shuts down TPO organification & blocks hormone release; reduces thyroid vascularity for 10–14 days before "escape" via NIS downregulation.',
      'Potency Order Hierarchy: 3\'-isopropyl-3,5-diiodothyronine (3\'-iPr-T2) > T3 (Liothyronine) > T4 (Levothyroxine) >> rT3 (inactive).',
      'Deiodinase Triad: D1 = Liver/kidney, outer/inner, INHIBITED by PTU. D2 = Brain/pituitary, outer bioactivation (T4 → T3), RESISTANT to PTU. D3 = Placenta/CNS, inner inactivation (T4 → rT3), RESISTANT to PTU.'
    ],
  },
  chemicalStructures: EXAM4_STRUCTURES.filter((s) =>
    [
      'sodium_iodide',
      'potassium_iodide',
      'potassium_perchlorate',
      'monoiodotyrosine',
      'diiodotyrosine',
      'levothyroxine',
      'liothyronine',
      'reverse_t3',
      'methimazole',
      'propylthiouracil',
      'carbimazole',
      'methimazole_sulfinic_acid',
      'glyoxal',
    ].includes(s.id)
  ),
  pages: [
    {
      pageNumber: 1,
      pageTitle: 'Iodide Transport & Biosynthesis',
      title: 'Iodide Trapping, Apical Efflux & Colloid Biosynthesis',
      subtitle: 'Questions 1 through 8 covering NIS, pendrin, DUOX2, TPO organification/coupling, endocytosis, and DEHAL1 salvage.',
      sections: [
        {
          id: 'sec_sub_thyroid_pt1',
          sectionTitle: 'Questions 1–8: Biosynthesis & Iodide Handling',
          questions: EXAM4_THYROID_QUESTIONS.slice(0, 8),
          structures: [
            s('sodium_iodide'),
            s('potassium_perchlorate'),
            s('monoiodotyrosine'),
            s('diiodotyrosine'),
            s('levothyroxine'),
            s('liothyronine'),
          ],
        },
      ],
    },
    {
      pageNumber: 2,
      pageTitle: 'Antithyroid Pharmacology & Thionamides',
      title: 'Thionamides, Bioactivation, Hepatotoxicity & Wolff-Chaikoff',
      subtitle: 'Questions 9 through 13 covering MMI vs PTU mechanisms, pregnancy selection, Black Box warnings, agranulocytosis, and Lugol solution.',
      sections: [
        {
          id: 'sec_sub_thyroid_pt2',
          sectionTitle: 'Questions 9–13: Antithyroid Agents & Toxicities',
          questions: EXAM4_THYROID_QUESTIONS.slice(8, 13),
          structures: [
            s('methimazole'),
            s('propylthiouracil'),
            s('methimazole_sulfinic_acid'),
            s('glyoxal'),
            s('potassium_iodide'),
          ],
        },
      ],
    },
    {
      pageNumber: 3,
      pageTitle: 'Thyroid SAR & Deiodinase Regulation',
      title: 'Thyromimetic Outer-Ring SAR & Peripheral Deiodinases',
      subtitle: 'Questions 14 through 16 covering T4 vs T3 PK/PD, 3\'-isopropyl potency order, and D1/D2/D3 regulation.',
      sections: [
        {
          id: 'sec_sub_thyroid_pt3',
          sectionTitle: 'Questions 14–16: SAR & Peripheral Deiodinases',
          questions: EXAM4_THYROID_QUESTIONS.slice(13, 16),
          structures: [
            s('levothyroxine'),
            s('liothyronine'),
            s('reverse_t3'),
            s('propylthiouracil'),
          ],
        },
      ],
    },
  ],
};
