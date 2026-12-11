// client/src/features/shoppingList/aggregate.ts
/**
 * Combine ingredients from several recipes into one shopping list
 * (pure logic, unit-tested in aggregate.test.ts).
 *
 * - Each recipe is scaled to the servings chosen for it.
 * - Same ingredient + same unit are added up: 2 tbsp butter + 6 tbsp butter = 8 tbsp butter.
 *   In metric, ml/l and g/kg share a base unit, so they always combine.
 * - Different units for the same ingredient stay as separate amounts on one line
 *   ("1 cup + 2 tbsp"), since converting volume to weight needs density data.
 */
import { formatQuantity, parseMeasure, quantityFor } from '@/lib/quantities';
import type { Quantity } from '@/lib/types';
import type { UnitSystem } from '@/lib/units';
import type { ListRecipe } from './db';

export interface ListItem {
  /** Stable id for the "checked" state: the normalised ingredient name. */
  key: string;
  name: string;
  /** Summed amounts, one per unit. */
  quantities: Quantity[];
  /** Amounts that couldn't be parsed, kept as text ("to taste"). */
  notes: string[];
  /** Display text: "8 tbsp", "1 cup + 2 tbsp", "to taste". */
  amount: string;
  /** Names of the recipes that need this ingredient. */
  recipes: string[];
}

export function aggregateList(recipes: ListRecipe[], system: UnitSystem): ListItem[] {
  const items = new Map<string, Omit<ListItem, 'amount'> & { byUnit: Map<string, number> }>();

  for (const recipe of recipes) {
    const factor = recipe.baseServings ? recipe.servings / recipe.baseServings : 1;
    for (const ing of recipe.ingredients) {
      const key = ing.name.trim().toLowerCase();
      let item = items.get(key);
      if (!item) {
        item = { key, name: ing.name.trim(), quantities: [], notes: [], recipes: [], byUnit: new Map() };
        items.set(key, item);
      }
      if (!item.recipes.includes(recipe.name)) item.recipes.push(recipe.name);

      // Structured amount, else the older saved text ("1 ½ tbsp"), else the original measure.
      const q = quantityFor(ing, system) ?? parseMeasure((system === 'metric' ? ing.metric : ing.us) ?? ing.measure);
      if (q) item.byUnit.set(q.unit, (item.byUnit.get(q.unit) ?? 0) + q.amount * factor);
      else if (ing.measure.trim() && !item.notes.includes(ing.measure.trim())) item.notes.push(ing.measure.trim());
    }
  }

  return [...items.values()]
    .map(({ byUnit, ...item }) => {
      const quantities = [...byUnit].map(([unit, amount]) => ({ amount, unit }));
      const parts = [...quantities.map((q) => formatQuantity(q, system)), ...item.notes];
      return { ...item, quantities, amount: parts.join(' + ') };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** CSV with a header row; fields are quoted and quotes doubled (RFC 4180). */
export function toCsv(items: ListItem[], checked: Set<string>): string {
  const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const rows = [['Ingredient', 'Amount', 'Recipes', 'Got it']];
  for (const i of items) rows.push([i.name, i.amount, i.recipes.join('; '), checked.has(i.key) ? 'yes' : 'no']);
  return rows.map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';
}

export function toJson(items: ListItem[], checked: Set<string>, recipes: ListRecipe[], system: UnitSystem): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      units: system,
      recipes: recipes.map((r) => ({ id: r.id, name: r.name, servings: r.servings })),
      items: items.map((i) => ({
        name: i.name,
        amount: i.amount,
        quantities: i.quantities.map((q) => ({ amount: Math.round(q.amount * 1000) / 1000, unit: q.unit })),
        notes: i.notes,
        recipes: i.recipes,
        checked: checked.has(i.key),
      })),
    },
    null,
    2,
  );
}

/** Plain text for copying or sharing: "☐ 8 tbsp butter". */
export function toText(items: ListItem[], checked: Set<string>): string {
  return items.map((i) => `${checked.has(i.key) ? '☑' : '☐'} ${i.amount ? `${i.amount} ` : ''}${i.name}`).join('\n');
}
