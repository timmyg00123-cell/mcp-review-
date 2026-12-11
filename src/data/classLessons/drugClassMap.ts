import type { ChemicalStructure } from '../../types/reviewModule';
import type { ClassMeta } from '../../types/classLesson';
import { normalizeDrugKey } from './drugKey';

const CLASS_DRUGS: Record<string, string[]> = {
  cardiac_glycosides: ['digoxin'],
  catecholamine_inotropes: ['dobutamine', 'dopamine'],
  beta_blockers: ['metoprolol', 'carvedilol'],
  arbs: ['losartan', 'valsartan'],
  neprilysin_inhibitors: ['sacubitril'],
  ace_inhibitors: ['captopril', 'lisinopril', 'fosinopril'],
  if_channel_blockers: ['ivabradine'],
  pde3_inhibitors: ['milrinone'],
  sgc_stimulators: ['vericiguat'],
};

export const DRUG_CLASS_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(CLASS_DRUGS).flatMap(([classId, drugs]) =>
    drugs.map(d => [normalizeDrugKey(d), classId] as const),
  ),
);

const CLASS_TITLES: Record<string, string> = {
  cardiac_glycosides: 'Cardiac Glycosides',
  catecholamine_inotropes: 'Catecholamine Inotropes',
  beta_blockers: 'β-Adrenergic Blockers',
  arbs: 'Angiotensin Receptor Blockers (ARBs)',
  neprilysin_inhibitors: 'Neprilysin Inhibitors',
  ace_inhibitors: 'ACE Inhibitors',
  if_channel_blockers: 'If Channel Blockers',
  pde3_inhibitors: 'PDE3 Inhibitors',
  sgc_stimulators: 'sGC Stimulators',
};

export const CLASS_META: Record<string, ClassMeta> = Object.fromEntries(
  Object.entries(CLASS_TITLES).map(([classId, title]) => [classId, { classId, title }]),
);

function lookup(text: string | undefined): string | undefined {
  if (!text) return undefined;
  const key = normalizeDrugKey(text);
  return key && Object.prototype.hasOwnProperty.call(DRUG_CLASS_MAP, key) ? DRUG_CLASS_MAP[key] : undefined;
}

export function resolveClassId(
  struct: Pick<ChemicalStructure, 'name' | 'genericName' | 'tradeName' | 'brandNames'>,
): string | undefined {
  const fromGeneric = lookup(struct.genericName);
  if (fromGeneric) return fromGeneric;
  const fromName = lookup(struct.name);
  if (fromName) return fromName;
  for (const m of (struct.name || '').matchAll(/\(([^)]*)\)/g)) {
    const hit = lookup(m[1]);
    if (hit) return hit;
  }
  for (const b of [struct.tradeName, ...(struct.brandNames ?? [])]) {
    const hit = lookup(b);
    if (hit) return hit;
  }
  return undefined;
}
