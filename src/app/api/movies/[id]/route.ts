import { getMovieDetails } from '@/services/tmdbService';

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(
  _req: Request,
  context: RouteContext
) {
  const { id } = await context.params;

  const movieId = Number(id);
  if (Number.isNaN(movieId)) {
    return Response.json(
      { error: 'Invalid ID' },
      { status: 400 }
    );
  }

  try {
    const movie = await getMovieDetails(movieId);
    return Response.json(movie);
  } catch (err) {
    return Response.json(
      { error: 'Not found' },
      { status: 404 }
    );
  }
}

export { getMovieDetails };
