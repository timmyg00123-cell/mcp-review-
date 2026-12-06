# Exam 4 Endocrine Medicinal Chemistry Review Suite — Design Document

## 1. Intent & Purpose
The goal of this project is to build an interactive, high-fidelity Medicinal Chemistry review module suite for **Exam 4 (Endocrine System)**, directly addressing Dr. Al-Horani's Fall 2026 exam review materials (`Reviews.pdf`, 23 comprehensive questions) and lecture slide decks:
- **Lecture 12:** Hypothalamic, Pituitary, and Gonadal Hormones
- **Lecture 13:** Adrenocorticosteroids, Mineralocorticoids, and Aldosterone Antagonists
- **Lecture 14:** Thyroid and Antithyroid Drugs

The suite supports two primary learning modalities:
1. **Verbatim Mock Exam Practice:** High-stakes rehearsal through all 23 exam review questions preserving Dr. Al-Horani's exact question stems, answer options, matching schemes, and visual diagrams.
2. **Topical Guided Learning:** Concept breakdown and targeted question drills (10–20 questions per lecture) covering core SAR rules, mechanisms of action, bioactivation pathways, and reactive toxic metabolites.
3. **Endocrine MedChem Matrix:** Side-by-side comparative table linking directly to 2D/3D chemical structures, pharmacophore highlights, and clinical/SAR pearls.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- Deliver a dedicated `Exam 4` module suite integrated into the application's top-level exam selector (`EXAM_DEFINITIONS`).
- Faithfully replicate all 23 questions from `Reviews.pdf` with verbatim phrasing, chemical structures, diagrams, and multi-tier feedback (direct answer rationale, SAR rules, target mechanisms, and distractor breakdowns).
- Provide 3 topical guided learning sub-modules:
  - **Sub-Module 1 (Lecture 12):** Hypothalamic, Pituitary & Gonadal Hormones (18–20 questions).
  - **Sub-Module 2 (Lecture 13):** Mineralocorticoids & Adrenocorticosteroids (10–12 questions).
  - **Sub-Module 3 (Lecture 14):** Thyroid & Antithyroid Agents (14–16 questions).
- Author ~35+ chemically accurate 2D structures (with valid SMILES, stereochemistry, PubChem CIDs, molecular weights, and pharmacophores).
- Implement **Approach A (Dual-Access)**: In-module collapsible high-yield SAR summary card with a prominent `[📊 Open Endocrine MedChem Matrix]` launcher button that takes students into the filtered comparative matrix.
- Ensure all questions validate cleanly against TypeScript interfaces (`ReviewModule`, `Question`, `ChemicalStructure`).

### Non-Goals
- Modifying or altering existing Exam 1, Exam 2, or Exam 3 review modules.
- Creating 3D PDB files for newly authored drugs unless already covered in the catalog or supported by canonical SMILES conformer generation.
- Full-stack database migration; data will follow the existing local module storage and TypeScript data architecture (`src/data/exam4/`).

### Anti-Goals
- Do NOT paraphrase, simplify, or alter the 23 questions in the Master Review module—they must remain verbatim to Dr. Al-Horani's review sheet.
- Do NOT trap users in rigid multi-step steppers; students must be able to jump freely between summary pearls, matrix views, and practice questions.
- Do NOT generate generic or boilerplate questions; all generated questions must test specific medicinal chemistry principles (e.g. 17α-ethinyl stabilization, 9,11-epoxide selectivity, TPO heme iron coordination, D1/D2 outer-ring deiodination).

---

## 3. Constraints
- **Framework & Types:** React 18, TypeScript, Tailwind CSS, TanStack React Query, Lucide icons, RDKit.js for 2D structure rendering.
- **Data Schema:** Conforms to `ReviewModule`, `ChemicalStructure`, and `Question` in `src/types/reviewModule.ts` and `MedChemMatrixRow` in `src/components/MedChemMatrix.tsx`.
- **Chemical Accuracy:** SMILES strings must represent accurate stereochemistry (e.g. 17α-ethinyl, 5α-androstane vs. 5β-coprostane, perpendicular diphenyl ether torsion in thyromimetics, thionamide tautomerism).

---

## 4. Approaches Considered & Tradeoffs

### Approach A: Dual-Access (In-Module High-Yield Summary + Direct Matrix Launcher) — **SELECTED**
- **Description:** Each guided sub-module provides an upfront collapsible "Key SAR Pearls & Pathway" card equipped with an `[📊 Open Endocrine MedChem Matrix]` button. Clicking the button navigates to the MedChem Matrix filtered to that module's drugs. Students can immediately review core SAR rules right on the quiz page or click into the matrix for side-by-side comparative analysis.
- **Tradeoffs:** Slightly more upfront UI elements in the sub-module header, but provides optimal learning flexibility with zero navigation friction.

### Approach B: Matrix-Only Hub
- **Description:** Centralizes all SAR notes and drug comparisons inside `MedChemMatrix.tsx`. Sub-modules only show a banner linking to the matrix before question 1.
- **Tradeoffs:** Avoids text duplication, but forces students to navigate away from the module just to view basic 1-sentence SAR rules.

### Approach C: Strict Linear Stepper
- **Description:** Enforces a rigid 3-step sequence: Step 1 (Concepts) → Step 2 (Matrix) → Step 3 (Questions).
- **Tradeoffs:** Structured for initial learning, but introduces high click friction for rapid exam cramming.

---

## 5. Architectural & Implementation Specifications

### 5.1 Exam Definition & Module Hierarchy
In `src/types/examTypes.ts`:
```typescript
{
  id: 'exam_4',
  code: 'Exam 4',
  title: 'Exam 4: Endocrine & Autonomic Medicinal Chemistry',
  shortTitle: 'Endocrine & Autonomic',
  description: 'Hypothalamic/Pituitary, Gonadal Hormones, Adrenocorticosteroids & Thyroid/Antithyroid Drugs.',
  chapters: 'Lectures 12–14',
  builtInModuleIds: [
    'exam4_master_review',
    'exam4_submodule_hpg_gonadal',
    'exam4_submodule_mineralocorticoids',
    'exam4_submodule_thyroid'
  ],
  defaultModuleId: 'exam4_master_review',
  isAvailable: true,
}
```

### 5.2 Module Data Files & File Tree
```
public/diagrams/exam4/
├── q21_thyroid_biosynthesis.svg     // High-res SVG for Question 21 (callouts a-g)
└── q23_t4_metabolism_map.svg        // High-res SVG for Question 23 (callouts 1-8)

src/data/exam4/
├── exam4MasterModule.ts             // 23 verbatim questions with full figures & rationales
├── exam4SubmoduleHPG.ts             // Lecture 12: 18-20 generated questions + SAR pearls
├── exam4SubmoduleCorticoids.ts      // Lecture 13: 10-12 generated questions + SAR pearls
├── exam4SubmoduleThyroid.ts         // Lecture 14: 14-16 generated questions + SAR pearls
├── exam4Structures.ts               // ~35+ curated ChemicalStructure objects
└── exam4MatrixData.ts               // MedChemMatrixRow entries for all endocrine drugs
```
Aggregated via `src/data/exam4ReviewModuleData.ts` and loaded by `src/utils/moduleStorage.ts`.

### 5.3 Chemical Structures Inventory (~35+ Entities)
1. **Hypothalamic & Pituitary:** GnRH (decapeptide), Leuprolide, Goserelin, Cetrorelix, Degarelix, Elagolix, Relugolix, Oxytocin, Vasopressin, Conivaptan, Tolvaptan.
2. **Estrogens & Anti-estrogens:** 17β-Estradiol, Estrone, Estriol, Estradiol Cypionate, Estradiol Valerate, Mestranol, Ethinyl Estradiol, Diethylstilbestrol (DES), Estropipate, Fulvestrant, Tamoxifen, Raloxifene, Bazedoxifene.
3. **Progestins:** Progesterone, Medroxyprogesterone acetate, Megestrol acetate, Norethindrone, Norgestrel/Levonorgestrel, Drospirenone, Brexanolone, Mifepristone, Ulipristal.
4. **Androgens & Anti-androgens:** Testosterone, Dihydrotestosterone (DHT), Methyltestosterone, Fluoxymesterone, Finasteride, Dutasteride, Flutamide, Bicalutamide, Enzalutamide, Abiraterone acetate.
5. **Aromatase & Others:** Anastrozole, Letrozole, Exemestane, Fezolinetant.
6. **Mineralocorticoids & Adrenocorticosteroids:** Aldosterone, Deoxycorticosterone, Fludrocortisone, Hydrocortisone, Spironolactone, Canrenone, Eplerenone.
7. **Thyroid & Antithyroids:** L-Tyrosine, 3-Monoiodotyrosine (MIT), 3,5-Diiodotyrosine (DIT), Levothyroxine (T4), Liothyronine (T3), Reverse T3 (rT3), 3'-Isopropyl-3,5-diiodothyronine (3'-iPr-T2), Methimazole, Propylthiouracil (PTU), Potassium Perchlorate, Sodium Thiocyanate.

### 5.4 Master Review Module (Verbatim Questions 1–23) & Resolution of Builder Calls
- **Q1:** GnRH decapeptide pharmacology, agonist vs antagonist mechanism, down-regulation of GnRH receptors.
- **Q2:** Nonpeptide GnRH receptor antagonists (Elagolix, Relugolix structures, indications, metabolism).
- **Q3:** Anterior pituitary hormones classification (GH, Prolactin, ACTH, TSH, FSH, LH).
- **Q4:** Posterior pituitary cyclic nonapeptides (Oxytocin vs. Vasopressin structural difference at positions 3 and 8).
- **Q5:** V2 vasopressin antagonists (Tolvaptan, Conivaptan structures, benzazepine core, SAR, hepatotoxicity).
- **Q6:** Estrogen potency ranking (17β-Estradiol > Estrone > Estriol > Estradiol-3-sulfate).
- **Q7 (Ranking Convention):** Androgen activity ranking. Evaluated from **Least Potent (Rank 1)** to **Most Potent (Rank 4)** per Dr. Al-Horani's verbatim prompt: Dimethisterone (Least Potent, Rank 1) < Androstenedione (Rank 2) < Testosterone (Rank 3) < Dihydrotestosterone (Most Potent, Rank 4). Explicit UI labels `rankingLabels: { top: "Least Potent (Rank 1)", bottom: "Most Potent (Rank 4)" }` ensure zero ambiguity.
- **Q8:** Estrogen prodrugs & derivatives matching (Mestranol 3-methyl ether, Estradiol cypionate/valerate 17β-esters, Estropipate piperazine salt, DES nonsteroidal stilbene).
- **Q9:** Progestin generations classification (Pregnane, 19-nortestosterone estranes, 13-ethyl gonanes, spironolactone-derived drospirenone, neurosteroid Brexanolone).
- **Q10:** Gonadal SAR & derivatives matching (Megestrol acetate, Mifepristone 11β-dimethylaminophenyl, Quinestrol, Ulipristal acetate).
- **Q11:** Steroidal gonadal modulators (Fulvestrant SERD 7α-alkylsulfinyl, Exemestane irreversible aromatase inhibitor, Abiraterone CYP17A1, Finasteride 5α-reductase, DHEA/Prasterone).
- **Q12:** Nonsteroidal gonadal modulators (Bazedoxifene SERM indole core, Ketoconazole imidazole, Bicalutamide/Enzalutamide antiandrogens, Fezolinetant NK3 antagonist, Letrozole triazole aromatase inhibitor).
- **Q13:** Mineralocorticoid potency ranking (Aldosterone > Fludrocortisone > Deoxycorticosterone > Cortisol).
- **Q14:** Aldosterone antagonists (Spironolactone 17-spirolactone requirement, Canrenone active metabolite, Eplerenone 9,11α-epoxide conferring MR selectivity).
- **Q15:** Thyroid hormone amino acid precursor (L-tyrosine).
- **Q16 (Curriculum Anti-Goiter Potency Alignment):** Anti-goiter thyromimetic potency ranking: **`3'-isopropyl-3,5-diiodothyronine (3'-iPr-T2) > T3 (Liothyronine) > T4 (Levothyroxine) >> rT3`**. The bulky, lipophilic 3'-isopropyl substituent fills the outer-ring lipophilic TR pocket more effectively than iodine, conferring superior anti-goiter potency over T3, strictly matching Dr. Al-Horani's lecture key.
- **Q17:** Thyroid biochemistry & physiology statements (TPO heme enzyme, DUOX2 H2O2 generation, TR nuclear receptor alpha/beta, 123I vs 131I isotopes).
- **Q18:** Thionamides (Methimazole vs. PTU: PTU inhibits peripheral 5'-deiodinase, pregnancy 1st trimester PTU vs 2nd/3rd trimester Methimazole, protein binding differences).
- **Q19:** T3 vs T4 pharmacological properties (Potency T3 > T4; receptor binding affinity T3 > T4; half-life T4 7 days vs T3 1 day; thyroid secretion ratio ~11:1 T4:T3).
- **Q20:** Thyroid hormone replacement preparations (Levothyroxine synthetic T4, Liothyronine synthetic T3, Liotrix fixed 4:1 T4:T3, Desiccated thyroid Armour).
- **Q21 (Diagram Rendering):** Thyroid follicle cell biosynthesis matching. Rendered using a dedicated crisp SVG diagram asset (`/diagrams/exam4/q21_thyroid_biosynthesis.svg`) with clear callout letters (a–g) matching target functions: NIS symporter, Pendrin apical transporter, TPO iodination/coupling, Colloid thyroglobulin storage, Megalin endocytosis, MCT8 transporter, and Plasma TBG/TTR transport.
- **Q22 (Multi-Metabolite Classification):** Methimazole reactive metabolite identification modeled via 2-target matching (`Hepatotoxic Reactive Intermediate` vs. `Non-Toxic / Inactive Metabolite`) evaluating all 6 candidate structures (sulfenic acid, sulfinic acid, S-oxygenation, glyoxal vs. stable metabolites) with full chemical rationales.
- **Q23 (Diagram Rendering):** T4 peripheral metabolic transformation map. Rendered via `/diagrams/exam4/q23_t4_metabolism_map.svg` with numbered pathway callouts (1–8) mapping: outer-ring 5'-deiodination to T3, inner-ring 5-deiodination to rT3, glucuronidation, ether cleavage, decarboxylation, and sulfation.

### 5.5 Guided Learning Sub-Modules Detail
1. **Sub-Module 1 (Lecture 12 - HPG & Gonadal Hormones): 18–20 Questions**
   - High-yield SAR summary card covering GnRH D-amino acid stabilization, V1a/V2 receptor pharmacology, 17α-ethinyl oral bioavailability, 19-norandrostane progestin SAR, SERM tissue selectivity mechanism, and aromatase binding mechanisms.
   - Question pool testing precise structural features, receptor selectivity, and metabolic transformations.
2. **Sub-Module 2 (Lecture 13 - Mineralocorticoids & Adrenocorticosteroids): 10–12 Questions**
   - High-yield SAR summary card covering 21-OH and 11β-OH essentiality, 18-aldehyde hemiketal equilibrium, 9α-fluoro electron-withdrawing enhancement of 11β-OH acidity, and eplerenone 9,11-epoxide sterics.
   - Question pool drilling aldosterone biosynthesis enzymes, spironolactone bioactivation to canrenone, and MR vs GR vs PR vs AR selectivity.
3. **Sub-Module 3 (Lecture 14 - Thyroid & Antithyroid Drugs): 14–16 Questions**
   - High-yield SAR summary card covering NIS iodide symporter inhibition by competitive anions (ClO4-, SCN-), TPO mechanism, perpendicular ring conformation of thyromimetics, 3'-position lipophilic pocket fitting (isopropyl > iodine), and thionamide tautomeric reactivity.
   - Question pool drilling step-by-step synthesis, thyromimetic SAR modifications, PTU vs methimazole clinical pharmacophore differences, and reactive intermediate hepatotoxicity.

### 5.6 MedChem Matrix Integration & Schema Enhancements (Approach A)
- `ReviewModule` interface extended with optional `sarSummaryCard?: { title: string; subtitle?: string; pearls: string[]; matrixFilterCategory?: string }`.
- When present, `DocumentQuestionItem` / `App.tsx` renders a collapsible summary card at the top of the module with a button:
  `<button onClick={() => handleOpenMatrix('Endocrine')}>📊 Open Endocrine MedChem Matrix</button>`.
- `App.tsx` updated to support `activeMatrixFilter` so opening the matrix from an Exam 4 module immediately filters the rows to the ~35+ endocrine drug entries.
- `Question` interface extended with optional `diagramUrl?: string` to support Q21 & Q23 diagrams cleanly.

---

## 6. Builder Calls Summary
1. **Q16 Potency Order:** Aligned strictly with Dr. Al-Horani's key: `3'-isopropyl-T2 > T3 > T4 >> rT3` (due to outer ring lipophilic pocket filling).
2. **Q7 Ranking Direction:** Preserved verbatim stem from Least Potent to Most Potent with explicit UI labels (`Rank 1: Least Potent` → `Rank 4: Most Potent`).
3. **Q21 & Q23 Diagrams:** Stored as clean, responsive SVGs in `public/diagrams/exam4/` and rendered above matching stems via `diagramUrl`.
4. **Q22 Multi-Metabolite Selection:** Modeled as a 2-bucket interactive classification matching question (`Hepatotoxic Reactive Intermediate` vs `Non-Toxic / Inactive Metabolite`).
5. **Dual-Access Schema:** Handled cleanly via optional `sarSummaryCard` on `ReviewModule` and filtered matrix navigation in `App.tsx`.
