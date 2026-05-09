"use client";

import { useMutation } from "@tanstack/react-query";
import { Sparkles } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Mood = "action" | "drama" | "family" | "thriller";

export function AiRecommendations() {
  const [mood, setMood] = useState<Mood>("drama");
  const mutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/ai-recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood })
      });
      if (!response.ok) throw new Error("Unable to generate picks");
      return response.json() as Promise<{ titles: string[]; note: string }>;
    }
  });

  return (
    <section className="glass rounded-lg p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-bold">AI movie recommendations</h2>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Mood-aware recommendations with an API-ready server route.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["action", "drama", "family", "thriller"] as Mood[]).map((item) => (
            <Button key={item} size="sm" variant={mood === item ? "default" : "glass"} onClick={() => setMood(item)}>
              {item}
            </Button>
          ))}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button disabled={mutation.isPending} onClick={() => mutation.mutate()}>
          <Sparkles className="h-4 w-4" />
          Generate picks
        </Button>
        {mutation.data?.titles.map((title) => <Badge key={title}>{title}</Badge>)}
      </div>
      {mutation.data?.note ? (
        <p className="mt-4 text-xs text-muted-foreground">{mutation.data.note}</p>
      ) : null}
    </section>
  );
}
