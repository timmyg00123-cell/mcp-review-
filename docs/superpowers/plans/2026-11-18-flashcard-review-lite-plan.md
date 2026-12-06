# Flashcard Review Lite Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a standalone, lightweight, active-recall flashcard study mini-app (`flashcard-review-lite`) running on port `5174` and focused on the 24 user-submitted medications plus their key Top 200 therapeutic classmates, accompanied by one-click Windows desktop launchers for both applications.

**Architecture:** A standalone React 19 + TypeScript + Vite project in `flashcard-review-lite/` with Tailwind CSS v4 styling, 3D CSS card-flipping mechanics, category filtering, and an active recall queue ("Again" / "Good") backed by `localStorage`. A pair of Windows `.bat` desktop scripts provide instant, one-click launching with browser auto-launch.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React, Windows Batch (`.bat`).

**Spec:** [docs/superpowers/specs/2026-11-18-flashcard-review-lite-design.md](file:///c:/Users/Iaren/Downloads/mcp-review-app%20-%20Copy%20(2)/docs/superpowers/specs/2026-11-18-flashcard-review-lite-design.md)

## Global Constraints

- **Application Directory:** Must be fully self-contained inside `c:\Users\Iaren\Downloads\mcp-review-app - Copy (2)\flashcard-review-lite\`.
- **Port:** Local Vite dev server must run on port `5174` with auto-fallback if port 5174 is busy (`strictPort: false`).
- **Dependencies:** React 19, TypeScript, Vite, Tailwind CSS, Lucide React. Zero external API calls, zero database servers.
- **Desktop Launchers:** Must create launchable Windows batch scripts directly on `C:\Users\Iaren\Desktop\`.
- **Card Scope:** All 24 user medications and their Top 200 classmates (56 drugs total) must be present with high-yield clinical monographs and high-visibility FDA Boxed Warning styling.

## Review Focus

1. **Card Flip State Reset on Navigation:** When advancing or re-queuing cards, the card must reset to its unflipped front face rather than remaining flipped.
2. **Empty Filter State:** If a user selects a category filter that has 0 cards remaining (all mastered), the UI must show a clean completion message rather than crashing or showing a blank screen.
3. **Session Mastery Completion:** When the active queue hits 0 (all cards marked "Good"), a celebratory completion view must appear with a 1-click "Study Again" / "Reset Session" button.
4. **Keyboard Event Leakage:** Keyboard shortcuts (`Space`, `1`, `2`, arrow keys) must not trigger duplicate actions or conflict with open modal dialogs.
5. **Port Conflict Recovery:** If port `5174` is occupied by another process, Vite must gracefully bind to the next available port and notify the user.

---

### Task 1: Scaffold `flashcard-review-lite` Project & Tooling

**Files:**
- Create: `flashcard-review-lite/package.json`
- Create: `flashcard-review-lite/tsconfig.json`
- Create: `flashcard-review-lite/vite.config.ts`
- Create: `flashcard-review-lite/index.html`
- Create: `flashcard-review-lite/src/index.css`
- Create: `flashcard-review-lite/src/main.tsx`

**Interfaces:**
- Produces: Working React 19 + Vite + TypeScript runtime scaffold bound to port `5174`.

- [x] **Step 1: Write `flashcard-review-lite/package.json`**
  Set up project name `"flashcard-review-lite"`, version `"1.0.0"`, scripts (`"dev": "vite --port 5174"`, `"build": "tsc && vite build"`, `"preview": "vite preview --port 5174"`), dependencies (`react`, `react-dom`, `lucide-react`), and devDependencies (`vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`, `typescript`, `@types/react`, `@types/react-dom`).

- [x] **Step 2: Write `flashcard-review-lite/vite.config.ts` and `tsconfig.json`**
  Configure Vite with `@vitejs/plugin-react` and `@tailwindcss/vite`, setting `server: { port: 5174, strictPort: false, open: true }`. Configure `tsconfig.json` with `"jsx": "react-jsx"`, `"moduleResolution": "bundler"`, `"target": "ES2022"`.

- [x] **Step 3: Write `flashcard-review-lite/index.html` and `src/index.css`**
  Set page title to `"Flashcard Review Lite - Top 200 High Yield"`. In `index.css`, include `@import "tailwindcss";` and custom utility classes for 3D card flip (`.perspective-1000 { perspective: 1000px; }`, `.transform-style-3d { transform-style: preserve-3d; }`, `.backface-hidden { backface-visibility: hidden; }`, `.rotate-y-180 { transform: rotateY(180deg); }`).

- [x] **Step 4: Write `flashcard-review-lite/src/main.tsx`**
  Standard React 19 root mounting to `document.getElementById('root')`.

- [x] **Step 5: Run installation and verify clean build**
  Run: `npm install` inside `flashcard-review-lite/` and verify `npm run build` exits with code 0.

---

### Task 2: Data Types & Curated 56-Drug Monograph Library

**Files:**
- Create: `flashcard-review-lite/src/types/flashcard.ts`
- Create: `flashcard-review-lite/src/data/curatedDrugMonographs.ts`

**Interfaces:**
- Produces: `CuratedDrugMonograph` interface, `TherapeuticCategory` union, and `CURATED_DRUG_MONOGRAPHS: CuratedDrugMonograph[]` containing 56 comprehensive drug entries.

- [x] **Step 1: Write `flashcard-review-lite/src/types/flashcard.ts`**
  Define `TherapeuticCategory` union type and `CuratedDrugMonograph` interface matching Section 4.2 of the design document.

- [x] **Step 2: Implement `CURATED_DRUG_MONOGRAPHS` across all 8 therapeutic categories**
  Curate 56 entries with generic names, brand names, category, subclass, MOA, indications, boxed warnings (e.g. Enalapril pregnancy, Dyazide hyperkalemia, Febuxostat CV death, Effient stroke/TIA, Montelukast neuropsychiatric, Metformin lactic acidosis), contraindications (e.g. potassium chloride in renal failure), interactions (e.g. clarithromycin + statins), and clinical pearls. Ensure all 24 drugs from the user's exam are included:
  1. *Colchicine*
  2. *Allopurinol*
  3. *Cyanocobalamin*
  4. *Lortab* (Hydrocodone/APAP)
  5. *Effient* (Prasugrel)
  6. *Apixaban*
  7. *Vasotec* (Enalapril)
  8. *Hygroton* (Chlorthalidone)
  9. *Dyazide* (Triamterene/HCTZ)
  10. *Bystolic* (Nebivolol)
  11. *Toprol XL* (Metoprolol Succinate)
  12. *Coreg* (Carvedilol)
  13. *Cardura* (Doxazosin)
  14. *Clarithromycin*
  15. *Metformin*
  16. *Lisinopril*
  17. *Locoid* (Hydrocortisone butyrate)
  18. *Nasonex* (Mometasone furoate)
  19. *Diltiazem*
  20. *Differin* (Adapalene)
  21. *Kenalog* (Triamcinolone acetonide)
  22. *Aldara* (Imiquimod)
  23. *Montelukast*
  24. *Tiotropium* (explicitly noted as Anticholinergic / LAMA)

- [x] **Step 3: Verification script**
  Run quick verification script to ensure all 56 drugs parse correctly and all 24 source drugs are present.

---

### Task 3: Interactive Flashcard Card Face Component

**Files:**
- Create: `flashcard-review-lite/src/components/FlashcardCard.tsx`

**Interfaces:**
- Consumes: `CuratedDrugMonograph` from `src/types/flashcard.ts`.
- Produces: `FlashcardCard: React.FC<{ monograph: CuratedDrugMonograph; isFlipped: boolean; onFlip: () => void; quizByBrand: boolean }>`

- [x] **Step 1: Implement Card Structure & 3D CSS Flip**
  Build outer container with `perspective-1000` and inner card container with `transform-style-3d transition-transform duration-500`.

- [x] **Step 2: Implement Front Card Face**
  - Prominent prompt: Displays Generic Name by default, or Brand Name(s) when `quizByBrand` is true.
  - Category badge pill with distinct color scheme per category.
  - Subtitle pill: "Click or press Space to reveal clinical monograph".
  - Boxed Warning icon pill on the front if the drug carries an FDA Black Box Warning.

- [x] **Step 3: Implement Back Card Face**
  - Header: Generic Name, Brand Names, Pharmacologic Subclass badge.
  - High-visibility Boxed Warning Banner (rose/red border with `AlertTriangle` icon) rendered only when `boxedWarning` is present.
  - Mechanism of Action section.
  - Common Indications badges.
  - Contraindications banner (`Ban` icon, highlighting renal failure for K+ and pregnancy for ACEi/ARBs).
  - Key Drug Interactions & Clinical Pearls (`Sparkles` icon, highlighting CYP3A4 inhibitors, contact dermatitis for patches, LFTs for statins).

---

### Task 4: Filter Bar, Progress Tracker & Keyboard Shortcut Modal

**Files:**
- Create: `flashcard-review-lite/src/components/CategoryFilterBar.tsx`
- Create: `flashcard-review-lite/src/components/SessionProgressBar.tsx`
- Create: `flashcard-review-lite/src/components/KeyboardShortcutsModal.tsx`

**Interfaces:**
- Produces:
  - `CategoryFilterBar`: Category tabs with badge counts and active selection callback.
  - `SessionProgressBar`: Visual progress bar (`X / Y Mastered`), remaining count, and Reset button.
  - `KeyboardShortcutsModal`: Hotkey reference dialog (`Space`, `1`, `2`, Arrow keys, `B`, `?`).

- [x] **Step 1: Implement `CategoryFilterBar`**
  Renders horizontal scrollable pills for "All Categories" and the 8 specific therapeutic categories. Highlights active category with blue/indigo accent.

- [x] **Step 2: Implement `SessionProgressBar`**
  Calculates percentage of mastered vs. remaining cards in the active session. Provides quick "Reset Progress" trigger with confirmation.

- [x] **Step 3: Implement `KeyboardShortcutsModal`**
  Modal triggered by `?` or a toolbar button explaining:
  - `Space` / `Enter`: Flip card
  - `1`: Mark "Again" (re-queues card)
  - `2`: Mark "Good" (marks card mastered)
  - `ArrowLeft` / `ArrowRight`: Navigate previous / next
  - `B`: Toggle Quiz-by-Brand mode
  - `Escape`: Close modal

---

### Task 5: Core Deck State & Spaced-Repetition Workflow in `App.tsx`

**Files:**
- Modify: `flashcard-review-lite/src/App.tsx`

**Interfaces:**
- Consumes: All components from Tasks 2, 3, and 4.
- Produces: Main application view with full study lifecycle (filtering, queue re-ordering, active recall grading, shuffle, and session completion screen).

- [x] **Step 1: State Setup & Active Queue Management**
  Initialize state for:
  - `selectedCategory`: string (`'All'` or specific category)
  - `activeQueue`: `CuratedDrugMonograph[]` (cards currently pending review)
  - `masteredIds`: `Set<string>` (persisted in `localStorage`)
  - `currentIndex`: number
  - `isFlipped`: boolean
  - `quizByBrand`: boolean

- [x] **Step 2: Active Recall Grading ("Again" / "Good")**
  - **"Again" (Key `1`)**: Keep card in queue (re-insert 3 positions ahead or at the end of the active queue), increment struggle counter, flip back to front, advance to next card.
  - **"Good" (Key `2`)**: Add card ID to `masteredIds`, remove from `activeQueue`, flip back to front, advance to next card.

- [x] **Step 3: Navigation & Controls**
  - Card shuffle function using Fisher-Yates algorithm.
  - Category switching: Filter pool, rebuild active queue, reset index to 0, reset `isFlipped` to false.
  - Global `keydown` listener bound to `window`.

- [x] **Step 4: Completion Screen**
  When `activeQueue.length === 0`, display celebration screen with summary stats: total mastered, struggle review counts, and a prominent button to "Restart Session" or "Review Stumbled Drugs".

---

### Task 6: Windows Desktop Launcher Scripts

**Files:**
- Create: `flashcard-review-lite/launch.bat`
- Create: `C:\Users\Iaren\Desktop\Launch Flashcard Review Lite.bat`
- Create: `C:\Users\Iaren\Desktop\Launch MedChem Review Platform.bat`

**Interfaces:**
- Produces: Double-clickable Windows batch files on the Desktop that start the local servers and auto-open the default browser.

- [x] **Step 1: Write `flashcard-review-lite/launch.bat`**
  Navigates to the mini-app folder, checks if `node_modules` exists (runs `npm install` if absent), starts `npm run dev`, and launches `http://localhost:5174`.

- [x] **Step 2: Write `C:\Users\Iaren\Desktop\Launch Flashcard Review Lite.bat`**
  Points directly to `c:\Users\Iaren\Downloads\mcp-review-app - Copy (2)\flashcard-review-lite`, starts the dev server in a new labeled command window (`title Flashcard Review Lite Server`), waits 2 seconds, and launches `http://localhost:5174` in the default browser.

- [x] **Step 3: Write `C:\Users\Iaren\Desktop\Launch MedChem Review Platform.bat`**
  Points directly to `c:\Users\Iaren\Downloads\mcp-review-app - Copy (2)`, starts the main server (`npm run dev`), and opens `http://localhost:3000` (or Vite port `5173`).

---

### Task 7: End-to-End Build, Test & Launch Verification

**Files:**
- All created files.

- [x] **Step 1: TypeScript compilation check**
  Run: `cd "c:\Users\Iaren\Downloads\mcp-review-app - Copy (2)\flashcard-review-lite" && npm run build`
  Expected: Clean compilation with 0 errors.

- [x] **Step 2: Server startup test**
  Run: `npm run preview` or start dev server and verify HTTP response at `http://localhost:5174`.

- [x] **Step 3: Desktop shortcuts verification**
  Verify both `.bat` files exist on `C:\Users\Iaren\Desktop\` with valid paths and commands.
