import { NextResponse } from "next/server";

import { tmdb } from "@/services/tmdb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") ?? "";
  const page = Number(searchParams.get("page") ?? "1");

  if (!query.trim()) {
    return NextResponse.json({ page: 1, results: [], total_pages: 0, total_results: 0 });
  }

  try {
    return NextResponse.json(await tmdb.searchMovies({ query, page }));
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to search movies" },
      { status: 500 }
    );
  }
}
