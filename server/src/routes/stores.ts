// server/src/routes/stores.ts
/**
 * Nearby grocery stores, from OpenStreetMap via the free Overpass API.
 *
 *   GET /api/stores?lat=..&lon=..  -> { stores: Store[], radiusKm, attribution }
 *
 * Notes:
 * - No public API reports what a store has in stock, so this lists the nearest
 *   supermarkets and grocers (supermarkets are the best bet for a full recipe).
 * - Privacy: coordinates are rounded to 3 decimals (~100 m) before they leave
 *   this server, are never logged (see the access log in index.ts), and the
 *   service worker never caches this route.
 * - Overpass servers are shared and often busy, so several are tried in order;
 *   if all fail, OpenStreetMap's Nominatim search is used instead (supermarkets
 *   only). Results are cached per rounded location.
 */
import { Router, type NextFunction, type Request, type Response } from 'express';
import { config } from '../config.js';
import { HttpError } from '../lib/httpError.js';
import { TtlCache } from '../lib/ttlCache.js';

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
interface StoresResponse {
  stores: Store[];
  radiusKm: number;
  attribution: string;
}

interface OverpassElement {
  type: 'node' | 'way' | 'relation';
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

const KINDS: Record<string, string> = {
  supermarket: 'Supermarket',
  grocery: 'Grocery',
  greengrocer: 'Greengrocer',
  health_food: 'Health food',
};
const MAX_STORES = 10;
const ATTRIBUTION = '© OpenStreetMap contributors';

const cache = new TtlCache<StoresResponse>(30 * 60 * 1000, 500);

/** Great-circle distance in km. */
function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

function address(tags: Record<string, string>): string | undefined {
  const street = [tags['addr:housenumber'], tags['addr:street']].filter(Boolean).join(' ');
  const parts = [street, tags['addr:city']].filter(Boolean);
  return parts.length ? parts.join(', ') : undefined;
}

/** POST the query to each Overpass server in turn until one returns JSON. */
async function queryOverpass(query: string): Promise<OverpassElement[]> {
  for (const endpoint of config.overpassUrls) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), config.storeTimeoutMs);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          accept: 'application/json',
          // Overpass asks clients to identify themselves; keep it generic.
          'user-agent': 'LowCarbRecipesPWA/1.0',
        },
        body: new URLSearchParams({ data: query }),
      });
      // Busy servers answer 429/502/504; broken ones send HTML. Try the next.
      if (!res.ok || !res.headers.get('content-type')?.includes('json')) continue;
      const json = (await res.json()) as { elements?: OverpassElement[] };
      if (Array.isArray(json.elements)) return json.elements;
    } catch {
      // Timeout or network error: try the next server.
    } finally {
      clearTimeout(timer);
    }
  }
  throw new HttpError(503, 'The store directory is busy right now — please try again in a minute');
}

interface NominatimPlace {
  osm_type: string;
  osm_id: number;
  lat: string;
  lon: string;
  type: string;
  name?: string;
  address?: Record<string, string>;
  extratags?: Record<string, string> | null;
}

/**
 * Fallback: Nominatim keyword search for supermarkets inside a box around the
 * user. Its usage policy allows light use (max 1 request/second) with a
 * descriptive User-Agent; caching and the rate limit below keep us well under.
 */
async function queryNominatim(lat: number, lon: number): Promise<Store[]> {
  const dLat = config.storeRadiusM / 111_320;
  const dLon = config.storeRadiusM / (111_320 * Math.cos((lat * Math.PI) / 180));
  const url = new URL('https://nominatim.openstreetmap.org/search');
  url.search = new URLSearchParams({
    q: 'supermarket',
    format: 'jsonv2',
    limit: '40',
    bounded: '1',
    addressdetails: '1',
    extratags: '1',
    viewbox: [lon - dLon, lat + dLat, lon + dLon, lat - dLat].map((n) => n.toFixed(5)).join(','),
  }).toString();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.storeTimeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { accept: 'application/json', 'user-agent': 'LowCarbRecipesPWA/1.0' },
    });
    if (!res.ok) throw new Error(`Nominatim ${res.status}`);
    const places = (await res.json()) as NominatimPlace[];
    return places.map((p) => {
      const pLat = Number(p.lat);
      const pLon = Number(p.lon);
      const a = p.address ?? {};
      const street = [a.house_number, a.road].filter(Boolean).join(' ');
      return {
        id: `${p.osm_type}/${p.osm_id}`,
        name: p.name || p.extratags?.brand || p.extratags?.operator || 'Supermarket',
        kind: KINDS[p.type] ?? 'Supermarket',
        address: [street, a.city ?? a.town ?? a.village ?? a.suburb].filter(Boolean).join(', ') || undefined,
        openingHours: p.extratags?.opening_hours,
        lat: pLat,
        lon: pLon,
        distanceKm: Math.round(haversineKm(lat, lon, pLat, pLon) * 10) / 10,
      };
    });
  } catch {
    throw new HttpError(503, 'The store directory is busy right now — please try again in a minute');
  } finally {
    clearTimeout(timer);
  }
}

async function findStores(lat: number, lon: number): Promise<StoresResponse> {
  const kinds = Object.keys(KINDS).join('|');
  const query = `[out:json][timeout:10];nwr["shop"~"^(${kinds})$"]["name"](around:${config.storeRadiusM},${lat},${lon});out center tags 60;`;

  let elements: OverpassElement[] | undefined;
  try {
    elements = await queryOverpass(query);
  } catch {
    console.warn('[stores] All Overpass servers failed; falling back to Nominatim.');
  }
  if (!elements) {
    const stores = (await queryNominatim(lat, lon))
      .filter((s) => s.distanceKm <= config.storeRadiusM / 1000)
      .sort((a, b) => a.distanceKm - b.distanceKm)
      .slice(0, MAX_STORES);
    return { stores, radiusKm: config.storeRadiusM / 1000, attribution: ATTRIBUTION };
  }

  const stores = elements
    .map((el): Store | undefined => {
      const pLat = el.lat ?? el.center?.lat;
      const pLon = el.lon ?? el.center?.lon;
      const tags = el.tags ?? {};
      if (pLat === undefined || pLon === undefined || !tags.name) return undefined;
      return {
        id: `${el.type}/${el.id}`,
        name: tags.name,
        kind: KINDS[tags.shop ?? ''] ?? 'Grocery',
        address: address(tags),
        openingHours: tags.opening_hours,
        lat: pLat,
        lon: pLon,
        distanceKm: Math.round(haversineKm(lat, lon, pLat, pLon) * 10) / 10,
      };
    })
    .filter((s): s is Store => s !== undefined)
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, MAX_STORES);

  return { stores, radiusKm: config.storeRadiusM / 1000, attribution: ATTRIBUTION };
}

function coordinate(req: Request, name: string, limit: number): number {
  const raw = req.query[name];
  const value = typeof raw === 'string' ? Number(raw) : NaN;
  if (!Number.isFinite(value) || Math.abs(value) > limit) {
    throw new HttpError(400, `Query parameter "${name}" must be a number between -${limit} and ${limit}`);
  }
  // ~100 m precision: plenty for "nearest store", kinder to privacy and the cache.
  return Math.round(value * 1000) / 1000;
}

/** Simple fixed-window limit per client IP, to protect the shared Overpass servers. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 30;
const hits = new Map<string, { count: number; resetAt: number }>();
function rateLimit(req: Request): void {
  const now = Date.now();
  const key = req.ip ?? 'unknown';
  const entry = hits.get(key);
  if (!entry || entry.resetAt < now) {
    if (hits.size > 10_000) hits.clear();
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }
  if (++entry.count > MAX_PER_WINDOW) throw new HttpError(429, 'Too many store searches — please wait a few minutes');
}

export const storesRouter = Router();

storesRouter.get('/stores', (req: Request, res: Response, next: NextFunction) => {
  (async () => {
    const lat = coordinate(req, 'lat', 90);
    const lon = coordinate(req, 'lon', 180);
    rateLimit(req);
    const [data, hit] = await cache.getOrLoad(`${lat},${lon}`, () => findStores(lat, lon));
    res.set('X-Cache', hit ? 'HIT' : 'MISS');
    // Location-specific: keep it out of shared caches.
    res.set('Cache-Control', 'private, no-store');
    res.json(data);
  })().catch(next);
});
