import assert from 'node:assert';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ClassLessonChapter } from '../src/components/guided/class/ClassLessonChapter';
import { ModuleIntroPanel } from '../src/components/guided/class/ModuleIntroPanel';
import { guessFeedbackText } from '../src/components/guided/class/GuessPieceStep';
import { GuidedLearningView } from '../src/components/GuidedLearningView';
import { BUILT_IN_MODULES } from '../src/utils/moduleStorage';
import { assembleModuleLesson } from '../src/utils/moduleLessonAssembly';
import type { AssembledClassChapter, ClassLesson, PharmacophorePiece } from '../src/types/classLesson';

console.log('Testing class lesson UI...');

const decodeHtml = (html: string) =>
  html
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"');

const piece = (id: string, roleType: PharmacophorePiece['roleType'], smarts: string): PharmacophorePiece => ({
  id,
  label: `Label ${id}`,
  roleType,
  smarts,
  question: `Question for ${id}?`,
  hint: `Hint for ${id}.`,
  wrongClickNote: `That is the ${id} group.`,
  explanation: `Explanation of ${id}.`,
  whyItMustBeThere: `Why ${id} must be there.`,
});

const chainPiece: PharmacophorePiece = {
  ...piece('chain', 'PD', 'OCC(O)CN'),
  bindingTheory: {
    interactionType: 'ionic',
    partner: 'beta-1 Asp113 TM3',
    theory: 'Protonated amine pairs with aspartate theory text.',
    keyNumber: 'pKa 9.5 -> ~99% protonated',
    breaksIf: 'N-acylation removes the charge',
  },
};

const authored: ClassLesson = {
  classId: 'beta_blockers',
  title: 'Beta Blockers Fixture',
  status: 'authored',
  goal: {
    target: 'beta-1 receptor goal target',
    intendedEffect: 'lower heart rate goal effect',
    problemSolved: 'tachycardia goal problem',
  },
  prototype: {
    drugKey: 'propranolol',
    name: 'Propranolol',
    smiles: 'CC(C)NCC(O)COc1cccc2ccccc12',
    pharmacophoreSummary: 'aryloxypropanolamine summary',
  },
  pieces: [chainPiece, piece('naph', 'PK', 'c1ccc2ccccc2c1')],
  relatives: [
    { drugKey: 'esmolol', name: 'Esmolol', smiles: 'COC(=O)CCc1ccc(OCC(O)CNC(C)C)cc1', whatChanged: 'ester tail', whatItBuys: 'short half-life' },
    { drugKey: 'metoprolol', name: 'Metoprolol', smiles: 'COCCc1ccc(OCC(O)CNC(C)C)cc1', whatChanged: 'para ether', whatItBuys: 'beta-1 selectivity' },
  ],
  transferCheck: {
    drugKey: 'atenolol',
    name: 'Atenolol',
    smiles: 'CC(C)NCC(O)COc1ccc(CC(N)=O)cc1',
    prompt: 'Find the beta-1 binding part of atenolol transfer prompt.',
    answerSmarts: 'OCC(O)CN',
    explanation: 'Transfer explanation hidden until answered.',
    hint: 'Transfer hint.',
  },
};

const chapterOf = (lesson: ClassLesson, extra: Partial<AssembledClassChapter> = {}): AssembledClassChapter => ({
  lesson,
  moduleDrugKeys: ['propranolol', 'metoprolol'],
  modulePieceIds: [],
  ...extra,
});

const render = (chapter: AssembledClassChapter) =>
  decodeHtml(
    renderToStaticMarkup(React.createElement(ClassLessonChapter, { chapter, moduleId: 'sympatholytics_mcp2' })),
  );

// 1. Authored fixture: goal, counter, first question, guess-first (no explanation yet)
{
  const html = render(chapterOf(authored));
  assert.ok(html.includes(authored.goal.target), 'Goal target should render');
  assert.ok(html.includes(authored.goal.intendedEffect), 'Goal intended effect should render');
  assert.ok(html.includes('piece 1 of 2'), 'Should render "piece 1 of 2" counter');
  assert.ok(html.includes(chainPiece.question), 'First piece question should render');
  assert.ok(!html.includes(chainPiece.explanation), 'First piece explanation must be hidden before guessing');
  assert.ok(html.includes('Just show me'), 'Just show me toggle should render');
  assert.ok(!html.includes('basic auto-generated lesson'), 'Authored lesson must not show generated badge');
  // 8. Binding theory collapsed
  assert.ok(!html.includes(chainPiece.bindingTheory!.theory), 'Binding theory text must be absent initially');
  assert.ok(!html.includes('Breaks if'), 'Breaks-if must be absent initially');
  // Section order: Goal -> Prototype -> Why this shape -> Relatives -> Transfer
  const order = ['Goal', 'Prototype', 'Why this shape', 'Relatives', 'Transfer check'].map((s) => html.indexOf(s));
  order.forEach((i, k) => assert.ok(i >= 0, `section ${k} missing`));
  for (let k = 1; k < order.length; k++) assert.ok(order[k] > order[k - 1], 'Sections out of order');
  // Relatives in module come first; others collapsed
  assert.ok(html.includes('Metoprolol'), 'Module relative renders');
  assert.ok(html.includes('Other drugs in this class'), 'Other relatives grouped under a collapsed heading');
  assert.ok(!html.includes('short half-life'), 'Non-module relative details stay collapsed');
  // 6. Transfer prompt shown, explanation hidden
  assert.ok(html.includes(authored.transferCheck!.prompt), 'Transfer prompt should render');
  assert.ok(!html.includes(authored.transferCheck!.explanation), 'Transfer explanation must be hidden');
}

// 2. Just show me (persisted) reveals the first piece's explanation; binding theory still collapsed
{
  const store = new Map<string, string>([['medchem_guided_just_show_me_v1', 'true']]);
  const original = globalThis.localStorage;
  globalThis.localStorage = {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
    clear: () => store.clear(),
    key: (i: number) => Array.from(store.keys())[i] ?? null,
    get length() {
      return store.size;
    },
  } as Storage;
  try {
    const html = render(chapterOf(authored));
    assert.ok(html.includes(chainPiece.explanation), 'Just show me should reveal the explanation');
    assert.ok(html.includes(chainPiece.whyItMustBeThere), 'Just show me should reveal whyItMustBeThere');
    assert.ok(html.includes('Binding theory'), 'Binding theory toggle visible once revealed');
    assert.ok(!html.includes(chainPiece.bindingTheory!.theory), 'Binding theory stays collapsed by default');
  } finally {
    if (original !== undefined) globalThis.localStorage = original;
    // @ts-expect-error restore missing localStorage
    else delete globalThis.localStorage;
  }
}

// 2a. "In this module" promotion normalizes both sides of the drugKey compare.
//
// Module drug keys come from `structureDrugKey`/`normalizeDrugKey`, so an
// authored relative written the way a pharmacist writes it ('candesartan
// cilexetil', 'sacubitril/valsartan') never matched its own module structure
// and was buried under "Other drugs in this class".
{
  const lesson: ClassLesson = {
    ...authored,
    relatives: [
      { drugKey: 'candesartan cilexetil', name: 'Candesartan cilexetil', smiles: 'COCCc1ccc(OCC(O)CNC(C)C)cc1', whatChanged: 'carbonate ester prodrug', whatItBuys: 'oral absorption of the tetrazole acid' },
      { drugKey: 'sacubitril/valsartan', name: 'Sacubitril/valsartan', smiles: 'CC(C)NCC(O)COc1cccc2ccccc12', whatChanged: 'co-crystal', whatItBuys: 'dual NEP/AT1 blockade' },
    ],
  };
  const html = render(chapterOf(lesson, { moduleDrugKeys: ['candesartancilexetil', 'sacubitrilvalsartan'] }));
  assert.ok(
    !html.includes('Other drugs in this class'),
    'relatives whose drugKey normalizes to a module drug key belong in the "in this module" list',
  );
  assert.ok(html.includes('oral absorption of the tetrazole acid'), 'promoted relative renders expanded');
  assert.ok(html.includes('dual NEP/AT1 blockade'), 'promoted combination relative renders expanded');
}

// 2b. A module drug the lesson never writes up is visibly marked, not silently dropped.
{
  const lesson: ClassLesson = {
    ...authored,
    relatives: [
      ...authored.relatives,
      { drugKey: 'nebivolol', name: 'Nebivolol', smiles: 'OC(CN)COc1ccc2OC(CO)CCc2c1', whatChanged: 'Beta-1 blocker with beta-3 mediated nitric oxide release.', whatItBuys: '', notYetWrittenUp: true },
    ],
  };
  const html = render(chapterOf(lesson, { moduleDrugKeys: ['propranolol', 'metoprolol', 'nebivolol'] }));
  assert.ok(html.includes('Nebivolol'), 'a module drug with no write-up still appears');
  assert.ok(html.includes('Not yet written up'), 'the gap is marked with a badge');
  assert.ok(
    html.indexOf('Not yet written up') < html.indexOf('Other drugs in this class'),
    'the marked drug belongs to the "in this module" list',
  );
}

// 2c. An appended relative with no SMILES (a biologic) still shows its name and
// badge, draws no structure frame, and does not throw. `RelativeCard` skips the
// canvas when `smiles` is empty; this pins that for appended relatives too.
// SmilesCanvas stamps its wrapper with `role="img" aria-label="<altText>: ..."`,
// so the absence of that label is the absence of a structure frame.
{
  const lesson: ClassLesson = {
    ...authored,
    relatives: [
      ...authored.relatives,
      { drugKey: 'somebiologic', name: 'Somebiologic', smiles: '', whatChanged: '', whatItBuys: '', notYetWrittenUp: true },
    ],
  };
  let html = '';
  assert.doesNotThrow(() => {
    html = render(chapterOf(lesson, { moduleDrugKeys: ['propranolol', 'somebiologic'] }));
  }, 'a relative without SMILES must not throw while rendering');
  assert.ok(html.includes('Somebiologic'), 'a module drug without SMILES still appears by name');
  assert.ok(html.includes('Not yet written up'), 'and it is marked as not yet written up');
  assert.ok(!html.includes('aria-label="Somebiologic'), 'no structure frame is drawn for a relative without SMILES');
}

// 3. Generated badge
{
  const html = render(chapterOf({ ...authored, status: 'generated' }));
  assert.ok(html.includes('basic auto-generated lesson'), 'Generated lesson shows badge text');
}

// 4. Focus banner above goal
{
  const focusNote = 'In heart failure we care about the mortality benefit focus note.';
  const html = render(chapterOf(authored, { focus: { focusNote } }));
  assert.ok(html.includes('In this module'), 'Focus banner label renders');
  assert.ok(html.includes(focusNote), 'focusNote renders');
  assert.ok(html.indexOf(focusNote) < html.indexOf(authored.goal.target), 'Focus banner is above the Goal');
}

// 5. No pieces -> Goal renders without throwing
{
  const html = render(chapterOf({ ...authored, pieces: [], transferCheck: undefined }));
  assert.ok(html.includes(authored.goal.target), 'Goal renders with empty pieces');
  assert.ok(!html.includes('piece 1 of'), 'No counter without pieces');
}

// 7. Module with no intro -> fallbackDescription + class titles
{
  const html = decodeHtml(
    renderToStaticMarkup(
      React.createElement(ModuleIntroPanel, {
        fallbackDescription: 'Fallback module description text',
        classes: [
          { classId: 'beta_blockers', title: 'Beta Blockers Fixture' },
          { classId: 'alpha1_blockers', title: 'Alpha-1 Blockers Fixture' },
        ],
      }),
    ),
  );
  assert.ok(html.includes('Fallback module description text'), 'fallbackDescription renders');
  assert.ok(html.includes('Beta Blockers Fixture') && html.includes('Alpha-1 Blockers Fixture'), 'Class list renders');
}
{
  const html = decodeHtml(
    renderToStaticMarkup(
      React.createElement(ModuleIntroPanel, {
        intro: {
          moduleId: 'm',
          clinicalProblem: 'Clinical problem intro text',
          whyTheseClasses: 'Why these classes intro text',
        },
        fallbackDescription: 'Fallback hidden',
        classes: [{ classId: 'beta_blockers', title: 'Beta Blockers Fixture' }],
      }),
    ),
  );
  assert.ok(html.includes('Clinical problem intro text') && html.includes('Why these classes intro text'));
  assert.ok(!html.includes('Fallback hidden'), 'fallback hidden when an intro exists');
}

// Feedback text contract
{
  const regions = [
    { id: 'chain', label: 'chain', smarts: 'x', wrongClickNote: 'That is the chain.' },
    { id: 'naph', label: 'naph', smarts: 'y', wrongClickNote: 'That is the naphthalene ring.' },
  ];
  assert.strictEqual(
    guessFeedbackText({ kind: 'other-piece', pieceId: 'naph' }, regions, 'Look for the OH and the N.'),
    'That is the naphthalene ring. Look for the OH and the N.',
  );
  assert.strictEqual(
    guessFeedbackText({ kind: 'scaffold' }, regions, 'Look for the OH and the N.'),
    'That part is scaffold. Look for the OH and the N.',
  );
}

// 9. GuidedLearningView for heart_failure_mcp2 renders the class lesson view
{
  const hf = BUILT_IN_MODULES.heart_failure_mcp2();
  const assembled = assembleModuleLesson(hf);
  const html = decodeHtml(
    renderToStaticMarkup(
      React.createElement(GuidedLearningView, {
        activeModule: hf,
        onNavigateToReview: () => {},
        onNavigateToPracticeLab: () => {},
      }),
    ),
  );
  const first = assembled.items.find((i) => i.kind === 'class');
  assert.ok(first && first.kind === 'class');
  assert.ok(html.includes(first.chapter.lesson.title), 'First class chapter title renders');
  assert.strictEqual(first.chapter.lesson.status, 'authored', 'HF classes are authored now');
  assert.ok(
    !html.includes('basic auto-generated lesson'),
    'Authored chapters must not show the auto-generated badge',
  );
  // The focus-layer worked example: beta_blockers carries an HFrEF banner in this module.
  {
    const beta = assembled.items.flatMap((i) => (i.kind === 'class' ? [i.chapter] : [])).find(
      (c) => c.lesson.classId === 'beta_blockers',
    );
    assert.ok(beta && beta.focus, 'heart_failure_mcp2 must apply its focus layer to beta_blockers');
    const betaHtml = decodeHtml(
      renderToStaticMarkup(React.createElement(ClassLessonChapter, { chapter: beta, moduleId: 'heart_failure_mcp2' })),
    );
    assert.ok(
      betaHtml.includes('In this module:') && betaHtml.includes('HFrEF mortality evidence'),
      'the beta_blockers focus banner (heart failure angle) renders in this module',
    );
  }
}

// 9. RDKit that never loads: the guess step says so honestly and keeps Reveal,
//    instead of promising a structure that will never be clickable.
{
  const renderWith = (extra: { rdkitFailed?: boolean }) =>
    decodeHtml(
      renderToStaticMarkup(
        React.createElement(ClassLessonChapter, { chapter: chapterOf(authored), moduleId: 'sympatholytics_mcp2', ...extra }),
      ),
    );
  const failed = renderWith({ rdkitFailed: true });
  assert.ok(
    failed.includes("The structure viewer couldn't load — use Reveal to read this piece"),
    'failed RDKit shows the honest viewer-failure copy',
  );
  assert.ok(!failed.includes('Loading the structure so you can click it'), 'no endless loading copy after a failure');
  assert.ok(failed.includes('Reveal'), 'Reveal stays available when the viewer fails');
  assert.ok(
    renderWith({}).includes('Loading the structure so you can click it'),
    'while RDKit is still loading, the loading copy is kept',
  );
}

// 10. Revisit: progress seeded before mount shows the saved answers on first
// render (not a fresh guess prompt, not "Loading…"), and offers "Practice again".
{
  const store = new Map<string, string>([
    [
      'medchem_guided_progress_v2_beta_blockers',
      JSON.stringify({ revealedPieceIds: ['chain'], transferDone: true }),
    ],
  ]);
  const original = globalThis.localStorage;
  globalThis.localStorage = {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
    clear: () => store.clear(),
    key: (i: number) => Array.from(store.keys())[i] ?? null,
    get length() {
      return store.size;
    },
  } as Storage;
  try {
    const html = render(chapterOf(authored));
    assert.ok(
      html.includes(chainPiece.explanation),
      'seeded revealed piece shows its explanation on first render',
    );
    assert.ok(html.includes('Answer'), 'seeded piece renders in the resolved "Answer" state');
    assert.ok(!html.includes('Loading the structure so you can click it'), 'seeded revisit is not stuck loading');
    assert.ok(
      html.includes(authored.transferCheck!.explanation),
      'seeded transfer-done shows the transfer explanation on first render',
    );
    assert.ok(html.includes('Practice again'), '"Practice again" button renders on a revisit');
  } finally {
    if (original !== undefined) globalThis.localStorage = original;
    // @ts-expect-error restore missing localStorage
    else delete globalThis.localStorage;
  }
}

// 11. Revisit: an answer the student earned still reads "Correct", a revealed one "Answer".
{
  const badges = (saved: object) => {
    const store = new Map<string, string>([['medchem_guided_progress_v2_beta_blockers', JSON.stringify(saved)]]);
    const original = globalThis.localStorage;
    globalThis.localStorage = { getItem: (k: string) => store.get(k) ?? null } as Storage;
    try {
      const html = render(chapterOf(authored));
      return [...html.matchAll(/<span>(Correct|Answer)<\/span>/g)].map((m) => m[1]);
    } finally {
      if (original !== undefined) globalThis.localStorage = original;
      // @ts-expect-error restore missing localStorage
      else delete globalThis.localStorage;
    }
  };
  // Order on the page: the current piece, then the transfer check.
  assert.deepStrictEqual(
    badges({ revealedPieceIds: ['chain'], correctPieceIds: ['chain'], transferDone: true, transferCorrect: true }),
    ['Correct', 'Correct'],
  );
  assert.deepStrictEqual(badges({ revealedPieceIds: ['chain'], transferDone: true }), ['Answer', 'Answer']);
}

console.log('All class lesson UI tests passed!');
