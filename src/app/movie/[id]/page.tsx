import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMovieDetails } from '@/services/tmdbService';
import MovieContent from './MovieContent';

interface MoviePageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: MoviePageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const movie = await getMovieDetails(Number(id));
    return {
      title: `${movie.title} - CineVerse`,
      description: movie.overview,
      openGraph: {
        title: movie.title,
        description: movie.overview,
        images: [movie.backdrop_url || ''],
      },
    };
  } catch {
    return { title: 'Movie Not Found - CineVerse' };
  }
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movieId = Number(id);
  
  if (Number.isNaN(movieId)) return notFound();

  try {
    const movie = await getMovieDetails(movieId);
    return <MovieContent movie={movie} />;
  } catch (error) {
    console.error('Error loading movie:', error);
    return notFound();
  }
}
