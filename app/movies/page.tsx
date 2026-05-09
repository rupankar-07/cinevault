import type { Metadata } from "next";

import { GenreBrowser } from "@/components/genre-browser";
import { tmdb } from "@/services/tmdb";

export const metadata: Metadata = {
  title: "Movies",
  description: "Browse and filter popular movies by genre."
};

export const dynamic = "force-dynamic";

export default async function MoviesPage() {
  const [popular, genres] = await Promise.all([tmdb.popular(), tmdb.movieGenres()]);

  return (
    <main className="container space-y-8 pb-24 pt-28">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-primary">Explore</p>
        <h1 className="mt-2 text-4xl font-black">Movies</h1>
      </div>
      <GenreBrowser genres={genres.genres} initialMovies={popular.results} />
    </main>
  );
}
