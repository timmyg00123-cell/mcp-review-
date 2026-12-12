import assert from 'node:assert';
import { createRequire } from 'node:module';
import {
  getCorrectedSmarts,
  isBiologicOrMacromolecule,
  isFibrinolyticBiologic,
  SMARTS_OVERRIDE_DICT,
} from '../src/utils/smartsDictionary.js';
import { KNOWN_DRUG_SMILES, getKnownDrugSmiles } from '../src/utils/knownDrugSmiles.js';
import { getDefaultRespiratoryReviewModule } from '../src/data/respiratoryReviewModuleData.js';
import { STEROID_AND_LEUKOTRIENE_STRUCTURES } from '../src/data/exam1/exam1Structures.js';
import {
  getPharmacophoresForStructure,
  hasCuratedPharmacophores,
  normalizeDrugKey,
} from '../src/utils/pharmacophoreData.js';

const require = createRequire(import.meta.url);

// 1. Furfurylamino on Furosemide
const furosemideTag = 'Furfurylamino substituent at C2';
const furosemideSmarts = getCorrectedSmarts(furosemideTag, '');
assert.strictEqual(furosemideSmarts, 'NCc1ccco1', 'Furfurylamino substituent at C2 must resolve to NCc1ccco1');

// 2. Furan & Benzofuran
assert.strictEqual(getCorrectedSmarts('Furan ring', ''), 'c1ccco1');
assert.strictEqual(getCorrectedSmarts('2-Butylbenzofuran Core', ''), 'c1ccc2occc2c1');

// 3. Amines & Heterocycles
assert.strictEqual(getCorrectedSmarts('Secondary Propylamino Group', ''), 'NCCC');
assert.strictEqual(getCorrectedSmarts('Tertiary Diethylamino Group', ''), 'N(CC)CC');
assert.strictEqual(getCorrectedSmarts('Pyridine ring', ''), 'c1ccncc1');
assert.strictEqual(getCorrectedSmarts('Piperazine ring', ''), 'C1CNCCN1');

// 4. Existing overrides must remain intact
assert.strictEqual(getCorrectedSmarts('hexahydronaphthalene', ''), '[#6]1~[#6]~[#6]~[#6]2~[#6]~[#6]~[#6]~[#6]~[#6]2~[#6]1');
assert.strictEqual(getCorrectedSmarts('sulfonamide', ''), 'S(=O)(=O)N');

// 5. Alkyl groups and no inverted substring matches (e.g. methyl should NOT match trifluoromethyl)
assert.strictEqual(getCorrectedSmarts('Methyl group', ''), '[CH3]', '"Methyl group" must resolve to [CH3], NOT C(F)(F)F');
assert.strictEqual(getCorrectedSmarts('16-beta-methyl group', ''), '[CH3]', '"16-beta-methyl group" must resolve to [CH3]');
assert.strictEqual(getCorrectedSmarts('Alpha-methyl substituent', ''), '[CH3]', '"Alpha-methyl substituent" must resolve to [CH3]');
assert.strictEqual(getCorrectedSmarts('6α-methyl group', ''), '[CH3]', '"6α-methyl group" must resolve to [CH3]');
assert.strictEqual(getCorrectedSmarts('2-Carbon ethyl linker', ''), '[CH2][CH3]', '"2-Carbon ethyl linker" must resolve to [CH2][CH3], NOT C(F)(F)F');
assert.strictEqual(getCorrectedSmarts('Propyl chain', ''), 'CCC', '"Propyl chain" must resolve to CCC');
assert.strictEqual(getCorrectedSmarts('Butyl substituent', ''), 'CCCC', '"Butyl substituent" must resolve to CCCC');
assert.strictEqual(getCorrectedSmarts('Saligenin head group', ''), 'c1ccc(O)c(CO)c1', 'Saligenin must resolve to c1ccc(O)c(CO)c1');
assert.strictEqual(getCorrectedSmarts('3-hydroxymethyl-4-hydroxyphenol', ''), 'c1ccc(O)c(CO)c1');
assert.strictEqual(getCorrectedSmarts('Cromone core', ''), 'O=c1ccoc2ccccc12');
assert.strictEqual(getCorrectedSmarts('Carbostyril ring', ''), 'O=c1ccc2ccccc2[nH]1');
assert.strictEqual(getCorrectedSmarts('8-Hydroxyquinolin-2(1H)-one core', ''), 'O=c1ccc2c(O)cccc2[nH]1');
assert.strictEqual(getCorrectedSmarts('Trifluoromethyl group', ''), 'C(F)(F)F', 'Trifluoromethyl must still resolve to C(F)(F)F');

// 5b. Negative clauses and non-structural qualifier-only labels
assert.strictEqual(getCorrectedSmarts('Lack of 17-alpha-OH', ''), '', 'Negative clause "Lack of 17-alpha-OH" must return empty SMARTS');
assert.strictEqual(getCorrectedSmarts('Absence of catechol hydroxyls', ''), '', 'Negative clause "Absence of catechol hydroxyls" must return empty SMARTS');
assert.strictEqual(getCorrectedSmarts('Pure eutomer single enantiomer', ''), '', 'Qualifier-only label must return empty SMARTS');
assert.strictEqual(
  getCorrectedSmarts('4-Carboxybenzyl group (non-biphenyl, non-tetrazole)', ''),
  getCorrectedSmarts('4-Carboxybenzyl group', ''),
  'Negative parentheticals must be stripped before SMARTS matching'
);

// 6. Biologic classification: cyclic peptides like Desmopressin must NEVER be classified as fibrinolytic biologics
const desmopressinMock: any = {
  id: 'desmopressin',
  name: 'Desmopressin (DDAVP)',
  smiles: 'CC(=O)NC1CSSCC(C(=O)NC(CC2=CC=C(C=C2)O)C(=O)NC(CC3=CC=CC=C3)C(=O)NC(CCC(=O)N)C(=O)NC(CC(=O)N)C(=O)N1)NC(=O)C4CCCN4C(=O)C(CCCN=C(N)N)NC(=O)CNC(=O)N',
  keyFunctionalGroups: ['1-deamino cysteine', '8-D-arginine substitution', 'Phe3 aromatic residue'],
  pharmacophores: [
    { id: 'p1', name: '1-Deamino modification', purpose: 'Protects against aminopeptidase degradation' },
    { id: 'p2', name: '8-D-arginine residue', purpose: 'V2 receptor selectivity over V1a' },
    { id: 'p3', name: 'Phe3 residue', purpose: 'Receptor binding pocket interaction' },
  ],
};
assert.strictEqual(isFibrinolyticBiologic(desmopressinMock), false, 'Desmopressin must NOT be classified as a fibrinolytic biologic');
assert.strictEqual(isBiologicOrMacromolecule(desmopressinMock), false, 'Desmopressin object must NOT be classified as a macromolecule');
assert.ok(getCorrectedSmarts('8-D-arginine residue', '').length > 0, '8-D-arginine residue must resolve to non-empty SMARTS');
assert.ok(getCorrectedSmarts('Phe3 residue', '').length > 0, 'Phe3 residue must resolve to non-empty SMARTS');

for (const bioName of ['Alteplase (t-PA)', 'Reteplase', 'Tenecteplase', 'Streptokinase', 'Urokinase']) {
  assert.strictEqual(
    isFibrinolyticBiologic({ name: bioName } as any),
    true,
    `${bioName} must be classified as a fibrinolytic biologic`
  );
}

// 7. RDKit WASM validation of every KNOWN_DRUG_SMILES entry + Dabigatran Etexilate hexyl carbamate SMARTS
const initRDKit = require('@rdkit/rdkit');
const rdkit = await initRDKit();

const knownEntries = Object.entries(KNOWN_DRUG_SMILES);
assert.ok(knownEntries.length >= 35, 'KNOWN_DRUG_SMILES must contain the offline fallback drug dictionary');

for (const [drugKey, smiles] of knownEntries) {
  let mol: any = null;
  try {
    mol = rdkit.get_mol(smiles);
    assert.ok(
      mol && (!mol.is_valid || mol.is_valid()),
      `KNOWN_DRUG_SMILES["${drugKey}"] failed RDKit parsing: ${smiles}`
    );
  } finally {
    if (mol) mol.delete();
  }
}

const dabigatranEtexSmiles = KNOWN_DRUG_SMILES.dabigatran_etexilate;
const hexylCarbamateSmarts = getCorrectedSmarts('Hexyl carbamate', '');
assert.ok(hexylCarbamateSmarts.length > 0, 'Hexyl carbamate must resolve to a non-empty SMARTS');
{
  const mol = rdkit.get_mol(dabigatranEtexSmiles);
  const qmol = rdkit.get_qmol(hexylCarbamateSmarts);
  try {
    assert.ok(mol && qmol, 'Dabigatran etexilate mol and Hexyl carbamate qmol must initialize');
    const matches = JSON.parse(mol.get_substruct_matches(qmol));
    assert.ok(
      Array.isArray(matches) && matches.length > 0,
      `KNOWN_DRUG_SMILES.dabigatran_etexilate must match Hexyl carbamate SMARTS (${hexylCarbamateSmarts})`
    );
  } finally {
    if (mol) mol.delete();
    if (qmol) qmol.delete();
  }
}

assert.strictEqual(
  getKnownDrugSmiles('dabigatran_etexilate_mesylate'),
  KNOWN_DRUG_SMILES.dabigatran_etexilate,
  'Longest-key partial match must resolve dabigatran_etexilate_mesylate to dabigatran_etexilate rather than dabigatran'
);

// 8. Phase 1 prototypes in KNOWN_DRUG_SMILES + boundary-safe lookup
for (const proto of ['epinephrine', 'albuterol', 'atropine', 'hydrocortisone']) {
  assert.ok(KNOWN_DRUG_SMILES[proto], `KNOWN_DRUG_SMILES must include Phase 1 prototype "${proto}"`);
}
assert.strictEqual(getKnownDrugSmiles('norepinephrine'), undefined, 'norepinephrine must not falsely match epinephrine');
assert.strictEqual(getKnownDrugSmiles('levalbuterol'), undefined, 'levalbuterol must not falsely match albuterol');

// 9. hasCuratedPharmacophores & RDKit WASM audit of all respiratory_review_mcp2 + Phase 1 Respiratory curated entries
assert.strictEqual(
  hasCuratedPharmacophores({ id: 'unknown_placeholder_drug', name: 'Unknown Placeholder Drug' } as any),
  false,
  'hasCuratedPharmacophores must return false for uncurated drugs'
);

const respModule = getDefaultRespiratoryReviewModule();
const respiratoryStructuresToAudit = [
  ...(respModule.chemicalStructures || []),
  STEROID_AND_LEUKOTRIENE_STRUCTURES.budesonide,
  {
    id: 'atropine',
    name: 'Atropine',
    smiles: KNOWN_DRUG_SMILES.atropine,
    chemicalClass: 'Tropane alkaloid',
    pharmacologicalClass: 'Muscarinic antagonist',
    target: 'M1-M5',
    reversibility: 'Reversible',
    route: 'IV',
    keyFunctionalGroups: [],
    pkPdHighlights: { onset: '', duration: '', halfLife: '', elimination: '' },
    sarNotes: '',
  } as any,
  {
    id: 'cromolyn',
    name: 'Cromolyn sodium',
    smiles: 'O=C(O)c1cc(=O)c2c(OCC(O)COc3cccc4c3oc(C(=O)O)cc4=O)cccc2o1',
    chemicalClass: 'Bis-chromone',
    pharmacologicalClass: 'Mast cell stabilizer',
    target: 'GPR35',
    reversibility: 'Reversible',
    route: 'Inhalation',
    keyFunctionalGroups: [],
    pkPdHighlights: { onset: '', duration: '', halfLife: '', elimination: '' },
    sarNotes: '',
  } as any,
];

const SINGULAR_LOCANT_PREFIX =
  /^(?:\(R\)-|3-|4-|6α-|6alpha-|8-|9α-|9alpha-|11β-|11beta-|16α-|16alpha-|16β-|16beta-|17α-|17alpha-|17β-|17beta-|18-|21-|C21-|N1-|N3-|N7|alpha-)/i;

for (const structure of respiratoryStructuresToAudit) {
  assert.strictEqual(
    hasCuratedPharmacophores(structure),
    true,
    `hasCuratedPharmacophores must return true for Respiratory structure "${structure.id}"`
  );
  assert.strictEqual(
    normalizeDrugKey({ ...structure, name: '', cid: undefined }),
    normalizeDrugKey({ ...structure, id: '', cid: undefined }),
    `normalizeDrugKey must resolve identically by id and name for "${structure.id}"`
  );

  const mol = rdkit.get_mol(structure.smiles || structure.canonicalSmiles);
  try {
    assert.ok(mol && (!mol.is_valid || mol.is_valid()), `Failed to parse SMILES for "${structure.id}"`);
    const numHeavy = mol.get_num_atoms();
    const groups = getPharmacophoresForStructure(structure);
    assert.ok(groups.length > 0, `Expected curated pharmacophores for "${structure.id}"`);

    const seenAtomSets = new Map<string, string>();
    for (const pg of groups) {
      assert.ok(pg.smarts && pg.smarts.length > 0, `Missing SMARTS on "${structure.id}" moiety "${pg.name}"`);
      const qmol = rdkit.get_qmol(pg.smarts);
      try {
        assert.ok(
          qmol && (!qmol.is_valid || qmol.is_valid()),
          `Invalid SMARTS on "${structure.id}" moiety "${pg.name}": ${pg.smarts}`
        );
        const matches = JSON.parse(mol.get_substruct_matches(qmol));
        assert.ok(
          Array.isArray(matches) && matches.length >= 1,
          `0 matches on "${structure.id}" moiety "${pg.name}": ${pg.smarts}`
        );

        const distinctSets = [
          ...new Set(matches.map((m: { atoms: number[] }) => [...m.atoms].sort((a, b) => a - b).join(','))),
        ];
        const maxMatchedAtoms = Math.max(...matches.map((m: { atoms: number[] }) => m.atoms.length));
        const pctHeavy = maxMatchedAtoms / numHeavy;
        if (!/core|scaffold/i.test(pg.name)) {
          assert.ok(
            pctHeavy < 0.85,
            `Non-CORE moiety "${pg.name}" on "${structure.id}" matched ${(pctHeavy * 100).toFixed(1)}% >= 85%`
          );
        }
        if (SINGULAR_LOCANT_PREFIX.test(pg.name)) {
          assert.ok(
            distinctSets.length <= 1,
            `Singular locant moiety "${pg.name}" on "${structure.id}" matched ${distinctSets.length} distinct sets`
          );
        }
        for (const atomSet of distinctSets) {
          assert.ok(
            !seenAtomSets.has(atomSet),
            `Atom-set collision on "${structure.id}" between "${seenAtomSets.get(atomSet)}" and "${pg.name}" ([${atomSet}])`
          );
          seenAtomSets.set(atomSet, pg.name);
        }
      } finally {
        if (qmol) qmol.delete();
      }
    }
  } finally {
    if (mol) mol.delete();
  }
}

// Benzazepinone: the 7-membered lactam must be benzo-fused. Ivabradine and benazepril
// match (their fused aromatic pair sits at different ring positions); caprolactam, a
// non-aromatic 7-membered lactam, must not.
{
  const benzazepinoneSmarts = SMARTS_OVERRIDE_DICT['benzazepinone'];
  assert.ok(benzazepinoneSmarts, 'benzazepinone SMARTS must exist');
  const countMatches = (smiles: string): number => {
    const mol = rdkit.get_mol(smiles);
    const qmol = rdkit.get_qmol(benzazepinoneSmarts);
    try {
      // RDKit JS returns "{}" (not an array) when nothing matches.
      const raw: unknown = JSON.parse(mol.get_substruct_matches(qmol) || '[]');
      if (!Array.isArray(raw)) return 0;
      return new Set(raw.map((m: { atoms: number[] }) => [...m.atoms].sort((a, b) => a - b).join(','))).size;
    } finally {
      qmol.delete();
      mol.delete();
    }
  };
  assert.ok(countMatches('CN(CCCN1CCC2=CC(=C(C=C2CC1=O)OC)OC)CC3CC4=CC(=C(C=C34)OC)OC') >= 1, 'ivabradine must match benzazepinone');
  assert.ok(countMatches('CCOC(=O)C(CCC1=CC=CC=C1)NC2CCC3=CC=CC=C3N(C2=O)CC(=O)O') >= 1, 'benazepril must match benzazepinone');
  assert.strictEqual(countMatches('C1CCC(=O)NCC1'), 0, 'caprolactam must not match benzazepinone');
}

console.log(
  `✓ All SMARTS dictionary, ${knownEntries.length}/${knownEntries.length} KNOWN_DRUG_SMILES, & ${respiratoryStructuresToAudit.length}/${respiratoryStructuresToAudit.length} Respiratory curated pharmacophore RDKit tests passed`
);
