"use client";

import { Film, Heart, Home, MonitorPlay, Search, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/movies", label: "Movies", icon: Film },
  { href: "/tv", label: "TV Shows", icon: MonitorPlay },
  { href: "/search", label: "Search", icon: Search },
  { href: "/favorites", label: "Favorites", icon: Heart },
  { href: "/profile", label: "Profile", icon: UserRound }
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-background/70 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link className="flex items-center gap-3 font-black tracking-wide" href="/">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-lg text-white shadow-glow">
              C
            </span>
            <span>CineVault</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Button key={item.href} asChild variant={pathname === item.href ? "secondary" : "ghost"}>
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button asChild className="hidden sm:inline-flex" variant="glass">
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>
      </header>

      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-background/85 backdrop-blur-xl md:hidden">
        <div className="grid h-16 grid-cols-6">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                className={cn(
                  "grid place-items-center text-muted-foreground",
                  pathname === item.href && "text-primary"
                )}
                href={item.href}
              >
                <Icon className="h-5 w-5" />
                <span className="sr-only">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
