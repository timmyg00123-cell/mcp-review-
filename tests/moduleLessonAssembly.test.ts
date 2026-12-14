import assert from 'node:assert';
import { createRequire } from 'node:module';
import { assembleModuleLesson, applyModuleFocus } from '../src/utils/moduleLessonAssembly';
import { generateClassLesson } from '../src/utils/classLessonGenerator';
import { validateClassLesson, unclickablePieceIds } from '../src/utils/classLessonValidation';
import { extractStructures } from '../src/utils/guidedLessonFallback';
import { resolveClassId } from '../src/data/classLessons/drugClassMap';
import { normalizeDrugKey } from '../src/data/classLessons/drugKey';
import { CLASS_LESSONS_BY_ID } from '../src/data/classLessons';
import { MODULE_INTROS } from '../src/data/classLessons/moduleIntros';
import { MODULE_CLASS_FOCUS, type ModuleFocusRegistry } from '../src/data/classLessons/moduleFocus';
import { BUILT_IN_MODULES } from '../src/utils/moduleStorage';
import type { ReviewModule, ChemicalStructure } from '../src/types/reviewModule';
import type {
  AssembledModuleLesson,
  AssembledClassChapter,
  ClassLesson,
  ModuleIntro,
  PharmacophorePiece,
} from '../src/types/classLesson';

const require = createRequire(import.meta.url);
const initRDKit = require('@rdkit/rdkit');
const rdkit = await initRDKit();

const mod = (id: string) => BUILT_IN_MODULES[id]();
const chapters = (a: AssembledModuleLesson): AssembledClassChapter[] =>
  a.items.flatMap((i) => (i.kind === 'class' ? [i.chapter] : []));
const chapterFor = (a: AssembledModuleLesson, classId: string) =>
  chapters(a).find((c) => c.lesson.classId === classId);
const findStruct = (moduleId: string, re: RegExp): ChemicalStructure => {
  const s = extractStructures(mod(moduleId)).find((x) => re.test(x.name));
  assert.ok(s, `no structure ${re} in ${moduleId}`);
  return s!;
};
const customModule = (id: string, structures: ChemicalStructure[]): ReviewModule => ({
  id, title: `Custom ${id}`, subtitle: 'Custom subtitle', course: 'MCP II', semester: 'Fall 2026',
  structures, pages: [],
});

const piece = (id: string, roleType: PharmacophorePiece['roleType'], smarts: string): PharmacophorePiece => ({
  id, label: id, roleType, smarts,
  question: `q ${id}`, hint: `h ${id}`, wrongClickNote: 'w', explanation: 'e', whyItMustBeThere: 'y',
});

const betaFixture: ClassLesson = {
  classId: 'beta_blockers',
  title: 'Beta blockers',
  status: 'authored',
  goal: { target: 'beta-1 receptor', intendedEffect: 'block catecholamines', problemSolved: 'tachycardia' },
  prototype: {
    drugKey: 'propranolol', name: 'Propranolol', smiles: 'CC(C)NCC(O)COc1cccc2ccccc12',
    pharmacophoreSummary: 'ArOCH2CH(OH)CH2NHR',
  },
  pieces: [piece('chain', 'PD', 'OCC(O)CN'), piece('naph', 'PK', 'c1ccc2ccccc2c1')],
  relatives: [],
};

const AMIO_SMILES = findStruct('antiarrhythmics_mcp2', /^amiodarone$/i).smiles!;
const amioClass = resolveClassId({ name: 'Amiodarone' })!;
assert.strictEqual(amioClass, 'class_iii_antiarrhythmics');
const amioFixture: ClassLesson = {
  classId: amioClass,
  title: 'Class III antiarrhythmics',
  status: 'authored',
  goal: { target: 'hERG K+ channel', intendedEffect: 'prolong repolarization', problemSolved: 'arrhythmia' },
  prototype: { drugKey: 'amiodarone', name: 'Amiodarone', smiles: AMIO_SMILES, pharmacophoreSummary: 'benzofuran + amine' },
  pieces: [piece('amine', 'PD', 'CCN(CC)CC'), piece('benzofuran', 'CORE', 'c1ccc2occc2c1')],
  relatives: [],
};
const iodinePiece = piece('iodine', 'TOXICITY', 'cI');

const fixtureRegistry: Record<string, ClassLesson> = { beta_blockers: betaFixture, [amioClass]: amioFixture };

// Default registries: the authored Heart Failure classes are in place; the focus layer
// carries exactly the beta_blockers worked example (user decision, 2026-12-13).
for (const id of ['cardiac_glycosides', 'beta_blockers', 'ace_inhibitors', 'sgc_stimulators']) {
  assert.strictEqual(CLASS_LESSONS_BY_ID[id]?.status, 'authored', ` should be authored`);
}
assert.ok(MODULE_INTROS['heart_failure_mcp2'], 'HF module intro should exist');
{
  const focusModules = Object.keys(MODULE_CLASS_FOCUS).sort();
  assert.deepStrictEqual(focusModules, ['antiarrhythmics_mcp2', 'antihypertensives_2_mcp2', 'heart_failure_mcp2']);
  for (const [mid, classes] of Object.entries(MODULE_CLASS_FOCUS)) {
    assert.deepStrictEqual(Object.keys(classes), ['beta_blockers'], `${mid} should focus only beta_blockers`);
    const focus = classes.beta_blockers;
    assert.ok(focus.focusNote.trim().length > 80, `${mid}: focusNote must say something`);
    // The worked example uses the banner only; the reordering layers stay unused.
    assert.strictEqual(focus.pieceOrder, undefined);
    assert.strictEqual(focus.pieceOverrides, undefined);
    assert.strictEqual(focus.extraPieces, undefined);
    assert.strictEqual(focus.transferCheckOverride, undefined);
  }
  assert.ok(
    MODULE_CLASS_FOCUS.heart_failure_mcp2.beta_blockers.focusNote.includes('HFrEF'),
    'the HF focus note should name the HFrEF angle',
  );
}

// a) HF module with empty registry -> every chapter generated, <= 9 class chapters, no duplicate classIds
{
  const a = assembleModuleLesson(mod('heart_failure_mcp2'), {}, {}, {}, rdkit);
  const chs = chapters(a);
  assert.ok(chs.length >= 1 && chs.length <= 9, `HF class chapters: ${chs.length}`);
  assert.ok(chs.every((c) => c.lesson.status === 'generated'));
  const ids = chs.map((c) => c.lesson.classId);
  assert.strictEqual(new Set(ids).size, ids.length, `duplicate classIds ${ids}`);
  assert.strictEqual(a.moduleId, 'heart_failure_mcp2');
  assert.strictEqual(a.fallbackDescription, mod('heart_failure_mcp2').subtitle);
  // first-appearance order
  assert.deepStrictEqual(ids.slice(0, 3), ['cardiac_glycosides', 'catecholamine_inotropes', 'beta_blockers']);
}

// b) Sympatholytics: both beta-1 blocker label spellings land in ONE beta_blockers chapter
{
  const a = assembleModuleLesson(mod('antihypertensives_2_mcp2'), {}, {}, {}, rdkit);
  const bb = chapters(a).filter((c) => c.lesson.classId === 'beta_blockers');
  assert.strictEqual(bb.length, 1);
  assert.ok(bb[0].moduleDrugKeys.includes('metoprolol'), JSON.stringify(bb[0].moduleDrugKeys));
  assert.ok(bb[0].moduleDrugKeys.includes('atenolol'), JSON.stringify(bb[0].moduleDrugKeys));
}

// b2) label fallback for unmapped (custom) drugs collapses adrenergic/receptor/antagonist|blocker synonyms
{
  const s1 = { ...findStruct('antihypertensives_2_mcp2', /^metoprolol$/i), id: 'foozolol', name: 'Foozolol', genericName: undefined, brandNames: [], tradeName: undefined, pharmacologicalClass: 'Cardioselective Beta-1 Adrenergic Blocker' } as ChemicalStructure;
  const s2 = { ...findStruct('antihypertensives_2_mcp2', /^atenolol$/i), id: 'barzolol', name: 'Barzolol', genericName: undefined, brandNames: [], tradeName: undefined, pharmacologicalClass: 'Cardioselective Beta-1 Receptor Antagonist (with ISA)' } as ChemicalStructure;
  const s3 = { ...findStruct('antihypertensives_2_mcp2', /^clonidine$/i), genericName: undefined, brandNames: [], tradeName: undefined, id: 'quxamine', name: 'Quxamine', pharmacologicalClass: 'Totally Different Thing' } as ChemicalStructure;
  const a = assembleModuleLesson(customModule('custom_labels', [s1, s2, s3]), {}, {}, {}, rdkit);
  const ids = chapters(a).map((c) => c.lesson.classId);
  assert.deepStrictEqual(ids, ['label_cardioselective_beta_1_blocker', 'label_totally_different_thing']);
  assert.deepStrictEqual(chapters(a)[0].moduleDrugKeys, ['foozolol', 'barzolol']);
  assert.strictEqual(chapters(a)[0].lesson.status, 'generated');
}

// c) authored beta_blockers applies across modules (drug match); the authored
//    content itself is unchanged, and the module's own drugs that the lesson
//    does not write up are appended, flagged, and only those.
for (const id of ['antihypertensives_2_mcp2', 'antiarrhythmics_mcp2', 'final_exam_mcp2']) {
  const ch = chapterFor(assembleModuleLesson(mod(id), fixtureRegistry, {}, {}, rdkit), 'beta_blockers');
  assert.ok(ch, `${id} has beta_blockers chapter`);
  assert.strictEqual(ch!.lesson.status, 'authored');
  assert.deepStrictEqual({ ...ch!.lesson, relatives: [] }, betaFixture, `${id}: authored content altered`);
  assert.ok(ch!.lesson.relatives.length > 0, `${id}: module drugs should be appended`);
  assert.ok(
    ch!.lesson.relatives.every((r) => r.notYetWrittenUp),
    `${id}: appended relatives must be flagged as not yet written up`,
  );
  assert.deepStrictEqual(
    ch!.lesson.relatives.map((r) => r.drugKey).filter((k) => k === 'propranolol'),
    [],
    `${id}: the prototype must not be appended as its own relative`,
  );
}

// d) focus layer on a user-edited thyroid module containing amiodarone
{
  const before = structuredClone(fixtureRegistry);
  const thyroid = mod('exam4_submodule_thyroid');
  const edited: ReviewModule = {
    ...thyroid,
    structures: [...(thyroid.structures ?? []), findStruct('antiarrhythmics_mcp2', /^amiodarone$/i)],
  };
  const focus: ModuleFocusRegistry = {
    exam4_submodule_thyroid: {
      [amioClass]: {
        focusNote: 'Iodine',
        pieceOrder: ['iodine', 'benzofuran'],
        pieceOverrides: { amine: { hint: 'thyroid hint' } },
        extraPieces: [iodinePiece],
      },
    },
  };
  const a = assembleModuleLesson(edited, fixtureRegistry, {}, focus, rdkit);
  const ch = chapterFor(a, amioClass)!;
  assert.ok(ch, 'amiodarone chapter in edited thyroid module');
  assert.strictEqual(ch.lesson.pieces[0].id, 'iodine');
  assert.deepStrictEqual(ch.lesson.pieces.map((p) => p.id), ['iodine', 'benzofuran', 'amine']);
  assert.strictEqual(ch.lesson.pieces[2].hint, 'thyroid hint');
  assert.strictEqual(ch.focus?.focusNote, 'Iodine');
  assert.deepStrictEqual(ch.modulePieceIds, ['iodine']);
  assert.deepStrictEqual(ch.moduleDrugKeys, ['amiodarone']);
  assert.deepStrictEqual(fixtureRegistry, before, 'registry lesson must not be mutated');
  assert.deepStrictEqual(validateClassLesson(amioFixture, rdkit, [focus.exam4_submodule_thyroid[amioClass]]), []);

  // applyModuleFocus directly: new object, input untouched; extra piece slotted by role when not ordered
  const snap = structuredClone(amioFixture);
  const out = applyModuleFocus(amioFixture, { focusNote: 'n', extraPieces: [iodinePiece], transferCheckOverride: {
    drugKey: 'dronedarone', name: 'Dronedarone', smiles: 'x', prompt: 'p', answerSmarts: 'y', explanation: 'e', hint: 'h' } });
  assert.notStrictEqual(out, amioFixture);
  assert.deepStrictEqual(amioFixture, snap);
  assert.deepStrictEqual(out.pieces.map((p) => p.id), ['amine', 'iodine', 'benzofuran']);
  assert.strictEqual(out.transferCheck?.drugKey, 'dronedarone');
  assert.notStrictEqual(applyModuleFocus(amioFixture), amioFixture);
}

// e) module containing only alteplase -> chapter exists, no pieces, no throw
{
  const a = assembleModuleLesson(customModule('only_alteplase', [findStruct('anticoagulants_mcp2', /alteplase/i)]), {}, {}, {}, rdkit);
  const chs = chapters(a);
  assert.strictEqual(chs.length, 1);
  assert.strictEqual(chs[0].lesson.classId, 'thrombolytics');
  assert.strictEqual(chs[0].lesson.pieces.length, 0);
  assert.strictEqual(chs[0].lesson.status, 'generated');
}

// f) only atenolol + authored beta_blockers -> prototype still Propranolol, module drug highlighted
{
  const a = assembleModuleLesson(customModule('only_atenolol', [findStruct('antihypertensives_2_mcp2', /^atenolol$/i)]), fixtureRegistry, {}, {}, rdkit);
  const ch = chapterFor(a, 'beta_blockers')!;
  assert.strictEqual(ch.lesson.prototype.name, 'Propranolol');
  assert.deepStrictEqual(ch.moduleDrugKeys, ['atenolol']);
}

// g) comparison sections after the later of their classes; omitted when a class is missing
{
  const section = { id: 'acei_vs_arb', afterClassIds: ['ace_inhibitors', 'arbs'], blocks: [] };
  const intros: Record<string, ModuleIntro> = {
    heart_failure_mcp2: { moduleId: 'heart_failure_mcp2', clinicalProblem: 'cp', whyTheseClasses: 'w', comparisonSections: [section] },
    only_captopril: { moduleId: 'only_captopril', clinicalProblem: 'cp', whyTheseClasses: 'w', comparisonSections: [section] },
  };
  const a = assembleModuleLesson(mod('heart_failure_mcp2'), {}, intros, {}, rdkit);
  assert.strictEqual(a.intro, intros.heart_failure_mcp2);
  const kinds = a.items.map((i) => (i.kind === 'class' ? i.chapter.lesson.classId : `cmp:${i.section.id}`));
  const at = kinds.indexOf('cmp:acei_vs_arb');
  assert.ok(at > 0, JSON.stringify(kinds));
  const later = Math.max(kinds.indexOf('ace_inhibitors'), kinds.indexOf('arbs'));
  assert.strictEqual(at, later + 1, JSON.stringify(kinds));

  const b = assembleModuleLesson(customModule('only_captopril', [findStruct('heart_failure_mcp2', /^captopril$/i)]), {}, intros, {}, rdkit);
  assert.ok(b.items.every((i) => i.kind === 'class'), 'section omitted without arbs');
}

// g2) extraClassIds append authored lessons only
{
  const intros: Record<string, ModuleIntro> = {
    only_captopril: { moduleId: 'only_captopril', clinicalProblem: 'cp', whyTheseClasses: 'w', extraClassIds: ['beta_blockers', 'sgc_stimulators', 'ace_inhibitors'] },
  };
  const b = assembleModuleLesson(customModule('only_captopril', [findStruct('heart_failure_mcp2', /^captopril$/i)]), fixtureRegistry, intros, {}, rdkit);
  assert.deepStrictEqual(chapters(b).map((c) => c.lesson.classId), ['ace_inhibitors', 'beta_blockers']);
  assert.deepStrictEqual(chapterFor(b, 'beta_blockers')!.moduleDrugKeys, []);
}

// generator: generated status, role order, prototype choice, transfer check, alsoSee
{
  const structs = extractStructures(mod('antihypertensives_2_mcp2')).filter((s) => resolveClassId(s) === 'beta_blockers');
  const snap = structuredClone(structs);
  const g = generateClassLesson('beta_blockers', structs, rdkit);
  assert.deepStrictEqual(structs, snap);
  assert.strictEqual(g.status, 'generated');
  assert.strictEqual(g.classId, 'beta_blockers');
  assert.strictEqual(g.prototype.name, 'Propranolol');
  assert.ok(g.pieces.length >= 1);
  const rank = { PD: 0, PK: 1, TOXICITY: 2, PRODRUG: 2, CORE: 3 } as const;
  for (let i = 1; i < g.pieces.length; i++) assert.ok(rank[g.pieces[i - 1].roleType] <= rank[g.pieces[i].roleType]);
  for (const p of g.pieces) {
    assert.strictEqual(p.question, `Click the part of Propranolol responsible for: ${p.label}.`);
    assert.strictEqual(p.hint, `Look for the ${p.label}.`);
    if (p.bindingTheory) assert.ok(p.bindingTheory.breaksIf.length > 0);
  }
  assert.ok(g.relatives.every((r) => r.drugKey !== 'propranolol'));
  const pd = g.pieces.find((p) => p.roleType === 'PD');
  if (pd && g.transferCheck) {
    assert.strictEqual(g.transferCheck.answerSmarts, pd.smarts);
    assert.notStrictEqual(g.transferCheck.drugKey, 'propranolol');
  }
  assert.ok(g.alsoSee?.includes('alpha1_blockers'), JSON.stringify(g.alsoSee));
  assert.ok(!g.alsoSee?.includes('beta_blockers'));

  // no SMILES -> no pieces, no transfer check, no alsoSee field
  const bare = structs.slice(0, 2).map((s) => ({ ...s, smiles: undefined, canonical_smiles: undefined, canonicalSmiles: undefined }));
  const gb = generateClassLesson('beta_blockers', bare as ChemicalStructure[], rdkit);
  assert.strictEqual(gb.pieces.length, 0);
  assert.strictEqual(gb.transferCheck, undefined);

  // the endogenous ADP class does not crash
  const adp = extractStructures(mod('antiplatelets_mcp2')).filter((s) => resolveClassId(s) === 'endogenous_p2y12_agonists');
  generateClassLesson('endogenous_p2y12_agonists', adp, rdkit);
  generateClassLesson('label_empty', [], rdkit);
}

// generated transfer checks always point at a real match
let transferChecks = 0;
for (const id of Object.keys(BUILT_IN_MODULES)) {
  for (const ch of chapters(assembleModuleLesson(mod(id), {}, {}, {}, rdkit))) {
    const tc = ch.lesson.transferCheck;
    if (!tc) continue;
    transferChecks++;
    const r = validateClassLesson({ ...ch.lesson, pieces: [] }, rdkit).filter((m) => m.includes('transfer'));
    assert.deepStrictEqual(r, [], `${id}/${ch.lesson.classId}`);
  }
}

assert.ok(transferChecks > 0, 'some generated lessons carry a transfer check');

// h) every built-in module assembles; authored chapters validate (default + fixture registry)
for (const registry of [CLASS_LESSONS_BY_ID, fixtureRegistry]) {
  for (const id of Object.keys(BUILT_IN_MODULES)) {
    let a: AssembledModuleLesson;
    assert.doesNotThrow(() => { a = assembleModuleLesson(mod(id), registry, MODULE_INTROS, MODULE_CLASS_FOCUS, rdkit); }, id);
    assert.ok(a!.items.length >= 1, `${id} has items`);
    for (const ch of chapters(a!)) {
      if (ch.lesson.status !== 'authored') continue;
      const problems = validateClassLesson(registry[ch.lesson.classId], rdkit, ch.focus ? [ch.focus] : undefined);
      assert.deepStrictEqual(problems, [], `${id}/${ch.lesson.classId}`);
    }
  }
}
// i) An authored chapter must roster every module drug of its class.
//
// The authored lesson is shared verbatim across modules, so a module drug that
// is neither the prototype, a relative nor the transfer drug used to vanish
// from Guided Learn entirely (17 drug/module instances - labetalol, pindolol,
// nadolol, nebivolol, quinapril, benazepril, olmesartan, sotalol ...), a
// regression against the generated chapters those drugs used to get.
{
  const missing: string[] = [];
  const appended: string[] = [];
  for (const id of Object.keys(BUILT_IN_MODULES)) {
    const a = assembleModuleLesson(mod(id), CLASS_LESSONS_BY_ID, MODULE_INTROS, MODULE_CLASS_FOCUS, rdkit);
    for (const ch of chapters(a)) {
      if (ch.lesson.status !== 'authored') continue;
      // A module that lists one drug as both salt and free base must not get two
      // cards for a single key. Keys that normalize differently stay distinct.
      const relativeKeys = ch.lesson.relatives.map((r) => normalizeDrugKey(r.drugKey));
      assert.deepStrictEqual(
        relativeKeys,
        [...new Set(relativeKeys)],
        `${id}/${ch.lesson.classId}: two relatives share one drug key`,
      );
      const rostered = new Set(
        [
          ch.lesson.prototype.drugKey,
          ...ch.lesson.relatives.map((r) => r.drugKey),
          ...(ch.lesson.transferCheck ? [ch.lesson.transferCheck.drugKey] : []),
        ]
          .filter(Boolean)
          .map((k) => normalizeDrugKey(k)),
      );
      for (const key of ch.moduleDrugKeys) {
        if (!rostered.has(normalizeDrugKey(key))) missing.push(`${id}/${ch.lesson.classId}: ${key}`);
      }
      for (const r of ch.lesson.relatives) {
        if (!r.notYetWrittenUp) continue;
        appended.push(`${id}/${ch.lesson.classId}: ${r.drugKey}`);
        assert.ok(
          ch.moduleDrugKeys.map((k) => normalizeDrugKey(k)).includes(normalizeDrugKey(r.drugKey)),
          `${id}/${ch.lesson.classId}: appended ${r.drugKey} is not one of the module's drugs`,
        );
        assert.ok(r.name.trim(), `${id}/${ch.lesson.classId}: appended ${r.drugKey} needs a name`);
      }
      // The shared registry lesson must never be mutated or handed out by reference.
      const shared = CLASS_LESSONS_BY_ID[ch.lesson.classId];
      assert.notStrictEqual(ch.lesson, shared, `${id}/${ch.lesson.classId}: registry lesson returned by reference`);
      assert.ok(
        shared.relatives.every((r) => !(r as { notYetWrittenUp?: boolean }).notYetWrittenUp),
        `${id}/${ch.lesson.classId}: the shared registry lesson was mutated`,
      );
    }
  }
  assert.deepStrictEqual(missing, [], `module drugs absent from their authored chapter:\n${missing.join('\n')}`);
  assert.ok(appended.length > 0, 'expected some module drugs to be appended as not-yet-written-up relatives');
}

// j) No generated chapter ships a piece no click can select.
//
// Section 4b of classLessonsHeartFailure.test.ts guards the nine authored
// lessons. The generator builds pieces from a drug's pharmacophore tags, and a
// tag can cover only atoms that smaller tags already own
// (bile_acid_sequestrants/col_crosslink in antihyperlipidemics_mcp2 and
// final_exam_mcp2). Such a step can never be answered, because the canvas gives
// a shared atom to the smallest region.
{
  const unclickable: string[] = [];
  for (const id of Object.keys(BUILT_IN_MODULES)) {
    const a = assembleModuleLesson(mod(id), CLASS_LESSONS_BY_ID, MODULE_INTROS, MODULE_CLASS_FOCUS, rdkit);
    for (const ch of chapters(a)) {
      if (ch.lesson.status !== 'generated' || !ch.lesson.prototype.smiles) continue;
      for (const pieceId of unclickablePieceIds(rdkit, ch.lesson.prototype.smiles, ch.lesson.pieces)) {
        unclickable.push(`${id}/${ch.lesson.classId}/${pieceId}`);
      }
    }
  }
  assert.deepStrictEqual(
    unclickable,
    [],
    `generated pieces no click can select:\n${unclickable.join('\n')}`,
  );
}

// default-argument path works without explicit registries / rdkit
assert.ok(assembleModuleLesson(mod('heart_failure_mcp2')).items.length >= 1);

console.log('moduleLessonAssembly tests passed');
