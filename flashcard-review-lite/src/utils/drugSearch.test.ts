import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { CURATED_DRUG_MONOGRAPHS } from '../data/curatedDrugMonographs.ts';
import {
  CATEGORY_COLOR_MAP,
  hasOfficialBoxedWarning,
  searchMonographs,
  resolveLiteCardStatus,
  filterAndSortMonographs,
  getWindowedItems,
} from './drugSearch.ts';

describe('flashcard-review-lite drugSearch', () => {
  it('searchMonographs matches brand & generic names case/punctuation-insensitively and ranks prefix first', () => {
    const byVasotec = searchMonographs(CURATED_DRUG_MONOGRAPHS, 'vasotec');
    assert.equal(byVasotec[0]?.genericName, 'Enalapril');

    const bySpiriva = searchMonographs(CURATED_DRUG_MONOGRAPHS, 'Spiriva');
    assert.equal(bySpiriva[0]?.genericName, 'Tiotropium');

    const byDyazide = searchMonographs(CURATED_DRUG_MONOGRAPHS, 'dyazide');
    assert.ok(byDyazide[0]?.genericName.toLowerCase().includes('triamterene'));

    const byPunct = searchMonographs(CURATED_DRUG_MONOGRAPHS, 'triamterene hctz');
    assert.ok(byPunct.length > 0);
  });

  it('resolveLiteCardStatus classifies in-active-queue, mastered, and other-category', () => {
    const enalapril = CURATED_DRUG_MONOGRAPHS.find((m) => m.genericName === 'Enalapril')!;
    const tiotropium = CURATED_DRUG_MONOGRAPHS.find((m) => m.genericName === 'Tiotropium')!;

    assert.equal(
      resolveLiteCardStatus(enalapril, {
        selectedCategory: 'Cardiovascular & RAAS',
        activeQueueIds: new Set([enalapril.id]),
        masteredIds: new Set(),
      }),
      'in-active-queue'
    );

    assert.equal(
      resolveLiteCardStatus(enalapril, {
        selectedCategory: 'Cardiovascular & RAAS',
        activeQueueIds: new Set(),
        masteredIds: new Set([enalapril.id]),
      }),
      'mastered'
    );

    assert.equal(
      resolveLiteCardStatus(tiotropium, {
        selectedCategory: 'Cardiovascular & RAAS',
        activeQueueIds: new Set([enalapril.id]),
        masteredIds: new Set(),
      }),
      'other-category'
    );
  });

  it('filterAndSortMonographs filters by scope (including official boxed warning only) and sorts cleanly', () => {
    const bbwOnly = filterAndSortMonographs(
      CURATED_DRUG_MONOGRAPHS,
      { scope: 'boxed-warning', sortBy: 'generic-asc' },
      'All'
    );
    assert.ok(bbwOnly.length > 0);
    assert.ok(bbwOnly.every((m) => hasOfficialBoxedWarning(m.boxedWarning)));

    const respOnly = filterAndSortMonographs(
      CURATED_DRUG_MONOGRAPHS,
      { scope: 'Respiratory', sortBy: 'brand-asc' },
      'All'
    );
    assert.ok(respOnly.length > 0);
    assert.ok(respOnly.every((m) => m.therapeuticCategory === 'Respiratory'));
  });

  it('getWindowedItems wraps seamlessly for >= 7 items and returns unique items for < 7', () => {
    const fullWin = getWindowedItems(CURATED_DRUG_MONOGRAPHS, 0, 3);
    assert.equal(fullWin.length, 7);
    assert.deepEqual(
      fullWin.map((w) => w.offset),
      [-3, -2, -1, 0, 1, 2, 3]
    );

    const four = CURATED_DRUG_MONOGRAPHS.slice(0, 4);
    const smallWin = getWindowedItems(four, 2, 3);
    assert.equal(smallWin.length, 4);
    assert.deepEqual(
      smallWin.map((w) => w.offset),
      [-2, -1, 0, 1]
    );
  });

  it('CATEGORY_COLOR_MAP covers all 8 categories', () => {
    assert.equal(Object.keys(CATEGORY_COLOR_MAP).length, 8);
  });
});
