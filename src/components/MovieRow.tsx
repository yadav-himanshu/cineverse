'use client';

import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import { cn } from '@/lib/utils';

interface MovieRowProps {
  title: string;
  movies: any[];
  className?: string;
  isRanked?: boolean;
}

export default function MovieRow({ title, movies, className, isRanked }: MovieRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll);
      checkScroll();
      return () => el.removeEventListener('scroll', checkScroll);
    }
  }, [movies]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className={cn("group/row relative mb-12", className)}>
      <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-4 px-4 md:px-8 group-hover/row:text-brand transition-colors">
        {title}
      </h2>

      <div className="relative">
        {/* LEFT ARROW */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-40 w-12 bg-black/60 opacity-0 group-hover/row:opacity-100 transition-all flex items-center justify-center hover:bg-black/80 hover:scale-x-110 origin-left"
            aria-label="Scroll left"
          >
            <ChevronLeft size={40} className="text-white group-hover/row:scale-125 transition-transform" />
          </button>
        )}

        {/* RIGHT ARROW */}
        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-40 w-12 bg-black/60 opacity-0 group-hover/row:opacity-100 transition-all flex items-center justify-center hover:bg-black/80 hover:scale-x-110 origin-right"
            aria-label="Scroll right"
          >
            <ChevronRight size={40} className="text-white group-hover/row:scale-125 transition-transform" />
          </button>
        )}

        <div
          ref={scrollRef}
          className="flex gap-2 md:gap-4 overflow-x-auto no-scrollbar px-4 md:px-8 pb-10 pt-2 scroll-smooth"
        >
          {movies.map((movie, index) => (
            <div key={`${movie.id}-${index}`} className={cn(
              "flex-none transition-transform duration-300",
              isRanked ? "w-[240px] md:w-[320px]" : "w-[160px] md:w-[240px]"
            )}>
              <MovieCard movie={movie} rank={isRanked ? index + 1 : undefined} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
