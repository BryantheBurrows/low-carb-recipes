import { afterEach, describe, expect, it, vi } from 'vitest';
import { TtlCache } from './ttlCache.js';

afterEach(() => vi.useRealTimers());

describe('TtlCache', () => {
  it('loads once, then serves hits until the TTL passes', async () => {
    vi.useFakeTimers();
    const cache = new TtlCache<number>(1000);
    const loader = vi.fn().mockResolvedValue(1);
    expect(await cache.getOrLoad('k', loader)).toEqual([1, 'MISS']);
    expect(await cache.getOrLoad('k', loader)).toEqual([1, 'HIT']);
    vi.advanceTimersByTime(1001);
    expect(await cache.getOrLoad('k', loader)).toEqual([1, 'MISS']);
    expect(loader).toHaveBeenCalledTimes(2);
  });

  it('coalesces concurrent misses into one load', async () => {
    const cache = new TtlCache<number>(1000);
    const loader = vi.fn().mockResolvedValue(7);
    await Promise.all([cache.getOrLoad('k', loader), cache.getOrLoad('k', loader)]);
    expect(loader).toHaveBeenCalledTimes(1);
  });

  it('serves a stale copy when reloading fails inside the stale window', async () => {
    vi.useFakeTimers();
    const cache = new TtlCache<string>(1000, 10, 5000);
    await cache.getOrLoad('k', async () => 'old');
    vi.advanceTimersByTime(2000);
    const failing = vi.fn().mockRejectedValue(new Error('quota'));
    expect(await cache.getOrLoad('k', failing)).toEqual(['old', 'STALE']);
    expect(failing).toHaveBeenCalledTimes(1); // it did try to refresh first
  });

  it('refreshes a stale entry when the loader succeeds', async () => {
    vi.useFakeTimers();
    const cache = new TtlCache<string>(1000, 10, 5000);
    await cache.getOrLoad('k', async () => 'old');
    vi.advanceTimersByTime(2000);
    expect(await cache.getOrLoad('k', async () => 'new')).toEqual(['new', 'MISS']);
  });

  it('rethrows once the stale window has passed', async () => {
    vi.useFakeTimers();
    const cache = new TtlCache<string>(1000, 10, 5000);
    await cache.getOrLoad('k', async () => 'old');
    vi.advanceTimersByTime(7000);
    await expect(cache.getOrLoad('k', () => Promise.reject(new Error('quota')))).rejects.toThrow('quota');
  });

  it('evicts the oldest entry when full', async () => {
    const cache = new TtlCache<number>(1000, 2);
    cache.set('a', 1);
    cache.set('b', 2);
    cache.set('c', 3);
    expect(cache.get('a')).toBeUndefined();
    expect(cache.get('c')).toBe(3);
  });
});
