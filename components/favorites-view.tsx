"use client";

import { Heart } from "lucide-react";
import Link from "next/link";

import { MovieGrid } from "@/components/movie-grid";
import { Button } from "@/components/ui/button";
import { useWatchlist } from "@/context/watchlist-provider";
import type { Movie } from "@/types/tmdb";

export function FavoritesView() {
  const { items, clear } = useWatchlist();
  const movies = items.map((item) => ({ ...item, overview: "", vote_count: 0, popularity: 0 })) as Movie[];

  if (!items.length) {
    return (
      <div className="glass grid min-h-[45vh] place-items-center rounded-lg p-8 text-center">
        <div className="max-w-md space-y-4">
          <Heart className="mx-auto h-10 w-10 text-primary" />
          <h1 className="text-3xl font-bold">Your watchlist is empty</h1>
          <p className="text-muted-foreground">Save movies from any poster card or details page.</p>
          <Button asChild>
            <Link href="/movies">Browse movies</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black">Favorites</h1>
          <p className="text-muted-foreground">{items.length} saved titles on this device</p>
        </div>
        <Button variant="outline" onClick={clear}>
          Clear all
        </Button>
      </div>
      <MovieGrid movies={movies} />
    </div>
  );
}
