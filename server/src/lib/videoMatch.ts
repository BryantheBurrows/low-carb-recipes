// server/src/lib/videoMatch.ts
/**
 * Pick the YouTube video that best matches a recipe title (pure logic, unit-tested).
 * See findVideo() in routes/recipes.ts for how candidates are fetched.
 */

/** Words that say nothing about what the dish is. */
const STOP_WORDS = new Set(
  ('a an and or the with without of in on for to from by my our your easy best quick simple healthy homemade ' +
    'perfect delicious recipe recipes style low carb keto paleo gluten free whole30 minute minutes ' +
    // Video-title filler
    'how make making video shorts short tutorial cooking cook dinner lunch breakfast ideas').split(' '),
);

/** "Shrimp and Asparagus Foil Packs" -> ["shrimp", "asparagus", "foil", "packs"] */
export function keywords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

export interface VideoCandidate {
  title: string;
  youTubeId: string;
  views?: number;
}

/**
 * Accept only videos whose title shares at least two key words with the recipe
 * (one, if the recipe has only one). Rank by matching words, then by how much of
 * the video title is about this recipe ("focus"), then by views.
 */
export function pickVideo(recipeTitle: string, videos: VideoCandidate[]): VideoCandidate | undefined {
  const words = keywords(recipeTitle);
  if (words.length === 0) return undefined;
  const needed = Math.min(2, words.length);
  return videos
    .filter((v) => /^[\w-]{11}$/.test(v.youTubeId))
    .map((v) => {
      const videoWords = new Set(keywords(v.title));
      const score = words.filter((w) => videoWords.has(w)).length;
      return { v, score, focus: score / Math.max(1, videoWords.size) };
    })
    .filter((c) => c.score >= needed)
    .sort((a, b) => b.score - a.score || b.focus - a.focus || (b.v.views ?? 0) - (a.v.views ?? 0))[0]?.v;
}
