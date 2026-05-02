'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, Trash2, Play } from 'lucide-react';
import MovieCard from '@/components/MovieCard';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('watchlist') || '[]');
    setWatchlist(saved);
    setMounted(true);
  }, []);

  const removeFromWatchlist = (id: number) => {
    const updated = watchlist.filter((m) => m.id !== id);
    localStorage.setItem('watchlist', JSON.stringify(updated));
    setWatchlist(updated);
  };

  if (!mounted) return null;

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="flex items-center gap-4 mb-12">
        <div className="bg-brand/10 p-3 rounded-2xl">
          <Bookmark size={32} className="text-brand" fill="currentColor" />
        </div>
        <div>
          <h1 className="text-4xl font-black text-white tracking-tight uppercase">My Watchlist</h1>
          <p className="text-text-muted">Movies you want to watch later</p>
        </div>
      </div>

      {watchlist.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <AnimatePresence>
            {watchlist.map((movie) => (
              <motion.div
                key={movie.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative group"
              >
                <MovieCard movie={movie} />
                <button
                  onClick={() => removeFromWatchlist(movie.id)}
                  className="absolute top-2 right-2 p-2 bg-black/60 backdrop-blur-md rounded-xl text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brand"
                  title="Remove from Watchlist"
                >
                  <Trash2 size={16} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-32 glass-dark rounded-[40px] border border-white/5 text-center">
          <div className="bg-white/5 p-6 rounded-full mb-6">
            <Bookmark size={48} className="text-text-muted opacity-20" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Your watchlist is empty</h2>
          <p className="text-text-muted mb-8 max-w-md">
            Save movies you're interested in so you can easily find them later.
          </p>
          <Link href="/explore">
            <Button size="lg" className="gap-2">
              <Play size={18} fill="currentColor" />
              Start Exploring
            </Button>
          </Link>
        </div>
      )}
    </main>
  );
}
