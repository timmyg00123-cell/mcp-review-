import React from 'react';
import { RotateCcw, CheckCircle2, ListFilter } from 'lucide-react';

interface SessionProgressBarProps {
  totalCards: number;
  masteredCount: number;
  remainingCount: number;
  currentQueueIndex: number;
  onResetSession: () => void;
}

export const SessionProgressBar: React.FC<SessionProgressBarProps> = ({
  totalCards,
  masteredCount,
  remainingCount,
  currentQueueIndex,
  onResetSession
}) => {
  const percentMastered =
    totalCards > 0 ? Math.min(100, Math.round((masteredCount / totalCards) * 100)) : 0;

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-900/80 border border-slate-800 rounded-xl p-3 md:p-4 mb-4 shadow-lg backdrop-blur-sm">
      <div className="flex items-center justify-between gap-3 text-xs mb-2">
        <div className="flex items-center gap-2 font-medium">
          <span className="flex items-center gap-1 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Mastered: {masteredCount} / {totalCards} ({percentMastered}%)</span>
          </span>
          <span className="text-slate-600">|</span>
          <span className="flex items-center gap-1 text-indigo-400">
            <ListFilter className="w-3.5 h-3.5" />
            <span>
              Queue: {remainingCount > 0 ? currentQueueIndex + 1 : 0} of {remainingCount}
            </span>
          </span>
        </div>

        <button
          onClick={() => {
            if (window.confirm('Reset mastery progress for this session?')) {
              onResetSession();
            }
          }}
          className="flex items-center gap-1 text-slate-400 hover:text-slate-200 text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 transition-colors"
          title="Reset deck mastery"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Progress Track */}
      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
        <div
          className="bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400 h-2 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percentMastered}%` }}
        />
      </div>
    </div>
  );
};
