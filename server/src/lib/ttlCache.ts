// server/src/lib/ttlCache.ts
/**
 * Tiny in-memory TTL cache with request de-duplication and stale fallback.
 *
 * - Entries are fresh for `ttlMs` after being written.
 * - After that they are kept for another `staleMs`. If reloading fails (for
 *   example, the recipe quota is used up), the stale copy is served instead of
 *   an error. Old recipes beat no recipes.
 * - `getOrLoad` coalesces concurrent misses for the same key into ONE upstream
 *   request (avoids a thundering herd when the cache expires under load).
 * - Bounded by `maxEntries`; the oldest entry (Map insertion order) is evicted.
 *
 * It is per-process: if you scale horizontally, swap this for Redis.
 */
export type CacheStatus = 'HIT' | 'MISS' | 'STALE';

export class TtlCache<V> {
  private readonly store = new Map<string, { value: V; expiresAt: number }>();
  private readonly inflight = new Map<string, Promise<V>>();

  constructor(
    private readonly ttlMs: number,
    private readonly maxEntries = 500,
    private readonly staleMs = 0,
  ) {}

  /** A fresh value, or undefined. */
  get(key: string): V | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    const now = Date.now();
    if (now > entry.expiresAt + this.staleMs) {
      this.store.delete(key);
      return undefined;
    }
    return now > entry.expiresAt ? undefined : entry.value;
  }

  /** A fresh or stale value, or undefined. */
  getStale(key: string): V | undefined {
    const entry = this.store.get(key);
    if (!entry || Date.now() > entry.expiresAt + this.staleMs) return undefined;
    return entry.value;
  }

  set(key: string, value: V): void {
    if (!this.store.has(key) && this.store.size >= this.maxEntries) {
      const oldest = this.store.keys().next().value;
      if (oldest !== undefined) this.store.delete(oldest);
    }
    this.store.delete(key); // re-insert so recently written keys are evicted last
    this.store.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }

  /**
   * Returns [value, status]. On a miss the loader runs; if it throws and a
   * stale copy exists, that copy is returned with status 'STALE'.
   */
  async getOrLoad(key: string, loader: () => Promise<V>): Promise<[V, CacheStatus]> {
    const cached = this.get(key);
    if (cached !== undefined) return [cached, 'HIT'];

    let pending = this.inflight.get(key);
    if (!pending) {
      pending = loader()
        .then((value) => {
          this.set(key, value);
          return value;
        })
        .finally(() => this.inflight.delete(key));
      this.inflight.set(key, pending);
    }
    try {
      return [await pending, 'MISS'];
    } catch (err) {
      const stale = this.getStale(key);
      if (stale !== undefined) return [stale, 'STALE'];
      throw err;
    }
  }

  clear(): void {
    this.store.clear();
  }
}
