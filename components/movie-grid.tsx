import { MovieCard } from "@/components/movie-card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Movie } from "@/types/tmdb";

export function MovieGrid({
  movies,
  mediaType = "movie"
}: {
  movies: Movie[];
  mediaType?: "movie" | "tv";
}) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} mediaType={mediaType} movie={movie} />
      ))}
    </div>
  );
}

export function MovieGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
      {Array.from({ length: 12 }).map((_, index) => (
        <div key={index} className="space-y-3">
          <Skeleton className="aspect-[2/3] rounded-lg" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      ))}
    </div>
  );
}
