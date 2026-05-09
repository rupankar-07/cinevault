import { NextResponse } from "next/server";

const recommendationSets = {
  action: ["Mad Max: Fury Road", "John Wick", "The Raid", "Edge of Tomorrow"],
  drama: ["Arrival", "Past Lives", "Aftersun", "Moonlight"],
  family: ["Paddington 2", "Coco", "The Mitchells vs. the Machines", "Kubo and the Two Strings"],
  thriller: ["Prisoners", "Sicario", "Gone Girl", "Nightcrawler"]
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { mood?: keyof typeof recommendationSets };
  const mood = body.mood && body.mood in recommendationSets ? body.mood : "drama";

  return NextResponse.json({
    mood,
    generatedAt: new Date().toISOString(),
    titles: recommendationSets[mood],
    note:
      process.env.AI_RECOMMENDATIONS_ENABLED === "true"
        ? "Connect this route to your preferred AI provider for personalized live recommendations."
        : "Curated local fallback. Enable AI_RECOMMENDATIONS_ENABLED to replace this with live AI output."
  });
}
