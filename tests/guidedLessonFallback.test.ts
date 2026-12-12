import assert from 'node:assert';
import { createRequire } from 'node:module';
import {
  buildFallbackGuidedLesson,
  extractStructures,
  mapCategoryToRoleType,
  attributeSentencesToMoieties,
} from '../src/utils/guidedLessonFallback';
import { BUILT_IN_MODULES } from '../src/utils/moduleStorage';
import { getDefaultRespiratoryBronchodilatorsModule } from '../src/data/exam1/respiratoryBronchodilatorsModuleData';
import { getDefaultRespiratoryAntiinflammatoriesModule } from '../src/data/exam1/respiratoryAntiinflammatoriesModuleData';
import { PROTOTYPE_CONTRASTS } from '../src/utils/prototypeContrastRegistry';
import { isBiologicOrMacromolecule } from '../src/utils/smartsDictionary';
import type { ReviewModule, ChemicalStructure } from '../src/types/reviewModule';

const require = createRequire(import.meta.url);
const initRDKit = require('@rdkit/rdkit');
const rdkit = await initRDKit();

// ============================================================================
// 1. Existing empty / populated module tests
// ============================================================================
const emptyModule: ReviewModule = {
  id: 'custom_empty',
  title: 'Custom Empty Deck',
  subtitle: 'Test',
  course: 'MCP II',
  semester: 'Fall 2026',
  code: 'Test',
  pages: [],
  structures: [],
};

const emptyResult = buildFallbackGuidedLesson(emptyModule);
assert.strictEqual(emptyResult.moduleId, 'custom_empty');
assert.strictEqual(emptyResult.chapters.length, 0);

const populatedModule: ReviewModule = {
  ...emptyModule,
  id: 'custom_pop',
  structures: [
    {
      id: 'drug_a',
      name: 'Drug A',
      smiles: 'CCO',
      chemicalClass: 'Alcohol',
      pharmacologicalClass: 'Class X',
      target: 'Target Y',
      reversibility: 'Reversible',
      route: 'Oral',
      keyFunctionalGroups: ['Hydroxyl'],
      pkPdHighlights: { onset: '1h', duration: '4h', halfLife: '2h', elimination: 'Renal' },
      sarNotes: 'Primary alcohol.',
      pharmacophores: [{ id: 'oh', name: 'Hydroxyl', purpose: 'H-bonding', category: 'binding', smarts: '[OX2H]' }],
    },
  ],
};

const fallback = buildFallbackGuidedLesson(populatedModule);
assert.strictEqual(fallback.chapters.length, 1);
assert.strictEqual(fallback.chapters[0].blocks[0].type, 'moiety-role');

// ============================================================================
// 2. Unit tests: Enantiomer-safe merging & atomic smiles+pubchemMolBlock
// ============================================================================
const flatAlbuterolSmiles = 'CC(C)(C)NCC(O)c1ccc(O)c(CO)c1';
const chiralAlbuterolSmiles = 'CC(C)(C)NC[C@H](O)c1ccc(O)c(CO)c1';

const mergeTestModule: ReviewModule = {
  ...emptyModule,
  id: 'merge_test',
  structures: [
    {
      id: 'I',
      name: 'Albuterol',
      smiles: flatAlbuterolSmiles,
      pubchemMolBlock: 'FLAT_MOL_BLOCK',
      chemicalClass: 'Phenylethanolamine',
      pharmacologicalClass: 'Beta-2 Agonist',
      target: 'Beta-2 AR',
      reversibility: 'Reversible',
      route: 'Inhaled',
      keyFunctionalGroups: ['Saligenin'],
      pkPdHighlights: { onset: '5 min', duration: '4-6 h', halfLife: '', elimination: '' },
      sarNotes: 'Racemic SABA.',
    },
    {
      id: 'II',
      name: 'Levalbuterol',
      smiles: flatAlbuterolSmiles,
      pubchemMolBlock: 'LEV_MOL_BLOCK',
      chemicalClass: 'Phenylethanolamine',
      pharmacologicalClass: 'Beta-2 Agonist',
      target: 'Beta-2 AR',
      reversibility: 'Reversible',
      route: 'Inhaled',
      keyFunctionalGroups: ['Saligenin'],
      pkPdHighlights: { onset: '5 min', duration: '6 h', halfLife: '', elimination: '' },
      sarNotes: 'Pure (R)-eutomer.',
    },
  ],
  chemicalStructures: [
    {
      id: 'albuterol',
      name: 'Albuterol',
      cid: 2083,
      smiles: chiralAlbuterolSmiles,
      pubchemMolBlock: 'CHIRAL_MOL_BLOCK',
      chemicalClass: 'Phenylethanolamine',
      pharmacologicalClass: 'Beta-2 Agonist',
      target: 'Beta-2 AR',
      reversibility: 'Reversible',
      route: 'Inhaled',
      keyFunctionalGroups: ['Saligenin', 'N-tert-Butyl'],
      pkPdHighlights: { onset: '', duration: '', halfLife: '4 h', elimination: 'Renal' },
      sarNotes: 'Racemic SABA with COMT-resistant saligenin ring.',
    },
  ],
};

const merged = extractStructures(mergeTestModule);
assert.strictEqual(merged.length, 2, 'Albuterol and Levalbuterol with same flat SMILES must NOT merge');
assert.strictEqual(merged[0].name, 'Albuterol');
assert.strictEqual(merged[1].name, 'Levalbuterol');
assert.strictEqual(merged[0].smiles, chiralAlbuterolSmiles, 'Chiral SMILES must beat flat SMILES');
assert.strictEqual(merged[0].pubchemMolBlock, 'CHIRAL_MOL_BLOCK', 'pubchemMolBlock must come atomically from winning SMILES entry');
assert.strictEqual(merged[0].pkPdHighlights.halfLife, '4 h', 'pkPdHighlights should merge property-by-property');
assert.strictEqual(merged[0].pkPdHighlights.onset, '5 min', 'pkPdHighlights should preserve existing onset');

// Duplicate id/cid merge test
const cidMergeModule: ReviewModule = {
  ...emptyModule,
  id: 'cid_merge_test',
  structures: [
    {
      id: 'albuterol_a',
      name: 'Albuterol',
      cid: 2083,
      smiles: flatAlbuterolSmiles,
      pubchemMolBlock: 'FLAT_BLOCK',
      chemicalClass: 'Beta-2',
      pharmacologicalClass: 'Beta-2',
      target: 'Beta-2',
      reversibility: 'Reversible',
      route: 'Inhaled',
      keyFunctionalGroups: [],
      pkPdHighlights: { onset: '', duration: '', halfLife: '', elimination: '' },
      sarNotes: 'Short.',
    },
    {
      id: 'albuterol_b',
      name: 'Salbutamol',
      cid: 2083,
      smiles: chiralAlbuterolSmiles,
      pubchemMolBlock: 'CHIRAL_BLOCK',
      chemicalClass: 'Beta-2',
      pharmacologicalClass: 'Beta-2',
      target: 'Beta-2',
      reversibility: 'Reversible',
      route: 'Inhaled',
      keyFunctionalGroups: ['Saligenin'],
      pkPdHighlights: { onset: '5 min', duration: '', halfLife: '', elimination: '' },
      sarNotes: 'Longer SAR note.',
    },
  ],
};
const cidMerged = extractStructures(cidMergeModule);
assert.strictEqual(cidMerged.length, 1, 'Matching numeric cid must merge entries');
assert.strictEqual(cidMerged[0].smiles, chiralAlbuterolSmiles);
assert.strictEqual(cidMerged[0].pubchemMolBlock, 'CHIRAL_BLOCK');

// ============================================================================
// 3. Unit tests: mapCategoryToRoleType
// ============================================================================
assert.strictEqual(mapCategoryToRoleType('stability'), 'PK');
assert.strictEqual(mapCategoryToRoleType('solubility'), 'PK');
assert.strictEqual(mapCategoryToRoleType('pk'), 'PK');
assert.strictEqual(mapCategoryToRoleType('binding'), 'PD');
assert.strictEqual(mapCategoryToRoleType('prodrug'), 'PRODRUG');
assert.notStrictEqual(
  mapCategoryToRoleType('binding', 'Saligenin', 'Avoids cardiac toxicity while preserving bronchodilation'),
  'TOXICITY',
  'Negated toxicity in purpose must not classify as TOXICITY'
);
assert.strictEqual(
  mapCategoryToRoleType('binding', 'Quinone imine reactive metabolite', 'Causes hepatotoxicity'),
  'TOXICITY'
);

// Table: every pre-existing category keeps its current result, and the
// module-level 'pharmacophore' / 'metabolism' categories map to PD / PK.
{
  const table: Array<[string | undefined, string]> = [
    ['binding', 'PD'],
    ['pk', 'PK'],
    ['solubility', 'PK'],
    ['stability', 'PK'],
    ['prodrug', 'PRODRUG'],
    ['scaffold', 'CORE'],
    [undefined, 'CORE'],
    ['something-else', 'CORE'],
    ['pharmacophore', 'PD'],
    ['metabolism', 'PK'],
  ];
  for (const [category, expected] of table) {
    assert.strictEqual(
      mapCategoryToRoleType(category),
      expected,
      `mapCategoryToRoleType('${category}') must be ${expected}`,
    );
  }
}

// ============================================================================
// 4. Unit tests: Sentence-to-moiety golden-pair test
// ============================================================================
const attrResult = attributeSentencesToMoieties(
  {
    sarNotes:
      'The saligenin moiety resists COMT 3-O-methylation, enabling oral activity. The aromatic ring is planar. N-tert-butyl confers 29x selectivity (approx. 3.5-fold vs. isoproterenol).',
    pkPdHighlights: {
      onset: '5 min',
      duration: '4-6 h',
      halfLife: '4 h',
      elimination: 'Renal sulfate conjugation',
    },
  },
  [
    { id: 'saligenin', label: '3-Hydroxymethylphenol (Saligenin Ring)', roleType: 'PK' },
    { id: 'tbutyl', label: 'N-tert-Butyl Group', roleType: 'PD' },
  ]
);

const saligeninSentences = attrResult.sentencesByMoietyId.get('saligenin') || [];
assert.strictEqual(saligeninSentences.length, 1);
assert.ok(saligeninSentences[0].includes('COMT'), 'Saligenin sentence should be attributed to saligenin moiety');

const tbutylSentences = attrResult.sentencesByMoietyId.get('tbutyl') || [];
assert.strictEqual(tbutylSentences.length, 1);
assert.ok(tbutylSentences[0].includes('approx. 3.5-fold'), 'Abbreviation-safe split must keep approx. 3.5-fold intact');

const allAssigned = [...saligeninSentences, ...tbutylSentences];
assert.ok(
  !allAssigned.some((s) => s.includes('aromatic ring is planar')),
  'Stopword "ring" alone must not match any moiety'
);

// ============================================================================
// 4b. Unit tests: HCTZ stopword attribution & targetInteraction wiring
// ============================================================================
const renalModule = BUILT_IN_MODULES.renal_review_mcp2();
const renalLesson = buildFallbackGuidedLesson(renalModule);
const hctzBlock = renalLesson.chapters
  .flatMap((ch) => ch.blocks)
  .find(
    (b): b is Extract<typeof b, { type: 'moiety-role' }> =>
      b.type === 'moiety-role' && b.drugName.toLowerCase().includes('hydrochlorothiazide')
  );
assert.ok(hctzBlock, 'Expected Hydrochlorothiazide moiety-role block in renal_review_mcp2');

const chloroMoiety = hctzBlock.moieties.find((m) => m.label.includes('6-Chloro'));
assert.ok(chloroMoiety, 'Expected 6-Chloro moiety on HCTZ');
assert.ok(
  !chloroMoiety.whyItMatters?.includes(
    'Long-term antihypertensive efficacy is mediated by reduction of peripheral vascular resistance'
  ),
  '6-Chloro moiety must NOT receive the peripheral vascular resistance efficacy sentence as whyItMatters'
);
assert.ok(chloroMoiety.targetInteraction, '6-Chloro moiety must have targetInteraction');
assert.strictEqual(chloroMoiety.targetInteraction.type, 'steric-mimic');
assert.ok(
  chloroMoiety.targetInteraction.partnerLabel.includes('Cl⁻'),
  `Expected 6-Chloro partnerLabel to include "Cl⁻", got "${chloroMoiety.targetInteraction.partnerLabel}"`
);
assert.ok(
  chloroMoiety.targetInteraction.examTrap && chloroMoiety.targetInteraction.examTrap.trim().length > 0,
  '6-Chloro targetInteraction must have a non-empty examTrap'
);

const sulfonamideMoiety = hctzBlock.moieties.find((m) => m.label.includes('7-Sulfonamide'));
assert.ok(sulfonamideMoiety, 'Expected 7-Sulfonamide moiety on HCTZ');
assert.ok(sulfonamideMoiety.targetInteraction, '7-Sulfonamide moiety must have targetInteraction');
assert.strictEqual(sulfonamideMoiety.targetInteraction.type, 'hydrogen-bond');
assert.ok(
  sulfonamideMoiety.targetInteraction.partnerLabel.includes('Asn148'),
  `Expected 7-Sulfonamide partnerLabel to include "Asn148", got "${sulfonamideMoiety.targetInteraction.partnerLabel}"`
);
assert.ok(
  sulfonamideMoiety.targetInteraction.ionizationState?.includes('9.2'),
  `Expected 7-Sulfonamide ionizationState to include "9.2", got "${sulfonamideMoiety.targetInteraction.ionizationState}"`
);
assert.ok(
  sulfonamideMoiety.targetInteraction.examTrap?.includes('Zn'),
  `Expected 7-Sulfonamide examTrap to mention "Zn", got "${sulfonamideMoiety.targetInteraction.examTrap}"`
);

// ============================================================================
// 5. RDKit WASM 7-Rule Audit
// ============================================================================
const auditScope = process.env.AUDIT_SCOPE === 'respiratory' ? 'respiratory' : 'all';

const modulesToAudit: ReviewModule[] =
  auditScope === 'all'
    ? Object.values(BUILT_IN_MODULES).map((fn) => fn())
    : [
        BUILT_IN_MODULES.respiratory_review_mcp2(),
        getDefaultRespiratoryBronchodilatorsModule(),
        getDefaultRespiratoryAntiinflammatoriesModule(),
      ];

const SINGULAR_LOCANT_RE =
  /^(?:6α|17α|C20|3|5|ortho|para)-/i;
const PLURAL_LOCANT_RE =
  /\b(?:positions|groups|moieties|hydroxyls|esters|rings|halogens)\b|,|\d+\s*,\s*\d+/i;

const auditFailures: string[] = [];
let totalMoietiesChecked = 0;
let totalDrugsChecked = 0;
let totalContrastItemsChecked = 0;

// Rule 7a: Every PROTOTYPE_CONTRASTS prototype SMILES parses via rdkit.get_mol
for (const entry of PROTOTYPE_CONTRASTS) {
  let mol: any = null;
  try {
    mol = rdkit.get_mol(entry.prototypeSmiles);
    if (!mol || (mol.is_valid && !mol.is_valid())) {
      auditFailures.push(`[Rule 7] PROTOTYPE_CONTRASTS "${entry.id}" invalid prototypeSmiles: ${entry.prototypeSmiles}`);
    }
  } finally {
    mol?.delete();
  }
}

for (const mod of modulesToAudit) {
  const lesson = buildFallbackGuidedLesson(mod);
  const extracted = extractStructures(mod);
  const structByName = new Map<string, ChemicalStructure>();
  for (const s of extracted) {
    structByName.set(s.name, s);
  }

  for (const chapter of lesson.chapters) {
    for (const block of chapter.blocks) {
      if (block.type === 'contrast-check') {
        for (const item of block.items) {
          if (!item.smiles) {
            auditFailures.push(`[Rule 7] ${mod.id} / ${block.id} / ${item.id}: missing SMILES`);
            continue;
          }
          totalContrastItemsChecked += 1;
          let mol: any = null;
          try {
            mol = rdkit.get_mol(item.smiles);
            if (!mol || (mol.is_valid && !mol.is_valid())) {
              auditFailures.push(`[Rule 7] ${mod.id} / ${block.id} / ${item.id}: invalid SMILES "${item.smiles}"`);
            }
          } finally {
            mol?.delete();
          }
        }
        continue;
      }

      if (block.type !== 'moiety-role') continue;
      totalDrugsChecked += 1;

      const srcStruct = structByName.get(block.drugName);
      const isBiologic = srcStruct ? isBiologicOrMacromolecule(srcStruct) : false;
      if (isBiologic) continue;

      let mol: any = null;
      try {
        mol = rdkit.get_mol(block.smiles);
        if (!mol || (mol.is_valid && !mol.is_valid())) {
          auditFailures.push(`[Rule 3] ${mod.id} / ${block.drugName}: invalid drug SMILES "${block.smiles}"`);
          continue;
        }
        const heavyAtoms = typeof mol.get_num_atoms === 'function' ? mol.get_num_atoms() : 0;

        let genuineSmartsCount = 0;
        const atomSetsSeen = new Map<string, string>();

        for (const m of block.moieties) {
          totalMoietiesChecked += 1;

          // Rule 1: No default_core / default_* / [*;R] wildcards on small molecules
          if (m.id.startsWith('default_') || m.smarts === '[*;R]') {
            auditFailures.push(`[Rule 1] ${mod.id} / ${block.drugName} / ${m.id}: forbidden wildcard/default moiety`);
          }

          // Rule 2: smarts: undefined only when isConceptual === true
          if (!m.smarts) {
            if (m.isConceptual !== true) {
              auditFailures.push(`[Rule 2] ${mod.id} / ${block.drugName} / ${m.id}: smarts is undefined but isConceptual !== true`);
            }
            continue;
          }

          let qmol: any = null;
          try {
            qmol = rdkit.get_qmol(m.smarts);
            if (!qmol) {
              auditFailures.push(`[Rule 3] ${mod.id} / ${block.drugName} / ${m.label}: get_qmol failed for "${m.smarts}"`);
              continue;
            }
            const rawMatches = JSON.parse(mol.get_substruct_matches(qmol));
            if (!Array.isArray(rawMatches) || rawMatches.length === 0) {
              auditFailures.push(`[Rule 3] ${mod.id} / ${block.drugName} / ${m.label}: SMARTS "${m.smarts}" matched 0 atoms`);
              continue;
            }

            genuineSmartsCount += 1;

            // Collect union of matched atom indices & distinct sorted sets
            const unionAtoms = new Set<number>();
            const distinctSortedSets = new Set<string>();
            for (const matchObj of rawMatches) {
              const atoms: number[] = Array.isArray(matchObj.atoms) ? matchObj.atoms : [];
              for (const a of atoms) unionAtoms.add(a);
              const sortedKey = [...atoms].sort((a, b) => a - b).join(',');
              distinctSortedSets.add(sortedKey);
            }

            // Rule 4: Atom-set uniqueness across all moieties on the same drug
            const fullAtomKey = Array.from(unionAtoms).sort((a, b) => a - b).join(',');
            if (atomSetsSeen.has(fullAtomKey)) {
              auditFailures.push(
                `[Rule 4] ${mod.id} / ${block.drugName}: "${m.label}" and "${atomSetsSeen.get(fullAtomKey)}" matched identical atom set [${fullAtomKey}]`
              );
            } else {
              atomSetsSeen.set(fullAtomKey, m.label);
            }

            // Rule 5: Non-CORE moieties on multi-moiety drugs match < 85% of heavy atoms
            if (block.moieties.length > 1 && m.roleType !== 'CORE' && heavyAtoms > 0) {
              const coverage = unionAtoms.size / heavyAtoms;
              if (coverage >= 0.85) {
                auditFailures.push(
                  `[Rule 5] ${mod.id} / ${block.drugName} / ${m.label} (${m.roleType}): matched ${unionAtoms.size}/${heavyAtoms} (${(coverage * 100).toFixed(0)}%) >= 85%`
                );
              }
            }

            // Rule 6: Singular positional locant moieties match <= 1 distinct set (<= 2 for explicit tautomers)
            if (SINGULAR_LOCANT_RE.test(m.label) && !PLURAL_LOCANT_RE.test(m.label)) {
              const isTautomer = /tautomer/i.test(m.label);
              const maxAllowed = isTautomer ? 2 : 1;
              if (distinctSortedSets.size > maxAllowed) {
                auditFailures.push(
                  `[Rule 6] ${mod.id} / ${block.drugName} / ${m.label}: singular locant matched ${distinctSortedSets.size} distinct atom sets (max ${maxAllowed})`
                );
              }
            }
          } finally {
            qmol?.delete();
          }
        }

        // Rule 3b: minimum genuine SMARTS moiety count per small molecule
        const minRequired =
          (srcStruct?.keyFunctionalGroups?.length ?? 0) >= 2 ||
          (srcStruct?.pharmacophores?.length ?? 0) >= 2
            ? 2
            : 1;
        if (genuineSmartsCount < minRequired) {
          auditFailures.push(
            `[Rule 3] ${mod.id} / ${block.drugName}: only ${genuineSmartsCount} genuine SMARTS moieties (expected >= ${minRequired})`
          );
        }
      } finally {
        mol?.delete();
      }
    }
  }
}

if (auditFailures.length > 0) {
  console.error(`RDKit Audit Failures (${auditFailures.length}):\n` + auditFailures.join('\n'));
}
assert.strictEqual(
  auditFailures.length,
  0,
  `RDKit audit failed with ${auditFailures.length} violation(s):\n${auditFailures.slice(0, 10).join('\n')}`
);

console.log(
  `✓ Guided lesson fallback & RDKit audit passed (scope=${auditScope}, modules=${modulesToAudit.length}, drugs=${totalDrugsChecked}, moieties=${totalMoietiesChecked}, contrastItems=${totalContrastItemsChecked}).`
);
