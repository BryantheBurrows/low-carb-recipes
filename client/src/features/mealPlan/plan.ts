// client/src/features/mealPlan/plan.ts
/** Pure helpers for the planner (unit-tested in mealPlan.test.ts). */
import type { ListRecipe } from '@/features/shoppingList/db';
import type { PlanEntry } from './db';

/**
 * Carbs one person eats on each day: the per-serving net carbs (or total carbs
 * when net isn't known) of every planned meal, added up. `estimated` is true
 * when some meal had no carb data.
 */
export function dailyCarbs(entries: PlanEntry[]): Map<string, { grams: number; estimated: boolean }> {
  const totals = new Map<string, { grams: number; estimated: boolean }>();
  for (const e of entries) {
    const t = totals.get(e.date) ?? { grams: 0, estimated: false };
    const g = e.netCarbs ?? e.carbs;
    if (g === undefined) t.estimated = true;
    else t.grams = Math.round((t.grams + g) * 10) / 10;
    totals.set(e.date, t);
  }
  return totals;
}

/**
 * Turn planned meals into shopping-list recipes: the same recipe planned more
 * than once becomes one entry whose servings are the total.
 */
export function planToList(entries: PlanEntry[]): Omit<ListRecipe, 'addedAt'>[] {
  const byRecipe = new Map<string, Omit<ListRecipe, 'addedAt'>>();
  for (const e of entries) {
    const existing = byRecipe.get(e.recipeId);
    if (existing) existing.servings += e.servings;
    else
      byRecipe.set(e.recipeId, {
        id: e.recipeId,
        name: e.name,
        thumbnail: e.thumbnail,
        servings: e.servings,
        baseServings: e.baseServings,
        ingredients: e.ingredients,
      });
  }
  return [...byRecipe.values()];
}
