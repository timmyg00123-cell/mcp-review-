import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TopDrugClinicalCard } from '../src/components/TopDrugClinicalCard';
import { TherapeuticClassFilterDrawer } from '../src/components/TherapeuticClassFilterDrawer';
import { TOP_DRUGS_CLINICAL_CATALOG } from '../src/data/topDrugsClinicalData';
import { CLASS_PROFILES, resolveClassProfileForDrug } from '../src/data/clinical/classProfiles';

console.log('Running Class Profile Anchor Drawer Taxonomy Integration Tests...\n');

// ============================================================================
// File Path & Existence Checks
// ============================================================================
const clinicalCardPath = path.resolve('src/components/TopDrugClinicalCard.tsx');
const flashcardFacePath = path.resolve('src/components/StructureFlashcardCardFace.tsx');
const filterDrawerPath = path.resolve('src/components/TherapeuticClassFilterDrawer.tsx');

assert.ok(fs.existsSync(clinicalCardPath), `TopDrugClinicalCard must exist at ${clinicalCardPath}`);
assert.ok(fs.existsSync(flashcardFacePath), `StructureFlashcardCardFace must exist at ${flashcardFacePath}`);
assert.ok(fs.existsSync(filterDrawerPath), `TherapeuticClassFilterDrawer must exist at ${filterDrawerPath}`);

const clinicalCardContent = fs.readFileSync(clinicalCardPath, 'utf8');
const flashcardFaceContent = fs.readFileSync(flashcardFacePath, 'utf8');
const filterDrawerContent = fs.readFileSync(filterDrawerPath, 'utf8');

// ============================================================================
// 1. TopDrugClinicalCard Contract & Functional Tests
// ============================================================================
console.log('Testing TopDrugClinicalCard taxonomy integration contracts & rendering...');

// Ensure ClassProfileAnchorDrawer is imported and mounted
assert.ok(
  clinicalCardContent.includes("from './ClassProfileAnchorDrawer") ||
    clinicalCardContent.includes('from "./ClassProfileAnchorDrawer'),
  'TopDrugClinicalCard must import ClassProfileAnchorDrawer'
);
assert.ok(
  clinicalCardContent.includes('const [isClassDrawerOpen, setIsClassDrawerOpen] = useState'),
  'TopDrugClinicalCard must manage isClassDrawerOpen state'
);
assert.ok(
  clinicalCardContent.includes('<ClassProfileAnchorDrawer') &&
    clinicalCardContent.includes('isOpen={isClassDrawerOpen}'),
  'TopDrugClinicalCard must render ClassProfileAnchorDrawer wired to isClassDrawerOpen'
);

// Front face: Clicking taxonomy chip or [📖 Class Profile] triggers setIsClassDrawerOpen(true) with e.stopPropagation()
const frontFaceSection = clinicalCardContent.split('{!isFlipped && (')[1]?.split('{/* ========================================================= */}')[0] || '';
assert.ok(
  frontFaceSection.includes('setIsClassDrawerOpen(true)'),
  'Front face of TopDrugClinicalCard must wire setIsClassDrawerOpen(true)'
);
assert.ok(
  frontFaceSection.includes('e.stopPropagation()'),
  'Front face actions opening drawer must call e.stopPropagation()'
);
assert.ok(
  frontFaceSection.includes('monograph.pharmacologicClass'),
  'Front face must display monograph.pharmacologicClass'
);

// Verify front face taxonomy chip (monograph.pharmacologicClass) is a clickable button triggering setIsClassDrawerOpen(true)
const frontFaceChipIsButton =
  /<button[\s\S]*?onClick=[\s\S]*?setIsClassDrawerOpen\(true\)[\s\S]*?>[\s\S]*?\{monograph\.pharmacologicClass\}[\s\S]*?<\/button>/.test(
    frontFaceSection
  );
assert.ok(
  frontFaceChipIsButton,
  'Front face taxonomy chip for monograph.pharmacologicClass must be a clickable button opening drawer with stopPropagation'
);

// Back face: taxonomy chips and [📖 Class Profile: <Name>] button trigger setIsClassDrawerOpen(true)
const backFaceSection = clinicalCardContent.split('{isFlipped && (')[1] || '';
assert.ok(
  backFaceSection.includes('Class Profile:') || backFaceSection.includes('Class Profile'),
  'Back face must provide Class Profile trigger'
);
assert.ok(
  backFaceSection.includes('setIsClassDrawerOpen(true)'),
  'Back face must trigger setIsClassDrawerOpen(true)'
);

// Verify back face taxonomy chips also trigger setIsClassDrawerOpen as buttons
const backFaceChipIsButton =
  /<button[\s\S]*?onClick=[\s\S]*?setIsClassDrawerOpen\(true\)[\s\S]*?>[\s\S]*?\{monograph\.pharmacologicClass\}[\s\S]*?<\/button>/.test(
    backFaceSection
  );
assert.ok(
  backFaceChipIsButton,
  'Back face taxonomy chip for monograph.pharmacologicClass must be a clickable button opening drawer'
);

// Functional Rendering of TopDrugClinicalCard
const lisinoprilMonograph = TOP_DRUGS_CLINICAL_CATALOG['Lisinopril'];
assert.ok(lisinoprilMonograph, 'Lisinopril monograph must exist in catalog');

// Front Face (!isFlipped)
const cardFrontHtml = renderToStaticMarkup(
  React.createElement(TopDrugClinicalCard, {
    monograph: lisinoprilMonograph,
    isFlipped: false,
  })
);
assert.ok(cardFrontHtml.includes('Lisinopril'), 'Front face must render generic drug name');
assert.ok(cardFrontHtml.includes(lisinoprilMonograph.pharmacologicClass), 'Front face must render pharmacologic class chip');
assert.ok(cardFrontHtml.includes('Class Profile'), 'Front face must render Class Profile button');

// Back Face (isFlipped)
const cardBackHtml = renderToStaticMarkup(
  React.createElement(TopDrugClinicalCard, {
    monograph: lisinoprilMonograph,
    isFlipped: true,
  })
);
assert.ok(cardBackHtml.includes('Class Profile: ACE Inhibitors'), 'Back face must render Class Profile: ACE Inhibitors badge');
assert.ok(cardBackHtml.includes(lisinoprilMonograph.pharmacologicClass), 'Back face must render pharmacologic class chip');
assert.ok(cardBackHtml.includes(lisinoprilMonograph.therapeuticClass), 'Back face must render therapeutic class chip');

// ============================================================================
// 2. StructureFlashcardCardFace Contract & Blinding Tests
// ============================================================================
console.log('Testing StructureFlashcardCardFace taxonomy integration contracts & blinding...');

// Imports ClassProfileAnchorDrawer and resolveClassProfileForDrug
assert.ok(
  flashcardFaceContent.includes('ClassProfileAnchorDrawer'),
  'StructureFlashcardCardFace must import ClassProfileAnchorDrawer'
);
assert.ok(
  flashcardFaceContent.includes('resolveClassProfileForDrug'),
  'StructureFlashcardCardFace must import resolveClassProfileForDrug'
);

// Resolves classProfile for cleanName
assert.ok(
  flashcardFaceContent.includes('resolveClassProfileForDrug(cleanName)'),
  'StructureFlashcardCardFace must resolve classProfile for cleanName'
);

// Manages isClassDrawerOpen state
assert.ok(
  flashcardFaceContent.includes('isClassDrawerOpen') &&
    flashcardFaceContent.includes('setIsClassDrawerOpen'),
  'StructureFlashcardCardFace must manage isClassDrawerOpen state'
);

// Renders ClassProfileAnchorDrawer
assert.ok(
  flashcardFaceContent.includes('<ClassProfileAnchorDrawer') &&
    flashcardFaceContent.includes('isOpen={isClassDrawerOpen}'),
  'StructureFlashcardCardFace must render ClassProfileAnchorDrawer wired to isClassDrawerOpen'
);

// Back face renders class profile action / button
assert.ok(
  flashcardFaceContent.includes('Class Profile:') ||
    flashcardFaceContent.includes('classProfile.className'),
  'StructureFlashcardCardFace must display class profile badge/button on back face'
);

// Active recall blinding: front face (!isFlipped) must strictly NOT expose or render ClassProfileAnchorDrawer
const flashcardFrontSection = flashcardFaceContent.split('{!isFlipped && (')[1]?.split('{/* ========================================================= */}')[0] || '';
assert.ok(
  !flashcardFrontSection.includes('ClassProfileAnchorDrawer'),
  'Front face of StructureFlashcardCardFace must strictly NOT render ClassProfileAnchorDrawer'
);
assert.ok(
  !flashcardFrontSection.includes('classProfile.className'),
  'Front face of StructureFlashcardCardFace must strictly NOT leak classProfile.className'
);

// Verify resolution logic for representative Top 200 drugs
const atorvastatinProfile = resolveClassProfileForDrug('Atorvastatin');
assert.ok(atorvastatinProfile, 'Must resolve profile for Atorvastatin');
assert.strictEqual(atorvastatinProfile.className, 'Statins');

const lisinoprilProfile = resolveClassProfileForDrug('Lisinopril');
assert.ok(lisinoprilProfile, 'Must resolve profile for Lisinopril');
assert.strictEqual(lisinoprilProfile.className, 'ACE Inhibitors');

const metoprololProfile = resolveClassProfileForDrug('Metoprolol Succinate');
assert.ok(metoprololProfile, 'Must resolve profile for Metoprolol Succinate');
assert.strictEqual(metoprololProfile.className, 'Beta-Blockers');

// ============================================================================
// 3. TherapeuticClassFilterDrawer Contract & Functional Tests
// ============================================================================
console.log('Testing TherapeuticClassFilterDrawer taxonomy integration contracts & rendering...');

// Imports ClassProfileAnchorDrawer and CLASS_PROFILES
assert.ok(
  filterDrawerContent.includes('ClassProfileAnchorDrawer'),
  'TherapeuticClassFilterDrawer must import ClassProfileAnchorDrawer'
);
assert.ok(
  filterDrawerContent.includes('CLASS_PROFILES'),
  'TherapeuticClassFilterDrawer must import CLASS_PROFILES'
);

// Manages inspectedProfile state
assert.ok(
  filterDrawerContent.includes('inspectedProfile') &&
    filterDrawerContent.includes('setInspectedProfile'),
  'TherapeuticClassFilterDrawer must manage inspectedProfile state'
);

// Renders ClassProfileAnchorDrawer
assert.ok(
  filterDrawerContent.includes('<ClassProfileAnchorDrawer') &&
    filterDrawerContent.includes('profile={inspectedProfile}'),
  'TherapeuticClassFilterDrawer must render ClassProfileAnchorDrawer wired to inspectedProfile'
);

// Category rows provide [📖 Profile] button
assert.ok(
  filterDrawerContent.includes('📖 Profile') || filterDrawerContent.includes('Profile'),
  'TherapeuticClassFilterDrawer rows must provide Profile action button'
);
assert.ok(
  filterDrawerContent.includes('setInspectedProfile'),
  'TherapeuticClassFilterDrawer must wire setInspectedProfile on Profile button click'
);

// Functional Rendering of TherapeuticClassFilterDrawer
const filterDrawerHtml = renderToStaticMarkup(
  React.createElement(TherapeuticClassFilterDrawer, {
    isOpen: true,
    onClose: () => {},
    selectedClassNumbers: new Set([10, 11]),
    onSelectionChange: () => {},
  })
);
assert.ok(
  filterDrawerHtml.includes('📖 Profile'),
  'TherapeuticClassFilterDrawer must render 📖 Profile buttons for classes with class profiles'
);

console.log('✓ All Class Profile Anchor Drawer Taxonomy Integration tests passed!\n');
