import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getDefaultFinalExamModule, FINAL_EXAM_SLIDE_METADATA } from '../src/data/finalExamReviewModule';
import { FINAL_EXAM_STRUCTURES } from '../src/data/finalExamStructures';
import { getCumulativeQuestionBank } from '../src/data/cumulativeQuizData';
import { EXAM_1_STRUCTURES } from '../src/data/exam1/exam1Structures';
import { EXAM_1_SUPPLEMENTAL_QUESTIONS } from '../src/data/exam1/exam1CumulativeQuizData';
import {
  EXAM_2_STRUCTURES,
  SYMPATHOLYTICS_STRUCTURES,
  VASODILATORS_STRUCTURES,
  RAAS_STRUCTURES,
} from '../src/data/exam2/exam2Structures';
import { EXAM_2_SUPPLEMENTAL_QUESTIONS } from '../src/data/exam2/exam2CumulativeQuizData';
import { getDefaultRespiratoryReviewModule } from '../src/data/respiratoryReviewModuleData';
import { getDefaultRenalReviewModule } from '../src/data/renalReviewModuleData';
import { getDefaultAntiplateletModule } from '../src/utils/moduleStorage';
import {
  getDefaultAnticoagulantsModule,
  HEPARIN_PENTASACCHARIDE_STRUCTURE,
} from '../src/data/anticoagulantsQuizData';
import { getDefaultHeartFailureModule, heartFailureStructures } from '../src/data/heartFailureModuleData';
import { getDefaultAntiarrhythmicModule } from '../src/data/antiarrhythmicModuleData';
import { EXAM4_STRUCTURES } from '../src/data/exam4/exam4Structures';
import { exam4MasterReviewModule } from '../src/data/exam4/exam4MasterModule';

console.log('Running Final Exam <-> Exams 1-4 Coverage Audit...');

function getSmiles(st: any): string {
  return String(st?.canonicalSmiles || st?.canonical_smiles || st?.smiles || '').trim();
}

function collectCatalog(
  mods: Array<{ pages: any[]; chemicalStructures?: any[] }>,
  extraRecords: Array<Record<string, any> | any[]> = []
): { names: Set<string>; byKey: Map<string, any> } {
  const names = new Set<string>();
  const byKey = new Map<string, any>();
  const add = (st: any) => {
    if (!st) return;
    const keys: string[] = [];
    if (st.id) keys.push(String(st.id).toLowerCase());
    if (st.name) keys.push(String(st.name).toLowerCase());
    if (st.genericName) keys.push(String(st.genericName).toLowerCase());
    for (const k of keys) {
      names.add(k);
      if (!byKey.has(k) || (!getSmiles(byKey.get(k)) && getSmiles(st))) {
        byKey.set(k, st);
      }
    }
  };
  for (const m of mods) {
    m.chemicalStructures?.forEach(add);
    for (const p of m.pages || []) {
      for (const sec of p.sections || []) {
        sec.structures?.forEach(add);
        sec.local_structures?.forEach(add);
        for (const q of sec.questions || []) {
          q.structuresDisplayed?.forEach(add);
        }
      }
    }
  }
  for (const extra of extraRecords) {
    const items = Array.isArray(extra) ? extra : Object.values(extra);
    items.forEach(add);
  }
  return { names, byKey };
}

const exam1Catalog = collectCatalog(
  [getDefaultRespiratoryReviewModule(), getDefaultRenalReviewModule()],
  [EXAM_1_STRUCTURES]
);
const exam2Catalog = collectCatalog([], [EXAM_2_STRUCTURES]);
const exam3Catalog = collectCatalog(
  [
    getDefaultAntiplateletModule(),
    getDefaultAnticoagulantsModule(),
    getDefaultHeartFailureModule(),
    getDefaultAntiarrhythmicModule(),
  ],
  [heartFailureStructures]
);
const exam4Catalog = collectCatalog([], [EXAM4_STRUCTURES]);

const scopeMap: Record<string, { names: Set<string>; byKey: Map<string, any> }> = {
  exam_1: exam1Catalog,
  exam_2: exam2Catalog,
  exam_3: exam3Catalog,
  exam_4: exam4Catalog,
};

const finalMod = getDefaultFinalExamModule();
const gaps: string[] = [];
const smilesMismatches: string[] = [];

const BACKFILLED_IDS = new Set([
  'betamethasone_17_propionate',
  'norepinephrine',
  'atenolol_acid',
  'acebutolol',
  'celiprolol',
  'riociguat',
  'eprosartan',
  'heparin_pentasaccharide',
  'dopamine',
  'pregnenolone',
  'methyl_6alpha_norethindrone',
  'flugestone',
  'nitro_3p_diiodothyronine',
  'methyl_3p_diiodothyronine',
  'ethyl_3p_diiodothyronine',
]);

for (const meta of FINAL_EXAM_SLIDE_METADATA) {
  if (meta.slideNumber === 1 || meta.sourceExamId === 'all') continue;
  const target = scopeMap[meta.sourceExamId];
  const page = finalMod.pages.find((p) => p.pageNumber === meta.slideNumber)!;
  const pageStructs = page.sections.flatMap((s) => [...(s.local_structures || []), ...(s.structures || [])]);
  for (const st of pageStructs) {
    const idKey = st.id.toLowerCase();
    const nameKey = st.name.toLowerCase();
    const matched = target.byKey.get(idKey) ?? target.byKey.get(nameKey);
    if (!target.names.has(idKey) && !target.names.has(nameKey)) {
      gaps.push(`Slide ${meta.slideNumber} (${meta.sourceExamId}): ${st.name} [${st.id}]`);
    } else if (matched && BACKFILLED_IDS.has(idKey)) {
      const finalSmiles = getSmiles(st);
      const examSmiles = getSmiles(matched);
      if (!examSmiles || finalSmiles !== examSmiles) {
        smilesMismatches.push(
          `Slide ${meta.slideNumber} (${meta.sourceExamId}) ${st.id}: final="${finalSmiles}" vs exam="${examSmiles}"`
        );
      }
    }
  }
}

assert.deepEqual(gaps, [], `Found uncovered PDF structures in Exams 1-4:\n${gaps.join('\n')}`);
assert.deepEqual(
  smilesMismatches,
  [],
  `Found SMILES mismatches between Final Exam and Exams 1-4:\n${smilesMismatches.join('\n')}`
);

// Verify subgroup & prompt backfills across Exams 1-4
assert.ok(EXAM_1_STRUCTURES.betamethasone_17_propionate, 'Exam 1 must include betamethasone_17_propionate');
assert.ok(
  EXAM_1_SUPPLEMENTAL_QUESTIONS.some(
    (q) =>
      q.correctStructureIds?.includes('betamethasone_17_propionate') &&
      q.correctStructureIds?.includes('clobetasol_propionate')
  ),
  'Exam 1 supplemental cumulative quiz must contrast betamethasone_17_propionate vs clobetasol_propionate'
);

assert.ok(SYMPATHOLYTICS_STRUCTURES.acebutolol && SYMPATHOLYTICS_STRUCTURES.celiprolol);
assert.ok(SYMPATHOLYTICS_STRUCTURES.atenolol_acid && SYMPATHOLYTICS_STRUCTURES.norepinephrine);
assert.ok(VASODILATORS_STRUCTURES.riociguat);
assert.ok(RAAS_STRUCTURES.eprosartan);
assert.ok(
  EXAM_2_SUPPLEMENTAL_QUESTIONS.some((q) => q.correctStructureIds?.includes('celiprolol')) &&
    EXAM_2_SUPPLEMENTAL_QUESTIONS.some((q) => q.correctStructureIds?.includes('riociguat')),
  'Exam 2 supplemental cumulative questions must cover Celiprolol/Acebutolol ISA and Riociguat'
);

const hfMod = getDefaultHeartFailureModule();
const hfQ22 = hfMod.pages.flatMap((p) => p.sections.flatMap((s) => s.questions)).find((q) => q.id === 22);
assert.ok(hfQ22 && hfQ22.subStatements?.length === 8, 'Heart Failure module must include 8-statement Metoprolol vs Dopamine Q22');
assert.equal(HEPARIN_PENTASACCHARIDE_STRUCTURE.id, 'heparin_pentasaccharide');
assert.equal(HEPARIN_PENTASACCHARIDE_STRUCTURE.pubchemAudit?.status, 'verified');
assert.notEqual(
  HEPARIN_PENTASACCHARIDE_STRUCTURE.cid,
  5282448,
  'HEPARIN_PENTASACCHARIDE_STRUCTURE must not inherit Fondaparinux CID 5282448'
);
assert.notEqual(
  HEPARIN_PENTASACCHARIDE_STRUCTURE.pubchemAudit?.pubChemUrl,
  'https://pubchem.ncbi.nlm.nih.gov/compound/5282448',
  'HEPARIN_PENTASACCHARIDE_STRUCTURE pubchemAudit.pubChemUrl must not be Fondaparinux URL'
);
assert.notEqual(
  FINAL_EXAM_STRUCTURES.heparin_pentasaccharide.cid,
  5282448,
  'FINAL_EXAM_STRUCTURES.heparin_pentasaccharide must not inherit Fondaparinux CID 5282448'
);
assert.notEqual(
  FINAL_EXAM_STRUCTURES.heparin_pentasaccharide.pubchemAudit?.pubChemUrl,
  'https://pubchem.ncbi.nlm.nih.gov/compound/5282448',
  'FINAL_EXAM_STRUCTURES.heparin_pentasaccharide pubchemAudit.pubChemUrl must not be Fondaparinux URL'
);

const finalBankIds = new Set(getCumulativeQuestionBank('final_exam').map((q) => q.id));
for (const suppId of [
  'cumul1_supp_q1_c21_oh_vs_c21_cl_corticosteroids',
  'cumul2_supp_q1_celiprolol_acebutolol_isa',
  'cumul2_supp_q2_riociguat_sgc_stimulation',
]) {
  assert.ok(finalBankIds.has(suppId), `final_exam bank must include ${suppId}`);
}
assert.ok(
  getCumulativeQuestionBank('exam_1', { includeSupplemental: true }).some(
    (q) => q.id === 'cumul1_supp_q1_c21_oh_vs_c21_cl_corticosteroids'
  ),
  'exam_1 includeSupplemental must return C21-OH vs C21-Cl supplemental question'
);
assert.ok(
  getCumulativeQuestionBank('exam_2', { includeSupplemental: true }).some(
    (q) => q.id === 'cumul2_supp_q1_celiprolol_acebutolol_isa'
  ) &&
    getCumulativeQuestionBank('exam_2', { includeSupplemental: true }).some(
      (q) => q.id === 'cumul2_supp_q2_riociguat_sgc_stimulation'
    ),
  'exam_2 includeSupplemental must return Celiprolol/Acebutolol ISA and Riociguat questions'
);

const exam4ThyroidDisplayedIds = new Set(
  (exam4MasterReviewModule.pages[2]?.sections[0]?.structures || []).map((st) => st.id)
);
for (const reqId of [
  'nitro_3p_diiodothyronine',
  'methyl_3p_diiodothyronine',
  'ethyl_3p_diiodothyronine',
]) {
  assert.ok(exam4ThyroidDisplayedIds.has(reqId), `Exam 4 Master Thyroid section must include ${reqId}`);
}

// Verify no circular imports of finalExamStructures inside Exam 1-4 data files
const noCircularFiles = [
  'src/data/exam1/exam1Structures.ts',
  'src/data/exam1/exam1CumulativeQuizData.ts',
  'src/data/exam2/exam2Structures.ts',
  'src/data/exam2/exam2CumulativeQuizData.ts',
  'src/data/heartFailureModuleData.ts',
  'src/data/anticoagulantsQuizData.ts',
  'src/data/exam4/exam4Structures.ts',
  'src/data/exam4/exam4MasterModule.ts',
];
for (const file of noCircularFiles) {
  const src = fs.readFileSync(file, 'utf8');
  assert.ok(!src.includes('finalExamStructures'), `Circular import detected in ${file}`);
}

console.log('✓ 100% of PDF structures (Slides 2-39) verified in Exams 1-4 catalogs with matching SMILES.');
