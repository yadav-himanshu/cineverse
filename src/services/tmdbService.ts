import { tmdbFetch } from '@/lib/tmdb';
import { mapMovieList } from '@/lib/mapper';

let cachedConfig: any = null;

export async function getConfiguration() {
  if (cachedConfig) return cachedConfig;
  cachedConfig = await tmdbFetch('/configuration');
  return cachedConfig;
}

export async function searchMovies(q: string, page = 1) {
  const data = await tmdbFetch(
    `/search/movie?query=${encodeURIComponent(q)}&page=${page}`
  );

  return {
    page: data.page,
    total_pages: data.total_pages,
    results: mapMovieList(data.results),
  };
}

export async function getPopularMovies(page = 1) {
  const data = await tmdbFetch(`/movie/popular?page=${page}`);

  return {
    page: data.page,
    total_pages: data.total_pages,
    results: mapMovieList(data.results),
  };
}

export async function getTrendingMovies(timeWindow: 'day' | 'week' = 'day') {
  const data = await tmdbFetch(`/trending/movie/${timeWindow}`);
  return {
    results: mapMovieList(data.results),
  };
}

export async function getUpcomingMovies(page = 1) {
  const data = await tmdbFetch(`/movie/upcoming?page=${page}`);
  return {
    page: data.page,
    total_pages: data.total_pages,
    results: mapMovieList(data.results),
  };
}

export async function getNowPlayingMovies(page = 1) {
  const data = await tmdbFetch(`/movie/now_playing?page=${page}`);
  return {
    page: data.page,
    total_pages: data.total_pages,
    results: mapMovieList(data.results),
  };
}

export async function discoverMovies({ 
  genre, 
  sortBy = 'popularity.desc', 
  year, 
  page = 1 
}: { 
  genre?: string, 
  sortBy?: string, 
  year?: string, 
  page?: number 
}) {
  const GENRE_MAP: Record<string, number> = {
    action: 28,
    adventure: 12,
    animation: 16,
    comedy: 35,
    crime: 80,
    documentary: 99,
    drama: 18,
    family: 10751,
    fantasy: 14,
    history: 36,
    horror: 27,
    music: 10402,
    mystery: 9648,
    romance: 10749,
    sci_fi: 878,
    tv_movie: 10770,
    thriller: 53,
    war: 10752,
    western: 37,
  };

  let url = `/discover/movie?page=${page}&sort_by=${sortBy}`;
  
  if (genre && GENRE_MAP[genre]) {
    url += `&with_genres=${GENRE_MAP[genre]}`;
  }
  
  if (year) {
    url += `&primary_release_year=${year}`;
  }

  const data = await tmdbFetch(url);

  return {
    page: data.page,
    total_pages: data.total_pages,
    results: mapMovieList(data.results),
  };
}

export async function getMoviesByType(type: string, page = 1) {
  if (type === 'top-rated') {
    const data = await tmdbFetch(`/movie/top_rated?page=${page}`);
    return {
      page: data.page,
      total_pages: data.total_pages,
      results: mapMovieList(data.results),
    };
  }

  return discoverMovies({ genre: type, page });
}

export async function getMovieDetails(movieId: number) {
  const config = await getConfiguration();
  const movie = await tmdbFetch(
    `/movie/${movieId}?append_to_response=videos,credits,recommendations,similar`
  );

  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    runtime: movie.runtime,
    rating: movie.vote_average,
    release_date: movie.release_date,
    genres: movie.genres,
    budget: movie.budget,
    revenue: movie.revenue,
    status: movie.status,
    tagline: movie.tagline,
    cast: movie.credits?.cast?.slice(0, 10) || [],
    director: movie.credits?.crew?.find((c: any) => c.job === 'Director'),
    trailers: movie.videos?.results?.filter(
      (v: any) => v.site === 'YouTube' && v.type === 'Trailer'
    ) || [],
    recommendations: mapMovieList(movie.recommendations?.results || []).slice(0, 10),
    similar: mapMovieList(movie.similar?.results || []).slice(0, 10),
    poster_url: movie.poster_path
      ? `${config.images.secure_base_url}/w500${movie.poster_path}`
      : null,
    backdrop_url: movie.backdrop_path
      ? `${config.images.secure_base_url}/original${movie.backdrop_path}`
      : null,
  };
}

export async function getPersonDetails(personId: number) {
  const config = await getConfiguration();
  const person = await tmdbFetch(
    `/person/${personId}?append_to_response=movie_credits`
  );

  return {
    id: person.id,
    name: person.name,
    biography: person.biography,
    birthday: person.birthday,
    place_of_birth: person.place_of_birth,
    profile_path: person.profile_path
      ? `${config.images.secure_base_url}/h632${person.profile_path}`
      : null,
    movies: mapMovieList(person.movie_credits.cast)
      .sort((a: any, b: any) => (b.vote_count || 0) - (a.vote_count || 0))
      .slice(0, 20),
  };
}
