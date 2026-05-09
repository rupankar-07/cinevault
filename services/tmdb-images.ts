export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export function imageUrl(path: string | null | undefined, size = "w500") {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : "/placeholder-poster.svg";
}

export function backdropUrl(path: string | null | undefined, size = "w1280") {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : "/placeholder-backdrop.svg";
}
