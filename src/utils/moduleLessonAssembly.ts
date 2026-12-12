import type { ChemicalStructure, ReviewModule } from '../types/reviewModule';
import type {
  AssembledClassChapter,
  AssembledModuleLesson,
  ClassLesson,
  ComparisonSection,
  ModuleClassFocus,
  ModuleIntro,
  PharmacophorePiece,
} from '../types/classLesson';
import { resolveClassId } from '../data/classLessons/drugClassMap';
import { normalizeDrugKey } from '../data/classLessons/drugKey';
import { CLASS_LESSONS_BY_ID } from '../data/classLessons';
import { MODULE_INTROS } from '../data/classLessons/moduleIntros';
import { MODULE_CLASS_FOCUS, type ModuleFocusRegistry } from '../data/classLessons/moduleFocus';
import { extractStructures } from './guidedLessonFallback';
import { generateClassLesson, PIECE_ROLE_RANK, structureDrugKey } from './classLessonGenerator';
import type { RDKitModule } from './classLessonValidation';

const rank = (p: PharmacophorePiece) => PIECE_ROLE_RANK[p.roleType] ?? 3;

/**
 * Lays a module focus over a shared class lesson. Always returns a new object (deep copy);
 * the input lesson is never mutated.
 */
export function applyModuleFocus(lesson: ClassLesson, focus?: ModuleClassFocus): ClassLesson {
  const out = structuredClone(lesson);
  if (!focus) return out;

  // Extra (module-only) pieces slot in after the last piece of the same or earlier role.
  const pieces = [...out.pieces];
  for (const extra of focus.extraPieces ?? []) {
    const piece = structuredClone(extra);
    let at = pieces.length;
    while (at > 0 && rank(pieces[at - 1]) > rank(piece)) at--;
    pieces.splice(at, 0, piece);
  }

  // pieceOrder ids move to the front, in the given order.
  const order = [...new Set(focus.pieceOrder ?? [])];
  const ordered = order
    .map((id) => pieces.find((p) => p.id === id))
    .filter((p): p is PharmacophorePiece => Boolean(p));
  const rest = pieces.filter((p) => !ordered.includes(p));

  out.pieces = [...ordered, ...rest].map((p) => {
    const o = focus.pieceOverrides?.[p.id];
    if (!o) return p;
    return { ...p, ...(o.question ? { question: o.question } : {}), ...(o.hint ? { hint: o.hint } : {}) };
  });

  if (focus.transferCheckOverride) out.transferCheck = structuredClone(focus.transferCheckOverride);
  return out;
}

/**
 * Grouping key for drugs that are not in DRUG_CLASS_MAP (imported/custom modules):
 * lowercase pharmacologicalClass, parentheticals stripped, adrenergic/receptor dropped and
 * antagonist/blocker treated as one word.
 */
export function labelClassId(struct: ChemicalStructure): string {
  const key = (struct.pharmacologicalClass || '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\b(?:adrenergic|adrenoceptor|receptors?)\b/g, ' ')
    .replace(/\b(?:antagonists?|blockers?|blocking agents?)\b/g, 'blocker')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return `label_${key || 'general'}`;
}

/** First sentence of the best short description a module structure carries, capped for a card. */
function structureNote(struct: ChemicalStructure): string {
  const source = [struct.sarNotes, struct.moa_summary, struct.chemicalClass, struct.pharmacologicalClass]
    .map((s) => (typeof s === 'string' ? s.trim() : ''))
    .find(Boolean);
  if (!source) return '';
  const first = source.split(/(?<=[.!?])\s+/)[0] ?? source;
  return first.length > 320 ? `${first.slice(0, 317).trimEnd()}...` : first;
}

/**
 * Appends the module's own drugs of this class that the authored lesson never
 * mentions (not the prototype, not a relative, not the transfer drug), each
 * flagged `notYetWrittenUp`. Without this an authored lesson, which is reused
 * verbatim, silently drops those drugs from Guided Learn even though the module
 * teaches them. Returns a new lesson; the input is never mutated.
 */
function withModuleOnlyRelatives(lesson: ClassLesson, structs: ChemicalStructure[]): ClassLesson {
  const rostered = new Set(
    [
      lesson.prototype?.drugKey,
      ...(lesson.relatives ?? []).map((r) => r.drugKey),
      ...(lesson.transferCheck ? [lesson.transferCheck.drugKey] : []),
    ]
      .filter((k): k is string => Boolean(k))
      .map((k) => normalizeDrugKey(k)),
  );
  const extra: ClassLesson['relatives'] = [];
  for (const struct of structs) {
    const key = normalizeDrugKey(structureDrugKey(struct));
    if (!key || rostered.has(key)) continue;
    rostered.add(key);
    extra.push({
      drugKey: key,
      name: struct.name || struct.genericName || key,
      smiles: (struct.smiles || struct.canonical_smiles || struct.canonicalSmiles || '').trim(),
      whatChanged: structureNote(struct),
      whatItBuys: '',
      notYetWrittenUp: true,
    });
  }
  if (extra.length === 0) return lesson;
  return { ...lesson, relatives: [...(lesson.relatives ?? []), ...extra] };
}

function anchorIndex(section: ComparisonSection, classOrder: string[]): number {
  if (section.afterClassIds.length === 0) return -1;
  let last = -1;
  for (const id of section.afterClassIds) {
    const i = classOrder.indexOf(id);
    if (i < 0) return -1;
    last = Math.max(last, i);
  }
  return last;
}

/**
 * Builds a module's guided lesson from shared class lessons: drugs grouped by class in
 * first-appearance order, authored lesson when one exists (by drug match, so imported and
 * edited modules get it too), else a generated one; then focus layers, intro extra classes
 * and comparison sections.
 */
export function assembleModuleLesson(
  module: ReviewModule,
  registry: Record<string, ClassLesson> = CLASS_LESSONS_BY_ID,
  intros: Record<string, ModuleIntro> = MODULE_INTROS,
  focus: ModuleFocusRegistry = MODULE_CLASS_FOCUS,
  rdkit?: RDKitModule,
): AssembledModuleLesson {
  const groups = new Map<string, ChemicalStructure[]>();
  for (const s of extractStructures(module)) {
    const classId = resolveClassId(s) ?? labelClassId(s);
    const list = groups.get(classId);
    if (list) list.push(s);
    else groups.set(classId, [s]);
  }

  const intro = intros[module.id];
  for (const extra of intro?.extraClassIds ?? []) {
    if (!groups.has(extra) && registry[extra]) groups.set(extra, []);
  }

  const moduleFocus = focus[module.id] ?? {};
  const chapters: AssembledClassChapter[] = [];
  for (const [classId, structs] of groups) {
    const registered = registry[classId];
    // structuredClone: the registry lesson is shared by every module, so it is
    // never handed out by reference and never mutated here.
    const shared = registered ? structuredClone(registered) : generateClassLesson(classId, structs, rdkit);
    const f = moduleFocus[classId];
    const focused = f ? applyModuleFocus(shared, f) : shared;
    chapters.push({
      lesson: registered ? withModuleOnlyRelatives(focused, structs) : focused,
      moduleDrugKeys: [...new Set(structs.map(structureDrugKey).filter(Boolean))],
      ...(f ? { focus: f } : {}),
      modulePieceIds: (f?.extraPieces ?? []).map((p) => p.id),
    });
  }

  const classOrder = chapters.map((c) => c.lesson.classId);
  const sectionsAfter = new Map<number, ComparisonSection[]>();
  for (const section of intro?.comparisonSections ?? []) {
    const at = anchorIndex(section, classOrder);
    if (at < 0) continue;
    sectionsAfter.set(at, [...(sectionsAfter.get(at) ?? []), section]);
  }

  const items: AssembledModuleLesson['items'] = [];
  chapters.forEach((chapter, i) => {
    items.push({ kind: 'class', chapter });
    for (const section of sectionsAfter.get(i) ?? []) items.push({ kind: 'comparison', section });
  });

  const desc = (module as { description?: unknown }).description;
  return {
    moduleId: module.id,
    title: module.title,
    ...(intro ? { intro } : {}),
    fallbackDescription: module.subtitle || (typeof desc === 'string' ? desc : '') || '',
    items,
  };
}
