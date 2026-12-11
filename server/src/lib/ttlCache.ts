// server/src/lib/ttlCache.ts
/**
 * Tiny in-memory TTL cache with request de-duplication.
 *
 * - Entries expire `ttlMs` after being written.
 * - `getOrLoad` coalesces concurrent misses for the same key into ONE upstream
 *   request (avoids a thundering herd when the cache expires under load).
 * - Bounded by `maxEntries`; the oldest entry (Map insertion order) is evicted.
 *
 * It is per-process: if you scale horizontally, swap this for Redis.
 */
export class TtlCache<V> {
  private readonly store = new Map<string, { value: V; expiresAt: number }>();
  private readonly inflight = new Map<string, Promise<V>>();

  constructor(
    private readonly ttlMs: number,
    private readonly maxEntries = 500,
  ) {}

  get(key: string): V | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }
    return entry.value;
  }

  set(key: string, value: V): void {
    if (!this.store.has(key) && this.store.size >= this.maxEntries) {
      const oldest = this.store.keys().next().value;
      if (oldest !== undefined) this.store.delete(oldest);
    }
    this.store.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }

  /** Returns [value, hit] — `hit` is true when served from memory. */
  async getOrLoad(key: string, loader: () => Promise<V>): Promise<[V, boolean]> {
    const cached = this.get(key);
    if (cached !== undefined) return [cached, true];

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
    return [await pending, false];
  }

  clear(): void {
    this.store.clear();
  }
}
