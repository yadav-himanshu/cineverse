import { Suspense } from 'react';
import Hero from '@/components/Hero';
import MovieRow from '@/components/MovieRow';
import MovieCard from '@/components/MovieCard';
import Pagination from '@/components/Pagination';
import SearchForm from '@/components/SearchForm';
import { 
  getTrendingMovies, 
  getUpcomingMovies, 
  getNowPlayingMovies,
  getPopularMovies,
  searchMovies,
  getMoviesByType,
  getMovieDetails
} from '@/services/tmdbService';

import WatchlistRow from '@/components/WatchlistRow';

interface HomeProps {
  searchParams: Promise<{
    type?: string;
    q?: string;
    page?: string;
  }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const q = params.q ?? '';
  const type = params.type ?? '';
  const page = Number(params.page || 1);

  // If there's a search or type filter, show a grid view
  if (q.length >= 2 || type) {
    let data;
    try {
      if (q.length >= 2) {
        data = await searchMovies(q, page);
      } else {
        data = await getMoviesByType(type, page);
      }
    } catch {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <p className="text-xl text-text-muted">Unable to load movies right now.</p>
        </div>
      );
    }

    const titleMap: Record<string, string> = {
      'top-rated': 'Top Rated Movies',
      comedy: 'Comedy Movies',
      horror: 'Horror Movies',
      thriller: 'Thriller Movies',
    };

    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            {q ? `Search results for "${q}"` : (titleMap[type] || 'Movies')}
          </h1>
          <div className="w-full md:w-80">
            <SearchForm initialQuery={q} />
          </div>
        </div>

        {data.results.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
              {data.results.map((movie: any) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
            <div className="mt-16">
              <Suspense fallback={<div className="h-10" />}>
                <Pagination
                  page={data.page}
                  totalPages={Math.min(data.total_pages, 500)} // TMDB limit
                  query={q}
                />
              </Suspense>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white/5 rounded-3xl">
             <p className="text-xl text-text-muted">No movies found matching your search.</p>
          </div>
        )}
      </div>
    );
  }

  // Default Home View
  try {
    const fetchWithFallback = async (fn: () => Promise<any>) => {
      try {
        return await fn();
      } catch (err) {
        console.error("Failed to fetch section:", err);
        return { results: [] };
      }
    };

    // Fetch sequentially to reduce network pressure and avoid resets
    const trending = await fetchWithFallback(() => getTrendingMovies('day'));
    const upcoming = await fetchWithFallback(() => getUpcomingMovies(1));
    const nowPlaying = await fetchWithFallback(() => getNowPlayingMovies(1));
    const popular = await fetchWithFallback(() => getPopularMovies(1));

    let heroMovie = trending.results?.[0] || popular.results?.[0];

    if (heroMovie) {
      try {
        const details = await getMovieDetails(heroMovie.id);
        heroMovie = { ...heroMovie, ...details };
      } catch (err) {
        console.warn("Failed to fetch hero details, falling back to basic data:", err);
      }
    }

    if (!heroMovie) {
       return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
          <h1 className="text-4xl font-bold mb-4">No Movies Found</h1>
          <p className="text-xl text-text-muted">Please check your internet connection or API token.</p>
        </div>
      );
    }
    return (
      <main className="pb-20">
        <Hero movie={heroMovie} />
        
        <div className="-mt-32 relative z-10 space-y-8">
          <WatchlistRow />
          {trending.results?.length > 0 && <MovieRow title="Top 10 Trending Today" movies={trending.results.slice(0, 10)} isRanked />}
          {upcoming.results?.length > 0 && <MovieRow title="Upcoming" movies={upcoming.results} />}
          {nowPlaying.results?.length > 0 && <MovieRow title="Now Playing" movies={nowPlaying.results} />}
          {popular.results?.length > 0 && <MovieRow title="Popular" movies={popular.results} />}
        </div>
      </main>
    );
  } catch (error) {
    console.error("Home Page Error:", error);
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh]">
        <h1 className="text-4xl font-bold mb-4">Oops!</h1>
        <p className="text-xl text-text-muted">We encountered an error loading the home page.</p>
      </div>
    );
  }
}
