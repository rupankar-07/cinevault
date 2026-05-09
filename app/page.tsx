import { AiRecommendations } from "@/components/ai-recommendations";
import { HeroCarousel } from "@/components/hero-carousel";
import { MovieRow } from "@/components/movie-row";
import { tmdb } from "@/services/tmdb";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [trending, popular, topRated, upcoming] = await Promise.all([
    tmdb.trending(),
    tmdb.popular(),
    tmdb.topRated(),
    tmdb.upcoming()
  ]);

  return (
    <main className="pb-24">
      <HeroCarousel movies={trending.results} />
      <div className="container space-y-10">
        <MovieRow movies={popular.results} title="Popular movies" />
        <AiRecommendations />
        <MovieRow movies={topRated.results} title="Top rated" />
        <MovieRow movies={upcoming.results} title="Coming soon" />
      </div>
    </main>
  );
}
