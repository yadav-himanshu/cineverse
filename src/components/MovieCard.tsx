'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Play, Plus, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import HoverPortal from './HoverPortal';

interface Movie {
  id: number;
  title: string;
  release_date?: string;
  poster_url: string | null;
  backdrop_url: string | null;
  vote_average?: number;
  overview?: string;
  genres?: any[];
}

export default function MovieCard({ movie, rank }: { movie: Movie, rank?: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [coords, setCoords] = useState<{ top: number, left: number, width: number, height: number } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const year = movie.release_date?.slice(0, 4);

  const handleMouseEnter = () => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setCoords({
        top: rect.top + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width,
        height: rect.height
      });
      setIsHovered(true);
    }
  };

  return (
    <div 
      ref={cardRef}
      className="relative transition-all duration-300"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* RANK NUMBER (Optional for Top 10) */}
      {rank && (
        <div className="absolute -left-10 bottom-0 z-10 pointer-events-none">
          <span className="text-[12rem] font-black leading-none text-bg-dark stroke-white/20 stroke-2 select-none" 
                style={{ WebkitTextStroke: '2px rgba(255,255,255,0.3)', color: 'transparent' }}>
            {rank}
          </span>
        </div>
      )}

      {/* STATIC CARD */}
      <div className={cn(
        "relative aspect-[2/3] rounded-md overflow-hidden bg-bg-card transition-all duration-300 shadow-lg",
        rank ? "ml-12" : "",
        isHovered ? "opacity-0" : "opacity-100" // Hide original when portal is active
      )}>
        {movie.poster_url ? (
          <Image
            src={movie.poster_url}
            alt={movie.title}
            fill
            sizes="(max-width: 768px) 160px, 240px"
            className="object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-text-muted gap-2">
            <Play size={40} className="opacity-20" />
          </div>
        )}
      </div>

      {/* HOVER EXPANDED CARD IN PORTAL */}
      <HoverPortal>
        <AnimatePresence>
          {isHovered && coords && (
            <div 
              className="fixed z-[9999] pointer-events-none"
              style={{
                top: coords.top - window.scrollY,
                left: coords.left - window.scrollX,
                width: coords.width,
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1.3 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="pointer-events-auto bg-bg-card rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden border border-white/10"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{ 
                  transformOrigin: 'center center',
                  width: '320px',
                  marginLeft: '-40px', // Center the larger card over the original
                  marginTop: '-15%'
                }}
              >
                {/* Background Image */}
                <div className="relative aspect-video w-full bg-black">
                  {movie.backdrop_url ? (
                    <Image src={movie.backdrop_url} alt={movie.title} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full bg-brand/20 flex items-center justify-center text-brand">
                       <Play fill="currentColor" size={32} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 flex gap-2">
                     <span className="bg-red-600 text-[10px] font-black px-1.5 py-0.5 rounded-sm text-white shadow-lg">TOP 10</span>
                     <span className="bg-black/60 backdrop-blur-md text-[10px] font-bold px-1.5 py-0.5 rounded-sm text-white border border-white/10">HD</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Link href={`/movie/${movie.id}`} className="p-3 bg-white text-black rounded-full hover:bg-white/80 transition-all hover:scale-110">
                        <Play size={18} fill="currentColor" />
                      </Link>
                      <button className="p-2.5 border-2 border-white/30 rounded-full hover:border-white transition-all text-white hover:bg-white/10">
                        <Plus size={18} />
                      </button>
                    </div>
                    <Link href={`/movie/${movie.id}`} className="p-2.5 border-2 border-white/30 rounded-full hover:border-white transition-all text-white hover:bg-white/10">
                      <ChevronDown size={18} />
                    </Link>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span className="text-green-500 font-black">{Math.round((movie.vote_average || 0) * 10)}% Match</span>
                      <span className="text-white/60">{year}</span>
                    </div>
                    <h4 className="text-base font-bold text-white line-clamp-1">{movie.title}</h4>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {movie.genres?.slice(0, 3).map((g: any) => (
                      <span key={g.id} className="text-[10px] font-bold text-white/60 tracking-wider">• {g.name.toUpperCase()}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </HoverPortal>
    </div>
  );
}
