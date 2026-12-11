// client/src/features/mealPlan/db.ts
/** Meal plan persistence (IndexedDB store `mealPlan`, see favorites/db.ts). Works offline. */
import { getDB, type MealSlot, type PlanEntry } from '@/features/favorites/db';
import type { Meal } from '@/lib/types';

export type { MealSlot, PlanEntry };

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export async function addToPlan(meal: Meal, date: string, slot: MealSlot, servings?: number): Promise<PlanEntry> {
  const entry: PlanEntry = {
    id: newId(),
    date,
    slot,
    recipeId: meal.id,
    name: meal.name,
    thumbnail: meal.thumbnail,
    servings: servings ?? meal.servings ?? 1,
    baseServings: meal.servings,
    carbs: meal.nutrition?.carbs ?? meal.carbs,
    netCarbs: meal.nutrition?.netCarbs,
    ingredients: meal.ingredients,
    addedAt: Date.now(),
  };
  const db = await getDB();
  await db.put('mealPlan', entry);
  return entry;
}

/** Move an entry to another day/slot, or change its servings. */
export async function updatePlanEntry(id: string, changes: Partial<Pick<PlanEntry, 'date' | 'slot' | 'servings'>>): Promise<void> {
  const db = await getDB();
  const existing = await db.get('mealPlan', id);
  if (existing) await db.put('mealPlan', { ...existing, ...changes });
}

export async function removeFromPlan(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('mealPlan', id);
}

/** Entries from `from` to `to` inclusive ("YYYY-MM-DD" strings sort correctly). */
export async function getPlan(from: string, to: string): Promise<PlanEntry[]> {
  const db = await getDB();
  return db.getAllFromIndex('mealPlan', 'by-date', IDBKeyRange.bound(from, to));
}
