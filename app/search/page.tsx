import type { Metadata } from "next";

import { SearchExperience } from "@/components/search-experience";

export const metadata: Metadata = {
  title: "Search",
  description: "Search movies from The Movie Database."
};

export default function SearchPage() {
  return (
    <main className="container space-y-8 pb-24 pt-28">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-primary">Search TMDB</p>
        <h1 className="mt-2 text-4xl font-black">Find a movie</h1>
      </div>
      <SearchExperience />
    </main>
  );
}
