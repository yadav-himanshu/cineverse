import { discoverMovies } from '@/services/tmdbService';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const genre = searchParams.get('type') || '';
  const sortBy = searchParams.get('sortBy') || 'popularity.desc';
  const year = searchParams.get('year') || '';
  const page = Number(searchParams.get('page') || 1);

  try {
    const data = await discoverMovies({ genre, sortBy, year, page });
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: 'Failed to fetch movies' }, { status: 500 });
  }
}
