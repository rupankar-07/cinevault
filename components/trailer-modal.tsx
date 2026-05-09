"use client";

import { Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import type { Video } from "@/types/tmdb";

export function TrailerModal({ video }: { video?: Video }) {
  if (!video) return null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="shadow-glow">
          <Play className="h-4 w-4 fill-current" />
          Watch trailer
        </Button>
      </DialogTrigger>
      <DialogContent className="overflow-hidden p-0">
        <div className="aspect-video w-full bg-black">
          <iframe
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${video.key}?autoplay=1`}
            title={video.name}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
