import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Download,
  Eye,
  EyeOff,
  FileText,
  Filter,
  Layers,
  Printer,
  X,
} from 'lucide-react';
import {
  FINAL_EXAM_SLIDE_METADATA,
  getDefaultFinalExamModule,
  type FinalExamSlideMeta,
} from '../data/finalExamReviewModule';
import type { ChemicalStructure, ReviewModule, ReviewPage } from '../types/reviewModule';
import {
  extractStructureLeakTokens,
  METABOLITE_AND_COMPARATOR_MASK_TOKENS,
} from '../utils/finalExamDrillBuilder';
import { SmilesCanvas } from './SmilesCanvas';

export type CheatSheetGrouping = 'slide' | 'class';
export type CheatSheetFilter = 'all' | 'prototypes' | 'prodrugs';

export interface FinalExamCheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CheatSheetCardItem {
  key: string;
  structure: ChemicalStructure;
  slideNumbers: number[];
  documentLabel: string;
  drugClass: string;
  isPrototype: boolean;
  isProdrug: boolean;
  displayName: string;
  tradeName?: string;
  chemicalClass: string;
  moa: string;
  pearl: string;
}

interface CheatSheetGroup {
  id: string;
  title: string;
  subtitle?: string;
  items: CheatSheetCardItem[];
}

interface AppendixEntry {
  slideNumber: number;
  category: string;
  title: string;
  pearl: string;
}

const BLIND_NAME_MASK = '________________';

const DRUG_CLASS_ORDER = [
  'Respiratory',
  'Diuretics',
  'Sympatholytics',
  'Vasodilators',
  'RAAS Modifiers',
  'Antihyperlipidemics',
  'Antiplatelets',
  'Anticoagulants',
  'Antiarrhythmics',
  'Heart Failure',
  'Endocrine',
] as const;

const CATEGORY_TO_DRUG_CLASS: Record<string, string> = {
  'Respiratory Drugs': 'Respiratory',
  Diuretics: 'Diuretics',
  Sympatholytics: 'Sympatholytics',
  'Vasodilators & CCBs': 'Vasodilators',
  'RAAS Modifiers': 'RAAS Modifiers',
  Antihyperlipidemics: 'Antihyperlipidemics',
  Antiplatelets: 'Antiplatelets',
  Anticoagulants: 'Anticoagulants',
  Antiarrhythmics: 'Antiarrhythmics',
  'Heart Failure': 'Heart Failure',
  'Endocrine Structures': 'Endocrine',
};

const EXTRA_MASK_SYNONYMS = [
  ...METABOLITE_AND_COMPARATOR_MASK_TOKENS,
  'Prednisolone',
  'Cortisol',
  'Cortisone',
  '17-BMP',
  'EXP3174',
  'Diacetolol',
  'Dronedarone',
  'Prasugrel',
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function baseDrugName(value: string): string {
  return value.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
}

function mapCategoryToDrugClass(category: string): string {
  return CATEGORY_TO_DRUG_CLASS[category] ?? category;
}

function getCorePrototypeSet(): Set<string> {
  const slide1 = FINAL_EXAM_SLIDE_METADATA.find((m) => m.slideNumber === 1);
  return new Set((slide1?.prototypeNames ?? []).map((name) => name.trim().toLowerCase()));
}

function isPrototypeStructure(
  structure: ChemicalStructure,
  slideMeta: FinalExamSlideMeta | undefined,
  corePrototypes: Set<string>
): boolean {
  if (/prototype/i.test(structure.document_label || '')) {
    return true;
  }
  const candidates = [structure.name, structure.genericName]
    .filter((v): v is string => Boolean(v && v.trim()))
    .map(baseDrugName);

  for (const candidate of candidates) {
    if (corePrototypes.has(candidate)) {
      return true;
    }
    if (slideMeta?.prototypeNames.some((p) => p.trim().toLowerCase() === candidate)) {
      return true;
    }
  }
  return false;
}

function isProdrugStructure(structure: ChemicalStructure): boolean {
  const state = (structure.drug_state || '').trim();
  if (/^prodrug\b/i.test(state) || /^pro-hormone\b/i.test(state)) {
    return true;
  }
  if (!state && /^prodrug\b/i.test((structure.pkPdHighlights?.bioactivation || '').trim())) {
    return true;
  }
  return false;
}

function collectPageStructures(page: ReviewPage): ChemicalStructure[] {
  const seen = new Set<string>();
  const collected: ChemicalStructure[] = [];

  const pushList = (list?: ChemicalStructure[]) => {
    if (!list) return;
    for (const s of list) {
      if (!s?.id || seen.has(s.id)) continue;
      seen.add(s.id);
      collected.push(s);
    }
  };

  for (const section of page.sections) {
    pushList(section.local_structures);
    pushList(section.structures);
  }

  if (collected.length === 0) {
    for (const section of page.sections) {
      for (const question of section.questions) {
        pushList(question.structuresDisplayed);
      }
    }
  }

  return collected;
}

function collectAllMaskTokens(module: ReviewModule): string[] {
  const tokens = new Set<string>(EXTRA_MASK_SYNONYMS);
  for (const page of module.pages) {
    for (const struct of collectPageStructures(page)) {
      for (const token of extractStructureLeakTokens(struct)) {
        tokens.add(token);
      }
    }
  }
  return Array.from(tokens).sort((a, b) => b.length - a.length);
}

function maskDrugText(text: string, maskTokens: string[]): string {
  if (!text) return '';
  let masked = text;
  for (const token of maskTokens) {
    const escaped = escapeRegex(token);
    try {
      const rx = new RegExp(`\\b${escaped}\\b`, 'gi');
      masked = masked.replace(rx, BLIND_NAME_MASK);
    } catch {
      masked = masked.replaceAll(token, BLIND_NAME_MASK);
    }
  }
  return masked
    .replace(new RegExp(`${BLIND_NAME_MASK}\\s*\\(${BLIND_NAME_MASK}\\)`, 'g'), BLIND_NAME_MASK)
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function truncateText(text: string, maxLength: number): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) return cleaned;
  const slice = cleaned.slice(0, maxLength - 1);
  const lastSpace = slice.lastIndexOf(' ');
  return `${lastSpace > 40 ? slice.slice(0, lastSpace) : slice}…`;
}

function formatPearl(structure: ChemicalStructure): string {
  const sar = (structure.sarNotes || structure.sar_rationale || '').trim();
  const pk = (
    structure.pkPdHighlights?.bioactivation ||
    structure.pkPdHighlights?.halfLife ||
    structure.pkPdHighlights?.elimination ||
    ''
  ).trim();

  if (sar && pk && !sar.toLowerCase().includes(pk.toLowerCase().slice(0, 18))) {
    return truncateText(`${sar} PK: ${pk}`, 230);
  }
  return truncateText(sar || pk || structure.majorToxicityOrLimitation || '—', 230);
}

function formatMoa(structure: ChemicalStructure): string {
  const raw =
    structure.moa_summary ||
    structure.moa ||
    structure.target ||
    structure.pharmacologicalClass ||
    '—';
  return truncateText(raw, 170);
}

function cleanSlideLabel(label: string | undefined, hideDrugNames: boolean): string {
  const raw = (label || '').trim();
  if (!raw) return 'Structure';
  if (!hideDrugNames) return raw;
  return raw.replace(/\s*\(Prototype\)\s*/i, '').trim() || 'Structure';
}

function matchesCheatSheetFilter(
  item: Pick<CheatSheetCardItem, 'isPrototype' | 'isProdrug'>,
  filter: CheatSheetFilter
): boolean {
  if (filter === 'prototypes') return item.isPrototype;
  if (filter === 'prodrugs') return item.isProdrug;
  return true;
}

function buildCardItem(params: {
  structure: ChemicalStructure;
  slideNumber: number;
  slideMeta: FinalExamSlideMeta | undefined;
  corePrototypes: Set<string>;
  hideDrugNames: boolean;
  maskTokens: string[];
}): CheatSheetCardItem {
  const { structure, slideNumber, slideMeta, corePrototypes, hideDrugNames, maskTokens } = params;
  const isPrototype = isPrototypeStructure(structure, slideMeta, corePrototypes);
  const isProdrug = isProdrugStructure(structure);
  const drugClass = mapCategoryToDrugClass(slideMeta?.category ?? 'Other');
  const brand = structure.tradeName || structure.brandNames?.[0];

  const rawChemClass = structure.chemicalClass || structure.pharmacologicalClass || '—';
  const rawMoa = formatMoa(structure);
  const rawPearl = formatPearl(structure);

  const maybeMask = (value: string) =>
    hideDrugNames ? maskDrugText(value, maskTokens) : value;

  return {
    key: `s${slideNumber}-${structure.id}`,
    structure,
    slideNumbers: [slideNumber],
    documentLabel: cleanSlideLabel(
      hideDrugNames ? structure.document_label || 'Structure' : structure.document_label || structure.id,
      hideDrugNames
    ),
    drugClass,
    isPrototype,
    isProdrug,
    displayName: hideDrugNames ? BLIND_NAME_MASK : structure.name,
    tradeName: hideDrugNames ? undefined : brand,
    chemicalClass: maybeMask(rawChemClass),
    moa: maybeMask(rawMoa),
    pearl: maybeMask(rawPearl),
  };
}

interface BuiltCheatSheetData {
  groups: CheatSheetGroup[];
  totalItems: number;
  appendix: AppendixEntry[];
  corePrototypeList: string[];
}

function buildCheatSheetData(opts: {
  grouping: CheatSheetGrouping;
  filter: CheatSheetFilter;
  hideDrugNames: boolean;
}): BuiltCheatSheetData {
  const module = getDefaultFinalExamModule();
  const corePrototypes = getCorePrototypeSet();
  const maskTokens = opts.hideDrugNames ? collectAllMaskTokens(module) : [];
  const metaBySlide = new Map(FINAL_EXAM_SLIDE_METADATA.map((m) => [m.slideNumber, m]));

  const slidePages = module.pages
    .filter((p) => p.pageNumber >= 2)
    .sort((a, b) => a.pageNumber - b.pageNumber);

  const groups: CheatSheetGroup[] = [];
  const includedSlides = new Set<number>();

  if (opts.grouping === 'slide') {
    for (const page of slidePages) {
      const meta = metaBySlide.get(page.pageNumber);
      const rawStructures = collectPageStructures(page);
      const items = rawStructures
        .map((structure) =>
          buildCardItem({
            structure,
            slideNumber: page.pageNumber,
            slideMeta: meta,
            corePrototypes,
            hideDrugNames: opts.hideDrugNames,
            maskTokens,
          })
        )
        .filter((item) => matchesCheatSheetFilter(item, opts.filter));

      if (items.length === 0) continue;
      includedSlides.add(page.pageNumber);

      const rawTitle = page.title || meta?.category || `Slide ${page.pageNumber}`;
      const rawSubtitle = page.subtitle || meta?.category || '';
      const titleText = opts.hideDrugNames ? maskDrugText(rawTitle, maskTokens) : rawTitle;
      const subtitleText = opts.hideDrugNames ? maskDrugText(rawSubtitle, maskTokens) : rawSubtitle;

      groups.push({
        id: `slide-${page.pageNumber}`,
        title: `Slide ${page.pageNumber}: ${titleText}`,
        subtitle: subtitleText,
        items,
      });
    }
  } else {
    const classBuckets = new Map<string, Map<string, CheatSheetCardItem>>();
    for (const cls of DRUG_CLASS_ORDER) {
      classBuckets.set(cls, new Map());
    }

    for (const page of slidePages) {
      const meta = metaBySlide.get(page.pageNumber);
      const rawStructures = collectPageStructures(page);

      for (const structure of rawStructures) {
        const item = buildCardItem({
          structure,
          slideNumber: page.pageNumber,
          slideMeta: meta,
          corePrototypes,
          hideDrugNames: opts.hideDrugNames,
          maskTokens,
        });

        if (!matchesCheatSheetFilter(item, opts.filter)) continue;
        includedSlides.add(page.pageNumber);

        let bucket = classBuckets.get(item.drugClass);
        if (!bucket) {
          bucket = new Map();
          classBuckets.set(item.drugClass, bucket);
        }

        const existing = bucket.get(structure.id);
        if (existing) {
          if (!existing.slideNumbers.includes(page.pageNumber)) {
            existing.slideNumbers.push(page.pageNumber);
          }
          existing.isPrototype = existing.isPrototype || item.isPrototype;
          existing.isProdrug = existing.isProdrug || item.isProdrug;
        } else {
          bucket.set(structure.id, { ...item, key: `${item.drugClass}-${structure.id}` });
        }
      }
    }

    for (const [cls, bucket] of classBuckets.entries()) {
      if (bucket.size === 0) continue;
      const items = Array.from(bucket.values());
      groups.push({
        id: `class-${cls.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        title: cls,
        subtitle: `${items.length} structure${items.length === 1 ? '' : 's'}`,
        items,
      });
    }
  }

  const appendix: AppendixEntry[] = [];
  if (!opts.hideDrugNames) {
    for (const page of slidePages) {
      if (!includedSlides.has(page.pageNumber)) continue;
      const meta = metaBySlide.get(page.pageNumber);
      const questions = page.sections.flatMap((s) => s.questions);
      const keyQuestions = questions.filter(
        (q) =>
          q.type === 'sub-statements' ||
          q.type === 'ranking' ||
          q.type === 'matching'
      );
      const sourceQuestions = keyQuestions.length > 0 ? keyQuestions : questions.slice(0, 1);
      const seenPearls = new Set<string>();
      for (const q of sourceQuestions) {
        const pearl = (q.highYieldPearl || '').trim();
        if (!pearl || seenPearls.has(pearl)) continue;
        seenPearls.add(pearl);
        appendix.push({
          slideNumber: page.pageNumber,
          category: mapCategoryToDrugClass(meta?.category ?? ''),
          title: q.title || q.questionNumberLabel || `Slide ${page.pageNumber} Key`,
          pearl,
        });
      }
    }
  }

  const totalItems = groups.reduce((sum, g) => sum + g.items.length, 0);
  const corePrototypeList = opts.hideDrugNames
    ? []
    : (FINAL_EXAM_SLIDE_METADATA.find((m) => m.slideNumber === 1)?.prototypeNames ?? []);

  return { groups, totalItems, appendix, corePrototypeList };
}

/**
 * Generates clean Markdown for the Final Exam Cheat-Sheet, supporting
 * grouping by PDF Slide (2..39) or Drug Class, filtering, and blind worksheet masking.
 */
export function buildCheatSheetMarkdown(opts: {
  grouping: CheatSheetGrouping;
  filter: CheatSheetFilter;
  hideDrugNames: boolean;
}): string {
  const data = buildCheatSheetData(opts);
  const lines: string[] = [];

  const filterLabel =
    opts.filter === 'prototypes'
      ? 'Prototypes Only'
      : opts.filter === 'prodrugs'
      ? 'Prodrugs Only'
      : 'All Structures';
  const groupingLabel = opts.grouping === 'slide' ? 'By PDF Slide (2–39)' : 'By Drug Class';

  lines.push('# Prototypes & Chemical Structures — Final Exam Cheat-Sheet');
  lines.push('');
  lines.push(
    `**Grouping:** ${groupingLabel} | **Filter:** ${filterLabel} | **Mode:** ${
      opts.hideDrugNames ? 'Printable Blind Worksheet (Drug Names Hidden)' : 'Full Study Key'
    } | **Count:** ${data.totalItems} structures`
  );
  lines.push('');

  if (!opts.hideDrugNames && data.corePrototypeList.length > 0 && opts.filter !== 'prodrugs') {
    lines.push(`**12 Core Prototypes (Slide 1 Index):** ${data.corePrototypeList.join(', ')}`);
    lines.push('');
  }

  for (const group of data.groups) {
    lines.push(`## ${group.title}`);
    if (group.subtitle) {
      lines.push(`*${group.subtitle}*`);
    }
    lines.push('');

    for (const item of group.items) {
      const tags: string[] = [];
      if (item.isPrototype) tags.push('Prototype');
      if (item.isProdrug) tags.push('Prodrug');
      const tagSuffix = tags.length > 0 ? ` [${tags.join(' · ')}]` : '';
      const slideRef =
        opts.grouping === 'slide'
          ? item.documentLabel
          : `Slide${item.slideNumbers.length > 1 ? 's' : ''} ${item.slideNumbers.join(', ')}`;
      const namePart = item.tradeName ? `${item.displayName} (${item.tradeName})` : item.displayName;

      lines.push(`- **${namePart}** (*${slideRef}*)${tagSuffix}`);
      lines.push(`  - **Chemical Class:** ${item.chemicalClass}`);
      lines.push(`  - **MOA:** ${item.moa}`);
      lines.push(`  - **SAR / PK Pearl:** ${item.pearl}`);
    }
    lines.push('');
  }

  if (opts.hideDrugNames) {
    lines.push('---');
    lines.push('*Compare & Contrast / Prototype Answer Key omitted in Printable Blind Worksheet mode.*');
  } else if (data.appendix.length > 0) {
    lines.push('---');
    lines.push('## Condensed Compare & Contrast / Checklist Key');
    lines.push('');
    for (const entry of data.appendix) {
      lines.push(`- **Slide ${entry.slideNumber} (${entry.category}) — ${entry.title}:** ${entry.pearl}`);
    }
  }

  return lines.join('\n').trim() + '\n';
}

export const FinalExamCheatSheetModal: React.FC<FinalExamCheatSheetModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [grouping, setGrouping] = useState<CheatSheetGrouping>('slide');
  const [filter, setFilter] = useState<CheatSheetFilter>('all');
  const [hideDrugNames, setHideDrugNames] = useState<boolean>(false);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Clean up print body class on afterprint, modal close, or unmount
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const clearPrintClass = () => {
      document.body.classList.remove('printing-final-cheatsheet');
    };
    if (!isOpen) {
      clearPrintClass();
    }
    window.addEventListener('afterprint', clearPrintClass);
    return () => {
      window.removeEventListener('afterprint', clearPrintClass);
      clearPrintClass();
    };
  }, [isOpen]);

  const data = useMemo(
    () => buildCheatSheetData({ grouping, filter, hideDrugNames }),
    [grouping, filter, hideDrugNames]
  );

  if (!isOpen) return null;

  const handleDownloadMarkdown = () => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const markdown = buildCheatSheetMarkdown({ grouping, filter, hideDrugNames });
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `final-exam-cheat-sheet-${grouping}-${filter}${hideDrugNames ? '-blind' : ''}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    document.body.classList.add('printing-final-cheatsheet');
    window.requestAnimationFrame(() => {
      window.print();
    });
  };

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="final-exam-cheatsheet-title"
      onClick={onClose}
      className="print-modal-backdrop fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="print-modal-shell bg-white dark:bg-slate-900 rounded-2xl w-full max-w-6xl max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
      >
        {/* Interactive Modal Header & Controls (hidden during print) */}
        <div className="print-hide px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/90 space-y-3 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h2
                  id="final-exam-cheatsheet-title"
                  className="text-lg font-bold text-slate-900 dark:text-slate-100 truncate"
                >
                  Final Exam Printable Cheat-Sheet
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Prototypes &amp; Chemical Structures (Slides 2–39) — Print-ready PDF or Markdown export
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close cheat-sheet modal"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              {/* Grouping Toggle */}
              <div
                className="inline-flex items-center rounded-lg bg-slate-200/80 dark:bg-slate-800 p-0.5"
                role="group"
                aria-label="Group structures by"
              >
                <span className="px-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" />
                  Group:
                </span>
                {(['slide', 'class'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setGrouping(mode)}
                    aria-pressed={grouping === mode}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      grouping === mode
                        ? 'bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {mode === 'slide' ? 'PDF Slide (2–39)' : 'Drug Class'}
                  </button>
                ))}
              </div>

              {/* Filter Toggle */}
              <div
                className="inline-flex items-center rounded-lg bg-slate-200/80 dark:bg-slate-800 p-0.5"
                role="group"
                aria-label="Filter structures"
              >
                <span className="px-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5" />
                  Filter:
                </span>
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'prototypes', label: 'Prototypes' },
                    { id: 'prodrugs', label: 'Prodrugs' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilter(opt.id)}
                    aria-pressed={filter === opt.id}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      filter === opt.id
                        ? 'bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Blind Worksheet Toggle */}
              <button
                type="button"
                onClick={() => setHideDrugNames((prev) => !prev)}
                aria-pressed={hideDrugNames}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  hideDrugNames
                    ? 'bg-amber-100 dark:bg-amber-950/60 border-amber-400 dark:border-amber-700 text-amber-900 dark:text-amber-200'
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {hideDrugNames ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                Hide Drug Names (Printable Blind Worksheet)
              </button>
            </div>

            {/* Export Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadMarkdown}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download .md
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print / Save PDF
              </button>
            </div>
          </div>
        </div>

        {/* Printable Sheet Content */}
        <div className="print-scroll-body flex-1 overflow-y-auto p-5 bg-slate-50 dark:bg-slate-950">
          <div className="print-sheet-root space-y-6">
            {/* Sheet Title Header */}
            <div className="border-b border-slate-300 dark:border-slate-700 pb-3 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  Prototypes &amp; Chemical Structures —{' '}
                  {hideDrugNames ? 'Printable Blind Worksheet' : 'Final Exam Cheat-Sheet'}
                </h1>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {data.totalItems} structure{data.totalItems === 1 ? '' : 's'} ·{' '}
                  {grouping === 'slide' ? 'Grouped by PDF Slide' : 'Grouped by Drug Class'} ·{' '}
                  {filter === 'all' ? 'All' : filter === 'prototypes' ? 'Prototypes' : 'Prodrugs'}
                </span>
              </div>

              {!hideDrugNames && data.corePrototypeList.length > 0 && filter !== 'prodrugs' && (
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  <span className="font-semibold">12 Core Prototypes:</span>{' '}
                  {data.corePrototypeList.join(' · ')}
                </p>
              )}
              {hideDrugNames && (
                <p className="text-xs italic text-amber-800 dark:text-amber-300">
                  Blind Worksheet Mode: Drug names and answer key are masked. Identify each structure&apos;s
                  generic/brand name, pharmacophore, and SAR below.
                </p>
              )}
            </div>

            {/* Grouped Structure Cards */}
            {data.groups.map((group) => (
              <section key={group.id} className="print-group space-y-2.5">
                <div className="print-group-title flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-1">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {group.title}
                  </h3>
                  {group.subtitle && (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {group.subtitle}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {group.items.map((item) => {
                    const s = item.structure;
                    const smiles = s.canonicalSmiles || s.canonical_smiles || s.smiles;
                    const slideTag =
                      grouping === 'slide'
                        ? item.documentLabel
                        : `Slide${item.slideNumbers.length > 1 ? 's' : ''} ${item.slideNumbers.join(', ')}`;

                    return (
                      <article
                        key={item.key}
                        className="print-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 flex flex-col gap-2 shadow-xs"
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="w-[140px] h-[100px] shrink-0 rounded-lg border border-slate-200 dark:border-slate-700 bg-white flex items-center justify-center overflow-hidden">
                            <SmilesCanvas
                              smiles={smiles}
                              molBlock={s.pubchemMolBlock}
                              width={140}
                              height={100}
                              theme="light"
                              bondStrokeColor="#1e293b"
                              altText={hideDrugNames ? 'Blinded chemical structure' : s.name}
                            />
                          </div>

                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-1">
                              <span className="print-pill text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                {slideTag}
                              </span>
                              {item.isPrototype && (
                                <span className="print-pill text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-200">
                                  Prototype
                                </span>
                              )}
                              {item.isProdrug && (
                                <span className="print-pill text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200">
                                  Prodrug
                                </span>
                              )}
                            </div>

                            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug break-words">
                              {item.displayName}
                              {item.tradeName && (
                                <span className="font-normal text-xs text-slate-500 dark:text-slate-400">
                                  {' '}
                                  ({item.tradeName})
                                </span>
                              )}
                            </h4>

                            <p className="text-[11px] font-semibold text-blue-700 dark:text-blue-300 leading-tight">
                              {item.chemicalClass}
                            </p>
                          </div>
                        </div>

                        <div className="text-[11px] text-slate-700 dark:text-slate-300 space-y-1 border-t border-slate-100 dark:border-slate-800 pt-1.5">
                          <p className="leading-snug">
                            <span className="font-semibold text-slate-900 dark:text-slate-100">
                              MOA:
                            </span>{' '}
                            {item.moa}
                          </p>
                          <p className="leading-snug text-slate-600 dark:text-slate-400">
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              SAR / PK:
                            </span>{' '}
                            {item.pearl}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}

            {/* Condensed Compare & Contrast / Checklist Key Appendix */}
            {!hideDrugNames && data.appendix.length > 0 && (
              <section className="print-group pt-3 border-t-2 border-slate-300 dark:border-slate-700 space-y-2">
                <h3 className="print-group-title text-sm font-bold text-slate-900 dark:text-slate-100">
                  Condensed Compare &amp; Contrast / Checklist Key Appendix
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {data.appendix.map((entry, idx) => (
                    <div
                      key={`${entry.slideNumber}-${idx}`}
                      className="print-card rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-[11px] leading-snug"
                    >
                      <span className="font-bold text-slate-900 dark:text-slate-100">
                        Slide {entry.slideNumber} ({entry.category}) — {entry.title}:
                      </span>{' '}
                      <span className="text-slate-700 dark:text-slate-300">{entry.pearl}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {hideDrugNames && (
              <section className="print-card rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-3 text-xs italic text-slate-600 dark:text-slate-400">
                Compare &amp; Contrast / Prototype Answer Key omitted in Printable Blind Worksheet mode.
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document !== 'undefined' && document.body) {
    return createPortal(modalContent, document.body);
  }
  return modalContent;
};

export default FinalExamCheatSheetModal;
