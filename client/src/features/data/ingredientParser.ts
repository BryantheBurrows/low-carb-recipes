// client/src/features/data/ingredientParser.ts
/**
 * Turn a free-text ingredient line from another app into structured data:
 *   "1 1/2 cups almond flour"  -> { name: "almond flour", measure: "1 1/2 cups", quantity: { us: 1.5 cup, metric: 360 ml } }
 *   "200 g feta, crumbled"     -> { name: "feta, crumbled", measure: "200 g", quantity: { metric: 200 g } }
 *   "Salt and pepper to taste" -> { name: "Salt and pepper to taste", measure: "" }
 * Unit-tested in data.test.ts.
 */
import type { Ingredient, Quantity } from '@/lib/types';

const VULGAR: Record<string, number> = { '⅛': 1 / 8, '¼': 1 / 4, '⅓': 1 / 3, '⅜': 3 / 8, '½': 1 / 2, '⅝': 5 / 8, '⅔': 2 / 3, '¾': 3 / 4, '⅞': 7 / 8 };

/** Spoken unit -> canonical unit and system. */
const UNITS: Record<string, { unit: string; system: 'us' | 'metric' | 'count' }> = {};
const def = (names: string[], unit: string, system: 'us' | 'metric' | 'count') => names.forEach((n) => (UNITS[n] = { unit, system }));
def(['cup', 'cups', 'c'], 'cup', 'us');
def(['tbsp', 'tbsps', 'tbs', 'tablespoon', 'tablespoons', 'T'], 'tbsp', 'us');
def(['tsp', 'tsps', 'teaspoon', 'teaspoons', 't'], 'tsp', 'us');
def(['oz', 'ounce', 'ounces'], 'oz', 'us');
def(['lb', 'lbs', 'pound', 'pounds'], 'lb', 'us');
def(['fl oz', 'fluid ounce', 'fluid ounces'], 'fl oz', 'us');
def(['pint', 'pints'], 'pint', 'us');
def(['quart', 'quarts', 'qt'], 'quart', 'us');
def(['g', 'gram', 'grams', 'gr'], 'g', 'metric');
def(['kg', 'kilogram', 'kilograms'], 'kg', 'metric');
def(['ml', 'milliliter', 'milliliters', 'millilitre', 'millilitres'], 'ml', 'metric');
def(['l', 'liter', 'liters', 'litre', 'litres'], 'l', 'metric');
for (const w of ['clove', 'cloves', 'pinch', 'pinches', 'can', 'cans', 'slice', 'slices', 'large', 'medium', 'small', 'bunch', 'bunches', 'stalk', 'stalks', 'sprig', 'sprigs', 'handful', 'handfuls', 'piece', 'pieces', 'head', 'heads', 'dash', 'dashes', 'package', 'packages', 'fillet', 'fillets'])
  def([w], w, 'count');

/** US -> metric factors (same values as server/src/lib/measures.ts). */
const US_TO_METRIC: Record<string, { factor: number; unit: 'ml' | 'g' }> = {
  cup: { factor: 240, unit: 'ml' }, tbsp: { factor: 15, unit: 'ml' }, tsp: { factor: 5, unit: 'ml' },
  oz: { factor: 28.35, unit: 'g' }, lb: { factor: 453.6, unit: 'g' }, 'fl oz': { factor: 29.57, unit: 'ml' },
  pint: { factor: 473, unit: 'ml' }, quart: { factor: 946, unit: 'ml' },
};
/** Metric -> US for display in US mode: grams as oz, ml as cups/tbsp/tsp. */
function metricToUs(q: Quantity): Quantity {
  if (q.unit === 'g') return { amount: q.amount / 28.35, unit: 'oz' };
  if (q.unit === 'ml') {
    if (q.amount >= 60) return { amount: q.amount / 240, unit: 'cup' };
    if (q.amount >= 15) return { amount: q.amount / 15, unit: 'tbsp' };
    return { amount: q.amount / 5, unit: 'tsp' };
  }
  return q;
}

const round4 = (n: number) => Math.round(n * 10_000) / 10_000;

/** Read a leading amount: "1", "1.5", "1,5", "1/2", "1 1/2", "1½", "½", "1-2" (first number of a range). */
function readAmount(text: string): { amount: number; rest: string } | undefined {
  const m = text.match(
    /^\s*(?:(\d+)\s+(\d+)\/(\d+)|(\d+)\/(\d+)|(\d+(?:[.,]\d+)?)\s*([⅛¼⅓⅜½⅝⅔¾⅞])?|([⅛¼⅓⅜½⅝⅔¾⅞]))(?:\s*(?:-|–|to)\s*\d+(?:[.,]\d+)?(?:\/\d+)?)?\s*/,
  );
  if (!m) return undefined;
  let amount: number;
  if (m[1]) amount = Number(m[1]) + Number(m[2]) / Number(m[3]);
  else if (m[4]) amount = Number(m[4]) / Number(m[5]);
  else if (m[6]) amount = Number(m[6].replace(',', '.')) + (m[7] ? VULGAR[m[7]]! : 0);
  else amount = VULGAR[m[8]!]!;
  if (!Number.isFinite(amount) || amount <= 0) return undefined;
  return { amount, rest: text.slice(m[0].length) };
}

export function parseIngredientLine(raw: string): Ingredient {
  // Strip list bullets ("- ", "* ", "• "), and list numbers ("1. ") only when an amount follows ("1. 2 cups flour").
  const line = raw
    .replace(/^\s*[-*•]\s+/, '')
    .replace(/^\s*\d+[.)]\s+(?=[\d⅛¼⅓⅜½⅝⅔¾⅞])/, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 200);
  const read = readAmount(line);
  if (!read) return { name: line, measure: '' };

  // Unit: longest match first ("fl oz" before "oz"), case-sensitive only for T/t.
  const words = read.rest.split(' ');
  let unit: (typeof UNITS)[string] | undefined;
  let used = 0;
  for (const n of [2, 1]) {
    const candidate = words.slice(0, n).join(' ').replace(/\.$/, '');
    const hit = UNITS[candidate] ?? (candidate.length > 1 ? UNITS[candidate.toLowerCase()] : undefined);
    if (hit && words.length > n) {
      unit = hit;
      used = n;
      break;
    }
  }
  const name = words.slice(used).join(' ').replace(/^of\s+/i, '').trim() || line;
  const measureText = line.slice(0, line.length - words.slice(used).join(' ').length).trim();
  const amount = round4(read.amount);

  if (!unit) return { name, measure: measureText, quantity: { us: { amount, unit: '' }, metric: { amount, unit: '' } } };
  if (unit.system === 'count') {
    return { name, measure: measureText, quantity: { us: { amount, unit: unit.unit }, metric: { amount, unit: unit.unit } } };
  }
  if (unit.system === 'us') {
    const conv = US_TO_METRIC[unit.unit]!;
    return {
      name,
      measure: measureText,
      quantity: { us: { amount, unit: unit.unit }, metric: { amount: round4(amount * conv.factor), unit: conv.unit } },
    };
  }
  // Metric: store in base units (g, ml) so amounts add up on the shopping list.
  const base: Quantity = unit.unit === 'kg' ? { amount: amount * 1000, unit: 'g' } : unit.unit === 'l' ? { amount: amount * 1000, unit: 'ml' } : { amount, unit: unit.unit };
  const us = metricToUs(base);
  return { name, measure: measureText, quantity: { metric: base, us: { amount: round4(us.amount), unit: us.unit } } };
}

/** Plain text for exports: "1 ½ cups almond flour" style, using the original measure. */
export function ingredientToLine(i: Ingredient): string {
  return `${i.measure ? `${i.measure} ` : ''}${i.name}`.trim();
}
