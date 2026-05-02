'use client';

import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const sortOptions = [
  { label: 'Most Popular', value: 'popularity.desc' },
  { label: 'Newest First', value: 'primary_release_date.desc' },
  { label: 'Oldest First', value: 'primary_release_date.asc' },
  { label: 'Top Rated', value: 'vote_average.desc' },
];

const years = [
  'All Time',
  '2025', '2024', '2023', '2022', '2021', '2020',
  '2010s', '2000s', '90s', '80s'
];

interface FilterBarProps {
  onSearch: (query: string) => void;
  onSortChange: (sort: string) => void;
  onYearChange: (year: string) => void;
  currentSort: string;
  currentYear: string;
}

export default function FilterBar({ 
  onSearch, 
  onSortChange, 
  onYearChange,
  currentSort,
  currentYear
}: FilterBarProps) {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isYearOpen, setIsYearOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full bg-white/5 p-2 rounded-2xl backdrop-blur-md border border-white/10">
      {/* SEARCH INPUT */}
      <div className="relative w-full md:flex-1 group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-brand transition-colors" size={18} />
        <input
          type="text"
          placeholder="Search within filters..."
          className="w-full bg-white/5 border border-white/5 rounded-xl py-2.5 pl-12 pr-4 text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand/50 focus:bg-white/10 transition-all"
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-2 w-full md:w-auto">
        {/* SORT DROPDOWN */}
        <div className="relative flex-1 md:flex-none">
          <button
            onClick={() => { setIsSortOpen(!isSortOpen); setIsYearOpen(false); }}
            className="w-full flex items-center justify-between gap-3 bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors border border-white/5"
          >
            <span className="text-text-muted mr-1">Sort:</span>
            <span>{sortOptions.find(o => o.value === currentSort)?.label || 'Popular'}</span>
            <ChevronDown size={16} className={isSortOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
          </button>

          <AnimatePresence>
            {isSortOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full right-0 mt-2 w-48 bg-bg-card border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden"
              >
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => { onSortChange(option.value); setIsSortOpen(false); }}
                    className={`w-full text-left px-4 py-3 text-sm hover:bg-white/5 transition-colors ${currentSort === option.value ? 'text-brand bg-brand/5' : 'text-white'}`}
                  >
                    {option.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* YEAR DROPDOWN */}
        <div className="relative flex-1 md:flex-none">
          <button
            onClick={() => { setIsYearOpen(!isYearOpen); setIsSortOpen(false); }}
            className="w-full flex items-center justify-between gap-3 bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors border border-white/5"
          >
            <span className="text-text-muted mr-1">Year:</span>
            <span>{currentYear || 'All Time'}</span>
            <ChevronDown size={16} className={isYearOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
          </button>

          <AnimatePresence>
            {isYearOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full right-0 mt-2 w-32 bg-bg-card border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden max-h-64 overflow-y-auto"
              >
                {years.map((year) => (
                  <button
                    key={year}
                    onClick={() => { onYearChange(year === 'All Time' ? '' : year); setIsYearOpen(false); }}
                    className={`w-full text-left px-4 py-3 text-sm hover:bg-white/5 transition-colors ${currentYear === (year === 'All Time' ? '' : year) ? 'text-brand bg-brand/5' : 'text-white'}`}
                  >
                    {year}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
