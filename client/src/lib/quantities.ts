// client/src/lib/quantities.ts
/**
 * Scaling and formatting of structured ingredient quantities.
 *
 * The server sends each ingredient as { amount, unit } in both US and metric
 * (metric already converted to ml / g). Everything that depends on the user's
 * choices — servings and unit system — happens here, so it works offline and
 * is unit-tested (quantities.test.ts).
 */
import type { Ingredient, Quantity } from './types';
import type { UnitSystem } from './units';

/** Kitchen fractions for US measures: 0.333 -> "⅓", 1.5 -> "1 ½". */
const FRACTIONS: [number, string][] = [
  [1 / 8, '⅛'], [1 / 4, '¼'], [1 / 3, '⅓'], [3 / 8, '⅜'], [1 / 2, '½'],
  [5 / 8, '⅝'], [2 / 3, '⅔'], [3 / 4, '¾'], [7 / 8, '⅞'],
];

export function formatUsAmount(amount: number): string {
  const whole = Math.floor(amount);
  const frac = amount - whole;
  if (frac < 0.04) return String(whole === 0 ? Math.round(amount * 100) / 100 : whole);
  if (frac > 0.96) return String(whole + 1);
  const match = FRACTIONS.find(([v]) => Math.abs(v - frac) < 0.04);
  if (!match) return String(Math.round(amount * 100) / 100);
  return whole > 0 ? `${whole} ${match[1]}` : match[1];
}

/** Whole numbers from 10 up (236.59 -> 237), one decimal below (2.25 -> 2.3). */
export function formatMetricAmount(amount: number): string {
  return amount >= 10 ? String(Math.round(amount)) : String(Math.round(amount * 10) / 10);
}

/** Bigger metric units for big amounts: 1500 g -> 1.5 kg, 1200 ml -> 1.2 l. */
export function normalizeMetric(q: Quantity): Quantity {
  if (q.unit === 'g' && q.amount >= 1000) return { amount: q.amount / 1000, unit: 'kg' };
  if (q.unit === 'ml' && q.amount >= 1000) return { amount: q.amount / 1000, unit: 'l' };
  return q;
}

/** "cup" -> "cups" above 1; other units are written the same either way. */
function unitLabel(unit: string, amount: number): string {
  return unit === 'cup' && amount > 1 ? 'cups' : unit;
}

export function scaleQuantity(q: Quantity, factor: number): Quantity {
  return { amount: q.amount * factor, unit: q.unit };
}

export function formatQuantity(q: Quantity, system: UnitSystem, factor = 1): string {
  let scaled = scaleQuantity(q, factor);
  if (system === 'metric') {
    scaled = normalizeMetric(scaled);
    return `${formatMetricAmount(scaled.amount)} ${scaled.unit}`.trim();
  }
  return `${formatUsAmount(scaled.amount)} ${unitLabel(scaled.unit, scaled.amount)}`.trim();
}

/**
 * Parse a text measure from older saved favorites: "1.5 lbs" -> { 1.5, "lbs" },
 * "1 ½ tbsp" -> { 1.5, "tbsp" }, "¼ cup" -> { 0.25, "cup" }.
 */
export function parseMeasure(text: string): Quantity | undefined {
  const vulgar: Record<string, number> = { '⅛': 1 / 8, '¼': 1 / 4, '⅓': 1 / 3, '⅜': 3 / 8, '½': 1 / 2, '⅝': 5 / 8, '⅔': 2 / 3, '¾': 3 / 4, '⅞': 7 / 8 };
  const m = text.trim().match(/^(\d+(?:\.\d+)?)?\s*([⅛¼⅓⅜½⅝⅔¾⅞])?\s*(.*)$/);
  if (!m || (m[1] === undefined && m[2] === undefined)) return undefined;
  const amount = (m[1] ? Number(m[1]) : 0) + (m[2] ? vulgar[m[2]]! : 0);
  return amount > 0 ? { amount, unit: m[3]!.trim() } : undefined;
}

/** The structured quantity to use for an ingredient in a unit system, if any. */
export function quantityFor(ingredient: Ingredient, system: UnitSystem): Quantity | undefined {
  return ingredient.quantity?.[system] ?? ingredient.quantity?.us ?? ingredient.quantity?.metric;
}

/**
 * The text to show for an ingredient, scaled by `factor` (target / original servings).
 * Order: structured quantity -> older saved text (scaled when parseable) -> original measure.
 */
export function measureFor(ingredient: Ingredient, system: UnitSystem, factor = 1): string {
  const exact = ingredient.quantity?.[system];
  if (exact) return formatQuantity(exact, system, factor);
  const text = (system === 'metric' ? ingredient.metric : ingredient.us) ?? ingredient.measure;
  if (factor === 1) return text;
  const parsed = parseMeasure(text);
  return parsed ? `${system === 'metric' ? formatMetricAmount(parsed.amount * factor) : formatUsAmount(parsed.amount * factor)} ${parsed.unit}`.trim() : text;
}
