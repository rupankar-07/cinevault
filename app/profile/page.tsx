import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { auth, signOut } from "@/lib/auth";

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <main className="container pb-24 pt-28">
      <section className="glass max-w-2xl rounded-lg p-6">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-primary">Profile</p>
        <h1 className="mt-2 text-4xl font-black">{session.user.name ?? "Movie Fan"}</h1>
        <p className="mt-2 text-muted-foreground">{session.user.email}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-white/10 p-4">
            <p className="text-2xl font-black">Local</p>
            <p className="text-sm text-muted-foreground">Watchlist storage</p>
          </div>
          <div className="rounded-lg border border-white/10 p-4">
            <p className="text-2xl font-black">TMDB</p>
            <p className="text-sm text-muted-foreground">Live catalog</p>
          </div>
          <div className="rounded-lg border border-white/10 p-4">
            <p className="text-2xl font-black">Demo</p>
            <p className="text-sm text-muted-foreground">Credentials auth</p>
          </div>
        </div>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
          className="mt-6"
        >
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      </section>
    </main>
  );
}
