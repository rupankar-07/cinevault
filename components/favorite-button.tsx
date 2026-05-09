"use client";

import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useWatchlist } from "@/context/watchlist-provider";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import type { WatchItem } from "@/types/tmdb";

export function FavoriteButton({ item, className }: { item: WatchItem; className?: string }) {
  const { isSaved, toggle } = useWatchlist();
  const { toast } = useToast();
  const saved = isSaved(item.id);

  return (
    <Button
      aria-label={saved ? "Remove from watchlist" : "Add to watchlist"}
      className={cn(saved && "bg-primary text-white hover:bg-primary/90", className)}
      size="icon"
      type="button"
      variant="glass"
      onClick={(event) => {
        event.preventDefault();
        toggle(item);
        toast({
          title: saved ? "Removed from watchlist" : "Added to watchlist",
          description: item.title
        });
      }}
    >
      <Heart className={cn("h-4 w-4", saved && "fill-current")} />
    </Button>
  );
}
