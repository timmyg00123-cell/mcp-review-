import assert from 'node:assert';
import { createRequire } from 'node:module';
import { getDefaultAnticoagulantsModule } from '../src/data/anticoagulantsQuizData';
import { BUILT_IN_MODULES, loadAllReviewModules, loadActiveModuleId } from '../src/utils/moduleStorage';
import { assembleModuleLesson } from '../src/utils/moduleLessonAssembly';
import { harvestCurriculumStructures } from '../src/utils/cumulativeStructureHarvester';
import type { ChemicalStructure, ReviewModule } from '../src/types/reviewModule';

const mod = getDefaultAnticoagulantsModule();

// Test 1: Page count is 8 (7 review worksheet pages + 1 thrombolytics page from lecture slides 30-31)
assert.strictEqual(mod.pages.length, 8, 'Module 9 should have 8 pages');

// Test 2: Page 8 title covers Fibrinolytic / Thrombolytic Agents
const page8 = mod.pages[7];
const page8Title = (page8?.title || '').toLowerCase();
assert(
  page8Title.includes('fibrinolytic') ||
  page8Title.includes('thrombolytic'),
  'Page 8 must cover thrombolytics'
);

// Test 3: Questions cover Alteplase, Streptokinase, and Urokinase
const page8Questions = page8.sections[0]?.questions || [];
assert(page8Questions.length >= 4, 'Page 8 must have at least 4 questions');
const allText = page8Questions.map((q) => q.questionStem + ' ' + (q.explanation || '')).join(' ');
assert(allText.includes('Alteplase') || allText.includes('t-PA'), 'Must cover Alteplase/t-PA');
assert(allText.includes('Streptokinase'), 'Must cover Streptokinase');
assert(allText.includes('Urokinase'), 'Must cover Urokinase');

// Test 4: Verify built-in core modules in moduleStorage
const allModules = loadAllReviewModules();
const ids = allModules.map((m) => m.id);
assert(ids.includes('antiplatelets_mcp2'), 'Must include Module 8');
assert(ids.includes('anticoagulants_mcp2'), 'Must include Module 9');
assert(ids.includes('heart_failure_mcp2'), 'Must include Module 10');
assert(ids.includes('antiarrhythmics_mcp2'), 'Must include Module 11');

// Test 5: Default module is antiplatelets
assert.strictEqual(loadActiveModuleId(), 'antiplatelets_mcp2');

// Test 6: The five thrombolytics are proteins. None of them is a small molecule.
//
// Until 2026-12-13 each record carried a three-residue peptide in `smiles`,
// `canonical_smiles` and `pubchemAudit.canonicalSmiles`, plus a PubChem CID that was
// a third, unrelated compound. The structure viewers hid the peptide behind the
// fibrinolytic cascade model, but the ungated paths printed it: the expanded Review
// Deck card showed it as the drug's "Canonical SMILES" under an "NIH PubChem
// Reference" shield (rendered to confirm), and the MedChem Matrix thumbnail and
// CID link read `pngUrl`/`cid` with no check.
//
// The drugs are proteins: UniProt P00750 (t-PA) is 562 residues, P00749 (urokinase)
// 431 and P00779 (streptokinase) 440. Any honest structure is thousands of heavy
// atoms, so the floor below is two orders of magnitude under the smallest real one.
// A record that claims no structure must not smuggle one in through a PubChem
// identifier either, because those are what the ungated views print.
const require = createRequire(import.meta.url);
const initRDKit = require('@rdkit/rdkit');
const rdkit: { get_mol(s: string): { get_descriptors(): string; is_valid(): boolean; delete(): void } } =
  await initRDKit();

const THROMBOLYTIC_IDS = ['alteplase', 'reteplase', 'tenecteplase', 'streptokinase', 'urokinase'] as const;
const MIN_HEAVY_ATOMS_FOR_A_THROMBOLYTIC = 60;

const heavyAtoms = (smiles: string): number | null => {
  const mol = rdkit.get_mol(smiles);
  try {
    if (!mol || !mol.is_valid()) return null;
    return JSON.parse(mol.get_descriptors()).NumHeavyAtoms as number;
  } finally {
    mol?.delete();
  }
};

/** Every object anywhere in a module that is one of the five records (they sit in several places). */
function collectThrombolyticRecords(node: unknown, out: Map<string, ChemicalStructure>): void {
  if (Array.isArray(node)) {
    node.forEach((n) => collectThrombolyticRecords(n, out));
    return;
  }
  if (!node || typeof node !== 'object') return;
  const rec = node as Record<string, unknown>;
  if (typeof rec.id === 'string' && (THROMBOLYTIC_IDS as readonly string[]).includes(rec.id)) {
    out.set(`${rec.id}\n${JSON.stringify(node)}`, node as unknown as ChemicalStructure);
    return;
  }
  Object.values(rec).forEach((v) => collectThrombolyticRecords(v, out));
}

/** "This record does not present a small molecule as the drug." Returns the ways it does. */
function smallMoleculeClaims(s: ChemicalStructure): string[] {
  const bad: string[] = [];
  const audit = s.pubchemAudit;
  const claimed: Array<[string, string | undefined]> = [
    ['smiles', s.smiles],
    ['canonical_smiles', s.canonical_smiles],
    ['canonicalSmiles', s.canonicalSmiles],
    ['pubchemAudit.canonicalSmiles', audit?.canonicalSmiles],
  ];
  for (const [field, value] of claimed) {
    const smiles = (value ?? '').trim();
    if (!smiles) continue;
    const n = heavyAtoms(smiles);
    bad.push(
      n === null
        ? `${field} does not parse: ${smiles}`
        : `${field} is a ${n}-heavy-atom molecule, not the protein: ${smiles}`,
    );
  }
  if (s.cid !== undefined) bad.push(`cid ${s.cid} is a small-molecule PubChem entry, not the protein`);
  if (s.pngUrl) bad.push(`pngUrl draws a PubChem small molecule: ${s.pngUrl}`);
  if (s.pubchemUrl) bad.push(`pubchemUrl links a small molecule: ${s.pubchemUrl}`);
  if (audit && (audit.cid !== undefined || audit.canonicalSmiles || audit.status === 'verified' || audit.pubChemUrl)) {
    bad.push(`pubchemAudit claims a verified small molecule (CID ${audit.cid}, status ${audit.status})`);
  }
  return bad;
}

const builtInModules: ReviewModule[] = Object.values(BUILT_IN_MODULES).map((factory) => factory());
const records = new Map<string, ChemicalStructure>();
for (const m of builtInModules) collectThrombolyticRecords(m, records);

assert.deepStrictEqual(
  [...new Set([...records.values()].map((s) => s.id))].sort(),
  [...THROMBOLYTIC_IDS].sort(),
  'the five thrombolytic records must still exist - this test must not pass by losing them',
);

const problems: string[] = [];
const seen = new Set<ChemicalStructure>();
for (const s of records.values()) {
  if (seen.has(s)) continue;
  seen.add(s);
  // `isBiologic` is what keeps every gated viewer on the cascade model, so it must stay.
  if (s.isBiologic !== true) problems.push(`${s.id}: isBiologic must be true`);
  for (const claim of smallMoleculeClaims(s)) problems.push(`${s.id}: ${claim}`);
}

// The Practice Lab / spaced-repetition deck is harvested from these records.
for (const card of harvestCurriculumStructures(builtInModules)) {
  if (!(THROMBOLYTIC_IDS as readonly string[]).includes(card.structure?.id)) continue;
  for (const claim of smallMoleculeClaims(card.structure)) problems.push(`flashcard ${card.drugName}: ${claim}`);
}

// Guided Learn: the class is now AUTHORED as a structure-free lesson (user decision,
// 2026-12-13). It must still claim no structure and no PubChem entry anywhere.
for (const m of builtInModules) {
  const chapters = assembleModuleLesson(m, undefined, undefined, undefined, undefined).items.flatMap((i) =>
    i.kind === 'class' ? [i.chapter] : [],
  );
  for (const { lesson } of chapters.filter((c) => c.lesson.classId === 'thrombolytics')) {
    const { prototype, relatives, transferCheck, structureFree } = lesson;
    assert.ok(structureFree, 'guided lesson: the thrombolytics lesson must be structure-free');
    if (prototype.smiles.trim()) problems.push(`guided lesson: prototype.smiles "${prototype.smiles}"`);
    if (prototype.cid !== undefined) problems.push(`guided lesson: prototype.cid ${prototype.cid}`);
    for (const p of lesson.pieces) if (p.smarts.trim()) problems.push(`guided lesson: piece ${p.id} has SMARTS`);
    for (const r of relatives) if (r.smiles.trim()) problems.push(`guided lesson: relative ${r.name} has SMILES`);
    if (transferCheck && transferCheck.answerSmarts.trim()) problems.push('guided lesson: the transfer check carries answerSmarts');
    if (transferCheck && transferCheck.smiles.trim()) problems.push('guided lesson: the transfer check carries a SMILES');
  }
}

assert.deepStrictEqual(
  problems,
  [],
  `a thrombolytic record presents a small molecule as the drug:\n  - ${problems.join('\n  - ')}`,
);

console.log(`thrombolytics carry no small-molecule structure (${records.size} record placements checked)`);

console.log('Task 5 anticoagulantsThrombolytics tests passed!');
