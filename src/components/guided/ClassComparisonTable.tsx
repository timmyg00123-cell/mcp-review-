import React, { useMemo, useState } from 'react';
import { Eye, EyeOff, HelpCircle, X } from 'lucide-react';
import type {
  ClassComparisonTableData,
  ComparisonTableCell,
  ComparisonTableColumn,
} from '../../types/guidedLesson';

export interface ClassComparisonTableProps {
  data: ClassComparisonTableData;
  selectedLinkedId?: string | null;
  onRowSelect?: (linkedId: string) => void;
  defaultQuizMode?: boolean;
  compact?: boolean;
}

/**
 * Determines whether a table cell should be masked in Exam Quiz Mode.
 */
export function isExamQuizCell(
  column: ComparisonTableColumn,
  cell?: ComparisonTableCell
): boolean {
  if (!cell) return false;
  return (
    column.emphasis === 'exam' ||
    cell.tone === 'exam' ||
    cell.tone === 'warning' ||
    cell.tone === 'negative' ||
    Boolean(cell.structureReason)
  );
}

const getCellToneClasses = (tone?: ComparisonTableCell['tone']): string => {
  switch (tone) {
    case 'exam':
      return 'font-bold text-rose-700 dark:text-rose-300';
    case 'warning':
      return 'font-semibold text-amber-700 dark:text-amber-300';
    case 'negative':
      return 'font-semibold text-rose-600 dark:text-rose-400';
    case 'positive':
      return 'font-semibold text-emerald-700 dark:text-emerald-300';
    default:
      return 'text-slate-700 dark:text-slate-200';
  }
};

export const ClassComparisonTable: React.FC<ClassComparisonTableProps> = ({
  data,
  selectedLinkedId = null,
  onRowSelect,
  defaultQuizMode = false,
  compact = false,
}) => {
  const [isQuizMode, setIsQuizMode] = useState<boolean>(defaultQuizMode);
  const [revealedKeys, setRevealedKeys] = useState<Set<string>>(() => new Set());
  const [activeWhyKey, setActiveWhyKey] = useState<string | null>(null);

  const quizCellKeys = useMemo(() => {
    const keys: string[] = [];
    for (const row of data.rows) {
      for (const col of data.columns) {
        const cell = row.cells[col.key];
        if (isExamQuizCell(col, cell)) {
          keys.push(`${row.id}:${col.key}`);
        }
      }
    }
    return keys;
  }, [data.rows, data.columns]);

  const totalQuizCells = quizCellKeys.length;
  const revealedCount = useMemo(
    () => quizCellKeys.filter((k) => revealedKeys.has(k)).length,
    [quizCellKeys, revealedKeys]
  );
  const allRevealed = totalQuizCells > 0 && revealedCount >= totalQuizCells;

  const activeWhyInfo = useMemo(() => {
    if (!activeWhyKey) return null;
    for (const row of data.rows) {
      for (const col of data.columns) {
        const cellKey = `${row.id}:${col.key}`;
        if (cellKey === activeWhyKey) {
          const cell = row.cells[col.key];
          if (cell?.structureReason) {
            return {
              drugName: row.drugName,
              columnLabel: col.label,
              value: cell.value,
              structureReason: cell.structureReason,
            };
          }
        }
      }
    }
    return null;
  }, [activeWhyKey, data.rows, data.columns]);

  const handleToggleQuizMode = () => {
    setIsQuizMode((prev) => {
      const next = !prev;
      setRevealedKeys(new Set());
      setActiveWhyKey(null);
      return next;
    });
  };

  const handleRevealCell = (cellKey: string) => {
    setRevealedKeys((prev) => {
      const next = new Set(prev);
      next.add(cellKey);
      return next;
    });
  };

  const handleRevealOrHideAll = () => {
    if (allRevealed) {
      setRevealedKeys(new Set());
      setActiveWhyKey(null);
    } else {
      setRevealedKeys(new Set(quizCellKeys));
    }
  };

  const handleToggleWhy = (cellKey: string) => {
    setActiveWhyKey((prev) => (prev === cellKey ? null : cellKey));
  };

  const headerCellPad = compact ? 'px-3 py-2' : 'px-3.5 py-2.5';
  const bodyCellPad = compact ? 'px-3 py-2' : 'px-3.5 py-2.5';

  return (
    <div className="space-y-2.5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          {data.title && (
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {data.title}
            </h4>
          )}
          {data.caption && (
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              {data.caption}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isQuizMode && totalQuizCells > 0 && (
            <>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                {revealedCount} / {totalQuizCells} revealed
              </span>
              <button
                type="button"
                onClick={handleRevealOrHideAll}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {allRevealed ? 'Hide All' : 'Reveal All'}
              </button>
            </>
          )}

          {totalQuizCells > 0 && (
            <button
              type="button"
              onClick={handleToggleQuizMode}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                isQuizMode
                  ? 'border-indigo-500 bg-indigo-600 text-white hover:bg-indigo-700 dark:border-indigo-400 dark:bg-indigo-500 dark:hover:bg-indigo-600'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-indigo-500/60 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-300'
              }`}
            >
              {isQuizMode ? (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>Exit Quiz Mode</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>Quiz Exam Cells</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Responsive Horizontal-Scroll Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/40">
        <table className="w-full min-w-[520px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/90 dark:border-slate-800 dark:bg-slate-900/80">
              <th
                scope="col"
                className={`${headerCellPad} font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300`}
              >
                Drug
              </th>
              {data.columns.map((col) => {
                const isExamCol = col.emphasis === 'exam';
                return (
                  <th
                    key={col.key}
                    scope="col"
                    className={`${headerCellPad} font-bold uppercase tracking-wider ${
                      isExamCol
                        ? 'bg-emerald-50/90 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <span>{col.label}</span>
                    {col.unit && (
                      <span className="ml-1 font-normal normal-case opacity-75">
                        ({col.unit})
                      </span>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
            {data.rows.map((row) => {
              const isInteractive = Boolean(row.linkedId && onRowSelect);
              const isSelected = Boolean(row.linkedId && selectedLinkedId === row.linkedId);

              return (
                <tr
                  key={row.id}
                  onClick={
                    isInteractive && row.linkedId
                      ? () => onRowSelect?.(row.linkedId as string)
                      : undefined
                  }
                  className={`transition-colors ${
                    isInteractive ? 'cursor-pointer' : ''
                  } ${
                    isSelected
                      ? 'bg-indigo-50/80 dark:bg-indigo-950/40'
                      : isInteractive
                      ? 'hover:bg-slate-50/90 dark:hover:bg-slate-900/60'
                      : ''
                  }`}
                >
                  {/* Drug Name Column */}
                  <td
                    className={`${bodyCellPad} align-top font-semibold text-slate-900 dark:text-slate-100 ${
                      isSelected ? 'border-l-2 border-l-indigo-500 dark:border-l-indigo-400' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span>{row.drugName}</span>
                      {row.isPrototype && (
                        <span className="rounded-full bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                          Prototype
                        </span>
                      )}
                    </div>
                    {row.tradeName && (
                      <div className="mt-0.5 text-[11px] font-normal text-slate-500 dark:text-slate-400">
                        {row.tradeName}
                      </div>
                    )}
                  </td>

                  {/* Data Columns */}
                  {data.columns.map((col) => {
                    const cell = row.cells[col.key];
                    const cellKey = `${row.id}:${col.key}`;
                    const isExamCol = col.emphasis === 'exam';
                    const isMasked =
                      isQuizMode && isExamQuizCell(col, cell) && !revealedKeys.has(cellKey);
                    const isWhyActive = activeWhyKey === cellKey;

                    return (
                      <td
                        key={col.key}
                        className={`${bodyCellPad} align-top ${
                          isExamCol
                            ? isSelected
                              ? 'bg-emerald-100/40 dark:bg-emerald-950/30'
                              : 'bg-emerald-50/45 dark:bg-emerald-950/20'
                            : ''
                        }`}
                      >
                        {!cell ? (
                          <span className="text-slate-400 dark:text-slate-600">—</span>
                        ) : isMasked ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRevealCell(cellKey);
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 transition-colors hover:border-indigo-300 hover:bg-indigo-100 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
                          >
                            <Eye className="h-3 w-3" />
                            <span>Reveal</span>
                          </button>
                        ) : (
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className={getCellToneClasses(cell.tone)}>{cell.value}</span>
                            {cell.structureReason && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleWhy(cellKey);
                                }}
                                aria-expanded={isWhyActive}
                                className={`inline-flex items-center gap-0.5 rounded-full border px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
                                  isWhyActive
                                    ? 'border-emerald-500 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500'
                                    : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-emerald-500/60 dark:hover:text-emerald-300'
                                }`}
                              >
                                <HelpCircle className="h-2.5 w-2.5" />
                                <span>Why?</span>
                              </button>
                            )}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Structure-Reason Callout Strip (rendered outside overflow-x-auto to avoid clipping) */}
      {activeWhyInfo && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
          <div>
            <span className="font-bold">
              {activeWhyInfo.drugName} · {activeWhyInfo.columnLabel} ({activeWhyInfo.value}):{' '}
            </span>
            <span>{activeWhyInfo.structureReason}</span>
          </div>
          <button
            type="button"
            onClick={() => setActiveWhyKey(null)}
            aria-label="Close structure explanation"
            className="shrink-0 rounded-md p-0.5 text-emerald-700 transition-colors hover:bg-emerald-200/60 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
