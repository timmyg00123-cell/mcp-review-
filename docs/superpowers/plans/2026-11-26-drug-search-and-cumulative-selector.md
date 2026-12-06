# Brand/Generic Drug Search & Collapsible Cumulative Deck Selector Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver an always-visible brand/generic drug search bar and a collapsible 7-item (3-before / selected / 3-next) color-coded deck selector rail with Filter + Sort controls and a live selection vignette across both the main MedChem Review Platform (`src/`) and standalone `flashcard-review-lite/`.

**Architecture:** Approach 1 (Native Components in Both Apps, Shared UX Contract). The main app gains a pure cross-deck search & deduplication index (`src/utils/drugDeckSearch.ts`), a comprehensive `'all'` deck mode in `PracticeLabView`, non-destructive jump/section-filter support in `StructureFlashcardDeck`, a collapsible 7-item selector rail + compact search bar, and a global `Navbar` quick-jump (disabled during blind exams). `flashcard-review-lite` receives matching standalone, zero-coupling components (`drugSearch.ts`, `DrugSearchBar.tsx`, `DeckSelectorRail.tsx`) and transient mastered-card jump handling in `App.tsx`.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React, Node built-in test runner (`npx tsx --test`).

**Spec:** `docs/superpowers/specs/2026-11-25-drug-search-and-cumulative-selector-design.md`

## Global Constraints
- `flashcard-review-lite/` must remain 100% standalone with **zero imports** from `../src/`.
- Searching for or jumping to an already-mastered or suspended card must **never** wipe out saved mastery/suspension state for the rest of the deck.
- Keyboard shortcuts (`Space`, `Enter`, `1`, `2`, `ArrowLeft`, `ArrowRight`, `/`, `N`) must never collide with typing in `<input>`/`<textarea>` or grading cards while navigating the Selector Rail.
- In the main app, Global Navbar Search must be hidden/disabled whenever `examStatus === 'active'`.
- Both apps must pass full TypeScript compilation and Vite production builds with zero errors.

## Review Focus
1. **Multi-brand & punctuation-insensitive lookup:** Searching `"Zestril"`, `"prinivil"`, `"spiriva"`, or `"triamterene/hctz"` (with or without slashes/spaces) must match and rank prefix hits ahead of substring hits. *(Tested in Task 1 & Task 5)*
2. **Filtered catalog shorter than 7 items:** When a rail filter narrows the catalog to 1–6 drugs (e.g., a single small section or `"Boxed Warning Only"`), the 7-item window must render only unique items without duplicate clones or index-out-of-bounds crashes. *(Tested in Task 1 & Task 5)*
3. **Deduplication & uncategorized curriculum drugs in `'all'` mode:** Merging Curriculum + Top 200 must deduplicate overlapping drugs (preferring Curriculum `FlashcardItem` while retaining Top 200 brand/monograph data), and curriculum-only drugs lacking `therapeuticClassNumber` must not be dropped by `cardMatchesTaxonomyMultiFilter`. *(Tested in Task 1)*
4. **Mastered card jump in `flashcard-review-lite`:** Jumping to a mastered card when `activeQueue` is empty (completed deck) must display the jumped card instead of the `"Deck Mastered!"` screen; pressing `Again (1)` un-masters only that card and returns it to `activeQueue`, while `Good (2)` or `Prev`/`Next` dismisses it cleanly. *(Tested in Task 6)*
5. **Global Navbar search hidden during blind exams:** When `examStatus === 'active'`, the Navbar drug search trigger must not render and `/` / `Ctrl+K` must not open drug search. *(Verified in Task 4)*

---

## File Structure

### Main MedChem Review Platform (`src/`)
- Create: `src/utils/drugDeckSearch.ts` — Cross-deck catalog builder, deduplication (`buildAllDrugsDeck`), brand/generic search & ranking, card status resolver, deterministic section color palette, and 7-item wrap-around window helper (`getWindowedItems`).
- Create: `src/utils/drugDeckSearch.test.ts` — Unit tests for deduplication, brand/generic ranking, status resolution, windowing (< 7 and >= 7 items), and uncategorized taxonomy matching.
- Modify: `src/utils/therapeuticClassFilter.ts` — Add optional `includeUncategorized?: boolean` parameter to `cardMatchesTaxonomyMultiFilter`.
- Create: `src/components/DrugDeckSearchBar.tsx` — Always-visible compact brand/generic search input + live dropdown with deck-status badges and direct Jump / Switch Deck / All Drugs actions.
- Create: `src/components/CumulativeDeckSelectorRail.tsx` — Collapsible 7-item color-coded selector rail (3 before / selected / 3 next), Filter + Sort header controls, wheel + `ArrowLeft`/`ArrowRight` navigation, and right-hand Selection Vignette.
- Modify: `src/components/StructureFlashcardDeck.tsx` — Support `targetCardId`, `onTargetCardHandled`, transient `jumpedCard` preview slot, `sessionSectionFilter`, and rail sync callback.
- Modify: `src/components/PracticeLabView.tsx` — Add `'all'` deck mode, mount `DrugDeckSearchBar` and `CumulativeDeckSelectorRail`, wire deck/section switches and target jumps.
- Modify: `src/components/Navbar.tsx` & `src/App.tsx` — Add global quick-search bar in `Navbar` (hidden when `examStatus === 'active'`) that routes to `practice-lab` flashcards landed on the chosen drug.

### Standalone `flashcard-review-lite/`
- Create: `flashcard-review-lite/src/utils/drugSearch.ts` — Shared `CATEGORY_COLOR_MAP`, brand/generic search & ranking, deck-status resolver, catalog filter/sort helper, and 7-item wrap-around window helper.
- Create: `flashcard-review-lite/src/utils/drugSearch.test.ts` — Unit tests for search ranking, status resolution, filter/sort, and windowing (< 7 and >= 7 items).
- Create: `flashcard-review-lite/src/components/DrugSearchBar.tsx` — Compact always-visible header search bar with `/` hotkey and dropdown actions.
- Create: `flashcard-review-lite/src/components/DeckSelectorRail.tsx` — Collapsible 7-item color-coded rail + Filter/Sort header + right-hand Selection Vignette.
- Modify: `flashcard-review-lite/src/App.tsx` — Wire `DrugSearchBar`, `DeckSelectorRail` (toggle `N`), transient `jumpedCard` mastered-card review flow, and keyboard coordination.
- Modify: `flashcard-review-lite/src/components/KeyboardShortcutsModal.tsx` — Document `/` (Search) and `N` (Deck Navigator).

---

### Task 1: Main App Cross-Deck Search Index & Uncategorized Filter Fix

**Files:**
- Create: `src/utils/drugDeckSearch.ts`
- Modify: `src/utils/therapeuticClassFilter.ts:59-76`
- Test: `src/utils/drugDeckSearch.test.ts`

**Interfaces:**
- Consumes: `FlashcardItem` from `src/types/cumulativeStudy.ts`, `resolveTopDrugClinicalMonograph` from `src/data/topDrugsClinicalData.ts`, `THERAPEUTIC_CATEGORIES` from `src/data/topDrugsTaxonomyData.ts`.
- Produces:
  - `DrugDeckStatus = 'in-active-queue' | 'in-deck-mastered' | 'in-deck-suspended' | 'in-deck-filtered' | 'other-deck'`
  - `DrugSearchEntry` (`id`, `genericName`, `brandNames`, `sectionLabel`, `sectionKey`, `sectionType: 'taxonomy' | 'curriculum'`, `sectionColor`, `subclass`, `decks: Array<'curriculum' | 'top200'>`, `boxedWarning?`, `pearl?`, `card: FlashcardItem`)
  - `RailFilterState` (`scope: 'all' | 'current-deck' | 'boxed-warning' | string`, `sortBy: 'section' | 'generic-asc' | 'brand-asc'`)
  - `buildAllDrugsDeck(curriculumCards: FlashcardItem[], top200Cards: FlashcardItem[]): FlashcardItem[]`
  - `buildDrugSearchCatalog(curriculumCards: FlashcardItem[], top200Cards: FlashcardItem[]): DrugSearchEntry[]`
  - `searchDrugCatalog(catalog: DrugSearchEntry[], query: string, limit?: number): DrugSearchEntry[]`
  - `filterAndSortCatalog(catalog: DrugSearchEntry[], filter: RailFilterState, currentDeckIds: Set<string>): DrugSearchEntry[]`
  - `resolveCardStatus(entry: DrugSearchEntry, ctx: { activeDeckMode: 'curriculum' | 'top200' | 'all'; currentDeckCardIds: Set<string>; activeQueueIds: string[]; currentIndex: number; masteredIds: Set<string>; suspendedIds: Set<string> }): DrugDeckStatus`
  - `getWindowedItems<T>(items: T[], centerIndex: number, radius?: number): Array<{ item: T; index: number; offset: number }>`
  - Updated `cardMatchesTaxonomyMultiFilter(card, selectedClassNumbers, selectedSubclass?, includeUncategorized?)`

- [ ] **Step 1: Write failing unit tests in `src/utils/drugDeckSearch.test.ts`**

Cover:
1. `buildAllDrugsDeck` deduplicates overlapping drugs by normalized generic name (preferring Curriculum `FlashcardItem`) and preserves unique drugs from both decks.
2. `searchDrugCatalog` matches brand names (e.g., `"Vasotec"`, `"Zestril"`, `"Eliquis"`) and generic names case-insensitively and punctuation-insensitively, ranking prefix hits ahead of substring hits.
3. `resolveCardStatus` distinguishes `'in-active-queue'`, `'in-deck-mastered'` (both `state === 'mastered'` and `idx < currentIndex`), `'in-deck-suspended'`, `'in-deck-filtered'`, and `'other-deck'`.
4. `getWindowedItems` returns 7 wrapped items (`offset` `-3..+3`) when `items.length >= 7`, and returns only `items.length` unique items with no duplicate indices when `items.length < 7`.
5. `cardMatchesTaxonomyMultiFilter` returns `true` for a curriculum-only card lacking `therapeuticClassNumber` when `includeUncategorized = true` and all 39 classes are selected, while still returning `false` when `includeUncategorized` is omitted/false.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx tsx --test src/utils/drugDeckSearch.test.ts`
Expected: FAIL with module not found for `./drugDeckSearch`.

- [ ] **Step 3: Update `cardMatchesTaxonomyMultiFilter` in `src/utils/therapeuticClassFilter.ts`**

Add optional parameter `includeUncategorized = false`. When `classNum === undefined || classNum === null`, return `includeUncategorized && selectedClassNumbers.size === ALL_THERAPEUTIC_CLASS_NUMBERS.length` before applying `selectedSubclass`.

- [ ] **Step 4: Implement `src/utils/drugDeckSearch.ts`**

Implement all exported types and pure functions listed in Interfaces, using a deterministic 12-color high-contrast palette mapped by `sectionKey` so every therapeutic class/module gets a distinct, stable border accent.

- [ ] **Step 5: Run tests and TypeScript check**

Run: `npx tsx --test src/utils/drugDeckSearch.test.ts && npm run lint`
Expected: All unit tests PASS, `tsc --noEmit` exits 0.

---

### Task 2: Main App Compact Search Bar & Collapsible 7-Item Selector Rail

**Files:**
- Create: `src/components/DrugDeckSearchBar.tsx`
- Create: `src/components/CumulativeDeckSelectorRail.tsx`

**Interfaces:**
- Consumes: All exports from `src/utils/drugDeckSearch.ts`.
- Produces:
  - `DrugDeckSearchBar`:
    ```ts
    export interface DrugDeckSearchBarProps {
      catalog: DrugSearchEntry[];
      getStatus: (entry: DrugSearchEntry) => DrugDeckStatus;
      onSelectCard: (entry: DrugSearchEntry, targetDeck: 'current' | 'native' | 'all') => void;
      placeholder?: string;
      enableSlashHotkey?: boolean;
      compact?: boolean;
    }
    ```
  - `CumulativeDeckSelectorRail`:
    ```ts
    export interface CumulativeDeckSelectorRailProps {
      isOpen: boolean;
      catalog: DrugSearchEntry[];
      activeCardId?: string | null;
      currentDeckCardIds: Set<string>;
      getStatus: (entry: DrugSearchEntry) => DrugDeckStatus;
      onJumpToCard: (entry: DrugSearchEntry, targetDeck: 'current' | 'native' | 'all') => void;
      onStudySection: (entry: DrugSearchEntry) => void;
      onClose: () => void;
    }
    ```

- [ ] **Step 1: Implement `src/components/DrugDeckSearchBar.tsx`**

Compact dark-slate search input with `/` hotkey focus (when `enableSlashHotkey` is true and focus is not in an input/textarea), `Escape` to close, `ArrowUp`/`ArrowDown` + `Enter` selection, and dropdown rows displaying generic name, brand name(s), color-coded section pill, status badge, and quick action buttons (`Open in <Deck>` + `All Drugs` when `status === 'other-deck'`).

- [ ] **Step 2: Implement `src/components/CumulativeDeckSelectorRail.tsx`**

Collapsible panel with:
- Header bar containing **Filter** dropdown (`All Drugs`, `Current Deck Only`, `Boxed Warning Only`, plus available sections) and **Sort** dropdown (`By Section / Class`, `A–Z Generic`, `A–Z Brand`), plus item count and collapse button.
- Left column: 7-item `getWindowedItems` list (`-3` to `+3` opacity/scale depth, 4px color-coded `borderLeftColor` per section, active center highlight ring), mouse-wheel handler (`preventDefault` + step ±1), click to center, and `onKeyDown` handler for `ArrowLeft`/`ArrowUp` (prev), `ArrowRight`/`ArrowDown` (next), and `Enter` (jump to centered card).
- Right column: Selection Vignette with section-colored top border, generic/brand header, subclass + section, status badge, FDA Boxed Warning box (if present), clinical pearl/MOA snippet, and action buttons (`Jump to This Card` + `Study <Section> Class` if in current deck; `Switch to <Deck> & Open` + `Open in All-Drugs Deck` if in another deck).
- Syncs `selectedIndex` to `activeCardId` whenever `activeCardId` changes.

- [ ] **Step 3: Verify TypeScript compilation**

Run: `npm run lint`
Expected: Exits 0 with zero errors.

---

### Task 3: Main App `PracticeLabView` `'all'` Mode & `StructureFlashcardDeck` Jump/Filter Integration

**Files:**
- Modify: `src/components/StructureFlashcardDeck.tsx`
- Modify: `src/components/PracticeLabView.tsx`

**Interfaces:**
- Consumes: `buildAllDrugsDeck`, `buildDrugSearchCatalog`, `resolveCardStatus` from `src/utils/drugDeckSearch.ts`; `DrugDeckSearchBar`, `CumulativeDeckSelectorRail`.
- Produces:
  - Extended `FlashcardDeckMode = 'curriculum' | 'top200' | 'all'` in `PracticeLabView.tsx`.
  - Extended `PracticeLabViewProps` adding optional `targetCardId?: string | null` and `onTargetCardHandled?: () => void`.
  - Extended `StructureFlashcardDeckProps` adding optional:
    - `targetCardId?: string | null`
    - `onTargetCardHandled?: () => void`
    - `includeUncategorizedInTaxonomy?: boolean`
    - `sessionSectionFilter?: { type: 'taxonomy'; classNumber: number; label: string } | { type: 'curriculum'; moduleId: string; label: string } | null`
    - `onClearSessionSectionFilter?: () => void`
    - `onActiveStateChange?: (state: { activeCardId: string | null; activeQueueIds: string[]; currentIndex: number; masteredIds: Set<string>; suspendedIds: Set<string> }) => void`

- [ ] **Step 1: Update `src/components/StructureFlashcardDeck.tsx`**

1. Pass `includeUncategorizedInTaxonomy` into `cardMatchesTaxonomyMultiFilter`.
2. Apply `sessionSectionFilter` (non-persisted) on top of the deck pool when set, rendering a removable `"Class Focus: <label> ×"` pill in the toolbar.
3. Add `jumpedCard: FlashcardItem | null` state for non-destructive jumps: when `targetCardId` arrives, if it exists in `activeQueue` at `idx >= currentIndex`, set `currentIndex = idx` and `isFlipped = false`; otherwise locate it in `cards`, set `jumpedCard`, and display a `"Jumped via Search"` banner with a `"Return to Queue"` button (clearing `jumpedCard` on return or after grading). Call `onTargetCardHandled?.()`.
4. In `renderMode === 'clinical'`, if `resolveTopDrugClinicalMonograph(displayCard.drugName)` returns `null`/`undefined` (curriculum-only drug in `'all'` mode), gracefully render `StructureFlashcardCardFace` instead of a blank card.
5. Report active queue/card/mastered/suspended snapshot via `onActiveStateChange` so `PracticeLabView` can keep `DrugDeckSearchBar` and `CumulativeDeckSelectorRail` status badges accurate.

- [ ] **Step 2: Update `src/components/PracticeLabView.tsx`**

1. Extend `FlashcardDeckMode` to `'curriculum' | 'top200' | 'all'` and compute `allDrugsCards = useMemo(() => buildAllDrugsDeck(harvestedCards, top200Cards), [harvestedCards, top200Cards])`.
2. Add the **"All Drugs"** button to the deck mode switcher and allow Structure/Clinical sub-mode toggle in `'all'` mode as well.
3. Build `searchCatalog = useMemo(() => buildDrugSearchCatalog(harvestedCards, top200Cards), [harvestedCards, top200Cards])`.
4. Render `DrugDeckSearchBar` + `"Deck Navigator"` toggle button (persisted to `mcp_deck_selector_rail_open`, default `false`) in the flashcard header, and mount `CumulativeDeckSelectorRail` directly beneath it when open.
5. Wire `onSelectCard` / `onJumpToCard` (switching `deckMode` when `targetDeck === 'native'` or `'all'`, then setting `pendingTargetCardId`) and `onStudySection` (setting `sessionSectionFilter` + clearing any conflicting deck restriction).

- [ ] **Step 3: Verify build & lint**

Run: `npm run lint && npm run build`
Expected: Exits 0 with clean bundle.

---

### Task 4: Main App Global `Navbar` Quick-Search Integration

**Files:**
- Modify: `src/components/Navbar.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `buildDrugSearchCatalog`, `DrugSearchEntry` from `src/utils/drugDeckSearch.ts`; `DrugDeckSearchBar` from `src/components/DrugDeckSearchBar.tsx`.
- Produces:
  - Optional `NavbarProps` additions: `drugSearchCatalog?: DrugSearchEntry[]`, `onQuickJumpDrug?: (entry: DrugSearchEntry, targetDeck: 'native' | 'all') => void`.

- [ ] **Step 1: Add Quick-Search slot to `src/components/Navbar.tsx`**

When `examStatus !== 'active'` and `drugSearchCatalog && drugSearchCatalog.length > 0 && onQuickJumpDrug`, render a compact `DrugDeckSearchBar` (`compact={true}`, `enableSlashHotkey={activeTab !== 'practice-lab'}`) in the navbar right-hand utility group. When `examStatus === 'active'`, do not render it.

- [ ] **Step 2: Wire global search catalog & jump handler in `src/App.tsx`**

1. Compute `globalDrugCatalog` using `harvestCumulativeFlashcards(examModules, activeExamId)` + `getTop200Flashcards()` via `buildDrugSearchCatalog`.
2. Add `practiceLabLaunchConfig` state (`{ deckMode?: FlashcardDeckMode; targetCardId?: string | null }`).
3. On `onQuickJumpDrug(entry, targetDeck)`: set `activeTab('practice-lab')`, set `practiceLabLaunchConfig` with `deckMode` (`'all'` if requested, otherwise `entry.decks.includes('curriculum') ? 'curriculum' : 'top200'`) and `targetCardId: entry.id`, and pass `initialTab="flashcards"`, `initialDeckMode`, `targetCardId`, and `onTargetCardHandled` to `PracticeLabView`.

- [ ] **Step 3: Verify build & lint**

Run: `npm run lint && npm run build`
Expected: Exits 0 with zero TypeScript or Vite errors.

---

### Task 5: `flashcard-review-lite` Search Index & Shared Category Color Map

**Files:**
- Create: `flashcard-review-lite/src/utils/drugSearch.ts`
- Test: `flashcard-review-lite/src/utils/drugSearch.test.ts`

**Interfaces:**
- Consumes: `CuratedDrugMonograph`, `TherapeuticCategory` from `../types/flashcard`.
- Produces:
  - `CATEGORY_COLOR_MAP: Record<TherapeuticCategory, { hex: string; pill: string; border: string }>`
  - `LiteDeckStatus = 'in-active-queue' | 'mastered' | 'other-category'`
  - `LiteRailFilterState` (`scope: 'all' | 'current-category' | 'boxed-warning' | TherapeuticCategory`, `sortBy: 'category' | 'generic-asc' | 'brand-asc'`)
  - `hasOfficialBoxedWarning(boxedWarning?: string): boolean`
  - `searchMonographs(monographs: CuratedDrugMonograph[], query: string, limit?: number): CuratedDrugMonograph[]`
  - `resolveLiteCardStatus(monograph: CuratedDrugMonograph, ctx: { selectedCategory: string; activeQueueIds: Set<string>; masteredIds: Set<string> }): LiteDeckStatus`
  - `filterAndSortMonographs(monographs: CuratedDrugMonograph[], filter: LiteRailFilterState, selectedCategory: string): CuratedDrugMonograph[]`
  - `getWindowedItems<T>(items: T[], centerIndex: number, radius?: number): Array<{ item: T; index: number; offset: number }>`

- [ ] **Step 1: Write failing unit tests in `flashcard-review-lite/src/utils/drugSearch.test.ts`**

Cover:
1. `searchMonographs` matches `"Vasotec"`, `"Spiriva"`, `"Dyazide"`, `"Triamterene/HCTZ"` and ranks prefix hits ahead of substring hits.
2. `resolveLiteCardStatus` accurately returns `'in-active-queue'`, `'mastered'`, and `'other-category'`.
3. `filterAndSortMonographs` supports `'all'`, `'current-category'`, `'boxed-warning'` (excluding `'No Boxed Warning.'` strings), specific `TherapeuticCategory`, and all 3 sort orders.
4. `getWindowedItems` handles both `length >= 7` (7 wrapped items) and `length < 7` (unique items only, no duplicates).

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx tsx --test flashcard-review-lite/src/utils/drugSearch.test.ts`
Expected: FAIL with module not found for `./drugSearch`.

- [ ] **Step 3: Implement `flashcard-review-lite/src/utils/drugSearch.ts`**

Implement all exported helpers with zero imports outside `flashcard-review-lite/`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx tsx --test flashcard-review-lite/src/utils/drugSearch.test.ts`
Expected: All unit tests PASS.

---

### Task 6: `flashcard-review-lite` Search Bar, Collapsible 7-Item Selector Rail & `App.tsx` Integration

**Files:**
- Create: `flashcard-review-lite/src/components/DrugSearchBar.tsx`
- Create: `flashcard-review-lite/src/components/DeckSelectorRail.tsx`
- Modify: `flashcard-review-lite/src/App.tsx`
- Modify: `flashcard-review-lite/src/components/KeyboardShortcutsModal.tsx`

**Interfaces:**
- Consumes: All exports from `flashcard-review-lite/src/utils/drugSearch.ts`.
- Produces:
  - `DrugSearchBar` (compact always-visible header search bar with `/` hotkey, dropdown status badges, and Jump / Go to Category / All Categories actions).
  - `DeckSelectorRail` (collapsible 7-item color-coded rail browsing all 57+ monographs, Filter + Sort header controls, wheel + `ArrowLeft`/`ArrowRight` navigation, right-hand Selection Vignette).

- [ ] **Step 1: Implement `flashcard-review-lite/src/components/DrugSearchBar.tsx`**

Compact header search input with `/` focus hotkey, `Escape` close, `ArrowUp`/`ArrowDown`/`Enter` keyboard nav, category color pill, status badge (`In Current Deck`, `Mastered`, `In <Category>`), and direct click actions (`Jump to Card`, `Go to <Category>`, or `All Categories`).

- [ ] **Step 2: Implement `flashcard-review-lite/src/components/DeckSelectorRail.tsx`**

Collapsible panel toggled by `"Deck Navigator"` button (or `N` hotkey) with Filter + Sort controls, 7-item left rail (3 before / selected / 3 next with `CATEGORY_COLOR_MAP` 4px left border, wheel scroll, `ArrowLeft`/`ArrowRight` when focused), and right-hand Selection Vignette showing generic/brand, subclass, status badge, official Boxed Warning banner, clinical pearl, and `Jump to Card` / `Study <Category>` / `Open in All Categories` buttons.

- [ ] **Step 3: Wire into `flashcard-review-lite/src/App.tsx` and `KeyboardShortcutsModal.tsx`**

1. Add `showDeckRail` (persisted to `flashcard_lite_rail_open`, default `false`) and `jumpedCard: CuratedDrugMonograph | null` state.
2. When jumping to a card:
   - If `targetMode === 'all'`, set `selectedCategory('All')`; if `targetMode === 'category'`, set `selectedCategory(monograph.therapeuticCategory)`.
   - If the card is in the resulting `activeQueue`, set `currentIndex` to it, clear `jumpedCard`, and set `isFlipped = false`.
   - If the card is mastered, set `jumpedCard = monograph` and `isFlipped = false` without mutating `masteredIds`.
3. When `jumpedCard` is active:
   - Render `FlashcardCard` for `jumpedCard` (even if `activeQueue.length === 0`) with a subtle `"Reviewing Mastered Card"` banner + `"Return to Queue"` button.
   - `handleMarkAgain`: removes `jumpedCard.id` from `masteredIds` (un-mastering it so it re-enters `activeQueue`), clears `jumpedCard`, increments `struggleCount`.
   - `handleMarkGood`, `handleNext`, `handlePrev`: clears `jumpedCard` and returns smoothly to `activeQueue` (or completion screen).
4. Add `N` hotkey to toggle `showDeckRail`, ensure global `ArrowLeft`/`ArrowRight` don't hijack rail navigation when focus is inside the rail, and add `/` and `N` entries to `KeyboardShortcutsModal.tsx`.

- [ ] **Step 4: Verify `flashcard-review-lite` build**

Run: `cd "c:\Users\Iaren\Downloads\mcp-review-app - Copy (2)\flashcard-review-lite"; npm run build`
Expected: `tsc && vite build` exits 0 with zero errors.

---

### Task 7: End-to-End Verification Across Both Apps

**Files:**
- Verify all created/modified files across both apps.

- [ ] **Step 1: Run all unit tests**

Run: `npx tsx --test src/utils/drugDeckSearch.test.ts flashcard-review-lite/src/utils/drugSearch.test.ts`
Expected: 100% PASS.

- [ ] **Step 2: Run full typecheck & production build for Main App**

Run: `npm run lint && npm run build`
Expected: Exits 0 with zero errors.

- [ ] **Step 3: Run full typecheck & production build for `flashcard-review-lite` and verify zero cross-app imports**

Run: `cd "c:\Users\Iaren\Downloads\mcp-review-app - Copy (2)\flashcard-review-lite"; npm run build`
And verify no file in `flashcard-review-lite/src/` imports `../src/` or `../../src/`.
Expected: Clean build, zero cross-app imports.
