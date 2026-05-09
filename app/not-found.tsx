import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="container grid min-h-screen place-items-center py-24">
      <div className="glass max-w-md rounded-lg p-8 text-center">
        <h1 className="text-3xl font-black">Title not found</h1>
        <p className="mt-2 text-muted-foreground">The movie you requested is unavailable.</p>
        <Button asChild className="mt-6">
          <Link href="/movies">Browse movies</Link>
        </Button>
      </div>
    </main>
  );
}
