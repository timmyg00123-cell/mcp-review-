# Guided Learning Interactive & Wide-Viewport Upgrade Design

**Date:** 2026-11-19  
**Status:** Ready for User Approval  
**Scope:** Focused Phase 1.5 interactive upgrade to the Guided Learning tab (before Phase 2 module authoring)  
**Approach Selected:** Approach 1 — Native RDKit SVG Atom/Bond Hit-Targets + Working Structure Toolbar + Wide Workspace + True Radial Map

---

## 1. Problems Being Solved

Browser review of Phase 1 revealed three usability gaps:
1. **Narrow Viewing Area:** `src/App.tsx` caps `<main>` at `max-w-5xl` (`1024px`). Combined with `GuidedLearningView`'s nested padding and `lg:w-72` sidebar, the chapter workspace was compressed to ~600px and molecule canvases to ~230px.
2. **Non-Interactive Structures & Broken Hover:** `MoietyRoleCard` pre-highlighted every moiety simultaneously on load, hitting an early return in `SmilesCanvas.tsx` that ignored `hoveredPharmacophore`. The 2D SVG itself had zero click/hover interactivity—only the side cards/buttons responded—and lacked the working Zoom/Compare Lightbox, Clinical Info Box, and Copy SMILES actions already present in `ChemicalStructureCard`.
3. **Under-Realized Hybrid (Approaches 1 + 2 + 3) Interactions:**
   - *Approach 1* needed clean molecule-to-callout interactivity plus explicit *"Drugs using this logic"* badges on moiety rules.
   - *Approach 2* needed clickable modification hotspots *directly on the prototype molecule* so students can click a substituent on the structure to morph it in place and see PK/PD shifts.
   - *Approach 3* (`RadialMapCard`) rendered as a stacked split grid rather than a true Montelukast-style hub-and-spoke diagram with radiating arrows.

---

## 2. Approaches Considered

| Approach | Summary | Tradeoffs | Verdict |
|---|---|---|---|
| **1. Native RDKit SVG Atom/Bond Hit-Targets + Structure Toolbar** | Use RDKit's native `atom-N` / `bond-N` SVG classes mapped from each region's `smarts` match to make functional groups directly hoverable and clickable on the 2D SVG; widen `<main>` to `max-w-[1600px]`; wire `StructureLightboxModal`, `ClinicalDossierModal`, and `Copy SMILES`; render a true hub-and-spoke `RadialMapCard`. | Requires a clean SVG hit-layer in `SmilesCanvas.tsx`, but scales automatically to all 11 modules in Phase 2 with zero manual `(x, y)` coordinate tuning. | **Selected** |
| **2. Percentage Overlay Hit-Boxes** | Float `(x%, y%)` overlay `<div>` zones over static `SmilesCanvas` SVGs like `InteractiveStructureViewer.tsx`. | Reuses existing overlay code, but percentage boxes drift when RDKit rotates analogs and hand-authoring coordinates for 11 modules is brittle. | Rejected |
| **3. Embed `StructureComparator` Cards Directly** | Drop existing `StructureComparator` / `ChemicalStructureCard` inside chapters. | Brings existing tags/tooltips immediately, but is a dense reference table rather than an interactive prototype modifier or radial map. | Rejected |

---

## 3. Architecture & Component Changes

### 3.1 Full-Width Guided Workspace (`src/App.tsx`, `src/components/GuidedLearningView.tsx`)
- In `src/App.tsx`: switch `<main>` container width from `max-w-5xl` to `max-w-[1600px]` when `activeTab === 'guided-learning'` (leaving all other tabs at `max-w-5xl` unchanged).
- In `src/components/GuidedLearningView.tsx`: remove redundant outer horizontal padding, make the desktop chapter sidebar compact (`lg:w-60`) with a collapse/expand toggle button so the active chapter stage gets 1150px–1450px on desktop.
- Pass `matchedStructure` (looked up from `activeModule` by `drugName` or `prototypeDrugIds`) and `comparisonPool` into `MoietyRoleCard` so the working **Zoom/Compare Lightbox** (`StructureLightboxModal`) and **Clinical Info Box** (`ClinicalDossierModal`) work directly inside Guided Learn.

### 3.2 Native RDKit Interactive SVG Layer (`src/components/SmilesCanvas.tsx`)
- **Fix Hover + Active Merge:** Remove the early return that dropped `hoveredPharmacophore` when `activePharmacophoresProp` is non-empty; always layer `hoveredPharmacophore` on top with stronger opacity so hovering any moiety card or SVG atom gives instant visual feedback.
- **Interactive SMARTS Regions API:** Add optional props to `SmilesCanvasProps`:
  ```ts
  interactiveRegions?: Array<{
    id: string;
    label: string;
    smarts: string;
    color: string;
    hint?: string;
  }>;
  activeRegionIds?: string[];
  hoveredRegionId?: string | null;
  onRegionHover?: (id: string | null) => void;
  onRegionClick?: (id: string) => void;
  showRegionHotspots?: boolean;
  ```
- **Pure Helper (`mapAtomsAndBondsToRegions`):** Export a testable helper that maps RDKit `atom-N` and `bond-N` indices from each region's SMARTS match to region IDs.
- **SVG Interaction:** Inside the rendered SVG wrapper, delegate `onMouseMove` / `onMouseLeave` / `onClick` by reading `atom-N` / `bond-N` classes from the event target (plus widen invisible hit-stroke on matched bonds via a lightweight `<path>` hit-layer or `pointer-events: stroke` CSS) and optionally render subtle pulsing hotspot dots/labels at the bounding centroid of each matched region (using `getBBox()` on matched SVG paths after mount) so students immediately see where they can click on the molecule.

### 3.3 Approach 1 Upgrade (`src/components/guided/MoietyRoleCard.tsx`, `src/types/guidedLesson.ts`, `src/data/guidedLessons/heartFailureGuidedLesson.ts`)
- Start with **clean, un-cluttered highlighting** (`selectedIds = []` highlights nothing until hovered/clicked, with a `"Show All Highlights"` toggle button in the header for overview mode).
- Wire `SmilesCanvas` `interactiveRegions` from `filteredMoieties` with `onRegionHover={setHoveredId}` and `onRegionClick={toggleMoiety}` so clicking or hovering **directly on the molecule** and clicking/hovering the moiety cards stay 100% bidirectionally synced.
- Enlarge `SmilesCanvas` to `width={520} height={360}` on the wider stage (`lg:col-span-6` / `lg:col-span-6`).
- Add optional `exampleDrugs?: string[]` to `MoietyRoleBlock['moieties'][number]` and populate real drug examples in `heartFailureGuidedLesson.ts` (e.g., `"Digoxin"`, `"Vericiguat"`, `"Milrinone"`, `"Ivabradine"`, `"Sacubitril"`) rendered as chips under each moiety card.
- Add a **Working Structure Toolbar** above/below the canvas: **Zoom / Compare** (`StructureLightboxModal`), **Clinical Info** (`ClinicalDossierModal` when matched), **3D Lab** (`app-open-3d-lab`), and **Copy SMILES** (with copied confirmation).

### 3.4 Approach 2 Upgrade (`src/components/guided/PerturbationLabCard.tsx`)
- Enlarge the prototype structure stage (`width={520} height={340}`, `lg:col-span-6` / `lg:col-span-6`).
- Pass the current state's modifiable region (`activeState.highlightSmarts`) as a clickable `interactiveRegions` hotspot on `SmilesCanvas` with `showRegionHotspots={true}` and a clear on-canvas prompt chip (e.g., `"Click highlighted group on structure to modify"`).
- Clicking the highlighted group **directly on the molecule** toggles an inline **Modify Group** popover (or cycles to the next modification state) right beside the structure, so students literally interact with the prototype molecule to swap functional groups/salt forms and watch the 2D structure, PK/PD meters, and mechanistic rationale update live.

### 3.5 Approach 3 Upgrade (`src/components/guided/RadialMapCard.tsx`)
- Replace the 2-column stacked layout with a true **Montelukast-style hub-and-spoke diagram** on desktop: central prototype `SmilesCanvas` connected via SVG directional arrows + arrow labels to surrounding clickable analog cards positioned around the hub, plus a full-width selected-analog inspection bar with enlarged `SmilesCanvas` and `highlightSmarts`.

---

## 4. Verification Plan
- Unit tests for `SmilesCanvas` hover-merge & `mapAtomsAndBondsToRegions` helper.
- Updated SSR tests for `MoietyRoleCard`, `PerturbationLabCard`, `RadialMapCard`, and `GuidedLearningView`.
- Existing RDKit validation (`tests/heartFailureGuidedLesson.test.ts`), `tests/guidedLearningIntegration.test.ts`, `tests/NavbarNavigation.test.ts`, `npm run lint`, and `npm run build` must all pass with exit code 0.
