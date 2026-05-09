import type { Metadata } from "next";

import { GenreBrowser } from "@/components/genre-browser";
import { MovieRow } from "@/components/movie-row";
import { tmdb } from "@/services/tmdb";

export const metadata: Metadata = {
  title: "TV Shows",
  description: "Browse popular and top-rated TV shows from TMDB."
};

export const dynamic = "force-dynamic";

export default async function TvPage() {
  const [popular, topRated, genres] = await Promise.all([
    tmdb.tvPopular(),
    tmdb.tvTopRated(),
    tmdb.tvGenres()
  ]);

  return (
    <main className="container space-y-10 pb-24 pt-28">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-primary">Streaming radar</p>
        <h1 className="mt-2 text-4xl font-black">TV Shows</h1>
      </div>
      <MovieRow href="/tv" movies={topRated.results} title="Top rated TV" />
      <GenreBrowser genres={genres.genres} initialMovies={popular.results} media="tv" />
    </main>
  );
}
