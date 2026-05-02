import { searchMovies, getPopularMovies, getMoviesByType } from '@/services/tmdbService';

export { searchMovies, getPopularMovies, getMoviesByType };

/* ========= API ROUTE ========= */

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const q = searchParams.get('q');
  const page = Number(searchParams.get('page') || 1);

  if (!q || q.length < 2) {
    return Response.json(
      { error: 'Invalid query' },
      { status: 400 }
    );
  }

  try {
    const data = await searchMovies(q, page);
    return Response.json(data);
  } catch {
    return Response.json(
      { error: 'Failed to fetch movies' },
      { status: 500 }
    );
  }
}
