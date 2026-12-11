// client/src/features/favorites/tags.ts
/** Pure helpers for user tags (unit-tested in tags.test.ts). */

export const MAX_TAG_LENGTH = 30;
export const MAX_TAGS_PER_RECIPE = 20;

/** "  Meal  Prep!! " -> "meal prep". Returns "" for an unusable tag. */
export function normalizeTag(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^\p{L}\p{N} -]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_TAG_LENGTH)
    .trim();
}

/** Normalise, drop empties and duplicates, keep the order the user typed. */
export function cleanTags(tags: string[]): string[] {
  return [...new Set(tags.map(normalizeTag).filter(Boolean))].slice(0, MAX_TAGS_PER_RECIPE);
}

/** Every tag with how many recipes use it, most used first. */
export function tagCounts(items: { userTags?: string[] }[]): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const item of items) for (const t of item.userTags ?? []) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/** Rename `from` to `to` in one recipe's tags (merging if `to` already exists). */
export function renameInList(tags: string[], from: string, to: string): string[] {
  return cleanTags(tags.map((t) => (t === from ? to : t)));
}
