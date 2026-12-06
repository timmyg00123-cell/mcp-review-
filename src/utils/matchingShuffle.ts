import type { ChemicalStructure, MatchingTarget } from '../types/reviewModule';

function hashSeed(seedKey: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seedKey.length; i++) {
    hash ^= seedKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createMulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function chipMatchesTarget(chip: ChemicalStructure, target: MatchingTarget): boolean {
  const accepted = target.acceptedStructureIds || [];
  if (accepted.length === 0) return false;
  const chipKeys = [chip.id, chip.document_label, chip.name]
    .filter((v): v is string => Boolean(v))
    .map((v) => v.trim().toLowerCase());
  return accepted.some((acc) => chipKeys.includes(acc.trim().toLowerCase()));
}

/**
 * Deterministically shuffles drag-and-drop structure chips so they do not align
 * 1-to-1 with drop target order, while staying stable across re-renders.
 */
export function shuffleMatchingChips(
  chips: ChemicalStructure[],
  targets: MatchingTarget[],
  seedKey: string
): ChemicalStructure[] {
  if (chips.length <= 1) return chips;

  const result = [...chips];
  const rand = createMulberry32(hashSeed(seedKey || 'matching-default'));

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  // Prevent accidental 1-to-1 alignment with target slots when 2+ targets exist
  const pairCount = Math.min(result.length, targets.length);
  if (pairCount > 1) {
    const isExactTargetOrder = Array.from({ length: pairCount }).every((_, idx) =>
      chipMatchesTarget(result[idx], targets[idx])
    );
    if (isExactTargetOrder) {
      const first = result.shift()!;
      result.push(first);
    }
  }

  return result;
}
