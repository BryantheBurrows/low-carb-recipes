// client/src/lib/types.ts
/** Provider-neutral domain types. The server maps Spoonacular's responses into these. */

export interface MealSummary {
  id: string;
  name: string;
  thumbnail: string;
  /** Meal type, e.g. "Main Course". */
  category?: string;
  /** Cuisine, e.g. "Mediterranean". */
  area?: string;
  /** Grams of carbohydrate per serving. */
  carbs?: number;
  readyInMinutes?: number;
}

/** A structured amount, e.g. { amount: 1.5, unit: "tbsp" }. Unit "" means a plain count. */
export interface Quantity {
  amount: number;
  unit: string;
}

export interface Ingredient {
  name: string;
  /** The recipe's original measure as text (fallback when no structured quantity exists). */
  measure: string;
  /** Structured amounts in both systems; scaled and formatted by lib/quantities.ts. */
  quantity?: { us?: Quantity; metric?: Quantity };
  /** Preformatted text saved by an earlier version (older favorites only). */
  us?: string;
  metric?: string;
}

/** Per-serving nutrition (grams, except calories in kcal). */
export interface Nutrition {
  calories?: number;
  carbs?: number;
  /** Carbs minus fiber. */
  netCarbs?: number;
  fiber?: number;
  protein?: number;
  fat?: number;
}

export interface Meal extends MealSummary {
  instructions: string;
  ingredients: Ingredient[];
  /** Diet labels, e.g. "Ketogenic", "Gluten Free". */
  tags: string[];
  youtube?: string;
  source?: string;
  servings?: number;
  nutrition?: Nutrition;
}

export interface Category {
  id: string;
  name: string;
  thumbnail: string;
  description: string;
}

/** A page of low-carb results plus the carb cap the server applied. */
export interface MealList {
  meals: MealSummary[];
  maxCarbs: number;
}

/** True when a summary actually carries full recipe details. */
export function isFullMeal(meal: MealSummary | Meal): meal is Meal {
  return Array.isArray((meal as Meal).ingredients) && typeof (meal as Meal).instructions === 'string';
}

/** A grocery store near the user (OpenStreetMap data). */
export interface Store {
  id: string;
  name: string;
  /** "Supermarket", "Grocery", "Greengrocer" or "Health food". */
  kind: string;
  address?: string;
  openingHours?: string;
  lat: number;
  lon: number;
  distanceKm: number;
}

export interface StoreList {
  stores: Store[];
  radiusKm: number;
  attribution: string;
}
