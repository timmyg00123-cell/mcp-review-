import type { MainModule } from '@rdkit/rdkit';
import type { ClassLesson, ModuleClassFocus, PharmacophorePiece } from '../types/classLesson';
import { normalizeDrugKey } from '../data/classLessons/drugKey';

// Loose type: tests pass the Node RDKit build, the app passes the browser one.
export type RDKitModule = Pick<MainModule, 'get_mol' | 'get_qmol'>;

/**
 * Atoms of every match of `qmol` in `mol`, the way `SmilesCanvas` resolves a
 * region: `get_substruct_matches` first, falling back to the single
 * `get_substruct_match` when the multi-match call yields nothing (older or
 * partial RDKit builds expose no `get_substruct_matches`, and it returns `{}`
 * rather than `[]` when there is no match).
 *
 * The canvas's further leniencies - relaxing ':'/'=' to '~' and widening
 * '[*;R]' to '[*]' - are deliberately NOT mirrored here: they only fire when a
 * SMARTS matches nothing, and an authored SMARTS that does not literally match
 * its own prototype is an authoring error this validator must keep reporting.
 */
function matchedAtoms(mol: any, qmol: any): number[] {
  const atoms = new Set<number>();
  if (typeof mol.get_substruct_matches === 'function') {
    try {
      const parsed = JSON.parse(mol.get_substruct_matches(qmol) || '[]');
      if (Array.isArray(parsed)) {
        for (const match of parsed) {
          if (Array.isArray(match?.atoms)) for (const a of match.atoms) atoms.add(a);
        }
      }
    } catch { /* fall through to the single-match call */ }
  }
  if (atoms.size === 0) {
    const parsed = JSON.parse(mol.get_substruct_match(qmol) || '{}');
    if (Array.isArray(parsed.atoms)) for (const a of parsed.atoms) atoms.add(a);
  }
  return [...atoms];
}

const ROLE_RANK: Record<PharmacophorePiece['roleType'], number> = {
  PD: 0,
  PK: 1,
  TOXICITY: 2,
  PRODRUG: 2,
  CORE: 3,
};

/**
 * Sorted atom indices of the union of ALL SMARTS matches - the atoms
 * `SmilesCanvas` paints and hit-tests as one region for that piece. `null` if
 * the SMILES or SMARTS fails to parse, `[]` if nothing matches.
 */
export function pieceAtomSet(rdkit: RDKitModule, smiles: string, smarts: string): number[] | null {
  let mol: any = null;
  let qmol: any = null;
  try {
    mol = rdkit.get_mol(smiles);
    if (!mol || (typeof mol.is_valid === 'function' && !mol.is_valid())) return null;
    qmol = rdkit.get_qmol(smarts);
    if (!qmol || (typeof qmol.is_valid === 'function' && !qmol.is_valid())) return null;
    return matchedAtoms(mol, qmol).sort((a, b) => a - b);
  } catch {
    return null;
  } finally {
    try { qmol?.delete(); } catch { /* ignore */ }
    try { mol?.delete(); } catch { /* ignore */ }
  }
}

const blank = (s: unknown) => typeof s !== 'string' || s.trim() === '';

/**
 * Ids of the pieces that no click on the structure can ever select, in input order.
 *
 * `SmilesCanvas` gives a click on a shared atom to the region with the fewest
 * atoms, and keeps the first-listed region on a tie (`resolveClickedRegionId`).
 * A piece every one of whose atoms is therefore claimed by another piece can
 * never be answered correctly, however good its question is.
 *
 * A piece whose SMARTS does not parse or match (`pieceAtomSet` null or empty) is
 * not reported: validation already rejects it, and it must not mask this case.
 */
export function unclickablePieceIds(
  rdkit: RDKitModule,
  smiles: string,
  pieces: Array<{ id: string; smarts: string }>,
): string[] {
  const sets = pieces.map((p) => ({ id: p.id, atoms: pieceAtomSet(rdkit, smiles, p.smarts) ?? [] }));
  const owned = new Set<string>();
  for (const { atoms } of sets) {
    for (const atom of atoms) {
      let winner: { id: string; atoms: number[] } | null = null;
      for (const candidate of sets) {
        if (candidate.atoms.length === 0 || !candidate.atoms.includes(atom)) continue;
        if (!winner || candidate.atoms.length < winner.atoms.length) winner = candidate;
      }
      if (winner) owned.add(winner.id);
    }
  }
  return sets.filter((s) => s.atoms.length > 0 && !owned.has(s.id)).map((s) => s.id);
}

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
  // Structure-free lessons (protein targets) have no prototype SMILES by design.
  if (!lesson.structureFree && blank(lesson.prototype?.smiles)) problems.push(`${id}: empty prototype.smiles`);
  if (blank(lesson.prototype?.pharmacophoreSummary)) problems.push(`${id}: empty pharmacophoreSummary`);

  // Every drugKey must already be in normalizeDrugKey form. Consumers compare a
  // lesson's drugKeys against module drug keys that have been normalized
  // (structureDrugKey), so a raw 'candesartan cilexetil' or
  // 'sacubitril/valsartan' silently fails to match its own module structure.
  const keyed: Array<[string, string | undefined]> = [
    ['prototype', lesson.prototype?.drugKey],
    ...(lesson.relatives ?? []).map((r, i) => [`relative ${i}`, r.drugKey] as [string, string | undefined]),
    ...(lesson.transferCheck ? [['transfer', lesson.transferCheck.drugKey] as [string, string | undefined]] : []),
  ];
  for (const [where, key] of keyed) {
    if (!key) continue;
    const normalized = normalizeDrugKey(key);
    if (normalized !== key) {
      problems.push(`${id}/${where}: drugKey "${key}" is not normalized - use "${normalized}"`);
    }
  }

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
  if (tc && !lesson.structureFree) {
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
