import { MovieGridSkeleton } from "@/components/movie-grid";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="container space-y-8 pb-24 pt-28">
      <Skeleton className="h-[48vh] rounded-lg" />
      <MovieGridSkeleton />
    </main>
  );
}
