"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Info, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { backdropUrl } from "@/services/tmdb-images";
import type { Movie } from "@/types/tmdb";

export function HeroCarousel({ movies }: { movies: Movie[] }) {
  const slides = useMemo(() => movies.slice(0, 5), [movies]);
  const [active, setActive] = useState(0);
  const movie = slides[active];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [slides.length]);

  if (!movie) return null;

  return (
    <section className="relative min-h-[78vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={movie.id}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0"
          exit={{ opacity: 0, scale: 1.02 }}
          initial={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.8 }}
        >
          <Image
            priority
            fill
            alt=""
            className="object-cover"
            sizes="100vw"
            src={backdropUrl(movie.backdrop_path, "original")}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/72 to-background/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/20" />
        </motion.div>
      </AnimatePresence>
      <div className="container relative z-10 flex min-h-[78vh] items-end pb-20 pt-28">
        <motion.div
          key={`${movie.id}-copy`}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl space-y-6"
          initial={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">Trending this week</p>
          <h1 className="text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">
            {movie.title}
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            {movie.overview}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild className="shadow-glow">
              <Link href={`/movie/${movie.id}`}>
                <Play className="h-4 w-4 fill-current" />
                Play trailer
              </Link>
            </Button>
            <Button asChild variant="glass">
              <Link href={`/movie/${movie.id}`}>
                <Info className="h-4 w-4" />
                Details
              </Link>
            </Button>
          </div>
          <div className="flex gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                aria-label={`Show ${slide.title}`}
                className={`h-1.5 rounded-full transition-all ${
                  index === active ? "w-10 bg-primary" : "w-5 bg-white/35"
                }`}
                type="button"
                onClick={() => setActive(index)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
