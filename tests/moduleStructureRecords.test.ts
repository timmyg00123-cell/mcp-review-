/**
 * Guards the Heart Failure module's own stored ChemicalStructure records against
 * the authored class lessons (the reference) and against PubChem connectivity.
 *
 * Several of these drugs have constitutional isomers with an identical molecular
 * weight (digoxin 780.9, milrinone 211.22, fosinopril 563.7), so every structural
 * assertion here is canonical-SMILES equality. MW is only ever checked for
 * self-consistency with the record's own SMILES, never used to identify a molecule.
 */
import assert from 'node:assert';
import { createRequire } from 'node:module';
import { heartFailureStructures } from '../src/data/heartFailureModuleData';
import { DIGOXIN_STEM_STRUCTURE, DIGOXIN_WORKBENCH_DATA } from '../src/data/heartFailureWorkbenchData';
import { CLASS_LESSONS_BY_ID } from '../src/data/classLessons';
import { MODULE_INTROS } from '../src/data/classLessons/moduleIntros';
import { getPharmacophoresForStructure, hasCuratedPharmacophores } from '../src/utils/pharmacophoreData';
import type { ChemicalStructure, StructuralWorkbenchData } from '../src/types/reviewModule';

const require = createRequire(import.meta.url);
const initRDKit = require('@rdkit/rdkit');
const rdkit = await initRDKit();

// ---------------------------------------------------------------------------
// RDKit helpers
// ---------------------------------------------------------------------------
function canonical(smiles: string): string {
  let mol: any = null;
  try {
    mol = rdkit.get_mol(smiles);
    return mol && (!mol.is_valid || mol.is_valid()) ? mol.get_smiles() : '';
  } catch {
    return '';
  } finally {
    try { mol?.delete(); } catch { /* ignore */ }
  }
}

function averageMolWeight(smiles: string): number {
  let mol: any = null;
  try {
    mol = rdkit.get_mol(smiles);
    if (!mol) return NaN;
    return JSON.parse(mol.get_descriptors()).amw as number;
  } catch {
    return NaN;
  } finally {
    try { mol?.delete(); } catch { /* ignore */ }
  }
}

/** Number of distinct atom sets in `smiles` hit by `smarts` (0 when the SMARTS is invalid). */
function uniqueMatchCount(smiles: string, smarts: string): number {
  let mol: any = null;
  let qmol: any = null;
  try {
    mol = rdkit.get_mol(smiles);
    qmol = rdkit.get_qmol(smarts);
    if (!mol || !qmol) return 0;
    const raw = JSON.parse(mol.get_substruct_matches(qmol) || '[]') as Array<{ atoms: number[] }>;
    const seen = new Set(raw.map((m) => [...m.atoms].sort((a, b) => a - b).join(',')));
    return seen.size;
  } catch {
    return 0;
  } finally {
    try { qmol?.delete(); } catch { /* ignore */ }
    try { mol?.delete(); } catch { /* ignore */ }
  }
}

// ---------------------------------------------------------------------------
// 1. The records under guard
//
// `pubchemConnectivity` is the ConnectivitySMILES served by PubChem PUG REST for
// the listed CID, pasted verbatim. `classId` names the authored class lesson that
// is the in-repo reference for this drug.
// ---------------------------------------------------------------------------
interface GuardedRecord {
  drugKey: string;
  classId: string;
  cid: number;
  pubchemConnectivity: string;
}

const GUARDED_RECORDS: GuardedRecord[] = [
  {
    drugKey: 'digoxin',
    classId: 'cardiac_glycosides',
    cid: 2724385,
    pubchemConnectivity:
      'CC1C(C(CC(O1)OC2C(OC(CC2O)OC3C(OC(CC3O)OC4CCC5(C(C4)CCC6C5CC(C7(C6(CCC7C8=CC(=O)OC8)O)C)O)C)C)C)O)O',
  },
  {
    drugKey: 'losartan',
    classId: 'arbs',
    cid: 3961,
    pubchemConnectivity: 'CCCCC1=NC(=C(N1CC2=CC=C(C=C2)C3=CC=CC=C3C4=NNN=N4)CO)Cl',
  },
  {
    drugKey: 'sacubitril',
    classId: 'neprilysin_inhibitors',
    cid: 9811834,
    pubchemConnectivity: 'CCOC(=O)C(C)CC(CC1=CC=C(C=C1)C2=CC=CC=C2)NC(=O)CCC(=O)O',
  },
  {
    drugKey: 'fosinopril',
    classId: 'ace_inhibitors',
    cid: 9601226,
    pubchemConnectivity: 'CCC(=O)OC(C(C)C)OP(=O)(CCCCC1=CC=CC=C1)CC(=O)N2CC(CC2C(=O)O)C3CCCCC3',
  },
  {
    drugKey: 'ivabradine',
    classId: 'if_channel_blockers',
    cid: 132999,
    pubchemConnectivity: 'CN(CCCN1CCC2=CC(=C(C=C2CC1=O)OC)OC)CC3CC4=CC(=C(C=C34)OC)OC',
  },
  {
    drugKey: 'milrinone',
    classId: 'pde3_inhibitors',
    cid: 4197,
    pubchemConnectivity: 'CC1=C(C=C(C(=O)N1)C#N)C2=CC=NC=C2',
  },
];

/** Pulls a drug's SMILES out of its authored class lesson (prototype, relative or transfer check). */
function lessonSmilesFor(classId: string, drugKey: string): string {
  const lesson = CLASS_LESSONS_BY_ID[classId];
  assert.ok(lesson, `no authored class lesson for classId '${classId}'`);
  if (lesson.prototype.drugKey === drugKey) return lesson.prototype.smiles;
  const relative = lesson.relatives.find((r) => r.drugKey === drugKey);
  if (relative) return relative.smiles;
  if (lesson.transferCheck?.drugKey === drugKey) return lesson.transferCheck.smiles;
  assert.fail(`class lesson '${classId}' has no entry for drugKey '${drugKey}'`);
}

for (const rec of GUARDED_RECORDS) {
  const structure: ChemicalStructure | undefined = heartFailureStructures[rec.drugKey];
  assert.ok(structure, `heartFailureStructures is missing '${rec.drugKey}'`);

  const storedSmiles = structure.smiles ?? '';
  const recordCanonical = canonical(storedSmiles);
  assert.ok(recordCanonical, `${rec.drugKey}: module record smiles does not parse`);

  // (a) The authored class lesson is the reference.
  const lessonCanonical = canonical(lessonSmilesFor(rec.classId, rec.drugKey));
  assert.ok(lessonCanonical, `${rec.drugKey}: class lesson smiles does not parse`);
  assert.strictEqual(
    recordCanonical,
    lessonCanonical,
    `${rec.drugKey}: module record is a different molecule from the authored ${rec.classId} lesson\n` +
      `  record: ${recordCanonical}\n  lesson: ${lessonCanonical}`,
  );

  // (b) Independent check against PubChem connectivity for the record's own CID.
  const pubchemCanonical = canonical(rec.pubchemConnectivity);
  assert.ok(pubchemCanonical, `${rec.drugKey}: pinned PubChem connectivity does not parse`);
  assert.strictEqual(
    recordCanonical,
    pubchemCanonical,
    `${rec.drugKey}: module record does not match PubChem CID ${rec.cid} connectivity\n` +
      `  record:  ${recordCanonical}\n  pubchem: ${pubchemCanonical}`,
  );

  // (c) canonical_smiles must describe the same molecule as smiles.
  assert.strictEqual(
    canonical(structure.canonical_smiles ?? ''),
    recordCanonical,
    `${rec.drugKey}: canonical_smiles and smiles are different molecules`,
  );

  // (d) MW self-consistency only - never used to identify the molecule.
  const computed = averageMolWeight(storedSmiles);
  assert.ok(
    typeof structure.mw === 'number' && Math.abs(structure.mw - computed) <= 0.5,
    `${rec.drugKey}: stored mw ${structure.mw} is not within 0.5 of RDKit MW ${computed.toFixed(3)} for its own smiles`,
  );

  // (e) CID must be the PubChem record for the drug named.
  assert.strictEqual(structure.cid, rec.cid, `${rec.drugKey}: cid should be ${rec.cid}`);
  if (structure.pngUrl) {
    assert.ok(
      structure.pngUrl.includes(`/CID/${rec.cid}/`),
      `${rec.drugKey}: pngUrl points at a different CID than ${rec.cid} (${structure.pngUrl})`,
    );
  }
  const audit = (structure as { pubchemAudit?: { cid?: number; canonicalSmiles?: string } }).pubchemAudit;
  if (audit) {
    assert.strictEqual(audit.cid, rec.cid, `${rec.drugKey}: pubchemAudit.cid should be ${rec.cid}`);
    if (audit.canonicalSmiles) {
      assert.strictEqual(
        canonical(audit.canonicalSmiles),
        recordCanonical,
        `${rec.drugKey}: pubchemAudit.canonicalSmiles is a different molecule from smiles`,
      );
    }
  }
}

// ---------------------------------------------------------------------------
// 2. Digoxin structural workbench SMARTS
//
// Every halo SMARTS must hit the corrected DIGOXIN_STEM_STRUCTURE the exact
// number of times declared here. An exact count (not ">= 1") is what makes an
// ambiguous halo - one that could be drawn over a sugar hydroxyl instead of the
// C14-beta carbinol - a test failure.
// ---------------------------------------------------------------------------
const DIGOXIN_SMARTS_EXPECTED_MATCHES: Record<string, number> = {
  glycone_sugars: 1,
  aglycone_nucleus: 1,
  c17_unsaturated_lactone: 1,
  c14_beta_oh: 1,
};

function workbenchSmartsTargets(data: StructuralWorkbenchData): Array<{ id: string; smarts: string }> {
  const steps = [data.step2a_amides, data.step2b_moieties];
  const out: Array<{ id: string; smarts: string }> = [];
  for (const step of steps) {
    for (const target of step?.targets ?? []) {
      if (target.smarts && target.smarts.trim()) out.push({ id: target.id, smarts: target.smarts });
    }
  }
  return out;
}

const digoxinTargets = workbenchSmartsTargets(DIGOXIN_WORKBENCH_DATA);
assert.ok(digoxinTargets.length > 0, 'digoxin workbench exposes no SMARTS targets');
for (const target of digoxinTargets) {
  const expected = DIGOXIN_SMARTS_EXPECTED_MATCHES[target.id];
  assert.ok(
    typeof expected === 'number',
    `digoxin workbench target '${target.id}' has a SMARTS but no expected match count - add one to DIGOXIN_SMARTS_EXPECTED_MATCHES`,
  );
  const actual = uniqueMatchCount(DIGOXIN_STEM_STRUCTURE.smiles ?? '', target.smarts);
  assert.strictEqual(
    actual,
    expected,
    `digoxin workbench target '${target.id}' (${target.smarts}) matched ${actual} distinct atom sets, expected ${expected}`,
  );
}
assert.deepStrictEqual(
  Object.keys(DIGOXIN_SMARTS_EXPECTED_MATCHES).sort(),
  digoxinTargets.map((t) => t.id).sort(),
  'DIGOXIN_SMARTS_EXPECTED_MATCHES lists ids that are no longer SMARTS targets',
);

// ---------------------------------------------------------------------------
// 3. Pharmacophore SMARTS for these drugs must still match
//
// Covers both the hand-curated pharmacophoreData entries (losartan) and the
// keyFunctionalGroups-derived moiety regions the Review Deck / flashcard faces
// fall back to for the rest. A SMARTS that was authored against a wrong
// structure and now matches nothing would draw no halo at all.
// ---------------------------------------------------------------------------
let checkedPharmacophoreSmarts = 0;
let checkedCuratedSmarts = 0;
for (const rec of GUARDED_RECORDS) {
  const structure = heartFailureStructures[rec.drugKey];
  const curated = hasCuratedPharmacophores(structure);
  for (const group of getPharmacophoresForStructure(structure)) {
    if (!group.smarts || !group.smarts.trim()) continue;
    const hits = uniqueMatchCount(structure.smiles ?? '', group.smarts);
    assert.ok(
      hits >= 1,
      `pharmacophore group '${group.id}' (${group.name}) for ${rec.drugKey} has SMARTS ${group.smarts} ` +
        `which matches the corrected ${rec.drugKey} structure ${hits} times`,
    );
    checkedPharmacophoreSmarts++;
    if (curated) checkedCuratedSmarts++;
  }
}
assert.ok(
  checkedCuratedSmarts >= 4,
  `expected at least the four curated losartan pharmacophore SMARTS to be checked, got ${checkedCuratedSmarts}`,
);
assert.ok(
  checkedPharmacophoreSmarts >= 20,
  `expected the moiety SMARTS of all six records to be checked, got ${checkedPharmacophoreSmarts}`,
);

// ---------------------------------------------------------------------------
// 4. Ported comparison blocks (module intros) must draw the same molecules
// ---------------------------------------------------------------------------
const correctedByKey = new Map(
  GUARDED_RECORDS.map((rec) => [rec.drugKey, canonical(heartFailureStructures[rec.drugKey].smiles ?? '')]),
);

let checkedIntroStructures = 0;
for (const [moduleId, intro] of Object.entries(MODULE_INTROS)) {
  const blocks = (intro.comparisonSections ?? []).flatMap((section) => section.blocks ?? []);
  for (const block of blocks) {
    const entries: Array<{ id?: string; smiles?: string }> = [
      ...((block as { items?: Array<{ id?: string; smiles?: string }> }).items ?? []),
      ...((block as { states?: Array<{ id?: string; smiles?: string }> }).states ?? []),
      ...((block as { branches?: Array<{ id?: string; targetSmiles?: string }> }).branches ?? []).map((b) => ({
        id: b.id,
        smiles: b.targetSmiles,
      })),
    ];
    for (const entry of entries) {
      if (!entry.id || !entry.smiles) continue;
      for (const [drugKey, expected] of correctedByKey) {
        if (!entry.id.toLowerCase().includes(drugKey)) continue;
        assert.strictEqual(
          canonical(entry.smiles),
          expected,
          `${moduleId}/${block.id}/${entry.id} draws a different molecule from the corrected ${drugKey} record`,
        );
        checkedIntroStructures++;
      }
    }
  }
}
assert.ok(
  checkedIntroStructures >= 2,
  `expected the losartan and ivabradine comparison-matrix structures to be checked, got ${checkedIntroStructures}`,
);

console.log(
  `moduleStructureRecords tests passed (${GUARDED_RECORDS.length} records, ${digoxinTargets.length} digoxin workbench SMARTS, ` +
    `${checkedPharmacophoreSmarts} pharmacophore SMARTS (${checkedCuratedSmarts} curated), ` +
    `${checkedIntroStructures} ported comparison structures)`,
);
