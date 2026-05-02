'use client';

import { useState, useEffect } from 'react';
import MovieRow from './MovieRow';

export default function WatchlistRow() {
  const [watchlist, setWatchlist] = useState<any[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('watchlist') || '[]');
    setWatchlist(stored);
  }, []);

  if (watchlist.length === 0) return null;

  return (
    <div className="mb-8">
      <MovieRow 
        title="My Watchlist" 
        movies={watchlist} 
        className="animate-in fade-in slide-in-from-bottom-4 duration-1000"
      />
    </div>
  );
}
