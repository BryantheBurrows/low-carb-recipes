// client/src/features/shoppingList/db.ts
/** Shopping list persistence (IndexedDB store `shoppingList`, see favorites/db.ts). Works offline. */
import { getDB, type ListRecipe } from '@/features/favorites/db';
import type { Meal } from '@/lib/types';

export type { ListRecipe };

/** Add a recipe (or update its servings if it's already on the list). */
export async function addToList(meal: Meal, servings?: number): Promise<void> {
  const db = await getDB();
  const existing = await db.get('shoppingList', meal.id);
  await db.put('shoppingList', {
    id: meal.id,
    name: meal.name,
    thumbnail: meal.thumbnail,
    servings: servings ?? meal.servings ?? 1,
    baseServings: meal.servings,
    ingredients: meal.ingredients,
    addedAt: existing?.addedAt ?? Date.now(),
  });
}

export async function setListServings(id: string, servings: number): Promise<void> {
  const db = await getDB();
  const existing = await db.get('shoppingList', id);
  if (existing) await db.put('shoppingList', { ...existing, servings });
}

export async function removeFromList(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('shoppingList', id);
}

/** Oldest first, so the list reads in the order recipes were added. */
export async function getList(): Promise<ListRecipe[]> {
  const db = await getDB();
  return db.getAllFromIndex('shoppingList', 'by-addedAt');
}

export async function clearList(): Promise<void> {
  const db = await getDB();
  await db.clear('shoppingList');
}

/** Put several recipes on the list at once (used by "Add week to shopping list"). Servings are replaced. */
export async function putManyOnList(recipes: Omit<ListRecipe, 'addedAt'>[]): Promise<void> {
  const db = await getDB();
  const tx = db.transaction('shoppingList', 'readwrite');
  for (const r of recipes) {
    const existing = await tx.store.get(r.id);
    await tx.store.put({ ...r, addedAt: existing?.addedAt ?? Date.now() });
  }
  await tx.done;
}
