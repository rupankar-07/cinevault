import { Calendar, Clock, Star } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { FavoriteButton } from "@/components/favorite-button";
import { movieToWatchItem } from "@/components/movie-card";
import { MovieRow } from "@/components/movie-row";
import { TrailerModal } from "@/components/trailer-modal";
import { Badge } from "@/components/ui/badge";
import { tmdb } from "@/services/tmdb";
import { backdropUrl, imageUrl } from "@/services/tmdb-images";
import { formatDate, formatRuntime, scoreToPercent } from "@/lib/utils";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const movie = await tmdb.movieDetails(id);
    return {
      title: movie.title,
      description: movie.overview,
      openGraph: {
        title: movie.title,
        description: movie.overview,
        images: movie.backdrop_path ? [backdropUrl(movie.backdrop_path)] : []
      }
    };
  } catch {
    return {
      title: "Movie not found"
    };
  }
}

export default async function MovieDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const movie = await tmdb.movieDetails(id).catch(() => null);
  if (!movie) notFound();

  const trailer =
    movie.videos.results.find((video) => video.site === "YouTube" && video.type === "Trailer") ??
    movie.videos.results.find((video) => video.site === "YouTube");
  const director = movie.credits.crew.find((member) => member.job === "Director");

  return (
    <main className="pb-24">
      <section className="relative min-h-[78vh] overflow-hidden">
        <Image
          priority
          fill
          alt=""
          className="object-cover"
          sizes="100vw"
          src={backdropUrl(movie.backdrop_path, "original")}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/30" />
        <div className="container relative z-10 grid min-h-[78vh] items-end gap-8 pb-16 pt-28 lg:grid-cols-[280px_1fr]">
          <div className="relative hidden aspect-[2/3] overflow-hidden rounded-lg border border-white/10 shadow-2xl lg:block">
            <Image
              fill
              alt={`${movie.title} poster`}
              className="object-cover"
              sizes="280px"
              src={imageUrl(movie.poster_path, "w780")}
            />
          </div>
          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <Badge key={genre.id}>{genre.name}</Badge>
              ))}
            </div>
            <h1 className="text-4xl font-black leading-tight sm:text-6xl">{movie.title}</h1>
            {movie.tagline ? <p className="text-xl text-muted-foreground">{movie.tagline}</p> : null}
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Star className="h-4 w-4 text-amber-300" />
                {scoreToPercent(movie.vote_average)}%
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {formatRuntime(movie.runtime)}
              </span>
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {formatDate(movie.release_date)}
              </span>
            </div>
            <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">{movie.overview}</p>
            <div className="flex flex-wrap gap-3">
              <TrailerModal video={trailer} />
              <FavoriteButton className="h-10 w-auto px-4" item={movieToWatchItem(movie)} />
            </div>
            {director ? <p className="text-sm text-muted-foreground">Directed by {director.name}</p> : null}
          </div>
        </div>
      </section>

      <div className="container space-y-12">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Cast</h2>
          <div className="scrollbar-hide flex gap-4 overflow-x-auto pb-2">
            {movie.credits.cast.slice(0, 16).map((person) => (
              <div key={`${person.id}-${person.character}`} className="w-36 shrink-0">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                  <Image
                    fill
                    alt={person.name}
                    className="object-cover"
                    sizes="144px"
                    src={imageUrl(person.profile_path, "w185")}
                  />
                </div>
                <p className="mt-2 line-clamp-1 font-semibold">{person.name}</p>
                <p className="line-clamp-1 text-sm text-muted-foreground">{person.character}</p>
              </div>
            ))}
          </div>
        </section>

        <MovieRow movies={movie.similar.results} title="Similar movies" />
        <MovieRow movies={movie.recommendations.results} title="Recommended next" />
      </div>
    </main>
  );
}
