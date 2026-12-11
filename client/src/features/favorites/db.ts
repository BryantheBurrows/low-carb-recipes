// client/src/features/favorites/db.ts
/**
 * IndexedDB persistence for favorites (via the `idb` promise wrapper).
 *
 * Why IndexedDB? It's available offline, inside service workers, is async (no
 * main-thread jank like localStorage), and can store structured objects.
 *
 * Schema (DB "recipes-pwa", version 5):
 *   favorites  keyPath "id" (Spoonacular recipe id)
 *     index by-savedAt  (sort by "recently saved")
 *     index by-name     (sort alphabetically)
 *   recent     keyPath "id": full copies of recently opened recipes, so they
 *     index by-viewedAt  open offline without being favorited (see recent.ts)
 *   shoppingList keyPath "id": recipes added to the shopping list, with the
 *     index by-addedAt   servings chosen (see features/shoppingList/db.ts)
 *   mealPlan   keyPath "id": a recipe placed on a day and meal slot
 *     index by-date      (see features/mealPlan/db.ts)
 *
 * v2: the app switched from TheMealDB to Spoonacular. Recipe ids differ
 * between the two, so v1 favorites are cleared rather than pointing at the
 * wrong recipes.
 * v3: adds the `recent` store.
 * v4: adds the `shoppingList` store.
 * v5: adds the `mealPlan` store.
 *
 * To evolve the schema, bump DB_VERSION and add an `if (oldVersion < N)` block
 * in `upgrade` — never edit existing blocks, so every user migrates in order.
 */
import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import { isFullMeal, type Meal, type MealSummary } from '@/lib/types';
import { cleanTags, normalizeTag, renameInList } from './tags';

export interface FavoriteRecord extends MealSummary {
  /** Full details, present when the meal was saved from (or later enriched by) its detail view. */
  instructions?: string;
  ingredients?: Meal['ingredients'];
  tags?: string[];
  youtube?: string;
  source?: string;
  servings?: number;
  nutrition?: Meal['nutrition'];
  /** True when the full recipe is stored, i.e. viewable offline. */
  complete: boolean;
  /** Your own tags, e.g. ["meal prep", "date night"] (normalised, see tags.ts). */
  userTags?: string[];
  savedAt: number;
}

interface RecipesDB extends DBSchema {
  favorites: {
    key: string;
    value: FavoriteRecord;
    indexes: { 'by-savedAt': number; 'by-name': string };
  };
  recent: {
    key: string;
    value: RecentRecord;
    indexes: { 'by-viewedAt': number };
  };
  shoppingList: {
    key: string;
    value: ListRecipe;
    indexes: { 'by-addedAt': number };
  };
  mealPlan: {
    key: string;
    value: PlanEntry;
    indexes: { 'by-date': string };
  };
}

export type MealSlot = 'breakfast' | 'lunch' | 'dinner' | 'snack';

/** One recipe placed on a day. A full copy of the recipe is kept so the plan works offline. */
export interface PlanEntry {
  id: string;
  /** Local calendar date, "YYYY-MM-DD". */
  date: string;
  slot: MealSlot;
  recipeId: string;
  name: string;
  thumbnail: string;
  /** Servings to cook. */
  servings: number;
  baseServings?: number;
  /** Carbs per serving (g). */
  carbs?: number;
  netCarbs?: number;
  ingredients: Meal['ingredients'];
  addedAt: number;
}

/** A recipe on the shopping list, with the servings to shop for. */
export interface ListRecipe {
  id: string;
  name: string;
  thumbnail: string;
  /** Servings to buy for. */
  servings: number;
  /** The recipe's own servings (the base for scaling); undefined = no scaling. */
  baseServings?: number;
  ingredients: Meal['ingredients'];
  addedAt: number;
}

/** A recently opened recipe, stored whole so it can be read offline. */
export interface RecentRecord extends Meal {
  viewedAt: number;
}

const DB_NAME = 'recipes-pwa';
const DB_VERSION = 5;

let dbPromise: Promise<IDBPDatabase<RecipesDB>> | null = null;

/** Lazily open (and memoise) the database connection. */
export function getDB(): Promise<IDBPDatabase<RecipesDB>> {
  if (!dbPromise) {
    dbPromise = openDB<RecipesDB>(DB_NAME, DB_VERSION, {
      upgrade(db, oldVersion, _newVersion, tx) {
        if (oldVersion < 1) {
          const store = db.createObjectStore('favorites', { keyPath: 'id' });
          store.createIndex('by-savedAt', 'savedAt');
          store.createIndex('by-name', 'name');
        }
        if (oldVersion === 1) {
          // TheMealDB ids are meaningless on Spoonacular; start fresh.
          void tx.objectStore('favorites').clear();
        }
        if (oldVersion < 3) {
          db.createObjectStore('recent', { keyPath: 'id' }).createIndex('by-viewedAt', 'viewedAt');
        }
        if (oldVersion < 4) {
          db.createObjectStore('shoppingList', { keyPath: 'id' }).createIndex('by-addedAt', 'addedAt');
        }
        if (oldVersion < 5) {
          db.createObjectStore('mealPlan', { keyPath: 'id' }).createIndex('by-date', 'date');
        }
      },
      // Another tab opened a newer version: close so its upgrade can proceed.
      blocking() {
        void dbPromise?.then((db) => db.close());
        dbPromise = null;
      },
      terminated() {
        dbPromise = null;
      },
    }).catch((err) => {
      dbPromise = null; // allow a retry on the next call
      throw err;
    });
  }
  return dbPromise;
}

/**
 * Save (or update) a favorite. If we already hold full details and are now
 * given only a summary (e.g. from a category card), the details are kept.
 * The original `savedAt` is preserved so "recently saved" order is stable.
 */
export async function saveFavorite(meal: Meal | MealSummary): Promise<FavoriteRecord> {
  const db = await getDB();
  const tx = db.transaction('favorites', 'readwrite');
  const existing = await tx.store.get(meal.id);

  const record: FavoriteRecord = isFullMeal(meal)
    ? { ...existing, ...meal, complete: true, savedAt: existing?.savedAt ?? Date.now() }
    : {
        ...existing,
        id: meal.id,
        name: meal.name,
        thumbnail: meal.thumbnail,
        category: meal.category ?? existing?.category,
        area: meal.area ?? existing?.area,
        carbs: meal.carbs ?? existing?.carbs,
        readyInMinutes: meal.readyInMinutes ?? existing?.readyInMinutes,
        complete: existing?.complete ?? false,
        savedAt: existing?.savedAt ?? Date.now(),
      };

  await tx.store.put(record);
  await tx.done;
  return record;
}

/** Refresh stored details for an existing favorite without creating new ones. */
export async function updateFavoriteDetails(meal: Meal): Promise<void> {
  const db = await getDB();
  const tx = db.transaction('favorites', 'readwrite');
  const existing = await tx.store.get(meal.id);
  if (existing) await tx.store.put({ ...existing, ...meal, complete: true });
  await tx.done;
}

/**
 * Set a recipe's tags. Tagging a recipe that isn't a favorite saves it as one,
 * since tags live on favorites.
 */
export async function setFavoriteTags(meal: Meal | MealSummary, tags: string[]): Promise<void> {
  const existing = await getFavorite(meal.id);
  const base = existing ?? (await saveFavorite(meal));
  const db = await getDB();
  await db.put('favorites', { ...base, userTags: cleanTags(tags) });
}

/** Rename a tag on every favorite (merges into `to` if it already exists). */
export async function renameTag(from: string, to: string): Promise<void> {
  const target = normalizeTag(to);
  if (!target) throw new Error('Tag name is empty');
  const db = await getDB();
  const tx = db.transaction('favorites', 'readwrite');
  for (const fav of await tx.store.getAll()) {
    if (fav.userTags?.includes(from)) await tx.store.put({ ...fav, userTags: renameInList(fav.userTags, from, target) });
  }
  await tx.done;
}

/** Remove a tag from every favorite. */
export async function deleteTag(tag: string): Promise<void> {
  const db = await getDB();
  const tx = db.transaction('favorites', 'readwrite');
  for (const fav of await tx.store.getAll()) {
    if (fav.userTags?.includes(tag)) await tx.store.put({ ...fav, userTags: fav.userTags.filter((t) => t !== tag) });
  }
  await tx.done;
}

export async function removeFavorite(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('favorites', id);
}

export async function getFavorite(id: string): Promise<FavoriteRecord | undefined> {
  const db = await getDB();
  return db.get('favorites', id);
}

/** All favorites, most recently saved first. */
export async function getAllFavorites(): Promise<FavoriteRecord[]> {
  const db = await getDB();
  const all = await db.getAllFromIndex('favorites', 'by-savedAt');
  return all.reverse();
}

export async function clearFavorites(): Promise<void> {
  const db = await getDB();
  await db.clear('favorites');
}

/** Convert a complete favorite back into a Meal for the details page. */
export function favoriteToMeal(fav: FavoriteRecord): Meal {
  return {
    id: fav.id,
    name: fav.name,
    thumbnail: fav.thumbnail,
    category: fav.category,
    area: fav.area,
    instructions: fav.instructions ?? '',
    ingredients: fav.ingredients ?? [],
    tags: fav.tags ?? [],
    youtube: fav.youtube,
    source: fav.source,
    carbs: fav.carbs,
    readyInMinutes: fav.readyInMinutes,
    servings: fav.servings,
    nutrition: fav.nutrition,
  };
}
