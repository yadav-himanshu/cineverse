import { MovieRowSkeleton } from '@/components/MovieSkeleton';

export default function Loading() {
  return (
    <main className="min-h-screen bg-bg-dark pb-20">
      {/* Hero Skeleton */}
      <div className="h-[70vh] md:h-[85vh] w-full bg-white/5 animate-pulse mb-8" />
      
      <div className="-mt-32 relative z-10 space-y-8">
        <MovieRowSkeleton />
        <MovieRowSkeleton />
        <MovieRowSkeleton />
      </div>
    </main>
  );
}
