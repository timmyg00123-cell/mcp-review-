// tests/structureFlashcardRender.test.ts
// Renders the real structure flashcard face in Node.
//
// tests/StructureFlashcardCardFace.test.ts only checks the component's SOURCE for
// strings, so an icon that is used in JSX but never imported passed that test while
// every flip of a card threw `ReferenceError: Activity is not defined` during render
// (2026-12-07 to 2026-12-12). With no error boundary that blanked the whole app.
// Only a render can see that class of mistake, so this renders both faces.
import assert from 'node:assert';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  StructureFlashcardCardFace,
  DEFAULT_FLASHCARD_DISPLAY_SETTINGS,
  type FlashcardDisplaySettings,
} from '../src/components/StructureFlashcardCardFace';
import { heartFailureStructures } from '../src/data/heartFailureModuleData';
import { antiplateletStructures } from '../src/data/antiplateletQuizData';
import type { ChemicalStructure } from '../src/types/reviewModule';

console.log('Testing structure flashcard render...');

const renderFace = (
  structure: ChemicalStructure,
  isFlipped: boolean,
  displaySettings: FlashcardDisplaySettings = DEFAULT_FLASHCARD_DISPLAY_SETTINGS,
): string => {
  try {
    return renderToStaticMarkup(
      React.createElement(StructureFlashcardCardFace, {
        structure,
        drugName: structure.genericName || structure.name,
        isFlipped,
        onFlip: () => {},
        displaySettings,
      }),
    );
  } catch (error) {
    const e = error as Error;
    assert.fail(`${structure.name} ${isFlipped ? 'back' : 'front'} face threw while rendering: ${e.name}: ${e.message}`);
  }
};

const DRUGS = ['digoxin', 'metoprolol', 'losartan'] as const;

for (const drugKey of DRUGS) {
  const structure = heartFailureStructures[drugKey];
  assert.ok(structure, `heartFailureStructures.${drugKey} must exist`);
  assert.ok((structure.smiles || '').trim(), `${drugKey} needs a SMILES to draw`);

  const front = renderFace(structure, false);
  assert.ok(front.length > 1000, `${drugKey}: front face rendered almost nothing (${front.length} chars)`);

  // The back face is where the clinical callouts live; with the default settings
  // showClinicalPearls is on, so this is what a student sees on every flip.
  const back = renderFace(structure, true);
  assert.ok(
    back.includes('Pharmacological Effects'),
    `${drugKey}: back face must render the "Pharmacological Effects & Mechanism" callout`,
  );
  assert.ok(back.includes('<svg'), `${drugKey}: back face must render its icons`);
}

// Every density mode must render; each one lays the clinical callouts out differently.
const digoxin = heartFailureStructures['digoxin'];
for (const density of ['split', 'structure-focus', 'minimalist'] as const) {
  const html = renderFace(digoxin, true, { ...DEFAULT_FLASHCARD_DISPLAY_SETTINGS, density });
  assert.ok(html.length > 1000, `digoxin: "${density}" density rendered almost nothing (${html.length} chars)`);
}

// A module record with no stored XLogP shows PubChem's value by CID, not a dash.
{
  const aspirin = antiplateletStructures.aspirin;
  const shown = (s: ChemicalStructure) => renderFace(s, true).match(/xLogP<\/span><span[^>]*>([^<]*)</)?.[1];
  assert.strictEqual(shown(aspirin), '1.2');
  assert.strictEqual(shown({ ...aspirin, logP: 9.9 }), '9.9', 'a stored value wins over the lookup');
}

console.log('structureFlashcardRender tests passed');
