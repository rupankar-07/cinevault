import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { FavoriteButton } from "@/components/favorite-button";
import { Badge } from "@/components/ui/badge";
import { imageUrl } from "@/services/tmdb-images";
import type { Movie, WatchItem } from "@/types/tmdb";

export function movieToWatchItem(movie: Movie, mediaType: "movie" | "tv" = "movie"): WatchItem {
  return {
    id: movie.id,
    title: movie.title ?? movie.name ?? "Untitled",
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    vote_average: movie.vote_average,
    release_date: movie.release_date ?? movie.first_air_date,
    media_type: mediaType
  };
}

export function MovieCard({ movie, mediaType = "movie" }: { movie: Movie; mediaType?: "movie" | "tv" }) {
  const title = movie.title ?? movie.name ?? "Untitled";
  const href = mediaType === "movie" ? `/movie/${movie.id}` : "/tv";

  return (
    <Link
      className="group relative block overflow-hidden rounded-lg border border-white/10 bg-card shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-glow"
      href={href}
    >
      <div className="relative aspect-[2/3] bg-muted">
        <Image
          fill
          alt={`${title} poster`}
          className="object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
          sizes="(max-width: 768px) 45vw, (max-width: 1200px) 22vw, 180px"
          src={imageUrl(movie.poster_path)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-80" />
        <div className="absolute right-2 top-2">
          <FavoriteButton item={movieToWatchItem(movie, mediaType)} />
        </div>
        <Badge className="absolute bottom-2 left-2 gap-1 border-amber-400/20 bg-black/50 text-amber-300">
          <Star className="h-3 w-3 fill-current" />
          {movie.vote_average.toFixed(1)}
        </Badge>
      </div>
      <div className="p-3">
        <h3 className="line-clamp-1 font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">
          {(movie.release_date ?? movie.first_air_date ?? "TBA").slice(0, 4)}
        </p>
      </div>
    </Link>
  );
}
