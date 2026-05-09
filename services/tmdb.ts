import "server-only";

import type { Genre, Movie, MovieDetails, PaginatedResponse, TvShow } from "@/types/tmdb";
export { backdropUrl, imageUrl, TMDB_IMAGE_BASE } from "@/services/tmdb-images";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

type TmdbOptions = {
  page?: number;
  query?: string;
  genre?: string;
  mediaType?: "movie" | "tv";
};

function getApiKey() {
  const key = process.env.TMDB_API_KEY;
  if (!key) {
    throw new Error("TMDB_API_KEY is missing. Add it to .env.local.");
  }
  return key;
}

async function tmdbFetch<T>(path: string, params: Record<string, string | number | undefined> = {}) {
  const url = new URL(`${TMDB_BASE_URL}${path}`);
  url.searchParams.set("api_key", getApiKey());
  url.searchParams.set("language", "en-US");

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  });

  const response = await fetch(url, {
    next: { revalidate: 60 * 30 },
    headers: { Accept: "application/json" }
  });

  if (!response.ok) {
    throw new Error(`TMDB request failed: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

export const tmdb = {
  trending: (page = 1) =>
    tmdbFetch<PaginatedResponse<Movie>>("/trending/movie/week", { page }),

  popular: (page = 1) =>
    tmdbFetch<PaginatedResponse<Movie>>("/movie/popular", { page }),

  topRated: (page = 1) =>
    tmdbFetch<PaginatedResponse<Movie>>("/movie/top_rated", { page }),

  upcoming: (page = 1) =>
    tmdbFetch<PaginatedResponse<Movie>>("/movie/upcoming", { page }),

  tvPopular: (page = 1) =>
    tmdbFetch<PaginatedResponse<TvShow>>("/tv/popular", { page }),

  tvTopRated: (page = 1) =>
    tmdbFetch<PaginatedResponse<TvShow>>("/tv/top_rated", { page }),

  movieDetails: (id: string) =>
    tmdbFetch<MovieDetails>(`/movie/${id}`, {
      append_to_response: "credits,videos,similar,recommendations"
    }),

  movieGenres: () => tmdbFetch<{ genres: Genre[] }>("/genre/movie/list"),

  tvGenres: () => tmdbFetch<{ genres: Genre[] }>("/genre/tv/list"),

  searchMovies: ({ query = "", page = 1 }: TmdbOptions) =>
    tmdbFetch<PaginatedResponse<Movie>>("/search/movie", {
      query,
      page,
      include_adult: "false"
    }),

  discoverMovies: ({ genre = "", page = 1 }: TmdbOptions) =>
    tmdbFetch<PaginatedResponse<Movie>>("/discover/movie", {
      with_genres: genre,
      page,
      sort_by: "popularity.desc",
      include_adult: "false"
    }),

  discoverTv: ({ genre = "", page = 1 }: TmdbOptions) =>
    tmdbFetch<PaginatedResponse<TvShow>>("/discover/tv", {
      with_genres: genre,
      page,
      sort_by: "popularity.desc"
    })
};
