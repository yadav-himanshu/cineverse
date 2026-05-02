import { tmdbFetch } from '@/lib/tmdb';

export async function GET() {
  const data = await tmdbFetch('/configuration');
  return Response.json({
    imageBase: data.images.secure_base_url,
  });
}
