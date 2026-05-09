import { NextResponse } from "next/server";

import { tmdb } from "@/services/tmdb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const genre = searchParams.get("genre") ?? "";
  const page = Number(searchParams.get("page") ?? "1");
  const media = searchParams.get("media") === "tv" ? "tv" : "movie";

  try {
    const payload =
      media === "tv"
        ? await tmdb.discoverTv({ genre, page })
        : await tmdb.discoverMovies({ genre, page });
    return NextResponse.json(payload);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to load titles" },
      { status: 500 }
    );
  }
}
