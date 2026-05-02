'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, Info, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import TrailerModal from './TrailerModal';

interface HeroProps {
  movie: {
    id: number;
    title: string;
    overview: string;
    backdrop_url: string | null;
    vote_average?: number;
    release_date?: string;
    trailers?: any[];
  };
}

export default function Hero({ movie }: HeroProps) {
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const trailer = movie.trailers?.[0];

  return (
    <section className="relative h-[85vh] w-full overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0">
        {movie.backdrop_url ? (
          <Image
            src={movie.backdrop_url}
            alt={movie.title}
            fill
            priority
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full bg-bg-card" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent" />
      </div>

      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        videoKey={trailer?.key}
        title={movie.title}
      />

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 md:px-8 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1 bg-brand/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-brand border border-brand/20">
              <Star size={14} fill="currentColor" />
              <span>{movie.vote_average?.toFixed(1)} Rating</span>
            </div>
            {movie.release_date && (
              <span className="text-sm text-text-muted font-medium">
                {movie.release_date.slice(0, 4)}
              </span>
            )}
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 text-white leading-[1.1] tracking-tight">
            {movie.title}
          </h1>

          <p className="text-lg md:text-xl text-text-muted mb-10 line-clamp-3 leading-relaxed">
            {movie.overview}
          </p>

          <div className="flex flex-wrap gap-4">
            {trailer ? (
              <Button 
                size="lg" 
                className="gap-2"
                onClick={() => setIsTrailerOpen(true)}
              >
                <Play size={20} fill="currentColor" />
                Watch Trailer
              </Button>
            ) : (
              <Link href={`/movie/${movie.id}`}>
                <Button size="lg" className="gap-2">
                  <Play size={20} fill="currentColor" />
                  View Details
                </Button>
              </Link>
            )}
            <Link href={`/movie/${movie.id}`}>
              <Button variant="secondary" size="lg" className="gap-2">
                <Info size={20} />
                More Info
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
