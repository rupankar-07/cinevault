"use client";

import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="container grid min-h-screen place-items-center py-24">
      <div className="glass max-w-md rounded-lg p-8 text-center">
        <h1 className="text-3xl font-black">Something went wrong</h1>
        <p className="mt-2 text-muted-foreground">
          The catalog could not be loaded. Check your environment variables and network access.
        </p>
        <Button className="mt-6" onClick={reset}>
          <RotateCcw className="h-4 w-4" />
          Try again
        </Button>
      </div>
    </main>
  );
}
