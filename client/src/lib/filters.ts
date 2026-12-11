// client/src/lib/filters.ts
/**
 * Search filters kept in the URL (?ing=egg,spinach&cuisine=Italian&time=30),
 * so filtered views can be bookmarked, shared and navigated with Back.
 */

/** Spoonacular cuisines (the server validates against the same list). */
export const CUISINES = [
  'African', 'American', 'Asian', 'British', 'Cajun', 'Caribbean', 'Chinese', 'Eastern European', 'European',
  'French', 'German', 'Greek', 'Indian', 'Irish', 'Italian', 'Japanese', 'Jewish', 'Korean', 'Latin American',
  'Mediterranean', 'Mexican', 'Middle Eastern', 'Nordic', 'Southern', 'Spanish', 'Thai', 'Vietnamese',
] as const;

export const TIME_OPTIONS = [15, 30, 45, 60, 90] as const;

export interface SearchFilters {
  /** Lower-case ingredient names the recipe must use. */
  ingredients: string[];
  cuisine: string;
  /** Max minutes, or 0 for any. */
  maxTime: number;
}

export const EMPTY_FILTERS: SearchFilters = { ingredients: [], cuisine: '', maxTime: 0 };

export function parseIngredients(text: string): string[] {
  return [...new Set(text.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean))].slice(0, 5);
}

export function filtersFromParams(params: URLSearchParams): SearchFilters {
  const time = Number(params.get('time'));
  const cuisine = params.get('cuisine') ?? '';
  return {
    ingredients: parseIngredients(params.get('ing') ?? ''),
    cuisine: CUISINES.find((c) => c.toLowerCase() === cuisine.toLowerCase()) ?? '',
    maxTime: Number.isInteger(time) && time >= 5 && time <= 600 ? time : 0,
  };
}

/** Write filters into URL params (removing empty ones). */
export function applyFiltersToParams(params: URLSearchParams, f: SearchFilters): URLSearchParams {
  const next = new URLSearchParams(params);
  for (const [key, value] of [
    ['ing', f.ingredients.join(',')],
    ['cuisine', f.cuisine],
    ['time', f.maxTime ? String(f.maxTime) : ''],
  ] as const) {
    if (value) next.set(key, value);
    else next.delete(key);
  }
  return next;
}

/** Query string for the API (`&ingredients=..&cuisine=..&maxTime=..`), "" when no filters. */
export function filtersToApiQuery(f: SearchFilters): string {
  const p = new URLSearchParams();
  if (f.ingredients.length) p.set('ingredients', f.ingredients.join(','));
  if (f.cuisine) p.set('cuisine', f.cuisine);
  if (f.maxTime) p.set('maxTime', String(f.maxTime));
  const s = p.toString();
  return s ? `&${s}` : '';
}

export function activeFilterCount(f: SearchFilters): number {
  return (f.ingredients.length ? 1 : 0) + (f.cuisine ? 1 : 0) + (f.maxTime ? 1 : 0);
}
