import React from 'react';
import { Layers } from 'lucide-react';
import { TherapeuticCategory } from '../types/flashcard';

interface CategoryFilterBarProps {
  categories: TherapeuticCategory[];
  selectedCategory: string;
  categoryCounts: Record<string, number>;
  onSelectCategory: (category: string) => void;
}

export const CategoryFilterBar: React.FC<CategoryFilterBarProps> = ({
  categories,
  selectedCategory,
  categoryCounts,
  onSelectCategory
}) => {
  const allCount = categoryCounts['All'] || 0;

  return (
    <div className="w-full max-w-4xl mx-auto mb-6">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
        {/* All Categories Option */}
        <button
          onClick={() => onSelectCategory('All')}
          className={`shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
            selectedCategory === 'All'
              ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
              : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-700/80 hover:text-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>All Categories</span>
          <span
            className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
              selectedCategory === 'All'
                ? 'bg-indigo-800 text-indigo-100'
                : 'bg-slate-900 text-slate-400'
            }`}
          >
            {allCount}
          </span>
        </button>

        {/* Individual Category Tabs */}
        {categories.map((cat) => {
          const count = categoryCounts[cat] || 0;
          const isSelected = selectedCategory === cat;

          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
                  : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-700/80 hover:text-white'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  isSelected
                    ? 'bg-indigo-800 text-indigo-100'
                    : 'bg-slate-900 text-slate-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
