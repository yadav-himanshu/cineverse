'use client';

import { useState, useEffect, useRef } from 'react';
import { Search as SearchIcon, X, Play, Star } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
    else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query || query.length < 2) {
      setResults([]);
      return;
    }

    const search = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/movies/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data.results?.slice(0, 5) || []);
      } catch (error) {
        console.error('Search error:', error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(search, 300);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-text-muted hover:text-white hover:bg-white/10 transition-all text-sm group"
      >
        <SearchIcon size={16} className="group-hover:text-brand transition-colors" />
        <span className="hidden md:inline">Search...</span>
        <kbd className="hidden md:inline-flex h-5 items-center gap-1 rounded border border-white/20 bg-white/5 px-1.5 font-mono text-[10px] font-medium text-text-muted">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="relative w-full max-w-2xl bg-bg-card border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-white/5 flex items-center gap-4">
                <SearchIcon className="text-brand" size={24} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search movies, actors, directors..."
                  className="flex-1 bg-transparent border-none outline-none text-xl text-white placeholder:text-text-muted"
                />
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors text-text-muted hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-2">
                {loading && (
                  <div className="p-8 text-center text-text-muted animate-pulse">
                    Searching...
                  </div>
                )}

                {!loading && query.length >= 2 && results.length === 0 && (
                  <div className="p-8 text-center text-text-muted">
                    No results found for "{query}"
                  </div>
                )}

                {results.map((movie) => (
                  <Link
                    key={movie.id}
                    href={`/movie/${movie.id}`}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-all group"
                  >
                    <div className="relative w-12 aspect-[2/3] rounded-lg overflow-hidden bg-white/5">
                      {movie.poster_url ? (
                        <Image src={movie.poster_url} alt={movie.title} fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center"><Play size={16} /></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-white group-hover:text-brand transition-colors">{movie.title}</h4>
                      <div className="flex items-center gap-3 mt-1 text-xs text-text-muted">
                        <span className="flex items-center gap-1">
                          <Star size={12} fill="#fbbf24" className="text-[#fbbf24]" />
                          {movie.vote_average?.toFixed(1)}
                        </span>
                        <span>{movie.release_date?.split('-')[0]}</span>
                      </div>
                    </div>
                  </Link>
                ))}

                {query.length >= 2 && (
                   <button 
                    onClick={() => {
                      router.push(`/?q=${encodeURIComponent(query)}`);
                      setIsOpen(false);
                    }}
                    className="w-full text-center py-4 text-sm font-bold text-brand hover:bg-brand/5 rounded-2xl transition-colors mt-2"
                   >
                     View all results
                   </button>
                )}
              </div>

              <div className="p-4 bg-white/5 border-t border-white/5 flex items-center justify-between text-[10px] uppercase tracking-widest font-bold text-text-muted">
                <div className="flex gap-4">
                  <span><kbd className="bg-white/10 px-1 rounded">ESC</kbd> to close</span>
                  <span><kbd className="bg-white/10 px-1 rounded">↵</kbd> to select</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>Powered by</span>
                  <span className="text-white">TMDB</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
