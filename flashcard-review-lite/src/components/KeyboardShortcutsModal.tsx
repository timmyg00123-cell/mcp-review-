import React from 'react';
import { X, Keyboard } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { key: 'Space / Enter', desc: 'Flip the current flashcard to view monograph' },
  { key: '1', desc: 'Mark "Again" (Need review: re-queues card in deck)' },
  { key: '2', desc: 'Mark "Good" (Mastered: removes card from current queue)' },
  { key: '← / →', desc: 'Navigate to previous / next card in queue' },
  { key: 'B', desc: 'Toggle Quiz-by-Brand mode (Brand vs Generic prompt)' },
  { key: 'S', desc: 'Shuffle the remaining queue' },
  { key: '/', desc: 'Focus the brand / generic drug search bar' },
  { key: 'N', desc: 'Toggle the collapsible 7-item Deck Navigator rail' },
  { key: '?', desc: 'Toggle this keyboard shortcuts dialog' },
  { key: 'Esc', desc: 'Close dialogs and overlays' },
];

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2 text-indigo-400">
            <Keyboard className="w-5 h-5" />
            <h3 className="text-lg font-bold text-white">Keyboard Shortcuts</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close shortcuts modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shortcuts List */}
        <div className="mt-4 space-y-2.5">
          {SHORTCUTS.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between py-1.5 px-2 rounded-lg bg-slate-850 hover:bg-slate-800/60 transition-colors"
            >
              <span className="text-xs text-slate-300 font-medium">{item.desc}</span>
              <kbd className="px-2.5 py-1 text-xs font-mono font-semibold text-indigo-200 bg-slate-800 border border-slate-700 rounded shadow-sm">
                {item.key}
              </kbd>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 text-center">
          <button
            onClick={onClose}
            className="w-full py-2 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-colors"
          >
            Got It (Esc)
          </button>
        </div>
      </div>
    </div>
  );
};
