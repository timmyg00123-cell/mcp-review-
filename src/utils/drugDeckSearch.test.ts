import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { FlashcardItem } from '../types/cumulativeStudy.js';
import {
  ALL_THERAPEUTIC_CLASS_NUMBERS,
  cardMatchesTaxonomyMultiFilter,
} from './therapeuticClassFilter.js';
import {
  buildAllDrugsDeck,
  buildDrugSearchCatalog,
  searchDrugCatalog,
  filterAndSortCatalog,
  resolveCardStatus,
  getWindowedItems,
} from './drugDeckSearch.js';

import type { ChemicalStructure } from '../types/reviewModule.js';

function makeCard(
  overrides: Omit<Partial<FlashcardItem>, 'structure'> & {
    structureId: string;
    drugName: string;
    structure?: Partial<ChemicalStructure>;
  }
): FlashcardItem {
  return {
    structureId: overrides.structureId,
    drugName: overrides.drugName,
    moduleIds: overrides.moduleIds ?? ['mod-raas'],
    structure: {
      id: overrides.structureId,
      name: overrides.drugName,
      smiles: 'CCO',
      pharmacologicalClass: overrides.structure?.pharmacologicalClass ?? 'ACE Inhibitor',
      chemicalClass: overrides.structure?.chemicalClass ?? 'Carboxylate',
      target: 'ACE',
      reversibility: 'Reversible',
      route: 'Oral',
      keyFunctionalGroups: [],
      pkPdHighlights: {
        onset: '1h',
        duration: '24h',
        halfLife: '12h',
        elimination: 'Renal',
      },
      sarNotes: 'Test SAR note',
      ...overrides.structure,
    },
    intervalMinutes: 10,
    dueTimestamp: Date.now(),
    repetitionCount: 0,
    state: overrides.state ?? 'new',
    isSuspended: overrides.isSuspended ?? false,
    struggleCount: 0,
  };
}

describe('drugDeckSearch', () => {
  const curriculumCards: FlashcardItem[] = [
    makeCard({
      structureId: 'curr-enalapril',
      drugName: 'Enalapril',
      moduleIds: ['raas-module'],
      structure: {
        id: 'curr-enalapril',
        name: 'Enalapril',
        smiles: 'CCOC(=O)[C@H](CCC1=CC=CC=C1)N[C@@H](C)C(=O)N2CCC[C@H]2C(=O)O',
        pharmacologicalClass: 'ACE Inhibitor',
        therapeuticClassNumber: 11,
        therapeuticCategory: '11. Antihypertensive',
        brandNames: ['Vasotec'],
      },
    }),
    makeCard({
      structureId: 'curr-sacubitril',
      drugName: 'Sacubitril',
      moduleIds: ['hf-module'],
      structure: {
        id: 'curr-sacubitril',
        name: 'Sacubitril',
        smiles: 'CCOC(=O)[C@H](C)C[C@@H](CC1=CC=C(C=C1)C2=CC=CC=C2)NC(=O)CCC(=O)O',
        pharmacologicalClass: 'Neprilysin Inhibitor',
      },
    }),
  ];

  const top200Cards: FlashcardItem[] = [
    makeCard({
      structureId: 'top-enalapril',
      drugName: 'Enalapril',
      moduleIds: ['top-drugs-taxonomy'],
      structure: {
        id: 'top-enalapril',
        name: 'Enalapril',
        smiles: 'CCOC(=O)[C@H](CCC1=CC=CC=C1)N[C@@H](C)C(=O)N2CCC[C@H]2C(=O)O',
        therapeuticClassNumber: 11,
        therapeuticCategory: '11. Antihypertensive',
        specificPharmacologicClass: 'ACE Inhibitor',
        brandNames: ['Vasotec'],
      },
    }),
    makeCard({
      structureId: 'top-lisinopril',
      drugName: 'Lisinopril',
      moduleIds: ['top-drugs-taxonomy'],
      structure: {
        id: 'top-lisinopril',
        name: 'Lisinopril',
        smiles: 'C1C[C@H](N(C1)C(=O)[C@H](CCCCN)N[C@@H](CCC2=CC=CC=C2)C(=O)O)C(=O)O',
        therapeuticClassNumber: 11,
        therapeuticCategory: '11. Antihypertensive',
        specificPharmacologicClass: 'ACE Inhibitor',
        brandNames: ['Prinivil', 'Zestril'],
      },
    }),
    makeCard({
      structureId: 'top-apixaban',
      drugName: 'Apixaban',
      moduleIds: ['top-drugs-taxonomy'],
      structure: {
        id: 'top-apixaban',
        name: 'Apixaban',
        smiles: 'COC1=CC=C(C=C1)N2C3=C(CCN(C3=O)C4=CC=C(C=C4)N5CCCCC5=O)C(=N2)C(=O)N',
        therapeuticClassNumber: 12,
        therapeuticCategory: '12. Anticoagulant',
        specificPharmacologicClass: 'Direct Factor Xa Inhibitor',
        brandNames: ['Eliquis'],
      },
    }),
  ];

  it('buildAllDrugsDeck deduplicates overlapping drugs preferring curriculum card', () => {
    const merged = buildAllDrugsDeck(curriculumCards, top200Cards);
    assert.equal(merged.length, 4);
    const enalapril = merged.find((c) => c.drugName === 'Enalapril');
    assert.equal(enalapril?.structureId, 'curr-enalapril');
  });

  it('searchDrugCatalog matches brand & generic names case/punctuation-insensitively and ranks prefix first', () => {
    const catalog = buildDrugSearchCatalog(curriculumCards, top200Cards);

    const byBrand = searchDrugCatalog(catalog, 'vasotec');
    assert.equal(byBrand[0]?.genericName, 'Enalapril');
    assert.deepEqual(byBrand[0]?.decks, ['curriculum', 'top200']);

    const bySecondBrand = searchDrugCatalog(catalog, 'Zestril');
    assert.equal(bySecondBrand[0]?.genericName, 'Lisinopril');

    const byPrefix = searchDrugCatalog(catalog, 'apix');
    assert.equal(byPrefix[0]?.genericName, 'Apixaban');
  });

  it('resolveCardStatus accurately classifies active, mastered, suspended, filtered, and other-deck', () => {
    const catalog = buildDrugSearchCatalog(curriculumCards, top200Cards);
    const enalapril = catalog.find((e) => e.genericName === 'Enalapril')!;
    const sacubitril = catalog.find((e) => e.genericName === 'Sacubitril')!;
    const apixaban = catalog.find((e) => e.genericName === 'Apixaban')!;

    // Active in queue at idx >= currentIndex
    assert.equal(
      resolveCardStatus(enalapril, {
        activeDeckMode: 'curriculum',
        currentDeckCardIds: new Set(['curr-enalapril', 'curr-sacubitril']),
        activeQueueIds: ['curr-sacubitril', 'curr-enalapril'],
        currentIndex: 1,
        masteredIds: new Set(),
        suspendedIds: new Set(),
      }),
      'in-active-queue'
    );

    // Already passed earlier in session (idx < currentIndex) -> mastered
    assert.equal(
      resolveCardStatus(sacubitril, {
        activeDeckMode: 'curriculum',
        currentDeckCardIds: new Set(['curr-enalapril', 'curr-sacubitril']),
        activeQueueIds: ['curr-sacubitril', 'curr-enalapril'],
        currentIndex: 1,
        masteredIds: new Set(),
        suspendedIds: new Set(),
      }),
      'in-deck-mastered'
    );

    // Suspended
    assert.equal(
      resolveCardStatus(sacubitril, {
        activeDeckMode: 'curriculum',
        currentDeckCardIds: new Set(['curr-enalapril', 'curr-sacubitril']),
        activeQueueIds: ['curr-enalapril'],
        currentIndex: 0,
        masteredIds: new Set(),
        suspendedIds: new Set(['curr-sacubitril']),
      }),
      'in-deck-suspended'
    );

    // Filtered out of current deck
    assert.equal(
      resolveCardStatus(sacubitril, {
        activeDeckMode: 'curriculum',
        currentDeckCardIds: new Set(['curr-enalapril', 'curr-sacubitril']),
        activeQueueIds: ['curr-enalapril'],
        currentIndex: 0,
        masteredIds: new Set(),
        suspendedIds: new Set(),
      }),
      'in-deck-filtered'
    );

    // Only in other deck
    assert.equal(
      resolveCardStatus(apixaban, {
        activeDeckMode: 'curriculum',
        currentDeckCardIds: new Set(['curr-enalapril', 'curr-sacubitril']),
        activeQueueIds: ['curr-enalapril'],
        currentIndex: 0,
        masteredIds: new Set(),
        suspendedIds: new Set(),
      }),
      'other-deck'
    );
    // Overlapping drug (Enalapril: curr-enalapril vs top-enalapril) resolves cleanly in Top 200 mode
    assert.equal(enalapril.deckIds.curriculum, 'curr-enalapril');
    assert.equal(enalapril.deckIds.top200, 'top-enalapril');
    assert.equal(
      resolveCardStatus(enalapril, {
        activeDeckMode: 'top200',
        currentDeckCardIds: new Set(['top-enalapril', 'top-lisinopril', 'top-apixaban']),
        activeQueueIds: ['top-enalapril', 'top-lisinopril', 'top-apixaban'],
        currentIndex: 0,
        masteredIds: new Set(),
        suspendedIds: new Set(),
      }),
      'in-active-queue'
    );
  });

  it('filterAndSortCatalog filters by scope and sorts by section, generic, and brand', () => {
    const catalog = buildDrugSearchCatalog(curriculumCards, top200Cards);
    const currentIds = new Set(['curr-enalapril', 'curr-sacubitril']);

    const onlyCurrent = filterAndSortCatalog(
      catalog,
      { scope: 'current-deck', sortBy: 'generic-asc' },
      currentIds
    );
    assert.deepEqual(
      onlyCurrent.map((e) => e.genericName),
      ['Enalapril', 'Sacubitril']
    );

    // Top 200 current-deck filter matches overlapping Enalapril via top-enalapril
    const top200Current = filterAndSortCatalog(
      catalog,
      { scope: 'current-deck', sortBy: 'generic-asc' },
      new Set(['top-enalapril', 'top-lisinopril', 'top-apixaban'])
    );
    assert.deepEqual(
      top200Current.map((e) => e.genericName),
      ['Apixaban', 'Enalapril', 'Lisinopril']
    );

    const byBrand = filterAndSortCatalog(
      catalog,
      { scope: 'all', sortBy: 'brand-asc' },
      currentIds
    );
    assert.equal(byBrand[0]?.genericName, 'Apixaban'); // Eliquis
  });

  it('getWindowedItems wraps seamlessly for >= 7 items and returns unique items for < 7', () => {
    const ten = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    const win = getWindowedItems(ten, 0, 3);
    assert.equal(win.length, 7);
    assert.deepEqual(
      win.map((w) => w.item),
      [7, 8, 9, 0, 1, 2, 3]
    );
    assert.deepEqual(
      win.map((w) => w.offset),
      [-3, -2, -1, 0, 1, 2, 3]
    );

    const three = ['a', 'b', 'c'];
    const smallWin = getWindowedItems(three, 1, 3);
    assert.equal(smallWin.length, 3);
    assert.deepEqual(
      smallWin.map((w) => w.item),
      ['a', 'b', 'c']
    );
    assert.deepEqual(
      smallWin.map((w) => w.offset),
      [-1, 0, 1]
    );
  });

  it('cardMatchesTaxonomyMultiFilter preserves uncategorized curriculum drugs when includeUncategorized is true', () => {
    const allSet = new Set(ALL_THERAPEUTIC_CLASS_NUMBERS);
    const uncategorized = curriculumCards[1]; // Sacubitril, no therapeuticClassNumber

    assert.equal(cardMatchesTaxonomyMultiFilter(uncategorized, allSet), false);
    assert.equal(cardMatchesTaxonomyMultiFilter(uncategorized, allSet, null, true), true);
  });
});
