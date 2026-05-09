# CineVault

A full-stack Netflix-inspired movie app built with Next.js 15, TypeScript, Tailwind CSS, shadcn-style UI primitives, Framer Motion, React Query, NextAuth, and the TMDB API.

## Features

- Trending, popular, top-rated, and upcoming movie sections
- Hero banner carousel with smooth Framer Motion transitions
- Movie details pages with dynamic metadata, trailers, cast, crew, similar titles, and recommendations
- Debounced search with React Query infinite loading
- Genre filtering for movies and TV shows
- Favorites/watchlist with localStorage persistence
- NextAuth credentials-based demo login/register flow
- User profile page
- Dark mode with `next-themes`
- Toast notifications and loading shimmer skeletons
- Responsive mobile-first layout with glassmorphism cards
- TMDB API utilities with strong TypeScript types
- Vercel-ready project configuration

## Getting Started

Install dependencies:

```bash
npm install
```

Create local environment variables:

```bash
cp .env.example .env.local
```

Add your TMDB v3 API key:

```env
TMDB_API_KEY=your_tmdb_v3_api_key
NEXTAUTH_SECRET=generate_with_openssl_rand_base64_32
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
AI_RECOMMENDATIONS_ENABLED=false
```

Generate a NextAuth secret:

```bash
openssl rand -base64 32
```

Run locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

Lint and format:

```bash
npm run lint
npm run format
```

## Project Structure

```text
app/          App Router pages, layouts, route handlers, metadata, auth API
components/   Reusable UI, movie cards, carousel, search, favorites, auth forms
context/      Watchlist provider with local storage persistence
hooks/        Debounce and toast hooks
lib/          Auth, query client, utility functions
services/     TMDB API service functions
types/        TMDB and NextAuth TypeScript types
utils/        Reserved for general utilities as the app grows
public/       Favicon and fallback poster/backdrop assets
```

## TMDB API Notes

The app keeps `TMDB_API_KEY` server-side. Client features call local Next.js API routes under `app/api/tmdb/*`, so the API key is not exposed to the browser.

## Authentication

This project ships with a credentials-based demo provider for development. Any valid email and password with at least six characters will sign in. Replace the provider in `lib/auth.ts` with OAuth, database-backed credentials, or your production identity provider before shipping a real app.

## AI Recommendations

`app/api/ai-recommendations/route.ts` includes a production-ready route boundary and a curated fallback. Connect your preferred AI provider inside that route and set `AI_RECOMMENDATIONS_ENABLED=true` when you are ready to return live personalized recommendations.

## Vercel Deployment

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Add `TMDB_API_KEY`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, and `NEXT_PUBLIC_APP_URL` in Project Settings.
4. Deploy with the default Next.js build command:

```bash
npm run build
```
