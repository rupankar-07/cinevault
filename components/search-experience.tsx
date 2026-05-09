"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { Loader2, Search } from "lucide-react";
import { useState } from "react";

import { MovieGrid, MovieGridSkeleton } from "@/components/movie-grid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce";
import type { Movie, PaginatedResponse } from "@/types/tmdb";

async function searchMovies(query: string, pageParam: number) {
  const response = await fetch(`/api/tmdb/search?query=${encodeURIComponent(query)}&page=${pageParam}`);
  if (!response.ok) throw new Error("Search failed");
  return response.json() as Promise<PaginatedResponse<Movie>>;
}

export function SearchExperience() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 400);
  const enabled = debouncedQuery.trim().length > 1;

  const results = useInfiniteQuery({
    queryKey: ["search", debouncedQuery],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => searchMovies(debouncedQuery, pageParam),
    getNextPageParam: (lastPage) =>
      lastPage.page < Math.min(lastPage.total_pages, 500) ? lastPage.page + 1 : undefined,
    enabled
  });

  const movies = results.data?.pages.flatMap((page) => page.results) ?? [];

  return (
    <div className="space-y-8">
      <div className="glass relative rounded-lg p-2">
        <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          autoFocus
          className="h-14 border-0 bg-transparent pl-12 text-base shadow-none"
          placeholder="Search movies by title..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {!enabled ? (
        <div className="glass rounded-lg p-8 text-center text-muted-foreground">
          Type at least two characters to search TMDB.
        </div>
      ) : results.isLoading ? (
        <MovieGridSkeleton />
      ) : results.isError ? (
        <div className="glass rounded-lg p-8 text-center text-muted-foreground">
          Search failed. Check your TMDB credentials.
        </div>
      ) : movies.length ? (
        <>
          <MovieGrid movies={movies} />
          {results.hasNextPage ? (
            <div className="flex justify-center">
              <Button
                disabled={results.isFetchingNextPage}
                variant="glass"
                onClick={() => results.fetchNextPage()}
              >
                {results.isFetchingNextPage ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Load more results
              </Button>
            </div>
          ) : null}
        </>
      ) : (
        <div className="glass rounded-lg p-8 text-center text-muted-foreground">
          No movies found for {debouncedQuery}.
        </div>
      )}
    </div>
  );
}
