import { IMAGE_BASE } from '@/lib/tmdb';

export function mapMovieList(results: any[]) {
  return results.map((movie) => ({
    id: movie.id,
    title: movie.title,
    release_date: movie.release_date,
    overview: movie.overview,
    vote_average: movie.vote_average,
    poster_url: movie.poster_path
      ? `${IMAGE_BASE}/w500${movie.poster_path}`
      : null,
    backdrop_url: movie.backdrop_path
      ? `${IMAGE_BASE}/original${movie.backdrop_path}`
      : null,
  }));
}
