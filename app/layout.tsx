import type { Metadata, Viewport } from "next";

import { Navbar } from "@/components/navbar";
import { Providers } from "@/app/providers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: "CineVault | TMDB Movie App",
    template: "%s | CineVault"
  },
  description:
    "A modern Next.js 15 movie app with TMDB search, trailers, favorites, authentication, and responsive streaming-inspired UI.",
  icons: {
    icon: "/favicon.svg"
  },
  openGraph: {
    title: "CineVault",
    description: "Discover trending, popular, top rated, and upcoming movies.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#e50914",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
