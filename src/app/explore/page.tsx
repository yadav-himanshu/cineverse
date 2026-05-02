'use client';

import { useState, useEffect, Suspense, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import MovieCard from '@/components/MovieCard';
import Pagination from '@/components/Pagination';
import { Button } from '@/components/ui/Button';
import FilterBar from '@/components/FilterBar';

const genres = [
  { id: 'all', name: 'All' },
  { id: 'action', name: 'Action' },
  { id: 'adventure', name: 'Adventure' },
  { id: 'animation', name: 'Animation' },
  { id: 'comedy', name: 'Comedy' },
  { id: 'crime', name: 'Crime' },
  { id: 'documentary', name: 'Documentary' },
  { id: 'drama', name: 'Drama' },
  { id: 'family', name: 'Family' },
  { id: 'fantasy', name: 'Fantasy' },
  { id: 'horror', name: 'Horror' },
  { id: 'sci_fi', name: 'Sci-Fi' },
  { id: 'thriller', name: 'Thriller' },
];

function ExploreContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const currentGenre = searchParams.get('type') || 'all';
  const currentSort = searchParams.get('sortBy') || 'popularity.desc';
  const currentYear = searchParams.get('year') || '';
  const currentPage = Number(searchParams.get('page') || 1);

  const [movies, setMovies] = useState<any[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams({
          type: currentGenre === 'all' ? '' : currentGenre,
          sortBy: currentSort,
          year: currentYear,
          page: currentPage.toString(),
        });
        
        const res = await fetch(`/api/movies/discover?${queryParams.toString()}`);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setMovies(data.results);
        setTotalPages(Math.min(data.total_pages, 500));
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [currentGenre, currentSort, currentYear, currentPage]);

  const filteredMovies = useMemo(() => {
    if (!searchQuery) return movies;
    return movies.filter(m => 
      m.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [movies, searchQuery]);

  const updateParams = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    params.set('page', '1'); // Reset to first page on filter change
    router.push(`/explore?${params.toString()}`);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase leading-none">
            Explore <span className="text-brand">Movies</span>
          </h1>
          <p className="text-text-muted text-lg">Use filters to discover exactly what you want to watch.</p>
        </div>
        
        <div className="w-full md:w-[60%]">
          <FilterBar 
            currentSort={currentSort}
            currentYear={currentYear}
            onSearch={setSearchQuery}
            onSortChange={(sortBy) => updateParams({ sortBy })}
            onYearChange={(year) => updateParams({ year })}
          />
        </div>
      </div>

      {/* GENRE FILTERS */}
      <div className="flex items-center gap-3 mb-10 overflow-x-auto pb-4 no-scrollbar">
        {genres.map((genre) => (
          <button
            key={genre.id}
            onClick={() => updateParams({ type: genre.id })}
            className={`whitespace-nowrap px-6 py-2.5 rounded-xl text-sm font-bold transition-all border
              ${currentGenre === genre.id 
                ? 'bg-brand text-white border-brand shadow-lg shadow-brand/20' 
                : 'bg-white/5 text-text-muted border-white/5 hover:bg-white/10 hover:border-white/10 hover:text-white'
              }
            `}
          >
            {genre.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="space-y-4">
              <div className="aspect-[2/3] bg-white/5 rounded-2xl animate-pulse" />
              <div className="h-4 w-3/4 bg-white/5 rounded animate-pulse" />
            </div>
          ))}
        </div>
      ) : (
        <>
          {filteredMovies.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 bg-white/5 rounded-[2rem] border border-dashed border-white/10">
              <p className="text-xl text-text-muted font-medium">No movies match your filters.</p>
              <Button 
                variant="secondary" 
                className="mt-4"
                onClick={() => router.push('/explore')}
              >
                Clear all filters
              </Button>
            </div>
          )}

          {!searchQuery && filteredMovies.length > 0 && (
            <div className="mt-16 flex justify-center">
              <Pagination
                page={currentPage}
                totalPages={totalPages}
              />
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <ExploreContent />
    </Suspense>
  );
}
