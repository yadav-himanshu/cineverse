'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, Calendar, Play, DollarSign, Bookmark, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import MovieRow from '@/components/MovieRow';
import Link from 'next/link';

interface MovieContentProps {
  movie: any;
}

export default function MovieContent({ movie }: MovieContentProps) {
  const [isWatchlisted, setIsWatchlisted] = useState(false);

  useEffect(() => {
    const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    setIsWatchlisted(watchlist.some((m: any) => m.id === movie.id));
  }, [movie.id]);

  const toggleWatchlist = () => {
    const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    if (isWatchlisted) {
      const updated = watchlist.filter((m: any) => m.id !== movie.id);
      localStorage.setItem('watchlist', JSON.stringify(updated));
      setIsWatchlisted(false);
    } else {
      watchlist.push({
        id: movie.id,
        title: movie.title,
        poster_url: movie.poster_url,
        release_date: movie.release_date,
        vote_average: movie.rating
      });
      localStorage.setItem('watchlist', JSON.stringify(watchlist));
      setIsWatchlisted(true);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <main className="pb-20">
      {/* HERO SECTION */}
      <section className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          {movie.backdrop_url ? (
            <img
              src={movie.backdrop_url}
              alt={movie.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-bg-card" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/20 to-transparent" />
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 md:px-8 flex flex-col justify-end pb-12 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row gap-8 items-end md:items-center"
          >
            <div className="hidden md:block w-64 flex-shrink-0 shadow-2xl rounded-2xl overflow-hidden">
              <img src={movie.poster_url} alt={movie.title} className="w-full h-auto" />
            </div>

            <div className="flex-1">
               <div className="flex flex-wrap gap-2 mb-4">
                  {movie.genres.map((genre: any) => (
                    <Badge key={genre.id} variant="brand">{genre.name}</Badge>
                  ))}
               </div>
               
               <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
                 {movie.title}
               </h1>

               <div className="flex flex-wrap items-center gap-6 text-text-muted text-sm font-medium mb-8">
                  <div className="flex items-center gap-1.5 text-white">
                    <Star size={16} fill="#fbbf24" className="text-[#fbbf24]" />
                    <span className="text-lg font-bold">{movie.rating.toFixed(1)}</span>
                    <span className="text-text-muted font-normal text-xs">/ 10</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} />
                    <span>{movie.runtime} min</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar size={16} />
                    <span>{movie.release_date}</span>
                  </div>
               </div>

               <div className="flex flex-wrap gap-4">
                  {movie.trailers?.[0] && (
                    <Button size="lg" className="gap-2" onClick={() => window.open(`https://www.youtube.com/watch?v=${movie.trailers[0].key}`, '_blank')}>
                      <Play size={20} fill="currentColor" />
                      Watch Trailer
                    </Button>
                  )}
                  <Button
                    variant={isWatchlisted ? "primary" : "secondary"}
                    size="lg"
                    className="gap-2"
                    onClick={toggleWatchlist}
                  >
                    <Bookmark size={20} fill={isWatchlisted ? "currentColor" : "none"} />
                    {isWatchlisted ? "In Watchlist" : "Add to Watchlist"}
                  </Button>
                  <Button variant="secondary" size="icon" className="h-12 w-12 rounded-xl">
                    <Share2 size={20} />
                  </Button>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
              <p className="text-lg text-text-muted leading-relaxed">
                {movie.overview}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Top Cast</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {movie.cast.map((person: any) => (
                  <Link key={person.id} href={`/person/${person.id}`} className="group">
                    <div className="aspect-square rounded-2xl overflow-hidden mb-3 bg-bg-card border border-white/5">
                      {person.profile_path ? (
                        <img
                          src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                          alt={person.name}
                          className="w-full h-full object-cover transition-transform group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-text-muted">
                          No Photo
                        </div>
                      )}
                    </div>
                    <p className="text-sm font-bold text-white group-hover:text-brand transition-colors truncate">
                      {person.name}
                    </p>
                    <p className="text-xs text-text-muted truncate">
                      {person.character}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <div className="glass-dark rounded-3xl p-8 border border-white/5">
               <h3 className="text-lg font-bold text-white mb-6">Movie Info</h3>
               
               <div className="space-y-6">
                  {movie.director && (
                    <div>
                      <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Director</p>
                      <Link href={`/person/${movie.director.id}`} className="text-sm font-medium hover:text-brand transition-colors">
                        {movie.director.name}
                      </Link>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Status</p>
                    <p className="text-sm font-medium">{movie.status}</p>
                  </div>
                  {movie.budget > 0 && (
                    <div>
                      <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Budget</p>
                      <div className="flex items-center gap-1 text-sm font-medium">
                        <DollarSign size={14} className="text-green-500" />
                        <span>{formatCurrency(movie.budget)}</span>
                      </div>
                    </div>
                  )}
                  {movie.revenue > 0 && (
                    <div>
                      <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Revenue</p>
                      <div className="flex items-center gap-1 text-sm font-medium">
                        <DollarSign size={14} className="text-green-500" />
                        <span>{formatCurrency(movie.revenue)}</span>
                      </div>
                    </div>
                  )}
               </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          {movie.recommendations.length > 0 && (
            <MovieRow title="Recommendations" movies={movie.recommendations} />
          )}
          {movie.similar.length > 0 && (
            <MovieRow title="Similar Movies" movies={movie.similar} />
          )}
        </div>
      </div>
    </main>
  );
}
