"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useState } from "react";

import { MovieGrid } from "@/components/movie-grid";
import { Button } from "@/components/ui/button";
import type { Genre, Movie, PaginatedResponse } from "@/types/tmdb";

async function fetchDiscover({
  genre,
  pageParam,
  media
}: {
  genre: string;
  pageParam: number;
  media: "movie" | "tv";
}) {
  const response = await fetch(`/api/tmdb/discover?genre=${genre}&page=${pageParam}&media=${media}`);
  if (!response.ok) throw new Error("Unable to load titles");
  return response.json() as Promise<PaginatedResponse<Movie>>;
}

export function GenreBrowser({
  genres,
  initialMovies,
  media = "movie"
}: {
  genres: Genre[];
  initialMovies: Movie[];
  media?: "movie" | "tv";
}) {
  const [genre, setGenre] = useState("");
  const query = useInfiniteQuery({
    queryKey: ["discover", media, genre],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => fetchDiscover({ genre, pageParam, media }),
    getNextPageParam: (lastPage) =>
      lastPage.page < Math.min(lastPage.total_pages, 500) ? lastPage.page + 1 : undefined,
    enabled: Boolean(genre)
  });

  const movies = genre
    ? query.data?.pages.flatMap((page) => page.results) ?? []
    : initialMovies;

  return (
    <div className="space-y-6">
      <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-2">
        <Button variant={!genre ? "default" : "glass"} onClick={() => setGenre("")}>
          All
        </Button>
        {genres.map((item) => (
          <Button
            key={item.id}
            variant={genre === String(item.id) ? "default" : "glass"}
            onClick={() => setGenre(String(item.id))}
          >
            {item.name}
          </Button>
        ))}
      </div>

      {query.isError ? (
        <div className="glass rounded-lg p-6 text-sm text-muted-foreground">
          Could not load this genre. Check your TMDB key and try again.
        </div>
      ) : (
        <MovieGrid mediaType={media} movies={movies} />
      )}

      {genre && query.hasNextPage ? (
        <div className="flex justify-center">
          <Button disabled={query.isFetchingNextPage} variant="glass" onClick={() => query.fetchNextPage()}>
            {query.isFetchingNextPage ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Load more
          </Button>
        </div>
      ) : null}
    </div>
  );
}
