// server/src/config.ts
/**
 * Centralised, validated configuration.
 *
 * Every secret (notably SPOONACULAR_API_KEY) is read here and nowhere else, so
 * it is easy to audit that the key never leaves the server process.
 */
import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

function intFromEnv(name: string, fallback: number, min = 0, max = Number.MAX_SAFE_INTEGER): number {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return fallback;
  const value = Number.parseInt(raw, 10);
  if (Number.isNaN(value) || value < min || value > max) {
    throw new Error(`Environment variable ${name} must be an integer between ${min} and ${max} (got "${raw}")`);
  }
  return value;
}

export const config = {
  port: intFromEnv('PORT', 5174),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProd: process.env.NODE_ENV === 'production',

  /** Upstream base URL, normalised without a trailing slash. */
  apiBase: (process.env.SPOONACULAR_API_BASE || 'https://api.spoonacular.com').replace(/\/+$/, ''),
  /** Secret: only used in routes/recipes.ts, sent upstream as the x-api-key header. */
  apiKey: process.env.SPOONACULAR_API_KEY ?? '',

  /** Low-carb rule: max grams of carbohydrate per serving for every recipe shown. */
  maxCarbs: intFromEnv('LOW_CARB_MAX_CARBS', 20, 1, 200),
  resultsPerPage: intFromEnv('RESULTS_PER_PAGE', 24, 1, 100),
  /** Look up a YouTube video for each recipe (1 extra quota point per newly opened recipe). */
  videoLinks: (process.env.VIDEO_LINKS ?? 'true').toLowerCase() !== 'false',

  upstreamTimeoutMs: intFromEnv('UPSTREAM_TIMEOUT_MS', 8000),

  // --- Store finder (OpenStreetMap Overpass API, free, no key) -------------
  /** Overpass servers, tried in order until one answers. */
  overpassUrls: (process.env.OVERPASS_API_URLS ??
    'https://overpass-api.de/api/interpreter')
    .split(',')
    .map((u) => u.trim())
    .filter(Boolean),
  /** Search radius around the user, in metres. */
  storeRadiusM: intFromEnv('STORE_SEARCH_RADIUS_M', 5000, 500, 25_000),
  storeTimeoutMs: intFromEnv('STORE_TIMEOUT_MS', 6000, 1000, 30_000),

  corsOrigins: (process.env.CORS_ORIGIN ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),

  serveClient: process.env.SERVE_CLIENT === 'true',
  /**
   * Set true when the app is only reachable over HTTPS (Render, a TLS proxy...).
   * Adds HSTS and the CSP "upgrade-insecure-requests" rule. Leave false for plain
   * http (e.g. `docker run` on your machine), where those headers break the
   * service worker.
   */
  httpsOnly: process.env.HTTPS_ONLY === 'true',
  // Works from both src/ (tsx) and dist/ (compiled): both are one level below server/.
  clientDist: process.env.CLIENT_DIST || path.resolve(here, '../../client/dist'),
} as const;
