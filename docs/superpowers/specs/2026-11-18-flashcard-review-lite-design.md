# Design Document: Flashcard Review Lite

**Date:** 2026-11-18  
**Topic:** Standalone High-Yield Flashcard Review Mini-App (`flashcard-review-lite`)  
**Status:** Draft / Pending Review

---

## 1. Intent & Problem Statement
The user requires a dedicated, lightweight, distraction-free study tool focused exclusively on active-recall flashcards for pharmacology and Top 200 medications. 

While the parent application (`medchem-review-platform`) provides powerful multi-modal medicinal chemistry capabilities (3D Mol* receptor visualization, PubChem audit engines, PDF lecture ingestion, and knowledge graphs), its complexity introduces cognitive overhead and startup latency when the primary objective is rapid flashcard drilling.

The user specifically struggled with exam questions covering:
- **Cardiovascular & Antihypertensives:** RAAS inhibitors (ACE inhibitors, ARBs), $\beta_1$-selective vs. non-selective beta-blockers, peripheral $\alpha_1$-blockers, central $\alpha_2$-agonists, and non-DHP CCBs.
- **Diuretics & Electrolytes:** Potassium-sparing combinations (*Dyazide* / triamterene), thiazides (*Hygroton* / chlorthalidone), loops, and IV potassium dilution / hyponatremia / renal failure contraindications.
- **Gout & Hyperuricemia:** Xanthine oxidase inhibitors (*Allopurinol* vs. *Febuxostat* and the CARES CV death warning) and microtubule inhibitors (*Colchicine*).
- **Antilipemics & CYP Interactions:** Statins and CYP3A4 inhibitors (*Clarithromycin* $\to$ rhabdomyolysis), along with statin hepatotoxicity testing (*Altoprev* fatigue + dark urine $\to$ LFTs).
- **Antithrombotics:** Direct Factor Xa inhibitors (*Apixaban*) and P2Y12 inhibitors (*Prasugrel* / *Effient* stroke/TIA contraindications).
- **Respiratory:** Long-Acting Muscarinic Antagonists (LAMAs like *Tiotropium*) and Leukotriene Receptor Antagonists (LTRAs like *Montelukast*).
- **Dermatologics:** Topical retinoids (*Adapalene*), topical corticosteroids (*Hydrocortisone butyrate*, *Triamcinolone*), and immune response modifiers (*Imiquimod*).
- **Vitamins & Analgesics:** B-complex vitamins (*Cyanocobalamin* B12 vs. *Folic acid* B9) and Opioid-APAP combinations (*Lortab*).

`flashcard-review-lite` will be a standalone mini-application providing a clean, focused, high-speed flashcard review environment dedicated to these therapeutic categories, launchable directly via a desktop shortcut on its own local port.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals:
1. **Standalone Application Directory**: Reside in a clean subfolder (`flashcard-review-lite/`) with an independent `package.json`, Vite configuration, React 19, and Tailwind CSS.
2. **Dedicated Port**: Run independently on port `5174` (or next available port if occupied) without interfering with the parent application running on port `3000` / `5173`.
3. **One-Click Desktop Launchers**: Create two distinct Windows batch launcher scripts on the user's Desktop (`C:\Users\Iaren\Desktop\`):
   - `Launch MedChem Review Platform.bat` (launches main app).
   - `Launch Flashcard Review Lite.bat` (launches mini-app and opens browser to `http://localhost:5174`).
4. **Curated High-Yield Dataset**: Include ~50–60 comprehensive drug monographs covering the 24 user-submitted drugs plus their key Top 200 therapeutic classmates.
5. **Interactive Flashcard Card Face**:
   - **Front Face**: Generic name, class pills, Quiz-by-Brand mode toggle, flip trigger.
   - **Back Face**: Brand names, exact pharmacologic subclass & receptor target, prominent FDA Boxed Warning banner (rose/amber styling), contraindications, drug-drug interactions (e.g. CYP3A4), and high-yield clinical pearls / mnemonics.
6. **Study Controls & Active Recall**:
   - Category filter pills for targeted drilling (e.g., "Cardiovascular", "Diuretics & Renal", "Gout & Musculoskeletal", "Respiratory", "All").
   - Spaced-repetition active recall queue: "Again" (re-queues card within session) vs. "Good" (marks mastered).
   - Shuffle deck button and session progress tracker (`X / Y Mastered`).
   - Keyboard shortcuts: `Space` (flip), `1` (Again), `2` (Good), `Left/Right Arrows` (navigate).

### Non-Goals & Anti-Goals:
- **No 3D WebGL / Mol* Canvas**: Excluded to ensure instantaneous startup, zero rendering lag, and low memory usage.
- **No Document Ingestion / PDF Parser / AI APIs**: The app operates 100% locally with zero external API dependencies or token costs.
- **No Heavy Server / Database Backend**: Persistent study progress (mastered cards, struggle counts) will use browser `localStorage`.
- **Anti-Goal**: Avoid cluttered nested modals and multi-step menus. The user lands directly on the flashcard deck upon launch.

---

## 3. Approaches Considered & Selected

- **Approach 1: Dedicated Standalone Vite + React Project in Subfolder (`flashcard-review-lite`) [SELECTED]**
  - *Pros:* Complete codebase and runtime decoupling; independent launcher script; polished React 19 + Tailwind UI; smooth 3D CSS card flipping.
  - *Trade-offs:* Requires its own lightweight `package.json` and dependencies in the subfolder.
- **Approach 2: Parallel "Lite" Build within the Existing Repository**
  - *Pros:* Shared `node_modules`, zero disk duplication.
  - *Trade-offs:* Coupled to parent repo scripts; potential build interference during parent upgrades.
- **Approach 3: Zero-Build Standalone Single-Page App (Vanilla HTML/JS)**
  - *Pros:* No node_modules, instant execution.
  - *Trade-offs:* Cumbersome state management for spaced-repetition filtering, harder to maintain styling parity.

The user explicitly selected **Approach 1**.

---

## 4. Architecture & Implementation Specification

### 4.1 Directory Structure
```text
c:\Users\Iaren\Downloads\mcp-review-app - Copy (2)\
├── flashcard-review-lite/
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── types/
│   │   │   └── flashcard.ts
│   │   ├── data/
│   │   │   └── curatedDrugMonographs.ts
│   │   └── components/
│   │       ├── FlashcardDeck.tsx
│   │       ├── FlashcardCard.tsx
│   │       ├── CategoryFilterBar.tsx
│   │       ├── SessionProgressBar.tsx
│   │       └── KeyboardShortcutsModal.tsx
│   └── launch.bat
```

### 4.2 Data Model (`src/types/flashcard.ts`)
```typescript
export type TherapeuticCategory = 
  | 'Cardiovascular & RAAS'
  | 'Diuretics & Electrolytes'
  | 'Gout & Musculoskeletal'
  | 'Antilipemics & Metabolic'
  | 'Antithrombotics'
  | 'Respiratory'
  | 'Dermatologics'
  | 'Vitamins & Analgesics';

export interface CuratedDrugMonograph {
  id: string;
  genericName: string;
  brandNames: string[];
  therapeuticCategory: TherapeuticCategory;
  pharmacologicSubclass: string;
  mechanismOfAction: string;
  commonIndications: string[];
  boxedWarning?: string;
  contraindications: string[];
  keyInteractions: string[];
  clinicalPearls: string[];
  commonAdverseEffects: string[];
  dosageForms: string[];
}
```

### 4.3 Curated Drug Catalog Scope (~55 Drugs)
1. **Cardiovascular & RAAS**:
   - ACEi: Enalapril (*Vasotec*), Lisinopril (*Prinivil/Zestril*), Ramipril (*Altace*).
   - ARBs: Irbesartan (*Avapro*), Losartan (*Cozaar*), Valsartan (*Diovan*).
   - $\beta_1$-Selective: Nebivolol (*Bystolic*), Metoprolol Succinate (*Toprol XL*), Metoprolol Tartrate (*Lopressor*), Atenolol (*Tenormin*), Bisoprolol (*Zebeta*).
   - Non-selective / $\alpha$-blockers: Carvedilol (*Coreg*), Labetalol (*Trandate*), Doxazosin (*Cardura*), Terazosin (*Hytrin*).
   - Central $\alpha_2$-Agonist: Clonidine (*Catapres*, *Catapres-TTS*).
   - Non-DHP CCB: Diltiazem (*Cardizem*), Verapamil (*Calan*).
   - DHP CCB: Amlodipine (*Norvasc*).
2. **Diuretics & Electrolytes**:
   - Thiazide / Thiazide-like: Chlorthalidone (*Hygroton*), Hydrochlorothiazide (*Microzide*).
   - Potassium-Sparing Combinations: Triamterene/HCTZ (*Dyazide*, *Maxzide*).
   - Loop Diuretics: Furosemide (*Lasix*), Bumetanide (*Bumex*).
   - Potassium & Mineral Supplements: Potassium Chloride (*Klor-Con*, *K-Tab*).
3. **Gout & Hyperuricemia**:
   - Xanthine Oxidase Inhibitors: Allopurinol (*Zyloprim*), Febuxostat (*Uloric*).
   - Microtubule Inhibitor: Colchicine (*Colcrys*).
4. **Antilipemics & Interactions**:
   - Statins: Lovastatin (*Altoprev*), Simvastatin (*Zocor*), Atorvastatin (*Lipitor*), Rosuvastatin (*Crestor*).
   - CYP3A4 / Macrolide Inhibitors: Clarithromycin (*Biaxin*).
   - Biguanides: Metformin (*Glucophage*).
5. **Antithrombotics**:
   - DOAC / Factor Xa: Apixaban (*Eliquis*), Rivaroxaban (*Xarelto*).
   - P2Y12 Antiplatelet: Prasugrel (*Effient*), Clopidogrel (*Plavix*).
6. **Respiratory**:
   - LAMA (Anticholinergic): Tiotropium (*Spiriva*), Umeclidinium (*Incruse Ellipta*).
   - LTRA: Montelukast (*Singulair*).
   - SABA / LABA: Albuterol (*ProAir*), Salmeterol (*Serevent*).
   - Inhaled Corticosteroid: Fluticasone (*Flovent*), Budesonide (*Pulmicort*).
7. **Dermatologics**:
   - Topical Retinoids: Adapalene (*Differin*), Tretinoin (*Retin-A*).
   - Topical Corticosteroids: Hydrocortisone Butyrate (*Locoid*), Triamcinolone Acetonide (*Kenalog*).
   - Immune Modifiers: Imiquimod (*Aldara*).
8. **Vitamins & Analgesics**:
   - Vitamins: Cyanocobalamin (*Vitamin B12* / *Nascobal*), Folic Acid (*Vitamin B9*), Thiamine (*Vitamin B1*), Pyridoxine (*Vitamin B6*).
   - Analgesics: Hydrocodone/APAP (*Lortab*, *Norco*), Oxycodone/APAP (*Percocet*).

### 4.4 Desktop Launchers Specification
Create batch files on `C:\Users\Iaren\Desktop\`:
1. `Launch Flashcard Review Lite.bat`:
   - Navigates to `c:\Users\Iaren\Downloads\mcp-review-app - Copy (2)\flashcard-review-lite`.
   - Checks if dependencies are installed (runs `npm install` if `node_modules` missing).
   - Starts Vite server on port `5174`.
   - Opens default browser to `http://localhost:5174`.
2. `Launch MedChem Review Platform.bat`:
   - Navigates to `c:\Users\Iaren\Downloads\mcp-review-app - Copy (2)`.
   - Starts main application server (`npm run dev`).
   - Opens browser to `http://localhost:3000` (or configured dev port).

---

## 5. What is Left to the Builder
- Specific color mappings for each category badge pill.
- CSS 3D transform details for the card flip animation.
- Handling port fallback if port 5174 is temporarily occupied.
- Adding a quick "Help / Keyboard Shortcuts" popup sheet (`?` key).

---

## 6. Review & Verification Criteria
1. `flashcard-review-lite` builds cleanly with zero TypeScript errors (`tsc --noEmit`).
2. Vite dev server boots on port `5174` with zero warnings.
3. Desktop launcher batch files execute cleanly from `C:\Users\Iaren\Desktop\`.
4. All 24 user-specified drugs plus their key Top 200 classmates are fully present with accurate clinical monographs.
5. High-visibility FDA Boxed Warning banner renders accurately when present and collapses cleanly when absent.
6. Spaced-repetition queue ("Again" / "Good") properly recycles cards until the user completes the deck.
