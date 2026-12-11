// client/src/features/data/saveRecipes.ts
/**
 * Save imported recipes as favorites. Recipes from other apps get a local id
 * ("local-…") and live only on this device; recipes from this app's own
 * exports keep their Spoonacular id. Duplicates (same id, or a local recipe
 * with the same name) are skipped; their tags are added to the existing copy.
 */
import { getDB, type FavoriteRecord } from '@/features/favorites/db';
import { cleanTags } from '@/features/favorites/tags';
import type { Meal } from '@/lib/types';
import { SPOONACULAR_ID, toMeal } from './sanitize';
import type { ImportedRecipe } from './types';

export const newLocalId = () =>
  `local-${typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`}`;

/** Fill in net carbs (carbs − fiber) and the card's carb figure when the source only had totals. */
export function withNetCarbs(meal: Meal): Meal {
  const n = meal.nutrition;
  if (!n) return meal;
  const netCarbs = n.netCarbs ?? (n.carbs !== undefined && n.fiber !== undefined ? Math.round(Math.max(0, n.carbs - n.fiber) * 10) / 10 : undefined);
  return { ...meal, carbs: meal.carbs ?? n.carbs, nutrition: { ...n, netCarbs } };
}

export const nameKey = (name: string) => name.trim().toLowerCase().replace(/\s+/g, ' ');

export async function saveImportedRecipes(recipes: ImportedRecipe[], extraTag?: string): Promise<{ added: number; duplicates: number }> {
  const db = await getDB();
  const tx = db.transaction('favorites', 'readwrite');
  const all = await tx.store.getAll();
  const byLocalName = new Map(all.filter((f) => f.id.startsWith('local-')).map((f) => [nameKey(f.name), f]));
  let added = 0;
  let duplicates = 0;
  let savedAt = Date.now();

  for (const r of recipes) {
    const keepId = r.id && SPOONACULAR_ID.test(r.id) ? r.id : undefined;
    const existing = keepId ? await tx.store.get(keepId) : byLocalName.get(nameKey(r.name));
    const tags = cleanTags([...(r.userTags ?? []), ...(extraTag && !keepId ? [extraTag] : [])]);
    if (existing) {
      duplicates++;
      if (tags.length) await tx.store.put({ ...existing, userTags: cleanTags([...(existing.userTags ?? []), ...tags]) });
      continue;
    }
    const id = keepId ?? newLocalId();
    const record: FavoriteRecord = { ...withNetCarbs(toMeal(r, id)), userTags: tags, complete: true, savedAt: savedAt++ };
    await tx.store.put(record);
    if (!keepId) byLocalName.set(nameKey(r.name), record);
    added++;
  }
  await tx.done;
  return { added, duplicates };
}
