export default function MovieSkeleton() {
  return (
    <div className="space-y-4">
      <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-white/5 animate-pulse" />
      <div className="space-y-2 px-1">
        <div className="h-4 w-3/4 bg-white/5 rounded animate-pulse" />
        <div className="h-3 w-1/2 bg-white/5 rounded animate-pulse" />
      </div>
    </div>
  );
}

export function MovieRowSkeleton() {
  return (
    <div className="mb-12">
      <div className="h-8 w-48 bg-white/5 rounded mb-6 mx-4 md:px-8 animate-pulse" />
      <div className="flex gap-4 overflow-hidden px-4 md:px-8">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="min-w-[200px] md:min-w-[240px]">
            <MovieSkeleton />
          </div>
        ))}
      </div>
    </div>
  );
}
