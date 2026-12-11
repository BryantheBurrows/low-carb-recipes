// client/src/features/favorites/recent.ts
/**
 * Recently viewed recipes, kept in IndexedDB so they open offline even if the
 * user never favorited them. Only the newest MAX_RECENT are kept.
 *
 * (The service worker also caches API responses, but that cache is shared,
 * size-limited and can be evicted; this is a dependable, structured copy.)
 */
import type { Meal } from '@/lib/types';
import { getDB, type RecentRecord } from './db';

const MAX_RECENT = 30;

export async function saveRecent(meal: Meal): Promise<void> {
  const db = await getDB();
  const tx = db.transaction('recent', 'readwrite');
  await tx.store.put({ ...meal, viewedAt: Date.now() });
  // Trim the oldest entries beyond the limit (index is ascending by time).
  const count = await tx.store.count();
  if (count > MAX_RECENT) {
    let cursor = await tx.store.index('by-viewedAt').openCursor();
    for (let extra = count - MAX_RECENT; cursor && extra > 0; extra--) {
      await cursor.delete();
      cursor = await cursor.continue();
    }
  }
  await tx.done;
}

export async function getRecent(id: string): Promise<RecentRecord | undefined> {
  const db = await getDB();
  return db.get('recent', id);
}

/** Most recently viewed first. */
export async function getAllRecent(): Promise<RecentRecord[]> {
  const db = await getDB();
  return (await db.getAllFromIndex('recent', 'by-viewedAt')).reverse();
}

export async function clearRecent(): Promise<void> {
  const db = await getDB();
  await db.clear('recent');
}
