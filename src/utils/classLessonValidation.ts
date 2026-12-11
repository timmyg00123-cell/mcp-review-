import type { MainModule } from '@rdkit/rdkit';
import type { ClassLesson, ModuleClassFocus, PharmacophorePiece } from '../types/classLesson';

// Loose type: tests pass the Node RDKit build, the app passes the browser one.
export type RDKitModule = Pick<MainModule, 'get_mol' | 'get_qmol'>;

const ROLE_RANK: Record<PharmacophorePiece['roleType'], number> = {
  PD: 0,
  PK: 1,
  TOXICITY: 2,
  PRODRUG: 2,
  CORE: 3,
};

/** Sorted atom indices of the first SMARTS match; null if SMILES/SMARTS fail to parse, [] if no match. */
export function pieceAtomSet(rdkit: RDKitModule, smiles: string, smarts: string): number[] | null {
  let mol: any = null;
  let qmol: any = null;
  try {
    mol = rdkit.get_mol(smiles);
    if (!mol || (typeof mol.is_valid === 'function' && !mol.is_valid())) return null;
    qmol = rdkit.get_qmol(smarts);
    if (!qmol || (typeof qmol.is_valid === 'function' && !qmol.is_valid())) return null;
    const parsed = JSON.parse(mol.get_substruct_match(qmol) || '{}');
    const atoms: number[] = Array.isArray(parsed.atoms) ? parsed.atoms : [];
    return [...atoms].sort((a, b) => a - b);
  } catch {
    return null;
  } finally {
    try { qmol?.delete(); } catch { /* ignore */ }
    try { mol?.delete(); } catch { /* ignore */ }
  }
}

const blank = (s: unknown) => typeof s !== 'string' || s.trim() === '';

export function validateClassLesson(
  lesson: ClassLesson,
  rdkit: RDKitModule,
  focus?: ModuleClassFocus[],
): string[] {
  const problems: string[] = [];
  const id = lesson.classId;

  const goal = lesson.goal ?? ({} as ClassLesson['goal']);
  for (const k of ['target', 'intendedEffect', 'problemSolved'] as const) {
    if (blank(goal[k])) problems.push(`${id}: empty goal.${k}`);
  }
  if (blank(lesson.prototype?.smiles)) problems.push(`${id}: empty prototype.smiles`);
  if (blank(lesson.prototype?.pharmacophoreSummary)) problems.push(`${id}: empty pharmacophoreSummary`);

  const protoSmiles = lesson.prototype?.smiles ?? '';
  const pieces = lesson.pieces ?? [];
  if (pieces.length < 1) problems.push(`${id}: needs at least one piece`);

  const seen = new Map<string, string>();
  let lastRank = -1;
  for (const p of pieces) {
    const tag = `${id}/${p.id}`;
    for (const k of ['question', 'hint', 'wrongClickNote', 'explanation', 'whyItMustBeThere'] as const) {
      if (blank(p[k])) problems.push(`${tag}: empty ${k}`);
    }
    const rank = ROLE_RANK[p.roleType];
    if (rank === undefined) {
      problems.push(`${tag}: unknown roleType ${String(p.roleType)}`);
    } else {
      if (rank < lastRank) problems.push(`${tag}: violates role order (PD, PK, TOXICITY/PRODRUG, CORE)`);
      lastRank = Math.max(lastRank, rank);
    }
    if (!protoSmiles) continue;
    const atoms = pieceAtomSet(rdkit, protoSmiles, p.smarts);
    if (atoms === null) problems.push(`${tag}: SMARTS or prototype SMILES does not parse`);
    else if (atoms.length === 0) problems.push(`${tag}: SMARTS does not match prototype`);
    else {
      const key = atoms.join(',');
      const prev = seen.get(key);
      if (prev) problems.push(`${tag}: identical atom set to piece ${prev}`);
      else seen.set(key, p.id);
    }
  }

  for (const r of lesson.relatives ?? []) {
    if (!r.changedSmarts) continue;
    const atoms = pieceAtomSet(rdkit, r.smiles, r.changedSmarts);
    if (atoms === null) problems.push(`${id}/relative ${r.drugKey}: changedSmarts or SMILES does not parse`);
    else if (atoms.length === 0) problems.push(`${id}/relative ${r.drugKey}: changedSmarts does not match relative`);
  }

  const tc = lesson.transferCheck;
  if (tc) {
    const atoms = pieceAtomSet(rdkit, tc.smiles, tc.answerSmarts);
    if (atoms === null) problems.push(`${id}: transfer answerSmarts or SMILES does not parse`);
    else if (atoms.length === 0) problems.push(`${id}: transfer answerSmarts does not match ${tc.drugKey}`);
  }

  for (const f of focus ?? []) {
    const extraIds = (f.extraPieces ?? []).map(p => p.id);
    const ids = new Set([...pieces.map(p => p.id), ...extraIds]);
    for (const x of f.extraPieces ?? []) {
      const targets = [protoSmiles, ...(lesson.relatives ?? []).map(r => r.smiles)];
      const ok = targets.some(s => {
        const a = pieceAtomSet(rdkit, s, x.smarts);
        return a !== null && a.length > 0;
      });
      if (!ok) problems.push(`${id}/focus: extra piece ${x.id} matches neither prototype nor any relative`);
    }
    for (const pid of f.pieceOrder ?? []) {
      if (!ids.has(pid)) problems.push(`${id}/focus: pieceOrder id ${pid} does not exist`);
    }
    for (const pid of Object.keys(f.pieceOverrides ?? {})) {
      if (!ids.has(pid)) problems.push(`${id}/focus: pieceOverrides id ${pid} does not exist`);
    }
  }

  return problems;
}
