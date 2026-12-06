# Exam 4 Endocrine Medicinal Chemistry Review Suite Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete, interactive Medicinal Chemistry review suite for Exam 4 (Endocrine System) comprising a 23-question verbatim master exam, three lecture-aligned guided learning sub-modules (~42–48 questions total), an updated MedChem Matrix dataset, and dual-access SAR summaries.

**Architecture:** Extend existing `ReviewModule`, `Question`, and `ChemicalStructure` TypeScript data contracts. Author curated chemical structures with valid SMILES for ~35+ endocrine entities. Provide crisp vector diagram assets for thyroid cell synthesis and T4 metabolism. Register `exam_4` in `EXAM_DEFINITIONS` and wire into `App.tsx` with filtered MedChem Matrix integration.

**Tech Stack:** React 18, TypeScript, Tailwind CSS, TanStack React Query, Lucide icons, RDKit.js.

**Spec:** [docs/superpowers/specs/2026-11-25-exam4-review-module-design.md](file:///c:/Users/Iaren/Downloads/mcp-review-app%20-%20Copy%20%282%29/docs/superpowers/specs/2026-11-25-exam4-review-module-design.md)

## Global Constraints
- Target Framework: React 18, TypeScript 5, Vite, Tailwind CSS.
- Zero Regressions: Existing Exam 1, Exam 2, and Exam 3 modules must remain untouched and fully operational.
- Chemical Accuracy: All SMILES strings must have explicit stereocenters where relevant (17α-ethinyl, 5α-androstane, D-amino acids in GnRH, thyromimetic perpendicular diphenyl ethers, thionamide tautomers).
- Question Fidelity: Questions 1–23 in the Master Review module must preserve Dr. Al-Horani's verbatim stems, answer options, matching sets, and diagrams from `Reviews.pdf`.
- TypeScript Strictness: Must pass `npx tsc --noEmit` without errors.

## Review Focus
- **Thyroid anti-goiter ranking (Q16):** Ensure 3'-isopropyl-T2 is ranked above T3 (`3'-iPr-T2 > T3 > T4 >> rT3`) matching Dr. Al-Horani's annotated key.
- **Androgen potency ranking direction (Q7):** Ensure Rank 1 is evaluated as Least Potent (Dimethisterone) and Rank 4 as Most Potent (DHT) matching verbatim prompt.
- **Biological diagram rendering (Q21 & Q23):** Ensure SVG diagrams render crisply on mobile/desktop and all callout labels (a–g and 1–8) are clearly legible.
- **Methimazole multi-metabolite matching (Q22):** Ensure all 6 metabolites evaluate correctly against the two categories (`Hepatotoxic Reactive Intermediate` vs `Non-Toxic / Inactive Metabolite`).
- **Dual-Access Matrix Navigation:** Ensure clicking `[📊 Open Endocrine MedChem Matrix]` filters the matrix table cleanly to endocrine drugs without resetting user quiz progress.

---

### Task 1: Type Definitions and Schema Support for Diagrams & Dual-Access Matrix

**Files:**
- Modify: `src/types/reviewModule.ts`
- Modify: `src/types/examTypes.ts`
- Modify: `src/components/DocumentQuestionItem.tsx`
- Modify: `src/App.tsx`

**Steps:**
- [ ] Add optional `diagramUrl?: string` and `diagramAlt?: string` to `Question` interface in `src/types/reviewModule.ts`.
- [ ] Add optional `sarSummaryCard?: { title: string; subtitle?: string; pearls: string[]; matrixFilterCategory?: string }` to `ReviewModule` interface in `src/types/reviewModule.ts`.
- [ ] Add optional `rankingLabels?: { top: string; bottom: string }` to `Question` interface in `src/types/reviewModule.ts` to support custom ranking endpoint labels.
- [ ] Register `exam_4` definition in `EXAM_DEFINITIONS` in `src/types/examTypes.ts` with modules: `exam4_master_review`, `exam4_submodule_hpg_gonadal`, `exam4_submodule_mineralocorticoids`, and `exam4_submodule_thyroid`.
- [ ] In `src/components/DocumentQuestionItem.tsx`, update question header rendering to display `question.diagramUrl` as a responsive image/figure when present.
- [ ] In `src/components/DocumentQuestionItem.tsx`, update ranking UI to render `question.rankingLabels.top` and `question.rankingLabels.bottom` if specified.
- [ ] In `src/App.tsx`, render the collapsible `sarSummaryCard` above question sections when present on the active module, including the `[📊 Open Endocrine MedChem Matrix]` button with filtered navigation.
- [ ] Verify TypeScript compiles cleanly: `npx tsc --noEmit`.

---

### Task 2: Vector Diagram Assets for Thyroid Biosynthesis and T4 Metabolism

**Files:**
- Create: `public/diagrams/exam4/q21_thyroid_biosynthesis.svg`
- Create: `public/diagrams/exam4/q23_t4_metabolism_map.svg`

**Steps:**
- [ ] Create directory `public/diagrams/exam4/`.
- [ ] Author `q21_thyroid_biosynthesis.svg`: High-resolution vector diagram representing thyroid follicle cell, basal membrane (NIS symporter `a`, capillary blood with Iodide), apical membrane (Pendrin transporter `b`, TPO peroxidase `c`), follicular lumen colloid (`d`), pinocytosis/megalin endocytosis (`e`), MCT8 transporter (`f`), and plasma binding proteins TBG/TTR/HSA (`g`).
- [ ] Author `q23_t4_metabolism_map.svg`: Clean vector metabolic pathway diagram showing Thyroxine (T4) central structure with 8 numbered transformation arrows:
  - Arrow 1: Outer-ring 5'-deiodination by D1/D2 to active T3.
  - Arrow 2: Inner-ring 5-deiodination by D3 to inactive reverse T3 (rT3).
  - Arrow 3: Phenolic 4'-O-glucuronidation.
  - Arrow 4: Phenolic 4'-O-sulfonation.
  - Arrow 5: Alanine side-chain oxidative decarboxylation to Tetrac (T4A).
  - Arrow 6: Alanine deamination to pyruvic acid derivative.
  - Arrow 7: Diphenyl ether bond cleavage.
  - Arrow 8: Sequential deiodination to T2/T1/Thyronine (T0).
- [ ] Verify SVG assets load cleanly in the browser.

---

### Task 3: Author Endocrine Chemical Structures & MedChem Matrix Dataset

**Files:**
- Create: `src/data/exam4/exam4Structures.ts`
- Create: `src/data/exam4/exam4MatrixData.ts`

**Steps:**
- [ ] Author `exam4Structures.ts` containing ~35+ curated `ChemicalStructure` records with verified SMILES, IUPAC/names, formulas, molecular weights, PubChem CIDs, primary targets, and pharmacophore tags:
  - Hypothalamic/Pituitary: Elagolix, Relugolix, Conivaptan, Tolvaptan, Oxytocin, Vasopressin.
  - Estrogens: 17β-Estradiol, Estrone, Estriol, Mestranol, Ethinyl Estradiol, Estradiol Cypionate, Estradiol Valerate, Estropipate, Diethylstilbestrol (DES), Fulvestrant, Tamoxifen, Raloxifene, Bazedoxifene.
  - Progestins: Progesterone, Medroxyprogesterone acetate, Megestrol acetate, Norethindrone, Levonorgestrel, Drospirenone, Brexanolone, Mifepristone, Ulipristal.
  - Androgens: Testosterone, Dihydrotestosterone (DHT), Methyltestosterone, Fluoxymesterone, Finasteride, Dutasteride, Bicalutamide, Enzalutamide, Abiraterone acetate.
  - Aromatase & Modulators: Anastrozole, Letrozole, Exemestane, Fezolinetant.
  - Corticosteroids: Aldosterone, Deoxycorticosterone, Fludrocortisone, Spironolactone, Canrenone, Eplerenone.
  - Thyroids & Antithyroids: L-Tyrosine, MIT, DIT, Levothyroxine (T4), Liothyronine (T3), Reverse T3 (rT3), 3'-Isopropyl-3,5-diiodothyronine (3'-iPr-T2), Methimazole, Propylthiouracil (PTU), Perchlorate, Thiocyanate.
- [ ] Author `exam4MatrixData.ts` containing `MedChemMatrixRow` records for each drug with chemicalClass, pharmacologicalTarget, drugState (Active vs Prodrug), reversibility, route, metabolism, keySarPearl, and majorToxicityOrLimitation.
- [ ] Test SMILES validity using RDKit canonical parse check.

---

### Task 4: Author Master Exam 4 Review Module (Verbatim Questions 1–23)

**Files:**
- Create: `src/data/exam4/exam4MasterModule.ts`

**Steps:**
- [ ] Author all 23 questions from `Reviews.pdf` preserving verbatim text, figures, and choices:
  - Q1: GnRH decapeptide agonist vs antagonist mechanism (downregulation of receptors).
  - Q2: Nonpeptide GnRH receptor antagonists (Elagolix & Relugolix structures, indications, CYP3A4 metabolism).
  - Q3: Anterior pituitary hormones matching (GH, Prolactin, ACTH, TSH, FSH, LH).
  - Q4: Posterior pituitary nonapeptides (Oxytocin vs. Vasopressin structural differences at positions 3 and 8).
  - Q5: V2 vasopressin antagonists (Tolvaptan, Conivaptan structures, benzazepine core, SAR, hepatotoxicity BBW).
  - Q6: Estrogen potency ranking (17β-Estradiol > Estrone > Estriol > Estradiol-3-sulfate).
  - Q7: Androgen activity ranking (Least to Most: Dimethisterone < Androstenedione < Testosterone < DHT) with `rankingLabels: { top: "Least Potent (Rank 1)", bottom: "Most Potent (Rank 4)" }`.
  - Q8: Estrogen prodrugs & derivatives matching (Mestranol, Estradiol cypionate, Estropipate, DES).
  - Q9: Progestin generations classification (Pregnane, estranes, gonanes, drospirenone, Brexanolone).
  - Q10: Gonadal SAR & derivatives matching (Megestrol acetate, Mifepristone, Quinestrol, Ulipristal).
  - Q11: Steroidal modulators (Fulvestrant SERD, Exemestane irreversible aromatase inhibitor, Abiraterone CYP17A1, Finasteride 5α-reductase, DHEA/Prasterone).
  - Q12: Nonsteroidal modulators (Bazedoxifene SERM, Ketoconazole, Bicalutamide/Enzalutamide, Fezolinetant NK3, Letrozole).
  - Q13: Mineralocorticoid potency ranking (Aldosterone > Fludrocortisone > Deoxycorticosterone > Cortisol).
  - Q14: Aldosterone antagonists (Spironolactone 17-spirolactone, Canrenone, Eplerenone 9,11α-epoxide).
  - Q15: Thyroid amino acid precursor (L-tyrosine).
  - Q16: Anti-goiter thyromimetic potency ranking (`3'-isopropyl-T2 > T3 > T4 >> rT3`).
  - Q17: Thyroid biochemistry & physiology statements (TPO, DUOX2, TR receptors, 123I vs 131I).
  - Q18: Thionamides (Methimazole vs. PTU: 5'-deiodinase inhibition, pregnancy trimesters, protein binding).
  - Q19: T3 vs T4 pharmacological properties (Potency, receptor affinity, half-life, secretion ratio).
  - Q20: Thyroid hormone replacement preparations (Levothyroxine, Liothyronine, Liotrix 4:1, Desiccated).
  - Q21: Thyroid biosynthesis diagram matching using `/diagrams/exam4/q21_thyroid_biosynthesis.svg` (a–g).
  - Q22: Methimazole reactive metabolites 2-bucket classification (sulfenic acid, sulfinic acid, glyoxal vs stable).
  - Q23: T4 metabolism pathway diagram matching using `/diagrams/exam4/q23_t4_metabolism_map.svg` (1–8).
- [ ] Provide multi-tier feedback on every question (Direct Answer, Chemical Mechanism & SAR, Distractor Analysis).

---

### Task 5: Author Guided Sub-Module 1: Hypothalamic, Pituitary & Gonadal Hormones

**Files:**
- Create: `src/data/exam4/exam4SubmoduleHPG.ts`

**Steps:**
- [ ] Configure `sarSummaryCard` with high-yield SAR rules:
  - GnRH decapeptide sequence, D-amino acid substitution at Gly6 (D-Leu, D-Ser), C-terminal ethylamide.
  - V2 receptor antagonist benzazepine pharmacophore; Conivaptan nonselective V1a/V2 vs Tolvaptan selective V2.
  - Estrogen pharmacophore: phenolic A-ring, 17β-OH, 17α-ethinyl stabilization preventing 16-hydroxylation/oxidation.
  - Progestin generations: Estranes (Norethindrone) vs Gonanes (Levonorgestrel) vs Drospirenone (antimineralocorticoid).
  - SERM tissue selectivity (helix 12 steric displacement) vs SERD pure antiestrogen degradation.
  - Type I steroidal (Exemestane, mechanism-based suicide) vs Type II nonsteroidal (Letrozole, reversible heme coordination) aromatase inhibitors.
- [ ] Author 18–20 focused medicinal chemistry questions covering Lecture 12 concepts.
- [ ] Wire launcher button `matrixFilterCategory: 'Endocrine'`.

---

### Task 6: Author Guided Sub-Module 2: Mineralocorticoids & Adrenocorticosteroids

**Files:**
- Create: `src/data/exam4/exam4SubmoduleCorticoids.ts`

**Steps:**
- [ ] Configure `sarSummaryCard` with high-yield SAR rules:
  - Mineralocorticoid pharmacophore: C3 ketone, C4-C5 double bond, C20 ketone, C21 hydroxyl, C11β hydroxyl.
  - Aldosterone 18-aldehyde hemiketal tautomeric equilibrium protecting 11β-OH from 11β-HSD2 oxidation.
  - 9α-fluorination electronic inductive effect strengthening 11β-OH hydrogen bonding and boosting salt retention 300-fold (Fludrocortisone).
  - 17-spirolactone antagonist requirement and metabolic lactone opening.
  - Spironolactone 7α-acetylthio cleavage to active Canrenone; off-target progesterone and androgen receptor binding causing endocrine side effects.
  - Eplerenone 9,11α-epoxide conferring selective MR antagonism without gynecomastia or sexual dysfunction.
- [ ] Author 10–12 focused medicinal chemistry questions covering Lecture 13 concepts.

---

### Task 7: Author Guided Sub-Module 3: Thyroid & Antithyroid Agents

**Files:**
- Create: `src/data/exam4/exam4SubmoduleThyroid.ts`

**Steps:**
- [ ] Configure `sarSummaryCard` with high-yield SAR rules:
  - NIS 2Na+/I- symport mechanism; competitive monovalent anion inhibitors (Perchlorate ClO4-, Thiocyanate SCN-).
  - TPO heme-peroxidase: Iodide oxidation (I- to I+ or hypoiodite), iodination of tyrosyls to MIT/DIT, and oxidative coupling.
  - Thyromimetic SAR: L-alanine stereochemistry, bridging atom angle (~120°), mutually perpendicular aromatic rings (3,5-diiodo steric hindrance), 3'-position lipophilicity (isopropyl > iodine >> hydrogen).
  - Thionamide thiocarbamide tautomerism; S-oxygenation; PTU 6-propyl chain conferring peripheral 5'-deiodinase inhibition and high albumin binding.
  - Methimazole bioactivation to toxic sulfenic acid (RSOH) and glyoxal causing severe idiosyncratic liver injury.
- [ ] Author 14–16 focused medicinal chemistry questions covering Lecture 14 concepts.

---

### Task 8: Module Aggregator, Registry, and Integration Verification

**Files:**
- Create: `src/data/exam4ReviewModuleData.ts`
- Modify: `src/utils/moduleStorage.ts`
- Modify: `src/components/MedChemMatrix.tsx`

**Steps:**
- [ ] Author `src/data/exam4ReviewModuleData.ts` exporting:
  - `exam4MasterReviewModule`
  - `exam4SubmoduleHPG`
  - `exam4SubmoduleCorticoids`
  - `exam4SubmoduleThyroid`
  - `allExam4Structures`
  - `allExam4MatrixRows`
- [ ] In `src/utils/moduleStorage.ts`, register the 4 Exam 4 modules in `BUILT_IN_MODULES` so they load automatically on initial startup or reset.
- [ ] In `src/components/MedChemMatrix.tsx`, add `Endocrine` filter tab and merge `allExam4MatrixRows` into comparison view.
- [ ] Run full TypeScript compilation: `npx tsc --noEmit`.
- [ ] Run Vite build check: `npm run build` (or verify in running dev server).
- [ ] Verify Exam 4 appears in exam selector and all 4 modules (Master + 3 guided sub-modules) render seamlessly with diagrams, structures, and matrix links.
