// client/src/lib/loadMeal.ts
/** Loading one recipe for the recipe page and Cook mode, with offline fallbacks. */
import { LOCAL_ID } from '@/features/data/sanitize';
import { favoriteToMeal, getFavorite } from '@/features/favorites/db';
import { getRecent } from '@/features/favorites/recent';
import { api, ApiError } from './api';
import type { Meal } from './types';

export interface DetailResult {
  meal: Meal;
  /** Where the recipe came from when the network (and SW cache) failed: IndexedDB copies. */
  source: 'network' | 'favorites' | 'recent' | 'local';
}

/**
 * Data source order: React Query memory -> network (the SW serves a cached
 * copy when offline) -> the full copy saved in IndexedDB favorites -> the
 * copy saved automatically when the recipe was last opened.
 */
export async function loadMeal(id: string, signal: AbortSignal): Promise<DetailResult> {
  // Imported recipes exist only on this device.
  if (LOCAL_ID.test(id)) {
    const fav = await getFavorite(id);
    if (!fav) throw new ApiError('Recipe not found', 404);
    return { meal: favoriteToMeal(fav), source: 'local' };
  }
  try {
    return { meal: await api.meal(id, signal), source: 'network' };
  } catch (err) {
    const fav = await getFavorite(id).catch(() => undefined);
    if (fav?.complete) return { meal: favoriteToMeal(fav), source: 'favorites' };
    const recent = await getRecent(id).catch(() => undefined);
    if (recent) {
      const { viewedAt: _viewedAt, ...meal } = recent;
      return { meal, source: 'recent' };
    }
    throw err;
  }
}

/** Split the server's newline-separated instructions into readable steps. */
export function toSteps(instructions: string): string[] {
  return instructions
    .split(/\r?\n+/)
    .map((s) => s.replace(/^(step\s*\d+[:.)]?|\d+[.)])\s*/i, '').trim())
    .filter((s) => s.length > 1);
}

