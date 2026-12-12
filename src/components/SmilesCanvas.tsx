import React, { useEffect, useState, useMemo, useRef, useCallback } from 'react';
import initRDKitModule, { MainModule, Mol } from '@rdkit/rdkit';
import { PharmacophoreGroup } from '../types/reviewModule';
import type { MoietyTargetInteraction, TargetInteractionType } from '../types/guidedLesson';
import { getCorrectedSmarts } from '../utils/smartsDictionary';

declare global {
  interface Window {
    initRDKitModule?: typeof initRDKitModule;
    RDKit?: MainModule;
  }
}

// Ensure initRDKitModule is accessible on window
if (typeof window !== 'undefined' && !window.initRDKitModule) {
  window.initRDKitModule = initRDKitModule;
}

export interface InteractiveRegion {
  id: string;
  label: string;
  smarts: string;
  color: string;
  hint?: string;
  preserveSmarts?: boolean;
  roleType?: 'PD' | 'PK' | 'PRODRUG' | 'TOXICITY' | 'CORE' | string;
  targetInteraction?: Pick<MoietyTargetInteraction, 'type' | 'partnerLabel' | 'ionizationState'>;
}

export interface CanvasAtomClickInfo {
  /** `atom-N` indices on the clicked element ([] for hotspot/background clicks). */
  atomIndices: number[];
  /** Smallest-region id for the click (existing `onRegionClick` resolution), or null. */
  regionId: string | null;
  /** True when the click landed on a bond: `atomIndices` are then its two endpoints. */
  isBond?: boolean;
}

export interface GhostBondAnchor {
  regionId: string;
  x1Pct: number;
  y1Pct: number;
  x2Pct: number;
  y2Pct: number;
  type: TargetInteractionType;
  partnerLabel: string;
  ionizationState?: string;
}

const TARGET_INTERACTION_COLORS: Record<TargetInteractionType, string> = {
  'hydrogen-bond': '#0891b2',
  coordination: '#2563eb',
  'steric-mimic': '#d97706',
  hydrophobic: '#d97706',
  ionic: '#c026d3',
  covalent: '#e11d48',
  'pi-stacking': '#059669',
};

/**
 * Computes an outward ghost-bond endpoint in the atom-free top (8%) or bottom (92%) margin band,
 * with a slight horizontal outward nudge clamped to [8, 92].
 */
export function computeGhostBondAnchor(
  leftPct: number,
  topPct: number,
  _lengthPct = 14
): { x2Pct: number; y2Pct: number } {
  const y2Pct = topPct <= 52 ? 8 : 92;
  const xNudge = leftPct < 50 ? -5 : leftPct > 50 ? 5 : 0;
  const x2Pct = Math.min(92, Math.max(8, leftPct + xNudge));
  return { x2Pct, y2Pct };
}

export function getGhostPillTransform(x2Pct: number, y2Pct: number): string {
  const tx = x2Pct >= 72 ? '-100%' : x2Pct <= 28 ? '0%' : '-50%';
  const ty = y2Pct <= 24 ? '-50%' : y2Pct >= 76 ? '-50%' : '-50%';
  return `translate(${tx}, ${ty})`;
}

/**
 * Staggers ghost-bond pill endpoints so multiple pills in the same margin band do not overlap:
 * first flips between top (8%) and bottom (92%), then nudges horizontally away if both bands collide.
 */
export function staggerGhostBondAnchors<T extends { x2Pct: number; y2Pct: number }>(
  anchors: T[]
): T[] {
  for (let i = 1; i < anchors.length; i++) {
    const prior = anchors.slice(0, i);
    const collides = (x: number, y: number) =>
      prior.some((b) => Math.abs(y - b.y2Pct) < 10 && Math.abs(x - b.x2Pct) < 26);

    const a = anchors[i];
    if (!collides(a.x2Pct, a.y2Pct)) continue;

    const flippedY = a.y2Pct <= 50 ? 92 : 8;
    if (!collides(a.x2Pct, flippedY)) {
      a.y2Pct = flippedY;
      continue;
    }

    const blocker = prior.find(
      (b) => Math.abs(a.y2Pct - b.y2Pct) < 10 && Math.abs(a.x2Pct - b.x2Pct) < 26
    )!;
    const primaryDir =
      a.x2Pct > blocker.x2Pct ? 1 : a.x2Pct < blocker.x2Pct ? -1 : blocker.x2Pct >= 50 ? -1 : 1;
    const clampX = (x: number) => Math.min(92, Math.max(8, x));
    const candidates = [
      clampX(blocker.x2Pct + primaryDir * 26),
      clampX(blocker.x2Pct - primaryDir * 26),
      clampX(a.x2Pct + primaryDir * 26),
      clampX(a.x2Pct - primaryDir * 26),
    ];
    const freeSameY = candidates.find((cx) => !collides(cx, a.y2Pct));
    if (freeSameY !== undefined) {
      a.x2Pct = freeSameY;
    } else {
      const freeFlippedY = candidates.find((cx) => !collides(cx, flippedY));
      if (freeFlippedY !== undefined) {
        a.x2Pct = freeFlippedY;
        a.y2Pct = flippedY;
      } else {
        a.x2Pct = candidates[0];
      }
    }
  }
  return anchors;
}

export interface ResolvedHighlight {
  smarts?: string;
  color: string;
  name?: string;
  id?: string;
  isHovered?: boolean;
  preserveSmarts?: boolean;
  roleType?: 'PD' | 'PK' | 'PRODRUG' | 'TOXICITY' | 'CORE' | string;
}

export interface MergeHighlightsInput {
  activePharmacophoresProp?: Array<{ smarts?: string; color?: string; [key: string]: any }>;
  highlightSmarts?: string | null;
  hoveredPharmacophore?: PharmacophoreGroup | null;
  highlightColor?: string;
  interactiveRegions?: InteractiveRegion[];
  activeRegionIds?: string[];
  hoveredRegionId?: string | null;
}

export interface SmilesCanvasProps {
  smiles?: string;
  molBlock?: string;
  fallbackImageUrl?: string;
  cid?: number | string;
  width?: number;
  height?: number;
  theme?: 'light' | 'dark';
  bondStrokeColor?: string;
  className?: string;
  altText?: string;
  activePharmacophores?: Array<{ smarts?: string; color?: string; [key: string]: any }>;
  highlightSmarts?: string | null;
  hoveredPharmacophore?: PharmacophoreGroup | null;
  highlightColor?: string;
  showToggleOption?: boolean;
  preserveCounterion?: boolean;
  interactiveRegions?: InteractiveRegion[];
  activeRegionIds?: string[];
  hoveredRegionId?: string | null;
  onRegionHover?: (regionId: string | null) => void;
  onRegionClick?: (regionId: string) => void;
  /** Fires alongside `onRegionClick`/`onUnmatchedAtomClick` with the clicked atom indices. */
  onAtomClick?: (info: CanvasAtomClickInfo) => void;
  /** Fires when a click resolves to a rendered atom that belongs to no interactive region. */
  onUnmatchedAtomClick?: () => void;
  showRegionHotspots?: boolean;
  showTargetBindings?: boolean;
}

/**
 * Singleton promise to prevent redundant WASM module initializations across multiple instances
 */
let rdkitModulePromise: Promise<MainModule> | null = null;

/** Shared RDKit loader (singleton). Resolves to the browser RDKit module; sets window.RDKit. */
export const getRDKitInstance = async (): Promise<MainModule> => {
  if (typeof window !== 'undefined' && window.RDKit) {
    return window.RDKit;
  }

  if (!rdkitModulePromise) {
    const initPromise = (async () => {
      let wasmUrl: string | undefined;
      try {
        const mod = await import('@rdkit/rdkit/RDKit_minimal.wasm?url');
        wasmUrl = mod.default;
      } catch {
        // Fallback for non-Vite/test environments
      }
      const locate = wasmUrl ? { locateFile: () => wasmUrl } : undefined;
      if (typeof window !== 'undefined' && window.initRDKitModule) {
        return window.initRDKitModule(locate);
      }
      return initRDKitModule(locate);
    })();

    rdkitModulePromise = initPromise.then((instance: MainModule) => {
      if (typeof window !== 'undefined') {
        window.RDKit = instance;
      }
      return instance;
    });
  }

  return rdkitModulePromise;
};

const SIMPLE_SPECTATOR_ION_RE =
  /^(\[Na\+\]|\[K\+\]|\[Li\+\]|\[Ca\+2\]|\[Mg\+2\]|\[Cl-\]|Cl|\[Br-\]|Br|\[I-\]|O|\[NH4\+\])$/;

const COORDINATION_METAL_RE = /\[(Fe|Co|Pt|Zn|Cu|Mn|Gd|Bi|Ru|Au|Ag)[^\]]*\]/;

/**
 * Strips simple spectator counterions and water of hydration from disconnected SMILES
 * without destroying multi-ligand inorganic coordination complexes (e.g. Sodium nitroprusside).
 */
export function stripSimpleCounterions(smiles: string): string {
  const trimmed = (smiles || '').trim();
  if (!trimmed.includes('.')) return trimmed;

  const parts = trimmed
    .split('.')
    .map((p) => p.trim())
    .filter(Boolean);
  const remaining = parts.filter((p) => !SIMPLE_SPECTATOR_ION_RE.test(p));

  if (remaining.length === 0) return trimmed;
  if (remaining.length === 1) return remaining[0];

  if (remaining.some((p) => COORDINATION_METAL_RE.test(p))) {
    return remaining.join('.');
  }

  return remaining.reduce((a, b) => (a.length >= b.length ? a : b));
}

/**
 * Returns the renderable SMILES string, either preserving counterions or stripping spectator ions.
 */
export function resolveRenderableSmiles(smiles: string, preserveCounterion = false): string {
  if (preserveCounterion) {
    return (smiles || '').trim();
  }
  return stripSimpleCounterions(smiles);
}

const DEFAULT_HIGHLIGHT_PALETTE = ['#2563eb', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];

function getHighlightPaintPriority(item: { isHovered?: boolean; roleType?: string }): number {
  if (item.isHovered) return 2;
  if (item.roleType === 'CORE') return 0;
  return 1;
}

/**
 * Merges active pharmacophores, highlightSmarts, active interactive regions,
 * and hovered pharmacophore/region into an ordered highlight list.
 * Paint order is sorted so CORE regions paint first, PD/PK/PRODRUG/TOXICITY
 * paint on top, and hovered items always paint last.
 */
export function mergeActiveAndHoveredHighlights({
  activePharmacophoresProp,
  highlightSmarts = null,
  hoveredPharmacophore = null,
  highlightColor = '#2563eb',
  interactiveRegions,
  activeRegionIds,
  hoveredRegionId = null,
}: MergeHighlightsInput): ResolvedHighlight[] {
  const list: ResolvedHighlight[] = [];

  if (activePharmacophoresProp && activePharmacophoresProp.length > 0) {
    activePharmacophoresProp
      .filter((item) => item && ((typeof item.smarts === 'string' && item.smarts.trim()) || item.name || item.label))
      .forEach((item, idx) => {
        list.push({
          smarts: item.smarts?.trim(),
          color: item.color || DEFAULT_HIGHLIGHT_PALETTE[idx % DEFAULT_HIGHLIGHT_PALETTE.length],
          name: item.name || item.label,
          id: item.id,
          preserveSmarts: item.preserveSmarts,
          roleType: item.roleType,
        });
      });
  }

  if (highlightSmarts && highlightSmarts.trim()) {
    const trimmed = highlightSmarts.trim();
    const alreadyPresent = list.some((item) => item.smarts === trimmed);
    if (!alreadyPresent) {
      list.push({ smarts: trimmed, color: highlightColor || '#2563eb' });
    }
  }

  if (interactiveRegions && interactiveRegions.length > 0) {
    const activeSet = new Set(activeRegionIds ?? []);
    interactiveRegions.forEach((region) => {
      if (!activeSet.has(region.id) || region.id === hoveredRegionId) return;
      const smarts = region.smarts.trim();
      if (!smarts) return;
      const alreadyPresent = list.some((item) => item.id && item.id === region.id);
      if (!alreadyPresent) {
        list.push({
          smarts,
          color: region.color,
          name: region.label,
          id: region.id,
          preserveSmarts: region.preserveSmarts,
          roleType: region.roleType,
        });
      }
    });

    if (hoveredRegionId) {
      const hoveredRegion = interactiveRegions.find((r) => r.id === hoveredRegionId);
      if (hoveredRegion && hoveredRegion.smarts.trim()) {
        const existingIdx = list.findIndex((item) => item.id === hoveredRegion.id);
        if (existingIdx !== -1) {
          list.splice(existingIdx, 1);
        }
        list.push({
          smarts: hoveredRegion.smarts.trim(),
          color: hoveredRegion.color,
          name: hoveredRegion.label,
          id: hoveredRegion.id,
          isHovered: true,
          preserveSmarts: hoveredRegion.preserveSmarts,
          roleType: hoveredRegion.roleType,
        });
      }
    }
  }

  if (hoveredPharmacophore) {
    const hSmarts = hoveredPharmacophore.smarts?.trim();
    const existingIdx = list.findIndex(
      (item) =>
        (hoveredPharmacophore.id && item.id === hoveredPharmacophore.id) ||
        (hSmarts && item.smarts === hSmarts)
    );
    const existing = existingIdx !== -1 ? list.splice(existingIdx, 1)[0] : undefined;
    list.push({
      smarts: hSmarts || existing?.smarts,
      color: existing?.color || highlightColor || '#60a5fa',
      name: hoveredPharmacophore.name || existing?.name,
      id: hoveredPharmacophore.id || existing?.id,
      isHovered: true,
      preserveSmarts: existing?.preserveSmarts,
      roleType: existing?.roleType,
    });
  }

  return list.sort((a, b) => getHighlightPaintPriority(a) - getHighlightPaintPriority(b));
}

/**
 * Resolves an RDKit SVG element class string (e.g. 'bond-3 atom-4 atom-5')
 * to its mapped interactive region ID using bondToRegion and atomToRegion maps.
 */
export function mapElementClassToRegionId(
  className: string,
  atomToRegion: Record<number, string>,
  bondToRegion: Record<number, string>
): string | null {
  if (!className || typeof className !== 'string') return null;

  const bondRegex = /\bbond-(\d+)\b/g;
  let match: RegExpExecArray | null;
  while ((match = bondRegex.exec(className)) !== null) {
    const bondIdx = Number(match[1]);
    if (Object.prototype.hasOwnProperty.call(bondToRegion, bondIdx)) {
      return bondToRegion[bondIdx];
    }
  }

  const atomRegex = /\batom-(\d+)\b/g;
  while ((match = atomRegex.exec(className)) !== null) {
    const atomIdx = Number(match[1]);
    if (Object.prototype.hasOwnProperty.call(atomToRegion, atomIdx)) {
      return atomToRegion[atomIdx];
    }
  }

  return null;
}

/**
 * Pure: the `atom-N` indices on a clicked SVG element (e.g.
 * `'bond-3 atom-4 atom-7'` -> `[4, 7]`; no `atom-` token -> `[]`).
 */
export function resolveClickAtoms(className: string): number[] {
  if (!className || typeof className !== 'string') return [];
  return Array.from(className.matchAll(/\batom-(\d+)\b/g)).map((m) => Number(m[1]));
}

/**
 * Picks the region owning an atom. When regions overlap, the smallest region
 * (fewest atoms) wins; ties keep the first-listed region.
 */
export function resolveClickedRegionId(
  atomIndex: number,
  regionAtomSets: Record<string, number[]>
): string | null {
  let bestId: string | null = null;
  let bestSize = Infinity;
  for (const [id, atoms] of Object.entries(regionAtomSets)) {
    if (!atoms.includes(atomIndex)) continue;
    if (atoms.length < bestSize) {
      bestId = id;
      bestSize = atoms.length;
    }
  }
  return bestId;
}

/**
 * Picks the region for a click on a bond. Prefers the smallest region that holds
 * both endpoints; failing that, the smallest holding either endpoint. Same
 * smallest-wins rule as `resolveClickedRegionId`, so bond and atom clicks agree.
 */
export function resolveClickedBondRegionId(
  endpointAtoms: number[],
  regionAtomSets: Record<string, number[]>
): string | null {
  if (endpointAtoms.length === 0) return null;
  const smallest = (matches: (atoms: number[]) => boolean): string | null => {
    let bestId: string | null = null;
    let bestSize = Infinity;
    for (const [id, atoms] of Object.entries(regionAtomSets)) {
      if (!matches(atoms)) continue;
      if (atoms.length < bestSize) {
        bestId = id;
        bestSize = atoms.length;
      }
    }
    return bestId;
  };
  return (
    smallest((atoms) => endpointAtoms.every((a) => atoms.includes(a))) ??
    smallest((atoms) => endpointAtoms.some((a) => atoms.includes(a)))
  );
}

/** Returns the nearest atom within `radius` of `point`, or null (no pixel-hunting). */
export function findNearestAtomWithinRadius(
  point: { x: number; y: number },
  positions: Record<number, { x: number; y: number }>,
  radius: number
): number | null {
  let best: number | null = null;
  let bestDist = Infinity;
  for (const [key, p] of Object.entries(positions)) {
    const d = Math.hypot(p.x - point.x, p.y - point.y);
    if (d <= radius && d < bestDist) {
      best = Number(key);
      bestDist = d;
    }
  }
  return best;
}

/** First and last coordinate pair of a simple RDKit SVG path `d` attribute. */
export function parsePathEndpoints(d: string): Array<{ x: number; y: number }> | null {
  const nums = (d.match(/-?\d+(?:\.\d+)?(?:e-?\d+)?/gi) || []).map(Number);
  if (nums.length < 4 || nums.some((n) => !Number.isFinite(n))) return null;
  return [
    { x: nums[0], y: nums[1] },
    { x: nums[nums.length - 2], y: nums[nums.length - 1] },
  ];
}

/**
 * Estimates atom positions (SVG user units) from the rendered RDKit SVG:
 * labelled atoms use their `.atom-N` element bbox center; other atoms are
 * located at the shared endpoint of their bond paths (class `bond-i atom-a atom-b`).
 * Also returns a bond-length estimate (median of distances between bonded atoms).
 */
function estimateAtomPositions(svgEl: SVGSVGElement): {
  positions: Record<number, { x: number; y: number }>;
  bondLength: number;
} {
  const positions: Record<number, { x: number; y: number }> = {};
  const endpoints: Record<number, Array<{ x: number; y: number }[]>> = {};
  const bonded: Array<[number, number]> = [];

  svgEl.querySelectorAll('[class*="atom-"]').forEach((el) => {
    const cls = el.getAttribute('class') || '';
    const atomIds = Array.from(cls.matchAll(/\batom-(\d+)\b/g)).map((m) => Number(m[1]));
    if (atomIds.length === 0) return;
    if (/\bbond-\d+\b/.test(cls)) {
      if (atomIds.length !== 2) return;
      const ends = parsePathEndpoints(el.getAttribute('d') || '');
      if (!ends) return;
      bonded.push([atomIds[0], atomIds[1]]);
      (endpoints[atomIds[0]] ||= []).push(ends);
      (endpoints[atomIds[1]] ||= []).push(ends);
    } else if (typeof (el as SVGGraphicsElement).getBBox === 'function') {
      try {
        const b = (el as SVGGraphicsElement).getBBox();
        if (b.width > 0 || b.height > 0) {
          positions[atomIds[0]] = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
        }
      } catch {
        // ignore unmeasurable label
      }
    }
  });

  // Unlabelled atoms: the point shared by all of the atom's bond paths.
  Object.keys(endpoints).forEach((key) => {
    const atom = Number(key);
    if (positions[atom]) return;
    const paths = endpoints[atom];
    const candidates = paths.flat();
    let best = candidates[0];
    if (paths.length > 1) {
      let bestScore = Infinity;
      candidates.forEach((c) => {
        let score = 0;
        paths.forEach((p) => {
          score += Math.min(Math.hypot(p[0].x - c.x, p[0].y - c.y), Math.hypot(p[1].x - c.x, p[1].y - c.y));
        });
        if (score < bestScore) {
          bestScore = score;
          best = c;
        }
      });
    } else {
      // Single path: RDKit draws from the first-listed atom to the second.
      const bond = bonded.find(([a, b]) => a === atom || b === atom);
      best = bond && bond[0] === atom ? paths[0][0] : paths[0][1];
    }
    positions[atom] = best;
  });

  const lengths = bonded
    .map(([a, b]) => (positions[a] && positions[b] ? Math.hypot(positions[a].x - positions[b].x, positions[a].y - positions[b].y) : 0))
    .filter((l) => l > 0)
    .sort((x, y) => x - y);
  const bondLength = lengths.length ? lengths[Math.floor(lengths.length / 2)] : 0;
  return { positions, bondLength };
}

function findSubstructMatchesForSmarts(
  rdkit: MainModule,
  mol: Mol,
  rawQuery: string
): Array<{ atoms?: number[]; bonds?: number[] }> {
  const query = (rawQuery || '').trim();
  if (!query) return [];

  const runSingleQuery = (smartsStr: string): Array<{ atoms?: number[]; bonds?: number[] }> => {
    let qmol: Mol | null = null;
    try {
      qmol = rdkit.get_qmol(smartsStr);
      if ((!qmol || !qmol.is_valid()) && smartsStr.includes(':')) {
        qmol?.delete();
        qmol = rdkit.get_qmol(smartsStr.replace(/:/g, '~'));
      }
      if (!qmol || !qmol.is_valid()) return [];

      let found: Array<{ atoms?: number[]; bonds?: number[] }> = [];
      if (typeof (mol as any).get_substruct_matches === 'function') {
        try {
          const multiStr = (mol as any).get_substruct_matches(qmol);
          const parsed = JSON.parse(multiStr || '[]');
          if (Array.isArray(parsed) && parsed.length > 0) {
            found = parsed.filter((m) => (m.atoms && m.atoms.length > 0) || (m.bonds && m.bonds.length > 0));
          }
        } catch {}
      }

      if (found.length === 0) {
        const singleStr = mol.get_substruct_match(qmol);
        const singleObj = JSON.parse(singleStr || '{}');
        if ((singleObj.atoms && singleObj.atoms.length > 0) || (singleObj.bonds && singleObj.bonds.length > 0)) {
          found = [singleObj];
        }
      }

      if (found.length === 0 && (smartsStr.includes('=') || smartsStr.includes(':'))) {
        let relaxedQmol: Mol | null = null;
        try {
          const relaxedSmarts = smartsStr.replace(/[:=]/g, '~');
          relaxedQmol = rdkit.get_qmol(relaxedSmarts);
          if (relaxedQmol && relaxedQmol.is_valid()) {
            const relaxedStr = mol.get_substruct_match(relaxedQmol);
            const relaxedObj = JSON.parse(relaxedStr || '{}');
            if ((relaxedObj.atoms && relaxedObj.atoms.length > 0) || (relaxedObj.bonds && relaxedObj.bonds.length > 0)) {
              found = [relaxedObj];
            }
          }
        } catch {} finally {
          relaxedQmol?.delete();
        }
      }

      return found;
    } catch {
      return [];
    } finally {
      try {
        qmol?.delete();
      } catch {}
    }
  };

  const direct = runSingleQuery(query);
  if (direct.length > 0) return direct;

  // Acyclic molecule fallback when ring-scaffold wildcard '[*;R]' finds 0 ring atoms
  if (query === '[*;R]') {
    return runSingleQuery('[*]');
  }

  return [];
}

/**
 * Resolves substructure matches for a moiety/pharmacophore.
 * When preserveSmarts is true and rawFallbackSmarts is non-empty, tries rawFallbackSmarts first
 * and falls back to correctedSmarts only if get_qmol fails or returns 0 matches.
 */
export function resolveSubstructMatchesForTarget(
  rdkit: MainModule,
  mol: Mol,
  labelOrId: string | undefined,
  rawSmartsInput: string | undefined,
  preserveSmarts = false
): Array<{ atoms?: number[]; bonds?: number[] }> {
  const rawFallbackSmarts = (rawSmartsInput || '').trim();
  const correctedSmarts = getCorrectedSmarts(labelOrId, rawFallbackSmarts).trim();

  const primarySmarts =
    preserveSmarts && rawFallbackSmarts
      ? rawFallbackSmarts
      : correctedSmarts || rawFallbackSmarts;
  const secondarySmarts =
    preserveSmarts && rawFallbackSmarts ? correctedSmarts : rawFallbackSmarts;

  if (!primarySmarts) return [];

  let matches = findSubstructMatchesForSmarts(rdkit, mol, primarySmarts);
  if (matches.length === 0 && secondarySmarts && secondarySmarts !== primarySmarts) {
    matches = findSubstructMatchesForSmarts(rdkit, mol, secondarySmarts);
  }
  return matches;
}

/**
 * Converts a hex color (#2563eb) to a normalized [r, g, b, a] array for RDKit highlights.
 * Default alpha of 0.35 creates a soft translucent pastel halo that preserves bond lines.
 */
function hexToRgba(hex: string, alpha = 0.35): [number, number, number, number] {
  let c = hex.replace('#', '').trim();
  if (c.length === 3) {
    c = c.split('').map((x) => x + x).join('');
  }
  const num = parseInt(c, 16);
  if (isNaN(num)) return [0.145, 0.388, 0.921, alpha];
  const r = ((num >> 16) & 255) / 255;
  const g = ((num >> 8) & 255) / 255;
  const b = (num & 255) / 255;
  return [r, g, b, alpha];
}

/**
 * Post-processes RDKit WASM SVG to achieve modern soft MedChem aesthetics:
 * - Rounded line caps & line joins for soft organic bond terminals
 * - Customizable soft bond strokes (from prop, CSS variable --structure-bond-stroke, or theme fallback)
 * - Removal of solid background rectangles for clean canvas transparency
 */
function postProcessSvg(rawSvg: string, theme: 'light' | 'dark' = 'light', bondStrokeColor?: string): string {
  if (!rawSvg) return '';
  let cleanSvg = rawSvg.replace(/^<\?xml[^>]*\?>/i, '').trim();

  // Strip XML comments
  cleanSvg = cleanSvg.replace(/<!--[\s\S]*?-->/g, '');

  // Remove all background rectangles to ensure 100% canvas transparency
  // RDKit MinimalLib only generates <rect> for the canvas background (fill: #ffffff, #00000000, etc.)
  cleanSvg = cleanSvg.replace(/<rect[\s\S]*?<\/rect>/gi, '');
  cleanSvg = cleanSvg.replace(/<rect[^>]*\/>/gi, '');

  // Inject rounded line-caps and rounded line-joins into paths and lines for soft organic joints
  cleanSvg = cleanSvg.replace(/<path\s/gi, '<path stroke-linecap="round" stroke-linejoin="round" ');
  cleanSvg = cleanSvg.replace(/<line\s/gi, '<line stroke-linecap="round" stroke-linejoin="round" ');

  // Sanitize inline style stroke-linecap and stroke-linejoin so inline butt/miter does not override presentation attributes
  cleanSvg = cleanSvg
    .replace(/stroke-linecap:\s*butt/gi, 'stroke-linecap:round')
    .replace(/stroke-linejoin:\s*miter/gi, 'stroke-linejoin:round');

  // Resolve bond stroke color:
  // 1. Direct prop passed (e.g. for live preview or explicit override)
  // 2. CSS custom property fallback var(--structure-bond-stroke, ...) so all SVGs dynamically update on theme/setting change without remounting
  const isDark = theme === 'dark' || (typeof document !== 'undefined' && document.documentElement.classList.contains('dark'));
  const fallbackColor = isDark ? '#e2e8f0' : '#475569';
  const resolvedStroke = bondStrokeColor?.trim() || `var(--structure-bond-stroke, ${fallbackColor})`;

  // Soften bond strokes: replace default RDKit strokes/fills while keeping heteroatom colors intact
  cleanSvg = cleanSvg
    .replace(/stroke:\s*(#000000(?![0-9a-fA-F])|#000\b|black|rgb\(0,\s*0,\s*0\)|#475569|#e2e8f0|#cbd5e1)/gi, `stroke: ${resolvedStroke}`)
    .replace(/stroke=['"]*(#000000(?![0-9a-fA-F])|#000\b|black|#475569|#e2e8f0|#cbd5e1)['"]*/gi, `stroke="${resolvedStroke}"`)
    .replace(/fill:\s*(#000000(?![0-9a-fA-F])|#000\b|black|rgb\(0,\s*0,\s*0\)|#475569|#e2e8f0|#cbd5e1)/gi, `fill: ${resolvedStroke}`)
    .replace(/fill=['"]*(#000000(?![0-9a-fA-F])|#000\b|black|#475569|#e2e8f0|#cbd5e1)['"]*/gi, `fill="${resolvedStroke}"`);

  return cleanSvg;
}

export const SmilesCanvas: React.FC<SmilesCanvasProps> = ({
  smiles,
  molBlock,
  fallbackImageUrl,
  cid,
  width = 280,
  height = 190,
  theme = 'light',
  bondStrokeColor,
  className = '',
  altText = 'Chemical Structure',
  activePharmacophores: activePharmacophoresProp,
  highlightSmarts = null,
  hoveredPharmacophore = null,
  highlightColor = '#2563eb',
  showToggleOption = false,
  preserveCounterion = false,
  interactiveRegions,
  activeRegionIds,
  hoveredRegionId = null,
  onRegionHover,
  onRegionClick,
  onAtomClick,
  onUnmatchedAtomClick,
  showRegionHotspots = false,
  showTargetBindings = false,
}) => {
  const [rdkit, setRdkit] = useState<MainModule | null>(() => {
    return typeof window !== 'undefined' && window.RDKit ? window.RDKit : null;
  });
  const [isWasmLoading, setIsWasmLoading] = useState<boolean>(!rdkit);
  const [svg, setSvg] = useState<string>('');
  const [hasError, setHasError] = useState<boolean>(false);
  const [regionMapping, setRegionMapping] = useState<{
    atomToRegion: Record<number, string>;
    bondToRegion: Record<number, string>;
    regionMatches: Record<string, { atoms: number[]; bonds: number[] }>;
  }>({ atomToRegion: {}, bondToRegion: {}, regionMatches: {} });
  const [isHoveringRegion, setIsHoveringRegion] = useState<boolean>(false);
  const [hotspots, setHotspots] = useState<
    Array<{ region: InteractiveRegion; leftPct: number; topPct: number }>
  >([]);

  const svgWrapperRef = useRef<HTMLDivElement | null>(null);
  const lastHoveredRegionRef = useRef<string | null>(null);

  const hasInteractiveRegions = Boolean(interactiveRegions && interactiveRegions.length > 0);

  const interactiveRegionsKey = useMemo(
    () => JSON.stringify(interactiveRegions ?? []),
    [interactiveRegions]
  );

  // Consolidate all active and hovered highlights (hovered always placed last so it renders on top)
  const activePharmacophores: ResolvedHighlight[] = useMemo(
    () =>
      mergeActiveAndHoveredHighlights({
        activePharmacophoresProp,
        highlightSmarts,
        hoveredPharmacophore,
        highlightColor,
        interactiveRegions,
        activeRegionIds,
        hoveredRegionId,
      }),
    [
      activePharmacophoresProp,
      highlightSmarts,
      hoveredPharmacophore,
      highlightColor,
      interactiveRegions,
      activeRegionIds,
      hoveredRegionId,
    ]
  );

  const ghostBondAnchors = useMemo<GhostBondAnchor[]>(() => {
    if (
      hotspots.length === 0 ||
      !(showTargetBindings || hoveredRegionId || (activeRegionIds && activeRegionIds.length > 0))
    ) {
      return [];
    }
    const activeSet = new Set(activeRegionIds ?? []);
    const hasFocusedRegion = Boolean(hoveredRegionId) || activeSet.size > 0;
    const rawAnchors = hotspots
      .filter(({ region }) => {
        if (!region.targetInteraction) return false;
        if (hasFocusedRegion) {
          return region.id === hoveredRegionId || activeSet.has(region.id);
        }
        return Boolean(showTargetBindings);
      })
      .map(({ region, leftPct, topPct }) => {
        const { x2Pct, y2Pct: rawY2 } = computeGhostBondAnchor(leftPct, topPct);
        // Avoid the top-right active pharmacophore badge ("Name" or "N groups")
        const y2Pct =
          activePharmacophores.length >= 1 && rawY2 <= 15 && x2Pct >= 58 ? 92 : rawY2;
        return {
          regionId: region.id,
          x1Pct: leftPct,
          y1Pct: topPct,
          x2Pct,
          y2Pct,
          type: region.targetInteraction!.type,
          partnerLabel: region.targetInteraction!.partnerLabel,
          ionizationState: region.targetInteraction!.ionizationState,
        };
      });

    // Stagger pills horizontally/vertically if two or more land in the same margin band close together
    return staggerGhostBondAnchors(rawAnchors);
  }, [hotspots, showTargetBindings, hoveredRegionId, activeRegionIds, activePharmacophores.length]);

  // Serialized key to avoid redundant useEffect executions when array reference changes but content does not
  const activePharmacophoresKey = useMemo(
    () => JSON.stringify(activePharmacophores),
    [activePharmacophores]
  );

  // 1. Asynchronously initialize the RDKit WASM module
  useEffect(() => {
    let isMounted = true;

    if (rdkit) {
      setIsWasmLoading(false);
      return;
    }

    setIsWasmLoading(true);
    getRDKitInstance()
      .then((instance) => {
        if (isMounted) {
          setRdkit(instance);
          setIsWasmLoading(false);
        }
      })
      .catch((err) => {
        console.error('[SmilesCanvas] Failed to initialize RDKit module:', err);
        if (isMounted) {
          setHasError(true);
          setIsWasmLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [rdkit]);

  // 2. Render molecule and perform simultaneous multi-color SMARTS substructure highlighting
  useEffect(() => {
    if (!rdkit || (!smiles && !molBlock)) {
      setSvg('');
      return;
    }

    let mol: Mol | null = null;

    try {
      // Prioritize 2D PubChem MOL block if available to preserve PubChem coordinates & orientation
      if (molBlock && molBlock.trim()) {
        try {
          mol = rdkit.get_mol(molBlock.trim());
          if (mol && mol.is_valid()) {
            const strippedMolBlock = mol.remove_hs(); // Strips explicit hydrogens to clean up the UI
            if (typeof (mol as any).remove_hs_in_place === 'function') {
              (mol as any).remove_hs_in_place();
            } else if (typeof strippedMolBlock === 'string' && strippedMolBlock.trim()) {
              mol.delete();
              mol = rdkit.get_mol(strippedMolBlock);
            }
          }
        } catch (molErr) {
          console.warn('[SmilesCanvas] Failed to parse molBlock, falling back to SMILES:', molErr);
          mol = null;
        }
      }

      // Fallback to clean SMILES if molBlock is missing or invalid
      if (!mol || !mol.is_valid()) {
        if (!smiles) {
          throw new Error('No valid molBlock or SMILES provided');
        }

        const cleanSmiles = resolveRenderableSmiles(smiles, preserveCounterion);

        if (!cleanSmiles) {
          throw new Error('Empty SMILES string');
        }

        // Parse base molecule from SMILES
        mol = rdkit.get_mol(cleanSmiles);
      }

      if (!mol || !mol.is_valid()) {
        throw new Error(`Invalid molecule representation (molBlock or SMILES)`);
      }

      let rawSvg = '';

      const atomColors: Record<number, number[]> = {};
      const bondColors: Record<number, number[]> = {};
      const allAtoms = new Set<number>();
      const allBonds = new Set<number>();

      // Composite Reducer: Iterate and merge highlights across all active groups
      activePharmacophores.forEach((pharma) => {
        if (!mol) return;
        const matches = resolveSubstructMatchesForTarget(
          rdkit,
          mol,
          pharma.name || pharma.id,
          pharma.smarts,
          pharma.preserveSmarts
        );

        if (matches.length > 0) {
          const rgba = hexToRgba(pharma.color || '#2563eb', pharma.isHovered ? 0.55 : 0.35);

          matches.forEach((matchObj) => {
            if (matchObj.atoms) {
              matchObj.atoms.forEach((idx: number) => {
                allAtoms.add(idx);
                atomColors[idx] = rgba;
              });
            }
            if (matchObj.bonds) {
              matchObj.bonds.forEach((idx: number) => {
                allBonds.add(idx);
                bondColors[idx] = rgba;
              });
            }
          });
        }
      });

      // Map interactive regions to atom and bond indices for direct SVG hover/click hit-testing
      const nextAtomToRegion: Record<number, string> = {};
      const nextBondToRegion: Record<number, string> = {};
      const nextRegionMatches: Record<string, { atoms: number[]; bonds: number[] }> = {};

      if (interactiveRegions && interactiveRegions.length > 0) {
        const orderedRegions = [...interactiveRegions].sort(
          (a, b) =>
            getHighlightPaintPriority({ roleType: a.roleType }) -
            getHighlightPaintPriority({ roleType: b.roleType })
        );
        orderedRegions.forEach((region) => {
          if (!mol) return;
          const matches = resolveSubstructMatchesForTarget(
            rdkit,
            mol,
            region.label || region.id,
            region.smarts,
            region.preserveSmarts
          );

          if (matches.length > 0) {
            const regionAtomSet = new Set<number>();
            const regionBondSet = new Set<number>();

            matches.forEach((matchObj) => {
              if (matchObj.atoms) {
                matchObj.atoms.forEach((idx: number) => {
                  regionAtomSet.add(idx);
                  nextAtomToRegion[idx] = region.id;
                });
              }
              if (matchObj.bonds) {
                matchObj.bonds.forEach((idx: number) => {
                  regionBondSet.add(idx);
                  nextBondToRegion[idx] = region.id;
                });
              }
            });

            if (regionAtomSet.size > 0 || regionBondSet.size > 0) {
              nextRegionMatches[region.id] = {
                atoms: Array.from(regionAtomSet),
                bonds: Array.from(regionBondSet),
              };
            }
          }
        });
      }

      setRegionMapping({
        atomToRegion: nextAtomToRegion,
        bondToRegion: nextBondToRegion,
        regionMatches: nextRegionMatches,
      });

      // Refined Soft Modern MedChem drawing configuration
      const details = {
        width,
        height,
        bondLineWidth: 1.30,
        multipleBondOffset: 0.24,
        padding: hasInteractiveRegions ? 0.14 : 0.05,
        clearBackground: true,
        scaleBondWidth: false,
        addAtomIndices: false,
        addBondIndices: false,
        additionalAtomLabelPadding: 0.15,
        highlightRadius: 0.32,
        atoms: Array.from(allAtoms),
        bonds: Array.from(allBonds),
        highlightAtomColors: atomColors,
        highlightBondColors: bondColors,
        backgroundColour: [0, 0, 0, 0], // Guarantees transparent backdrop
      };

      if (allAtoms.size > 0 || allBonds.size > 0) {
        rawSvg = mol.get_svg_with_highlights(JSON.stringify(details));
      } else {
        try {
          rawSvg = mol.get_svg_with_highlights(JSON.stringify(details));
        } catch {
          rawSvg = mol.get_svg(width, height);
        }
      }

      if (rawSvg) {
        const cleanSvg = postProcessSvg(rawSvg, theme, bondStrokeColor);
        setSvg(cleanSvg);
        setHasError(false);
      } else {
        setHasError(true);
      }
    } catch (err) {
      console.warn('[SmilesCanvas] Render error:', err);
      setHasError(true);
    } finally {
      // Memory Management: Manual deletion of base molecule WASM object
      mol?.delete();
    }
  }, [
    rdkit,
    smiles,
    molBlock,
    activePharmacophoresKey,
    interactiveRegionsKey,
    width,
    height,
    theme,
    bondStrokeColor,
    preserveCounterion,
  ]);

  // 3. Compute interactive hotspot centroids from rendered SVG elements (browser-only)
  useEffect(() => {
    if (
      typeof document === 'undefined' ||
      !showRegionHotspots ||
      !svg ||
      !interactiveRegions ||
      interactiveRegions.length === 0
    ) {
      setHotspots([]);
      return;
    }

    const wrapper = svgWrapperRef.current;
    const svgEl = wrapper?.querySelector('svg');
    if (!svgEl) {
      setHotspots([]);
      return;
    }

    let vbX = 0;
    let vbY = 0;
    let vbW = width;
    let vbH = height;

    const viewBoxAttr = svgEl.getAttribute('viewBox');
    if (viewBoxAttr) {
      const parts = viewBoxAttr
        .trim()
        .split(/[\s,]+/)
        .map(Number);
      if (parts.length === 4 && parts.every((n) => Number.isFinite(n)) && parts[2] > 0 && parts[3] > 0) {
        [vbX, vbY, vbW, vbH] = parts;
      }
    } else {
      const attrW = parseFloat(svgEl.getAttribute('width') || '');
      const attrH = parseFloat(svgEl.getAttribute('height') || '');
      if (Number.isFinite(attrW) && attrW > 0) vbW = attrW;
      if (Number.isFinite(attrH) && attrH > 0) vbH = attrH;
    }

    if (vbW <= 0 || vbH <= 0) {
      setHotspots([]);
      return;
    }

    const computed: Array<{ region: InteractiveRegion; leftPct: number; topPct: number }> = [];

    interactiveRegions.forEach((region) => {
      const matched = regionMapping.regionMatches[region.id];
      if (!matched) return;

      const selectors: string[] = [];
      matched.atoms.forEach((idx) => selectors.push(`.atom-${idx}`));
      matched.bonds.forEach((idx) => selectors.push(`.bond-${idx}`));
      if (selectors.length === 0) return;

      const elements = svgEl.querySelectorAll(selectors.join(','));
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;

      elements.forEach((el) => {
        if (typeof (el as SVGGraphicsElement).getBBox !== 'function') return;
        try {
          const bbox = (el as SVGGraphicsElement).getBBox();
          if (
            !Number.isFinite(bbox.x) ||
            !Number.isFinite(bbox.y) ||
            !Number.isFinite(bbox.width) ||
            !Number.isFinite(bbox.height)
          ) {
            return;
          }
          if (bbox.width === 0 && bbox.height === 0) return;
          minX = Math.min(minX, bbox.x);
          minY = Math.min(minY, bbox.y);
          maxX = Math.max(maxX, bbox.x + bbox.width);
          maxY = Math.max(maxY, bbox.y + bbox.height);
        } catch {
          // Ignore elements whose bounding box cannot be measured
        }
      });

      if (Number.isFinite(minX) && Number.isFinite(minY) && Number.isFinite(maxX) && Number.isFinite(maxY)) {
        const cx = (minX + maxX) / 2;
        const cy = (minY + maxY) / 2;
        const leftPct = Math.max(6, Math.min(94, ((cx - vbX) / vbW) * 100));
        const topPct = Math.max(6, Math.min(94, ((cy - vbY) / vbH) * 100));
        computed.push({ region, leftPct, topPct });
      }
    });

    setHotspots(computed);
  }, [showRegionHotspots, svg, interactiveRegions, regionMapping, width, height]);

  const resolveRegionFromEventTarget = useCallback(
    (target: EventTarget | null): string | null => {
      if (!hasInteractiveRegions || typeof Element === 'undefined') return null;
      const container = svgWrapperRef.current;
      let el: Element | null = target instanceof Element ? target : null;

      while (el && el !== container) {
        const dataRegionId = el.getAttribute?.('data-region-id');
        if (dataRegionId) return dataRegionId;

        const cls = el.getAttribute('class') || '';
        if (cls) {
          const regionId = mapElementClassToRegionId(
            cls,
            regionMapping.atomToRegion,
            regionMapping.bondToRegion
          );
          if (regionId) return regionId;
        }
        el = el.parentNode instanceof Element ? el.parentNode : null;
      }

      return null;
    },
    [hasInteractiveRegions, regionMapping]
  );

  const handleSvgMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!hasInteractiveRegions) return;
      const regionId = resolveRegionFromEventTarget(e.target);
      if (regionId !== lastHoveredRegionRef.current) {
        lastHoveredRegionRef.current = regionId;
        setIsHoveringRegion(Boolean(regionId));
        onRegionHover?.(regionId);
      }
    },
    [hasInteractiveRegions, resolveRegionFromEventTarget, onRegionHover]
  );

  const handleSvgMouseLeave = useCallback(() => {
    if (!hasInteractiveRegions) return;
    if (lastHoveredRegionRef.current !== null) {
      lastHoveredRegionRef.current = null;
      setIsHoveringRegion(false);
      onRegionHover?.(null);
    }
  }, [hasInteractiveRegions, onRegionHover]);

  const handleSvgClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!hasInteractiveRegions && !onUnmatchedAtomClick && !onAtomClick) return;
      const regionAtomSets: Record<string, number[]> = {};
      Object.entries(regionMapping.regionMatches).forEach(([id, m]) => {
        regionAtomSets[id] = m.atoms;
      });

      // 1. Direct hit on a tagged element (overlap-aware for plain atom elements).
      let regionId = resolveRegionFromEventTarget(e.target);
      if (regionId) {
        const cls = e.target instanceof Element ? e.target.getAttribute("class") || "" : "";
        if (cls && !/\bbond-\d+\b/.test(cls) && !(e.target as Element).getAttribute("data-region-id")) {
          const idx = Array.from(cls.matchAll(/\batom-(\d+)\b/g)).map((m) => Number(m[1]))[0];
          if (idx !== undefined) regionId = resolveClickedRegionId(idx, regionAtomSets) ?? regionId;
        }
        // A bond path carries its endpoint atoms (`bond-i atom-a atom-b`); resolve it with the same smallest-region rule.
        if (cls && /\bbond-\d+\b/.test(cls) && !(e.target as Element).getAttribute("data-region-id")) {
          const endpoints = Array.from(cls.matchAll(/\batom-(\d+)\b/g)).map((m) => Number(m[1]));
          if (endpoints.length) regionId = resolveClickedBondRegionId(endpoints, regionAtomSets) ?? regionId;
        }
        // Atom indices for onAtomClick: the clicked element's own atom-N tokens,
        // falling back to the nearest ancestor carrying them (e.g. a label child).
        let atomIndices = resolveClickAtoms(cls);
        if (atomIndices.length === 0 && e.target instanceof Element) {
          let el: Element | null =
            e.target.parentNode instanceof Element ? e.target.parentNode : null;
          const container = svgWrapperRef.current;
          while (el && el !== container) {
            atomIndices = resolveClickAtoms(el.getAttribute("class") || "");
            if (atomIndices.length > 0) break;
            el = el.parentNode instanceof Element ? el.parentNode : null;
          }
        }
        onRegionClick?.(regionId);
        onAtomClick?.({ atomIndices, regionId, isBond: !!cls && /\bbond-\d+\b/.test(cls) });
        return;
      }

      // 2. Nearest atom within one rendered bond length (near-misses still count).
      const svgEl = svgWrapperRef.current?.querySelector("svg");
      if (!svgEl || typeof svgEl.getScreenCTM !== "function") return;
      const ctm = svgEl.getScreenCTM();
      if (!ctm) return;
      const pt = svgEl.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const local = pt.matrixTransform(ctm.inverse());
      const { positions, bondLength } = estimateAtomPositions(svgEl);
      if (bondLength <= 0) return;
      const atom = findNearestAtomWithinRadius({ x: local.x, y: local.y }, positions, bondLength);
      if (atom === null) return;
      regionId = resolveClickedRegionId(atom, regionAtomSets);
      onAtomClick?.({ atomIndices: [atom], regionId });
      if (regionId) onRegionClick?.(regionId);
      else onUnmatchedAtomClick?.();
    },
    [hasInteractiveRegions, resolveRegionFromEventTarget, onRegionClick, onAtomClick, onUnmatchedAtomClick, regionMapping]
  );

  const effectiveFallbackUrl = useMemo(() => {
    if (
      typeof fallbackImageUrl === 'string' &&
      fallbackImageUrl.trim().length > 0 &&
      fallbackImageUrl !== 'undefined' &&
      fallbackImageUrl !== 'null'
    ) {
      return fallbackImageUrl.trim();
    }
    if (cid) {
      const num = Number(cid);
      if (!isNaN(num) && num > 0) {
        return `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${num}/PNG?image_size=large`;
      }
    }
    return undefined;
  }, [fallbackImageUrl, cid]);

  const [imgLoadError, setImgLoadError] = useState(false);

  useEffect(() => {
    setImgLoadError(false);
  }, [effectiveFallbackUrl]);

  const isValidFallback = Boolean(effectiveFallbackUrl);

  const showSvg = !!svg && !hasError;
  const isGenerating = isWasmLoading || (!showSvg && !hasError && Boolean(smiles || molBlock));
  const showFallback = (!showSvg || hasError) && !isGenerating && isValidFallback && !imgLoadError;

  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-lg overflow-hidden border shadow-2xs max-w-full transition-all ${
        activePharmacophores.length > 0
          ? 'border-blue-400/80 shadow-blue-500/15 shadow-md ring-1 ring-blue-400/30'
          : 'border-slate-200 dark:border-slate-800'
      } ${className}`}
      style={{
        minWidth: width ? Math.min(width, 120) : 120,
        minHeight: height ? Math.min(height, 100) : 100,
      }}
    >
      {activePharmacophores.length === 1 && (
        <div
          className="absolute top-1.5 right-1.5 text-white text-[10px] font-medium px-2 py-0.5 rounded-md shadow-xs z-10 pointer-events-none flex items-center gap-1.5 backdrop-blur-xs transition-all animate-in fade-in duration-150"
          style={{ backgroundColor: activePharmacophores[0].color || '#2563eb' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-pulse" />
          <span className="truncate max-w-[170px] font-sans font-semibold">
            {activePharmacophores[0].name || `SMARTS: ${activePharmacophores[0].smarts}`}
          </span>
        </div>
      )}
      {activePharmacophores.length > 1 && (
        <div className="absolute top-1 right-1 bg-slate-900/85 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 rounded-full shadow-sm z-10 flex items-center gap-1.5 pointer-events-none">
          <span className="font-semibold">{activePharmacophores.length} groups</span>
          <div className="flex items-center -space-x-1">
            {activePharmacophores.slice(0, 4).map((h, i) => (
              <span
                key={i}
                className="w-2 h-2 rounded-full border border-white"
                style={{ backgroundColor: h.color }}
              />
            ))}
          </div>
        </div>
      )}

      {/* WASM Initializing or SVG Generating State (Loading Skeleton) */}
      {isGenerating && (
        <div className="flex flex-col items-center justify-center gap-2 p-4 text-slate-400 animate-pulse w-full h-full">
          <div className="w-5 h-5 border-2 border-blue-500/30 border-t-blue-600 rounded-full animate-spin" />
          <span className="text-[11px] font-medium tracking-tight">
            {isWasmLoading ? 'Initializing Chem Engine...' : 'Rendering structure...'}
          </span>
        </div>
      )}

      {/* Render Trusted RDKit WASM SVG with Accessibility attributes & dynamic CSS styling preserved */}
      {!isGenerating && showSvg && (
        <div
          className="w-full h-full flex items-center justify-center select-none"
        >
          <div
            ref={svgWrapperRef}
            role="img"
            aria-label={smiles ? `${altText}: ${smiles}` : altText}
            onMouseMove={hasInteractiveRegions ? handleSvgMouseMove : undefined}
            onMouseLeave={hasInteractiveRegions ? handleSvgMouseLeave : undefined}
            onClick={hasInteractiveRegions || onUnmatchedAtomClick || onAtomClick ? handleSvgClick : undefined}
            className={`relative inline-flex items-center justify-center max-w-full max-h-full [&_svg]:block [&_svg]:max-w-full [&_svg]:max-h-full [&_svg]:w-auto [&_svg]:h-auto ${
              isHoveringRegion ? 'cursor-pointer' : ''
            }`}
          >
            <div
              className="contents"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
            {ghostBondAnchors.length > 0 && (
              <>
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full z-10 overflow-visible"
                >
                  {ghostBondAnchors.map((anchor) => {
                    const strokeColor = TARGET_INTERACTION_COLORS[anchor.type];
                    return (
                      <g key={anchor.regionId}>
                        <line
                          x1={anchor.x1Pct}
                          y1={anchor.y1Pct}
                          x2={anchor.x2Pct}
                          y2={anchor.y2Pct}
                          stroke={strokeColor}
                          strokeWidth={0.9}
                          strokeDasharray="2.2 1.6"
                          strokeOpacity={0.78}
                          strokeLinecap="round"
                        />
                        <circle
                          cx={anchor.x2Pct}
                          cy={anchor.y2Pct}
                          r={1.1}
                          fill={strokeColor}
                          fillOpacity={0.78}
                        />
                      </g>
                    );
                  })}
                </svg>
                {ghostBondAnchors.map((anchor) => {
                  const accentColor = TARGET_INTERACTION_COLORS[anchor.type];
                  return (
                    <div
                      key={`ghost-pill-${anchor.regionId}`}
                      style={{
                        left: `${anchor.x2Pct}%`,
                        top: `${anchor.y2Pct}%`,
                        transform: getGhostPillTransform(anchor.x2Pct, anchor.y2Pct),
                        borderColor: accentColor,
                      }}
                      className="pointer-events-none absolute z-20 max-w-[135px] truncate whitespace-nowrap rounded-full border bg-white/90 px-1.5 py-0.5 text-[9.5px] font-semibold leading-tight text-slate-800 shadow-xs backdrop-blur-[2px] dark:bg-slate-900/90 dark:text-slate-100"
                    >
                      {anchor.partnerLabel}
                    </div>
                  );
                })}
              </>
            )}
            {showRegionHotspots &&
              hotspots.map(({ region, leftPct, topPct }) => {
                const isActive =
                  hoveredRegionId === region.id ||
                  (Array.isArray(activeRegionIds) && activeRegionIds.includes(region.id));
                return (
                  <button
                    key={region.id}
                    type="button"
                    data-region-id={region.id}
                    title={region.hint || region.label}
                    aria-label={region.label}
                    onMouseEnter={() => {
                      if (lastHoveredRegionRef.current !== region.id) {
                        lastHoveredRegionRef.current = region.id;
                        setIsHoveringRegion(true);
                        onRegionHover?.(region.id);
                      }
                    }}
                    onMouseLeave={() => {
                      if (lastHoveredRegionRef.current === region.id) {
                        lastHoveredRegionRef.current = null;
                        setIsHoveringRegion(false);
                        onRegionHover?.(null);
                      }
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRegionClick?.(region.id);
                      onAtomClick?.({ atomIndices: [], regionId: region.id });
                    }}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      backgroundColor: region.color,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 w-3.5 h-3.5 rounded-full border-2 border-white shadow-md transition-transform focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 ${
                      isActive ? 'scale-125 ring-2 ring-white/80' : 'hover:scale-125'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: region.color }}
                      className="absolute inset-0 rounded-full animate-ping opacity-45 pointer-events-none"
                    />
                  </button>
                );
              })}
          </div>
        </div>
      )}

      {/* Fallback Image strictly validated and guarded against load errors */}
      {!isGenerating && showFallback && effectiveFallbackUrl && (
        <img
          src={effectiveFallbackUrl}
          alt={altText}
          width={width}
          height={height}
          loading="lazy"
          onError={() => setImgLoadError(true)}
          className="rounded-lg aspect-square object-contain bg-white dark:bg-slate-900 p-2 max-w-full transition-all"
        />
      )}

      {/* Fallback Placeholder when both fail */}
      {!isGenerating && !showSvg && !showFallback && (
        <div className="flex flex-col items-center justify-center p-4 text-slate-400 text-xs w-full h-full">
          <span>Structure unavailable</span>
        </div>
      )}
    </div>
  );
};

export default SmilesCanvas;
