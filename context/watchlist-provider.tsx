"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import type { WatchItem } from "@/types/tmdb";

type WatchlistContextValue = {
  items: WatchItem[];
  isSaved: (id: number) => boolean;
  toggle: (item: WatchItem) => void;
  clear: () => void;
};

const WatchlistContext = createContext<WatchlistContextValue | null>(null);
const STORAGE_KEY = "cinevault-watchlist";

export function WatchlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WatchItem[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) setItems(JSON.parse(stored) as WatchItem[]);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<WatchlistContextValue>(
    () => ({
      items,
      isSaved: (id) => items.some((item) => item.id === id),
      toggle: (item) =>
        setItems((current) =>
          current.some((saved) => saved.id === item.id)
            ? current.filter((saved) => saved.id !== item.id)
            : [item, ...current]
        ),
      clear: () => setItems([])
    }),
    [items]
  );

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) throw new Error("useWatchlist must be used inside WatchlistProvider");
  return context;
}
