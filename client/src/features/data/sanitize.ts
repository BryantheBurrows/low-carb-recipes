// client/src/features/data/sanitize.ts
/**
 * Validation for imported data. Import files are untrusted: every field is
 * type-checked, strings are length-limited, numbers must be finite, image URLs
 * must be http(s) or image data URLs, and unknown fields are dropped.
 */
import { cleanTags } from '@/features/favorites/tags';
import type { Ingredient, Meal, Nutrition, Quantity } from '@/lib/types';
import { clip, LIMITS, safeImageUrl, type ImportedRecipe } from './types';

export const SPOONACULAR_ID = /^\d{1,10}$/;
export const LOCAL_ID = /^local-[a-z0-9-]{6,60}$/i;
export const isRecipeId = (id: unknown): id is string => typeof id === 'string' && (SPOONACULAR_ID.test(id) || LOCAL_ID.test(id));

type Obj = Record<string, unknown>;
export const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);

export const num = (v: unknown, min = 0, max = 1e6): number | undefined =>
  typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max ? v : undefined;

function quantity(v: unknown): Quantity | undefined {
  if (!isObj(v)) return undefined;
  const amount = num(v.amount, 0, 1e6);
  return amount !== undefined && amount > 0 ? { amount, unit: clip(v.unit, 20) } : undefined;
}

export function ingredient(v: unknown): Ingredient | undefined {
  if (!isObj(v)) return undefined;
  const name = clip(v.name, 200).trim();
  if (!name) return undefined;
  const out: Ingredient = { name, measure: clip(v.measure, 100) };
  if (isObj(v.quantity)) {
    const us = quantity(v.quantity.us);
    const metric = quantity(v.quantity.metric);
    if (us || metric) out.quantity = { ...(us && { us }), ...(metric && { metric }) };
  }
  if (typeof v.us === 'string') out.us = clip(v.us, 100);
  if (typeof v.metric === 'string') out.metric = clip(v.metric, 100);
  return out;
}

function nutrition(v: unknown): Nutrition | undefined {
  if (!isObj(v)) return undefined;
  const n: Nutrition = {
    calories: num(v.calories, 0, 20_000),
    carbs: num(v.carbs, 0, 2000),
    netCarbs: num(v.netCarbs, 0, 2000),
    fiber: num(v.fiber, 0, 2000),
    protein: num(v.protein, 0, 2000),
    fat: num(v.fat, 0, 2000),
  };
  return Object.values(n).some((x) => x !== undefined) ? n : undefined;
}

const strings = (v: unknown, max = 20) =>
  Array.isArray(v) ? v.filter((t): t is string => typeof t === 'string').map((t) => clip(t, 60)).slice(0, max) : [];

/** A recipe object from this app's JSON export/backup (or similar JSON). */
export function recipe(v: unknown): ImportedRecipe | undefined {
  if (!isObj(v)) return undefined;
  const name = clip(v.name, 200).trim();
  if (!name) return undefined;
  const ingredients = Array.isArray(v.ingredients)
    ? v.ingredients.slice(0, LIMITS.ingredients).map(ingredient).filter((i): i is Ingredient => !!i)
    : [];
  const source = clip(v.source, 2000);
  return {
    id: isRecipeId(v.id) ? v.id : undefined,
    name,
    thumbnail: safeImageUrl(v.thumbnail),
    category: clip(v.category, 60) || undefined,
    area: clip(v.area, 60) || undefined,
    carbs: num(v.carbs, 0, 2000),
    readyInMinutes: num(v.readyInMinutes, 0, 10_000),
    instructions: clip(v.instructions),
    ingredients,
    tags: strings(v.tags),
    youtube: /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(clip(v.youtube, 100)) ? clip(v.youtube, 100) : undefined,
    source: /^https?:\/\//i.test(source) ? source : undefined,
    servings: num(v.servings, 1, 500),
    nutrition: nutrition(v.nutrition),
    userTags: cleanTags(strings(v.userTags)),
  };
}

/** ImportedRecipe -> Meal with a given id. */
export function toMeal(r: ImportedRecipe, id: string): Meal {
  const { userTags: _userTags, id: _id, ...meal } = r;
  return { ...meal, id };
}
