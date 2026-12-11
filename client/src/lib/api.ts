// client/src/lib/api.ts
/**
 * Proxy client. The browser ONLY calls our own `/api/*` endpoints — never
 * Spoonacular directly — so the API key stays on the server. The server
 * already returns the normalised shapes from ./types.
 */
import { EMPTY_FILTERS, filtersToApiQuery, type SearchFilters } from './filters';
import type { Category, Meal, MealList, MealSummary, StoreList } from './types';

const API_BASE = `${(import.meta.env.VITE_API_BASE ?? '').replace(/\/+$/, '')}/api`;

/** Error carrying HTTP status and whether the failure was due to being offline. */
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly offline = false,
    /** Machine-readable reason from the server, e.g. 'quota_exhausted' or 'rate_limited'. */
    public readonly code?: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  let res: Response;
  try {
    // cache: 'no-cache' revalidates with the server instead of trusting the
    // browser's HTTP cache, so a changed API (e.g. a provider switch) is never
    // shadowed by stale responses. Offline caching is the service worker's job.
    res = await fetch(`${API_BASE}${path}`, { signal, cache: 'no-cache', headers: { Accept: 'application/json' } });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    const offline = typeof navigator !== 'undefined' && !navigator.onLine;
    throw new ApiError(
      offline ? "You're offline and this content hasn't been cached yet." : 'Network error — please try again.',
      0,
      offline,
    );
  }

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    let offline = false;
    let code: string | undefined;
    try {
      const body = (await res.json()) as { error?: string; offline?: boolean; code?: string };
      if (body.error) message = body.error;
      offline = Boolean(body.offline); // set by the service worker's offline fallback
      if (typeof body.code === 'string') code = body.code;
    } catch {
      /* non-JSON error body */
    }
    throw new ApiError(message, res.status, offline, code);
  }
  return (await res.json()) as T;
}

export const api = {
  /** Low-carb search by name. An empty query returns popular low-carb recipes. */
  search(query: string, filters: SearchFilters = EMPTY_FILTERS, signal?: AbortSignal): Promise<MealList> {
    return request<MealList>(`/search?q=${encodeURIComponent(query)}${filtersToApiQuery(filters)}`, signal);
  },

  async meal(id: string, signal?: AbortSignal): Promise<Meal> {
    return (await request<{ meal: Meal }>(`/meal/${encodeURIComponent(id)}`, signal)).meal;
  },

  /** A YouTube link for a recipe, looked up only when the user asks (it costs quota). */
  async video(id: string, signal?: AbortSignal): Promise<string | null> {
    return (await request<{ youtube: string | null }>(`/meal/${encodeURIComponent(id)}/video`, signal)).youtube;
  },

  async categories(signal?: AbortSignal): Promise<Category[]> {
    return (await request<{ categories: Category[] }>('/categories', signal)).categories;
  },

  /** Low-carb recipes of one meal type, e.g. "Breakfast". */
  filterByCategory(category: string, filters: SearchFilters = EMPTY_FILTERS, signal?: AbortSignal): Promise<MealList> {
    return request<MealList>(`/filter?c=${encodeURIComponent(category)}${filtersToApiQuery(filters)}`, signal);
  },

  async random(signal?: AbortSignal): Promise<MealSummary> {
    return (await request<{ meal: MealSummary }>('/random', signal)).meal;
  },

  /**
   * Grocery stores near a location (OpenStreetMap data via the server).
   * Coordinates are rounded to ~100 m before they are sent.
   */
  stores(lat: number, lon: number, signal?: AbortSignal): Promise<StoreList> {
    const r = (n: number) => n.toFixed(3);
    return request<StoreList>(`/stores?lat=${r(lat)}&lon=${r(lon)}`, signal);
  },
};
