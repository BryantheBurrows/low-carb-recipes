// client/src/features/data/backup.ts
/**
 * Full backup and restore of everything this app keeps on the device:
 * favorites (with your tags and offline copies), the shopping list, the meal
 * plan and the US/metric setting. Also reads this app's "recipes" JSON export.
 *
 *   { "app": "low-carb-recipes", "kind": "backup", "version": 1, "exportedAt": "...",
 *     "favorites": [...], "shoppingList": [...], "mealPlan": [...], "settings": { "units": "metric" } }
 */
import { getDB, type FavoriteRecord, type ListRecipe, type MealSlot, type PlanEntry } from '@/features/favorites/db';
import { cleanTags } from '@/features/favorites/tags';
import { isISODate } from '@/features/mealPlan/week';
import type { Ingredient } from '@/lib/types';
import type { UnitSystem } from '@/lib/units';
import { ingredient, isObj, isRecipeId, num, recipe, toMeal } from './sanitize';
import { clip, LIMITS, safeImageUrl, type ImportedRecipe } from './types';

export const APP_ID = 'low-carb-recipes';

export interface BackupData {
  favorites: FavoriteRecord[];
  shoppingList: ListRecipe[];
  mealPlan: PlanEntry[];
  units?: UnitSystem;
}

export async function createBackup(units: UnitSystem): Promise<string> {
  const db = await getDB();
  const [favorites, shoppingList, mealPlan] = await Promise.all([db.getAll('favorites'), db.getAll('shoppingList'), db.getAll('mealPlan')]);
  return JSON.stringify(
    { app: APP_ID, kind: 'backup', version: 1, exportedAt: new Date().toISOString(), favorites, shoppingList, mealPlan, settings: { units } },
    null,
    2,
  );
}

/** This app's JSON export of selected recipes (re-importable, readable by other tools). */
export function recipesToJson(recipes: (FavoriteRecord | (ImportedRecipe & { id: string }))[]): string {
  return JSON.stringify({ app: APP_ID, kind: 'recipes', version: 1, exportedAt: new Date().toISOString(), recipes }, null, 2);
}

const SLOTS: MealSlot[] = ['breakfast', 'lunch', 'dinner', 'snack'];
const ingredients = (v: unknown): Ingredient[] =>
  Array.isArray(v) ? v.slice(0, LIMITS.ingredients).map(ingredient).filter((i): i is Ingredient => !!i) : [];

function favorite(v: unknown): FavoriteRecord | undefined {
  const r = recipe(v);
  if (!r || !r.id || !isObj(v)) return undefined;
  const meal = toMeal(r, r.id);
  return {
    ...meal,
    userTags: r.userTags,
    complete: v.complete === true && meal.ingredients.length > 0,
    savedAt: num(v.savedAt, 0, 1e14) ?? Date.now(),
  };
}

function listRecipe(v: unknown): ListRecipe | undefined {
  if (!isObj(v) || !isRecipeId(v.id)) return undefined;
  const name = clip(v.name, 200).trim();
  const servings = num(v.servings, 1, 500);
  if (!name || !servings) return undefined;
  return {
    id: v.id,
    name,
    thumbnail: safeImageUrl(v.thumbnail),
    servings,
    baseServings: num(v.baseServings, 1, 500),
    ingredients: ingredients(v.ingredients),
    addedAt: num(v.addedAt, 0, 1e14) ?? Date.now(),
  };
}

function planEntry(v: unknown): PlanEntry | undefined {
  if (!isObj(v) || !isRecipeId(v.recipeId)) return undefined;
  const id = clip(v.id, 80);
  const date = clip(v.date, 10);
  const slot = SLOTS.find((s) => s === v.slot);
  const name = clip(v.name, 200).trim();
  const servings = num(v.servings, 1, 500);
  if (!id || !/^[\w-]+$/.test(id) || !isISODate(date) || !slot || !name || !servings) return undefined;
  return {
    id,
    date,
    slot,
    recipeId: v.recipeId,
    name,
    thumbnail: safeImageUrl(v.thumbnail),
    servings,
    baseServings: num(v.baseServings, 1, 500),
    carbs: num(v.carbs, 0, 2000),
    netCarbs: num(v.netCarbs, 0, 2000),
    ingredients: ingredients(v.ingredients),
    addedAt: num(v.addedAt, 0, 1e14) ?? Date.now(),
  };
}

const many = <T>(v: unknown, fn: (x: unknown) => T | undefined): { items: T[]; skipped: number } => {
  if (!Array.isArray(v)) return { items: [], skipped: 0 };
  const items = v.slice(0, LIMITS.recipes * 5).map(fn).filter((x): x is T => x !== undefined);
  return { items, skipped: Math.min(v.length, LIMITS.recipes * 5) - items.length + Math.max(0, v.length - LIMITS.recipes * 5) };
};

export type ParsedJson =
  | { kind: 'backup'; data: BackupData; skipped: number }
  | { kind: 'recipes'; recipes: ImportedRecipe[]; skipped: number };

/** Recognise a backup, this app's recipe export, a bare array of recipes, or one recipe object. */
export function parseJsonImport(text: string): ParsedJson {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error('This file is not valid JSON.');
  }
  if (isObj(json) && (Array.isArray(json.favorites) || Array.isArray(json.mealPlan) || Array.isArray(json.shoppingList))) {
    const f = many(json.favorites, favorite);
    const l = many(json.shoppingList, listRecipe);
    const p = many(json.mealPlan, planEntry);
    const settings = isObj(json.settings) ? json.settings : {};
    const units = settings.units === 'us' || settings.units === 'metric' ? settings.units : undefined;
    return { kind: 'backup', data: { favorites: f.items, shoppingList: l.items, mealPlan: p.items, units }, skipped: f.skipped + l.skipped + p.skipped };
  }
  const list = isObj(json) && Array.isArray(json.recipes) ? json.recipes : Array.isArray(json) ? json : [json];
  const r = many(list, recipe);
  if (r.items.length === 0) throw new Error('No recipes were found in this JSON file.');
  return { kind: 'recipes', recipes: r.items.slice(0, LIMITS.recipes), skipped: r.skipped };
}

/**
 * Restore a backup. "merge" keeps what's on the device and adds the backup
 * (favorites present in both keep their details; tags are combined).
 * "replace" first clears favorites, shopping list and meal plan.
 */
export async function applyBackup(data: BackupData, mode: 'merge' | 'replace'): Promise<{ favorites: number; shoppingList: number; mealPlan: number }> {
  const db = await getDB();
  const tx = db.transaction(['favorites', 'shoppingList', 'mealPlan'], 'readwrite');
  const favs = tx.objectStore('favorites');
  const list = tx.objectStore('shoppingList');
  const plan = tx.objectStore('mealPlan');
  if (mode === 'replace') await Promise.all([favs.clear(), list.clear(), plan.clear()]);

  for (const f of data.favorites) {
    const existing = mode === 'merge' ? await favs.get(f.id) : undefined;
    if (existing) {
      const userTags = cleanTags([...(existing.userTags ?? []), ...(f.userTags ?? [])]);
      await favs.put(existing.complete || !f.complete ? { ...existing, userTags } : { ...existing, ...f, userTags, savedAt: existing.savedAt });
    } else await favs.put(f);
  }
  for (const r of data.shoppingList) if (mode === 'replace' || !(await list.get(r.id))) await list.put(r);
  for (const e of data.mealPlan) if (mode === 'replace' || !(await plan.get(e.id))) await plan.put(e);
  await tx.done;
  return { favorites: data.favorites.length, shoppingList: data.shoppingList.length, mealPlan: data.mealPlan.length };
}
