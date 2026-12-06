# Design Specification: Brand/Generic Drug Search & Collapsible Cumulative Deck Selector

**Date:** 2026-11-25  
**Target Applications:**  
1. Main MedChem Review Platform (`src/`)  
2. Standalone `flashcard-review-lite` (`flashcard-review-lite/`)

---

## 1. Intent & Why

When studying pharmacology and medicinal chemistry, a student frequently encounters a drug name (brand or generic) they have forgotten a key detail about—such as a boxed warning, mechanism, or subclass exception. Right now, neither app provides a fast way to look up a specific drug across decks, see where it lives, jump straight to its card, and immediately browse neighboring drugs in the same therapeutic class to reinforce class-wide patterns and close knowledge gaps.

This design introduces two tightly integrated capabilities in **both** apps using the user-selected **Option C** layout:
1. **Always-Visible Compact Brand/Generic Search Bar:** Instant lookup by generic name, brand name(s), or therapeutic class/section. Clearly reports whether the drug is in the **current deck** (active or already mastered/suspended) or lives in **another deck**, with one-click navigation into that card's deck or a comprehensive **All Drugs** deck.
2. **Collapsible 7-Item Cumulative Deck Selector Rail + Selection Vignette:** A toggleable side-by-side navigator showing **3 cards before + selected card + 3 cards next** on the left (with seamless wrap-around wheel scroll and Left/Right arrow navigation, plus distinct color-coded borders per therapeutic section) and a **selection vignette** on the right displaying quick clinical context and jump/class-study actions.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- Instant, case-insensitive search matching both **generic** and **brand** names (including multi-brand drugs like `Prinivil / Zestril`, `Dyazide / Maxzide`, `Spiriva HandiHaler / Respimat`).
- Clear deck-membership status in search results and vignette:
  - **In Current Deck** (active in queue)
  - **In Current Deck · Mastered** (or Suspended)
  - **In `<Deck / Category Name>`** (not in current deck/filter)
- One-click navigation:
  - Jump straight to the card if it is in the current deck.
  - Switch to the card's native deck/category (landed on that card) OR open it in a comprehensive **All Drugs** deck so the student can keep reviewing classmates.
- Seamless **3-before / selected / 3-next** scrollable and arrow-key navigable selector with color-coded section borders and a live selection vignette on the right.
- Global quick-jump from the main platform's top `Navbar` directly into the Practice Lab flashcard for any searched drug.
- Preserve `flashcard-review-lite` as a 100% standalone, zero-external-dependency mini-app that is ready to grow into a comprehensive course flashcard tool.

### Non-Goals
- Fuzzy/typo-tolerant external search engines (e.g., Fuse.js or Algolia)—fast normalized substring + prefix ranking is sufficient for 57–400 drugs.
- Rebuilding the spaced-repetition algorithms or replacing existing category/taxonomy filter drawers.
- Adding backend API endpoints or database tables for search.

### Anti-Goals
- **Destroying mastery progress on lookup:** Searching for and reviewing an already-mastered card must **never** wipe out the user's saved mastery state for the rest of the deck.
- **Hotkey collisions:** Arrow keys (`ArrowLeft`/`ArrowRight`) or `/` in the search input must never accidentally flip cards or grade cards while the user is typing or navigating the selector rail.
- **Cross-project coupling:** `flashcard-review-lite` must not import files from `../src/`.

---

## 3. Constraints
- **Main App (`src/`):** React 19, Vite, Tailwind CSS v4, TypeScript, Lucide React. Flashcards live in `PracticeLabView` (`src/components/PracticeLabView.tsx`) and `StructureFlashcardDeck` (`src/components/StructureFlashcardDeck.tsx`). Decks are `curriculum` (`harvestCumulativeFlashcards`) and `top200` (`getTop200Flashcards`), plus `resolveTopDrugClinicalMonograph` for brand names, boxed warnings, and pearls.
- **Lite App (`flashcard-review-lite/`):** Standalone React 19, Vite 6, Tailwind CSS v4, TypeScript 5.7, Lucide React, bound to port `5174`. Data is `CURATED_DRUG_MONOGRAPHS` (`CuratedDrugMonograph[]`) across 8 `TherapeuticCategory` sections.

---

## 4. Approaches Considered

| Approach | Description | Tradeoffs |
| :--- | :--- | :--- |
| **Approach 1: Native Components in Both Apps, Shared UX Contract *(Selected)*** | Build dedicated search index + compact search bar + collapsible 7-item rail in `src/` (plus `Navbar` quick-jump and `'all'` deck mode) and matching standalone components in `flashcard-review-lite/`. | Slight UI code duplication, but preserves `flashcard-review-lite` as 100% self-contained with zero build coupling and lets each app natively render its own data model (`FlashcardItem` vs. `CuratedDrugMonograph`). |
| **Approach 2: Shared Monorepo UI Package** | Extract shared search/rail components into a common folder wired via Vite path aliases. | Single UI source of truth, but breaks `flashcard-review-lite` portability and requires heavy adapter layers between `FlashcardItem` and `CuratedDrugMonograph`. |
| **Approach 3: Main App First, Port Later** | Implement only in the main app first, then port to `flashcard-review-lite` in a separate phase. | Faster single-app iteration, but leaves `flashcard-review-lite` without the feature until a second pass. |

**Selected:** **Approach 1** (approved by user) to deliver consistent Option C UX across both apps immediately while keeping `flashcard-review-lite` cleanly decoupled.

---

## 5. Detailed Design — Main MedChem Review Platform (`src/`)

### 5.1 Comprehensive `'all'` Deck Mode (`PracticeLabView.tsx`)
Extend `FlashcardDeckMode` from `'curriculum' | 'top200'` to:
```ts
export type FlashcardDeckMode = 'curriculum' | 'top200' | 'all';
```
- `allDrugsCards`: Deduplicated union of `harvestedCards` and `top200Cards` keyed by normalized generic name (`drugName.toLowerCase().trim()`). When a drug appears in both Curriculum and Top 200, prefer the Curriculum `FlashcardItem` (preserving exam module linkage and structure) while retaining Top 200 clinical monograph resolution via `resolveTopDrugClinicalMonograph`.
- Add an **"All Drugs"** preset pill alongside **Curriculum** and **Top 200** in `PracticeLabView`.
- *(Design call)* `'all'` mode uses `storageKey={FLASHCARD_STORAGE_KEY}` and supports the `Structure` / `Clinical` render toggle: cards with a Top 200 clinical monograph render `TopDrugClinicalCard` in clinical mode, while curriculum-only drugs without a Top 200 monograph gracefully fall back to `StructureFlashcardCardFace`.
- *(Design call)* Update `cardMatchesTaxonomyMultiFilter` (`src/utils/therapeuticClassFilter.ts`) so that when all classes are selected (or via an `"Other / Curriculum"` uncategorized bucket), curriculum-only drugs lacking a `therapeuticClassNumber` are **never silently dropped** in `'all'` mode.

### 5.2 Cross-Deck Drug Search Index (`src/utils/drugDeckSearch.ts`)
Pure utility module that builds a searchable catalog from `harvestedCards` (scoped to `activeExamId` / `examModules`), `top200Cards` (250 drugs), and `resolveTopDrugClinicalMonograph`:
- **Indexed fields per entry (`DrugSearchEntry`):**
  - `id: string` (`structureId`)
  - `genericName: string`
  - `brandNames: string[]` (extracted from `resolveTopDrugClinicalMonograph(card.drugName)?.brandNames` and/or structure aliases)
  - `sectionLabel: string` (therapeutic class name or curriculum module label)
  - `sectionKey: string` (class number or curriculum `moduleId` for section filtering)
  - `sectionColor: string` (deterministic hex/accent token mapped by section)
  - `subclass: string`
  - `decks: Array<'curriculum' | 'top200'>` (which decks contain this drug)
  - `boxedWarning?: string`
  - `pearl?: string`
- **Status Resolution (`resolveCardStatus`) *(Design call)*:**
  Accurate to `StructureFlashcardDeck`'s real queue model (where `buildCandidateQueue` excludes `isSuspended`, while `state === 'mastered'` cards stay in `activeQueue` and `currentIndex` advances monotonically):
  1. `'in-active-queue'` &mdash; Present in current `activeQueue` at index $\ge$ `currentIndex` &rarr; Badge: `In Current Deck`
  2. `'in-deck-mastered'` &mdash; In current deck pool and either `state === 'mastered'` or already graded earlier this session (`idx < currentIndex`) &rarr; Badge: `In Current Deck · Mastered`
  3. `'in-deck-suspended'` &mdash; `isSuspended === true` &rarr; Badge: `In Current Deck · Suspended`
  4. `'in-deck-filtered'` &mdash; In current deck pool but excluded by active class/module filter &rarr; Badge: `In Current Deck · Filtered Out`
  5. `'other-deck'` &mdash; Only exists in the other deck &rarr; Badge: `In Top 200 Deck` / `In Curriculum Deck`
- **Matching & Ranking:** Prefix match on generic or brand name ranks above substring match; case-insensitive; ignores punctuation/extra spaces.

### 5.3 Always-Visible Compact Search Bar (`src/components/DrugDeckSearchBar.tsx`)
- Sits cleanly in the flashcard header bar of `PracticeLabView` / `StructureFlashcardDeck`.
- Shortcut: Pressing `/` (when not typing in another input) focuses the search bar; `Escape` clears/closes dropdown.
- Shows live dropdown results (up to 8 visible, scrollable) with:
  - Generic name + Brand name(s)
  - Color-coded section pill
  - Deck membership status badge (`In Current Deck`, `Mastered`, `Filtered Out`, or `In Top 200 / Curriculum`)
  - Direct action on click / `Enter`:
    - If in current deck &rarr; jumps directly to that card.
    - If in another deck &rarr; offers two quick actions: **"Open in `<Deck>`"** (default on Enter/click) and **"Open in All Drugs"**.

### 5.4 Global Navbar Quick-Search (`src/components/Navbar.tsx` & `src/App.tsx`)
- Add a compact search trigger button/input in `Navbar` (`Search Drugs...` with `/` or `Ctrl+K` hint) that opens the same `DrugDeckSearchBar` dropdown across any tab (`document-review`, `matrix`, `knowledge-graph`, `dashboard`, `3d-lab`, `guided-learning`).
- *(Design call)* Hidden/disabled while `examStatus === 'active'` (matching how Practice Lab is gated during blind exams), and indexes `examModules` (active exam's curriculum) + the full Top 200 deck.
- Selecting a drug from outside Practice Lab automatically switches `activeTab` to `'practice-lab'`, activates the `'flashcards'` sub-tab, selects the appropriate `deckMode` (`curriculum`, `top200`, or `all`), and passes `targetCardId` to jump straight to that drug's card.

### 5.5 Collapsible 7-Item Cumulative Deck Selector Rail (`src/components/CumulativeDeckSelectorRail.tsx`)
- **Catalog Scope (User-Decided):** Scrolls through the **entire all-drugs catalog** across every deck and therapeutic section (deduplicated union of Curriculum + Top 200), so you can browse seamlessly across classes and jump directly into any deck from the vignette.
- **Filter + Sort Controls (User-Decided):** Built directly into the rail header:
  - **Filter popover/dropdown:** Scope (`All Drugs` [default] | `Current Deck Only` | specific therapeutic section/class | `Boxed Warning Only`).
  - **Sort popover/dropdown:** `By Section / Class` *(default — keeps classmates adjacent with color-coded borders)* | `A–Z Generic` | `A–Z Brand`.
- **Toggle Control:** A `"Deck Navigator"` button next to the compact search bar toggles the rail open/collapsed (persisted in `localStorage` under `mcp_deck_selector_rail_open`, defaulting to collapsed so the flashcard stays uncluttered until opened).
- **Layout when Expanded:**
  - **Left Column (7-Item Window):** Displays **3 cards before + selected card (center, offset 0) + 3 cards next** from the filtered/sorted catalog.
    - **Seamless Wrap-Around:** Scrolling past the end wraps seamlessly to the start (and vice versa) when > 1 card exists. If the filtered list has `< 7` cards, renders only the unique cards without duplicate clones.
    - **Visual Depth & Color-Coded Sections:** Each item has a 4px color-coded left border and section badge matching its therapeutic class/section. Outer items (`±3`, `±2`, `±1`) step smoothly in opacity and scale; the center selected item (`0`) gets a full-contrast border in its section color + elevation ring.
    - **Controls:** Mouse wheel scroll over the list, click any item to center it, and **`ArrowLeft` / `ArrowRight`** (plus `ArrowUp` / `ArrowDown`) when the rail is open and focused so arrow keys navigate the rail seamlessly without colliding with flashcard hotkeys.
  - **Right Column (Selection Vignette):**
    - Top border tinted with the active drug's section color.
    - Displays Generic Name, Brand Name(s), Subclass + Section, Deck Status badge, FDA Boxed Warning callout (if present), and a concise Clinical Pearl / MOA snippet.
    - Action buttons:
      - If in current deck: **"Jump to This Card"** + **"Study `<Section>` Class"**
      - If in another deck: **"Switch to `<Deck>` & Open"** + **"Open in All-Drugs Deck"**
- **Sync with Active Flashcard:** When the user jumps to a card or flips through the deck, the rail automatically centers on the current card so neighboring classmates are always visible.

### 5.6 Jump-to-Card & Section-Study Behavior in `StructureFlashcardDeck.tsx`
- Add optional props: `targetCardId?: string | null`, `onTargetCardHandled?: () => void`, `sessionSectionFilter?: { type: 'taxonomy'; classNumber: number } | { type: 'curriculum'; moduleId: string } | null`, and `onClearSessionSectionFilter?: () => void`.
- *(Design call)* **Non-destructive Jump:**
  1. If `targetCardId` is in `activeQueue` at `idx >= currentIndex`, advance `currentIndex` to `idx` and unflip (`isFlipped = false`).
  2. If `targetCardId` is already passed (`idx < currentIndex`), mastered, suspended, or filtered out, render it in a **transient preview slot** (`jumpedCard`) at the top of the deck with a `"Jumped via Search"` banner and a `"Return to Queue"` button—so the user never has to re-walk already-finished cards and saved mastery/suspension state is untouched unless they explicitly grade it.
- *(Design call)* **Non-destructive `"Study <Section> Class"`:** Clicking `"Study <Section> Class"` applies a **non-persisted `sessionSectionFilter`** (with a 1-click `"Clear Class Focus"` pill) rather than overwriting the user's saved `TOP200_CLASS_FILTER_STORAGE_KEY` preferences. For Top 200 drugs it filters by `therapeuticClassNumber`; for curriculum-only drugs it filters by `moduleId`.

---

## 6. Detailed Design — Standalone `flashcard-review-lite/`

### 6.1 Search Utility (`flashcard-review-lite/src/utils/drugSearch.ts`)
- Indexes all entries in `CURATED_DRUG_MONOGRAPHS` by `genericName`, `brandNames`, `therapeuticCategory`, and `pharmacologicSubclass`.
- Resolves each drug's status against `selectedCategory`, `activeQueue`, and `masteredIds`:
  - `In Current Deck` (in `activeQueue`)
  - `Mastered` (in current category's pool, inside `masteredIds`)
  - `In <TherapeuticCategory>` (in a different category while filtered)
- Exports a shared `CATEGORY_COLOR_MAP` (mapping the 8 `TherapeuticCategory` values to consistent hex/Tailwind border & pill accents) so `FlashcardCard`, `DrugSearchBar`, and `DeckSelectorRail` share identical section colors.

### 6.2 Compact Search Bar (`flashcard-review-lite/src/components/DrugSearchBar.tsx`)
- Embedded in the `App.tsx` header bar alongside the `Quiz by` toggle, `Shuffle`, and `?` shortcuts button.
- Supports `/` hotkey to focus, `Escape` to close, `ArrowUp`/`ArrowDown` + `Enter` in the dropdown.
- Clicking a result:
  - If in current category & active queue &rarr; jumps straight to that card.
  - If mastered in current category &rarr; surfaces the card via a transient `jumpedCard` overlay without clearing `masteredIds` for the rest of the deck.
  - If in another category &rarr; offers **"Go to `<Category>`"** (switches category to that drug's class so you can review its classmates) or **"Open in All Categories"** (switches to `'All'` and lands on that card).

### 6.3 Collapsible 7-Item Deck Selector Rail (`flashcard-review-lite/src/components/DeckSelectorRail.tsx`)
- **Catalog Scope (User-Decided):** Scrolls through the **entire all-drugs catalog** (`CURATED_DRUG_MONOGRAPHS` across all 8 categories, and automatically includes any future course decks added to `flashcard-review-lite`).
- **Filter + Sort Controls (User-Decided):** Compact controls in the rail header:
  - **Filter:** `All Drugs` [default] | `Current Category Only` | any of the 8 `TherapeuticCategory` options | `Boxed Warning Only`.
  - **Sort:** `By Category` *(default — groups classmates with color-coded borders)* | `A–Z Generic` | `A–Z Brand`.
- Toggled via a `"Deck Navigator"` button in the header (or hotkey `N`).
- When open, displays the Option C layout above/beside the flashcard workspace:
  - **Left:** 3-before / selected / 3-next seamless scrollable list with `ArrowLeft`/`ArrowRight` support, mouse-wheel scroll, and color-coded borders per `TherapeuticCategory`.
  - **Right:** Selection Vignette showing Generic + Brand names, Subclass, Category color accent, Deck status badge, Boxed Warning banner (if official black box warning), top Clinical Pearl, and **"Jump to Card"** / **"Study `<Category>`"** / **"Open in All Categories"** buttons.
- **Transient Mastered Card & Keyboard Coordination in `flashcard-review-lite/src/App.tsx` *(Design call)*:**
  - Jumped mastered cards are held in a separate `jumpedCard: CuratedDrugMonograph | null` state layered over `activeQueue` (so `isDeckCompleted` and the `activeQueue` sync `useEffect` remain completely clean).
  - Pressing **`Again (1)`** on a jumped mastered card removes it from `masteredIds` (un-mastering it) and re-inserts it into `activeQueue` so the user actively reviews it again.
  - Pressing **`Good (2)`**, **`Prev`**, **`Next`**, or `"Return to Queue"` dismisses `jumpedCard` and returns smoothly to the user's active queue position (or the `"Deck Mastered!"` screen if the rest of the deck was already completed).
  - Global hotkeys (`Space`, `1`, `2`, `B`, `S`, `←`, `→`) ignore `<input>`/`<textarea>` targets; when `DeckSelectorRail` is open and focused, `ArrowLeft`/`ArrowRight` step through the rail and `Enter` jumps to the highlighted vignette card.
  - Update `KeyboardShortcutsModal.tsx` to document `/` (Search drugs) and `N` (Toggle Deck Navigator).

---

## 7. What Is Left to the Builder
- Exact responsive breakpoints for stacking the 7-item rail + vignette on narrow screens (`< 768px`).
- Subtle animation timing/easing for rail item transitions and dropdown open/close.
- Exact color palette assignments for the 39 therapeutic classes in the main app (using a clean rotating high-contrast palette mapped deterministically by class number).
- Whether `PracticeLabView` stores the `'all'` deck mode in `localStorage` or resets to default on page reload (defaulting to preserving existing behavior).

---

## 8. Review & Verification Criteria
1. **Main App (`src/`):** `npm run build` and `npm run lint` (`tsc --noEmit`) pass with zero errors.
2. **Lite App (`flashcard-review-lite/`):** `npm run build` (`tsc && vite build`) passes with zero errors, with zero imports from outside `flashcard-review-lite/`.
3. **Brand & Generic Search:** Searching `Vasotec`, `Enalapril`, `Spiriva`, `Tiotropium`, `Eliquis`, or `Dyazide` finds the exact drug in both apps, accurately reports in-deck / mastered / other-deck status, and jumps to the card without erasing saved mastery progress.
4. **7-Item Selector Rail & Vignette:** Displays 3 before + selected + 3 next on the left with distinct color-coded section borders, updates the right-hand vignette in real time via mouse wheel, click, and `ArrowLeft`/`ArrowRight`, and collapses cleanly back to the compact header search bar.
5. **Global Navbar Search (Main App):** Searching a drug from another tab (e.g., Document Review or Dashboard) routes straight to Practice Lab Flashcards landed on that drug.
