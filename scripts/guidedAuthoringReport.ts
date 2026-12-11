import { createRequire } from 'node:module';
import { BUILT_IN_MODULES } from '../src/utils/moduleStorage';
import { assembleModuleLesson } from '../src/utils/moduleLessonAssembly';

// RDKit only affects generated-lesson piece detection, not class counts, but we load it so
// the assembly matches what the app builds.
const require = createRequire(import.meta.url);
const initRDKit = require('@rdkit/rdkit');
const rdkit = await initRDKit();

interface Row { id: string; authored: number; total: number; focus: number; flagged: number }
const rows: Row[] = [];

for (const [id, factory] of Object.entries(BUILT_IN_MODULES)) {
  const assembled = assembleModuleLesson(factory(), undefined, undefined, undefined, rdkit);
  const chapters = assembled.items.flatMap((i) => (i.kind === 'class' ? [i.chapter] : []));
  const authored = chapters.filter((c) => c.lesson.status === 'authored');
  rows.push({
    id,
    authored: authored.length,
    total: chapters.length,
    focus: chapters.filter((c) => c.focus).length,
    flagged: authored.reduce((n, c) => n + (c.lesson.flaggedClaims?.length ?? 0), 0),
  });
}

const w = Math.max(6, ...rows.map((r) => r.id.length));
const pad = (s: string | number, n: number) => String(s).padEnd(n);
const rpad = (s: string | number, n: number) => String(s).padStart(n);
console.log(`${pad('module', w)}  ${rpad('authored', 8)}  ${rpad('focus', 5)}  ${rpad('flagged', 7)}  note`);
console.log('-'.repeat(w + 36));
for (const r of rows) {
  const note = r.total === 0 ? 'no structures' : r.authored === 0 ? 'ALL AUTO-GENERATED' : r.authored === r.total ? 'complete' : '';
  console.log(`${pad(r.id, w)}  ${rpad(`${r.authored}/${r.total}`, 8)}  ${rpad(r.focus, 5)}  ${rpad(r.flagged, 7)}  ${note}`);
}
const sum = (f: (r: Row) => number) => rows.reduce((n, r) => n + f(r), 0);
console.log('-'.repeat(w + 36));
console.log(`${pad('TOTAL', w)}  ${rpad(`${sum((r) => r.authored)}/${sum((r) => r.total)}`, 8)}  ${rpad(sum((r) => r.focus), 5)}  ${rpad(sum((r) => r.flagged), 7)}`);
const todo = rows.filter((r) => r.total > 0 && r.authored === 0).length;
console.log(`${todo} of ${rows.length} modules are entirely auto-generated.`);
