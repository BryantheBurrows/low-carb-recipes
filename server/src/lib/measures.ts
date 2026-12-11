// server/src/lib/measures.ts
/**
 * Ingredient quantities as structured data: { amount, unit }.
 *
 * Spoonacular gives each ingredient a US and a "metric" measure, but its metric
 * values still use spoons, cups and ounces for many ingredients. `toQuantity`
 * converts those to millilitres and grams and normalises unit labels, so the
 * client can scale and format quantities itself (see client/src/lib/quantities.ts).
 */

export type UnitSystem = 'us' | 'metric';

export interface Quantity {
  /** Unrounded amount (rounded to 4 decimals), so scaling stays accurate. */
  amount: number;
  /** Canonical unit: "cup", "tbsp", "tsp", "oz", "lb", "ml", "g", or a count word like "cloves"; "" for plain counts. */
  unit: string;
}

export interface RawMeasure {
  amount: number;
  unitShort?: string;
  unitLong?: string;
}

/** 1 tbsp = 15 ml, 1 tsp = 5 ml, 1 cup = 240 ml, 1 oz = 28.35 g, 1 lb = 453.6 g. */
export const TO_METRIC: Record<string, { factor: number; unit: 'ml' | 'g' }> = {
  tbsp: { factor: 15, unit: 'ml' }, tbsps: { factor: 15, unit: 'ml' }, tbs: { factor: 15, unit: 'ml' },
  tablespoon: { factor: 15, unit: 'ml' }, tablespoons: { factor: 15, unit: 'ml' },
  tsp: { factor: 5, unit: 'ml' }, tsps: { factor: 5, unit: 'ml' },
  teaspoon: { factor: 5, unit: 'ml' }, teaspoons: { factor: 5, unit: 'ml' },
  cup: { factor: 240, unit: 'ml' }, cups: { factor: 240, unit: 'ml' },
  'fl. oz': { factor: 29.57, unit: 'ml' }, 'fl oz': { factor: 29.57, unit: 'ml' },
  pint: { factor: 473, unit: 'ml' }, pints: { factor: 473, unit: 'ml' },
  quart: { factor: 946, unit: 'ml' }, quarts: { factor: 946, unit: 'ml' }, qt: { factor: 946, unit: 'ml' },
  oz: { factor: 28.35, unit: 'g' }, ounce: { factor: 28.35, unit: 'g' }, ounces: { factor: 28.35, unit: 'g' },
  lb: { factor: 453.6, unit: 'g' }, lbs: { factor: 453.6, unit: 'g' },
  pound: { factor: 453.6, unit: 'g' }, pounds: { factor: 453.6, unit: 'g' },
  kg: { factor: 1000, unit: 'g' }, l: { factor: 1000, unit: 'ml' }, liter: { factor: 1000, unit: 'ml' },
  liters: { factor: 1000, unit: 'ml' }, ml: { factor: 1, unit: 'ml' }, g: { factor: 1, unit: 'g' },
  grams: { factor: 1, unit: 'g' }, gram: { factor: 1, unit: 'g' },
};

/** Canonical US unit labels: "Tbsps" -> "tbsp", "cups" -> "cup", "lbs" -> "lb". */
export function canonicalUnit(unit: string): string {
  const u = unit.trim();
  const lower = u.toLowerCase();
  if (['tbsp', 'tbsps', 'tbs', 'tablespoon', 'tablespoons'].includes(lower)) return 'tbsp';
  if (['tsp', 'tsps', 'teaspoon', 'teaspoons'].includes(lower)) return 'tsp';
  if (['cup', 'cups', 'c'].includes(lower)) return 'cup';
  if (['oz', 'ounce', 'ounces'].includes(lower)) return 'oz';
  if (['lb', 'lbs', 'pound', 'pounds'].includes(lower)) return 'lb';
  if (['fl. oz', 'fl oz', 'fluid ounce', 'fluid ounces'].includes(lower)) return 'fl oz';
  return u;
}

const round4 = (n: number) => Math.round(n * 10_000) / 10_000;

/** Structured quantity for one system, or undefined if Spoonacular gave none. */
export function toQuantity(m: RawMeasure | undefined, system: UnitSystem): Quantity | undefined {
  if (!m || typeof m.amount !== 'number' || !Number.isFinite(m.amount) || m.amount <= 0) return undefined;
  const unit = m.unitShort ?? '';
  if (system === 'us') return { amount: round4(m.amount), unit: canonicalUnit(unit) };

  const conversion = TO_METRIC[unit.trim().toLowerCase()];
  if (conversion) return { amount: round4(m.amount * conversion.factor), unit: conversion.unit };
  return { amount: round4(m.amount), unit: canonicalUnit(unit) };
}
