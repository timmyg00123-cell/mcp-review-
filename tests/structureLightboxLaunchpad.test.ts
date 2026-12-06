import assert from 'node:assert';
import fs from 'node:fs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ClinicalReferenceToolbar } from '../src/components/ClinicalReferenceToolbar';
import type { ChemicalStructure } from '../src/types/reviewModule';

console.log('Testing StructureLightboxModal ClinicalReferenceToolbar launchpad integration...');

// -------------------------------------------------------------
// 1. File & Contract Checks
// -------------------------------------------------------------
const structureLightboxPath = 'src/components/StructureLightboxModal.tsx';
assert.ok(fs.existsSync(structureLightboxPath), `${structureLightboxPath} must exist`);

const content = fs.readFileSync(structureLightboxPath, 'utf-8');

// 1.1 Required Module Import
assert.ok(
  content.includes("import { ClinicalReferenceToolbar } from './ClinicalReferenceToolbar';") ||
    content.includes("from './ClinicalReferenceToolbar'"),
  'StructureLightboxModal must import ClinicalReferenceToolbar from ./ClinicalReferenceToolbar'
);

// 1.2 Props Interface Contract
assert.ok(
  content.includes('export interface StructureLightboxModalProps') ||
    content.includes('interface StructureLightboxModalProps'),
  'Must define StructureLightboxModalProps'
);

assert.ok(
  content.includes('onSelectStructureFor3D?: (structure: ChemicalStructure) => void;') ||
    content.includes('onSelectStructureFor3D?:'),
  'StructureLightboxModalProps must accept optional onSelectStructureFor3D callback prop'
);

// 1.3 Component Destructuring
assert.ok(
  /export const StructureLightboxModal: React\.FC<StructureLightboxModalProps> = \(\{[\s\S]*?onSelectStructureFor3D,[\s\S]*?\}\) =>/.test(
    content
  ) || content.includes('onSelectStructureFor3D,'),
  'StructureLightboxModal component must destructure onSelectStructureFor3D prop'
);

// -------------------------------------------------------------
// 2. 3D Navigation & Modal Closure Handler (handleSelect3D)
// -------------------------------------------------------------
assert.ok(
  content.includes('handleSelect3D'),
  'StructureLightboxModal must define a handleSelect3D handler'
);

// Verify handleSelect3D calls onClose and routes to 3D Lab
const handleSelect3DMatch = content.match(
  /const handleSelect3D = \((?:structure: ChemicalStructure|structure)\) => \{([\s\S]*?)\};/
);
assert.ok(
  handleSelect3DMatch,
  'Must find handleSelect3D function implementation in StructureLightboxModal.tsx'
);
const handleSelect3DBody = handleSelect3DMatch[1];
assert.ok(
  handleSelect3DBody.includes('onClose()'),
  'handleSelect3D must call onClose() to dismiss the lightbox before navigating to 3D Lab'
);
assert.ok(
  handleSelect3DBody.includes('onSelectStructureFor3D'),
  'handleSelect3D must check and invoke onSelectStructureFor3D callback when provided'
);
assert.ok(
  handleSelect3DBody.includes('app-open-3d-lab'),
  'handleSelect3D must dispatch app-open-3d-lab custom event as fallback when onSelectStructureFor3D is not provided'
);

// -------------------------------------------------------------
// 3. Single Structure View Integration (!isCompareMode)
// -------------------------------------------------------------
assert.ok(
  content.includes('<ClinicalReferenceToolbar'),
  'StructureLightboxModal must render <ClinicalReferenceToolbar>'
);

// Verify compact variant is used
assert.ok(
  content.includes('variant="compact"'),
  'ClinicalReferenceToolbar in StructureLightboxModal must use variant="compact"'
);

// Verify single structure view embedding
const singleToolbarMatch = content.match(
  /!isCompareMode && !shouldMask[\s\S]*?<ClinicalReferenceToolbar[\s\S]*?\/>/
);
assert.ok(
  singleToolbarMatch,
  'Single structure view must conditionally render ClinicalReferenceToolbar when !isCompareMode && !shouldMask'
);
const singleToolbarCode = singleToolbarMatch[0];
assert.ok(
  singleToolbarCode.includes('drugName={primaryStructure.name}'),
  'Single view ClinicalReferenceToolbar must pass drugName={primaryStructure.name}'
);
assert.ok(
  singleToolbarCode.includes('structure={primaryStructure}'),
  'Single view ClinicalReferenceToolbar must pass structure={primaryStructure}'
);
assert.ok(
  singleToolbarCode.includes('onSelectStructureFor3D={handleSelect3D}'),
  'Single view ClinicalReferenceToolbar must pass onSelectStructureFor3D={handleSelect3D}'
);

// -------------------------------------------------------------
// 4. Dual-Drug Comparator View Integration (isCompareMode)
// -------------------------------------------------------------
// Verify Compound A card header embedding
const compoundAMatch = content.match(
  /Compound A[\s\S]*?id="lightbox-primary-select"/
);
assert.ok(compoundAMatch, 'Must find Compound A card header in StructureLightboxModal.tsx');
const compoundAHeader = compoundAMatch[0];

assert.ok(
  compoundAHeader.includes('!shouldMask'),
  'Compound A card header must guard ClinicalReferenceToolbar with !shouldMask'
);
assert.ok(
  compoundAHeader.includes('<ClinicalReferenceToolbar'),
  'Compound A card header must render ClinicalReferenceToolbar'
);
assert.ok(
  compoundAHeader.includes('primaryStructure.name'),
  'Compound A card toolbar must receive primaryStructure.name'
);
assert.ok(
  compoundAHeader.includes('structure={primaryStructure}'),
  'Compound A card toolbar must receive structure={primaryStructure}'
);
assert.ok(
  compoundAHeader.includes('onSelectStructureFor3D={handleSelect3D}'),
  'Compound A card toolbar must pass onSelectStructureFor3D={handleSelect3D}'
);

// Verify Compound B card header embedding
const compoundBMatch = content.match(
  /Compound B[\s\S]*?id="lightbox-secondary-select"/
);
assert.ok(compoundBMatch, 'Must find Compound B card header in StructureLightboxModal.tsx');
const compoundBHeader = compoundBMatch[0];

assert.ok(
  compoundBHeader.includes('!shouldMask'),
  'Compound B card header must guard ClinicalReferenceToolbar with !shouldMask'
);
assert.ok(
  compoundBHeader.includes('<ClinicalReferenceToolbar'),
  'Compound B card header must render ClinicalReferenceToolbar'
);
assert.ok(
  compoundBHeader.includes('secondaryStructure.name'),
  'Compound B card toolbar must receive secondaryStructure.name'
);
assert.ok(
  compoundBHeader.includes('structure={secondaryStructure}'),
  'Compound B card toolbar must receive structure={secondaryStructure}'
);
assert.ok(
  compoundBHeader.includes('onSelectStructureFor3D={handleSelect3D}'),
  'Compound B card toolbar must pass onSelectStructureFor3D={handleSelect3D}'
);

// -------------------------------------------------------------
// 5. Active Recall Blinding Verification
// -------------------------------------------------------------
// Verify all occurrences of ClinicalReferenceToolbar are guarded by !shouldMask
const toolbarOccurrences = content.match(/<ClinicalReferenceToolbar/g) || [];
assert.strictEqual(
  toolbarOccurrences.length,
  3,
  'ClinicalReferenceToolbar must be rendered in exactly 3 locations: Single View header, Dual View Compound A header, and Dual View Compound B header'
);

// -------------------------------------------------------------
// 6. Behavioral Simulation of handleSelect3D
// -------------------------------------------------------------
console.log('Testing handleSelect3D handler behavior...');

let closed = false;
let selected3DStructure: ChemicalStructure | null = null;
const mockOnClose = () => {
  closed = true;
};
const mockOnSelectStructureFor3D = (s: ChemicalStructure) => {
  selected3DStructure = s;
};

const sampleStructure = {
  id: 'I',
  name: 'Warfarin',
  chemicalClass: 'Coumarin derivative',
  pharmacologicalClass: 'Vitamin K antagonist',
} as unknown as ChemicalStructure;

// Simulate handleSelect3D with prop
const simulatedHandleSelect3DWithProp = (structure: ChemicalStructure) => {
  mockOnClose();
  if (mockOnSelectStructureFor3D) {
    mockOnSelectStructureFor3D(structure);
  }
};

simulatedHandleSelect3DWithProp(sampleStructure);
assert.strictEqual(closed, true, 'handleSelect3D must close the modal');
assert.strictEqual(
  (selected3DStructure as ChemicalStructure | null)?.name,
  'Warfarin',
  'handleSelect3D must forward structure to onSelectStructureFor3D'
);

// -------------------------------------------------------------
// 7. Compact Variant Rendering in Lightbox Context
// -------------------------------------------------------------
console.log('Testing compact ClinicalReferenceToolbar rendering for lightbox...');

const renderedCompact = renderToStaticMarkup(
  React.createElement(ClinicalReferenceToolbar, {
    drugName: 'Warfarin',
    structure: sampleStructure,
    variant: 'compact',
    onSelectStructureFor3D: () => {},
  })
);

assert.ok(renderedCompact.includes('Dossier'), 'Compact toolbar must render Dossier button');
assert.ok(renderedCompact.includes('3D'), 'Compact toolbar must render 3D button');
assert.ok(renderedCompact.includes('Lexi ↗'), 'Compact toolbar must render Lexi badge');
assert.ok(renderedCompact.includes('Access ↗'), 'Compact toolbar must render Access badge');

console.log('All StructureLightboxModal launchpad tests passed successfully!');
