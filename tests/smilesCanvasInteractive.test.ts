import assert from 'node:assert';
import {
  mergeActiveAndHoveredHighlights,
  mapElementClassToRegionId,
  InteractiveRegion,
} from '../src/components/SmilesCanvas';

// 1. mergeActiveAndHoveredHighlights: hoveredPharmacophore must still highlight when activePharmacophoresProp is non-empty
{
  const result = mergeActiveAndHoveredHighlights({
    activePharmacophoresProp: [
      { id: 'ring', name: 'Aromatic Ring', smarts: 'c1ccccc1', color: '#2563eb' },
    ],
    hoveredPharmacophore: {
      id: 'amine',
      name: 'Primary Amine',
      smarts: '[NX3;H2]',
      purpose: 'Key H-bond donor binding interaction',
    },
    highlightColor: '#f59e0b',
  });

  assert.strictEqual(result.length, 2, 'Should include both active pharmacophore and hovered pharmacophore');
  assert.strictEqual(result[0].id, 'ring', 'Active pharmacophore should come first');
  assert.strictEqual(result[1].id, 'amine', 'Hovered pharmacophore should be placed last (on top)');
  assert.strictEqual(result[1].isHovered, true, 'Hovered pharmacophore should be flagged as hovered');
}

// 2. mergeActiveAndHoveredHighlights: hovering an already-active pharmacophore moves it to the top without duplicating
{
  const result = mergeActiveAndHoveredHighlights({
    activePharmacophoresProp: [
      { id: 'ring', name: 'Aromatic Ring', smarts: 'c1ccccc1', color: '#2563eb' },
      { id: 'ester', name: 'Ester', smarts: 'C(=O)O', color: '#10b981' },
    ],
    hoveredPharmacophore: {
      id: 'ring',
      name: 'Aromatic Ring',
      smarts: 'c1ccccc1',
      purpose: 'Pi-stacking hydrophobic contact',
    },
  });

  assert.strictEqual(result.length, 2, 'Should not duplicate an already-active hovered pharmacophore');
  assert.strictEqual(result[0].id, 'ester', 'Non-hovered active item should come first');
  assert.strictEqual(result[1].id, 'ring', 'Hovered item should be moved to last (on top)');
  assert.strictEqual(result[1].isHovered, true, 'Hovered item should be flagged as hovered');
}

// 3. mergeActiveAndHoveredHighlights: interactiveRegions filtered by activeRegionIds + hoveredRegionId (hovered placed last)
{
  const regions: InteractiveRegion[] = [
    { id: 'lactone', label: 'Lactone', smarts: 'C1(=O)OCC1', color: '#ef4444', hint: 'Hydrolyzable ring' },
    { id: 'indole', label: 'Indole', smarts: 'c1ccc2[nH]ccc2c1', color: '#8b5cf6' },
    { id: 'nitrile', label: 'Nitrile', smarts: 'C#N', color: '#06b6d4' },
  ];

  const result = mergeActiveAndHoveredHighlights({
    interactiveRegions: regions,
    activeRegionIds: ['lactone', 'indole'],
    hoveredRegionId: 'nitrile',
  });

  assert.strictEqual(result.length, 3, 'Should include activeRegionIds plus hoveredRegionId');
  assert.deepStrictEqual(
    result.map((r) => r.id),
    ['lactone', 'indole', 'nitrile'],
    'Hovered interactive region should be placed last'
  );
  assert.strictEqual(result[2].isHovered, true, 'Hovered interactive region should have isHovered=true');

  // Hovering an already-active region places it last without duplicating
  const hoveredActive = mergeActiveAndHoveredHighlights({
    interactiveRegions: regions,
    activeRegionIds: ['lactone', 'indole'],
    hoveredRegionId: 'lactone',
  });
  assert.deepStrictEqual(
    hoveredActive.map((r) => r.id),
    ['indole', 'lactone'],
    'Hovering an active interactive region should move it last without duplication'
  );
  assert.strictEqual(hoveredActive[1].isHovered, true);
}

// 4. mapElementClassToRegionId: resolves combined bond+atom classes, atom-only, bond-only, and unmatched/empty
{
  const atomToRegion: Record<number, string> = { 4: 'lactone', 7: 'indole' };
  const bondToRegion: Record<number, string> = { 3: 'lactone', 9: 'nitrile' };

  assert.strictEqual(
    mapElementClassToRegionId('bond-3 atom-4 atom-5', atomToRegion, bondToRegion),
    'lactone',
    'Should resolve combined bond+atom class string'
  );
  assert.strictEqual(
    mapElementClassToRegionId('atom-4', atomToRegion, bondToRegion),
    'lactone',
    'Should resolve atom-only class string'
  );
  assert.strictEqual(
    mapElementClassToRegionId('atom-7', atomToRegion, bondToRegion),
    'indole',
    'Should resolve second atom-only class string'
  );
  assert.strictEqual(
    mapElementClassToRegionId('bond-3', atomToRegion, bondToRegion),
    'lactone',
    'Should resolve bond-only class string'
  );
  assert.strictEqual(
    mapElementClassToRegionId('bond-9', atomToRegion, bondToRegion),
    'nitrile',
    'Should resolve second bond-only class string'
  );
  assert.strictEqual(
    mapElementClassToRegionId('bond-12 atom-1 atom-2', atomToRegion, bondToRegion),
    null,
    'Should return null for unmatched atoms/bonds'
  );
  assert.strictEqual(
    mapElementClassToRegionId('', atomToRegion, bondToRegion),
    null,
    'Should return null for empty class string'
  );
}

console.log('✓ SmilesCanvas interactive region helpers verified.');
