import Link from "next/link";

import { MovieCard } from "@/components/movie-card";
import { Button } from "@/components/ui/button";
import type { Movie } from "@/types/tmdb";

export function MovieRow({
  title,
  movies,
  href = "/movies"
}: {
  title: string;
  movies: Movie[];
  href?: string;
}) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
        <Button asChild size="sm" variant="ghost">
          <Link href={href}>View all</Link>
        </Button>
      </div>
      <div className="scrollbar-hide flex gap-4 overflow-x-auto pb-4">
        {movies.slice(0, 12).map((movie) => (
          <div key={movie.id} className="w-40 shrink-0 sm:w-48">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  );
}
