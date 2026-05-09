import type { Metadata } from "next";

import { FavoritesView } from "@/components/favorites-view";

export const metadata: Metadata = {
  title: "Favorites",
  description: "Your locally persisted movie watchlist."
};

export default function FavoritesPage() {
  return (
    <main className="container pb-24 pt-28">
      <FavoritesView />
    </main>
  );
}
