# Low-Carb Recipes PWA: complete source listing

Every text file in the project, generated from the working tree. Binary placeholder icons (PNG) are produced by `client/scripts/generate-icons.mjs`: `client/public/icons/apple-touch-icon.png`, `client/public/icons/icon-192.png`, `client/public/icons/icon-512.png`, `client/public/icons/maskable-512.png`.

## 1. Project tree

```
recipes-pwa/
├── .github/
│   └── workflows/
│       └── ci.yml
├── client/
│   ├── public/
│   │   ├── icons/
│   │   │   ├── apple-touch-icon.png
│   │   │   ├── favicon.svg
│   │   │   ├── icon-192.png
│   │   │   ├── icon-512.png
│   │   │   └── maskable-512.png
│   │   ├── manifest.webmanifest
│   │   ├── offline.html
│   │   ├── robots.txt
│   │   └── theme-init.js
│   ├── scripts/
│   │   └── generate-icons.mjs
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── AppLayout.tsx
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── NetworkStatus.tsx
│   │   │   │   └── SearchForm.tsx
│   │   │   ├── ui/
│   │   │   │   ├── badge.tsx
│   │   │   │   ├── button.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── dialog.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── skeleton.tsx
│   │   │   │   ├── sonner.tsx
│   │   │   │   └── switch.tsx
│   │   │   ├── AddToListButton.tsx
│   │   │   ├── AddToPlanButton.tsx
│   │   │   ├── CategoryChips.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── ErrorState.tsx
│   │   │   ├── FavoriteButton.tsx
│   │   │   ├── FiltersPanel.tsx
│   │   │   ├── MealCard.tsx
│   │   │   ├── MealGrid.tsx
│   │   │   ├── OfflineLibrary.tsx
│   │   │   ├── RecipePicker.tsx
│   │   │   ├── ServingsStepper.tsx
│   │   │   ├── StepTimers.tsx
│   │   │   ├── StoreFinder.tsx
│   │   │   ├── TagEditor.tsx
│   │   │   ├── TagManager.tsx
│   │   │   ├── theme-provider.tsx
│   │   │   ├── theme-toggle.tsx
│   │   │   ├── TimerDock.tsx
│   │   │   └── UnitsToggle.tsx
│   │   ├── features/
│   │   │   ├── data/
│   │   │   │   ├── backup.ts
│   │   │   │   ├── data.test.ts
│   │   │   │   ├── ingredientParser.ts
│   │   │   │   ├── markdown.ts
│   │   │   │   ├── paprika.ts
│   │   │   │   ├── readImportFile.ts
│   │   │   │   ├── sanitize.ts
│   │   │   │   ├── saveRecipes.ts
│   │   │   │   ├── types.ts
│   │   │   │   └── zip.ts
│   │   │   ├── favorites/
│   │   │   │   ├── db.ts
│   │   │   │   ├── recent.ts
│   │   │   │   ├── tags.test.ts
│   │   │   │   ├── tags.ts
│   │   │   │   └── useFavorites.ts
│   │   │   ├── mealPlan/
│   │   │   │   ├── db.ts
│   │   │   │   ├── ical.ts
│   │   │   │   ├── mealPlan.test.ts
│   │   │   │   ├── plan.ts
│   │   │   │   ├── useMealPlan.ts
│   │   │   │   └── week.ts
│   │   │   ├── shoppingList/
│   │   │   │   ├── aggregate.test.ts
│   │   │   │   ├── aggregate.ts
│   │   │   │   ├── db.ts
│   │   │   │   └── useShoppingList.ts
│   │   │   └── timers/
│   │   │       ├── alerts.ts
│   │   │       ├── parseDurations.ts
│   │   │       ├── store.ts
│   │   │       ├── timers.test.ts
│   │   │       ├── timerState.ts
│   │   │       └── useNow.ts
│   │   ├── hooks/
│   │   │   ├── useDocumentTitle.ts
│   │   │   ├── useInstallPrompt.ts
│   │   │   └── useOnlineStatus.ts
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   ├── filters.test.ts
│   │   │   ├── filters.ts
│   │   │   ├── loadMeal.ts
│   │   │   ├── quantities.test.ts
│   │   │   ├── quantities.ts
│   │   │   ├── queryClient.ts
│   │   │   ├── registerSW.ts
│   │   │   ├── searchIndex.test.ts
│   │   │   ├── searchIndex.ts
│   │   │   ├── types.ts
│   │   │   ├── units.test.ts
│   │   │   ├── units.ts
│   │   │   └── utils.ts
│   │   ├── pages/
│   │   │   ├── CookMode.tsx
│   │   │   ├── DataTools.tsx
│   │   │   ├── Details.tsx
│   │   │   ├── Favorites.tsx
│   │   │   ├── Home.tsx
│   │   │   ├── MealPlan.tsx
│   │   │   ├── NotFound.tsx
│   │   │   └── ShoppingList.tsx
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── sw.js
│   │   └── vite-env.d.ts
│   ├── .env.example
│   ├── .gitignore
│   ├── components.json
│   ├── index.html
│   ├── netlify.toml
│   ├── package.json
│   ├── postcss.config.cjs
│   ├── tailwind.config.cjs
│   ├── tsconfig.json
│   ├── vercel.json
│   └── vite.config.ts
├── server/
│   ├── src/
│   │   ├── lib/
│   │   │   ├── httpError.ts
│   │   │   ├── measures.test.ts
│   │   │   ├── measures.ts
│   │   │   ├── ttlCache.ts
│   │   │   ├── videoMatch.test.ts
│   │   │   └── videoMatch.ts
│   │   ├── routes/
│   │   │   ├── recipes.ts
│   │   │   └── stores.ts
│   │   ├── config.ts
│   │   └── index.ts
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── tsconfig.build.json
│   └── tsconfig.json
├── .dockerignore
├── .gitignore
├── compose.yaml
├── Dockerfile
├── eslint.config.js
├── package.json
├── README.md
└── render.yaml
```

## 2. Files

### `server/.env.example`

```bash title="server/.env.example"
# --- Spoonacular upstream -----------------------------------------------------
# Base URL of the Spoonacular API (no trailing slash).
SPOONACULAR_API_BASE=https://api.spoonacular.com
# Your Spoonacular API key (https://spoonacular.com/food-api/console#Profile).
# Read ONLY by the server and sent upstream in the x-api-key header — never to the browser.
SPOONACULAR_API_KEY=

# --- Low-carb rules -----------------------------------------------------------
# Every recipe the app shows has at most this many grams of carbohydrate per serving.
LOW_CARB_MAX_CARBS=20
# Results per search/category request (each result costs Spoonacular quota points).
RESULTS_PER_PAGE=24
# Find a YouTube video for each recipe (costs 1 extra point per newly opened
# recipe). Set to false to save quota.
VIDEO_LINKS=true

# --- Server --------------------------------------------------------------------
PORT=5174
NODE_ENV=development
# Comma-separated list of allowed browser origins (only needed if the client is
# served from a different origin than the API without a rewrite proxy).
CORS_ORIGIN=
# Abort upstream requests that take longer than this (ms).
UPSTREAM_TIMEOUT_MS=8000
# Set to "true" to also serve the built client (../client/dist) from this server.
SERVE_CLIENT=false
# true only when the app is served over HTTPS (adds HSTS + upgrade-insecure-requests).
HTTPS_ONLY=false

# --- Store finder (OpenStreetMap, free, no key) ---------------------------------
# Overpass servers tried in order (comma-separated). Public servers are often busy.
OVERPASS_API_URLS=https://overpass-api.de/api/interpreter
# Search radius around the user in metres (500–25000).
STORE_SEARCH_RADIUS_M=5000
# Per-server timeout; if every Overpass server fails, Nominatim is used instead.
STORE_TIMEOUT_MS=6000
```

### `server/.gitignore`

```text title="server/.gitignore"
node_modules
dist
.env
```

### `server/package.json`

```json title="server/package.json"
{
  "name": "recipes-pwa-server",
  "version": "1.0.0",
  "private": true,
  "description": "Express proxy for Spoonacular (low-carb recipes) that keeps the API key server-side.",
  "type": "module",
  "main": "dist/index.js",
  "engines": {
    "node": ">=18.18"
  },
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc -p tsconfig.build.json",
    "start": "node dist/index.js",
    "typecheck": "tsc --noEmit -p tsconfig.json",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "compression": "^1.7.5",
    "cors": "^2.8.5",
    "dotenv": "^16.4.7",
    "express": "^4.21.2",
    "helmet": "^8.0.0"
  },
  "devDependencies": {
    "@types/compression": "^1.7.5",
    "@types/cors": "^2.8.17",
    "@types/express": "^4.17.21",
    "@types/node": "^22.10.2",
    "tsx": "^4.19.2",
    "typescript": "^5.7.2",
    "vitest": "^3.2.7"
  }
}
```

### `server/src/config.ts`

```ts title="server/src/config.ts"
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
```

### `server/src/index.ts`

```ts title="server/src/index.ts"
// server/src/index.ts
/**
 * Express entry point: security middleware, the /api proxy, optional static
 * hosting of the built client, and centralised error handling.
 */
import compression from 'compression';
import cors, { type CorsOptions } from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import helmet from 'helmet';
import { config } from './config.js';
import { HttpError } from './lib/httpError.js';
import { recipesRouter } from './routes/recipes.js';
import { storesRouter } from './routes/stores.js';

const app = express();

// Behind Render/Heroku/NGINX the client IP and protocol come from X-Forwarded-*.
app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        // Any https image: recipes imported from other apps can link photos anywhere.
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'"],
        workerSrc: ["'self'"],
        manifestSrc: ["'self'"],
        frameSrc: ["'none'"],
        objectSrc: ["'none'"],
        // Only behind HTTPS: on plain http this would send the browser to https:// URLs that don't exist.
        upgradeInsecureRequests: config.httpsOnly ? [] : null,
      },
    },
    strictTransportSecurity: config.httpsOnly ? { maxAge: 31_536_000, includeSubDomains: true } : false,
    // Meal images are cross-origin; don't require CORP on them.
    crossOriginEmbedderPolicy: false,
  }),
);

/**
 * CORS: in dev, reflect any origin (Vite usually proxies anyway, so requests
 * are same-origin). In production only explicitly listed origins are allowed.
 */
const corsOptions: CorsOptions = {
  origin: config.corsOrigins.length > 0 ? config.corsOrigins : !config.isProd,
  methods: ['GET', 'HEAD', 'OPTIONS'],
  maxAge: 600,
};
app.use('/api', cors(corsOptions));
app.use(compression());

// Minimal access log. Only our own path is logged — never the upstream URL/key.
app.use('/api', (req, res, next) => {
  const start = performance.now();
  res.on('finish', () => {
    const ms = (performance.now() - start).toFixed(0);
    // Store lookups carry the user's coordinates: log the path only.
    const url = req.originalUrl.startsWith('/api/stores') ? '/api/stores' : req.originalUrl;
    console.log(`${req.method} ${url} -> ${res.statusCode} ${ms}ms`);
  });
  next();
});

app.use('/api', recipesRouter);
app.use('/api', storesRouter);

// Unknown API routes get JSON, not the SPA's index.html.
app.use('/api', (_req, _res, next) => next(new HttpError(404, 'Not found')));

/**
 * Optional: serve the built client (single-service deploy).
 * sw.js / index.html must not be cached long, or PWA updates would stall.
 */
if (config.serveClient) {
  const dist = config.clientDist;
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    console.warn(`SERVE_CLIENT=true but ${dist}/index.html was not found. Run "npm run build" in /client.`);
  } else {
    app.use(
      express.static(dist, {
        index: false,
        setHeaders(res, filePath) {
          const name = path.basename(filePath);
          if (name === 'sw.js' || name === 'index.html' || name.endsWith('.webmanifest')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      }),
    );
    // SPA fallback for client-side routes.
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(dist, 'index.html'));
    });
  }
}

// Centralised error handler: expose safe messages only.
 
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof HttpError) {
    if (err.status >= 500) console.warn(`[upstream] ${err.message}`);
    res.status(err.status).set('Cache-Control', 'no-store').json({ error: err.message });
    return;
  }
  console.error('[unhandled]', err);
  res.status(500).set('Cache-Control', 'no-store').json({ error: 'Internal server error' });
});

const server = app.listen(config.port, () => {
  console.log(`Low-carb recipes proxy listening on http://localhost:${config.port} (${config.nodeEnv})`);
  console.log(`Upstream: ${config.apiBase} · max ${config.maxCarbs} g carbs/serving`);
  if (!config.apiKey) console.warn('SPOONACULAR_API_KEY is not set — /api/* will return 503 until it is.');
});

// Graceful shutdown for container platforms.
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    console.log(`${signal} received, shutting down…`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10_000).unref();
  });
}
```

### `server/src/lib/httpError.ts`

```ts title="server/src/lib/httpError.ts"
// server/src/lib/httpError.ts
/** An error whose message is safe to show to API clients. */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'HttpError';
  }
}
```

### `server/src/lib/measures.test.ts`

```ts title="server/src/lib/measures.test.ts"
import { describe, expect, it } from 'vitest';
import { canonicalUnit, toQuantity } from './measures.js';

describe('canonicalUnit', () => {
  it('normalises spoon, cup and weight labels', () => {
    expect(canonicalUnit('Tbsps')).toBe('tbsp');
    expect(canonicalUnit('teaspoons')).toBe('tsp');
    expect(canonicalUnit('cups')).toBe('cup');
    expect(canonicalUnit('lbs')).toBe('lb');
    expect(canonicalUnit('ounces')).toBe('oz');
  });
  it('keeps count words as they are', () => {
    expect(canonicalUnit('cloves')).toBe('cloves');
    expect(canonicalUnit('')).toBe('');
  });
});

describe('toQuantity', () => {
  it('keeps US amounts and normalises the unit', () => {
    expect(toQuantity({ amount: 1.5, unitShort: 'Tbsps' }, 'us')).toEqual({ amount: 1.5, unit: 'tbsp' });
  });
  it('converts spoons, cups and pounds to ml and g for metric', () => {
    expect(toQuantity({ amount: 6, unitShort: 'Tbsps' }, 'metric')).toEqual({ amount: 90, unit: 'ml' });
    expect(toQuantity({ amount: 2, unitShort: 'tsps' }, 'metric')).toEqual({ amount: 10, unit: 'ml' });
    expect(toQuantity({ amount: 0.25, unitShort: 'cups' }, 'metric')).toEqual({ amount: 60, unit: 'ml' });
    expect(toQuantity({ amount: 1.5, unitShort: 'lb' }, 'metric')).toEqual({ amount: 680.4, unit: 'g' });
  });
  it('turns kg and l into g and ml so amounts add up', () => {
    expect(toQuantity({ amount: 1.2, unitShort: 'kg' }, 'metric')).toEqual({ amount: 1200, unit: 'g' });
  });
  it('rejects missing or invalid amounts', () => {
    expect(toQuantity(undefined, 'us')).toBeUndefined();
    expect(toQuantity({ amount: 0, unitShort: 'g' }, 'metric')).toBeUndefined();
    expect(toQuantity({ amount: Number.NaN, unitShort: 'g' }, 'metric')).toBeUndefined();
  });
});
```

### `server/src/lib/measures.ts`

```ts title="server/src/lib/measures.ts"
// server/src/lib/measures.ts
/**
 * Ingredient quantities as structured data: { amount, unit }.
 *
 * Spoonacular gives each ingredient a US and a "metric" measure, but its metric
 * values still use spoons, cups and ounces for many ingredients. `toQuantity`
 * converts those to millilitres and grams and normalises unit labels, so the
 * client can scale and format quantities itself (see client/src/lib/quantities.ts).
 */

export type UnitSystem = 'us' | 'metric';

export interface Quantity {
  /** Unrounded amount (rounded to 4 decimals), so scaling stays accurate. */
  amount: number;
  /** Canonical unit: "cup", "tbsp", "tsp", "oz", "lb", "ml", "g", or a count word like "cloves"; "" for plain counts. */
  unit: string;
}

export interface RawMeasure {
  amount: number;
  unitShort?: string;
  unitLong?: string;
}

/** 1 tbsp = 15 ml, 1 tsp = 5 ml, 1 cup = 240 ml, 1 oz = 28.35 g, 1 lb = 453.6 g. */
export const TO_METRIC: Record<string, { factor: number; unit: 'ml' | 'g' }> = {
  tbsp: { factor: 15, unit: 'ml' }, tbsps: { factor: 15, unit: 'ml' }, tbs: { factor: 15, unit: 'ml' },
  tablespoon: { factor: 15, unit: 'ml' }, tablespoons: { factor: 15, unit: 'ml' },
  tsp: { factor: 5, unit: 'ml' }, tsps: { factor: 5, unit: 'ml' },
  teaspoon: { factor: 5, unit: 'ml' }, teaspoons: { factor: 5, unit: 'ml' },
  cup: { factor: 240, unit: 'ml' }, cups: { factor: 240, unit: 'ml' },
  'fl. oz': { factor: 29.57, unit: 'ml' }, 'fl oz': { factor: 29.57, unit: 'ml' },
  pint: { factor: 473, unit: 'ml' }, pints: { factor: 473, unit: 'ml' },
  quart: { factor: 946, unit: 'ml' }, quarts: { factor: 946, unit: 'ml' }, qt: { factor: 946, unit: 'ml' },
  oz: { factor: 28.35, unit: 'g' }, ounce: { factor: 28.35, unit: 'g' }, ounces: { factor: 28.35, unit: 'g' },
  lb: { factor: 453.6, unit: 'g' }, lbs: { factor: 453.6, unit: 'g' },
  pound: { factor: 453.6, unit: 'g' }, pounds: { factor: 453.6, unit: 'g' },
  kg: { factor: 1000, unit: 'g' }, l: { factor: 1000, unit: 'ml' }, liter: { factor: 1000, unit: 'ml' },
  liters: { factor: 1000, unit: 'ml' }, ml: { factor: 1, unit: 'ml' }, g: { factor: 1, unit: 'g' },
  grams: { factor: 1, unit: 'g' }, gram: { factor: 1, unit: 'g' },
};

/** Canonical US unit labels: "Tbsps" -> "tbsp", "cups" -> "cup", "lbs" -> "lb". */
export function canonicalUnit(unit: string): string {
  const u = unit.trim();
  const lower = u.toLowerCase();
  if (['tbsp', 'tbsps', 'tbs', 'tablespoon', 'tablespoons'].includes(lower)) return 'tbsp';
  if (['tsp', 'tsps', 'teaspoon', 'teaspoons'].includes(lower)) return 'tsp';
  if (['cup', 'cups', 'c'].includes(lower)) return 'cup';
  if (['oz', 'ounce', 'ounces'].includes(lower)) return 'oz';
  if (['lb', 'lbs', 'pound', 'pounds'].includes(lower)) return 'lb';
  if (['fl. oz', 'fl oz', 'fluid ounce', 'fluid ounces'].includes(lower)) return 'fl oz';
  return u;
}

const round4 = (n: number) => Math.round(n * 10_000) / 10_000;

/** Structured quantity for one system, or undefined if Spoonacular gave none. */
export function toQuantity(m: RawMeasure | undefined, system: UnitSystem): Quantity | undefined {
  if (!m || typeof m.amount !== 'number' || !Number.isFinite(m.amount) || m.amount <= 0) return undefined;
  const unit = m.unitShort ?? '';
  if (system === 'us') return { amount: round4(m.amount), unit: canonicalUnit(unit) };

  const conversion = TO_METRIC[unit.trim().toLowerCase()];
  if (conversion) return { amount: round4(m.amount * conversion.factor), unit: conversion.unit };
  return { amount: round4(m.amount), unit: canonicalUnit(unit) };
}
```

### `server/src/lib/ttlCache.ts`

```ts title="server/src/lib/ttlCache.ts"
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
```

### `server/src/lib/videoMatch.test.ts`

```ts title="server/src/lib/videoMatch.test.ts"
import { describe, expect, it } from 'vitest';
import { keywords, pickVideo } from './videoMatch.js';

describe('keywords', () => {
  it('drops filler words, punctuation and short words', () => {
    expect(keywords('Easy Shrimp and Asparagus Foil Packs!')).toEqual(['shrimp', 'asparagus', 'foil', 'packs']);
    expect(keywords('How To Make Keto Pancakes #shorts')).toEqual(['pancakes']);
  });
});

describe('pickVideo', () => {
  const title = 'Shrimp and Asparagus Foil Packs with Garlic Lemon Butter Sauce';
  const videos = [
    { title: 'QUICK & EASY LINGUINE PASTA RECIPE WITH SHRIMP AND ASPARAGUS', youTubeId: 'bG_hWOR44TM', views: 50_000 },
    { title: 'Baked Shrimp and Asparagus #shorts', youTubeId: 'tlAXzNO0Nkw', views: 2_164 },
    { title: 'Chocolate Cake', youTubeId: 'aaaaaaaaaaa', views: 1_000_000 },
  ];

  it('prefers the most on-topic title over the most viewed', () => {
    expect(pickVideo(title, videos)?.youTubeId).toBe('tlAXzNO0Nkw');
  });
  it('returns nothing when no video shares two key words', () => {
    expect(pickVideo(title, [videos[2]!])).toBeUndefined();
    expect(pickVideo(title, [{ title: 'Garlic bread', youTubeId: 'bbbbbbbbbbb' }])).toBeUndefined();
  });
  it('ignores malformed YouTube ids', () => {
    expect(pickVideo(title, [{ title: 'Baked shrimp asparagus', youTubeId: 'not-an-id' }])).toBeUndefined();
  });
  it('needs only one match for one-word recipe titles', () => {
    expect(pickVideo('Guacamole', [{ title: 'Best Guacamole Ever', youTubeId: 'ccccccccccc' }])?.youTubeId).toBe('ccccccccccc');
  });
});
```

### `server/src/lib/videoMatch.ts`

```ts title="server/src/lib/videoMatch.ts"
// server/src/lib/videoMatch.ts
/**
 * Pick the YouTube video that best matches a recipe title (pure logic, unit-tested).
 * See findVideo() in routes/recipes.ts for how candidates are fetched.
 */

/** Words that say nothing about what the dish is. */
const STOP_WORDS = new Set(
  ('a an and or the with without of in on for to from by my our your easy best quick simple healthy homemade ' +
    'perfect delicious recipe recipes style low carb keto paleo gluten free whole30 minute minutes ' +
    // Video-title filler
    'how make making video shorts short tutorial cooking cook dinner lunch breakfast ideas').split(' '),
);

/** "Shrimp and Asparagus Foil Packs" -> ["shrimp", "asparagus", "foil", "packs"] */
export function keywords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

export interface VideoCandidate {
  title: string;
  youTubeId: string;
  views?: number;
}

/**
 * Accept only videos whose title shares at least two key words with the recipe
 * (one, if the recipe has only one). Rank by matching words, then by how much of
 * the video title is about this recipe ("focus"), then by views.
 */
export function pickVideo(recipeTitle: string, videos: VideoCandidate[]): VideoCandidate | undefined {
  const words = keywords(recipeTitle);
  if (words.length === 0) return undefined;
  const needed = Math.min(2, words.length);
  return videos
    .filter((v) => /^[\w-]{11}$/.test(v.youTubeId))
    .map((v) => {
      const videoWords = new Set(keywords(v.title));
      const score = words.filter((w) => videoWords.has(w)).length;
      return { v, score, focus: score / Math.max(1, videoWords.size) };
    })
    .filter((c) => c.score >= needed)
    .sort((a, b) => b.score - a.score || b.focus - a.focus || (b.v.views ?? 0) - (a.v.views ?? 0))[0]?.v;
}
```

### `server/src/routes/recipes.ts`

```ts title="server/src/routes/recipes.ts"
// server/src/routes/recipes.ts
/**
 * Spoonacular proxy routes for a LOW-CARB recipe app.
 *
 * The browser only ever talks to `/api/*`. Each handler validates its input,
 * calls Spoonacular with the key in the `x-api-key` header (so it never
 * appears in a URL or log), and maps the response to the small,
 * provider-neutral shape the client uses (see client/src/lib/types.ts).
 *
 * Low-carb rule: every list request sends `maxCarbs=LOW_CARB_MAX_CARBS`
 * (grams per serving), so only low-carb recipes reach the app.
 *
 *   GET /api/search?q=      -> { meals: MealSummary[], maxCarbs }  (recipes/complexSearch)
 *   GET /api/filter?c=      -> { meals: MealSummary[], maxCarbs }  (complexSearch &type=)
 *     both also accept &ingredients=a,b &cuisine=Italian &maxTime=30
 *   GET /api/meal/:id       -> { meal: Meal }                      (recipes/{id}/information)
 *   GET /api/categories     -> { categories: Category[] }          (static list, no upstream call)
 *   GET /api/random         -> { meal: MealSummary }               (complexSearch &sort=random)
 *   GET /api/health         -> { ok: true }
 *
 * Spoonacular bills "points" per call (free plan: 150/day), so results are
 * cached in memory to save quota.
 */
import { Router, type NextFunction, type Request, type RequestHandler, type Response } from 'express';
import { config } from '../config.js';
import { HttpError } from '../lib/httpError.js';
import { TtlCache } from '../lib/ttlCache.js';
import { toQuantity, type Quantity, type RawMeasure } from '../lib/measures.js';
import { keywords, pickVideo, type VideoCandidate } from '../lib/videoMatch.js';

// ---------------------------------------------------------------------------
// Output shapes (mirrors client/src/lib/types.ts)
// ---------------------------------------------------------------------------

interface Nutrition {
  calories?: number;
  carbs?: number;
  netCarbs?: number;
  fiber?: number;
  protein?: number;
  fat?: number;
}
interface MealSummary {
  id: string;
  name: string;
  thumbnail: string;
  category?: string;
  area?: string;
  carbs?: number;
  readyInMinutes?: number;
}
interface Meal extends MealSummary {
  instructions: string;
  ingredients: { name: string; measure: string; quantity: { us?: Quantity; metric?: Quantity } }[];
  tags: string[];
  source?: string;
  servings?: number;
  nutrition?: Nutrition;
  /** YouTube URL, only when a matching recipe video was found. */
  youtube?: string;
}
interface ListResponse {
  meals: MealSummary[];
  maxCarbs: number;
}

// ---------------------------------------------------------------------------
// Spoonacular raw shapes (only the fields we read)
// ---------------------------------------------------------------------------

interface RawNutrient {
  name: string;
  amount: number;
  unit: string;
}
interface RawRecipe {
  id: number;
  title: string;
  image?: string;
  dishTypes?: string[];
  cuisines?: string[];
  diets?: string[];
  readyInMinutes?: number;
  servings?: number;
  sourceUrl?: string;
  instructions?: string | null;
  analyzedInstructions?: { steps: { number: number; step: string }[] }[];
  extendedIngredients?: {
    name: string;
    nameClean?: string | null;
    amount: number;
    unit: string;
    measures?: Partial<Record<'us' | 'metric', RawMeasure>>;
  }[];
  nutrition?: { nutrients?: RawNutrient[] };
}

/**
 * Meal types offered as category chips. Values are Spoonacular `type` values;
 * a whitelist both validates input and avoids an upstream call.
 */
const CATEGORIES = [
  'main course',
  'breakfast',
  'salad',
  'soup',
  'side dish',
  'appetizer',
  'snack',
  'dessert',
  'sauce',
  'drink',
] as const;

/** Spoonacular's cuisine values (also listed in client/src/lib/filters.ts). */
export const CUISINES = [
  'African', 'American', 'Asian', 'British', 'Cajun', 'Caribbean', 'Chinese', 'Eastern European', 'European',
  'French', 'German', 'Greek', 'Indian', 'Irish', 'Italian', 'Japanese', 'Jewish', 'Korean', 'Latin American',
  'Mediterranean', 'Mexican', 'Middle Eastern', 'Nordic', 'Southern', 'Spanish', 'Thai', 'Vietnamese',
] as const;

const titleCase = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

// Caches save Spoonacular quota points. Recipes rarely change.
/**
 * Optional filters shared by /search and /filter:
 *   ingredients=egg,spinach  (recipes must use all of them; max 5)
 *   cuisine=Italian          (one of CUISINES)
 *   maxTime=30               (minutes, 5–600)
 * Returns Spoonacular params plus a stable cache-key suffix.
 */
function parseFilters(req: Request): { params: Record<string, string | number>; key: string } {
  const params: Record<string, string | number> = {};
  const ingredients = queryString(req, ['ingredients'], 150);
  if (ingredients) {
    const list = ingredients
      .split(',')
      .map((i) => i.trim().toLowerCase())
      .filter(Boolean);
    if (list.length > 5) throw new HttpError(400, 'At most 5 ingredients');
    if (list.some((i) => !/^[\p{L} '-]{2,40}$/u.test(i))) throw new HttpError(400, 'Ingredients must be words separated by commas');
    params.includeIngredients = [...new Set(list)].sort().join(',');
  }
  const cuisine = queryString(req, ['cuisine'], 40);
  if (cuisine) {
    const match = CUISINES.find((c) => c.toLowerCase() === cuisine.toLowerCase());
    if (!match) throw new HttpError(400, 'Unknown cuisine');
    params.cuisine = match;
  }
  const maxTime = queryString(req, ['maxTime'], 4);
  if (maxTime) {
    const minutes = Number(maxTime);
    if (!Number.isInteger(minutes) || minutes < 5 || minutes > 600) throw new HttpError(400, 'maxTime must be 5–600 minutes');
    params.maxReadyTime = minutes;
  }
  return { params, key: JSON.stringify(params) };
}

const listCache = new TtlCache<ListResponse>(30 * 60 * 1000, 200);
const mealCache = new TtlCache<Meal>(6 * 60 * 60 * 1000, 500);

/**
 * Forward a request to Spoonacular.
 *
 * - The key travels in the `x-api-key` header, never in the URL, so it can't
 *   leak through logs or error messages.
 * - An AbortController enforces a timeout.
 * - 401/402 (bad key / quota used up) are logged clearly server-side but
 *   returned to the browser as generic messages.
 */
async function fetchSpoonacular<T>(endpoint: string, params: Record<string, string | number | boolean> = {}): Promise<T> {
  if (!config.apiKey) {
    throw new HttpError(503, 'Recipe service is not configured (missing API key on the server)');
  }
  const url = new URL(`${config.apiBase}/${endpoint}`);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, String(value));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.upstreamTimeoutMs);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { accept: 'application/json', 'x-api-key': config.apiKey },
    });
    if (res.status === 401) {
      console.warn('[upstream] Spoonacular rejected the API key (401). Check SPOONACULAR_API_KEY.');
      throw new HttpError(502, 'Recipe service rejected the server configuration');
    }
    if (res.status === 402) {
      console.warn('[upstream] Spoonacular daily quota exhausted (402).');
      throw new HttpError(503, 'Daily recipe limit reached — please try again tomorrow');
    }
    if (res.status === 404) throw new HttpError(404, 'Recipe not found');
    if (!res.ok) throw new HttpError(502, `Recipe service responded with status ${res.status}`);
    try {
      return (await res.json()) as T;
    } catch {
      throw new HttpError(502, 'Recipe service returned an invalid response');
    }
  } catch (err) {
    if (err instanceof HttpError) throw err;
    if (err instanceof Error && err.name === 'AbortError') throw new HttpError(504, 'Recipe service timed out');
    throw new HttpError(502, 'Could not reach the recipe service');
  } finally {
    clearTimeout(timer);
  }
}

// ---------------------------------------------------------------------------
// Mapping
// ---------------------------------------------------------------------------

const round = (n: number | undefined) => (typeof n === 'number' ? Math.round(n * 10) / 10 : undefined);

function nutrient(recipe: RawRecipe, name: string): number | undefined {
  return round(recipe.nutrition?.nutrients?.find((n) => n.name.toLowerCase() === name.toLowerCase())?.amount);
}

function toSummary(r: RawRecipe, category?: string): MealSummary {
  return {
    id: String(r.id),
    name: r.title,
    thumbnail: r.image ?? '',
    category: category ?? (r.dishTypes?.[0] ? titleCase(r.dishTypes[0]) : undefined),
    area: r.cuisines?.[0],
    carbs: nutrient(r, 'Carbohydrates'),
    readyInMinutes: r.readyInMinutes,
  };
}

/** Spoonacular's free-text instructions may contain HTML; reduce it to plain text lines. */
function stripHtml(html: string): string {
  return html
    .replace(/<\/(li|p|div|br)>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

function formatAmount(amount: number, unit: string): string {
  const rounded = Math.round(amount * 100) / 100;
  return `${rounded} ${unit}`.trim();
}

function toMeal(r: RawRecipe): Meal {
  const steps = (r.analyzedInstructions ?? []).flatMap((block) => block.steps.map((s) => s.step.trim()));
  const carbs = nutrient(r, 'Carbohydrates');
  const fiber = nutrient(r, 'Fiber');
  return {
    ...toSummary(r),
    carbs,
    instructions: steps.length > 0 ? steps.join('\n') : stripHtml(r.instructions ?? ''),
    ingredients: (r.extendedIngredients ?? []).map((i) => ({
      name: i.nameClean || i.name,
      measure: formatAmount(i.amount, i.unit),
      // Structured amounts in both systems; the client scales and formats them
      // (and falls back to `measure` for older saved copies).
      quantity: { us: toQuantity(i.measures?.us, 'us'), metric: toQuantity(i.measures?.metric, 'metric') },
    })),
    tags: (r.diets ?? []).map(titleCase),
    source: r.sourceUrl || undefined,
    servings: r.servings,
    nutrition: {
      calories: nutrient(r, 'Calories'),
      carbs,
      fiber,
      netCarbs: carbs !== undefined && fiber !== undefined ? round(Math.max(0, carbs - fiber)) : undefined,
      protein: nutrient(r, 'Protein'),
      fat: nutrient(r, 'Fat'),
    },
  };
}

// ---------------------------------------------------------------------------
// Recipe videos (YouTube) via Spoonacular's video search
// ---------------------------------------------------------------------------

/**
 * Find a YouTube video for a recipe, or undefined.
 *
 * Spoonacular's video index rarely matches a full recipe title, so we search
 * for the first two key words (usually the main ingredients) and let
 * pickVideo() keep only a close match. Costs 1 quota point per recipe; the
 * result is cached with the recipe. Any failure just means "no link".
 */
async function findVideo(title: string): Promise<string | undefined> {
  if (!config.videoLinks) return undefined;
  const words = keywords(title);
  if (words.length === 0) return undefined;
  try {
    const data = await fetchSpoonacular<{ videos?: VideoCandidate[] }>('food/videos/search', {
      query: words.slice(0, 2).join(' '),
      number: 10,
    });
    const best = pickVideo(title, data.videos ?? []);
    return best ? `https://www.youtube.com/watch?v=${best.youTubeId}` : undefined;
  } catch {
    return undefined;
  }
}

/** One low-carb list query. `maxCarbs` makes Spoonacular include carbs per result. */
async function lowCarbSearch(params: Record<string, string | number | boolean>, category?: string): Promise<ListResponse> {
  const data = await fetchSpoonacular<{ results: RawRecipe[] }>('recipes/complexSearch', {
    maxCarbs: config.maxCarbs,
    number: config.resultsPerPage,
    addRecipeInformation: true,
    ...params,
  });
  return { meals: data.results.map((r) => toSummary(r, category)), maxCarbs: config.maxCarbs };
}

// ---------------------------------------------------------------------------
// Express plumbing
// ---------------------------------------------------------------------------

const asyncHandler =
  (fn: (req: Request, res: Response) => Promise<void>): RequestHandler =>
  (req: Request, res: Response, next: NextFunction) => {
    fn(req, res).catch(next);
  };

function setCacheHeaders(res: Response, maxAgeSeconds: number, swrSeconds = 0): void {
  res.set(
    'Cache-Control',
    `public, max-age=${maxAgeSeconds}${swrSeconds ? `, stale-while-revalidate=${swrSeconds}` : ''}`,
  );
}

function queryString(req: Request, names: string[], maxLength: number): string | undefined {
  for (const name of names) {
    const value = req.query[name];
    if (value === undefined) continue;
    if (typeof value !== 'string') throw new HttpError(400, `Query parameter "${name}" must be a string`);
    const trimmed = value.trim();
    if (trimmed.length > maxLength) {
      throw new HttpError(400, `Query parameter "${name}" must be at most ${maxLength} characters`);
    }
    return trimmed;
  }
  return undefined;
}

export const recipesRouter = Router();

recipesRouter.get('/health', (_req, res) => {
  res.set('Cache-Control', 'no-store').json({ ok: true, configured: Boolean(config.apiKey) });
});

recipesRouter.get(
  '/search',
  asyncHandler(async (req, res) => {
    const q = queryString(req, ['q', 's'], 100) ?? '';
    const filters = parseFilters(req);
    const key = `search:${q.toLowerCase()}:${filters.key}`;
    // No query = "browse": most popular low-carb recipes.
    const [data, hit] = await listCache.getOrLoad(key, () =>
      lowCarbSearch({ ...(q ? { query: q } : { sort: 'popularity' }), ...filters.params }),
    );
    res.set('X-Cache', hit ? 'HIT' : 'MISS');
    setCacheHeaders(res, 900, 86_400);
    res.json(data);
  }),
);

recipesRouter.get(
  '/filter',
  asyncHandler(async (req, res) => {
    const raw = queryString(req, ['c'], 50);
    if (!raw) throw new HttpError(400, 'Query parameter "c" (category) is required');
    const type = raw.toLowerCase();
    if (!(CATEGORIES as readonly string[]).includes(type)) throw new HttpError(400, 'Unknown category');

    const filters = parseFilters(req);
    const [data, hit] = await listCache.getOrLoad(`filter:${type}:${filters.key}`, () =>
      lowCarbSearch({ type, sort: 'popularity', ...filters.params }, titleCase(type)),
    );
    res.set('X-Cache', hit ? 'HIT' : 'MISS');
    setCacheHeaders(res, 900, 86_400);
    res.json(data);
  }),
);

recipesRouter.get(
  '/meal/:id',
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    if (!/^\d{1,10}$/.test(id ?? '')) throw new HttpError(400, 'Recipe id must be numeric');
    const [meal, hit] = await mealCache.getOrLoad(id!, async () => {
      const raw = await fetchSpoonacular<RawRecipe>(`recipes/${id}/information`, { includeNutrition: true });
      const youtube = await findVideo(raw.title);
      return { ...toMeal(raw), ...(youtube ? { youtube } : {}) };
    });
    res.set('X-Cache', hit ? 'HIT' : 'MISS');
    setCacheHeaders(res, 3600, 86_400);
    res.json({ meal });
  }),
);

recipesRouter.get('/categories', (_req, res) => {
  setCacheHeaders(res, 86_400, 7 * 86_400);
  res.json({
    categories: CATEGORIES.map((value, i) => ({
      id: String(i + 1),
      name: titleCase(value),
      thumbnail: '',
      description: '',
    })),
  });
});

recipesRouter.get(
  '/random',
  asyncHandler(async (_req, res) => {
    // /recipes/random can't filter by carbs, so use complexSearch with random sort.
    const data = await lowCarbSearch({ sort: 'random', number: 1 });
    const meal = data.meals[0];
    if (!meal) throw new HttpError(502, 'Recipe service returned no recipe');
    res.set('Cache-Control', 'no-store');
    res.json({ meal });
  }),
);
```

### `server/src/routes/stores.ts`

```ts title="server/src/routes/stores.ts"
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
```

### `server/tsconfig.build.json`

```json title="server/tsconfig.build.json"
{
  "extends": "./tsconfig.json",
  "exclude": ["src/**/*.test.ts"]
}
```

### `server/tsconfig.json`

```json title="server/tsconfig.json"
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "sourceMap": true
  },
  "include": ["src"]
}
```

### `client/.env.example`

```bash title="client/.env.example"
# Where the Vite dev/preview server proxies /api/* to (the Express server).
VITE_API_PROXY_TARGET=http://localhost:5174
# Optional absolute API origin for production builds when the client and server
# live on different origins WITHOUT a rewrite proxy (e.g. https://recipes-api.onrender.com).
# Leave empty to call same-origin /api/* (recommended). Never put the MealDB key here.
VITE_API_BASE=
```

### `client/.gitignore`

```text title="client/.gitignore"
node_modules
dist
.env
.env.local
```

### `client/components.json`

```json title="client/components.json"
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.cjs",
    "css": "src/styles/globals.css",
    "baseColor": "stone",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide"
}
```

### `client/index.html`

```html title="client/index.html"
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>Low-Carb Recipes</title>
    <meta name="description" content="Browse, search and save low-carb recipes — your favorites work offline." />
    <meta name="theme-color" content="#ea580c" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#1c1917" media="(prefers-color-scheme: dark)" />
    <meta name="color-scheme" content="light dark" />

    <link rel="manifest" href="/manifest.webmanifest" />
    <link rel="icon" href="/icons/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/icons/icon-192.png" sizes="192x192" type="image/png" />
    <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-title" content="Low-Carb" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />

    <link rel="preconnect" href="https://img.spoonacular.com" />

    <!-- Applies the saved theme before first paint (external file so a strict CSP works). -->
    <script src="/theme-init.js"></script>
  </head>
  <body>
    <noscript>
      <p style="padding: 1rem; font-family: system-ui">Low-Carb Recipes needs JavaScript enabled to run.</p>
    </noscript>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### `client/netlify.toml`

```toml title="client/netlify.toml"
# Netlify: build the client and proxy /api/* to the Express server on Render,
# so the browser stays same-origin and never sees the MealDB key.
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/api/*"
  to = "https://YOUR-RENDER-SERVICE.onrender.com/api/:splat"
  status = 200
  force = true

# SPA fallback for client-side routes.
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

# The service worker and manifest must always be revalidated, or updates stall.
[[headers]]
  for = "/sw.js"
  [headers.values]
    Cache-Control = "no-cache"

[[headers]]
  for = "/manifest.webmanifest"
  [headers.values]
    Cache-Control = "no-cache"

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

### `client/package.json`

```json title="client/package.json"
{
  "name": "recipes-pwa-client",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit",
    "icons": "node scripts/generate-icons.mjs",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@radix-ui/react-dialog": "^1.1.4",
    "@radix-ui/react-slot": "^1.1.1",
    "@radix-ui/react-switch": "^1.4.4",
    "@tanstack/react-query": "^5.62.8",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "idb": "^8.0.1",
    "lucide-react": "^0.468.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.28.0",
    "sonner": "^1.7.1",
    "tailwind-merge": "^2.5.5",
    "tailwindcss-animate": "^1.0.7"
  },
  "devDependencies": {
    "@types/node": "^22.10.2",
    "@types/react": "^18.3.18",
    "@types/react-dom": "^18.3.5",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "typescript": "~5.7.2",
    "vite": "^6.0.5",
    "vitest": "^3.2.7"
  }
}
```

### `client/postcss.config.cjs`

```js title="client/postcss.config.cjs"
// client/postcss.config.cjs
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

### `client/public/icons/favicon.svg`

```svg title="client/public/icons/favicon.svg"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Recipes">
  <rect width="64" height="64" rx="14" fill="#ea580c"/>
  <circle cx="32" cy="34" r="18" fill="none" stroke="#fff" stroke-width="4"/>
  <circle cx="32" cy="34" r="10" fill="#fff"/>
  <rect x="9" y="12" width="3" height="16" rx="1.5" fill="#fff"/>
  <rect x="52" y="12" width="3" height="16" rx="1.5" fill="#fff"/>
</svg>
```

### `client/public/manifest.webmanifest`

```json title="client/public/manifest.webmanifest"
{
  "id": "/",
  "name": "Low-Carb Recipes",
  "short_name": "Low-Carb",
  "description": "Browse, search and save low-carb recipes with net-carb counts. Favorites work offline.",
  "lang": "en",
  "dir": "ltr",
  "start_url": "/?source=pwa",
  "scope": "/",
  "display": "standalone",
  "orientation": "any",
  "background_color": "#fafaf9",
  "theme_color": "#ea580c",
  "categories": ["food", "health", "lifestyle"],
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "/icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" },
    { "src": "/icons/favicon.svg", "sizes": "any", "type": "image/svg+xml", "purpose": "any" }
  ],
  "shortcuts": [
    {
      "name": "Favorites",
      "short_name": "Favorites",
      "description": "Open your saved recipes (works offline)",
      "url": "/favorites",
      "icons": [{ "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" }]
    }
  ]
}
```

### `client/public/offline.html`

```html title="client/public/offline.html"
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Offline · Low-Carb Recipes</title>
    <meta name="theme-color" content="#ea580c" />
    <link rel="icon" href="/icons/favicon.svg" type="image/svg+xml" />
    <!--
      Shown by the service worker for navigations when the network is down AND
      the app shell isn't cached (e.g. the precache failed). Fully self-contained:
      no external CSS/JS, so it renders with zero network.
    -->
    <style>
      :root { color-scheme: light dark; --bg: #fafaf9; --fg: #1c1917; --muted: #57534e; --primary: #ea580c; --card: #ffffff; --border: #e7e5e4; }
      @media (prefers-color-scheme: dark) { :root { --bg: #0c0a09; --fg: #fafaf9; --muted: #a8a29e; --card: #1c1917; --border: #292524; } }
      * { box-sizing: border-box; }
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 1.5rem;
             font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
             background: var(--bg); color: var(--fg); }
      main { max-width: 28rem; width: 100%; background: var(--card); border: 1px solid var(--border);
             border-radius: 1rem; padding: 2rem; text-align: center; }
      h1 { margin: 1rem 0 0.5rem; font-size: 1.5rem; }
      p { color: var(--muted); line-height: 1.5; margin: 0 0 1.5rem; }
      .actions { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; }
      a { display: inline-block; padding: 0.625rem 1.125rem; border-radius: 0.5rem; text-decoration: none;
          font-weight: 600; border: 1px solid var(--border); color: var(--fg); }
      a.primary { background: var(--primary); border-color: var(--primary); color: #fff; }
      a:focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
    </style>
  </head>
  <body>
    <main>
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
           stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 20h.01" /><path d="M8.5 16.43a5 5 0 0 1 7 0" /><path d="M5 12.86a10 10 0 0 1 5.17-2.69" />
        <path d="M19 12.86a10 10 0 0 0-2.007-1.523" /><path d="M2 8.82a15 15 0 0 1 4.177-2.643" />
        <path d="M22 8.82a15 15 0 0 0-11.288-3.764" /><path d="m2 2 20 20" />
      </svg>
      <h1>You're offline</h1>
      <p>
        This page isn't available without a connection yet. Once Low-Carb Recipes has loaded online at least once,
        your saved favorites are available offline.
      </p>
      <div class="actions">
        <a class="primary" href="/">Try again</a>
        <a href="/favorites">Open favorites</a>
      </div>
    </main>
  </body>
</html>
```

### `client/public/robots.txt`

```text title="client/public/robots.txt"
User-agent: *
Allow: /
```

### `client/public/theme-init.js`

```js title="client/public/theme-init.js"
// client/public/theme-init.js
// Runs synchronously in <head> to set the theme class before React mounts,
// preventing a light/dark "flash". Keep the storage key in sync with ThemeProvider.
(function () {
  try {
    var stored = localStorage.getItem('recipes-theme') || 'system';
    var dark =
      stored === 'dark' || (stored === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.add(dark ? 'dark' : 'light');
  } catch (e) {
    /* localStorage unavailable (privacy mode) — fall back to light. */
  }
})();
```

### `client/scripts/generate-icons.mjs`

```js title="client/scripts/generate-icons.mjs"
// client/scripts/generate-icons.mjs
/**
 * Generates PLACEHOLDER PNG icons for the web app manifest with zero
 * dependencies (raw PNG encoding via zlib). Replace the output in
 * public/icons/ with real artwork before shipping.
 *
 *   node scripts/generate-icons.mjs
 *
 * Draws an orange tile with a white "plate". The maskable variant keeps the
 * artwork inside the central 80% safe zone and fills the full square.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../public/icons');
const ORANGE = [234, 88, 12];
const WHITE = [255, 255, 255];

// --- PNG encoding -------------------------------------------------------------
const CRC_TABLE = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function encodePng(size, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0; // filter: none
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// --- Drawing (4x4 supersampling for smooth edges) -----------------------------
function render(size, { maskable }) {
  const rgba = Buffer.alloc(size * size * 4);
  const S = 4;
  const radius = maskable ? 0 : 0.22; // rounded tile corners (fraction of size)
  const scale = maskable ? 0.72 : 1; // shrink artwork into the maskable safe zone

  const sample = (u, v) => {
    // u, v in [0,1]; returns [color, alpha] or null when outside the tile.
    if (radius > 0) {
      const cx = Math.min(Math.max(u, radius), 1 - radius);
      const cy = Math.min(Math.max(v, radius), 1 - radius);
      if ((u - cx) ** 2 + (v - cy) ** 2 > radius ** 2) return null;
    }
    const x = (u - 0.5) / scale;
    const y = (v - 0.53) / scale;
    const d = Math.hypot(x, y);
    if (d < 0.16) return WHITE; // food
    if (d > 0.25 && d < 0.31) return WHITE; // plate rim
    const fork = Math.abs(x + 0.4) < 0.025 && y > -0.36 && y < -0.04;
    const knife = Math.abs(x - 0.4) < 0.025 && y > -0.36 && y < -0.04;
    if (fork || knife) return WHITE;
    return ORANGE;
  };

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < S; sy++) {
        for (let sx = 0; sx < S; sx++) {
          const c = sample((px + (sx + 0.5) / S) / size, (py + (sy + 0.5) / S) / size);
          if (!c) continue;
          r += c[0]; g += c[1]; b += c[2]; a += 255;
        }
      }
      const n = S * S;
      const i = (py * size + px) * 4;
      const cover = a / 255;
      rgba[i] = cover ? Math.round(r / cover) : 0;
      rgba[i + 1] = cover ? Math.round(g / cover) : 0;
      rgba[i + 2] = cover ? Math.round(b / cover) : 0;
      rgba[i + 3] = Math.round(a / n);
    }
  }
  return encodePng(size, rgba);
}

fs.mkdirSync(outDir, { recursive: true });
const targets = [
  ['icon-192.png', 192, false],
  ['icon-512.png', 512, false],
  ['maskable-512.png', 512, true],
  ['apple-touch-icon.png', 180, true], // iOS adds its own rounding; full-bleed looks best
];
for (const [name, size, maskable] of targets) {
  fs.writeFileSync(path.join(outDir, name), render(size, { maskable }));
  console.log(`wrote public/icons/${name}`);
}
```

### `client/src/App.tsx`

```tsx title="client/src/App.tsx"
// client/src/App.tsx
import { Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import DataTools from '@/pages/DataTools';
import CookMode from '@/pages/CookMode';
import Details from '@/pages/Details';
import Favorites from '@/pages/Favorites';
import Home from '@/pages/Home';
import MealPlan from '@/pages/MealPlan';
import NotFound from '@/pages/NotFound';
import ShoppingList from '@/pages/ShoppingList';

/**
 * Pages are imported eagerly (they're small) so the whole UI is part of the
 * precached bundle and every route renders offline on first try.
 */
export default function App() {
  return (
    <Routes>
      {/* Cook mode is full-screen, outside the normal header/footer. */}
      <Route path="meal/:id/cook" element={<CookMode />} />
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="meal/:id" element={<Details />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="list" element={<ShoppingList />} />
        <Route path="plan" element={<MealPlan />} />
        <Route path="data" element={<DataTools />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
```

### `client/src/components/AddToListButton.tsx`

```tsx title="client/src/components/AddToListButton.tsx"
// client/src/components/AddToListButton.tsx
import { Check, ListPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useAddToList, useShoppingList } from '@/features/shoppingList/useShoppingList';
import type { Meal } from '@/lib/types';

/** Adds the recipe at the chosen servings, or updates the servings if it's already on the list. */
export function AddToListButton({ meal, servings }: { meal: Meal; servings?: number }) {
  const navigate = useNavigate();
  const add = useAddToList();
  const onList = useShoppingList().data?.find((r) => r.id === meal.id);
  const target = servings ?? meal.servings;
  const upToDate = onList && onList.servings === target;

  return (
    <Button
      variant="outline"
      disabled={add.isPending}
      onClick={() => {
        if (upToDate) {
          navigate('/list');
          return;
        }
        add.mutate(
          { meal, servings: target },
          {
            onSuccess: () =>
              toast.success(onList ? 'Shopping list updated' : 'Added to shopping list', {
                description: target ? `${target} servings` : undefined,
                action: { label: 'View list', onClick: () => navigate('/list') },
              }),
            onError: () => toast.error('Could not update the shopping list'),
          },
        );
      }}
    >
      {upToDate ? <Check aria-hidden="true" /> : <ListPlus aria-hidden="true" />}
      {upToDate ? 'On shopping list' : onList ? 'Update shopping list' : 'Add to shopping list'}
    </Button>
  );
}
```

### `client/src/components/AddToPlanButton.tsx`

```tsx title="client/src/components/AddToPlanButton.tsx"
// client/src/components/AddToPlanButton.tsx
/** "Add to meal plan" dialog on a recipe: pick a day and meal; servings come from the recipe page. */
import { CalendarPlus } from 'lucide-react';
import { useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import type { MealSlot } from '@/features/mealPlan/db';
import { useAddToPlan } from '@/features/mealPlan/useMealPlan';
import { formatDay, isISODate, SLOTS, startOfWeek, toISODate } from '@/features/mealPlan/week';
import type { Meal } from '@/lib/types';

const selectClass =
  'h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

/** A sensible default meal for a recipe's meal type. */
function guessSlot(meal: Meal): MealSlot {
  const c = (meal.category ?? '').toLowerCase();
  if (/breakfast|morning|brunch/.test(c)) return 'breakfast';
  if (/snack|appetizer|dessert|drink/.test(c)) return 'snack';
  if (/lunch|salad|soup/.test(c)) return 'lunch';
  return 'dinner';
}

export function AddToPlanButton({ meal, servings }: { meal: Meal; servings?: number }) {
  const ids = { date: useId(), slot: useId() };
  const navigate = useNavigate();
  const add = useAddToPlan();
  const [date, setDate] = useState(() => toISODate(new Date()));
  const [slot, setSlot] = useState<MealSlot>(() => guessSlot(meal));

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <CalendarPlus aria-hidden="true" /> Add to meal plan
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add to meal plan</DialogTitle>
          <DialogDescription>
            {meal.name}
            {servings ? ` · ${servings} servings` : ''}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor={ids.date} className="text-sm font-medium">
              Day
            </label>
            <Input id={ids.date} type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
          </div>
          <div className="space-y-1">
            <label htmlFor={ids.slot} className="text-sm font-medium">
              Meal
            </label>
            <select id={ids.slot} className={selectClass} value={slot} onChange={(e) => setSlot(e.target.value as MealSlot)}>
              {SLOTS.map((s) => (
                <option key={s.slot} value={s.slot}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              disabled={!isISODate(date)}
              onClick={() =>
                add.mutate(
                  { meal, date, slot, servings },
                  {
                    onSuccess: () =>
                      toast.success(`Planned for ${formatDay(date, { weekday: 'long', day: 'numeric', month: 'short' })}`, {
                        action: { label: 'View plan', onClick: () => navigate(`/plan?week=${startOfWeek(date)}`) },
                      }),
                    onError: () => toast.error('Could not add to the plan'),
                  },
                )
              }
            >
              Add to plan
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

### `client/src/components/CategoryChips.tsx`

```tsx title="client/src/components/CategoryChips.tsx"
// client/src/components/CategoryChips.tsx
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { api } from '@/lib/api';
import { queryKeys } from '@/lib/queryClient';
import { cn } from '@/lib/utils';

interface Props {
  selected: string;
  onSelect: (category: string) => void;
}

/** Horizontally scrollable toggle chips. `aria-pressed` marks the active filter. */
export function CategoryChips({ selected, onSelect }: Props) {
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: queryKeys.categories,
    queryFn: ({ signal }) => api.categories(signal),
    staleTime: 60 * 60_000,
  });

  if (isPending) {
    return (
      <div className="flex gap-2 overflow-hidden" aria-busy="true">
        <span className="sr-only">Loading categories…</span>
        {Array.from({ length: 8 }, (_, i) => (
          <Skeleton key={i} className="h-9 w-20 shrink-0 rounded-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-sm text-muted-foreground">
        Categories unavailable.{' '}
        <Button variant="link" className="h-auto p-0" onClick={() => void refetch()}>
          Retry
        </Button>
      </p>
    );
  }

  const chips = [{ id: 'all', name: '' }, ...data];

  return (
    <div role="group" aria-label="Filter by category" className="-mx-4 overflow-x-auto px-4 pb-2 [scrollbar-width:thin]">
      <div className="flex w-max gap-2 p-1">
        {chips.map((c) => {
          const active = selected === c.name;
          return (
            <Button
              key={c.id}
              type="button"
              size="sm"
              variant={active ? 'default' : 'outline'}
              aria-pressed={active}
              onClick={() => onSelect(c.name)}
              className={cn('rounded-full', !active && 'bg-card')}
            >
              {c.name || 'All'}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
```

### `client/src/components/EmptyState.tsx`

```tsx title="client/src/components/EmptyState.tsx"
// client/src/components/EmptyState.tsx
import type { LucideIcon } from 'lucide-react';

interface Props {
  icon: LucideIcon;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function EmptyState({ icon: Icon, title, description, children }: Props) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-lg border border-dashed p-10 text-center">
      <Icon className="h-10 w-10 text-muted-foreground" aria-hidden="true" />
      <h2 className="text-lg font-semibold">{title}</h2>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
      {children && <div className="mt-2 flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  );
}
```

### `client/src/components/ErrorBoundary.tsx`

```tsx title="client/src/components/ErrorBoundary.tsx"
// client/src/components/ErrorBoundary.tsx
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorState } from './ErrorState';

interface Props {
  children: ReactNode;
  /** Optional custom fallback. */
  fallback?: (error: Error, reset: () => void) => ReactNode;
}
interface State {
  error: Error | null;
}

/**
 * Catches render errors so one broken view doesn't blank the whole app.
 * AppLayout keys an instance by pathname, so navigating away also resets it.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Hook up Sentry/LogRocket etc. here.
    console.error('Uncaught UI error:', error, info.componentStack);
  }

  reset = () => this.setState({ error: null });

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (this.props.fallback) return this.props.fallback(error, this.reset);
    return (
      <div className="container py-12">
        <ErrorState
          title="Something went wrong"
          message="This part of the app crashed. You can try again, or head back home."
          onRetry={this.reset}
          showHomeLink
        />
      </div>
    );
  }
}
```

### `client/src/components/ErrorState.tsx`

```tsx title="client/src/components/ErrorState.tsx"
// client/src/components/ErrorState.tsx
import { AlertTriangle, WifiOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface Props {
  title?: string;
  message: string;
  offline?: boolean;
  onRetry?: () => void;
  showHomeLink?: boolean;
}

export function ErrorState({ title = 'Could not load recipes', message, offline, onRetry, showHomeLink }: Props) {
  const Icon = offline ? WifiOff : AlertTriangle;
  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-lg border border-dashed p-8 text-center">
      <Icon className="h-10 w-10 text-muted-foreground" aria-hidden="true" />
      <h2 className="text-lg font-semibold">{offline ? "You're offline" : title}</h2>
      <p className="text-sm text-muted-foreground">{message}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {onRetry && <Button onClick={onRetry}>Try again</Button>}
        {offline && (
          <Button variant="outline" asChild>
            <Link to="/favorites">View favorites</Link>
          </Button>
        )}
        {showHomeLink && (
          <Button variant="outline" asChild>
            <Link to="/">Go home</Link>
          </Button>
        )}
      </div>
    </div>
  );
}
```

### `client/src/components/FavoriteButton.tsx`

```tsx title="client/src/components/FavoriteButton.tsx"
// client/src/components/FavoriteButton.tsx
import { Heart } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';
import { useFavoriteIds, useToggleFavorite } from '@/features/favorites/useFavorites';
import type { Meal, MealSummary } from '@/lib/types';
import { cn } from '@/lib/utils';

interface Props extends Omit<ButtonProps, 'onClick'> {
  meal: Meal | MealSummary;
  /** Show a text label next to the icon. */
  withLabel?: boolean;
}

/** Toggle button: `aria-pressed` conveys state; the label names the meal for context. */
export function FavoriteButton({ meal, withLabel = false, className, variant, size, ...props }: Props) {
  const ids = useFavoriteIds();
  const toggle = useToggleFavorite();
  const isFavorite = ids.has(meal.id);
  const label = isFavorite ? `Remove ${meal.name} from favorites` : `Add ${meal.name} to favorites`;

  return (
    <Button
      type="button"
      variant={variant ?? (withLabel ? (isFavorite ? 'secondary' : 'default') : 'secondary')}
      size={size ?? (withLabel ? 'default' : 'icon')}
      aria-pressed={isFavorite}
      aria-label={withLabel ? undefined : label}
      title={label}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle.mutate({ meal, favorite: !isFavorite });
      }}
      className={cn(!withLabel && 'rounded-full shadow-sm', className)}
      {...props}
    >
      <Heart aria-hidden="true" className={cn(isFavorite && 'fill-red-500 text-red-500')} />
      {withLabel && <span>{isFavorite ? 'Saved' : 'Save to favorites'}</span>}
    </Button>
  );
}
```

### `client/src/components/FiltersPanel.tsx`

```tsx title="client/src/components/FiltersPanel.tsx"
// client/src/components/FiltersPanel.tsx
/**
 * Ingredient / cuisine / cook-time filters. Ingredients apply on submit (so we
 * don't spend API quota per keystroke); the selects apply immediately.
 */
import { SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useId, useState, type FormEvent } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { activeFilterCount, CUISINES, EMPTY_FILTERS, parseIngredients, TIME_OPTIONS, type SearchFilters } from '@/lib/filters';

export const selectClass =
  'h-10 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

interface Props {
  value: SearchFilters;
  onChange: (next: SearchFilters) => void;
}

export function FiltersPanel({ value, onChange }: Props) {
  const ids = { panel: useId(), ing: useId(), cuisine: useId(), time: useId() };
  const count = activeFilterCount(value);
  const [open, setOpen] = useState(count > 0);
  const [ingredientText, setIngredientText] = useState(value.ingredients.join(', '));

  // Keep the text box in step with the URL (Back/Forward, "Clear").
  const appliedIngredients = value.ingredients.join(', ');
  useEffect(() => setIngredientText(appliedIngredients), [appliedIngredients]);

  const submitIngredients = (e: FormEvent) => {
    e.preventDefault();
    onChange({ ...value, ingredients: parseIngredients(ingredientText) });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" aria-expanded={open} aria-controls={ids.panel} onClick={() => setOpen((o) => !o)}>
          <SlidersHorizontal aria-hidden="true" /> Filters
          {count > 0 && <Badge className="ml-1 h-5 min-w-5 justify-center px-1.5">{count}</Badge>}
        </Button>
        {value.ingredients.map((i) => (
          <Badge key={i} variant="secondary" className="gap-1">
            with {i}
            <button
              type="button"
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => onChange({ ...value, ingredients: value.ingredients.filter((x) => x !== i) })}
              aria-label={`Remove ingredient filter ${i}`}
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          </Badge>
        ))}
        {value.cuisine && <Badge variant="secondary">{value.cuisine}</Badge>}
        {value.maxTime > 0 && <Badge variant="secondary">≤ {value.maxTime} min</Badge>}
        {count > 0 && (
          <Button variant="ghost" size="sm" onClick={() => onChange(EMPTY_FILTERS)}>
            Clear filters
          </Button>
        )}
      </div>

      {open && (
        <div id={ids.panel} className="grid gap-3 rounded-lg border bg-card p-4 sm:grid-cols-[2fr_1fr_1fr]">
          <form onSubmit={submitIngredients} className="space-y-1">
            <label htmlFor={ids.ing} className="text-sm font-medium">
              Must include ingredients
            </label>
            <div className="flex gap-2">
              <Input
                id={ids.ing}
                value={ingredientText}
                onChange={(e) => setIngredientText(e.target.value)}
                placeholder="e.g. eggs, spinach"
                aria-describedby={`${ids.ing}-hint`}
                maxLength={150}
              />
              <Button type="submit" variant="secondary">
                Apply
              </Button>
            </div>
            <p id={`${ids.ing}-hint`} className="text-xs text-muted-foreground">
              Up to 5, separated by commas.
            </p>
          </form>

          <div className="space-y-1">
            <label htmlFor={ids.cuisine} className="block text-sm font-medium">
              Cuisine
            </label>
            <select
              id={ids.cuisine}
              className={`${selectClass} w-full`}
              value={value.cuisine}
              onChange={(e) => onChange({ ...value, cuisine: e.target.value })}
            >
              <option value="">Any cuisine</option>
              {CUISINES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor={ids.time} className="block text-sm font-medium">
              Cook time
            </label>
            <select
              id={ids.time}
              className={`${selectClass} w-full`}
              value={value.maxTime}
              onChange={(e) => onChange({ ...value, maxTime: Number(e.target.value) })}
            >
              <option value={0}>Any time</option>
              {TIME_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t} min or less
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
```

### `client/src/components/MealCard.tsx`

```tsx title="client/src/components/MealCard.tsx"
// client/src/components/MealCard.tsx
import { Clock, CloudOff, ImageOff } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { MealSummary } from '@/lib/types';
import { grams, mealImage } from '@/lib/utils';
import { FavoriteButton } from './FavoriteButton';

interface Props {
  meal: MealSummary;
  /** Only meaningful on the Favorites page. */
  partial?: boolean;
  /** Load eagerly for above-the-fold cards. */
  priority?: boolean;
}

/**
 * Uses the "stretched link" pattern: the title link's ::after covers the card,
 * so the whole card is clickable while the favorite button stays a separate,
 * focusable control (no nested interactive elements).
 */
export function MealCard({ meal, partial, priority }: Props) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Card className="group relative flex flex-col overflow-hidden transition-shadow focus-within:ring-2 focus-within:ring-ring hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {imgFailed || !meal.thumbnail ? (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <ImageOff className="h-8 w-8" aria-hidden="true" />
            <span className="sr-only">Image unavailable</span>
          </div>
        ) : (
          <img
            src={mealImage(meal.thumbnail, 'medium')}
            alt={`Photo of ${meal.name}`}
            width={500}
            height={375}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 font-semibold leading-snug">
          <Link
            to={`/meal/${meal.id}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-0"
          >
            {meal.name}
          </Link>
        </h3>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {meal.carbs !== undefined && (
            <Badge title="Carbohydrates per serving">{grams(meal.carbs)} carbs</Badge>
          )}
          {meal.category && <Badge variant="secondary">{meal.category}</Badge>}
          {meal.area && <Badge variant="outline">{meal.area}</Badge>}
          {meal.readyInMinutes !== undefined && (
            <Badge variant="outline" className="text-muted-foreground">
              <Clock className="h-3 w-3" aria-hidden="true" /> {meal.readyInMinutes} min
            </Badge>
          )}
          {partial && (
            <Badge variant="outline" className="text-muted-foreground" title="Open once online to save the full recipe">
              <CloudOff className="h-3 w-3" aria-hidden="true" /> Summary only
            </Badge>
          )}
        </div>
      </div>

      {/* z-10 lifts the button above the stretched link overlay. */}
      <FavoriteButton meal={meal} className="absolute right-2 top-2 z-10" />
    </Card>
  );
}

export function MealCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-4">
        <Skeleton className="h-5 w-4/5" />
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-14 rounded-full" />
        </div>
      </div>
    </Card>
  );
}
```

### `client/src/components/MealGrid.tsx`

```tsx title="client/src/components/MealGrid.tsx"
// client/src/components/MealGrid.tsx
import type { MealSummary } from '@/lib/types';
import { MealCard, MealCardSkeleton } from './MealCard';

const gridClass = 'grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

interface Props {
  meals: MealSummary[];
  label: string;
  isPartial?: (meal: MealSummary) => boolean;
}

export function MealGrid({ meals, label, isPartial }: Props) {
  return (
    <ul className={gridClass} aria-label={label}>
      {meals.map((meal, i) => (
        <li key={meal.id} className="flex">
          <div className="w-full">
            <MealCard meal={meal} priority={i < 4} partial={isPartial?.(meal)} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function MealGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading recipes…</span>
      <div className={gridClass}>
        {Array.from({ length: count }, (_, i) => (
          <MealCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
```

### `client/src/components/OfflineLibrary.tsx`

```tsx title="client/src/components/OfflineLibrary.tsx"
// client/src/components/OfflineLibrary.tsx
/**
 * "Available offline": every recipe that can be opened without a connection —
 * complete favorites plus recently viewed recipes (both in IndexedDB).
 * Shown on Home while offline, in place of search results that need the network.
 */
import { useQuery } from '@tanstack/react-query';
import { WifiOff } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/EmptyState';
import { MealGrid } from '@/components/MealGrid';
import { Button } from '@/components/ui/button';
import { getAllRecent } from '@/features/favorites/recent';
import { useFavorites } from '@/features/favorites/useFavorites';
import { queryKeys } from '@/lib/queryClient';
import type { MealSummary } from '@/lib/types';
import { buildIndex } from '@/lib/searchIndex';
import { pluralize } from '@/lib/utils';

/** `query` (the current search) narrows the list with the on-device full-text index. */
export function OfflineLibrary({ query = '' }: { query?: string }) {
  const favorites = useFavorites();
  const recent = useQuery({ queryKey: queryKeys.recent, queryFn: getAllRecent, networkMode: 'always' });

  const favIndex = useMemo(() => buildIndex((favorites.data ?? []).filter((f) => f.complete)), [favorites.data]);
  const recentIndex = useMemo(() => buildIndex(recent.data ?? []), [recent.data]);

  if (favorites.isPending || recent.isPending) return null;

  const savedFavorites: MealSummary[] = favIndex.search(query);
  const favoriteIds = new Set((favorites.data ?? []).map((f) => f.id));
  const recentOnly: MealSummary[] = recentIndex.search(query).filter((r) => !favoriteIds.has(r.id));

  if (query.trim() && savedFavorites.length === 0 && recentOnly.length === 0) {
    return (
      <EmptyState
        icon={WifiOff}
        title={`No saved recipes match “${query}”`}
        description="You're offline, so only recipes saved on this device can be searched."
      />
    );
  }

  if (savedFavorites.length === 0 && recentOnly.length === 0) {
    return (
      <EmptyState
        icon={WifiOff}
        title="Nothing saved for offline yet"
        description="Recipes you open and recipes you favorite are saved on this device, so you can read them without a connection."
      />
    );
  }

  return (
    <section aria-labelledby="offline-heading" className="space-y-6">
      <div>
        <h2 id="offline-heading" className="flex items-center gap-2 text-xl font-semibold">
          <WifiOff className="h-5 w-5" aria-hidden="true" /> Available offline
        </h2>
        <p className="text-sm text-muted-foreground">
          You’re offline.{' '}
          {query.trim()
            ? `${pluralize(savedFavorites.length + recentOnly.length, 'saved recipe')} on this device ${savedFavorites.length + recentOnly.length === 1 ? 'matches' : 'match'} “${query}”.`
            : `These ${pluralize(savedFavorites.length + recentOnly.length, 'recipe')} are saved on this device.`}
        </p>
      </div>

      {savedFavorites.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold">Favorites</h3>
            <Button variant="link" size="sm" asChild>
              <Link to="/favorites">Manage favorites</Link>
            </Button>
          </div>
          <MealGrid meals={savedFavorites} label="Favorites available offline" />
        </div>
      )}

      {recentOnly.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold">Recently viewed</h3>
          <MealGrid meals={recentOnly} label="Recently viewed recipes available offline" />
        </div>
      )}
    </section>
  );
}
```

### `client/src/components/RecipePicker.tsx`

```tsx title="client/src/components/RecipePicker.tsx"
// client/src/components/RecipePicker.tsx
/**
 * Searchable list of recipes saved on this device (complete favorites +
 * recently viewed), used by the meal planner. Items can be dragged onto the
 * calendar, or picked with a click / Enter (the keyboard and touch path).
 */
import { useQuery } from '@tanstack/react-query';
import { GripVertical } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { favoriteToMeal } from '@/features/favorites/db';
import { getAllRecent } from '@/features/favorites/recent';
import { useFavorites } from '@/features/favorites/useFavorites';
import { queryKeys } from '@/lib/queryClient';
import { buildIndex } from '@/lib/searchIndex';
import type { Meal } from '@/lib/types';
import { grams, mealImage } from '@/lib/utils';

/** MIME-like type used for drag data (a recipe id). */
export const RECIPE_DRAG_TYPE = 'application/x-recipe-id';

/** Every full recipe saved on this device, favorites first. */
export function useSavedRecipes(): { recipes: Meal[]; isPending: boolean } {
  const favorites = useFavorites();
  const recent = useQuery({ queryKey: queryKeys.recent, queryFn: getAllRecent, networkMode: 'always' });
  const recipes = useMemo(() => {
    const out: Meal[] = (favorites.data ?? []).filter((f) => f.complete).map(favoriteToMeal);
    const seen = new Set(out.map((m) => m.id));
    for (const r of recent.data ?? []) {
      if (seen.has(r.id)) continue;
      const { viewedAt: _viewedAt, ...meal } = r;
      out.push(meal);
    }
    return out;
  }, [favorites.data, recent.data]);
  return { recipes, isPending: favorites.isPending || recent.isPending };
}

interface Props {
  onPick?: (meal: Meal) => void;
  /** Allow dragging items (the sidebar tray). */
  draggable?: boolean;
  className?: string;
}

export function RecipePicker({ onPick, draggable, className }: Props) {
  const searchId = useId();
  const { recipes, isPending } = useSavedRecipes();
  const [text, setText] = useState('');
  const index = useMemo(() => buildIndex(recipes), [recipes]);
  const visible = index.search(text);

  return (
    <div className={className}>
      <label htmlFor={searchId} className="sr-only">
        Search your saved recipes
      </label>
      <Input id={searchId} type="search" placeholder="Search saved recipes" value={text} onChange={(e) => setText(e.target.value)} />
      {isPending ? null : recipes.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">
          No saved recipes yet. Open or favorite recipes from <Link to="/" className="text-primary underline-offset-4 hover:underline">Browse</Link>{' '}
          and they’ll appear here.
        </p>
      ) : (
        <ul className="mt-3 space-y-1" aria-label="Saved recipes">
          {visible.length === 0 && <li className="text-sm text-muted-foreground">No matches.</li>}
          {visible.map((m) => (
            <li
              key={m.id}
              draggable={draggable}
              onDragStart={(e) => {
                e.dataTransfer.setData(RECIPE_DRAG_TYPE, m.id);
                e.dataTransfer.effectAllowed = 'copy';
              }}
              className={draggable ? 'cursor-grab active:cursor-grabbing' : undefined}
            >
              <button
                type="button"
                onClick={() => onPick?.(m)}
                className="flex w-full items-center gap-2 rounded-md p-1.5 text-left text-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {draggable && <GripVertical className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
                <img src={mealImage(m.thumbnail, 'small')} alt="" className="h-9 w-12 shrink-0 rounded object-cover" loading="lazy" />
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 font-medium">{m.name}</span>
                  {m.carbs !== undefined && <span className="text-xs text-muted-foreground">{grams(m.carbs)} carbs</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

### `client/src/components/ServingsStepper.tsx`

```tsx title="client/src/components/ServingsStepper.tsx"
// client/src/components/ServingsStepper.tsx
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
  value: number;
  original: number;
  onChange: (servings: number) => void;
  min?: number;
  max?: number;
}

/** "– 4 servings +" stepper for scaling a recipe. The count is announced politely. */
export function ServingsStepper({ value, original, onChange, min = 1, max = 48 }: Props) {
  return (
    <div className="flex items-center gap-1" role="group" aria-label="Servings">
      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Fewer servings"
      >
        <Minus aria-hidden="true" />
      </Button>
      <span className="min-w-[6.5rem] text-center text-sm tabular-nums" aria-live="polite">
        {value} {value === 1 ? 'serving' : 'servings'}
      </span>
      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="More servings"
      >
        <Plus aria-hidden="true" />
      </Button>
      {value !== original && (
        <Button variant="ghost" size="sm" onClick={() => onChange(original)} aria-label={`Reset to ${original} servings`}>
          <RotateCcw aria-hidden="true" /> Reset
        </Button>
      )}
    </div>
  );
}
```

### `client/src/components/StepTimers.tsx`

```tsx title="client/src/components/StepTimers.tsx"
// client/src/components/StepTimers.tsx
/** Timer buttons for the cooking times found in one recipe step ("⏱ 10–12 min"). */
import { Timer as TimerIcon } from 'lucide-react';
import { useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { unlockAudio } from '@/features/timers/alerts';
import { parseDurations } from '@/features/timers/parseDurations';
import { timerActions, useTimers } from '@/features/timers/store';
import { formatClock, remainingMs } from '@/features/timers/timerState';
import { useNow } from '@/features/timers/useNow';
import { cn } from '@/lib/utils';

interface Props {
  step: string;
  stepNumber: number;
  recipeId: string;
  recipeName: string;
  size?: 'sm' | 'lg';
}

export function StepTimers({ step, stepNumber, recipeId, recipeName, size = 'sm' }: Props) {
  const durations = useMemo(() => parseDurations(step), [step]);
  const timers = useTimers();
  const active = timers.filter((t) => t.recipeId === recipeId && t.label.startsWith(`Step ${stepNumber} ·`));
  const now = useNow(active.some((t) => t.status === 'running'));
  if (durations.length === 0) return null;

  return (
    <div className={cn('flex flex-wrap gap-2', size === 'sm' ? 'mt-2' : 'mt-4')}>
      {durations.map((d, i) => {
        const label = `Step ${stepNumber} · ${d.label}`;
        const timer = active.find((t) => t.label === label && t.status !== 'done');
        return (
          <Button
            key={`${d.seconds}-${i}`}
            variant={timer ? 'default' : 'outline'}
            size={size === 'sm' ? 'sm' : 'lg'}
            className={cn(size === 'sm' && 'h-8')}
            onClick={() => {
              unlockAudio(); // so the alarm can play later
              if (timer) {
                if (timer.status === 'running') timerActions.pause(timer.id);
                else timerActions.resume(timer.id);
              } else {
                timerActions.start({ label, durationMs: d.seconds * 1000, recipeId, recipeName });
              }
            }}
            aria-label={
              timer
                ? `${timer.status === 'running' ? 'Pause' : 'Resume'} timer for step ${stepNumber}, ${formatClock(remainingMs(timer, now))} left`
                : `Start a ${d.label} timer for step ${stepNumber}`
            }
          >
            <TimerIcon aria-hidden="true" />
            {timer ? `${formatClock(remainingMs(timer, now))}${timer.status === 'paused' ? ' (paused)' : ''}` : d.label}
          </Button>
        );
      })}
    </div>
  );
}
```

### `client/src/components/StoreFinder.tsx`

```tsx title="client/src/components/StoreFinder.tsx"
// client/src/components/StoreFinder.tsx
/**
 * "Find a store near me": asks for the browser's location (only when the user
 * presses the button), then lists the nearest supermarkets and grocers with
 * directions links, plus a copyable shopping list for the recipe.
 *
 * No public service reports store stock, so supermarkets are flagged as the
 * best bet for buying every ingredient in one trip.
 *
 * Offline: the last successful result is kept in localStorage (on this device
 * only) and shown when there's no connection, with the time it was saved.
 */
import { useMutation } from '@tanstack/react-query';
import { Check, ClipboardCopy, Loader2, LocateFixed, MapPin, Navigation, ShoppingBasket } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { api, ApiError } from '@/lib/api';
import type { Meal, Store, StoreList } from '@/lib/types';
import { measureFor } from '@/lib/quantities';
import { useUnits } from '@/lib/units';

class LocationError extends Error {}

/** Wrap the callback Geolocation API in a promise with friendly messages. */
function getPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new LocationError("This browser can't share your location."));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, (err) => {
      const messages: Record<number, string> = {
        1: 'Location access was blocked. Allow it in your browser’s site settings, or search in Maps instead.',
        2: "Your location isn't available right now. Try again, or search in Maps instead.",
        3: 'Finding your location took too long. Try again.',
      };
      reject(new LocationError(messages[err.code] ?? 'Could not get your location.'));
    }, { enableHighAccuracy: false, timeout: 15_000, maximumAge: 5 * 60_000 });
  });
}

const directionsUrl = (s: Store) =>
  `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}&travelmode=driving`;
/** Waze deep link: opens the Waze app on phones (or waze.com on desktop) and starts navigation. */
const wazeUrl = (s: Store) => `https://waze.com/ul?ll=${s.lat},${s.lon}&navigate=yes`;
const appleMapsUrl = (s: Store) => `https://maps.apple.com/?daddr=${s.lat},${s.lon}&q=${encodeURIComponent(s.name)}`;
/** Works without our server or location permission: Maps uses its own idea of where you are. */
const MAPS_SEARCH_URL = 'https://www.google.com/maps/search/grocery+store+near+me/';

const SAVED_KEY = 'recipes-last-stores';
interface SavedStores {
  savedAt: number;
  data: StoreList;
}
function loadSaved(): SavedStores | undefined {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    return raw ? (JSON.parse(raw) as SavedStores) : undefined;
  } catch {
    return undefined;
  }
}
function storeSaved(data: StoreList): SavedStores {
  const saved = { savedAt: Date.now(), data };
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
  } catch {
    // Storage full or blocked: offline copy just won't be available.
  }
  return saved;
}

function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
}

/** `factor` scales the shopping list to the servings chosen on the recipe page. */
export function StoreFinder({ meal, factor = 1 }: { meal: Meal; factor?: number }) {
  const online = useOnlineStatus();
  const [units] = useUnits();
  const [copied, setCopied] = useState(false);

  const [saved, setSaved] = useState<SavedStores | undefined>(loadSaved);

  const search = useMutation<StoreList, Error>({
    // Run even offline so the user gets an error instead of a paused request.
    networkMode: 'always',
    onSuccess: (data) => setSaved(storeSaved(data)),
    mutationFn: async () => {
      const pos = await getPosition();
      return api.stores(pos.coords.latitude, pos.coords.longitude);
    },
  });

  const shoppingList = meal.ingredients.map((i) => `• ${measureFor(i, units, factor)} ${i.name}`.replace(/\s+/g, ' ')).join('\n');

  async function copyList() {
    try {
      await navigator.clipboard.writeText(`${meal.name}\n${shoppingList}`);
      setCopied(true);
      toast.success('Shopping list copied');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy — select the list and copy it manually.');
    }
  }

  // Offline (or the lookup failed): fall back to the last saved list.
  const showingSaved = !search.data && (!online || search.isError) && saved !== undefined;
  const result = search.data ?? (showingSaved ? saved?.data : undefined);
  const stores = result?.stores ?? [];
  // The nearest supermarket is the best bet for finding everything in one trip.
  const bestId = stores.find((s) => s.kind === 'Supermarket')?.id;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <MapPin aria-hidden="true" /> Find a store near me
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Shop for this recipe</DialogTitle>
          <DialogDescription>
            Find supermarkets and grocers near you. Stores don’t publish live stock, so supermarkets are the safest bet
            for getting everything in one trip.
          </DialogDescription>
        </DialogHeader>

        <section aria-labelledby="stores-heading" className="space-y-3">
          <h3 id="stores-heading" className="sr-only">
            Nearby stores
          </h3>

          {!result && (
            <div className="space-y-2">
              <Button onClick={() => search.mutate()} disabled={search.isPending || !online} className="w-full">
                {search.isPending ? (
                  <Loader2 className="animate-spin" aria-hidden="true" />
                ) : (
                  <LocateFixed aria-hidden="true" />
                )}
                {search.isPending ? 'Finding stores…' : 'Use my location'}
              </Button>
              <p className="text-xs text-muted-foreground">
                {online
                  ? 'Your browser will ask first. Your location is rounded to about 100 m, used only for this search and never saved.'
                  : 'You’re offline. Reconnect to search for stores.'}
              </p>
            </div>
          )}

          <div aria-live="polite" className="space-y-3">
            {search.isError && (
              <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm">
                {search.error instanceof LocationError || search.error instanceof ApiError
                  ? search.error.message
                  : 'Something went wrong while searching for stores.'}
              </p>
            )}

            {showingSaved && saved && (
              <p role="status" className="rounded-md border border-dashed bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
                {online ? 'Couldn’t refresh, so this' : 'You’re offline. This'} is the list saved on{' '}
                {new Date(saved.savedAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}.
                Directions need a connection unless your maps app has offline maps.
              </p>
            )}

            {result && stores.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No grocery stores found within {result.radiusKm} km. Try searching in Maps instead.
              </p>
            )}

            {stores.length > 0 && (
              <>
                <p className="text-sm text-muted-foreground">
                  {stores.length} {stores.length === 1 ? 'store' : 'stores'} within {result?.radiusKm} km, nearest
                  first.
                </p>
                <ul className="divide-y rounded-md border">
                  {stores.map((s) => (
                    <li key={s.id} className="space-y-1 p-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium">{s.name}</span>
                        <Badge variant="outline">{s.kind}</Badge>
                        {s.id === bestId && <Badge>Best bet</Badge>}
                        <span className="ml-auto text-sm tabular-nums text-muted-foreground">
                          {formatDistance(s.distanceKm)}
                        </span>
                      </div>
                      {s.address && <p className="text-sm text-muted-foreground">{s.address}</p>}
                      {s.openingHours && (
                        <p className="text-xs text-muted-foreground">
                          Hours: <span className="font-mono">{s.openingHours}</span>
                        </p>
                      )}
                      <div className="flex flex-wrap gap-2 pt-1" role="group" aria-label={`Directions to ${s.name}`}>
                        <Button size="sm" variant="secondary" asChild>
                          <a href={directionsUrl(s)} target="_blank" rel="noopener noreferrer">
                            <Navigation aria-hidden="true" /> Google Maps
                            <span className="sr-only"> directions to {s.name} (opens in a new tab)</span>
                          </a>
                        </Button>
                        <Button size="sm" variant="secondary" asChild>
                          <a href={wazeUrl(s)} target="_blank" rel="noopener noreferrer">
                            <Navigation aria-hidden="true" /> Waze
                            <span className="sr-only"> directions to {s.name} (opens in a new tab)</span>
                          </a>
                        </Button>
                        <Button size="sm" variant="ghost" asChild>
                          <a href={appleMapsUrl(s)} target="_blank" rel="noopener noreferrer">
                            Apple Maps<span className="sr-only"> directions to {s.name} (opens in a new tab)</span>
                          </a>
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground">
                  Store data {result?.attribution}. Hours may be out of date.
                </p>
              </>
            )}

            {(search.isError || result) && (
              <div className="flex flex-wrap gap-2">
                {search.isError && (
                  <Button size="sm" onClick={() => search.mutate()} disabled={!online}>
                    Try again
                  </Button>
                )}
                <Button size="sm" variant="outline" asChild>
                  <a href={MAPS_SEARCH_URL} target="_blank" rel="noopener noreferrer">
                    <MapPin aria-hidden="true" /> Search in Google Maps
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              </div>
            )}
          </div>
        </section>

        <section aria-labelledby="list-heading" className="space-y-2 border-t pt-4">
          <div className="flex items-center justify-between gap-2">
            <h3 id="list-heading" className="flex items-center gap-2 font-semibold">
              <ShoppingBasket className="h-4 w-4" aria-hidden="true" /> Shopping list
            </h3>
            <Button size="sm" variant="ghost" onClick={() => void copyList()}>
              {copied ? <Check aria-hidden="true" /> : <ClipboardCopy aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
          <pre className="whitespace-pre-wrap rounded-md bg-muted p-3 font-sans text-sm">{shoppingList}</pre>
        </section>
      </DialogContent>
    </Dialog>
  );
}
```

### `client/src/components/TagEditor.tsx`

```tsx title="client/src/components/TagEditor.tsx"
// client/src/components/TagEditor.tsx
/**
 * Your own tags for a recipe ("meal prep", "kids love it"). Adding a tag also
 * saves the recipe to favorites, where tags live. Works offline (IndexedDB).
 */
import { Plus, Tag, X } from 'lucide-react';
import { useId, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { normalizeTag, tagCounts } from '@/features/favorites/tags';
import { useFavorites, useSetTags } from '@/features/favorites/useFavorites';
import type { Meal } from '@/lib/types';

export function TagEditor({ meal }: { meal: Meal }) {
  const ids = { input: useId(), list: useId() };
  const { data: favorites } = useFavorites();
  const setTags = useSetTags();
  const [text, setText] = useState('');

  const current = useMemo(() => favorites?.find((f) => f.id === meal.id)?.userTags ?? [], [favorites, meal.id]);
  const suggestions = useMemo(
    () => tagCounts(favorites ?? []).map((t) => t.tag).filter((t) => !current.includes(t)),
    [favorites, current],
  );

  const add = (e: FormEvent) => {
    e.preventDefault();
    const tag = normalizeTag(text);
    if (!tag) return;
    setTags.mutate({ meal, tags: [...current, tag] });
    setText('');
  };

  return (
    <section aria-labelledby={`${ids.input}-heading`} className="space-y-2">
      <h2 id={`${ids.input}-heading`} className="flex items-center gap-2 text-sm font-semibold">
        <Tag className="h-4 w-4" aria-hidden="true" /> Your tags
      </h2>
      <ul className="flex flex-wrap gap-2" aria-label="Tags on this recipe">
        {current.length === 0 && <li className="text-sm text-muted-foreground">No tags yet.</li>}
        {current.map((t) => (
          <li key={t} className="inline-flex items-center gap-1 rounded-full border bg-secondary px-2.5 py-0.5 text-xs font-medium">
            <Link to={`/favorites?tag=${encodeURIComponent(t)}`} className="hover:underline" aria-label={`Favorites tagged ${t}`}>
              {t}
            </Link>
            <button
              type="button"
              onClick={() => setTags.mutate({ meal, tags: current.filter((x) => x !== t) })}
              className="rounded-full p-0.5 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Remove tag ${t}`}
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="flex max-w-sm gap-2">
        <label htmlFor={ids.input} className="sr-only">
          Add a tag
        </label>
        <Input
          id={ids.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a tag, e.g. meal prep"
          list={ids.list}
          maxLength={30}
          className="h-9"
        />
        <datalist id={ids.list}>
          {suggestions.map((t) => (
            <option key={t} value={t} />
          ))}
        </datalist>
        <Button type="submit" size="sm" variant="secondary" disabled={!normalizeTag(text) || setTags.isPending}>
          <Plus aria-hidden="true" /> Add
        </Button>
      </form>
      {current.length === 0 && (
        <p className="text-xs text-muted-foreground">Adding a tag also saves this recipe to your favorites.</p>
      )}
    </section>
  );
}
```

### `client/src/components/TagManager.tsx`

```tsx title="client/src/components/TagManager.tsx"
// client/src/components/TagManager.tsx
/** "Manage tags" dialog: rename or delete a tag across all favorites. */
import { Check, Pencil, Tags, Trash2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { normalizeTag } from '@/features/favorites/tags';
import { useDeleteTag, useRenameTag } from '@/features/favorites/useFavorites';
import { pluralize } from '@/lib/utils';

export function TagManager({ tags }: { tags: { tag: string; count: number }[] }) {
  const rename = useRenameTag();
  const remove = useDeleteTag();
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const save = (e: FormEvent) => {
    e.preventDefault();
    const to = normalizeTag(draft);
    if (editing && to && to !== editing) rename.mutate({ from: editing, to });
    setEditing(null);
  };

  return (
    <Dialog onOpenChange={() => setEditing(null)}>
      <DialogTrigger asChild>
        <Button variant="outline" disabled={tags.length === 0}>
          <Tags aria-hidden="true" /> Manage tags
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Manage tags</DialogTitle>
          <DialogDescription>Renaming or deleting a tag changes it on every favorite. Add tags from a recipe’s page.</DialogDescription>
        </DialogHeader>
        <ul className="divide-y rounded-md border">
          {tags.map(({ tag, count }) => (
            <li key={tag} className="flex items-center gap-2 p-2">
              {editing === tag ? (
                <form onSubmit={save} className="flex flex-1 items-center gap-2">
                  <label htmlFor={`rename-${tag}`} className="sr-only">
                    New name for {tag}
                  </label>
                  <Input
                    id={`rename-${tag}`}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    maxLength={30}
                    autoFocus
                    className="h-9"
                  />
                  <Button type="submit" size="icon" variant="secondary" aria-label="Save new name">
                    <Check aria-hidden="true" />
                  </Button>
                  <Button type="button" size="icon" variant="ghost" onClick={() => setEditing(null)} aria-label="Cancel rename">
                    <X aria-hidden="true" />
                  </Button>
                </form>
              ) : (
                <>
                  <span className="flex-1 font-medium">{tag}</span>
                  <span className="text-sm text-muted-foreground">{pluralize(count, 'recipe')}</span>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => {
                      setEditing(tag);
                      setDraft(tag);
                    }}
                    aria-label={`Rename tag ${tag}`}
                  >
                    <Pencil aria-hidden="true" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => remove.mutate(tag)} aria-label={`Delete tag ${tag}`}>
                    <Trash2 aria-hidden="true" />
                  </Button>
                </>
              )}
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
```

### `client/src/components/TimerDock.tsx`

```tsx title="client/src/components/TimerDock.tsx"
// client/src/components/TimerDock.tsx
/**
 * Floating list of kitchen timers, on every page. It also "runs" the timers:
 * every half second it checks for timers that reached zero and raises the
 * alerts (notification, beep, vibration, toast). Collapsible; hidden when
 * there are no timers.
 */
import { Bell, BellOff, ChevronDown, ChevronUp, Pause, Play, Plus, Timer as TimerIcon, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { beep, notificationPermission, requestNotifications, showTimerNotification, unlockAudio, vibrate } from '@/features/timers/alerts';
import { readTimers, timerActions, useTimers, writeTimers } from '@/features/timers/store';
import { collectFinished, formatClock, remainingMs } from '@/features/timers/timerState';
import { useNow } from '@/features/timers/useNow';
import { cn } from '@/lib/utils';

export function TimerDock() {
  const timers = useTimers();
  const running = timers.some((t) => t.status === 'running');
  const now = useNow(running);
  const [open, setOpen] = useState(true);
  const [permission, setPermission] = useState(notificationPermission);

  // The engine: detect finished timers and alert once per timer.
  useEffect(() => {
    if (!running) return;
    const check = () => {
      const { list, finished } = collectFinished(readTimers(), Date.now());
      if (!finished.length) return;
      writeTimers(list);
      beep();
      vibrate();
      for (const t of finished) {
        void showTimerNotification(t);
        toast(`⏰ ${t.label} is done`, { description: t.recipeName, duration: 30_000 });
      }
      setOpen(true);
    };
    check();
    const id = setInterval(check, 500);
    // Catch up immediately when the tab becomes visible again.
    document.addEventListener('visibilitychange', check);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', check);
    };
  }, [running]);

  if (timers.length === 0) return null;
  const done = timers.filter((t) => t.status === 'done').length;

  return (
    <aside
      aria-label="Kitchen timers"
      className="fixed bottom-4 right-4 z-40 w-[min(22rem,calc(100vw-2rem))] rounded-lg border bg-background/95 shadow-lg backdrop-blur print:hidden"
    >
      <div className="flex items-center gap-2 border-b px-3 py-2">
        <TimerIcon className="h-4 w-4 text-primary" aria-hidden="true" />
        <h2 className="flex-1 text-sm font-semibold">
          Timers <span className="font-normal text-muted-foreground">({timers.length})</span>
        </h2>
        {permission === 'default' && (
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs"
            onClick={async () => setPermission(await requestNotifications())}
            title="Get a notification when a timer finishes, even in another tab"
          >
            <Bell aria-hidden="true" /> Notify me
          </Button>
        )}
        {permission === 'denied' && (
          <span title="Notifications are blocked in your browser's site settings" className="text-muted-foreground">
            <BellOff className="h-4 w-4" aria-label="Notifications blocked" />
          </span>
        )}
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Collapse timers' : 'Expand timers'}>
          {open ? <ChevronDown aria-hidden="true" /> : <ChevronUp aria-hidden="true" />}
        </Button>
      </div>

      {open && (
        <ul className="max-h-[50vh] divide-y overflow-y-auto">
          {timers.map((t) => {
            const left = remainingMs(t, now);
            return (
              <li key={t.id} className={cn('flex items-center gap-2 px-3 py-2', t.status === 'done' && 'bg-primary/10')}>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{t.label}</p>
                  {t.recipeName && (
                    <p className="truncate text-xs text-muted-foreground">
                      {t.recipeId ? (
                        <Link to={`/meal/${t.recipeId}`} className="hover:underline">
                          {t.recipeName}
                        </Link>
                      ) : (
                        t.recipeName
                      )}
                    </p>
                  )}
                </div>
                <span
                  className={cn('font-mono text-lg tabular-nums', t.status === 'done' && 'font-bold text-primary', t.status === 'paused' && 'text-muted-foreground')}
                  aria-label={t.status === 'done' ? 'Done' : `${formatClock(left)} left${t.status === 'paused' ? ', paused' : ''}`}
                >
                  {t.status === 'done' ? 'Done' : formatClock(left)}
                </span>
                <div className="flex">
                  {t.status !== 'done' && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => (t.status === 'running' ? timerActions.pause(t.id) : timerActions.resume(t.id))}
                      aria-label={t.status === 'running' ? `Pause ${t.label}` : `Resume ${t.label}`}
                    >
                      {t.status === 'running' ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => {
                      unlockAudio();
                      timerActions.add(t.id, 60_000);
                    }}
                    aria-label={`Add 1 minute to ${t.label}`}
                    title="+1 min"
                  >
                    <Plus aria-hidden="true" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => timerActions.remove(t.id)} aria-label={`Remove ${t.label}`}>
                    <X aria-hidden="true" />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {open && done > 1 && (
        <div className="border-t px-3 py-1.5 text-right">
          <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={timerActions.clearDone}>
            Clear finished
          </Button>
        </div>
      )}
      {/* Screen readers hear about finished timers through the toast; this announces the count politely. */}
      <p className="sr-only" aria-live="polite">
        {done ? `${done} timer${done === 1 ? '' : 's'} finished` : ''}
      </p>
    </aside>
  );
}
```

### `client/src/components/UnitsToggle.tsx`

```tsx title="client/src/components/UnitsToggle.tsx"
// client/src/components/UnitsToggle.tsx
import { useId } from 'react';
import { Switch } from '@/components/ui/switch';
import { useUnits } from '@/lib/units';
import { cn } from '@/lib/utils';

/** "US ◯ Metric" switch. The visible label names the switch; aria-checked says which is on. */
export function UnitsToggle({ className }: { className?: string }) {
  const [units, setUnits] = useUnits();
  const id = useId();
  const metric = units === 'metric';
  return (
    <div className={cn('flex items-center gap-2 text-sm', className)}>
      <span className={metric ? 'text-muted-foreground' : 'font-medium'} aria-hidden="true">
        US
      </span>
      <Switch
        id={id}
        checked={metric}
        onCheckedChange={(on) => setUnits(on ? 'metric' : 'us')}
        aria-label="Metric units"
      />
      <label htmlFor={id} className={cn('cursor-pointer', metric ? 'font-medium' : 'text-muted-foreground')}>
        Metric
      </label>
    </div>
  );
}
```

### `client/src/components/layout/AppLayout.tsx`

```tsx title="client/src/components/layout/AppLayout.tsx"
// client/src/components/layout/AppLayout.tsx
import { useEffect, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { TimerDock } from '@/components/TimerDock';
import { Header } from './Header';
import { NetworkStatus } from './NetworkStatus';

export function AppLayout() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  // On client-side navigation, scroll to top and move focus to <main> so
  // keyboard/screen-reader users land at the new content (not the old link).
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    mainRef.current?.focus({ preventScroll: true });
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="container flex-1 py-6 md:py-8">
        {/* Keyed by path: a crash on one page is cleared by navigating elsewhere. */}
        <ErrorBoundary key={location.pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <TimerDock />
      <footer className="border-t print:hidden">
        <div className="container py-6 text-center text-sm text-muted-foreground">
          Recipe data from{' '}
          <a href="https://spoonacular.com/food-api" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            Spoonacular
          </a>
          . Nutrition values are estimates. Favorites are stored on this device and work offline.{' '}
          <Link to="/data" className="underline underline-offset-4">
            Import & export
          </Link>
        </div>
      </footer>
      <NetworkStatus />
    </div>
  );
}
```

### `client/src/components/layout/Header.tsx`

```tsx title="client/src/components/layout/Header.tsx"
// client/src/components/layout/Header.tsx
import { CalendarDays, ChefHat, Compass, Download, Heart, ShoppingCart, WifiOff } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { ThemeToggle } from '@/components/theme-toggle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useFavorites } from '@/features/favorites/useFavorites';
import { useShoppingList } from '@/features/shoppingList/useShoppingList';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { cn } from '@/lib/utils';
import { SearchForm } from './SearchForm';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'inline-flex h-10 items-center gap-2 rounded-md px-2.5 text-sm sm:px-3 font-medium transition-colors hover:bg-accent',
    isActive ? 'text-foreground' : 'text-muted-foreground',
  );

export function Header() {
  const online = useOnlineStatus();
  const { data: favorites } = useFavorites();
  const { canInstall, promptInstall } = useInstallPrompt();
  const count = favorites?.length ?? 0;
  const listCount = useShoppingList().data?.length ?? 0;

  return (
    <header className="sticky top-0 print:hidden z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="container flex flex-wrap items-center gap-x-4 gap-y-3 py-3">
        <Link to="/" className="flex items-center gap-2 rounded-md text-lg font-bold" aria-label="Low-Carb Recipes — home">
          <ChefHat className="h-6 w-6 text-primary" aria-hidden="true" />
          <span>Low-Carb Recipes</span>
        </Link>

        <SearchForm className="order-last basis-full md:order-none md:max-w-md md:flex-1 md:basis-auto" />

        <div className="ml-auto flex items-center gap-1">
          {!online && (
            <Badge variant="outline" className="mr-1 gap-1" role="status">
              <WifiOff className="h-3 w-3" aria-hidden="true" /> Offline
            </Badge>
          )}
          <nav aria-label="Main">
            <ul className="flex items-center gap-1">
              <li>
                <NavLink to="/" end className={navLinkClass}>
                  <Compass className="h-4 w-4 sm:hidden" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">Browse</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/favorites" className={navLinkClass}>
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">Favorites</span>
                  {count > 0 && (
                    <Badge className="h-5 min-w-5 justify-center px-1.5" aria-label={`${count} saved`}>
                      {count}
                    </Badge>
                  )}
                </NavLink>
              </li>
              <li>
                <NavLink to="/plan" className={navLinkClass}>
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">Plan</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/list" className={navLinkClass}>
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">List</span>
                  {listCount > 0 && (
                    <Badge className="h-5 min-w-5 justify-center px-1.5" aria-label={`${listCount} recipes on the list`}>
                      {listCount}
                    </Badge>
                  )}
                </NavLink>
              </li>
            </ul>
          </nav>
          {canInstall && (
            <Button variant="ghost" size="icon" onClick={() => void promptInstall()} aria-label="Install app" title="Install app">
              <Download aria-hidden="true" />
            </Button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
```

### `client/src/components/layout/NetworkStatus.tsx`

```tsx title="client/src/components/layout/NetworkStatus.tsx"
// client/src/components/layout/NetworkStatus.tsx
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';

/**
 * Renders nothing; shows friendly toasts for connectivity changes and for
 * messages from the service worker (e.g. "served from cache").
 * Fixed toast ids make repeated events replace, not stack, toasts.
 */
export function NetworkStatus() {
  const online = useOnlineStatus();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      if (online) return; // don't greet online users with a toast
    }
    if (online) {
      toast.success('Back online', { id: 'network', description: 'Fresh recipes are available again.' });
    } else {
      toast.warning("You're offline", {
        id: 'network',
        description: 'Showing cached recipes. Your favorites still work.',
        duration: 6000,
      });
    }
  }, [online]);

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    const onMessage = (event: MessageEvent<{ type?: string }>) => {
      if (event.data?.type === 'SERVED_FROM_CACHE') {
        toast.info('Showing saved data', {
          id: 'served-from-cache',
          description: "We couldn't reach the network, so this is a cached copy.",
        });
      }
    };
    navigator.serviceWorker.addEventListener('message', onMessage);
    return () => navigator.serviceWorker.removeEventListener('message', onMessage);
  }, []);

  return null;
}
```

### `client/src/components/layout/SearchForm.tsx`

```tsx title="client/src/components/layout/SearchForm.tsx"
// client/src/components/layout/SearchForm.tsx
import { Search } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

/** `role="search"` landmark. Submitting navigates to `/?q=…` (shareable, back-button friendly). */
export function SearchForm({ className }: { className?: string }) {
  const inputId = useId();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const urlQuery = params.get('q') ?? '';
  const [value, setValue] = useState(urlQuery);

  // Keep the field in sync when the URL changes (back/forward, chip clicks).
  useEffect(() => setValue(urlQuery), [urlQuery]);

  return (
    <form
      role="search"
      className={cn('flex w-full items-center gap-2', className)}
      onSubmit={(e) => {
        e.preventDefault();
        const q = value.trim();
        navigate(q ? `/?q=${encodeURIComponent(q)}` : '/');
      }}
    >
      <label htmlFor={inputId} className="sr-only">
        Search low-carb recipes by name
      </label>
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          id={inputId}
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder="Search low-carb recipes… e.g. salmon"
          maxLength={100}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="pl-9"
        />
      </div>
      <Button type="submit">Search</Button>
    </form>
  );
}
```

### `client/src/components/theme-provider.tsx`

```tsx title="client/src/components/theme-provider.tsx"
// client/src/components/theme-provider.tsx
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Theme = 'light' | 'dark' | 'system';
type ResolvedTheme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
}

// Must match public/theme-init.js, which applies the theme before first paint.
const STORAGE_KEY = 'recipes-theme';
const ThemeContext = createContext<ThemeContextValue | null>(null);

function systemTheme(): ResolvedTheme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStored(): Theme {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : 'system';
  } catch {
    return 'system';
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readStored);
  const [system, setSystem] = useState<ResolvedTheme>(systemTheme);

  // Follow OS changes while in "system" mode.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setSystem(mq.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const resolvedTheme = theme === 'system' ? system : theme;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(resolvedTheme);
    root.style.colorScheme = resolvedTheme;
  }, [resolvedTheme]);

  const setTheme = useCallback((next: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
    setThemeState(next);
  }, []);

  const value = useMemo(() => ({ theme, resolvedTheme, setTheme }), [theme, resolvedTheme, setTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within <ThemeProvider>');
  return ctx;
}
```

### `client/src/components/theme-toggle.tsx`

```tsx title="client/src/components/theme-toggle.tsx"
// client/src/components/theme-toggle.tsx
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from './theme-provider';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const next = resolvedTheme === 'dark' ? 'light' : 'dark';
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      {resolvedTheme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </Button>
  );
}
```

### `client/src/components/ui/badge.tsx`

```tsx title="client/src/components/ui/badge.tsx"
// client/src/components/ui/badge.tsx  (shadcn/ui)
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        destructive: 'border-transparent bg-destructive text-destructive-foreground',
        outline: 'text-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
```

### `client/src/components/ui/button.tsx`

```tsx title="client/src/components/ui/button.tsx"
// client/src/components/ui/button.tsx  (shadcn/ui)
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
```

### `client/src/components/ui/card.tsx`

```tsx title="client/src/components/ui/card.tsx"
// client/src/components/ui/card.tsx  (shadcn/ui)
import * as React from 'react';
import { cn } from '@/lib/utils';

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('rounded-lg border bg-card text-card-foreground shadow-sm', className)} {...props} />
));
Card.displayName = 'Card';

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />,
);
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn('text-lg font-semibold leading-tight tracking-tight', className)} {...props} />
  ),
);
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => <p ref={ref} className={cn('text-sm text-muted-foreground', className)} {...props} />,
);
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />,
);
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('flex items-center p-6 pt-0', className)} {...props} />,
);
CardFooter.displayName = 'CardFooter';

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
```

### `client/src/components/ui/dialog.tsx`

```tsx title="client/src/components/ui/dialog.tsx"
// client/src/components/ui/dialog.tsx  (shadcn/ui, Radix Dialog: focus trap, Esc, aria wiring built in)
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import * as React from 'react';
import { cn } from '@/lib/utils';

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        'fixed left-[50%] top-[50%] z-50 grid w-[calc(100%-2rem)] max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
        className,
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none">
        <X className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex flex-col space-y-1.5 text-center sm:text-left', className)} {...props} />
);
DialogHeader.displayName = 'DialogHeader';

const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)} {...props} />
);
DialogFooter.displayName = 'DialogFooter';

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title ref={ref} className={cn('text-lg font-semibold leading-none tracking-tight', className)} {...props} />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description ref={ref} className={cn('text-sm text-muted-foreground', className)} {...props} />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
```

### `client/src/components/ui/input.tsx`

```tsx title="client/src/components/ui/input.tsx"
// client/src/components/ui/input.tsx  (shadcn/ui)
import * as React from 'react';
import { cn } from '@/lib/utils';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
      className,
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = 'Input';

export { Input };
```

### `client/src/components/ui/skeleton.tsx`

```tsx title="client/src/components/ui/skeleton.tsx"
// client/src/components/ui/skeleton.tsx  (shadcn/ui)
import { cn } from '@/lib/utils';

/** Decorative placeholder; parents announce loading state via aria-busy / sr-only text. */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden="true" className={cn('animate-pulse rounded-md bg-muted', className)} {...props} />;
}

export { Skeleton };
```

### `client/src/components/ui/sonner.tsx`

```tsx title="client/src/components/ui/sonner.tsx"
// client/src/components/ui/sonner.tsx  (shadcn/ui Toast via sonner)
import { Toaster as Sonner } from 'sonner';
import { useTheme } from '@/components/theme-provider';

type ToasterProps = React.ComponentProps<typeof Sonner>;

/** Sonner renders an aria-live region, so toasts are announced to screen readers. */
function Toaster(props: ToasterProps) {
  const { resolvedTheme } = useTheme();
  return (
    <Sonner
      theme={resolvedTheme}
      position="bottom-center"
      closeButton
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            'group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg',
          description: 'group-[.toast]:text-muted-foreground',
          actionButton: 'group-[.toast]:bg-primary group-[.toast]:text-primary-foreground',
          cancelButton: 'group-[.toast]:bg-muted group-[.toast]:text-muted-foreground',
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
```

### `client/src/components/ui/switch.tsx`

```tsx title="client/src/components/ui/switch.tsx"
// client/src/components/ui/switch.tsx  (shadcn/ui, Radix Switch: role="switch", aria-checked, Space/Enter built in)
import * as SwitchPrimitives from '@radix-ui/react-switch';
import * as React from 'react';
import { cn } from '@/lib/utils';

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      'peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input',
      className,
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        'pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0',
      )}
    />
  </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };
```

### `client/src/features/data/backup.ts`

```ts title="client/src/features/data/backup.ts"
// client/src/features/data/backup.ts
/**
 * Full backup and restore of everything this app keeps on the device:
 * favorites (with your tags and offline copies), the shopping list, the meal
 * plan and the US/metric setting. Also reads this app's "recipes" JSON export.
 *
 *   { "app": "low-carb-recipes", "kind": "backup", "version": 1, "exportedAt": "...",
 *     "favorites": [...], "shoppingList": [...], "mealPlan": [...], "settings": { "units": "metric" } }
 */
import { getDB, type FavoriteRecord, type ListRecipe, type MealSlot, type PlanEntry } from '@/features/favorites/db';
import { cleanTags } from '@/features/favorites/tags';
import { isISODate } from '@/features/mealPlan/week';
import type { Ingredient } from '@/lib/types';
import type { UnitSystem } from '@/lib/units';
import { ingredient, isObj, isRecipeId, num, recipe, toMeal } from './sanitize';
import { clip, LIMITS, safeImageUrl, type ImportedRecipe } from './types';

export const APP_ID = 'low-carb-recipes';

export interface BackupData {
  favorites: FavoriteRecord[];
  shoppingList: ListRecipe[];
  mealPlan: PlanEntry[];
  units?: UnitSystem;
}

export async function createBackup(units: UnitSystem): Promise<string> {
  const db = await getDB();
  const [favorites, shoppingList, mealPlan] = await Promise.all([db.getAll('favorites'), db.getAll('shoppingList'), db.getAll('mealPlan')]);
  return JSON.stringify(
    { app: APP_ID, kind: 'backup', version: 1, exportedAt: new Date().toISOString(), favorites, shoppingList, mealPlan, settings: { units } },
    null,
    2,
  );
}

/** This app's JSON export of selected recipes (re-importable, readable by other tools). */
export function recipesToJson(recipes: (FavoriteRecord | (ImportedRecipe & { id: string }))[]): string {
  return JSON.stringify({ app: APP_ID, kind: 'recipes', version: 1, exportedAt: new Date().toISOString(), recipes }, null, 2);
}

const SLOTS: MealSlot[] = ['breakfast', 'lunch', 'dinner', 'snack'];
const ingredients = (v: unknown): Ingredient[] =>
  Array.isArray(v) ? v.slice(0, LIMITS.ingredients).map(ingredient).filter((i): i is Ingredient => !!i) : [];

function favorite(v: unknown): FavoriteRecord | undefined {
  const r = recipe(v);
  if (!r || !r.id || !isObj(v)) return undefined;
  const meal = toMeal(r, r.id);
  return {
    ...meal,
    userTags: r.userTags,
    complete: v.complete === true && meal.ingredients.length > 0,
    savedAt: num(v.savedAt, 0, 1e14) ?? Date.now(),
  };
}

function listRecipe(v: unknown): ListRecipe | undefined {
  if (!isObj(v) || !isRecipeId(v.id)) return undefined;
  const name = clip(v.name, 200).trim();
  const servings = num(v.servings, 1, 500);
  if (!name || !servings) return undefined;
  return {
    id: v.id,
    name,
    thumbnail: safeImageUrl(v.thumbnail),
    servings,
    baseServings: num(v.baseServings, 1, 500),
    ingredients: ingredients(v.ingredients),
    addedAt: num(v.addedAt, 0, 1e14) ?? Date.now(),
  };
}

function planEntry(v: unknown): PlanEntry | undefined {
  if (!isObj(v) || !isRecipeId(v.recipeId)) return undefined;
  const id = clip(v.id, 80);
  const date = clip(v.date, 10);
  const slot = SLOTS.find((s) => s === v.slot);
  const name = clip(v.name, 200).trim();
  const servings = num(v.servings, 1, 500);
  if (!id || !/^[\w-]+$/.test(id) || !isISODate(date) || !slot || !name || !servings) return undefined;
  return {
    id,
    date,
    slot,
    recipeId: v.recipeId,
    name,
    thumbnail: safeImageUrl(v.thumbnail),
    servings,
    baseServings: num(v.baseServings, 1, 500),
    carbs: num(v.carbs, 0, 2000),
    netCarbs: num(v.netCarbs, 0, 2000),
    ingredients: ingredients(v.ingredients),
    addedAt: num(v.addedAt, 0, 1e14) ?? Date.now(),
  };
}

const many = <T>(v: unknown, fn: (x: unknown) => T | undefined): { items: T[]; skipped: number } => {
  if (!Array.isArray(v)) return { items: [], skipped: 0 };
  const items = v.slice(0, LIMITS.recipes * 5).map(fn).filter((x): x is T => x !== undefined);
  return { items, skipped: Math.min(v.length, LIMITS.recipes * 5) - items.length + Math.max(0, v.length - LIMITS.recipes * 5) };
};

export type ParsedJson =
  | { kind: 'backup'; data: BackupData; skipped: number }
  | { kind: 'recipes'; recipes: ImportedRecipe[]; skipped: number };

/** Recognise a backup, this app's recipe export, a bare array of recipes, or one recipe object. */
export function parseJsonImport(text: string): ParsedJson {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error('This file is not valid JSON.');
  }
  if (isObj(json) && (Array.isArray(json.favorites) || Array.isArray(json.mealPlan) || Array.isArray(json.shoppingList))) {
    const f = many(json.favorites, favorite);
    const l = many(json.shoppingList, listRecipe);
    const p = many(json.mealPlan, planEntry);
    const settings = isObj(json.settings) ? json.settings : {};
    const units = settings.units === 'us' || settings.units === 'metric' ? settings.units : undefined;
    return { kind: 'backup', data: { favorites: f.items, shoppingList: l.items, mealPlan: p.items, units }, skipped: f.skipped + l.skipped + p.skipped };
  }
  const list = isObj(json) && Array.isArray(json.recipes) ? json.recipes : Array.isArray(json) ? json : [json];
  const r = many(list, recipe);
  if (r.items.length === 0) throw new Error('No recipes were found in this JSON file.');
  return { kind: 'recipes', recipes: r.items.slice(0, LIMITS.recipes), skipped: r.skipped };
}

/**
 * Restore a backup. "merge" keeps what's on the device and adds the backup
 * (favorites present in both keep their details; tags are combined).
 * "replace" first clears favorites, shopping list and meal plan.
 */
export async function applyBackup(data: BackupData, mode: 'merge' | 'replace'): Promise<{ favorites: number; shoppingList: number; mealPlan: number }> {
  const db = await getDB();
  const tx = db.transaction(['favorites', 'shoppingList', 'mealPlan'], 'readwrite');
  const favs = tx.objectStore('favorites');
  const list = tx.objectStore('shoppingList');
  const plan = tx.objectStore('mealPlan');
  if (mode === 'replace') await Promise.all([favs.clear(), list.clear(), plan.clear()]);

  for (const f of data.favorites) {
    const existing = mode === 'merge' ? await favs.get(f.id) : undefined;
    if (existing) {
      const userTags = cleanTags([...(existing.userTags ?? []), ...(f.userTags ?? [])]);
      await favs.put(existing.complete || !f.complete ? { ...existing, userTags } : { ...existing, ...f, userTags, savedAt: existing.savedAt });
    } else await favs.put(f);
  }
  for (const r of data.shoppingList) if (mode === 'replace' || !(await list.get(r.id))) await list.put(r);
  for (const e of data.mealPlan) if (mode === 'replace' || !(await plan.get(e.id))) await plan.put(e);
  await tx.done;
  return { favorites: data.favorites.length, shoppingList: data.shoppingList.length, mealPlan: data.mealPlan.length };
}
```

### `client/src/features/data/data.test.ts`

```ts title="client/src/features/data/data.test.ts"
import { deflateRawSync, gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { parseJsonImport } from './backup';
import { parseIngredientLine } from './ingredientParser';
import { parseMarkdown, toMarkdown } from './markdown';
import { parsePaprika, toPaprikaArchive } from './paprika';
import { readImportFile } from './readImportFile';
import { withNetCarbs } from './saveRecipes';
import { safeImageUrl } from './types';
import { crc32, readZip, writeZip } from './zip';
import type { Meal } from '@/lib/types';

const enc = new TextEncoder();

describe('parseIngredientLine', () => {
  it('reads mixed numbers, fractions and US units, adding metric', () => {
    expect(parseIngredientLine('1 1/2 cups almond flour')).toEqual({
      name: 'almond flour',
      measure: '1 1/2 cups',
      quantity: { us: { amount: 1.5, unit: 'cup' }, metric: { amount: 360, unit: 'ml' } },
    });
    expect(parseIngredientLine('½ tsp salt').quantity?.us).toEqual({ amount: 0.5, unit: 'tsp' });
    expect(parseIngredientLine('2 Tbsp. butter').quantity?.metric).toEqual({ amount: 30, unit: 'ml' });
  });
  it('reads metric units into base units with a US equivalent', () => {
    const feta = parseIngredientLine('200 g feta, crumbled');
    expect(feta.name).toBe('feta, crumbled');
    expect(feta.quantity?.metric).toEqual({ amount: 200, unit: 'g' });
    expect(feta.quantity?.us?.unit).toBe('oz');
    expect(parseIngredientLine('1,5 kg chicken thighs').quantity?.metric).toEqual({ amount: 1500, unit: 'g' });
  });
  it('handles counts, ranges and bullets', () => {
    expect(parseIngredientLine('- 3 large eggs')).toMatchObject({ name: 'eggs', quantity: { us: { amount: 3, unit: 'large' } } });
    expect(parseIngredientLine('2-3 cloves garlic')).toMatchObject({ name: 'garlic', quantity: { us: { amount: 2, unit: 'cloves' } } });
    expect(parseIngredientLine('4 avocados')).toMatchObject({ name: 'avocados', quantity: { us: { amount: 4, unit: '' } } });
  });
  it('keeps lines without an amount as the name', () => {
    expect(parseIngredientLine('Salt and pepper to taste')).toEqual({ name: 'Salt and pepper to taste', measure: '' });
  });
});

const meal: Meal & { userTags: string[] } = {
  id: '716429',
  name: 'Garlicky Kale Salmon',
  thumbnail: 'https://img.spoonacular.com/recipes/716429-312x231.jpg',
  category: 'Main Course',
  area: 'Mediterranean',
  carbs: 6.2,
  readyInMinutes: 25,
  servings: 2,
  instructions: 'Heat the pan.\nCook the salmon.',
  ingredients: [
    { name: 'salmon', measure: '2 fillets', quantity: { us: { amount: 2, unit: 'fillets' }, metric: { amount: 2, unit: 'fillets' } } },
    { name: 'butter', measure: '2 Tbsp', quantity: { us: { amount: 2, unit: 'tbsp' }, metric: { amount: 30, unit: 'ml' } } },
  ],
  tags: ['Ketogenic'],
  source: 'https://example.com/salmon',
  nutrition: { carbs: 6.2, netCarbs: 4.1, fiber: 2.1, protein: 35.6, fat: 24.2, calories: 412 },
  userTags: ['quick', 'meal prep'],
};

describe('Markdown', () => {
  it('round-trips a recipe', () => {
    const md = toMarkdown([meal], 'us', 'https://app.example');
    expect(md).toContain('# Garlicky Kale Salmon');
    expect(md).toContain('- 2 tbsp butter');
    expect(md).toContain('1. Heat the pan.');
    const [r] = parseMarkdown(md);
    expect(r).toMatchObject({
      name: 'Garlicky Kale Salmon',
      category: 'Main Course',
      area: 'Mediterranean',
      servings: 2,
      readyInMinutes: 25,
      tags: ['Ketogenic'],
      userTags: ['quick', 'meal prep'],
      source: 'https://example.com/salmon',
      instructions: 'Heat the pan.\nCook the salmon.',
      nutrition: { netCarbs: 4.1, carbs: 6.2, fiber: 2.1, protein: 35.6, fat: 24.2, calories: 412 },
    });
    expect(r!.ingredients.map((i) => i.name)).toEqual(['salmon', 'butter']);
  });
  it('reads hand-written recipes with other section names', () => {
    const recipes = parseMarkdown('# Egg Muffins\nServes 6\n\n### Ingredients:\n* 6 eggs\n* 1 cup spinach\n\n## Directions\n- Whisk.\n- Bake.\n\n# Second\n## Method\n1. Mix');
    expect(recipes).toHaveLength(2);
    expect(recipes[0]).toMatchObject({ name: 'Egg Muffins', servings: 6, instructions: 'Whisk.\nBake.' });
    expect(recipes[0]!.ingredients).toHaveLength(2);
    expect(recipes[1]!.instructions).toBe('Mix');
  });
});

describe('ZIP', () => {
  it('computes the standard CRC-32', () => {
    expect(crc32(enc.encode('123456789'))).toBe(0xcbf43926);
  });
  it('reads back what it writes', async () => {
    const zip = writeZip([{ name: 'a.txt', data: enc.encode('hello') }, { name: 'é.txt', data: enc.encode('world') }]);
    const files = await readZip(zip);
    expect(files.map((f) => [f.name, new TextDecoder().decode(f.data)])).toEqual([['a.txt', 'hello'], ['é.txt', 'world']]);
  });
});

/** A ZIP with deflate-compressed entries, as Paprika and most zip tools write them. */
function deflatedZip(files: { name: string; data: Uint8Array }[]): Uint8Array {
  const stored = writeZip(files);
  // Rebuild with method 8 by hand: simplest is to write each entry again.
  const parts: number[] = [];
  const central: number[] = [];
  const u16 = (a: number[], v: number) => a.push(v & 0xff, (v >> 8) & 0xff);
  const u32 = (a: number[], v: number) => a.push(v & 0xff, (v >> 8) & 0xff, (v >> 16) & 0xff, (v >>> 24) & 0xff);
  for (const f of files) {
    const comp = deflateRawSync(f.data);
    const name = enc.encode(f.name);
    const offset = parts.length;
    u32(parts, 0x04034b50); u16(parts, 20); u16(parts, 0x0800); u16(parts, 8); u16(parts, 0); u16(parts, 0);
    u32(parts, crc32(f.data)); u32(parts, comp.length); u32(parts, f.data.length); u16(parts, name.length); u16(parts, 0);
    parts.push(...name, ...comp);
    u32(central, 0x02014b50); u16(central, 20); u16(central, 20); u16(central, 0x0800); u16(central, 8); u16(central, 0); u16(central, 0);
    u32(central, crc32(f.data)); u32(central, comp.length); u32(central, f.data.length); u16(central, name.length);
    u16(central, 0); u16(central, 0); u16(central, 0); u16(central, 0); u32(central, 0); u32(central, offset);
    central.push(...name);
  }
  const end: number[] = [];
  u32(end, 0x06054b50); u16(end, 0); u16(end, 0); u16(end, files.length); u16(end, files.length);
  u32(end, central.length); u32(end, parts.length); u16(end, 0);
  void stored;
  return new Uint8Array([...parts, ...central, ...end]);
}

describe('Paprika', () => {
  it('round-trips through a .paprikarecipes archive', async () => {
    const archive = await toPaprikaArchive([meal], 'metric');
    const { recipes, failed } = await parsePaprika(archive);
    expect(failed).toBe(0);
    expect(recipes[0]).toMatchObject({
      name: 'Garlicky Kale Salmon',
      servings: 2,
      readyInMinutes: 25,
      source: 'https://example.com/salmon',
      userTags: ['quick', 'meal prep', 'Main Course'],
      nutrition: { netCarbs: 4.1, carbs: 6.2, protein: 35.6 },
    });
    expect(recipes[0]!.ingredients[1]).toMatchObject({ name: 'butter', quantity: { metric: { amount: 30, unit: 'ml' } } });
  });
  it('reads a Paprika-style archive with compressed entries and an embedded photo', async () => {
    const recipe = {
      name: 'Keto Chili',
      ingredients: '1 lb ground beef\n2 tbsp chili powder\nSalt to taste',
      directions: 'Brown the beef.\nSimmer 30 minutes.',
      servings: '4 servings',
      total_time: '1 hr',
      categories: ['Dinner'],
      photo_data: 'aGVsbG8=',
      nutritional_info: 'Calories: 350\nTotal Carbohydrate: 9 g\nDietary Fiber: 3 g',
    };
    const zip = deflatedZip([{ name: 'Keto Chili.paprikarecipe', data: new Uint8Array(gzipSync(JSON.stringify(recipe))) }]);
    const { recipes } = await parsePaprika(zip);
    expect(recipes[0]).toMatchObject({
      name: 'Keto Chili',
      servings: 4,
      readyInMinutes: 60,
      thumbnail: 'data:image/jpeg;base64,aGVsbG8=',
      userTags: ['Dinner'],
      nutrition: { calories: 350, carbs: 9, fiber: 3 },
    });
    expect(recipes[0]!.ingredients[0]).toMatchObject({ name: 'ground beef', quantity: { us: { amount: 1, unit: 'lb' } } });
  });
});

describe('JSON import and safety', () => {
  it('recognises backups and drops invalid entries', () => {
    const parsed = parseJsonImport(
      JSON.stringify({
        favorites: [{ ...meal, complete: true, savedAt: 1 }, { id: 'x', name: '' }],
        mealPlan: [{ id: 'p1', date: '2026-12-14', slot: 'dinner', recipeId: '716429', name: 'Salmon', servings: 2, ingredients: [] }, { id: 'p2', date: 'nope' }],
        shoppingList: [],
        settings: { units: 'metric' },
      }),
    );
    expect(parsed.kind).toBe('backup');
    if (parsed.kind !== 'backup') return;
    expect(parsed.data.favorites).toHaveLength(1);
    expect(parsed.data.mealPlan).toHaveLength(1);
    expect(parsed.data.units).toBe('metric');
    expect(parsed.skipped).toBe(2);
  });
  it('accepts a bare array of recipes and rejects bad JSON', () => {
    const parsed = parseJsonImport(JSON.stringify([{ name: 'Soup', ingredients: [{ name: 'water', measure: '1 l' }], instructions: 'Boil' }]));
    expect(parsed.kind === 'recipes' && parsed.recipes[0]!.name).toBe('Soup');
    expect(() => parseJsonImport('{oops')).toThrow('not valid JSON');
  });
  it('only allows http(s) and image data URLs as pictures', () => {
    expect(safeImageUrl('javascript:alert(1)')).toBe('');
    expect(safeImageUrl('data:text/html;base64,PHA+')).toBe('');
    expect(safeImageUrl('https://example.com/a.jpg')).toBe('https://example.com/a.jpg');
  });
  it('detects file types and reports unreadable files', async () => {
    expect((await readImportFile('r.md', enc.encode('# Tea\n## Ingredients\n- 1 cup water'))).kind).toBe('recipes');
    expect((await readImportFile('notes.txt', enc.encode('just some text'))).kind).toBe('error');
    expect((await readImportFile('x.paprikarecipe', new Uint8Array(gzipSync('{"name":"Tea"}')))).kind).toBe('recipes');
  });
});

describe('withNetCarbs', () => {
  it('computes net carbs from carbs and fiber', () => {
    const m = withNetCarbs({ ...meal, carbs: undefined, nutrition: { carbs: 9, fiber: 3 } });
    expect(m.nutrition?.netCarbs).toBe(6);
    expect(m.carbs).toBe(9);
  });
});
```

### `client/src/features/data/ingredientParser.ts`

```ts title="client/src/features/data/ingredientParser.ts"
// client/src/features/data/ingredientParser.ts
/**
 * Turn a free-text ingredient line from another app into structured data:
 *   "1 1/2 cups almond flour"  -> { name: "almond flour", measure: "1 1/2 cups", quantity: { us: 1.5 cup, metric: 360 ml } }
 *   "200 g feta, crumbled"     -> { name: "feta, crumbled", measure: "200 g", quantity: { metric: 200 g } }
 *   "Salt and pepper to taste" -> { name: "Salt and pepper to taste", measure: "" }
 * Unit-tested in data.test.ts.
 */
import type { Ingredient, Quantity } from '@/lib/types';

const VULGAR: Record<string, number> = { '⅛': 1 / 8, '¼': 1 / 4, '⅓': 1 / 3, '⅜': 3 / 8, '½': 1 / 2, '⅝': 5 / 8, '⅔': 2 / 3, '¾': 3 / 4, '⅞': 7 / 8 };

/** Spoken unit -> canonical unit and system. */
const UNITS: Record<string, { unit: string; system: 'us' | 'metric' | 'count' }> = {};
const def = (names: string[], unit: string, system: 'us' | 'metric' | 'count') => names.forEach((n) => (UNITS[n] = { unit, system }));
def(['cup', 'cups', 'c'], 'cup', 'us');
def(['tbsp', 'tbsps', 'tbs', 'tablespoon', 'tablespoons', 'T'], 'tbsp', 'us');
def(['tsp', 'tsps', 'teaspoon', 'teaspoons', 't'], 'tsp', 'us');
def(['oz', 'ounce', 'ounces'], 'oz', 'us');
def(['lb', 'lbs', 'pound', 'pounds'], 'lb', 'us');
def(['fl oz', 'fluid ounce', 'fluid ounces'], 'fl oz', 'us');
def(['pint', 'pints'], 'pint', 'us');
def(['quart', 'quarts', 'qt'], 'quart', 'us');
def(['g', 'gram', 'grams', 'gr'], 'g', 'metric');
def(['kg', 'kilogram', 'kilograms'], 'kg', 'metric');
def(['ml', 'milliliter', 'milliliters', 'millilitre', 'millilitres'], 'ml', 'metric');
def(['l', 'liter', 'liters', 'litre', 'litres'], 'l', 'metric');
for (const w of ['clove', 'cloves', 'pinch', 'pinches', 'can', 'cans', 'slice', 'slices', 'large', 'medium', 'small', 'bunch', 'bunches', 'stalk', 'stalks', 'sprig', 'sprigs', 'handful', 'handfuls', 'piece', 'pieces', 'head', 'heads', 'dash', 'dashes', 'package', 'packages', 'fillet', 'fillets'])
  def([w], w, 'count');

/** US -> metric factors (same values as server/src/lib/measures.ts). */
const US_TO_METRIC: Record<string, { factor: number; unit: 'ml' | 'g' }> = {
  cup: { factor: 240, unit: 'ml' }, tbsp: { factor: 15, unit: 'ml' }, tsp: { factor: 5, unit: 'ml' },
  oz: { factor: 28.35, unit: 'g' }, lb: { factor: 453.6, unit: 'g' }, 'fl oz': { factor: 29.57, unit: 'ml' },
  pint: { factor: 473, unit: 'ml' }, quart: { factor: 946, unit: 'ml' },
};
/** Metric -> US for display in US mode: grams as oz, ml as cups/tbsp/tsp. */
function metricToUs(q: Quantity): Quantity {
  if (q.unit === 'g') return { amount: q.amount / 28.35, unit: 'oz' };
  if (q.unit === 'ml') {
    if (q.amount >= 60) return { amount: q.amount / 240, unit: 'cup' };
    if (q.amount >= 15) return { amount: q.amount / 15, unit: 'tbsp' };
    return { amount: q.amount / 5, unit: 'tsp' };
  }
  return q;
}

const round4 = (n: number) => Math.round(n * 10_000) / 10_000;

/** Read a leading amount: "1", "1.5", "1,5", "1/2", "1 1/2", "1½", "½", "1-2" (first number of a range). */
function readAmount(text: string): { amount: number; rest: string } | undefined {
  const m = text.match(
    /^\s*(?:(\d+)\s+(\d+)\/(\d+)|(\d+)\/(\d+)|(\d+(?:[.,]\d+)?)\s*([⅛¼⅓⅜½⅝⅔¾⅞])?|([⅛¼⅓⅜½⅝⅔¾⅞]))(?:\s*(?:-|–|to)\s*\d+(?:[.,]\d+)?(?:\/\d+)?)?\s*/,
  );
  if (!m) return undefined;
  let amount: number;
  if (m[1]) amount = Number(m[1]) + Number(m[2]) / Number(m[3]);
  else if (m[4]) amount = Number(m[4]) / Number(m[5]);
  else if (m[6]) amount = Number(m[6].replace(',', '.')) + (m[7] ? VULGAR[m[7]]! : 0);
  else amount = VULGAR[m[8]!]!;
  if (!Number.isFinite(amount) || amount <= 0) return undefined;
  return { amount, rest: text.slice(m[0].length) };
}

export function parseIngredientLine(raw: string): Ingredient {
  // Strip list bullets ("- ", "* ", "• "), and list numbers ("1. ") only when an amount follows ("1. 2 cups flour").
  const line = raw
    .replace(/^\s*[-*•]\s+/, '')
    .replace(/^\s*\d+[.)]\s+(?=[\d⅛¼⅓⅜½⅝⅔¾⅞])/, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 200);
  const read = readAmount(line);
  if (!read) return { name: line, measure: '' };

  // Unit: longest match first ("fl oz" before "oz"), case-sensitive only for T/t.
  const words = read.rest.split(' ');
  let unit: (typeof UNITS)[string] | undefined;
  let used = 0;
  for (const n of [2, 1]) {
    const candidate = words.slice(0, n).join(' ').replace(/\.$/, '');
    const hit = UNITS[candidate] ?? (candidate.length > 1 ? UNITS[candidate.toLowerCase()] : undefined);
    if (hit && words.length > n) {
      unit = hit;
      used = n;
      break;
    }
  }
  const name = words.slice(used).join(' ').replace(/^of\s+/i, '').trim() || line;
  const measureText = line.slice(0, line.length - words.slice(used).join(' ').length).trim();
  const amount = round4(read.amount);

  if (!unit) return { name, measure: measureText, quantity: { us: { amount, unit: '' }, metric: { amount, unit: '' } } };
  if (unit.system === 'count') {
    return { name, measure: measureText, quantity: { us: { amount, unit: unit.unit }, metric: { amount, unit: unit.unit } } };
  }
  if (unit.system === 'us') {
    const conv = US_TO_METRIC[unit.unit]!;
    return {
      name,
      measure: measureText,
      quantity: { us: { amount, unit: unit.unit }, metric: { amount: round4(amount * conv.factor), unit: conv.unit } },
    };
  }
  // Metric: store in base units (g, ml) so amounts add up on the shopping list.
  const base: Quantity = unit.unit === 'kg' ? { amount: amount * 1000, unit: 'g' } : unit.unit === 'l' ? { amount: amount * 1000, unit: 'ml' } : { amount, unit: unit.unit };
  const us = metricToUs(base);
  return { name, measure: measureText, quantity: { metric: base, us: { amount: round4(us.amount), unit: us.unit } } };
}

/** Plain text for exports: "1 ½ cups almond flour" style, using the original measure. */
export function ingredientToLine(i: Ingredient): string {
  return `${i.measure ? `${i.measure} ` : ''}${i.name}`.trim();
}
```

### `client/src/features/data/markdown.ts`

```ts title="client/src/features/data/markdown.ts"
// client/src/features/data/markdown.ts
/**
 * Markdown export and import. Export writes one document with every recipe;
 * import reads that format back, and also simple hand-written recipes:
 *
 *   # Recipe name
 *   Serves 4 · Ready in 20 min            (optional)
 *   Tags: quick, meal prep                (optional)
 *   ## Ingredients
 *   - 2 tbsp butter
 *   ## Instructions                       ("Directions", "Method", "Steps" also work)
 *   1. Heat the pan.
 *
 * Several recipes can be in one file: each starts at a "# " heading.
 */
import { measureFor } from '@/lib/quantities';
import type { Meal } from '@/lib/types';
import type { UnitSystem } from '@/lib/units';
import { parseIngredientLine } from './ingredientParser';
import { clip, LIMITS, safeImageUrl, type ImportedRecipe } from './types';

type Exportable = Meal & { userTags?: string[] };

export function toMarkdown(recipes: Exportable[], units: UnitSystem, baseUrl?: string): string {
  const parts = recipes.map((r) => {
    const meta = [
      r.category && `Meal type: ${r.category}`,
      r.area && `Cuisine: ${r.area}`,
      r.servings && `Serves ${r.servings}`,
      r.readyInMinutes && `Ready in ${r.readyInMinutes} min`,
    ].filter(Boolean);
    const n = r.nutrition;
    const nutrition = n
      ? [
          n.netCarbs !== undefined && `net carbs ${n.netCarbs} g`,
          n.carbs !== undefined && `carbs ${n.carbs} g`,
          n.fiber !== undefined && `fiber ${n.fiber} g`,
          n.protein !== undefined && `protein ${n.protein} g`,
          n.fat !== undefined && `fat ${n.fat} g`,
          n.calories !== undefined && `${Math.round(n.calories)} kcal`,
        ].filter(Boolean)
      : [];
    const steps = r.instructions.split(/\r?\n+/).map((s) => s.trim()).filter(Boolean);
    return [
      `# ${r.name}`,
      '',
      meta.length ? meta.join(' · ') : '',
      nutrition.length ? `Nutrition per serving: ${nutrition.join(', ')}` : '',
      r.tags.length ? `Diets: ${r.tags.join(', ')}` : '',
      r.userTags?.length ? `Tags: ${r.userTags.join(', ')}` : '',
      r.source ? `Source: ${r.source}` : '',
      baseUrl && !r.id.startsWith('local-') ? `Link: ${baseUrl.replace(/\/$/, '')}/meal/${r.id}` : '',
      r.thumbnail && !r.thumbnail.startsWith('data:') ? `Image: ${r.thumbnail}` : '',
      '',
      '## Ingredients',
      '',
      ...r.ingredients.map((i) => `- ${measureFor(i, units)} ${i.name}`.replace(/\s+/g, ' ').trimEnd()),
      '',
      '## Instructions',
      '',
      ...steps.map((s, i) => `${i + 1}. ${s}`),
    ]
      .filter((line, i, all) => !(line === '' && all[i - 1] === ''))
      .join('\n');
  });
  return parts.join('\n\n---\n\n') + '\n';
}

const SECTION = {
  ingredients: /^(ingredients?|zutaten|ingrédients)$/i,
  instructions: /^(instructions?|directions?|method|steps|preparation|zubereitung)$/i,
};

export function parseMarkdown(text: string): ImportedRecipe[] {
  const recipes: ImportedRecipe[] = [];
  const blocks = text.replace(/\r\n?/g, '\n').split(/^# (?!#)/m).slice(1);
  for (const block of blocks.slice(0, LIMITS.recipes)) {
    const lines = block.split('\n');
    const name = clip(lines[0]?.trim(), 200);
    if (!name) continue;
    const r: ImportedRecipe = { name, thumbnail: '', instructions: '', ingredients: [], tags: [] };
    const steps: string[] = [];
    let section: 'meta' | 'ingredients' | 'instructions' = 'meta';
    for (const rawLine of lines.slice(1)) {
      const line = rawLine.trim();
      if (!line || /^-{3,}$/.test(line)) continue;
      const heading = line.match(/^#{2,6}\s+(.*?)\s*:?$/);
      if (heading) {
        section = SECTION.ingredients.test(heading[1]!) ? 'ingredients' : SECTION.instructions.test(heading[1]!) ? 'instructions' : section;
        continue;
      }
      if (section === 'ingredients') {
        if (r.ingredients.length < LIMITS.ingredients) r.ingredients.push(parseIngredientLine(line.replace(/^[-*•]\s*(\[[ x]\]\s*)?/, '')));
      } else if (section === 'instructions') {
        steps.push(line.replace(/^(\d+[.)]|[-*•])\s*/, ''));
      } else {
        readMetaLine(r, line);
      }
    }
    r.instructions = clip(steps.join('\n'));
    recipes.push(r);
  }
  return recipes;
}

function readMetaLine(r: ImportedRecipe, line: string) {
  const list = (s: string) => s.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 20);
  let m: RegExpMatchArray | null;
  if ((m = line.match(/^tags?:\s*(.+)$/i))) r.userTags = list(m[1]!);
  else if ((m = line.match(/^diets?:\s*(.+)$/i))) r.tags = list(m[1]!);
  else if ((m = line.match(/^source:\s*(\S+)/i))) r.source = /^https?:\/\//i.test(m[1]!) ? m[1] : undefined;
  else if ((m = line.match(/^image:\s*(\S+)/i))) r.thumbnail = safeImageUrl(m[1]);
  else {
    if ((m = line.match(/serves\s+(\d+)|servings?:\s*(\d+)/i))) r.servings = Number(m[1] ?? m[2]);
    if ((m = line.match(/ready in\s+(\d+)\s*min|(?:total )?time:\s*(\d+)\s*min/i))) r.readyInMinutes = Number(m[1] ?? m[2]);
    if ((m = line.match(/meal type:\s*([^·]+)/i))) r.category = m[1]!.trim();
    if ((m = line.match(/cuisine:\s*([^·]+)/i))) r.area = m[1]!.trim();
    if ((m = line.match(/net carbs\s+([\d.]+)\s*g/i))) r.nutrition = { ...r.nutrition, netCarbs: Number(m[1]) };
    if ((m = line.match(/(?<!net )\bcarbs\s+([\d.]+)\s*g/i))) {
      r.nutrition = { ...r.nutrition, carbs: Number(m[1]) };
      r.carbs = Number(m[1]);
    }
    if ((m = line.match(/fiber\s+([\d.]+)\s*g/i))) r.nutrition = { ...r.nutrition, fiber: Number(m[1]) };
    if ((m = line.match(/protein\s+([\d.]+)\s*g/i))) r.nutrition = { ...r.nutrition, protein: Number(m[1]) };
    if ((m = line.match(/fat\s+([\d.]+)\s*g/i))) r.nutrition = { ...r.nutrition, fat: Number(m[1]) };
    if ((m = line.match(/(\d+)\s*kcal/i))) r.nutrition = { ...r.nutrition, calories: Number(m[1]) };
  }
}
```

### `client/src/features/data/paprika.ts`

```ts title="client/src/features/data/paprika.ts"
// client/src/features/data/paprika.ts
/**
 * Paprika Recipe Manager format.
 *   .paprikarecipe   one recipe: gzip-compressed JSON
 *   .paprikarecipes  many recipes: a ZIP of .paprikarecipe files
 * Field names follow Paprika's export (name, ingredients, directions, servings,
 * source_url, categories, photo_data, …). Ingredients and directions are plain
 * text, one per line.
 */
import { measureFor } from '@/lib/quantities';
import type { Meal } from '@/lib/types';
import type { UnitSystem } from '@/lib/units';
import { parseIngredientLine } from './ingredientParser';
import { clip, LIMITS, safeImageUrl, type ImportedRecipe } from './types';
import { gunzip, gzip, readZip, writeZip } from './zip';

interface PaprikaRecipe {
  uid?: string;
  name?: string;
  ingredients?: string;
  directions?: string;
  servings?: string;
  total_time?: string;
  cook_time?: string;
  prep_time?: string;
  source?: string;
  source_url?: string;
  image_url?: string;
  photo_data?: string | null;
  categories?: string[];
  notes?: string;
  nutritional_info?: string;
  created?: string;
  rating?: number;
  difficulty?: string;
  hash?: string;
}

type Exportable = Meal & { userTags?: string[] };

function hostname(url: string | undefined): string | undefined {
  try {
    return url ? new URL(url).hostname : undefined;
  } catch {
    return undefined;
  }
}

function toPaprikaJson(r: Exportable, units: UnitSystem): PaprikaRecipe {
  const n = r.nutrition;
  return {
    uid: `low-carb-recipes-${r.id}`,
    name: r.name,
    ingredients: r.ingredients.map((i) => `${measureFor(i, units)} ${i.name}`.replace(/\s+/g, ' ').trim()).join('\n'),
    directions: r.instructions,
    servings: r.servings ? String(r.servings) : '',
    total_time: r.readyInMinutes ? `${r.readyInMinutes} min` : '',
    cook_time: '',
    prep_time: '',
    source: hostname(r.source) ?? 'Low-Carb Recipes',
    source_url: r.source ?? '',
    image_url: r.thumbnail.startsWith('http') ? r.thumbnail : '',
    photo_data: r.thumbnail.startsWith('data:') ? r.thumbnail.split(',')[1] : null,
    categories: [...new Set([...(r.userTags ?? []), ...(r.category ? [r.category] : [])])],
    notes: r.tags.length ? `Diets: ${r.tags.join(', ')}` : '',
    nutritional_info: n
      ? [
          n.netCarbs !== undefined && `Net carbs: ${n.netCarbs} g`,
          n.carbs !== undefined && `Carbs: ${n.carbs} g`,
          n.fiber !== undefined && `Fiber: ${n.fiber} g`,
          n.protein !== undefined && `Protein: ${n.protein} g`,
          n.fat !== undefined && `Fat: ${n.fat} g`,
          n.calories !== undefined && `Calories: ${Math.round(n.calories)} kcal`,
        ]
          .filter(Boolean)
          .join('\n')
      : '',
    created: new Date().toISOString().replace('T', ' ').slice(0, 19),
    rating: 0,
    difficulty: '',
    hash: '',
  };
}

/** Safe file name for a ZIP entry. */
const fileName = (name: string, i: number) => `${(name.replace(/[^\p{L}\p{N} _-]+/gu, '').trim() || 'Recipe').slice(0, 60)} ${i + 1}.paprikarecipe`;

export async function toPaprikaArchive(recipes: Exportable[], units: UnitSystem): Promise<Uint8Array> {
  const enc = new TextEncoder();
  const files = await Promise.all(
    recipes.map(async (r, i) => ({ name: fileName(r.name, i), data: await gzip(enc.encode(JSON.stringify(toPaprikaJson(r, units)))) })),
  );
  return writeZip(files);
}

function fromPaprikaJson(p: PaprikaRecipe): ImportedRecipe | undefined {
  const name = clip(p.name, 200).trim();
  if (!name) return undefined;
  const nutrition: NonNullable<Meal['nutrition']> = {};
  const info = clip(p.nutritional_info, 2000);
  const grab = (re: RegExp) => {
    const m = info.match(re);
    return m ? Number(m[1]) : undefined;
  };
  nutrition.netCarbs = grab(/net carbs?:?\s*([\d.]+)/i);
  nutrition.carbs = grab(/(?:^|\n)\s*(?:total )?carb(?:ohydrate)?s?:?\s*([\d.]+)/i);
  nutrition.fiber = grab(/fib(?:er|re):?\s*([\d.]+)/i);
  nutrition.protein = grab(/protein:?\s*([\d.]+)/i);
  nutrition.fat = grab(/(?:^|\n)\s*(?:total )?fat:?\s*([\d.]+)/i);
  nutrition.calories = grab(/calories:?\s*([\d.]+)/i);
  const hasNutrition = Object.values(nutrition).some((v) => v !== undefined);
  const minutes = clip(p.total_time || p.cook_time, 50).match(/(\d+)\s*(h|hr|hour)?/i);
  const photo = typeof p.photo_data === 'string' && p.photo_data.length < LIMITS.photoBytes * 1.4 ? `data:image/jpeg;base64,${p.photo_data}` : '';
  const diets = clip(p.notes, 2000).match(/^diets?:\s*(.+)$/im)?.[1];

  return {
    name,
    thumbnail: safeImageUrl(photo) || safeImageUrl(p.image_url),
    ingredients: clip(p.ingredients)
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, LIMITS.ingredients)
      .map(parseIngredientLine),
    instructions: clip(p.directions).replace(/\r\n?/g, '\n').trim(),
    tags: diets ? diets.split(',').map((t) => t.trim()).filter(Boolean) : [],
    userTags: Array.isArray(p.categories) ? p.categories.filter((c): c is string => typeof c === 'string').slice(0, 20) : undefined,
    servings: Number.parseInt(clip(p.servings, 20), 10) || undefined,
    readyInMinutes: minutes ? Number(minutes[1]) * (minutes[2] ? 60 : 1) : undefined,
    source: /^https?:\/\//i.test(clip(p.source_url, 2000)) ? clip(p.source_url, 2000) : undefined,
    carbs: nutrition.carbs,
    nutrition: hasNutrition ? nutrition : undefined,
  };
}

async function decodeRecipe(gz: Uint8Array): Promise<ImportedRecipe | undefined> {
  try {
    const json = JSON.parse(new TextDecoder().decode(await gunzip(gz))) as PaprikaRecipe;
    return typeof json === 'object' && json ? fromPaprikaJson(json) : undefined;
  } catch {
    return undefined;
  }
}

/** Read a .paprikarecipes archive or a single .paprikarecipe file. */
export async function parsePaprika(bytes: Uint8Array): Promise<{ recipes: ImportedRecipe[]; failed: number }> {
  const isZip = bytes[0] === 0x50 && bytes[1] === 0x4b;
  const entries = isZip ? (await readZip(bytes, LIMITS.recipes)).filter((f) => f.name.endsWith('.paprikarecipe')).map((f) => f.data) : [bytes];
  const recipes: ImportedRecipe[] = [];
  let failed = 0;
  for (const data of entries.slice(0, LIMITS.recipes)) {
    const r = await decodeRecipe(data);
    if (r) recipes.push(r);
    else failed++;
  }
  return { recipes, failed };
}
```

### `client/src/features/data/readImportFile.ts`

```ts title="client/src/features/data/readImportFile.ts"
// client/src/features/data/readImportFile.ts
/** Work out what an import file is and read it (no saving happens here). */
import { parseJsonImport, type BackupData } from './backup';
import { parseMarkdown } from './markdown';
import { parsePaprika } from './paprika';
import { LIMITS, type ImportedRecipe } from './types';

export type FileResult =
  | { file: string; kind: 'backup'; data: BackupData; skipped: number }
  | { file: string; kind: 'recipes'; format: 'JSON' | 'Markdown' | 'Paprika'; recipes: ImportedRecipe[]; skipped: number }
  | { file: string; kind: 'error'; message: string };

export async function readImportFile(name: string, bytes: Uint8Array): Promise<FileResult> {
  try {
    if (bytes.length > LIMITS.fileBytes) return { file: name, kind: 'error', message: 'File is larger than 25 MB.' };
    const lower = name.toLowerCase();
    const isGzipOrZip = (bytes[0] === 0x1f && bytes[1] === 0x8b) || (bytes[0] === 0x50 && bytes[1] === 0x4b);
    if (lower.endsWith('.paprikarecipes') || lower.endsWith('.paprikarecipe') || isGzipOrZip) {
      const { recipes, failed } = await parsePaprika(bytes);
      if (recipes.length === 0) return { file: name, kind: 'error', message: 'No Paprika recipes could be read from this file.' };
      return { file: name, kind: 'recipes', format: 'Paprika', recipes, skipped: failed };
    }
    const text = new TextDecoder().decode(bytes).replace(/^\uFEFF/, '');
    if (lower.endsWith('.json') || /^\s*[[{]/.test(text)) {
      const parsed = parseJsonImport(text);
      return parsed.kind === 'backup'
        ? { file: name, kind: 'backup', data: parsed.data, skipped: parsed.skipped }
        : { file: name, kind: 'recipes', format: 'JSON', recipes: parsed.recipes, skipped: parsed.skipped };
    }
    const recipes = parseMarkdown(text);
    if (recipes.length === 0) {
      return { file: name, kind: 'error', message: 'No recipes found. Each recipe should start with a “# Recipe name” line.' };
    }
    return { file: name, kind: 'recipes', format: 'Markdown', recipes, skipped: 0 };
  } catch (err) {
    return { file: name, kind: 'error', message: err instanceof Error ? err.message : 'Could not read this file.' };
  }
}
```

### `client/src/features/data/sanitize.ts`

```ts title="client/src/features/data/sanitize.ts"
// client/src/features/data/sanitize.ts
/**
 * Validation for imported data. Import files are untrusted: every field is
 * type-checked, strings are length-limited, numbers must be finite, image URLs
 * must be http(s) or image data URLs, and unknown fields are dropped.
 */
import { cleanTags } from '@/features/favorites/tags';
import type { Ingredient, Meal, Nutrition, Quantity } from '@/lib/types';
import { clip, LIMITS, safeImageUrl, type ImportedRecipe } from './types';

export const SPOONACULAR_ID = /^\d{1,10}$/;
export const LOCAL_ID = /^local-[a-z0-9-]{6,60}$/i;
export const isRecipeId = (id: unknown): id is string => typeof id === 'string' && (SPOONACULAR_ID.test(id) || LOCAL_ID.test(id));

type Obj = Record<string, unknown>;
export const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);

export const num = (v: unknown, min = 0, max = 1e6): number | undefined =>
  typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max ? v : undefined;

function quantity(v: unknown): Quantity | undefined {
  if (!isObj(v)) return undefined;
  const amount = num(v.amount, 0, 1e6);
  return amount !== undefined && amount > 0 ? { amount, unit: clip(v.unit, 20) } : undefined;
}

export function ingredient(v: unknown): Ingredient | undefined {
  if (!isObj(v)) return undefined;
  const name = clip(v.name, 200).trim();
  if (!name) return undefined;
  const out: Ingredient = { name, measure: clip(v.measure, 100) };
  if (isObj(v.quantity)) {
    const us = quantity(v.quantity.us);
    const metric = quantity(v.quantity.metric);
    if (us || metric) out.quantity = { ...(us && { us }), ...(metric && { metric }) };
  }
  if (typeof v.us === 'string') out.us = clip(v.us, 100);
  if (typeof v.metric === 'string') out.metric = clip(v.metric, 100);
  return out;
}

function nutrition(v: unknown): Nutrition | undefined {
  if (!isObj(v)) return undefined;
  const n: Nutrition = {
    calories: num(v.calories, 0, 20_000),
    carbs: num(v.carbs, 0, 2000),
    netCarbs: num(v.netCarbs, 0, 2000),
    fiber: num(v.fiber, 0, 2000),
    protein: num(v.protein, 0, 2000),
    fat: num(v.fat, 0, 2000),
  };
  return Object.values(n).some((x) => x !== undefined) ? n : undefined;
}

const strings = (v: unknown, max = 20) =>
  Array.isArray(v) ? v.filter((t): t is string => typeof t === 'string').map((t) => clip(t, 60)).slice(0, max) : [];

/** A recipe object from this app's JSON export/backup (or similar JSON). */
export function recipe(v: unknown): ImportedRecipe | undefined {
  if (!isObj(v)) return undefined;
  const name = clip(v.name, 200).trim();
  if (!name) return undefined;
  const ingredients = Array.isArray(v.ingredients)
    ? v.ingredients.slice(0, LIMITS.ingredients).map(ingredient).filter((i): i is Ingredient => !!i)
    : [];
  const source = clip(v.source, 2000);
  return {
    id: isRecipeId(v.id) ? v.id : undefined,
    name,
    thumbnail: safeImageUrl(v.thumbnail),
    category: clip(v.category, 60) || undefined,
    area: clip(v.area, 60) || undefined,
    carbs: num(v.carbs, 0, 2000),
    readyInMinutes: num(v.readyInMinutes, 0, 10_000),
    instructions: clip(v.instructions),
    ingredients,
    tags: strings(v.tags),
    youtube: /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(clip(v.youtube, 100)) ? clip(v.youtube, 100) : undefined,
    source: /^https?:\/\//i.test(source) ? source : undefined,
    servings: num(v.servings, 1, 500),
    nutrition: nutrition(v.nutrition),
    userTags: cleanTags(strings(v.userTags)),
  };
}

/** ImportedRecipe -> Meal with a given id. */
export function toMeal(r: ImportedRecipe, id: string): Meal {
  const { userTags: _userTags, id: _id, ...meal } = r;
  return { ...meal, id };
}
```

### `client/src/features/data/saveRecipes.ts`

```ts title="client/src/features/data/saveRecipes.ts"
// client/src/features/data/saveRecipes.ts
/**
 * Save imported recipes as favorites. Recipes from other apps get a local id
 * ("local-…") and live only on this device; recipes from this app's own
 * exports keep their Spoonacular id. Duplicates (same id, or a local recipe
 * with the same name) are skipped; their tags are added to the existing copy.
 */
import { getDB, type FavoriteRecord } from '@/features/favorites/db';
import { cleanTags } from '@/features/favorites/tags';
import type { Meal } from '@/lib/types';
import { SPOONACULAR_ID, toMeal } from './sanitize';
import type { ImportedRecipe } from './types';

export const newLocalId = () =>
  `local-${typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`}`;

/** Fill in net carbs (carbs − fiber) and the card's carb figure when the source only had totals. */
export function withNetCarbs(meal: Meal): Meal {
  const n = meal.nutrition;
  if (!n) return meal;
  const netCarbs = n.netCarbs ?? (n.carbs !== undefined && n.fiber !== undefined ? Math.round(Math.max(0, n.carbs - n.fiber) * 10) / 10 : undefined);
  return { ...meal, carbs: meal.carbs ?? n.carbs, nutrition: { ...n, netCarbs } };
}

export const nameKey = (name: string) => name.trim().toLowerCase().replace(/\s+/g, ' ');

export async function saveImportedRecipes(recipes: ImportedRecipe[], extraTag?: string): Promise<{ added: number; duplicates: number }> {
  const db = await getDB();
  const tx = db.transaction('favorites', 'readwrite');
  const all = await tx.store.getAll();
  const byLocalName = new Map(all.filter((f) => f.id.startsWith('local-')).map((f) => [nameKey(f.name), f]));
  let added = 0;
  let duplicates = 0;
  let savedAt = Date.now();

  for (const r of recipes) {
    const keepId = r.id && SPOONACULAR_ID.test(r.id) ? r.id : undefined;
    const existing = keepId ? await tx.store.get(keepId) : byLocalName.get(nameKey(r.name));
    const tags = cleanTags([...(r.userTags ?? []), ...(extraTag && !keepId ? [extraTag] : [])]);
    if (existing) {
      duplicates++;
      if (tags.length) await tx.store.put({ ...existing, userTags: cleanTags([...(existing.userTags ?? []), ...tags]) });
      continue;
    }
    const id = keepId ?? newLocalId();
    const record: FavoriteRecord = { ...withNetCarbs(toMeal(r, id)), userTags: tags, complete: true, savedAt: savedAt++ };
    await tx.store.put(record);
    if (!keepId) byLocalName.set(nameKey(r.name), record);
    added++;
  }
  await tx.done;
  return { added, duplicates };
}
```

### `client/src/features/data/types.ts`

```ts title="client/src/features/data/types.ts"
// client/src/features/data/types.ts
import type { Meal } from '@/lib/types';

/** A recipe read from an import file, before it is saved. `id` is kept only for this app's own exports. */
export interface ImportedRecipe extends Omit<Meal, 'id'> {
  id?: string;
  userTags?: string[];
}

/** Limits for untrusted import files. */
export const LIMITS = {
  fileBytes: 25 * 1024 * 1024,
  recipes: 2000,
  text: 20_000,
  ingredients: 150,
  photoBytes: 1_500_000,
} as const;

export const clip = (s: unknown, max: number = LIMITS.text): string => (typeof s === 'string' ? s.slice(0, max) : '');

/** Only http(s) and image data URLs may be used as pictures. */
export function safeImageUrl(url: unknown): string {
  if (typeof url !== 'string') return '';
  if (/^https?:\/\//i.test(url) && url.length < 2000) return url;
  if (/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=]+$/i.test(url) && url.length < LIMITS.photoBytes * 1.4) return url;
  return '';
}
```

### `client/src/features/data/zip.ts`

```ts title="client/src/features/data/zip.ts"
// client/src/features/data/zip.ts
/**
 * Minimal ZIP reader/writer (no dependency). Writing uses "stored" entries
 * (the Paprika entries are already gzipped, so re-compressing gains nothing).
 * Reading supports stored and deflate entries via the browser's built-in
 * DecompressionStream. Enough for .paprikarecipes files; not a general unzip.
 */

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

export function crc32(data: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i++) c = CRC_TABLE[(c ^ data[i]!) & 0xff]! ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

async function pipe(data: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Response(new Blob([data as BlobPart]).stream().pipeThrough(stream));
  return new Uint8Array(await out.arrayBuffer());
}
export const gzip = (data: Uint8Array) => pipe(data, new CompressionStream('gzip'));
export const gunzip = (data: Uint8Array) => pipe(data, new DecompressionStream('gzip'));
const inflateRaw = (data: Uint8Array) => pipe(data, new DecompressionStream('deflate-raw'));

export interface ZipFile {
  name: string;
  data: Uint8Array;
}

export function writeZip(files: ZipFile[], date = new Date()): Uint8Array {
  const enc = new TextEncoder();
  const dosTime = (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1);
  const dosDate = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  const chunks: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;

  for (const file of files) {
    const name = enc.encode(file.name);
    const crc = crc32(file.data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true); // version needed
    local.setUint16(6, 0x0800, true); // UTF-8 names
    local.setUint16(8, 0, true); // stored
    local.setUint16(10, dosTime, true);
    local.setUint16(12, dosDate, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, file.data.length, true);
    local.setUint32(22, file.data.length, true);
    local.setUint16(26, name.length, true);
    chunks.push(new Uint8Array(local.buffer), name, file.data);

    const cd = new DataView(new ArrayBuffer(46));
    cd.setUint32(0, 0x02014b50, true);
    cd.setUint16(4, 20, true);
    cd.setUint16(6, 20, true);
    cd.setUint16(8, 0x0800, true);
    cd.setUint16(10, 0, true);
    cd.setUint16(12, dosTime, true);
    cd.setUint16(14, dosDate, true);
    cd.setUint32(16, crc, true);
    cd.setUint32(20, file.data.length, true);
    cd.setUint32(24, file.data.length, true);
    cd.setUint16(28, name.length, true);
    cd.setUint32(42, offset, true);
    central.push(new Uint8Array(cd.buffer), name);
    offset += 30 + name.length + file.data.length;
  }

  const cdSize = central.reduce((n, c) => n + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, cdSize, true);
  end.setUint32(16, offset, true);
  return concat([...chunks, ...central, new Uint8Array(end.buffer)]);
}

export async function readZip(bytes: Uint8Array, maxFiles = 5000): Promise<ZipFile[]> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  // The end-of-central-directory record is in the last 64 KiB + 22 bytes.
  let eocd = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65_557); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error('Not a ZIP file');
  const count = view.getUint16(eocd + 10, true);
  let p = view.getUint32(eocd + 16, true);
  if (count > maxFiles) throw new Error('Too many files in the archive');

  const dec = new TextDecoder();
  const files: ZipFile[] = [];
  for (let i = 0; i < count; i++) {
    if (view.getUint32(p, true) !== 0x02014b50) throw new Error('Damaged ZIP file');
    const method = view.getUint16(p + 10, true);
    const size = view.getUint32(p + 20, true);
    const nameLen = view.getUint16(p + 28, true);
    const extraLen = view.getUint16(p + 30, true);
    const commentLen = view.getUint16(p + 32, true);
    const localOffset = view.getUint32(p + 42, true);
    const name = dec.decode(bytes.subarray(p + 46, p + 46 + nameLen));
    p += 46 + nameLen + extraLen + commentLen;

    const start = localOffset + 30 + view.getUint16(localOffset + 26, true) + view.getUint16(localOffset + 28, true);
    const raw = bytes.subarray(start, start + size);
    if (name.endsWith('/')) continue;
    if (method === 0) files.push({ name, data: raw });
    else if (method === 8) files.push({ name, data: await inflateRaw(raw) });
    // Other methods (rare) are skipped.
  }
  return files;
}

function concat(parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const part of parts) {
    out.set(part, o);
    o += part.length;
  }
  return out;
}
```

### `client/src/features/favorites/db.ts`

```ts title="client/src/features/favorites/db.ts"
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
```

### `client/src/features/favorites/recent.ts`

```ts title="client/src/features/favorites/recent.ts"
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
```

### `client/src/features/favorites/tags.test.ts`

```ts title="client/src/features/favorites/tags.test.ts"
import { describe, expect, it } from 'vitest';
import { cleanTags, normalizeTag, renameInList, tagCounts } from './tags';

describe('tags', () => {
  it('normalises tags', () => {
    expect(normalizeTag('  Meal   Prep!! ')).toBe('meal prep');
    expect(normalizeTag('Crème brûlée')).toBe('crème brûlée');
    expect(normalizeTag('***')).toBe('');
  });
  it('cleans a list: dedupes and drops empties', () => {
    expect(cleanTags(['Quick', 'quick ', '', 'Kids'])).toEqual(['quick', 'kids']);
  });
  it('counts tags, most used first', () => {
    expect(tagCounts([{ userTags: ['a', 'b'] }, { userTags: ['b'] }, {}])).toEqual([
      { tag: 'b', count: 2 },
      { tag: 'a', count: 1 },
    ]);
  });
  it('renames and merges', () => {
    expect(renameInList(['quick', 'fast'], 'fast', 'quick')).toEqual(['quick']);
    expect(renameInList(['a', 'b'], 'a', 'Z')).toEqual(['z', 'b']);
  });
});
```

### `client/src/features/favorites/tags.ts`

```ts title="client/src/features/favorites/tags.ts"
// client/src/features/favorites/tags.ts
/** Pure helpers for user tags (unit-tested in tags.test.ts). */

export const MAX_TAG_LENGTH = 30;
export const MAX_TAGS_PER_RECIPE = 20;

/** "  Meal  Prep!! " -> "meal prep". Returns "" for an unusable tag. */
export function normalizeTag(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^\p{L}\p{N} -]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_TAG_LENGTH)
    .trim();
}

/** Normalise, drop empties and duplicates, keep the order the user typed. */
export function cleanTags(tags: string[]): string[] {
  return [...new Set(tags.map(normalizeTag).filter(Boolean))].slice(0, MAX_TAGS_PER_RECIPE);
}

/** Every tag with how many recipes use it, most used first. */
export function tagCounts(items: { userTags?: string[] }[]): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const item of items) for (const t of item.userTags ?? []) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/** Rename `from` to `to` in one recipe's tags (merging if `to` already exists). */
export function renameInList(tags: string[], from: string, to: string): string[] {
  return cleanTags(tags.map((t) => (t === from ? to : t)));
}
```

### `client/src/features/favorites/useFavorites.ts`

```ts title="client/src/features/favorites/useFavorites.ts"
// client/src/features/favorites/useFavorites.ts
/**
 * React Query bindings over the IndexedDB helpers.
 *
 * - Favorites live under one query key, read straight from IndexedDB with
 *   networkMode 'always' (no network involved, so never pause offline).
 * - Toggling is optimistic: the UI updates instantly, rolls back on failure.
 * - A BroadcastChannel keeps multiple open tabs/windows in sync.
 */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { queryKeys } from '@/lib/queryClient';
import { isFullMeal, type Meal, type MealSummary } from '@/lib/types';
import {
  clearFavorites,
  deleteTag,
  getAllFavorites,
  removeFavorite,
  renameTag,
  saveFavorite,
  setFavoriteTags,
  type FavoriteRecord,
} from './db';

const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('recipes-favorites') : null;

export function useFavorites() {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!channel) return;
    const onMessage = () => void queryClient.invalidateQueries({ queryKey: queryKeys.favorites });
    channel.addEventListener('message', onMessage);
    return () => channel.removeEventListener('message', onMessage);
  }, [queryClient]);

  return useQuery({
    queryKey: queryKeys.favorites,
    queryFn: getAllFavorites,
    networkMode: 'always',
    staleTime: Infinity,
  });
}

/** Set of favorite ids for O(1) "is this a favorite?" checks in grids. */
export function useFavoriteIds(): Set<string> {
  const { data } = useFavorites();
  return useMemo(() => new Set((data ?? []).map((f) => f.id)), [data]);
}

interface ToggleInput {
  meal: Meal | MealSummary;
  /** Desired end state. */
  favorite: boolean;
}

export function useToggleFavorite() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ meal, favorite }: ToggleInput) => {
      if (!favorite) {
        await removeFavorite(meal.id);
        return null;
      }
      // Prefer storing the FULL recipe so it can be opened offline later.
      // Try the React Query cache, then the network/SW cache; fall back to the summary.
      let toSave: Meal | MealSummary = meal;
      if (!isFullMeal(meal)) {
        const cached = queryClient.getQueryData<Meal>(queryKeys.meal(meal.id));
        if (cached) {
          toSave = cached;
        } else {
          try {
            toSave = await queryClient.fetchQuery({
              queryKey: queryKeys.meal(meal.id),
              queryFn: ({ signal }) => api.meal(meal.id, signal),
              retry: false,
            });
          } catch {
            /* offline and not cached: keep the summary; details fill in later */
          }
        }
      }
      return saveFavorite({ ...toSave, category: toSave.category ?? meal.category });
    },

    onMutate: async ({ meal, favorite }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.favorites });
      const previous = queryClient.getQueryData<FavoriteRecord[]>(queryKeys.favorites);
      queryClient.setQueryData<FavoriteRecord[]>(queryKeys.favorites, (old = []) =>
        favorite
          ? [{ ...meal, complete: isFullMeal(meal), savedAt: Date.now() }, ...old.filter((f) => f.id !== meal.id)]
          : old.filter((f) => f.id !== meal.id),
      );
      return { previous };
    },

    onError: (_err, _vars, context) => {
      queryClient.setQueryData(queryKeys.favorites, context?.previous);
      toast.error('Could not update favorites', { description: 'Your browser storage may be full or disabled.' });
    },

    onSuccess: (record, { meal, favorite }) => {
      if (favorite) {
        toast.success(`Saved “${meal.name}”`, {
          description: record?.complete ? 'Available offline.' : 'Open it once online to save the full recipe offline.',
        });
      } else {
        toast(`Removed “${meal.name}”`, {
          action: { label: 'Undo', onClick: () => mutation.mutate({ meal, favorite: true }) },
        });
      }
    },

    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.favorites });
      channel?.postMessage('changed');
    },
  });

  return mutation;
}

export function useClearFavorites() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clearFavorites,
    onSuccess: () => toast('All favorites removed'),
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.favorites });
      channel?.postMessage('changed');
    },
  });
}

/** Shared settle step for tag mutations: refresh and tell other tabs. */
function useFavoritesChanged() {
  const queryClient = useQueryClient();
  return () => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.favorites });
    channel?.postMessage('changed');
  };
}

export function useSetTags() {
  const changed = useFavoritesChanged();
  return useMutation({
    networkMode: 'always',
    mutationFn: ({ meal, tags }: { meal: Meal | MealSummary; tags: string[] }) => setFavoriteTags(meal, tags),
    onError: () => toast.error('Could not save tags'),
    onSettled: changed,
  });
}

export function useRenameTag() {
  const changed = useFavoritesChanged();
  return useMutation({
    networkMode: 'always',
    mutationFn: ({ from, to }: { from: string; to: string }) => renameTag(from, to),
    onSuccess: (_d, { from, to }) => toast.success(`Renamed “${from}” to “${to}”`),
    onError: () => toast.error('Could not rename tag'),
    onSettled: changed,
  });
}

export function useDeleteTag() {
  const changed = useFavoritesChanged();
  return useMutation({
    networkMode: 'always',
    mutationFn: (tag: string) => deleteTag(tag),
    onSuccess: (_d, tag) => toast(`Tag “${tag}” deleted`),
    onError: () => toast.error('Could not delete tag'),
    onSettled: changed,
  });
}
```

### `client/src/features/mealPlan/db.ts`

```ts title="client/src/features/mealPlan/db.ts"
// client/src/features/mealPlan/db.ts
/** Meal plan persistence (IndexedDB store `mealPlan`, see favorites/db.ts). Works offline. */
import { getDB, type MealSlot, type PlanEntry } from '@/features/favorites/db';
import type { Meal } from '@/lib/types';

export type { MealSlot, PlanEntry };

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export async function addToPlan(meal: Meal, date: string, slot: MealSlot, servings?: number): Promise<PlanEntry> {
  const entry: PlanEntry = {
    id: newId(),
    date,
    slot,
    recipeId: meal.id,
    name: meal.name,
    thumbnail: meal.thumbnail,
    servings: servings ?? meal.servings ?? 1,
    baseServings: meal.servings,
    carbs: meal.nutrition?.carbs ?? meal.carbs,
    netCarbs: meal.nutrition?.netCarbs,
    ingredients: meal.ingredients,
    addedAt: Date.now(),
  };
  const db = await getDB();
  await db.put('mealPlan', entry);
  return entry;
}

/** Move an entry to another day/slot, or change its servings. */
export async function updatePlanEntry(id: string, changes: Partial<Pick<PlanEntry, 'date' | 'slot' | 'servings'>>): Promise<void> {
  const db = await getDB();
  const existing = await db.get('mealPlan', id);
  if (existing) await db.put('mealPlan', { ...existing, ...changes });
}

export async function removeFromPlan(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('mealPlan', id);
}

/** Entries from `from` to `to` inclusive ("YYYY-MM-DD" strings sort correctly). */
export async function getPlan(from: string, to: string): Promise<PlanEntry[]> {
  const db = await getDB();
  return db.getAllFromIndex('mealPlan', 'by-date', IDBKeyRange.bound(from, to));
}
```

### `client/src/features/mealPlan/ical.ts`

```ts title="client/src/features/mealPlan/ical.ts"
// client/src/features/mealPlan/ical.ts
/**
 * iCalendar (.ics, RFC 5545) export of planned meals, plus Google Calendar
 * "add event" links (no sign-in or API key needed). Pure and unit-tested.
 *
 * Times are "floating" local times (no time zone), so a 18:30 dinner shows at
 * 18:30 wherever the calendar is opened. Each meal is one event with a stable
 * UID, so re-importing the same plan updates events instead of duplicating them
 * in calendars that honour UIDs.
 */
import { measureFor } from '@/lib/quantities';
import type { UnitSystem } from '@/lib/units';
import type { PlanEntry } from './db';
import { SLOTS, slotLabel } from './week';

/** Escape TEXT values: backslash, semicolon, comma and newlines. */
export function escapeText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

/** Fold lines longer than 75 octets (UTF-8) with CRLF + space, never splitting a character. */
export function foldLine(line: string): string {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let current = '';
  let bytes = 0;
  for (const ch of line) {
    const size = encoder.encode(ch).length;
    const limit = parts.length === 0 ? 75 : 74; // continuation lines start with a space
    if (bytes + size > limit) {
      parts.push(current);
      current = '';
      bytes = 0;
    }
    current += ch;
    bytes += size;
  }
  parts.push(current);
  return parts.join('\r\n ');
}

/** "2026-12-14" + "18:30" -> "20261214T183000" (floating local time). */
function localStamp(date: string, time: string, addMinutes = 0): string {
  const [h, m] = time.split(':').map(Number);
  const d = new Date(`${date}T00:00:00`);
  d.setHours(h!, m! + addMinutes, 0, 0);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
}

function utcStamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

export interface IcsOptions {
  /** Absolute app URL, used to link each event to its recipe. */
  baseUrl: string;
  units: UnitSystem;
  calendarName?: string;
  now?: Date;
}

/** Event title and description shared by the .ics and Google Calendar exports. */
export function eventText(entry: PlanEntry, opts: Pick<IcsOptions, 'baseUrl' | 'units'>) {
  const factor = entry.baseServings ? entry.servings / entry.baseServings : 1;
  const lines = [
    `${slotLabel(entry.slot)} · ${entry.servings} ${entry.servings === 1 ? 'serving' : 'servings'}`,
    entry.netCarbs !== undefined ? `Net carbs: ${entry.netCarbs} g per serving` : entry.carbs !== undefined ? `Carbs: ${entry.carbs} g per serving` : '',
    '',
    'Ingredients:',
    ...entry.ingredients.map((i) => `- ${measureFor(i, opts.units, factor)} ${i.name}`.replace(/\s+/g, ' ')),
    '',
    `Recipe: ${opts.baseUrl.replace(/\/$/, '')}/meal/${entry.recipeId}`,
  ].filter((l, i, all) => l !== '' || (all[i - 1] !== '' && i > 0));
  return { title: `${slotLabel(entry.slot)}: ${entry.name}`, description: lines.join('\n') };
}

export function toIcs(entries: PlanEntry[], opts: IcsOptions): string {
  const stamp = utcStamp(opts.now ?? new Date());
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Low-Carb Recipes//Meal Planner//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeText(opts.calendarName ?? 'Meal plan')}`,
  ];
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date) || slotOrder(a) - slotOrder(b));
  for (const entry of sorted) {
    const slot = SLOTS.find((s) => s.slot === entry.slot)!;
    const { title, description } = eventText(entry, opts);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${entry.id}@low-carb-recipes`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${localStamp(entry.date, slot.start)}`,
      `DTEND:${localStamp(entry.date, slot.start, slot.minutes)}`,
      `SUMMARY:${escapeText(title)}`,
      `DESCRIPTION:${escapeText(description)}`,
      `URL:${opts.baseUrl.replace(/\/$/, '')}/meal/${entry.recipeId}`,
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return lines.map(foldLine).join('\r\n') + '\r\n';
}

const slotOrder = (e: PlanEntry) => SLOTS.findIndex((s) => s.slot === e.slot);

/** Google Calendar "create event" link, pre-filled. */
export function googleCalendarUrl(entry: PlanEntry, opts: Pick<IcsOptions, 'baseUrl' | 'units'>): string {
  const slot = SLOTS.find((s) => s.slot === entry.slot)!;
  const { title, description } = eventText(entry, opts);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${localStamp(entry.date, slot.start)}/${localStamp(entry.date, slot.start, slot.minutes)}`,
    details: description,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
```

### `client/src/features/mealPlan/mealPlan.test.ts`

```ts title="client/src/features/mealPlan/mealPlan.test.ts"
import { describe, expect, it } from 'vitest';
import type { PlanEntry } from './db';
import { escapeText, foldLine, googleCalendarUrl, toIcs } from './ical';
import { dailyCarbs, planToList } from './plan';
import { addDays, isISODate, startOfWeek, weekDays } from './week';

const entry = (over: Partial<PlanEntry> = {}): PlanEntry => ({
  id: 'e1',
  date: '2026-12-14',
  slot: 'dinner',
  recipeId: '716429',
  name: 'Garlicky Kale Salmon',
  thumbnail: '',
  servings: 4,
  baseServings: 2,
  carbs: 6.2,
  netCarbs: 4.1,
  ingredients: [{ name: 'butter', measure: '2 Tbsp', quantity: { us: { amount: 2, unit: 'tbsp' }, metric: { amount: 30, unit: 'ml' } } }],
  addedAt: 0,
  ...over,
});

describe('week helpers', () => {
  it('finds Monday and lists the week', () => {
    expect(startOfWeek('2026-12-11')).toBe('2026-12-07'); // Friday -> Monday
    expect(startOfWeek('2026-12-13')).toBe('2026-12-07'); // Sunday belongs to the week before
    expect(weekDays('2026-12-28')).toEqual(['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03']);
  });
  it('adds days across months and validates dates', () => {
    expect(addDays('2026-02-28', 1)).toBe('2026-03-01');
    expect(isISODate('2026-02-30')).toBe(false);
    expect(isISODate('2026-12-14')).toBe(true);
  });
});

describe('plan helpers', () => {
  it('adds up carbs per day, preferring net carbs', () => {
    const totals = dailyCarbs([entry(), entry({ id: 'e2', slot: 'lunch', netCarbs: undefined, carbs: 3 }), entry({ id: 'e3', carbs: undefined, netCarbs: undefined })]);
    expect(totals.get('2026-12-14')).toEqual({ grams: 7.1, estimated: true });
  });
  it('merges the same recipe into one shopping-list entry with total servings', () => {
    const list = planToList([entry(), entry({ id: 'e2', date: '2026-12-15', servings: 2 })]);
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ id: '716429', servings: 6, baseServings: 2 });
  });
});

describe('iCalendar export', () => {
  it('escapes text values', () => {
    expect(escapeText('a, b; c\\d\ne')).toBe('a\\, b\\; c\\\\d\\ne');
  });
  it('folds long lines at 75 octets without splitting characters', () => {
    const folded = foldLine(`DESCRIPTION:${'é'.repeat(60)}`);
    const parts = folded.split('\r\n ');
    expect(parts.length).toBeGreaterThan(1);
    for (const p of parts) expect(new TextEncoder().encode(p).length).toBeLessThanOrEqual(75);
    expect(parts.join('')).toBe(`DESCRIPTION:${'é'.repeat(60)}`);
  });
  it('writes a valid calendar with floating local times and scaled ingredients', () => {
    const ics = toIcs([entry()], { baseUrl: 'https://app.example/', units: 'us', now: new Date('2026-12-11T10:00:00Z') });
    expect(ics.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\n')).toBe(true);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    expect(ics).toContain('UID:e1@low-carb-recipes');
    expect(ics).toContain('DTSTAMP:20261211T100000Z');
    expect(ics).toContain('DTSTART:20261214T183000');
    expect(ics).toContain('DTEND:20261214T193000');
    expect(ics).toContain('SUMMARY:Dinner: Garlicky Kale Salmon');
    const unfolded = ics.replace(/\r\n /g, '');
    expect(unfolded).toContain('- 4 tbsp butter'); // 2 tbsp for 2 servings, scaled to 4
    expect(unfolded).toContain('URL:https://app.example/meal/716429');
    expect(ics.split('\r\n').every((l) => new TextEncoder().encode(l).length <= 75)).toBe(true);
  });
  it('builds a Google Calendar link', () => {
    const url = new URL(googleCalendarUrl(entry(), { baseUrl: 'https://app.example', units: 'metric' }));
    expect(url.hostname).toBe('calendar.google.com');
    expect(url.searchParams.get('dates')).toBe('20261214T183000/20261214T193000');
    expect(url.searchParams.get('details')).toContain('60 ml butter');
  });
});
```

### `client/src/features/mealPlan/plan.ts`

```ts title="client/src/features/mealPlan/plan.ts"
// client/src/features/mealPlan/plan.ts
/** Pure helpers for the planner (unit-tested in mealPlan.test.ts). */
import type { ListRecipe } from '@/features/shoppingList/db';
import type { PlanEntry } from './db';

/**
 * Carbs one person eats on each day: the per-serving net carbs (or total carbs
 * when net isn't known) of every planned meal, added up. `estimated` is true
 * when some meal had no carb data.
 */
export function dailyCarbs(entries: PlanEntry[]): Map<string, { grams: number; estimated: boolean }> {
  const totals = new Map<string, { grams: number; estimated: boolean }>();
  for (const e of entries) {
    const t = totals.get(e.date) ?? { grams: 0, estimated: false };
    const g = e.netCarbs ?? e.carbs;
    if (g === undefined) t.estimated = true;
    else t.grams = Math.round((t.grams + g) * 10) / 10;
    totals.set(e.date, t);
  }
  return totals;
}

/**
 * Turn planned meals into shopping-list recipes: the same recipe planned more
 * than once becomes one entry whose servings are the total.
 */
export function planToList(entries: PlanEntry[]): Omit<ListRecipe, 'addedAt'>[] {
  const byRecipe = new Map<string, Omit<ListRecipe, 'addedAt'>>();
  for (const e of entries) {
    const existing = byRecipe.get(e.recipeId);
    if (existing) existing.servings += e.servings;
    else
      byRecipe.set(e.recipeId, {
        id: e.recipeId,
        name: e.name,
        thumbnail: e.thumbnail,
        servings: e.servings,
        baseServings: e.baseServings,
        ingredients: e.ingredients,
      });
  }
  return [...byRecipe.values()];
}
```

### `client/src/features/mealPlan/useMealPlan.ts`

```ts title="client/src/features/mealPlan/useMealPlan.ts"
// client/src/features/mealPlan/useMealPlan.ts
/** React Query bindings for the meal plan (IndexedDB, so networkMode 'always'). */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import type { Meal } from '@/lib/types';
import { addToPlan, getPlan, removeFromPlan, updatePlanEntry, type MealSlot, type PlanEntry } from './db';

const PLAN_KEY = ['mealPlan'] as const;
const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('recipes-meal-plan') : null;

export function useMealPlan(from: string, to: string) {
  const queryClient = useQueryClient();
  useEffect(() => {
    if (!channel) return;
    const onMessage = () => void queryClient.invalidateQueries({ queryKey: PLAN_KEY });
    channel.addEventListener('message', onMessage);
    return () => channel.removeEventListener('message', onMessage);
  }, [queryClient]);
  return useQuery({
    queryKey: [...PLAN_KEY, from, to],
    queryFn: () => getPlan(from, to),
    networkMode: 'always',
    staleTime: Infinity,
    placeholderData: (prev) => prev,
  });
}

function usePlanMutation<V, R = void>(fn: (v: V) => Promise<R>) {
  const queryClient = useQueryClient();
  return useMutation({
    networkMode: 'always',
    mutationFn: fn,
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: PLAN_KEY });
      channel?.postMessage('changed');
    },
  });
}

export const useAddToPlan = () =>
  usePlanMutation(({ meal, date, slot, servings }: { meal: Meal; date: string; slot: MealSlot; servings?: number }) =>
    addToPlan(meal, date, slot, servings),
  );
export const useUpdatePlanEntry = () =>
  usePlanMutation(({ id, ...changes }: { id: string } & Partial<Pick<PlanEntry, 'date' | 'slot' | 'servings'>>) =>
    updatePlanEntry(id, changes),
  );
export const useRemoveFromPlan = () => usePlanMutation((id: string) => removeFromPlan(id));
```

### `client/src/features/mealPlan/week.ts`

```ts title="client/src/features/mealPlan/week.ts"
// client/src/features/mealPlan/week.ts
/** Calendar helpers for the planner. Dates are LOCAL calendar days as "YYYY-MM-DD" (no time zones). */
import type { MealSlot } from '@/features/favorites/db';

export const SLOTS: { slot: MealSlot; label: string; start: string; minutes: number }[] = [
  { slot: 'breakfast', label: 'Breakfast', start: '08:00', minutes: 30 },
  { slot: 'lunch', label: 'Lunch', start: '12:30', minutes: 45 },
  { slot: 'dinner', label: 'Dinner', start: '18:30', minutes: 60 },
  { slot: 'snack', label: 'Snack', start: '15:30', minutes: 15 },
];

export const slotLabel = (slot: MealSlot) => SLOTS.find((s) => s.slot === slot)?.label ?? slot;

/** Date -> "YYYY-MM-DD" using local time. */
export function toISODate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** "YYYY-MM-DD" -> local midnight Date. */
export function fromISODate(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y!, m! - 1, d!);
}

export function isISODate(s: string | null | undefined): s is string {
  return !!s && /^\d{4}-\d{2}-\d{2}$/.test(s) && toISODate(fromISODate(s)) === s;
}

export function addDays(iso: string, days: number): string {
  const d = fromISODate(iso);
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

/** Monday of the week containing `iso`. */
export function startOfWeek(iso: string): string {
  const day = fromISODate(iso).getDay(); // 0 = Sunday
  return addDays(iso, -((day + 6) % 7));
}

/** The 7 dates (Mon–Sun) of the week starting at `monday`. */
export function weekDays(monday: string): string[] {
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
}

export function formatDay(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short' }): string {
  return fromISODate(iso).toLocaleDateString(undefined, opts);
}
```

### `client/src/features/shoppingList/aggregate.test.ts`

```ts title="client/src/features/shoppingList/aggregate.test.ts"
import { describe, expect, it } from 'vitest';
import { aggregateList, toCsv, toJson, toText } from './aggregate';
import type { ListRecipe } from './db';

const recipe = (id: string, name: string, servings: number, baseServings: number | undefined, ingredients: ListRecipe['ingredients']): ListRecipe => ({
  id, name, thumbnail: '', servings, baseServings, ingredients, addedAt: 0,
});

const shrimp = recipe('1', 'Shrimp Packs', 8, 4, [
  { name: 'butter', measure: '6 Tbsp', quantity: { us: { amount: 6, unit: 'tbsp' }, metric: { amount: 90, unit: 'ml' } } },
  { name: 'salt and pepper', measure: 'to taste' },
]);
const kale = recipe('2', 'Kale Salmon', 2, 2, [
  { name: 'Butter', measure: '1 tbsp', quantity: { us: { amount: 1, unit: 'tbsp' }, metric: { amount: 15, unit: 'ml' } } },
  { name: 'butter', measure: '1 cup', quantity: { us: { amount: 1, unit: 'cup' }, metric: { amount: 240, unit: 'ml' } } },
]);

describe('aggregateList', () => {
  it('scales each recipe and adds matching units (US)', () => {
    const butter = aggregateList([shrimp, kale], 'us').find((i) => i.key === 'butter')!;
    // 6 tbsp × 2 (8 of 4 servings) + 1 tbsp = 13 tbsp; the cup stays separate.
    expect(butter.amount).toBe('13 tbsp + 1 cup');
    expect(butter.recipes).toEqual(['Shrimp Packs', 'Kale Salmon']);
  });
  it('always combines in metric (shared base units)', () => {
    const butter = aggregateList([shrimp, kale], 'metric').find((i) => i.key === 'butter')!;
    expect(butter.amount).toBe('435 ml'); // 180 + 15 + 240
  });
  it('keeps unparseable amounts as notes and sorts by name', () => {
    const items = aggregateList([shrimp], 'us');
    expect(items.map((i) => i.name)).toEqual(['butter', 'salt and pepper']);
    expect(items[1]!.amount).toBe('to taste');
  });
});

describe('exports', () => {
  const items = aggregateList([shrimp], 'us');
  const checked = new Set(['butter']);
  it('writes RFC 4180 CSV', () => {
    expect(toCsv(items, checked)).toBe(
      '"Ingredient","Amount","Recipes","Got it"\r\n"butter","12 tbsp","Shrimp Packs","yes"\r\n"salt and pepper","to taste","Shrimp Packs","no"\r\n',
    );
    expect(toCsv([{ ...items[0]!, name: 'say "cheese"' }], new Set())).toContain('"say ""cheese"""');
  });
  it('writes structured JSON', () => {
    const json = JSON.parse(toJson(items, checked, [shrimp], 'us'));
    expect(json.units).toBe('us');
    expect(json.items[0]).toMatchObject({ name: 'butter', checked: true, quantities: [{ amount: 12, unit: 'tbsp' }] });
  });
  it('writes a plain-text checklist', () => {
    expect(toText(items, checked)).toBe('☑ 12 tbsp butter\n☐ to taste salt and pepper');
  });
});
```

### `client/src/features/shoppingList/aggregate.ts`

```ts title="client/src/features/shoppingList/aggregate.ts"
// client/src/features/shoppingList/aggregate.ts
/**
 * Combine ingredients from several recipes into one shopping list
 * (pure logic, unit-tested in aggregate.test.ts).
 *
 * - Each recipe is scaled to the servings chosen for it.
 * - Same ingredient + same unit are added up: 2 tbsp butter + 6 tbsp butter = 8 tbsp butter.
 *   In metric, ml/l and g/kg share a base unit, so they always combine.
 * - Different units for the same ingredient stay as separate amounts on one line
 *   ("1 cup + 2 tbsp"), since converting volume to weight needs density data.
 */
import { formatQuantity, parseMeasure, quantityFor } from '@/lib/quantities';
import type { Quantity } from '@/lib/types';
import type { UnitSystem } from '@/lib/units';
import type { ListRecipe } from './db';

export interface ListItem {
  /** Stable id for the "checked" state: the normalised ingredient name. */
  key: string;
  name: string;
  /** Summed amounts, one per unit. */
  quantities: Quantity[];
  /** Amounts that couldn't be parsed, kept as text ("to taste"). */
  notes: string[];
  /** Display text: "8 tbsp", "1 cup + 2 tbsp", "to taste". */
  amount: string;
  /** Names of the recipes that need this ingredient. */
  recipes: string[];
}

export function aggregateList(recipes: ListRecipe[], system: UnitSystem): ListItem[] {
  const items = new Map<string, Omit<ListItem, 'amount'> & { byUnit: Map<string, number> }>();

  for (const recipe of recipes) {
    const factor = recipe.baseServings ? recipe.servings / recipe.baseServings : 1;
    for (const ing of recipe.ingredients) {
      const key = ing.name.trim().toLowerCase();
      let item = items.get(key);
      if (!item) {
        item = { key, name: ing.name.trim(), quantities: [], notes: [], recipes: [], byUnit: new Map() };
        items.set(key, item);
      }
      if (!item.recipes.includes(recipe.name)) item.recipes.push(recipe.name);

      // Structured amount, else the older saved text ("1 ½ tbsp"), else the original measure.
      const q = quantityFor(ing, system) ?? parseMeasure((system === 'metric' ? ing.metric : ing.us) ?? ing.measure);
      if (q) item.byUnit.set(q.unit, (item.byUnit.get(q.unit) ?? 0) + q.amount * factor);
      else if (ing.measure.trim() && !item.notes.includes(ing.measure.trim())) item.notes.push(ing.measure.trim());
    }
  }

  return [...items.values()]
    .map(({ byUnit, ...item }) => {
      const quantities = [...byUnit].map(([unit, amount]) => ({ amount, unit }));
      const parts = [...quantities.map((q) => formatQuantity(q, system)), ...item.notes];
      return { ...item, quantities, amount: parts.join(' + ') };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** CSV with a header row; fields are quoted and quotes doubled (RFC 4180). */
export function toCsv(items: ListItem[], checked: Set<string>): string {
  const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const rows = [['Ingredient', 'Amount', 'Recipes', 'Got it']];
  for (const i of items) rows.push([i.name, i.amount, i.recipes.join('; '), checked.has(i.key) ? 'yes' : 'no']);
  return rows.map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';
}

export function toJson(items: ListItem[], checked: Set<string>, recipes: ListRecipe[], system: UnitSystem): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      units: system,
      recipes: recipes.map((r) => ({ id: r.id, name: r.name, servings: r.servings })),
      items: items.map((i) => ({
        name: i.name,
        amount: i.amount,
        quantities: i.quantities.map((q) => ({ amount: Math.round(q.amount * 1000) / 1000, unit: q.unit })),
        notes: i.notes,
        recipes: i.recipes,
        checked: checked.has(i.key),
      })),
    },
    null,
    2,
  );
}

/** Plain text for copying or sharing: "☐ 8 tbsp butter". */
export function toText(items: ListItem[], checked: Set<string>): string {
  return items.map((i) => `${checked.has(i.key) ? '☑' : '☐'} ${i.amount ? `${i.amount} ` : ''}${i.name}`).join('\n');
}
```

### `client/src/features/shoppingList/db.ts`

```ts title="client/src/features/shoppingList/db.ts"
// client/src/features/shoppingList/db.ts
/** Shopping list persistence (IndexedDB store `shoppingList`, see favorites/db.ts). Works offline. */
import { getDB, type ListRecipe } from '@/features/favorites/db';
import type { Meal } from '@/lib/types';

export type { ListRecipe };

/** Add a recipe (or update its servings if it's already on the list). */
export async function addToList(meal: Meal, servings?: number): Promise<void> {
  const db = await getDB();
  const existing = await db.get('shoppingList', meal.id);
  await db.put('shoppingList', {
    id: meal.id,
    name: meal.name,
    thumbnail: meal.thumbnail,
    servings: servings ?? meal.servings ?? 1,
    baseServings: meal.servings,
    ingredients: meal.ingredients,
    addedAt: existing?.addedAt ?? Date.now(),
  });
}

export async function setListServings(id: string, servings: number): Promise<void> {
  const db = await getDB();
  const existing = await db.get('shoppingList', id);
  if (existing) await db.put('shoppingList', { ...existing, servings });
}

export async function removeFromList(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('shoppingList', id);
}

/** Oldest first, so the list reads in the order recipes were added. */
export async function getList(): Promise<ListRecipe[]> {
  const db = await getDB();
  return db.getAllFromIndex('shoppingList', 'by-addedAt');
}

export async function clearList(): Promise<void> {
  const db = await getDB();
  await db.clear('shoppingList');
}

/** Put several recipes on the list at once (used by "Add week to shopping list"). Servings are replaced. */
export async function putManyOnList(recipes: Omit<ListRecipe, 'addedAt'>[]): Promise<void> {
  const db = await getDB();
  const tx = db.transaction('shoppingList', 'readwrite');
  for (const r of recipes) {
    const existing = await tx.store.get(r.id);
    await tx.store.put({ ...r, addedAt: existing?.addedAt ?? Date.now() });
  }
  await tx.done;
}
```

### `client/src/features/shoppingList/useShoppingList.ts`

```ts title="client/src/features/shoppingList/useShoppingList.ts"
// client/src/features/shoppingList/useShoppingList.ts
/** React Query bindings for the shopping list, plus the "got it" checkmarks. */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useSyncExternalStore } from 'react';
import type { Meal } from '@/lib/types';
import { addToList, clearList, getList, removeFromList, setListServings } from './db';

export const LIST_KEY = ['shoppingList'] as const;
const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('recipes-shopping-list') : null;

export function useShoppingList() {
  const queryClient = useQueryClient();
  // Keep other open tabs in step.
  useEffect(() => {
    if (!channel) return;
    const onMessage = () => void queryClient.invalidateQueries({ queryKey: LIST_KEY });
    channel.addEventListener('message', onMessage);
    return () => channel.removeEventListener('message', onMessage);
  }, [queryClient]);
  return useQuery({ queryKey: LIST_KEY, queryFn: getList, networkMode: 'always', staleTime: Infinity });
}

function useListMutation<V>(fn: (v: V) => Promise<void>) {
  const queryClient = useQueryClient();
  return useMutation({
    networkMode: 'always',
    mutationFn: fn,
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: LIST_KEY });
      channel?.postMessage('changed');
    },
  });
}

export const useAddToList = () => useListMutation(({ meal, servings }: { meal: Meal; servings?: number }) => addToList(meal, servings));
export const useRemoveFromList = () => useListMutation((id: string) => removeFromList(id));
export const useSetListServings = () =>
  useListMutation(({ id, servings }: { id: string; servings: number }) => setListServings(id, servings));
export const useClearList = () => useListMutation(() => clearList());

// --- "Got it" checkmarks: a small set of ingredient keys in localStorage ----

const CHECKED_KEY = 'recipes-list-checked';
const listeners = new Set<() => void>();
let cache: { raw: string | null; set: Set<string> } = { raw: null, set: new Set() };

function readChecked(): Set<string> {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(CHECKED_KEY);
  } catch {
    // storage blocked
  }
  // Return the same Set while storage is unchanged (useSyncExternalStore needs a stable snapshot).
  if (raw !== cache.raw) cache = { raw, set: new Set(raw ? (JSON.parse(raw) as string[]) : []) };
  return cache.set;
}

function writeChecked(set: Set<string>) {
  try {
    localStorage.setItem(CHECKED_KEY, JSON.stringify([...set]));
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
}

export function useCheckedItems() {
  const checked = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      const onStorage = (e: StorageEvent) => e.key === CHECKED_KEY && l();
      window.addEventListener('storage', onStorage);
      return () => {
        listeners.delete(l);
        window.removeEventListener('storage', onStorage);
      };
    },
    readChecked,
    () => new Set<string>(),
  );
  const toggle = useCallback((key: string) => {
    const next = new Set(readChecked());
    if (next.has(key)) next.delete(key);
    else next.add(key);
    writeChecked(next);
  }, []);
  const clear = useCallback(() => writeChecked(new Set()), []);
  return { checked, toggle, clear };
}
```

### `client/src/features/timers/alerts.ts`

```ts title="client/src/features/timers/alerts.ts"
// client/src/features/timers/alerts.ts
/**
 * What happens when a timer finishes: a system notification (shown by the
 * service worker, so it also appears when the tab is in the background), a
 * beep, a vibration on phones, and a toast in the app.
 *
 * Limits: browsers slow down timers in background tabs, so a notification can
 * arrive up to about a minute late there; nothing fires while the browser is
 * fully closed (that would need a push server).
 */
import type { Timer } from './timerState';

export type NotifyPermission = NotificationPermission | 'unsupported';

export function notificationPermission(): NotifyPermission {
  return typeof Notification === 'undefined' ? 'unsupported' : Notification.permission;
}

/** Ask only after the user presses "Notify me" (browsers require a user gesture). */
export async function requestNotifications(): Promise<NotifyPermission> {
  if (typeof Notification === 'undefined') return 'unsupported';
  return Notification.requestPermission();
}

export async function showTimerNotification(t: Timer): Promise<void> {
  if (notificationPermission() !== 'granted') return;
  const title = `⏰ ${t.label} is done`;
  const options: NotificationOptions & { vibrate?: number[]; renotify?: boolean } = {
    body: t.recipeName ? `${t.recipeName}` : 'Your timer has finished.',
    tag: `timer-${t.id}`, // one notification per timer, even with several tabs open
    renotify: true,
    requireInteraction: true,
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    vibrate: [300, 150, 300, 150, 300],
    data: { url: t.recipeId ? `/meal/${t.recipeId}` : '/' },
  };
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) await reg.showNotification(title, options);
    else new Notification(title, options);
  } catch {
    // Some browsers only allow notifications from the service worker; ignore.
  }
}

let audio: AudioContext | undefined;

/** Create/resume the audio context during a click, so the alarm may play later. */
export function unlockAudio(): void {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    audio ??= new Ctx();
    if (audio.state === 'suspended') void audio.resume();
  } catch {
    // no audio
  }
}

/** Three short beeps. */
export function beep(): void {
  if (!audio) return;
  const start = audio.currentTime + 0.05;
  for (let i = 0; i < 3; i++) {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, start + i * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.3, start + i * 0.35 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + i * 0.35 + 0.25);
    osc.connect(gain).connect(audio.destination);
    osc.start(start + i * 0.35);
    osc.stop(start + i * 0.35 + 0.3);
  }
}

export function vibrate(): void {
  navigator.vibrate?.([300, 150, 300, 150, 300]);
}
```

### `client/src/features/timers/parseDurations.ts`

```ts title="client/src/features/timers/parseDurations.ts"
// client/src/features/timers/parseDurations.ts
/**
 * Find cooking times in a recipe step so each can become a timer:
 *   "Simmer for 30 minutes"            -> 30 min
 *   "Bake 1 hour 15 minutes"           -> 1 h 15 min
 *   "Cook 10-12 min, then rest 5 mins" -> 10–12 min (timer set to 10), 5 min
 *   "Microwave 90 seconds", "1½ hours", "an hour", "half an hour"
 * Ranges use the lower bound, so you check early rather than late.
 * Unit-tested in timers.test.ts.
 */

export interface StepDuration {
  /** Timer length in seconds. */
  seconds: number;
  /** As shown on the button, e.g. "10–12 min" or "1 h 15 min". */
  label: string;
}

const FRACTIONS: Record<string, number> = { '¼': 0.25, '½': 0.5, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3 };
const WORDS: Record<string, number> = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, fifteen: 15, twenty: 20, thirty: 30, forty: 40, 'forty-five': 45, sixty: 60 };

const NUM = String.raw`(?:\d+(?:[.,]\d+)?\s*[¼½¾⅓⅔]?|[¼½¾⅓⅔]|half an?|an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|forty-five|forty|sixty)`;
const UNIT = String.raw`(hours?|hrs?|h|minutes?|mins?|m|seconds?|secs?|s)\b`;
// amount [to|-|–] [amount] unit, optionally followed by "and/plus" amount unit ("1 hour and 15 minutes").
const PATTERN = new RegExp(
  String.raw`\b(${NUM})(?:\s*(?:-|–|to)\s*(${NUM}))?\s*${UNIT}(?:\s*(?:and|plus|,)?\s*(${NUM})\s*${UNIT})?`,
  'gi',
);

function amount(text: string): number {
  const t = text.trim().toLowerCase();
  if (t.startsWith('half')) return 0.5;
  if (t in WORDS) return WORDS[t]!;
  const m = t.match(/^(\d+(?:[.,]\d+)?)?\s*([¼½¾⅓⅔])?$/);
  if (!m) return NaN;
  return (m[1] ? Number(m[1].replace(',', '.')) : 0) + (m[2] ? FRACTIONS[m[2]]! : 0);
}

const unitSeconds = (unit: string) => (/^h/i.test(unit) ? 3600 : /^m/i.test(unit) ? 60 : 1);

export function formatDuration(totalSeconds: number): string {
  const s = Math.round(totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h && m) return `${h} h ${m} min`;
  if (h) return `${h} h`;
  if (m && sec) return `${m} min ${sec} s`;
  if (m) return `${m} min`;
  return `${sec} s`;
}

export function parseDurations(step: string): StepDuration[] {
  const found: StepDuration[] = [];
  for (const m of step.matchAll(PATTERN)) {
    const [, a, b, unit1, c, unit2] = m;
    // A bare "m"/"s"/"h" after a number is too ambiguous unless it's "10m"-style (no space).
    if (/^[mhs]$/i.test(unit1!) && /\s$/.test(m[0].slice(0, m[0].length - 1))) continue;
    const first = amount(a!);
    if (!Number.isFinite(first) || first <= 0) continue;
    let seconds = first * unitSeconds(unit1!);
    if (c && unit2) {
      const extra = amount(c);
      if (Number.isFinite(extra)) seconds += extra * unitSeconds(unit2);
    }
    if (seconds < 5 || seconds > 24 * 3600) continue; // ignore "1 s" noise and "overnight"-scale values
    const upper = b ? amount(b) * unitSeconds(unit1!) : undefined;
    const label = upper && upper > seconds ? `${formatDuration(seconds).replace(/ (min|h|s)$/, '')}–${formatDuration(upper)}` : formatDuration(seconds);
    found.push({ seconds: Math.round(seconds), label });
  }
  return found;
}
```

### `client/src/features/timers/store.ts`

```ts title="client/src/features/timers/store.ts"
// client/src/features/timers/store.ts
/**
 * Timers kept in localStorage and shared with every component (and other open
 * tabs) through useSyncExternalStore.
 */
import { useSyncExternalStore } from 'react';
import { addTime, pauseTimer, resumeTimer, sanitizeTimers, startTimer, type Timer } from './timerState';

const KEY = 'recipes-timers';
const listeners = new Set<() => void>();
let cache: { raw: string | null; list: Timer[] } = { raw: null, list: [] };

export function readTimers(): Timer[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    // storage blocked
  }
  if (raw !== cache.raw) {
    let parsed: unknown = [];
    try {
      parsed = raw ? JSON.parse(raw) : [];
    } catch {
      parsed = [];
    }
    cache = { raw, list: sanitizeTimers(parsed) };
  }
  return cache.list;
}

export function writeTimers(list: Timer[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // storage full/blocked: timers still run for this page view
    cache = { raw: cache.raw, list };
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key === KEY && listener();
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function useTimers(): Timer[] {
  return useSyncExternalStore(subscribe, readTimers, () => []);
}

const update = (id: string, fn: (t: Timer) => Timer) => writeTimers(readTimers().map((t) => (t.id === id ? fn(t) : t)));
const newId = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);

export const timerActions = {
  start(input: { label: string; durationMs: number; recipeId?: string; recipeName?: string }) {
    writeTimers(startTimer(readTimers(), { ...input, id: newId() }, Date.now()));
  },
  pause: (id: string) => update(id, (t) => pauseTimer(t, Date.now())),
  resume: (id: string) => update(id, (t) => resumeTimer(t, Date.now())),
  add: (id: string, ms: number) => update(id, (t) => addTime(t, ms, Date.now())),
  remove: (id: string) => writeTimers(readTimers().filter((t) => t.id !== id)),
  clearDone: () => writeTimers(readTimers().filter((t) => t.status !== 'done')),
};
```

### `client/src/features/timers/timerState.ts`

```ts title="client/src/features/timers/timerState.ts"
// client/src/features/timers/timerState.ts
/**
 * Pure timer state transitions (unit-tested). A running timer stores its end
 * time, not a countdown, so it stays correct across reloads, background tabs
 * and sleeping devices.
 */

export interface Timer {
  id: string;
  /** e.g. "Step 3 · 10–12 min" */
  label: string;
  recipeId?: string;
  recipeName?: string;
  durationMs: number;
  status: 'running' | 'paused' | 'done';
  /** When it will finish (running). */
  endAt?: number;
  /** Time left (paused). */
  remainingMs?: number;
  /** When it finished (done). */
  doneAt?: number;
}

export const MAX_TIMERS = 12;

export function remainingMs(t: Timer, now: number): number {
  if (t.status === 'running') return Math.max(0, (t.endAt ?? now) - now);
  if (t.status === 'paused') return t.remainingMs ?? 0;
  return 0;
}

export function startTimer(
  list: Timer[],
  input: { id: string; label: string; durationMs: number; recipeId?: string; recipeName?: string },
  now: number,
): Timer[] {
  const timer: Timer = { ...input, status: 'running', endAt: now + input.durationMs };
  // Keep the newest timers if there are too many.
  return [...list, timer].slice(-MAX_TIMERS);
}

export function pauseTimer(t: Timer, now: number): Timer {
  return t.status === 'running' ? { ...t, status: 'paused', remainingMs: remainingMs(t, now), endAt: undefined } : t;
}

export function resumeTimer(t: Timer, now: number): Timer {
  return t.status === 'paused' ? { ...t, status: 'running', endAt: now + (t.remainingMs ?? 0), remainingMs: undefined } : t;
}

/** Add (or with a negative value, remove) time. A finished timer starts again with the extra time. */
export function addTime(t: Timer, ms: number, now: number): Timer {
  if (t.status === 'running') return { ...t, endAt: Math.max(now, (t.endAt ?? now) + ms) };
  if (t.status === 'paused') return { ...t, remainingMs: Math.max(0, (t.remainingMs ?? 0) + ms) };
  return ms > 0 ? { ...t, status: 'running', endAt: now + ms, doneAt: undefined } : t;
}

/** Mark every running timer that has reached zero as done; return the ones that just finished. */
export function collectFinished(list: Timer[], now: number): { list: Timer[]; finished: Timer[] } {
  const finished: Timer[] = [];
  const next = list.map((t) => {
    if (t.status === 'running' && (t.endAt ?? 0) <= now) {
      const done: Timer = { ...t, status: 'done', doneAt: now, endAt: undefined };
      finished.push(done);
      return done;
    }
    return t;
  });
  return { list: finished.length ? next : list, finished };
}

/** "4:05", "1:02:09" */
export function formatClock(ms: number): string {
  const total = Math.ceil(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

/** Validate timers read back from storage (it may be stale or edited). */
export function sanitizeTimers(value: unknown): Timer[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((t): t is Timer => {
      if (typeof t !== 'object' || t === null) return false;
      const x = t as Partial<Timer>;
      return (
        typeof x.id === 'string' &&
        typeof x.label === 'string' &&
        typeof x.durationMs === 'number' &&
        (x.status === 'running' || x.status === 'paused' || x.status === 'done')
      );
    })
    .slice(-MAX_TIMERS);
}
```

### `client/src/features/timers/timers.test.ts`

```ts title="client/src/features/timers/timers.test.ts"
import { describe, expect, it } from 'vitest';
import { formatDuration, parseDurations } from './parseDurations';
import { addTime, collectFinished, formatClock, pauseTimer, remainingMs, resumeTimer, sanitizeTimers, startTimer, type Timer } from './timerState';

const secs = (s: string) => parseDurations(s).map((d) => d.seconds);

describe('parseDurations', () => {
  it('finds minutes, hours and seconds', () => {
    expect(secs('Simmer for 30 minutes.')).toEqual([1800]);
    expect(secs('Bake 1 hour, then cool.')).toEqual([3600]);
    expect(secs('Microwave 90 seconds')).toEqual([90]);
    expect(secs('Rest 5 mins')).toEqual([300]);
  });
  it('combines "1 hour 15 minutes" into one timer', () => {
    expect(parseDurations('Roast 1 hour and 15 minutes')).toEqual([{ seconds: 4500, label: '1 h 15 min' }]);
    expect(secs('Braise 2 hrs 30 mins')).toEqual([9000]);
  });
  it('uses the lower bound of a range and shows the range', () => {
    expect(parseDurations('Cook 10-12 minutes')).toEqual([{ seconds: 600, label: '10–12 min' }]);
    expect(parseDurations('Bake 20 to 25 min')).toEqual([{ seconds: 1200, label: '20–25 min' }]);
  });
  it('reads fractions and words', () => {
    expect(secs('Simmer 1½ hours')).toEqual([5400]);
    expect(secs('Chill for half an hour')).toEqual([1800]);
    expect(secs('Let it rest for an hour')).toEqual([3600]);
    expect(secs('Boil for two minutes')).toEqual([120]);
  });
  it('finds several times in one step', () => {
    expect(secs('Sear 3 minutes per side, then bake 8 minutes.')).toEqual([180, 480]);
  });
  it('ignores things that are not durations', () => {
    expect(secs('Add 2 cups of water and 1 tsp salt.')).toEqual([]);
    expect(secs('Use a 9 inch pan at 350°F.')).toEqual([]);
    expect(secs('Cut into 3 m pieces')).toEqual([]);
  });
});

describe('formatDuration', () => {
  it('formats compactly', () => {
    expect(formatDuration(45)).toBe('45 s');
    expect(formatDuration(90)).toBe('1 min 30 s');
    expect(formatDuration(3600)).toBe('1 h');
    expect(formatDuration(4500)).toBe('1 h 15 min');
  });
});

describe('timer state', () => {
  const t0 = 1_000_000;
  const [timer] = startTimer([], { id: 'a', label: 'Step 1', durationMs: 60_000 }, t0) as [Timer];

  it('counts down from its end time', () => {
    expect(remainingMs(timer, t0 + 15_000)).toBe(45_000);
  });
  it('pauses and resumes without losing time', () => {
    const paused = pauseTimer(timer, t0 + 20_000);
    expect(remainingMs(paused, t0 + 999_999)).toBe(40_000);
    const resumed = resumeTimer(paused, t0 + 100_000);
    expect(remainingMs(resumed, t0 + 110_000)).toBe(30_000);
  });
  it('adds time, and restarts a finished timer', () => {
    expect(remainingMs(addTime(timer, 60_000, t0), t0)).toBe(120_000);
    const { list, finished } = collectFinished([timer], t0 + 60_000);
    expect(finished).toHaveLength(1);
    expect(list[0]!.status).toBe('done');
    const again = addTime(list[0]!, 60_000, t0 + 70_000);
    expect(again.status).toBe('running');
    expect(remainingMs(again, t0 + 70_000)).toBe(60_000);
  });
  it('reports each timer as finished only once', () => {
    const first = collectFinished([timer], t0 + 61_000);
    expect(collectFinished(first.list, t0 + 62_000).finished).toHaveLength(0);
  });
  it('formats the clock', () => {
    expect(formatClock(245_000)).toBe('4:05');
    expect(formatClock(3_729_000)).toBe('1:02:09');
    expect(formatClock(400)).toBe('0:01');
  });
  it('drops malformed stored timers', () => {
    expect(sanitizeTimers([{ id: 'x' }, timer, 'junk'])).toEqual([timer]);
    expect(sanitizeTimers('nope')).toEqual([]);
  });
});
```

### `client/src/features/timers/useNow.ts`

```ts title="client/src/features/timers/useNow.ts"
// client/src/features/timers/useNow.ts
import { useEffect, useState } from 'react';

/** Current time, refreshed every `intervalMs` while `active` (for countdown displays). */
export function useNow(active: boolean, intervalMs = 500): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [active, intervalMs]);
  return now;
}
```

### `client/src/hooks/useDocumentTitle.ts`

```ts title="client/src/hooks/useDocumentTitle.ts"
// client/src/hooks/useDocumentTitle.ts
import { useEffect } from 'react';

/** Per-page <title>, which screen readers announce on route changes. */
export function useDocumentTitle(title: string | undefined) {
  useEffect(() => {
    document.title = title ? `${title} · Low-Carb Recipes` : 'Low-Carb Recipes';
  }, [title]);
}
```

### `client/src/hooks/useInstallPrompt.ts`

```ts title="client/src/hooks/useInstallPrompt.ts"
// client/src/hooks/useInstallPrompt.ts
import { useCallback, useEffect, useState } from 'react';

/** Chromium-only event; not in the DOM lib typings. */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

/** Captures `beforeinstallprompt` so we can offer our own "Install app" button. */
export function useInstallPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault(); // suppress the mini-infobar; we show a button instead
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setDeferred(null);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const promptInstall = useCallback(async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    setDeferred(null); // the event can only be used once
  }, [deferred]);

  return { canInstall: deferred !== null, promptInstall };
}
```

### `client/src/hooks/useOnlineStatus.ts`

```ts title="client/src/hooks/useOnlineStatus.ts"
// client/src/hooks/useOnlineStatus.ts
import { useSyncExternalStore } from 'react';

function subscribe(callback: () => void) {
  window.addEventListener('online', callback);
  window.addEventListener('offline', callback);
  return () => {
    window.removeEventListener('online', callback);
    window.removeEventListener('offline', callback);
  };
}

/** `navigator.onLine` as reactive state. (true can still mean "captive portal"; the SW handles that.) */
export function useOnlineStatus(): boolean {
  return useSyncExternalStore(subscribe, () => navigator.onLine, () => true);
}
```

### `client/src/lib/api.ts`

```ts title="client/src/lib/api.ts"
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
    try {
      const body = (await res.json()) as { error?: string; offline?: boolean };
      if (body.error) message = body.error;
      offline = Boolean(body.offline); // set by the service worker's offline fallback
    } catch {
      /* non-JSON error body */
    }
    throw new ApiError(message, res.status, offline);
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
```

### `client/src/lib/filters.test.ts`

```ts title="client/src/lib/filters.test.ts"
import { describe, expect, it } from 'vitest';
import { activeFilterCount, applyFiltersToParams, filtersFromParams, filtersToApiQuery, parseIngredients } from './filters';

describe('filters', () => {
  it('parses ingredients: trims, lower-cases, dedupes, max 5', () => {
    expect(parseIngredients(' Eggs, spinach,eggs,,a,b,c,d')).toEqual(['eggs', 'spinach', 'a', 'b', 'c']);
  });
  it('reads valid filters from the URL and ignores bad values', () => {
    expect(filtersFromParams(new URLSearchParams('ing=egg&cuisine=italian&time=30'))).toEqual({
      ingredients: ['egg'],
      cuisine: 'Italian',
      maxTime: 30,
    });
    expect(filtersFromParams(new URLSearchParams('cuisine=martian&time=2'))).toEqual({ ingredients: [], cuisine: '', maxTime: 0 });
  });
  it('round-trips through URL params and keeps other params', () => {
    const f = { ingredients: ['egg', 'kale'], cuisine: 'Greek', maxTime: 45 };
    const params = applyFiltersToParams(new URLSearchParams('c=Breakfast'), f);
    expect(params.get('c')).toBe('Breakfast');
    expect(filtersFromParams(params)).toEqual(f);
    expect(activeFilterCount(f)).toBe(3);
  });
  it('builds the API query string', () => {
    expect(filtersToApiQuery({ ingredients: [], cuisine: '', maxTime: 0 })).toBe('');
    expect(filtersToApiQuery({ ingredients: ['egg', 'kale'], cuisine: 'Greek', maxTime: 45 })).toBe(
      '&ingredients=egg%2Ckale&cuisine=Greek&maxTime=45',
    );
  });
});
```

### `client/src/lib/filters.ts`

```ts title="client/src/lib/filters.ts"
// client/src/lib/filters.ts
/**
 * Search filters kept in the URL (?ing=egg,spinach&cuisine=Italian&time=30),
 * so filtered views can be bookmarked, shared and navigated with Back.
 */

/** Spoonacular cuisines (the server validates against the same list). */
export const CUISINES = [
  'African', 'American', 'Asian', 'British', 'Cajun', 'Caribbean', 'Chinese', 'Eastern European', 'European',
  'French', 'German', 'Greek', 'Indian', 'Irish', 'Italian', 'Japanese', 'Jewish', 'Korean', 'Latin American',
  'Mediterranean', 'Mexican', 'Middle Eastern', 'Nordic', 'Southern', 'Spanish', 'Thai', 'Vietnamese',
] as const;

export const TIME_OPTIONS = [15, 30, 45, 60, 90] as const;

export interface SearchFilters {
  /** Lower-case ingredient names the recipe must use. */
  ingredients: string[];
  cuisine: string;
  /** Max minutes, or 0 for any. */
  maxTime: number;
}

export const EMPTY_FILTERS: SearchFilters = { ingredients: [], cuisine: '', maxTime: 0 };

export function parseIngredients(text: string): string[] {
  return [...new Set(text.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean))].slice(0, 5);
}

export function filtersFromParams(params: URLSearchParams): SearchFilters {
  const time = Number(params.get('time'));
  const cuisine = params.get('cuisine') ?? '';
  return {
    ingredients: parseIngredients(params.get('ing') ?? ''),
    cuisine: CUISINES.find((c) => c.toLowerCase() === cuisine.toLowerCase()) ?? '',
    maxTime: Number.isInteger(time) && time >= 5 && time <= 600 ? time : 0,
  };
}

/** Write filters into URL params (removing empty ones). */
export function applyFiltersToParams(params: URLSearchParams, f: SearchFilters): URLSearchParams {
  const next = new URLSearchParams(params);
  for (const [key, value] of [
    ['ing', f.ingredients.join(',')],
    ['cuisine', f.cuisine],
    ['time', f.maxTime ? String(f.maxTime) : ''],
  ] as const) {
    if (value) next.set(key, value);
    else next.delete(key);
  }
  return next;
}

/** Query string for the API (`&ingredients=..&cuisine=..&maxTime=..`), "" when no filters. */
export function filtersToApiQuery(f: SearchFilters): string {
  const p = new URLSearchParams();
  if (f.ingredients.length) p.set('ingredients', f.ingredients.join(','));
  if (f.cuisine) p.set('cuisine', f.cuisine);
  if (f.maxTime) p.set('maxTime', String(f.maxTime));
  const s = p.toString();
  return s ? `&${s}` : '';
}

export function activeFilterCount(f: SearchFilters): number {
  return (f.ingredients.length ? 1 : 0) + (f.cuisine ? 1 : 0) + (f.maxTime ? 1 : 0);
}
```

### `client/src/lib/loadMeal.ts`

```ts title="client/src/lib/loadMeal.ts"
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
```

### `client/src/lib/quantities.test.ts`

```ts title="client/src/lib/quantities.test.ts"
import { describe, expect, it } from 'vitest';
import { formatMetricAmount, formatQuantity, formatUsAmount, measureFor, parseMeasure } from './quantities';
import type { Ingredient } from './types';

describe('formatUsAmount', () => {
  it('uses kitchen fractions', () => {
    expect(formatUsAmount(0.25)).toBe('¼');
    expect(formatUsAmount(1.5)).toBe('1 ½');
    expect(formatUsAmount(2 / 3)).toBe('⅔');
    expect(formatUsAmount(3)).toBe('3');
  });
  it('rounds near-whole numbers and falls back to decimals', () => {
    expect(formatUsAmount(1.98)).toBe('2');
    expect(formatUsAmount(1.2)).toBe('1.2');
  });
});

describe('formatMetricAmount', () => {
  it('uses whole numbers from 10 up, one decimal below', () => {
    expect(formatMetricAmount(236.59)).toBe('237');
    expect(formatMetricAmount(2.25)).toBe('2.3');
  });
});

describe('formatQuantity', () => {
  it('scales by a servings factor', () => {
    expect(formatQuantity({ amount: 1.5, unit: 'tbsp' }, 'us', 2)).toBe('3 tbsp');
    expect(formatQuantity({ amount: 90, unit: 'ml' }, 'metric', 0.5)).toBe('45 ml');
  });
  it('pluralises cups only above one', () => {
    expect(formatQuantity({ amount: 0.25, unit: 'cup' }, 'us')).toBe('¼ cup');
    expect(formatQuantity({ amount: 0.75, unit: 'cup' }, 'us', 2)).toBe('1 ½ cups');
  });
  it('switches to kg and l for big metric amounts', () => {
    expect(formatQuantity({ amount: 680, unit: 'g' }, 'metric', 2)).toBe('1.4 kg');
    expect(formatQuantity({ amount: 600, unit: 'ml' }, 'metric', 2)).toBe('1.2 l');
  });
  it('handles plain counts', () => {
    expect(formatQuantity({ amount: 3, unit: '' }, 'us', 2)).toBe('6');
  });
});

describe('parseMeasure', () => {
  it('reads decimals, vulgar fractions and mixed numbers', () => {
    expect(parseMeasure('1.5 lbs')).toEqual({ amount: 1.5, unit: 'lbs' });
    expect(parseMeasure('1 ½ tbsp')).toEqual({ amount: 1.5, unit: 'tbsp' });
    expect(parseMeasure('¼ cup')).toEqual({ amount: 0.25, unit: 'cup' });
  });
  it('returns undefined for text without an amount', () => {
    expect(parseMeasure('to taste')).toBeUndefined();
  });
});

describe('measureFor', () => {
  const structured: Ingredient = {
    name: 'butter',
    measure: '6 Tbsp',
    quantity: { us: { amount: 6, unit: 'tbsp' }, metric: { amount: 90, unit: 'ml' } },
  };
  it('formats the structured quantity in the chosen system', () => {
    expect(measureFor(structured, 'us')).toBe('6 tbsp');
    expect(measureFor(structured, 'metric', 2)).toBe('180 ml');
  });
  it('scales older saved text when it can be parsed', () => {
    expect(measureFor({ name: 'shrimp', measure: '1.5 lbs' }, 'us', 2)).toBe('3 lbs');
    expect(measureFor({ name: 'salt', measure: 'to taste' }, 'us', 2)).toBe('to taste');
  });
});
```

### `client/src/lib/quantities.ts`

```ts title="client/src/lib/quantities.ts"
// client/src/lib/quantities.ts
/**
 * Scaling and formatting of structured ingredient quantities.
 *
 * The server sends each ingredient as { amount, unit } in both US and metric
 * (metric already converted to ml / g). Everything that depends on the user's
 * choices — servings and unit system — happens here, so it works offline and
 * is unit-tested (quantities.test.ts).
 */
import type { Ingredient, Quantity } from './types';
import type { UnitSystem } from './units';

/** Kitchen fractions for US measures: 0.333 -> "⅓", 1.5 -> "1 ½". */
const FRACTIONS: [number, string][] = [
  [1 / 8, '⅛'], [1 / 4, '¼'], [1 / 3, '⅓'], [3 / 8, '⅜'], [1 / 2, '½'],
  [5 / 8, '⅝'], [2 / 3, '⅔'], [3 / 4, '¾'], [7 / 8, '⅞'],
];

export function formatUsAmount(amount: number): string {
  const whole = Math.floor(amount);
  const frac = amount - whole;
  if (frac < 0.04) return String(whole === 0 ? Math.round(amount * 100) / 100 : whole);
  if (frac > 0.96) return String(whole + 1);
  const match = FRACTIONS.find(([v]) => Math.abs(v - frac) < 0.04);
  if (!match) return String(Math.round(amount * 100) / 100);
  return whole > 0 ? `${whole} ${match[1]}` : match[1];
}

/** Whole numbers from 10 up (236.59 -> 237), one decimal below (2.25 -> 2.3). */
export function formatMetricAmount(amount: number): string {
  return amount >= 10 ? String(Math.round(amount)) : String(Math.round(amount * 10) / 10);
}

/** Bigger metric units for big amounts: 1500 g -> 1.5 kg, 1200 ml -> 1.2 l. */
export function normalizeMetric(q: Quantity): Quantity {
  if (q.unit === 'g' && q.amount >= 1000) return { amount: q.amount / 1000, unit: 'kg' };
  if (q.unit === 'ml' && q.amount >= 1000) return { amount: q.amount / 1000, unit: 'l' };
  return q;
}

/** "cup" -> "cups" above 1; other units are written the same either way. */
function unitLabel(unit: string, amount: number): string {
  return unit === 'cup' && amount > 1 ? 'cups' : unit;
}

export function scaleQuantity(q: Quantity, factor: number): Quantity {
  return { amount: q.amount * factor, unit: q.unit };
}

export function formatQuantity(q: Quantity, system: UnitSystem, factor = 1): string {
  let scaled = scaleQuantity(q, factor);
  if (system === 'metric') {
    scaled = normalizeMetric(scaled);
    return `${formatMetricAmount(scaled.amount)} ${scaled.unit}`.trim();
  }
  return `${formatUsAmount(scaled.amount)} ${unitLabel(scaled.unit, scaled.amount)}`.trim();
}

/**
 * Parse a text measure from older saved favorites: "1.5 lbs" -> { 1.5, "lbs" },
 * "1 ½ tbsp" -> { 1.5, "tbsp" }, "¼ cup" -> { 0.25, "cup" }.
 */
export function parseMeasure(text: string): Quantity | undefined {
  const vulgar: Record<string, number> = { '⅛': 1 / 8, '¼': 1 / 4, '⅓': 1 / 3, '⅜': 3 / 8, '½': 1 / 2, '⅝': 5 / 8, '⅔': 2 / 3, '¾': 3 / 4, '⅞': 7 / 8 };
  const m = text.trim().match(/^(\d+(?:\.\d+)?)?\s*([⅛¼⅓⅜½⅝⅔¾⅞])?\s*(.*)$/);
  if (!m || (m[1] === undefined && m[2] === undefined)) return undefined;
  const amount = (m[1] ? Number(m[1]) : 0) + (m[2] ? vulgar[m[2]]! : 0);
  return amount > 0 ? { amount, unit: m[3]!.trim() } : undefined;
}

/** The structured quantity to use for an ingredient in a unit system, if any. */
export function quantityFor(ingredient: Ingredient, system: UnitSystem): Quantity | undefined {
  return ingredient.quantity?.[system] ?? ingredient.quantity?.us ?? ingredient.quantity?.metric;
}

/**
 * The text to show for an ingredient, scaled by `factor` (target / original servings).
 * Order: structured quantity -> older saved text (scaled when parseable) -> original measure.
 */
export function measureFor(ingredient: Ingredient, system: UnitSystem, factor = 1): string {
  const exact = ingredient.quantity?.[system];
  if (exact) return formatQuantity(exact, system, factor);
  const text = (system === 'metric' ? ingredient.metric : ingredient.us) ?? ingredient.measure;
  if (factor === 1) return text;
  const parsed = parseMeasure(text);
  return parsed ? `${system === 'metric' ? formatMetricAmount(parsed.amount * factor) : formatUsAmount(parsed.amount * factor)} ${parsed.unit}`.trim() : text;
}
```

### `client/src/lib/queryClient.ts`

```ts title="client/src/lib/queryClient.ts"
// client/src/lib/queryClient.ts
import { QueryClient } from '@tanstack/react-query';
import { ApiError } from './api';
import { EMPTY_FILTERS, type SearchFilters } from './filters';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60_000,
      gcTime: 30 * 60_000,
      refetchOnWindowFocus: false,
      /**
       * 'offlineFirst' still fires the request while offline, so the service
       * worker gets a chance to answer from its cache. (The default 'online'
       * mode would pause the query and show nothing.)
       */
      networkMode: 'offlineFirst',
      retry: (failureCount, error) => {
        if (error instanceof ApiError && (error.offline || (error.status >= 400 && error.status < 500))) {
          return false; // retrying won't help
        }
        return failureCount < 2;
      },
    },
    mutations: {
      // Mutations here only touch IndexedDB, which works offline.
      networkMode: 'always',
    },
  },
});

/** Centralised query keys keep cache reads/invalidations consistent. */
export const queryKeys = {
  search: (q: string, filters: SearchFilters = EMPTY_FILTERS) => ['search', q, filters] as const,
  meal: (id: string) => ['meal', id] as const,
  categories: ['categories'] as const,
  filter: (category: string, filters: SearchFilters = EMPTY_FILTERS) => ['filter', category, filters] as const,
  favorites: ['favorites'] as const,
  recent: ['recent'] as const,
};
```

### `client/src/lib/registerSW.ts`

```ts title="client/src/lib/registerSW.ts"
// client/src/lib/registerSW.ts
/**
 * Registers /sw.js (production builds only — in dev, Vite's HMR and a caching
 * SW fight each other) and drives the update flow:
 *
 *   new SW installed -> waits -> toast "New version available" -> user clicks
 *   Reload -> we post SKIP_WAITING -> SW activates -> controllerchange -> reload.
 *
 * Waiting for consent avoids swapping assets under a page that's in use.
 */
import { toast } from 'sonner';

export function registerServiceWorker(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

  window.addEventListener('load', async () => {
    try {
      // Only reload on controllerchange if a SW already controlled the page;
      // otherwise the very first install (clients.claim) would trigger a reload.
      const hadController = Boolean(navigator.serviceWorker.controller);
      const registration = await navigator.serviceWorker.register('/sw.js', { scope: '/' });

      const promptUpdate = (worker: ServiceWorker) => {
        toast('A new version of Low-Carb Recipes is available', {
          id: 'sw-update',
          duration: Infinity,
          action: { label: 'Reload', onClick: () => worker.postMessage({ type: 'SKIP_WAITING' }) },
        });
      };

      if (registration.waiting && hadController) promptUpdate(registration.waiting);

      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        worker?.addEventListener('statechange', () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) promptUpdate(worker);
        });
      });

      let reloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController || reloading) return;
        reloading = true;
        window.location.reload();
      });

      // Long-lived tabs / installed apps: check for updates hourly.
      setInterval(() => void registration.update().catch(() => undefined), 60 * 60 * 1000);
    } catch (err) {
      console.error('Service worker registration failed:', err);
    }
  });
}
```

### `client/src/lib/searchIndex.test.ts`

```ts title="client/src/lib/searchIndex.test.ts"
import { describe, expect, it } from 'vitest';
import { buildIndex, tokenize } from './searchIndex';

const recipes = [
  { id: '1', name: 'Spinach Feta Omelette', thumbnail: '', ingredients: [{ name: 'eggs', measure: '3' }], instructions: 'Whisk the eggs.' },
  { id: '2', name: 'Garlicky Kale Salmon', thumbnail: '', area: 'Mediterranean', userTags: ['meal prep'] },
  { id: '3', name: 'Egg Salad', thumbnail: '', instructions: 'Add spinach on top.' },
];

describe('tokenize', () => {
  it('lower-cases, strips accents and punctuation', () => {
    expect(tokenize('Jalapeño-Lime Chicken!')).toEqual(['jalapeno', 'lime', 'chicken']);
  });
});

describe('buildIndex', () => {
  const index = buildIndex(recipes);
  it('returns everything for an empty query', () => {
    expect(index.search('  ')).toHaveLength(3);
  });
  it('matches word prefixes and ranks name matches above instructions', () => {
    expect(index.search('spin').map((r) => r.id)).toEqual(['1', '3']);
  });
  it('requires every query word (AND)', () => {
    expect(index.search('spinach eggs').map((r) => r.id)).toEqual(['1']);
  });
  it('searches your tags and cuisine', () => {
    expect(index.search('meal prep').map((r) => r.id)).toEqual(['2']);
    expect(index.search('mediterranean').map((r) => r.id)).toEqual(['2']);
  });
  it('returns nothing when a word has no match', () => {
    expect(index.search('chocolate')).toEqual([]);
  });
});
```

### `client/src/lib/searchIndex.ts`

```ts title="client/src/lib/searchIndex.ts"
// client/src/lib/searchIndex.ts
/**
 * A small in-memory full-text index for recipes saved on the device
 * (favorites and recently viewed), so they can be searched offline.
 *
 * - Fields are weighted: name 5, your tags 4, ingredients 3, diet labels 2,
 *   meal type / cuisine 2, instructions 1.
 * - Every query word must match (AND); a query word matches any indexed word
 *   it is a prefix of ("spin" -> "spinach"), with a bonus for exact words.
 * - Results are ordered by score.
 *
 * Built in a few milliseconds for hundreds of recipes, so it is simply rebuilt
 * when the data changes (useMemo) instead of being persisted.
 */
import type { Meal, MealSummary } from './types';

export type Searchable = MealSummary & Partial<Pick<Meal, 'ingredients' | 'instructions' | 'tags'>> & { userTags?: string[] };

const FIELD_WEIGHTS = { name: 5, userTags: 4, ingredients: 3, tags: 2, meta: 2, instructions: 1 } as const;

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // strip accents: "jalapeño" -> "jalapeno"
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1);
}

export interface SearchIndex<T extends Searchable> {
  search(query: string): T[];
}

export function buildIndex<T extends Searchable>(items: T[]): SearchIndex<T> {
  // For each item: word -> best field weight it appears in.
  const docs = items.map((item) => {
    const words = new Map<string, number>();
    const add = (text: string | undefined, weight: number) => {
      for (const w of tokenize(text ?? '')) words.set(w, Math.max(words.get(w) ?? 0, weight));
    };
    add(item.name, FIELD_WEIGHTS.name);
    add(item.userTags?.join(' '), FIELD_WEIGHTS.userTags);
    add(item.ingredients?.map((i) => i.name).join(' '), FIELD_WEIGHTS.ingredients);
    add(item.tags?.join(' '), FIELD_WEIGHTS.tags);
    add(`${item.category ?? ''} ${item.area ?? ''}`, FIELD_WEIGHTS.meta);
    add(item.instructions, FIELD_WEIGHTS.instructions);
    return { item, words };
  });

  return {
    search(query: string): T[] {
      const terms = tokenize(query);
      if (terms.length === 0) return items;
      const scored: { item: T; score: number }[] = [];
      for (const doc of docs) {
        let total = 0;
        for (const term of terms) {
          let best = 0;
          for (const [word, weight] of doc.words) {
            if (word === term) best = Math.max(best, weight * 1.5);
            else if (word.startsWith(term)) best = Math.max(best, weight);
          }
          if (best === 0) {
            total = 0;
            break;
          }
          total += best;
        }
        if (total > 0) scored.push({ item: doc.item, score: total });
      }
      return scored.sort((a, b) => b.score - a.score).map((s) => s.item);
    },
  };
}
```

### `client/src/lib/types.ts`

```ts title="client/src/lib/types.ts"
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
```

### `client/src/lib/units.test.ts`

```ts title="client/src/lib/units.test.ts"
import { describe, expect, it } from 'vitest';
import { metricizeText } from './units';

describe('metricizeText', () => {
  it('converts oven temperatures, rounding to 5 °C', () => {
    expect(metricizeText('Bake at 375°F for 20 min.')).toBe('Bake at 190°C for 20 min.');
    expect(metricizeText('Preheat oven to 425 degrees F.')).toBe('Preheat oven to 220°C.');
  });
  it('converts sizes and pans', () => {
    expect(metricizeText('a 9x13 inch pan')).toBe('a 23 x 33 cm pan');
    expect(metricizeText('Cut 14 by 12-inch foil')).toBe('Cut 36 x 30 cm foil');
    expect(metricizeText('1-inch pieces')).toBe('2.5-cm pieces');
  });
  it('leaves other text alone', () => {
    expect(metricizeText('Stir in the pan.')).toBe('Stir in the pan.');
  });
});
```

### `client/src/lib/units.ts`

```ts title="client/src/lib/units.ts"
// client/src/lib/units.ts
/**
 * US / metric measurement preference.
 *
 * The choice is stored in localStorage (so it works offline and survives
 * reloads) and shared through useSyncExternalStore, so every component using
 * `useUnits()` updates together, including in other open tabs.
 */
import { useCallback, useSyncExternalStore } from 'react';

export type UnitSystem = 'us' | 'metric';

const STORAGE_KEY = 'recipes-units';
const listeners = new Set<() => void>();

function read(): UnitSystem {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'us' || saved === 'metric') return saved;
  } catch {
    // Storage blocked: fall through to the default.
  }
  // Default to metric outside the US, Liberia and Myanmar.
  const region = navigator.language.split('-')[1]?.toUpperCase();
  return region === undefined || ['US', 'LR', 'MM'].includes(region) ? 'us' : 'metric';
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && listener();
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function useUnits(): [UnitSystem, (next: UnitSystem) => void] {
  const units = useSyncExternalStore(subscribe, read, () => 'us' as UnitSystem);
  const setUnits = useCallback((next: UnitSystem) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore: the choice just won't persist.
    }
    listeners.forEach((l) => l());
  }, []);
  return [units, setUnits];
}

const round = (n: number, step: number) => Math.round(n / step) * step;

const toCm = (inches: string) => {
  const cm = Number(inches) * 2.54;
  return String(cm >= 10 ? Math.round(cm) : Math.round(cm * 10) / 10);
};

/**
 * Convert temperatures and lengths written in recipe steps to metric:
 * "Bake at 375°F" -> "Bake at 190°C", "a 9-inch pan" -> "a 23 cm pan".
 * Celsius oven temperatures are rounded to the nearest 5°, as cookbooks do.
 */
export function metricizeText(text: string): string {
  return text
    // Sizes like "9 x 13-inch" or "14 by 12 inches" -> "23 x 33 cm"
    .replace(
      /(\d+(?:\.\d+)?)\s*(?:x|×|by)\s*(\d+(?:\.\d+)?)(?:\s*-\s*|\s+)(?:inch|inches|in\.)(?=[\s,.;)]|$)/gi,
      (_m, a: string, b: string) => `${toCm(a)} x ${toCm(b)} cm`,
    )
    .replace(/(\d{2,3})\s*(?:°|º|degrees?)\s*F(?:ahrenheit)?\b/gi, (_m, f: string) => {
      const c = ((Number(f) - 32) * 5) / 9;
      return `${c >= 90 ? round(c, 5) : Math.round(c)}°C`;
    })
    .replace(/(\d+(?:\.\d+)?)(\s*-\s*|\s+)(?:inch|inches|in\.)(?=[\s,.;)]|$)/gi, (_m, n: string, sep: string) =>
      `${toCm(n)}${sep.includes('-') ? '-' : ' '}cm`,
    );
}
```

### `client/src/lib/utils.ts`

```ts title="client/src/lib/utils.ts"
// client/src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** shadcn/ui helper: merge conditional class names, resolving Tailwind conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Spoonacular recipe images end in "-<w>x<h>.<ext>" and come in fixed sizes;
 * swap the suffix to pick one. 'full' leaves the URL as returned.
 */
const IMAGE_SIZES = { small: '312x231', medium: '556x370', large: '636x393' } as const;

export function mealImage(url: string, size: keyof typeof IMAGE_SIZES | 'full' = 'full'): string {
  if (!url || size === 'full') return url;
  return url.replace(/-\d+x\d+\.(jpg|jpeg|png)$/i, `-${IMAGE_SIZES[size]}.$1`);
}

/** "12.5" -> "12.5 g"; rounds to whole grams from 10 g up. */
export function grams(value: number | undefined): string {
  if (value === undefined) return '–';
  return `${value >= 10 ? Math.round(value) : Math.round(value * 10) / 10} g`;
}

export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
```

### `client/src/main.tsx`

```tsx title="client/src/main.tsx"
// client/src/main.tsx
import { QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ThemeProvider } from './components/theme-provider';
import { Toaster } from './components/ui/sonner';
import { queryClient } from './lib/queryClient';
import { registerServiceWorker } from './lib/registerSW';
import './styles/globals.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Router is outermost so the fallback UI's links work. */}
    <BrowserRouter>
      {/* Last line of defence if a provider itself throws. */}
      <ErrorBoundary>
        <ThemeProvider>
          <QueryClientProvider client={queryClient}>
            <App />
            <Toaster />
          </QueryClientProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
);

registerServiceWorker();
```

### `client/src/pages/CookMode.tsx`

```tsx title="client/src/pages/CookMode.tsx"
// client/src/pages/CookMode.tsx
/**
 * Cook mode (/meal/:id/cook?servings=N): a distraction-free, step-by-step view.
 *  - First screen: the scaled ingredients as a checklist ("Get ready").
 *  - Then one step at a time in large type, with timer buttons for any times in the step.
 *  - Previous/Next buttons, ← → keys, and a progress bar.
 *  - Keeps the screen on (Screen Wake Lock API) while open, where supported.
 * Works offline for any recipe saved on the device.
 */
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Check, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ErrorState } from '@/components/ErrorState';
import { StepTimers } from '@/components/StepTimers';
import { TimerDock } from '@/components/TimerDock';
import { UnitsToggle } from '@/components/UnitsToggle';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { isRecipeId } from '@/features/data/sanitize';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { loadMeal, toSteps } from '@/lib/loadMeal';
import { measureFor } from '@/lib/quantities';
import { queryKeys } from '@/lib/queryClient';
import { metricizeText, useUnits } from '@/lib/units';

/** Hold a screen wake lock while mounted and the page is visible. */
function useWakeLock(): 'on' | 'unsupported' | 'off' {
  const supported = typeof navigator !== 'undefined' && 'wakeLock' in navigator;
  const [state, setState] = useState<'on' | 'unsupported' | 'off'>(supported ? 'off' : 'unsupported');
  useEffect(() => {
    if (!supported) return;
    let lock: WakeLockSentinel | undefined;
    let cancelled = false;
    const acquire = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        lock = await navigator.wakeLock.request('screen');
        if (cancelled) {
          void lock.release();
          return;
        }
        setState('on');
        lock.addEventListener('release', () => setState('off'));
      } catch {
        setState('off'); // e.g. battery saver
      }
    };
    void acquire();
    // The lock is dropped when the tab is hidden; take it again on return.
    const onVisible = () => document.visibilityState === 'visible' && void acquire();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
      void lock?.release();
    };
  }, [supported]);
  return state;
}

export default function CookMode() {
  const { id = '' } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [units] = useUnits();
  const [index, setIndex] = useState(0); // 0 = ingredients, 1..n = steps
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const wake = useWakeLock();

  const query = useQuery({
    queryKey: [...queryKeys.meal(id), 'detail'],
    queryFn: ({ signal }) => loadMeal(id, signal),
    enabled: isRecipeId(id),
  });
  const meal = query.data?.meal;
  useDocumentTitle(meal ? `Cooking: ${meal.name}` : 'Cook mode');

  const steps = meal ? toSteps(meal.instructions) : [];
  const total = steps.length + 1;
  const wanted = Number(params.get('servings'));
  const servings = meal?.servings && Number.isInteger(wanted) && wanted > 0 && wanted <= 48 ? wanted : meal?.servings;
  const factor = meal?.servings && servings ? servings / meal.servings : 1;
  const exit = () => navigate(`/meal/${id}`);

  // ← / → to move between steps, Esc to leave.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(total - 1, i + 1));
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1));
      if (e.key === 'Escape' && !document.querySelector('[role="dialog"]')) navigate(`/meal/${id}`);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [total, navigate, id]);

  if (!isRecipeId(id)) return <ErrorState title="Recipe not found" message="That recipe link looks invalid." showHomeLink />;
  if (query.isPending) {
    return (
      <div className="container space-y-4 py-8" aria-busy="true">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }
  if (query.isError || !meal) {
    return (
      <div className="container py-8">
        <ErrorState title="Could not open this recipe" message={query.error?.message ?? ''} onRetry={() => void query.refetch()} showHomeLink />
      </div>
    );
  }

  const step = index > 0 ? steps[index - 1]! : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="container flex items-center gap-3 py-3">
          <Button variant="ghost" size="icon" onClick={exit} aria-label="Leave cook mode">
            <X aria-hidden="true" />
          </Button>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{meal.name}</p>
            <p className="text-xs text-muted-foreground">
              {index === 0 ? 'Get ready' : `Step ${index} of ${steps.length}`}
              {servings ? ` · ${servings} servings` : ''}
              {wake === 'on' ? ' · screen stays on' : ''}
            </p>
          </div>
          <span className="hidden text-muted-foreground sm:inline" aria-hidden="true">
            {wake === 'on' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </span>
        </div>
        <div
          className="h-1 bg-muted"
          role="progressbar"
          aria-label="Progress"
          aria-valuemin={0}
          aria-valuemax={steps.length}
          aria-valuenow={index}
          aria-valuetext={index === 0 ? 'Ingredients' : `Step ${index} of ${steps.length}`}
        >
          <div className="h-full bg-primary transition-all" style={{ width: `${(index / Math.max(1, steps.length)) * 100}%` }} />
        </div>
      </header>

      <main id="main" className="container flex-1 py-6 md:py-10" aria-live="polite">
        {index === 0 ? (
          <section aria-labelledby="ready-heading" className="mx-auto max-w-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 id="ready-heading" className="text-2xl font-bold md:text-3xl">
                Get ready
              </h1>
              <UnitsToggle />
            </div>
            <p className="text-muted-foreground">Tick off each ingredient as you set it out.</p>
            <ul className="divide-y rounded-lg border">
              {meal.ingredients.map((ing, i) => (
                <li key={`${ing.name}-${i}`}>
                  <label className="flex cursor-pointer items-center gap-3 p-3 text-lg">
                    <input
                      type="checkbox"
                      className="h-5 w-5 accent-[hsl(var(--primary))]"
                      checked={checked.has(i)}
                      onChange={() =>
                        setChecked((prev) => {
                          const next = new Set(prev);
                          if (next.has(i)) next.delete(i);
                          else next.add(i);
                          return next;
                        })
                      }
                    />
                    <span className={checked.has(i) ? 'text-muted-foreground line-through' : ''}>
                      <span className="font-medium tabular-nums">{measureFor(ing, units, factor)}</span> {ing.name}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section aria-labelledby="step-heading" className="mx-auto max-w-3xl">
            <h1 id="step-heading" className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
              Step {index} of {steps.length}
            </h1>
            <p className="text-2xl leading-relaxed md:text-3xl md:leading-relaxed">{units === 'metric' ? metricizeText(step!) : step}</p>
            <StepTimers step={step!} stepNumber={index} recipeId={meal.id} recipeName={meal.name} size="lg" />
          </section>
        )}
      </main>

      <nav aria-label="Steps" className="sticky bottom-0 border-t bg-background/95 backdrop-blur">
        <div className="container flex items-center gap-3 py-3">
          <Button variant="outline" size="lg" className="flex-1" onClick={() => setIndex((i) => i - 1)} disabled={index === 0}>
            <ArrowLeft aria-hidden="true" /> Previous
          </Button>
          {index < total - 1 ? (
            <Button size="lg" className="flex-1" onClick={() => setIndex((i) => i + 1)}>
              {index === 0 ? 'Start cooking' : 'Next'} <ArrowRight aria-hidden="true" />
            </Button>
          ) : (
            <Button size="lg" className="flex-1" asChild>
              <Link to={`/meal/${id}`}>
                <Check aria-hidden="true" /> Done
              </Link>
            </Button>
          )}
        </div>
      </nav>

      {/* Keep timers visible above the step buttons. */}
      <div className="[&>aside]:bottom-24">
        <TimerDock />
      </div>
    </div>
  );
}
```

### `client/src/pages/DataTools.tsx`

```tsx title="client/src/pages/DataTools.tsx"
// client/src/pages/DataTools.tsx
/**
 * Import & export.
 *  - Back up everything on this device to one JSON file, and restore it (merge or replace).
 *  - Export favorites (all, or one tag) as Markdown, JSON or Paprika.
 *  - Bulk-import recipes from Paprika (.paprikarecipes / .paprikarecipe), Markdown or JSON;
 *    several files at once, with a preview before anything is saved.
 * Everything runs in the browser; nothing is uploaded.
 */
import { useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, Archive, CheckCircle2, Download, FileJson, FileText, FileUp, Loader2, Upload } from 'lucide-react';
import { useId, useMemo, useRef, useState, type DragEvent } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { applyBackup, createBackup, recipesToJson } from '@/features/data/backup';
import { toMarkdown } from '@/features/data/markdown';
import { toPaprikaArchive } from '@/features/data/paprika';
import { readImportFile, type FileResult } from '@/features/data/readImportFile';
import { saveImportedRecipes } from '@/features/data/saveRecipes';
import { favoriteToMeal } from '@/features/favorites/db';
import { tagCounts } from '@/features/favorites/tags';
import { useFavorites } from '@/features/favorites/useFavorites';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { queryKeys } from '@/lib/queryClient';
import { useUnits } from '@/lib/units';
import { pluralize } from '@/lib/utils';

const selectClass =
  'h-10 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

function download(filename: string, type: string, data: string | Uint8Array) {
  const url = URL.createObjectURL(new Blob([data as BlobPart], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function DataTools() {
  useDocumentTitle('Import & export');
  const ids = { tag: useId(), file: useId() };
  const queryClient = useQueryClient();
  const [units, setUnits] = useUnits();
  const { data: favorites } = useFavorites();
  const [tag, setTag] = useState('');
  const [results, setResults] = useState<FileResult[]>([]);
  const [reading, setReading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const date = new Date().toISOString().slice(0, 10);

  const tags = useMemo(() => tagCounts(favorites ?? []), [favorites]);
  // Only complete favorites can be exported with ingredients and steps.
  const exportable = useMemo(
    () => (favorites ?? []).filter((f) => f.complete && (!tag || f.userTags?.includes(tag))),
    [favorites, tag],
  );
  const exportMeals = () => exportable.map((f) => ({ ...favoriteToMeal(f), userTags: f.userTags }));
  const suffix = tag ? `-${tag.replace(/\s+/g, '-')}` : '';

  const refreshAll = () =>
    Promise.all(
      [queryKeys.favorites, ['shoppingList'], ['mealPlan']].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
    );

  const readFiles = async (files: FileList | File[]) => {
    setReading(true);
    try {
      const list = [...files].slice(0, 50);
      setResults(await Promise.all(list.map(async (f) => readImportFile(f.name, new Uint8Array(await f.arrayBuffer())))));
    } finally {
      setReading(false);
    }
  };

  const recipeCount = results.reduce((n, r) => n + (r.kind === 'recipes' ? r.recipes.length : 0), 0);
  const backups = results.filter((r): r is Extract<FileResult, { kind: 'backup' }> => r.kind === 'backup');

  const runImport = async (mode: 'merge' | 'replace') => {
    setSaving(true);
    try {
      let added = 0;
      let duplicates = 0;
      for (const b of backups) {
        await applyBackup(b.data, mode);
        if (b.data.units) setUnits(b.data.units);
      }
      const recipes = results.flatMap((r) => (r.kind === 'recipes' ? r.recipes : []));
      if (recipes.length) ({ added, duplicates } = await saveImportedRecipes(recipes, 'imported'));
      await refreshAll();
      const restored = backups.reduce((n, b) => n + b.data.favorites.length, 0);
      toast.success('Import finished', {
        description: [
          backups.length ? `Backup restored (${pluralize(restored, 'favorite')})` : '',
          recipes.length ? `${pluralize(added, 'recipe')} added` : '',
          duplicates ? `${duplicates} already saved, skipped` : '',
        ]
          .filter(Boolean)
          .join(' · '),
      });
      setResults([]);
      if (fileInput.current) fileInput.current.value = '';
    } catch (err) {
      toast.error('Import failed', { description: err instanceof Error ? err.message : undefined });
    } finally {
      setSaving(false);
    }
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length) void readFiles(e.dataTransfer.files);
  };

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Import & export</h1>
        <p className="text-muted-foreground">Everything happens in your browser; files are never uploaded.</p>
      </div>

      <section aria-labelledby="backup-heading" className="space-y-3 rounded-lg border p-4">
        <h2 id="backup-heading" className="flex items-center gap-2 text-lg font-semibold">
          <Archive className="h-5 w-5" aria-hidden="true" /> Back up this device
        </h2>
        <p className="text-sm text-muted-foreground">
          One JSON file with your favorites (including tags and imported recipes), shopping list, meal plan and units setting.
          Restore it below on any device.
        </p>
        <Button
          onClick={async () => download(`low-carb-recipes-backup-${date}.json`, 'application/json', await createBackup(units))}
        >
          <Download aria-hidden="true" /> Download backup
        </Button>
      </section>

      <section aria-labelledby="export-heading" className="space-y-3 rounded-lg border p-4">
        <h2 id="export-heading" className="flex items-center gap-2 text-lg font-semibold">
          <Upload className="h-5 w-5" aria-hidden="true" /> Export favorites
        </h2>
        <div className="flex flex-wrap items-end gap-3">
          <div className="space-y-1">
            <label htmlFor={ids.tag} className="block text-sm font-medium">
              Which recipes
            </label>
            <select id={ids.tag} className={selectClass} value={tag} onChange={(e) => setTag(e.target.value)}>
              <option value="">All favorites</option>
              {tags.map((t) => (
                <option key={t.tag} value={t.tag}>
                  Tagged “{t.tag}” ({t.count})
                </option>
              ))}
            </select>
          </div>
          <p className="pb-2 text-sm text-muted-foreground" aria-live="polite">
            {pluralize(exportable.length, 'recipe')} · amounts in {units === 'metric' ? 'metric' : 'US'} units
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Export format">
          <Button
            variant="outline"
            disabled={!exportable.length}
            onClick={() => download(`recipes${suffix}-${date}.md`, 'text/markdown', toMarkdown(exportMeals(), units, window.location.origin))}
          >
            <FileText aria-hidden="true" /> Markdown
          </Button>
          <Button
            variant="outline"
            disabled={!exportable.length}
            onClick={() => download(`recipes${suffix}-${date}.json`, 'application/json', recipesToJson(exportable))}
          >
            <FileJson aria-hidden="true" /> JSON
          </Button>
          <Button
            variant="outline"
            disabled={!exportable.length}
            onClick={async () => {
              try {
                download(`recipes${suffix}-${date}.paprikarecipes`, 'application/zip', await toPaprikaArchive(exportMeals(), units));
              } catch {
                toast.error('This browser cannot create Paprika files.');
              }
            }}
          >
            <Archive aria-hidden="true" /> Paprika
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Paprika: open the .paprikarecipes file in Paprika Recipe Manager (File → Import). Favorites marked “Summary only” are skipped
          because their ingredients aren’t saved yet.
        </p>
      </section>

      <section aria-labelledby="import-heading" className="space-y-3 rounded-lg border p-4">
        <h2 id="import-heading" className="flex items-center gap-2 text-lg font-semibold">
          <FileUp className="h-5 w-5" aria-hidden="true" /> Import
        </h2>
        <p className="text-sm text-muted-foreground">
          A backup from this app, or recipes from Paprika (.paprikarecipes), Markdown (.md) or JSON. You can choose several files.
          Imported recipes are saved to your favorites with the tag “imported”.
        </p>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          className={`flex flex-col items-center gap-2 rounded-lg border-2 border-dashed p-6 text-center ${dragOver ? 'border-primary bg-primary/5' : ''}`}
        >
          <label htmlFor={ids.file} className="text-sm">
            Drop files here, or
          </label>
          <input
            ref={fileInput}
            id={ids.file}
            type="file"
            multiple
            accept=".json,.md,.markdown,.txt,.paprikarecipes,.paprikarecipe,application/json,text/markdown,text/plain"
            onChange={(e) => e.target.files && void readFiles(e.target.files)}
            className="max-w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-2 file:text-sm file:font-medium"
          />
        </div>

        <div aria-live="polite" className="space-y-3">
          {reading && (
            <p className="flex items-center gap-2 text-sm">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Reading files…
            </p>
          )}
          {results.length > 0 && (
            <>
              <ul className="divide-y rounded-md border text-sm">
                {results.map((r, i) => (
                  <li key={`${r.file}-${i}`} className="flex flex-wrap items-start gap-2 p-3">
                    {r.kind === 'error' ? (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="break-all font-medium">{r.file}</p>
                      {r.kind === 'error' && <p className="text-destructive">{r.message}</p>}
                      {r.kind === 'backup' && (
                        <p className="text-muted-foreground">
                          Backup: {pluralize(r.data.favorites.length, 'favorite')}, {pluralize(r.data.shoppingList.length, 'shopping-list recipe')},{' '}
                          {pluralize(r.data.mealPlan.length, 'planned meal')}
                          {r.skipped ? ` · ${r.skipped} invalid entries ignored` : ''}
                        </p>
                      )}
                      {r.kind === 'recipes' && (
                        <>
                          <p className="text-muted-foreground">
                            <Badge variant="outline" className="mr-1">
                              {r.format}
                            </Badge>
                            {pluralize(r.recipes.length, 'recipe')}
                            {r.skipped ? ` · ${r.skipped} could not be read` : ''}
                          </p>
                          <p className="line-clamp-2 text-xs text-muted-foreground">
                            {r.recipes
                              .slice(0, 8)
                              .map((x) => x.name)
                              .join(', ')}
                            {r.recipes.length > 8 ? ', …' : ''}
                          </p>
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                <Button disabled={saving || (recipeCount === 0 && backups.length === 0)} onClick={() => void runImport('merge')}>
                  {saving ? <Loader2 className="animate-spin" aria-hidden="true" /> : <FileUp aria-hidden="true" />}
                  {backups.length ? 'Import and merge' : `Import ${pluralize(recipeCount, 'recipe')}`}
                </Button>
                {backups.length > 0 && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" disabled={saving}>
                        Replace everything
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Replace everything on this device?</DialogTitle>
                        <DialogDescription>
                          Your current favorites, shopping list and meal plan are deleted and replaced by the backup. This can’t be undone;
                          download a backup first if you might need them.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <DialogClose asChild>
                          <Button variant="destructive" onClick={() => void runImport('replace')}>
                            Replace
                          </Button>
                        </DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                )}
                <Button variant="ghost" onClick={() => setResults([])} disabled={saving}>
                  Cancel
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      <p className="text-sm text-muted-foreground">
        Imported recipes appear in <Link to="/favorites?tag=imported" className="text-primary underline-offset-4 hover:underline">Favorites</Link>. They
        can be scaled, planned and added to the shopping list like any other recipe.
      </p>
    </div>
  );
}
```

### `client/src/pages/Details.tsx`

```tsx title="client/src/pages/Details.tsx"
// client/src/pages/Details.tsx
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ChefHat, Clock, ExternalLink, Expand, Users, Youtube } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AddToListButton } from '@/components/AddToListButton';
import { AddToPlanButton } from '@/components/AddToPlanButton';
import { ErrorState } from '@/components/ErrorState';
import { FavoriteButton } from '@/components/FavoriteButton';
import { ServingsStepper } from '@/components/ServingsStepper';
import { StepTimers } from '@/components/StepTimers';
import { StoreFinder } from '@/components/StoreFinder';
import { TagEditor } from '@/components/TagEditor';
import { UnitsToggle } from '@/components/UnitsToggle';
import { Badge, badgeVariants } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { updateFavoriteDetails } from '@/features/favorites/db';
import { saveRecent } from '@/features/favorites/recent';
import { isRecipeId } from '@/features/data/sanitize';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { ApiError } from '@/lib/api';
import { loadMeal, toSteps } from '@/lib/loadMeal';
import { queryKeys } from '@/lib/queryClient';
import type { Meal } from '@/lib/types';
import { measureFor } from '@/lib/quantities';
import { metricizeText, useUnits } from '@/lib/units';
import { grams, mealImage } from '@/lib/utils';

export default function Details() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [units] = useUnits();
  // Chosen servings for scaling; undefined = the recipe's own count.
  const [servings, setServings] = useState<number | undefined>(undefined);
  useEffect(() => setServings(undefined), [id]);

  const query = useQuery({
    queryKey: [...queryKeys.meal(id), 'detail'],
    queryFn: ({ signal }) => loadMeal(id, signal),
    enabled: isRecipeId(id),
  });

  const meal = query.data?.meal;
  useDocumentTitle(meal?.name);

  // Seed the plain meal cache (used by favorite toggles) and keep any saved
  // favorite's offline copy fresh with the latest details.
  useEffect(() => {
    if (meal && query.data?.source === 'network') {
      queryClient.setQueryData(queryKeys.meal(meal.id), meal);
      void updateFavoriteDetails(meal).catch(() => undefined);
      // Keep a copy so this recipe opens offline later, favorited or not.
      void saveRecent(meal)
        .then(() => queryClient.invalidateQueries({ queryKey: queryKeys.recent }))
        .catch(() => undefined);
    }
  }, [meal, query.data?.source, queryClient]);

  if (!isRecipeId(id)) {
    return <ErrorState title="Recipe not found" message="That recipe link looks invalid." showHomeLink />;
  }
  if (query.isPending) return <DetailsSkeleton />;
  if (query.isError) {
    const err = query.error;
    const notFound = err instanceof ApiError && err.status === 404;
    return (
      <ErrorState
        title={notFound ? 'Recipe not found' : 'Could not load this recipe'}
        message={
          notFound
            ? "We couldn't find that recipe. It may have been removed."
            : err instanceof ApiError && err.offline
              ? "This recipe isn't saved for offline use yet. Recipes you've opened before and your favorites work offline."
              : err.message
        }
        offline={err instanceof ApiError && err.offline}
        onRetry={notFound ? undefined : () => void query.refetch()}
        showHomeLink
      />
    );
  }

  const m = query.data.meal;
  const steps = toSteps(m.instructions);
  const targetServings = servings ?? m.servings;
  const factor = m.servings && targetServings ? targetServings / m.servings : 1;

  return (
    <article className="space-y-6" aria-labelledby="meal-title">
      <Button variant="ghost" size="sm" className="-ml-2" onClick={() => (history.length > 1 ? navigate(-1) : navigate('/'))}>
        <ArrowLeft aria-hidden="true" /> Back
      </Button>

      {query.data.source === 'local' && (
        <p role="status" className="rounded-md border border-dashed bg-muted/50 px-4 py-2 text-sm text-muted-foreground">
          An imported recipe, saved only on this device. Removing it from favorites deletes it.
        </p>
      )}
      {query.data.source !== 'network' && query.data.source !== 'local' && (
        <p role="status" className="rounded-md border border-dashed bg-muted/50 px-4 py-2 text-sm text-muted-foreground">
          {query.data.source === 'favorites'
            ? "Showing the offline copy saved in your favorites."
            : "Showing the offline copy saved when you last opened this recipe."}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <Dialog>
          <DialogTrigger asChild>
            <button
              type="button"
              className="group relative overflow-hidden rounded-lg bg-muted lg:sticky lg:top-24 lg:self-start"
              aria-label={`Enlarge photo of ${m.name}`}
            >
              <img
                src={mealImage(m.thumbnail, 'large')}
                alt={`Photo of ${m.name}`}
                width={636}
                height={393}
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-background/80 p-2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl p-2">
            <DialogTitle className="sr-only">{m.name}</DialogTitle>
            <DialogDescription className="sr-only">Full-size photo</DialogDescription>
            <img src={mealImage(m.thumbnail, 'large')} alt={`Photo of ${m.name}`} className="w-full rounded-md" />
          </DialogContent>
        </Dialog>

        <div className="space-y-6">
          <header className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {m.category && (
                <Link to={`/?c=${encodeURIComponent(m.category)}`} className={badgeVariants()} aria-label={`More ${m.category} recipes`}>
                  {m.category}
                </Link>
              )}
              {m.area && <Badge variant="outline">{m.area}</Badge>}
              {m.tags.map((t) => (
                <Badge key={t} variant="secondary">
                  #{t}
                </Badge>
              ))}
            </div>
            <h1 id="meal-title" className="text-3xl font-bold tracking-tight md:text-4xl">
              {m.name}
            </h1>
            {(m.readyInMinutes !== undefined || m.servings !== undefined) && (
              <p className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                {m.readyInMinutes !== undefined && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-4 w-4" aria-hidden="true" /> Ready in {m.readyInMinutes} min
                  </span>
                )}
                {m.servings !== undefined && (
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-4 w-4" aria-hidden="true" /> Serves {m.servings}
                  </span>
                )}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <Button asChild>
                <Link to={`/meal/${m.id}/cook${targetServings && targetServings !== m.servings ? `?servings=${targetServings}` : ''}`}>
                  <ChefHat aria-hidden="true" /> Cook mode
                </Link>
              </Button>
              <FavoriteButton meal={m} withLabel />
              <AddToPlanButton meal={m} servings={targetServings} />
              <AddToListButton meal={m} servings={targetServings} />
              <StoreFinder meal={m} factor={factor} />
              {m.youtube && (
                <Button variant="outline" asChild>
                  <a href={m.youtube} target="_blank" rel="noopener noreferrer">
                    <Youtube aria-hidden="true" /> Watch on YouTube
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              )}
              {m.source && (
                <Button variant="ghost" asChild>
                  <a href={m.source} target="_blank" rel="noopener noreferrer">
                    <ExternalLink aria-hidden="true" /> Original source
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              )}
            </div>
          </header>

          <TagEditor meal={m} />

          {m.nutrition && <NutritionPanel nutrition={m.nutrition} />}

          <Card>
            <CardHeader className="flex-row flex-wrap items-center justify-between gap-3 space-y-0">
              {/* A real h2 keeps the heading outline correct (CardTitle renders an h3). */}
              <h2 className="text-lg font-semibold leading-tight">
                Ingredients <span className="text-sm font-normal text-muted-foreground">({m.ingredients.length})</span>
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {m.servings !== undefined && targetServings !== undefined && (
                  <ServingsStepper value={targetServings} original={m.servings} onChange={setServings} />
                )}
                <UnitsToggle />
              </div>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {m.ingredients.map((ing, i) => (
                  <li key={`${ing.name}-${i}`} className="flex items-baseline justify-between gap-3 border-b border-dashed pb-2">
                    <span className="font-medium">{ing.name}</span>
                    <span className="text-right text-sm tabular-nums text-muted-foreground">{measureFor(ing, units, factor)}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <section aria-labelledby="instructions-heading" className="space-y-3">
            <h2 id="instructions-heading" className="text-xl font-semibold">
              Instructions
            </h2>
            <ol className="space-y-4">
              {steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="leading-relaxed">{units === 'metric' ? metricizeText(step) : step}</p>
                    <StepTimers step={step} stepNumber={i + 1} recipeId={m.id} recipeName={m.name} />
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <p>
            <Link to="/" className="text-sm text-primary underline-offset-4 hover:underline">
              Browse more recipes
            </Link>
          </p>
        </div>
      </div>
    </article>
  );
}

/** Per-serving macros, with net carbs first since that's what low-carb eaters track. */
function NutritionPanel({ nutrition: n }: { nutrition: NonNullable<Meal['nutrition']> }) {
  const items = [
    { label: 'Net carbs', value: grams(n.netCarbs), highlight: true },
    { label: 'Total carbs', value: grams(n.carbs) },
    { label: 'Fiber', value: grams(n.fiber) },
    { label: 'Protein', value: grams(n.protein) },
    { label: 'Fat', value: grams(n.fat) },
    { label: 'Calories', value: n.calories !== undefined ? `${Math.round(n.calories)} kcal` : '–' },
  ];
  return (
    <section aria-labelledby="nutrition-heading" className="rounded-lg border bg-card p-4">
      <h2 id="nutrition-heading" className="mb-3 text-lg font-semibold">
        Nutrition <span className="text-sm font-normal text-muted-foreground">(per serving)</span>
      </h2>
      <dl className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {items.map((item) => (
          <div
            key={item.label}
            className={item.highlight ? 'rounded-md bg-primary/10 p-2 text-center' : 'rounded-md bg-muted p-2 text-center'}
          >
            <dt className="text-xs text-muted-foreground">{item.label}</dt>
            <dd className={item.highlight ? 'text-lg font-bold text-primary' : 'text-lg font-semibold'}>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function DetailsSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-6">
      <span className="sr-only">Loading recipe…</span>
      <Skeleton className="h-9 w-20" />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <Skeleton className="aspect-[4/3] w-full rounded-lg" />
        <div className="space-y-4">
          <div className="flex gap-2">
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-5 w-16 rounded-full" />
          </div>
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-56 w-full" />
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
```

### `client/src/pages/Favorites.tsx`

```tsx title="client/src/pages/Favorites.tsx"
// client/src/pages/Favorites.tsx
/**
 * Favorites: read entirely from IndexedDB, so this page works fully offline.
 * Client-side filter (text + category) and sort; remove per card (with undo
 * toast) and "clear all" behind a confirmation dialog.
 */
import { ArrowDownUp, Heart, Trash2 } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { MealGrid, MealGridSkeleton } from '@/components/MealGrid';
import { TagManager } from '@/components/TagManager';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import type { FavoriteRecord } from '@/features/favorites/db';
import { tagCounts } from '@/features/favorites/tags';
import { useClearFavorites, useFavorites } from '@/features/favorites/useFavorites';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { buildIndex } from '@/lib/searchIndex';
import { pluralize } from '@/lib/utils';

type SortKey = 'recent' | 'oldest' | 'carbs-asc' | 'name-asc' | 'name-desc';

const sorters: Record<SortKey, (a: FavoriteRecord, b: FavoriteRecord) => number> = {
  recent: (a, b) => b.savedAt - a.savedAt,
  oldest: (a, b) => a.savedAt - b.savedAt,
  'carbs-asc': (a, b) => (a.carbs ?? Infinity) - (b.carbs ?? Infinity),
  'name-asc': (a, b) => a.name.localeCompare(b.name),
  'name-desc': (a, b) => b.name.localeCompare(a.name),
};

const selectClass =
  'h-10 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

export default function Favorites() {
  useDocumentTitle('Favorites');
  const ids = { filter: useId(), category: useId(), sort: useId() };
  const { data: favorites, isPending, isError, error, refetch } = useFavorites();
  const clearAll = useClearFavorites();

  const [text, setText] = useState('');
  // Tag filter lives in the URL (/favorites?tag=meal%20prep) so recipe pages can link to it.
  const [params, setParams] = useSearchParams();
  const tag = params.get('tag') ?? '';
  const setTag = (t: string) => setParams(t ? { tag: t } : {});
  const tags = useMemo(() => tagCounts(favorites ?? []), [favorites]);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState<SortKey>('recent');

  const categories = useMemo(
    () => Array.from(new Set((favorites ?? []).map((f) => f.category).filter(Boolean) as string[])).sort(),
    [favorites],
  );

  const index = useMemo(() => buildIndex(favorites ?? []), [favorites]);

  const visible = useMemo(() => {
    // Full-text search over name, your tags, ingredients, diet labels, cuisine and steps.
    const matches = index.search(text);
    return matches
      .filter((f) => !category || f.category === category)
      .filter((f) => !tag || f.userTags?.includes(tag))
      .sort(sorters[sort]);
  }, [index, text, category, tag, sort]);

  if (isPending) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Favorites</h1>
        <MealGridSkeleton count={4} />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        title="Could not open your favorites"
        message={`Local storage is unavailable (${error.message}). Private browsing modes can block IndexedDB.`}
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Favorites</h1>
          <p className="text-muted-foreground">
            {pluralize(favorites.length, 'saved recipe')} · stored on this device, available offline.
          </p>
        </div>

        {favorites.length > 0 && (
          <div className="flex flex-wrap gap-2">
          <Button variant="outline" asChild>
            <Link to="/data">
              <ArrowDownUp aria-hidden="true" /> Import & export
            </Link>
          </Button>
          <TagManager tags={tags} />
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Trash2 aria-hidden="true" /> Clear all
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Remove all favorites?</DialogTitle>
                <DialogDescription>
                  This deletes {pluralize(favorites.length, 'saved recipe')} from this device, including offline copies.
                  This can't be undone.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button variant="destructive" onClick={() => clearAll.mutate()}>
                    Remove all
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          </div>
        )}
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No favorites yet"
          description="Tap the heart on any recipe to save it here. Saved recipes are available even when you're offline."
        >
          <Button asChild>
            <Link to="/">Browse recipes</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/data">Import recipes</Link>
          </Button>
        </EmptyState>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]" role="group" aria-label="Filter and sort favorites">
            <div className="space-y-1">
              <label htmlFor={ids.filter} className="text-sm font-medium">
                Filter
              </label>
              <Input
                id={ids.filter}
                type="search"
                placeholder="Name, ingredient, tag or step"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label htmlFor={ids.category} className="block text-sm font-medium">
                Category
              </label>
              <select id={ids.category} className={selectClass} value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor={ids.sort} className="block text-sm font-medium">
                Sort by
              </label>
              <select id={ids.sort} className={selectClass} value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                <option value="recent">Recently saved</option>
                <option value="oldest">Oldest first</option>
                <option value="carbs-asc">Fewest carbs</option>
                <option value="name-asc">Name (A–Z)</option>
                <option value="name-desc">Name (Z–A)</option>
              </select>
            </div>
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Browse by tag">
              <Button size="sm" variant={tag ? 'outline' : 'default'} aria-pressed={!tag} onClick={() => setTag('')}>
                All tags
              </Button>
              {tags.map((t) => (
                <Button
                  key={t.tag}
                  size="sm"
                  variant={tag === t.tag ? 'default' : 'outline'}
                  aria-pressed={tag === t.tag}
                  onClick={() => setTag(tag === t.tag ? '' : t.tag)}
                >
                  {t.tag} <span className="text-xs opacity-70">{t.count}</span>
                </Button>
              ))}
            </div>
          )}

          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing {visible.length} of {favorites.length}
          </p>

          {visible.length === 0 ? (
            <EmptyState icon={Heart} title="No matches" description="No favorites match these filters.">
              <Button
                variant="outline"
                onClick={() => {
                  setText('');
                  setCategory('');
                  setTag('');
                }}
              >
                Reset filters
              </Button>
            </EmptyState>
          ) : (
            <MealGrid meals={visible} label="Saved recipes" isPartial={(m) => !(m as FavoriteRecord).complete} />
          )}
        </>
      )}
    </div>
  );
}
```

### `client/src/pages/Home.tsx`

```tsx title="client/src/pages/Home.tsx"
// client/src/pages/Home.tsx
import { useQuery } from '@tanstack/react-query';
import { SearchX, Shuffle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CategoryChips } from '@/components/CategoryChips';
import { FiltersPanel } from '@/components/FiltersPanel';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { MealGrid, MealGridSkeleton } from '@/components/MealGrid';
import { OfflineLibrary } from '@/components/OfflineLibrary';
import { Button } from '@/components/ui/button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { api, ApiError } from '@/lib/api';
import { activeFilterCount, applyFiltersToParams, filtersFromParams } from '@/lib/filters';
import { queryKeys } from '@/lib/queryClient';
import type { MealList } from '@/lib/types';
import { pluralize } from '@/lib/utils';
import { toast } from 'sonner';

/**
 * Home: category chips + results grid. The URL is the source of truth:
 *   /?q=chicken   -> search by name
 *   /?c=Seafood   -> filter by category
 *   /             -> default browse list (search with empty query)
 */
export default function Home() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const [randomLoading, setRandomLoading] = useState(false);
  const q = params.get('q')?.trim() ?? '';
  const category = q ? '' : (params.get('c') ?? '');
  // Memoised on the query string so the object is stable between renders.
  const paramString = params.toString();
  const filters = useMemo(() => filtersFromParams(new URLSearchParams(paramString)), [paramString]);

  useDocumentTitle(q ? `“${q}”` : category || undefined);

  const query = useQuery<MealList>({
    queryKey: category ? queryKeys.filter(category, filters) : queryKeys.search(q, filters),
    queryFn: ({ signal }) =>
      category ? api.filterByCategory(category, filters, signal) : api.search(q, filters, signal),
    placeholderData: (prev) => prev, // keep old results visible while switching filters
  });

  const online = useOnlineStatus();
  // The server can be unreachable even when the browser thinks it's online.
  const offlineError = query.isError && query.error instanceof ApiError && query.error.offline;

  const heading = q ? `Low-carb results for “${q}”` : category ? `Low-carb ${category.toLowerCase()}` : 'Low-carb recipes';
  const maxCarbs = query.data?.maxCarbs;

  const surpriseMe = async () => {
    setRandomLoading(true);
    try {
      const meal = await api.random();
      navigate(`/meal/${meal.id}`);
    } catch {
      toast.error('Could not fetch a random recipe', { description: 'Check your connection and try again.' });
    } finally {
      setRandomLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <section aria-labelledby="home-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 id="home-heading" className="text-2xl font-bold tracking-tight md:text-3xl">
              {heading}
            </h1>
            <p className="text-muted-foreground">
              Every recipe has {maxCarbs ? `${maxCarbs} g` : 'a small amount of'} carbs or less per serving. Search by
              name, or pick a meal type.
            </p>
          </div>
          <Button variant="outline" onClick={() => void surpriseMe()} disabled={randomLoading}>
            <Shuffle aria-hidden="true" />
            {randomLoading ? 'Finding…' : 'Surprise me'}
          </Button>
        </div>

        <CategoryChips
          selected={category}
          // Switching meal type keeps the ingredient/cuisine/time filters.
          onSelect={(c) => setParams(applyFiltersToParams(new URLSearchParams(c ? { c } : {}), filters))}
        />

        <FiltersPanel value={filters} onChange={(next) => setParams(applyFiltersToParams(params, next))} />
      </section>

      {/* Offline with cached results still showing: offer the saved recipes first. */}
      {!online && !offlineError && <OfflineLibrary query={q} />}

      <section aria-labelledby="results-heading" aria-busy={query.isFetching}>
        <h2 id="results-heading" className="sr-only">
          Results
        </h2>
        {/* Polite live region announces result counts after each search/filter. */}
        <p className="mb-3 text-sm text-muted-foreground" aria-live="polite">
          {query.isSuccess && !query.isPlaceholderData && pluralize(query.data.meals.length, 'recipe')}
        </p>

        {query.isPending ? (
          <MealGridSkeleton />
        ) : offlineError ? (
          <OfflineLibrary query={q} />
        ) : query.isError ? (
          <ErrorState
            message={query.error.message}
            offline={query.error instanceof ApiError && query.error.offline}
            onRetry={() => void query.refetch()}
          />
        ) : query.data.meals.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No recipes found"
            description={
              activeFilterCount(filters) > 0
                ? 'No low-carb recipes matched these filters. Try removing an ingredient or allowing more cook time.'
                : q
                  ? `No low-carb recipes matched “${q}”. Try a different dish or ingredient, like “salmon” or “cauliflower”.`
                  : 'Nothing here yet.'
            }
          >
            <Button variant="outline" onClick={() => setParams({})}>
              Clear search and filters
            </Button>
          </EmptyState>
        ) : (
          <div className={query.isPlaceholderData ? 'opacity-60 transition-opacity' : undefined}>
            <MealGrid meals={query.data.meals} label={heading} />
          </div>
        )}
      </section>
    </div>
  );
}
```

### `client/src/pages/MealPlan.tsx`

```tsx title="client/src/pages/MealPlan.tsx"
// client/src/pages/MealPlan.tsx
/**
 * Weekly meal planner.
 *
 * - Drag a recipe from "Your recipes" onto a day's meal slot, or drag a planned
 *   meal to another slot to move it. Every slot also has an "Add" button, and
 *   every meal a "Move" dialog, so the planner works with keyboard and touch.
 * - Each day shows the carbs one person eats (sum of per-serving net carbs).
 * - Week actions: add everything to the shopping list, download an .ics file,
 *   and per-meal "Add to Google Calendar" links.
 * - Stored in IndexedDB, so it works offline. The week is in the URL (?week=).
 */
import { useQueryClient } from '@tanstack/react-query';
import { CalendarPlus, ChevronLeft, ChevronRight, Download, ListPlus, Minus, MoveRight, Plus, X } from 'lucide-react';
import { useId, useMemo, useState, type DragEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { RECIPE_DRAG_TYPE, RecipePicker, useSavedRecipes } from '@/components/RecipePicker';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import type { MealSlot, PlanEntry } from '@/features/mealPlan/db';
import { googleCalendarUrl, toIcs } from '@/features/mealPlan/ical';
import { dailyCarbs, planToList } from '@/features/mealPlan/plan';
import { useAddToPlan, useMealPlan, useRemoveFromPlan, useUpdatePlanEntry } from '@/features/mealPlan/useMealPlan';
import { addDays, formatDay, isISODate, SLOTS, startOfWeek, toISODate, weekDays } from '@/features/mealPlan/week';
import { putManyOnList } from '@/features/shoppingList/db';
import { LIST_KEY } from '@/features/shoppingList/useShoppingList';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useUnits } from '@/lib/units';
import type { Meal } from '@/lib/types';
import { cn, grams, mealImage, pluralize } from '@/lib/utils';

const ENTRY_DRAG_TYPE = 'application/x-plan-entry-id';
const selectClass =
  'h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

function download(filename: string, type: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function MealPlan() {
  useDocumentTitle('Meal plan');
  const [params, setParams] = useSearchParams();
  const today = toISODate(new Date());
  const weekParam = params.get('week');
  const monday = startOfWeek(isISODate(weekParam) ? weekParam : today);
  const days = weekDays(monday);
  const sunday = days[6]!;

  const plan = useMealPlan(monday, sunday);
  const entries = useMemo(() => plan.data ?? [], [plan.data]);
  const totals = useMemo(() => dailyCarbs(entries), [entries]);
  const { recipes } = useSavedRecipes();
  const add = useAddToPlan();
  const update = useUpdatePlanEntry();
  const [units] = useUnits();
  const queryClient = useQueryClient();

  const goToWeek = (iso: string) => setParams(iso === startOfWeek(today) ? {} : { week: iso });
  const range = `${formatDay(monday, { day: 'numeric', month: 'short' })} – ${formatDay(sunday, { day: 'numeric', month: 'short', year: 'numeric' })}`;

  const placeRecipe = (meal: Meal, date: string, slot: MealSlot) =>
    add.mutate(
      { meal, date, slot },
      {
        onSuccess: () => toast.success(`Planned for ${formatDay(date)}`, { description: meal.name }),
        onError: () => toast.error('Could not add to the plan'),
      },
    );

  const onDrop = (e: DragEvent, date: string, slot: MealSlot) => {
    e.preventDefault();
    const entryId = e.dataTransfer.getData(ENTRY_DRAG_TYPE);
    if (entryId) {
      update.mutate({ id: entryId, date, slot });
      return;
    }
    const recipeId = e.dataTransfer.getData(RECIPE_DRAG_TYPE);
    const meal = recipes.find((r) => r.id === recipeId);
    if (meal) placeRecipe(meal, date, slot);
  };

  const addWeekToList = async () => {
    try {
      const list = planToList(entries);
      await putManyOnList(list);
      await queryClient.invalidateQueries({ queryKey: LIST_KEY });
      toast.success(`Added ${pluralize(list.length, 'recipe')} to the shopping list`, {
        description: 'Servings match the plan for this week.',
      });
    } catch {
      toast.error('Could not update the shopping list');
    }
  };

  const exportIcs = () => {
    const ics = toIcs(entries, { baseUrl: window.location.origin, units, calendarName: `Meal plan ${range}` });
    download(`meal-plan-${monday}.ics`, 'text/calendar', ics);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Meal plan</h1>
          <p className="text-muted-foreground">Drag recipes onto a day, or use “Add”. Saved on this device.</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Plan actions">
          <Button variant="outline" size="sm" onClick={() => void addWeekToList()} disabled={entries.length === 0}>
            <ListPlus aria-hidden="true" /> Add week to shopping list
          </Button>
          <Button variant="outline" size="sm" onClick={exportIcs} disabled={entries.length === 0}>
            <Download aria-hidden="true" /> Download calendar (.ics)
          </Button>
        </div>
      </div>

      <nav className="flex flex-wrap items-center gap-2" aria-label="Week">
        <Button variant="outline" size="icon" onClick={() => goToWeek(addDays(monday, -7))} aria-label="Previous week">
          <ChevronLeft aria-hidden="true" />
        </Button>
        <h2 className="min-w-[12rem] text-center font-semibold" aria-live="polite">
          {range}
        </h2>
        <Button variant="outline" size="icon" onClick={() => goToWeek(addDays(monday, 7))} aria-label="Next week">
          <ChevronRight aria-hidden="true" />
        </Button>
        {monday !== startOfWeek(today) && (
          <Button variant="ghost" size="sm" onClick={() => goToWeek(startOfWeek(today))}>
            This week
          </Button>
        )}
      </nav>

      <div className="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <aside aria-labelledby="tray-heading" className="space-y-2 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
          <h2 id="tray-heading" className="font-semibold">
            Your recipes
          </h2>
          <p className="text-xs text-muted-foreground">Favorites and recently viewed. Drag one onto a meal slot.</p>
          <RecipePicker draggable />
        </aside>

        <ol className="space-y-4" aria-label="Days of the week">
          {days.map((date) => {
            const dayEntries = entries.filter((e) => e.date === date);
            const total = totals.get(date);
            return (
              <li key={date} className={cn('rounded-lg border p-3', date === today && 'border-primary')}>
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">
                    {formatDay(date, { weekday: 'long', day: 'numeric', month: 'short' })}
                    {date === today && <Badge className="ml-2 align-middle">Today</Badge>}
                  </h3>
                  {total && (
                    <span className="text-sm text-muted-foreground" title="Per person: per-serving carbs of each planned meal, added up">
                      {total.estimated ? '≥ ' : '≈ '}
                      {grams(total.grams)} net carbs per person
                    </span>
                  )}
                </div>
                <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
                  {SLOTS.map(({ slot, label }) => (
                    <section
                      key={slot}
                      aria-label={`${label}, ${formatDay(date, { weekday: 'long', day: 'numeric', month: 'long' })}`}
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.dataTransfer.dropEffect = e.dataTransfer.types.includes(ENTRY_DRAG_TYPE) ? 'move' : 'copy';
                      }}
                      onDrop={(e) => onDrop(e, date, slot)}
                      className="min-h-[3rem] rounded-md sm:min-h-[5.5rem] border border-dashed bg-muted/30 p-2 transition-colors [&:has(:focus-visible)]:bg-muted/60"
                    >
                      <div className="mb-1 flex items-center justify-between">
                        <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</h4>
                        <AddToSlotDialog date={date} slot={slot} onPick={(meal) => placeRecipe(meal, date, slot)} />
                      </div>
                      <ul className="space-y-1.5">
                        {dayEntries
                          .filter((e) => e.slot === slot)
                          .map((entry) => (
                            <PlanEntryCard key={entry.id} entry={entry} days={days} />
                          ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function AddToSlotDialog({ date, slot, onPick }: { date: string; slot: MealSlot; onPick: (meal: Meal) => void }) {
  const [open, setOpen] = useState(false);
  const label = SLOTS.find((s) => s.slot === slot)!.label;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-7 px-2" aria-label={`Add ${label.toLowerCase()} on ${formatDay(date, { weekday: 'long', day: 'numeric', month: 'long' })}`}>
          <Plus aria-hidden="true" /> Add
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {label} · {formatDay(date, { weekday: 'long', day: 'numeric', month: 'long' })}
          </DialogTitle>
          <DialogDescription>Pick one of your saved recipes.</DialogDescription>
        </DialogHeader>
        <RecipePicker
          onPick={(meal) => {
            onPick(meal);
            setOpen(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

function PlanEntryCard({ entry, days }: { entry: PlanEntry; days: string[] }) {
  const update = useUpdatePlanEntry();
  const remove = useRemoveFromPlan();
  const [units] = useUnits();
  const carbs = entry.netCarbs ?? entry.carbs;

  return (
    <li
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData(ENTRY_DRAG_TYPE, entry.id);
        e.dataTransfer.effectAllowed = 'move';
      }}
      className="cursor-grab rounded-md border bg-card p-2 text-sm shadow-sm active:cursor-grabbing"
    >
      <div className="flex items-start gap-2">
        <img src={mealImage(entry.thumbnail, 'small')} alt="" className="h-9 w-12 shrink-0 rounded object-cover" loading="lazy" />
        <Link to={`/meal/${entry.recipeId}`} className="line-clamp-2 min-w-0 flex-1 font-medium hover:underline">
          {entry.name}
        </Link>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 shrink-0"
          onClick={() =>
            remove.mutate(entry.id, {
              onSuccess: () => toast(`Removed ${entry.name} from the plan`),
            })
          }
          aria-label={`Remove ${entry.name} from the plan`}
        >
          <X aria-hidden="true" />
        </Button>
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-1">
        <div className="flex items-center" role="group" aria-label={`Servings of ${entry.name}`}>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => update.mutate({ id: entry.id, servings: entry.servings - 1 })}
            disabled={entry.servings <= 1}
            aria-label="Fewer servings"
          >
            <Minus aria-hidden="true" />
          </Button>
          <span className="w-6 text-center text-xs tabular-nums" aria-live="polite" aria-label={`${entry.servings} servings`}>
            {entry.servings}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => update.mutate({ id: entry.id, servings: entry.servings + 1 })}
            disabled={entry.servings >= 48}
            aria-label="More servings"
          >
            <Plus aria-hidden="true" />
          </Button>
        </div>
        {carbs !== undefined && (
          <Badge variant="outline" className="text-[10px]">
            {grams(carbs)} {entry.netCarbs !== undefined ? 'net' : 'carbs'}
          </Badge>
        )}
        <span className="ml-auto flex">
          <MoveDialog entry={entry} days={days} />
          <Button variant="ghost" size="icon" className="h-6 w-6" asChild>
            <a
              href={googleCalendarUrl(entry, { baseUrl: window.location.origin, units })}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Add ${entry.name} to Google Calendar (opens in a new tab)`}
              title="Add to Google Calendar"
            >
              <CalendarPlus aria-hidden="true" />
            </a>
          </Button>
        </span>
      </div>
    </li>
  );
}

/** Keyboard/touch alternative to dragging: pick a new day and meal. */
function MoveDialog({ entry, days }: { entry: PlanEntry; days: string[] }) {
  const ids = { date: useId(), slot: useId() };
  const update = useUpdatePlanEntry();
  const [date, setDate] = useState(entry.date);
  const [slot, setSlot] = useState<MealSlot>(entry.slot);
  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) {
          setDate(entry.date);
          setSlot(entry.slot);
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-6 w-6" aria-label={`Move ${entry.name}`} title="Move">
          <MoveRight aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Move {entry.name}</DialogTitle>
          <DialogDescription>Choose a new day and meal.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor={ids.date} className="text-sm font-medium">
              Day
            </label>
            <Input id={ids.date} type="date" value={date} onChange={(e) => setDate(e.target.value)} list={`${ids.date}-week`} />
            <datalist id={`${ids.date}-week`}>
              {days.map((d) => (
                <option key={d} value={d} />
              ))}
            </datalist>
          </div>
          <div className="space-y-1">
            <label htmlFor={ids.slot} className="text-sm font-medium">
              Meal
            </label>
            <select id={ids.slot} className={selectClass} value={slot} onChange={(e) => setSlot(e.target.value as MealSlot)}>
              {SLOTS.map((s) => (
                <option key={s.slot} value={s.slot}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button disabled={!isISODate(date)} onClick={() => update.mutate({ id: entry.id, date, slot })}>
              Move
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

### `client/src/pages/NotFound.tsx`

```tsx title="client/src/pages/NotFound.tsx"
// client/src/pages/NotFound.tsx
import { ErrorState } from '@/components/ErrorState';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found');
  return <ErrorState title="Page not found" message="We couldn't find that page." showHomeLink />;
}
```

### `client/src/pages/ShoppingList.tsx`

```tsx title="client/src/pages/ShoppingList.tsx"
// client/src/pages/ShoppingList.tsx
/**
 * Shopping list: recipes you added (each with its own servings), their
 * ingredients combined into one list with "got it" checkboxes, and export to
 * CSV, JSON, print or clipboard. Stored in IndexedDB, so it works offline.
 */
import { ClipboardCopy, FileJson, FileSpreadsheet, Printer, ShoppingCart, Trash2, X } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { ServingsStepper } from '@/components/ServingsStepper';
import { UnitsToggle } from '@/components/UnitsToggle';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { aggregateList, toCsv, toJson, toText } from '@/features/shoppingList/aggregate';
import {
  useCheckedItems,
  useClearList,
  useRemoveFromList,
  useSetListServings,
  useShoppingList,
} from '@/features/shoppingList/useShoppingList';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useUnits } from '@/lib/units';
import { mealImage, pluralize } from '@/lib/utils';

/** Save text as a file via a temporary object URL. */
function download(filename: string, type: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function ShoppingList() {
  useDocumentTitle('Shopping list');
  const [units] = useUnits();
  const list = useShoppingList();
  const remove = useRemoveFromList();
  const setServings = useSetListServings();
  const clearList = useClearList();
  const { checked, toggle, clear: clearChecked } = useCheckedItems();

  const recipes = useMemo(() => list.data ?? [], [list.data]);
  const items = useMemo(() => aggregateList(recipes, units), [recipes, units]);
  const toBuy = items.filter((i) => !checked.has(i.key));
  const got = items.filter((i) => checked.has(i.key));
  const date = new Date().toISOString().slice(0, 10);

  if (list.isPending) {
    return (
      <div className="space-y-4" aria-busy="true">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Shopping list</h1>
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }
  if (list.isError) {
    return <ErrorState title="Could not open your shopping list" message={list.error.message} onRetry={() => void list.refetch()} />;
  }

  if (recipes.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Shopping list</h1>
        <EmptyState
          icon={ShoppingCart}
          title="Your shopping list is empty"
          description="Open a recipe and choose “Add to shopping list”. Ingredients from several recipes are combined here."
        >
          <Button asChild>
            <Link to="/">Browse recipes</Link>
          </Button>
        </EmptyState>
      </div>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(toText(items, checked));
      toast.success('Shopping list copied');
    } catch {
      toast.error('Could not copy the list');
    }
  };

  const renderItem = (item: (typeof items)[number]) => {
    const id = `item-${item.key.replace(/[^a-z0-9]+/g, '-')}`;
    const done = checked.has(item.key);
    return (
      <li key={item.key} className="flex items-start gap-3 py-2">
        <input
          id={id}
          type="checkbox"
          checked={done}
          onChange={() => toggle(item.key)}
          className="mt-1 h-4 w-4 shrink-0 accent-[hsl(var(--primary))]"
        />
        <label htmlFor={id} className="flex-1 cursor-pointer">
          <span className={done ? 'text-muted-foreground line-through' : 'font-medium'}>{item.name}</span>
          {item.amount && <span className="ml-2 text-sm tabular-nums text-muted-foreground">{item.amount}</span>}
          {item.recipes.length > 1 && (
            <span className="block text-xs text-muted-foreground">For {item.recipes.join(', ')}</span>
          )}
        </label>
      </li>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Shopping list</h1>
          <p className="text-muted-foreground">
            {pluralize(items.length, 'ingredient')} from {pluralize(recipes.length, 'recipe')} · saved on this device.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden" role="group" aria-label="Export shopping list">
          <Button variant="outline" size="sm" onClick={() => void copy()}>
            <ClipboardCopy aria-hidden="true" /> Copy
          </Button>
          <Button variant="outline" size="sm" onClick={() => download(`shopping-list-${date}.csv`, 'text/csv', toCsv(items, checked))}>
            <FileSpreadsheet aria-hidden="true" /> CSV
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => download(`shopping-list-${date}.json`, 'application/json', toJson(items, checked, recipes, units))}
          >
            <FileJson aria-hidden="true" /> JSON
          </Button>
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer aria-hidden="true" /> Print
          </Button>
        </div>
      </div>

      <section aria-labelledby="list-recipes" className="space-y-2 print:hidden">
        <h2 id="list-recipes" className="text-lg font-semibold">
          Recipes
        </h2>
        <ul className="divide-y rounded-lg border">
          {recipes.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-3 p-3">
              <img src={mealImage(r.thumbnail, 'small')} alt="" className="h-12 w-16 rounded object-cover" loading="lazy" />
              <Link to={`/meal/${r.id}`} className="min-w-0 flex-1 font-medium hover:underline">
                {r.name}
              </Link>
              {r.baseServings ? (
                <ServingsStepper
                  value={r.servings}
                  original={r.baseServings}
                  onChange={(servings) => setServings.mutate({ id: r.id, servings })}
                />
              ) : null}
              <Button variant="ghost" size="icon" onClick={() => remove.mutate(r.id)} aria-label={`Remove ${r.name} from the list`}>
                <X aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="list-items" className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="list-items" className="text-lg font-semibold">
            To buy <span className="text-sm font-normal text-muted-foreground">({toBuy.length})</span>
          </h2>
          <UnitsToggle className="print:hidden" />
        </div>
        {toBuy.length === 0 ? (
          <p className="text-sm text-muted-foreground">You’ve got everything. 🎉</p>
        ) : (
          <ul className="divide-y rounded-lg border px-3">{toBuy.map(renderItem)}</ul>
        )}
      </section>

      {got.length > 0 && (
        <section aria-labelledby="list-got" className="space-y-2 print:hidden">
          <div className="flex items-center justify-between gap-3">
            <h2 id="list-got" className="text-lg font-semibold">
              Got it <span className="text-sm font-normal text-muted-foreground">({got.length})</span>
            </h2>
            <Button variant="ghost" size="sm" onClick={clearChecked}>
              Uncheck all
            </Button>
          </div>
          <ul className="divide-y rounded-lg border px-3">{got.map(renderItem)}</ul>
        </section>
      )}

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" className="print:hidden">
            <Trash2 aria-hidden="true" /> Clear list
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Clear the shopping list?</DialogTitle>
            <DialogDescription>This removes all {pluralize(recipes.length, 'recipe')} from the list on this device.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button
                variant="destructive"
                onClick={() => {
                  clearList.mutate();
                  clearChecked();
                }}
              >
                Clear list
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
```

### `client/src/styles/globals.css`

```css title="client/src/styles/globals.css"
/* client/src/styles/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* shadcn/ui design tokens (HSL triplets consumed by tailwind.config.cjs). */
@layer base {
  :root {
    --background: 40 20% 98%;
    --foreground: 24 10% 10%;
    --card: 0 0% 100%;
    --card-foreground: 24 10% 10%;
    --popover: 0 0% 100%;
    --popover-foreground: 24 10% 10%;
    --primary: 21 90% 44%;
    --primary-foreground: 0 0% 100%;
    --secondary: 30 15% 93%;
    --secondary-foreground: 24 10% 10%;
    --muted: 30 15% 93%;
    --muted-foreground: 25 6% 38%;
    --accent: 30 40% 92%;
    --accent-foreground: 24 10% 10%;
    --destructive: 0 72% 45%;
    --destructive-foreground: 0 0% 100%;
    --border: 30 12% 88%;
    --input: 30 12% 82%;
    --ring: 21 90% 44%;
    --radius: 0.75rem;
  }

  .dark {
    --background: 24 10% 6%;
    --foreground: 40 20% 96%;
    --card: 24 9% 10%;
    --card-foreground: 40 20% 96%;
    --popover: 24 9% 10%;
    --popover-foreground: 40 20% 96%;
    --primary: 24 95% 58%;
    --primary-foreground: 24 10% 8%;
    --secondary: 24 7% 17%;
    --secondary-foreground: 40 20% 96%;
    --muted: 24 7% 17%;
    --muted-foreground: 30 8% 68%;
    --accent: 24 7% 20%;
    --accent-foreground: 40 20% 96%;
    --destructive: 0 70% 55%;
    --destructive-foreground: 0 0% 100%;
    --border: 24 7% 20%;
    --input: 24 7% 26%;
    --ring: 24 95% 58%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  html {
    -webkit-tap-highlight-color: transparent;
  }
  body {
    @apply min-h-screen bg-background text-foreground antialiased;
    font-feature-settings: 'rlig' 1, 'calt' 1;
  }
  /* Visible, consistent focus ring for keyboard users on every focusable element. */
  :focus-visible {
    @apply outline-none ring-2 ring-ring ring-offset-2 ring-offset-background;
  }
  /* The <main> landmark receives programmatic focus from the skip link; no ring needed. */
  main:focus {
    outline: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### `client/src/sw.js`

```js title="client/src/sw.js"
// client/src/sw.js
 
/**
 * Low-Carb Recipes PWA service worker — hand-written, no Workbox.
 *
 * Build: vite.config.ts (serviceWorkerPlugin) injects a content-hash VERSION
 * and the PRECACHE_URLS list of built files into the two placeholders below,
 * then emits this file as /sw.js. It is not used in `vite dev`.
 *
 * Caches
 *   precache-<version>  app shell + hashed JS/CSS + /public files. Replaced on
 *                       every deploy; old versions are deleted on activate.
 *   api-v2              /api/* JSON responses (runtime, bounded).
 *   images-v2           recipe images (runtime, bounded).
 *   Bump the suffix if a response format changes incompatibly (v2 = the
 *   switch from TheMealDB to Spoonacular, so v1 caches are dropped).
 *
 * Strategies (see README "Caching strategies" to change them)
 *   navigations                      network-first -> cached app shell -> offline.html
 *   /api/categories, /api/filter     stale-while-revalidate
 *   /api/meal/:id, /api/search       network-first (timeout) -> cache -> offline JSON
 *   /api/random, /api/health         network-only
 *   images                           stale-while-revalidate -> SVG placeholder
 *   other same-origin GETs           cache-first (precached, hashed assets)
 */

const VERSION = '__SW_VERSION__';
const PRECACHE = `precache-${VERSION}`;
const API_CACHE = 'api-v2';
const IMAGE_CACHE = 'images-v2';
const CURRENT_CACHES = [PRECACHE, API_CACHE, IMAGE_CACHE];

/** Injected at build time. */
const PRECACHE_URLS = self.__PRECACHE_MANIFEST__;

const APP_SHELL = '/index.html';
const OFFLINE_PAGE = '/offline.html';

const MAX_API_ENTRIES = 150;
/** Spoonacular images are opaque (no CORS) and count heavily against quota; keep this modest. */
const MAX_IMAGE_ENTRIES = 80;
/** After this long, network-first falls back to a cached copy if one exists. */
const NETWORK_TIMEOUT_MS = 4000;

// ---------------------------------------------------------------------------
// Lifecycle
// ---------------------------------------------------------------------------

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(PRECACHE);
      // cache: 'reload' bypasses the HTTP cache so we never precache stale files.
      await cache.addAll(PRECACHE_URLS.map((url) => new Request(url, { cache: 'reload' })));
      // No skipWaiting() here: the page asks the user before activating an
      // update (see registerSW.ts). The very first install activates at once
      // anyway because no previous worker is waiting.
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => !CURRENT_CACHES.includes(n)).map((n) => caches.delete(n)));
      // Control already-open pages immediately (first install).
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

/**
 * Tapping a "timer finished" notification focuses an open app window (and
 * shows the recipe), or opens one. Only same-origin paths are followed.
 */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const raw = event.notification.data && event.notification.data.url;
  const path = typeof raw === 'string' && raw.startsWith('/') && !raw.startsWith('//') ? raw : '/';
  const url = new URL(path, self.location.origin).href;
  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      const existing = windows.find((w) => new URL(w.url).origin === self.location.origin);
      if (existing) {
        await existing.focus();
        if ('navigate' in existing && existing.url !== url) await existing.navigate(url).catch(() => undefined);
        return;
      }
      await self.clients.openWindow(url);
    })(),
  );
});

// ---------------------------------------------------------------------------
// Routing
// ---------------------------------------------------------------------------

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return; // let non-GETs go straight to the network

  const url = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(request));
    return;
  }

  // Match on path (not origin) so a cross-origin VITE_API_BASE works too.
  if (url.pathname.startsWith('/api/')) {
    if (url.pathname.startsWith('/api/categories') || url.pathname.startsWith('/api/filter')) {
      event.respondWith(staleWhileRevalidate(event, API_CACHE, MAX_API_ENTRIES, offlineJson));
    } else if (url.pathname.startsWith('/api/meal/') || url.pathname.startsWith('/api/search')) {
      event.respondWith(networkFirst(event, API_CACHE, MAX_API_ENTRIES));
    }
    // /api/random, /api/health and anything else: network-only (default).
    return;
  }

  if (request.destination === 'image') {
    event.respondWith(staleWhileRevalidate(event, IMAGE_CACHE, MAX_IMAGE_ENTRIES, placeholderImage));
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(cacheFirst(request));
  }
});

// ---------------------------------------------------------------------------
// Strategies
// ---------------------------------------------------------------------------

/**
 * Navigations: try the network (fresh HTML after deploys); offline, serve the
 * precached SPA shell so the app — including IndexedDB favorites — still
 * boots. Only if the shell is missing do we show offline.html.
 */
async function handleNavigation(request) {
  try {
    return await fetchWithTimeout(request, NETWORK_TIMEOUT_MS);
  } catch {
    const cache = await caches.open(PRECACHE);
    return (
      (await cache.match(APP_SHELL, { ignoreVary: true })) ||
      (await cache.match(OFFLINE_PAGE, { ignoreVary: true })) ||
      new Response('You are offline.', { status: 503, headers: { 'Content-Type': 'text/plain' } })
    );
  }
}

/**
 * Network-first with a timeout race:
 *  - network answers in time   -> use it, update the cache
 *  - network slow (timeout)    -> serve cache if present; network keeps going
 *                                 in the background and refreshes the cache
 *  - network fails             -> serve cache, else an offline JSON error
 * Error responses (4xx/5xx) are returned but never cached.
 */
async function networkFirst(event, cacheName, maxEntries) {
  const { request } = event;
  const cache = await caches.open(cacheName);

  const network = fetch(request).then((response) => {
    if (response.ok) {
      event.waitUntil(cache.put(request, response.clone()).then(() => trimCache(cacheName, maxEntries)));
    }
    return response;
  });
  // Keep the SW alive until the background update settles.
  event.waitUntil(network.catch(() => undefined));

  const timeout = new Promise((resolve) => setTimeout(resolve, NETWORK_TIMEOUT_MS, 'timeout'));

  try {
    const winner = await Promise.race([network, timeout]);
    if (winner !== 'timeout') return winner;
    const cached = await cache.match(request);
    if (cached) {
      notifyClients({ type: 'SERVED_FROM_CACHE', url: request.url });
      return cached;
    }
    return await network; // nothing cached: keep waiting for the network
  } catch {
    const cached = await cache.match(request);
    if (cached) {
      notifyClients({ type: 'SERVED_FROM_CACHE', url: request.url });
      return cached;
    }
    return offlineJson();
  }
}

/**
 * Stale-while-revalidate: answer from cache instantly when possible and
 * refresh the cache in the background; otherwise wait for the network.
 */
async function staleWhileRevalidate(event, cacheName, maxEntries, fallback) {
  const { request } = event;
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  const network = fetch(request)
    .then(async (response) => {
      // Opaque (no-cors) responses are cached too: Spoonacular's image host
      // sends no CORS headers. Browsers pad their size in quota accounting,
      // hence the small MAX_IMAGE_ENTRIES.
      if (response.ok || response.type === 'opaque') {
        await cache.put(request, response.clone());
        await trimCache(cacheName, maxEntries);
      }
      return response;
    })
    .catch(() => undefined);

  if (cached) {
    event.waitUntil(network);
    return cached;
  }
  return (await network) || fallback();
}

/**
 * Precached hashed assets never change, so cache-first is safe.
 * ignoreVary: servers often send `Vary: Origin`, and <script type="module"> /
 * <link crossorigin> requests carry an Origin header that our install-time
 * precache requests did not — without this, those lookups would miss offline.
 */
async function cacheFirst(request) {
  const cached = await caches.match(request, { ignoreVary: true });
  if (cached) return cached;
  try {
    return await fetch(request);
  } catch {
    return new Response('', { status: 504, statusText: 'Offline' });
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function fetchWithTimeout(request, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(request, { signal: controller.signal }).finally(() => clearTimeout(timer));
}

/** Cache keys come back in insertion order, so deleting from the front is FIFO. */
async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  const excess = keys.length - maxEntries;
  for (let i = 0; i < excess; i++) await cache.delete(keys[i]);
}

/** Same shape as the server's error JSON, plus `offline` for the client's ApiError. */
function offlineJson() {
  return new Response(JSON.stringify({ error: "You're offline and this content isn't cached yet.", offline: true }), {
    status: 503,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

function placeholderImage() {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="Image unavailable offline">' +
    '<rect width="400" height="300" fill="#e7e5e4"/>' +
    '<text x="200" y="158" font-family="system-ui,sans-serif" font-size="18" fill="#78716c" text-anchor="middle">Image unavailable offline</text>' +
    '</svg>';
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'no-store' } });
}

async function notifyClients(message) {
  const clients = await self.clients.matchAll({ type: 'window' });
  for (const client of clients) client.postMessage(message);
}
```

### `client/src/vite-env.d.ts`

```ts title="client/src/vite-env.d.ts"
/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional absolute API origin; empty means same-origin `/api`. */
  readonly VITE_API_BASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

### `client/tailwind.config.cjs`

```js title="client/tailwind.config.cjs"
// client/tailwind.config.cjs
/** shadcn/ui-compatible Tailwind config (colors come from CSS variables in globals.css). */
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
```

### `client/tsconfig.json`

```json title="client/tsconfig.json"
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "isolatedModules": true,
    "resolveJsonModule": true,
    "skipLibCheck": true,
    "noEmit": true,
    "types": ["vite/client", "node"],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src", "vite.config.ts"]
}
```

### `client/vercel.json`

```json title="client/vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    { "source": "/api/:path*", "destination": "https://YOUR-RENDER-SERVICE.onrender.com/api/:path*" },
    { "source": "/((?!api/).*)", "destination": "/index.html" }
  ],
  "headers": [
    { "source": "/sw.js", "headers": [{ "key": "Cache-Control", "value": "no-cache" }] },
    { "source": "/manifest.webmanifest", "headers": [{ "key": "Cache-Control", "value": "no-cache" }] },
    { "source": "/assets/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] }
  ]
}
```

### `client/vite.config.ts`

```ts title="client/vite.config.ts"
// client/vite.config.ts
import react from '@vitejs/plugin-react';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';

const root = path.dirname(fileURLToPath(import.meta.url));

/** Recursively list files in a directory, returned as URL paths ("/icons/x.png"). */
function listFiles(dir: string, base = ''): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const rel = `${base}/${entry.name}`;
    return entry.isDirectory() ? listFiles(path.join(dir, entry.name), rel) : [rel];
  });
}

/**
 * Hand-rolled service worker build step (no Workbox).
 *
 * At build time we know every hashed asset Vite emitted. This plugin:
 *  1. collects bundle files + everything in /public into a precache list,
 *  2. derives a VERSION from the content of those files (so any change to the
 *     app produces a new SW, which triggers install/activate + old-cache cleanup),
 *  3. injects both into src/sw.js and emits it as /sw.js at the site root
 *     (root scope lets it control every route).
 */
function serviceWorkerPlugin(): Plugin {
  const swSource = path.join(root, 'src/sw.js');
  const publicDir = path.join(root, 'public');
  // Deploy-only files that should never be precached.
  const excluded = new Set(['/_redirects', '/_headers', '/sw.js', '/robots.txt']);

  return {
    name: 'recipes-pwa:service-worker',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const hash = crypto.createHash('sha256');
      const bundleFiles: string[] = [];

      for (const [fileName, output] of Object.entries(bundle)) {
        if (fileName.endsWith('.map')) continue;
        bundleFiles.push(`/${fileName}`);
        hash.update(fileName);
        hash.update(output.type === 'chunk' ? output.code : output.source);
      }

      const publicFiles = listFiles(publicDir).filter((f) => !excluded.has(f));
      for (const file of publicFiles) hash.update(fs.readFileSync(path.join(publicDir, file)));

      const swTemplate = fs.readFileSync(swSource, 'utf8');
      hash.update(swTemplate);

      const precache = Array.from(new Set(['/index.html', ...bundleFiles, ...publicFiles])).sort();
      const version = hash.digest('hex').slice(0, 12);

      if (!swTemplate.includes('self.__PRECACHE_MANIFEST__') || !swTemplate.includes('__SW_VERSION__')) {
        this.error('src/sw.js is missing its __SW_VERSION__ / self.__PRECACHE_MANIFEST__ placeholders');
      }
      const code = swTemplate
        .replace(/self\.__PRECACHE_MANIFEST__/g, JSON.stringify(precache, null, 2))
        .replace(/__SW_VERSION__/g, version);

      this.emitFile({ type: 'asset', fileName: 'sw.js', source: code });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, '');
  const apiTarget = env.VITE_API_PROXY_TARGET || 'http://localhost:5174';

  // Dev and preview both proxy /api/* to Express, so the browser only ever
  // sees same-origin /api calls and never TheMealDB or the key.
  const proxy = {
    '/api': { target: apiTarget, changeOrigin: true },
  };

  return {
    plugins: [react(), serviceWorkerPlugin()],
    resolve: {
      alias: { '@': path.resolve(root, 'src') },
    },
    server: { port: 5173, proxy },
    preview: { port: 4173, proxy },
    build: {
      sourcemap: true,
      target: 'es2020',
    },
  };
});
```

### `.dockerignore`

```text title=".dockerignore"
# Keep secrets, build output and local tooling out of the build context.
**/.env
**/.env.*
!**/.env.example
**/node_modules
**/dist
**/coverage
.git
.github
.claude
*.log
**/.DS_Store
PROJECT.md
```

### `.github/workflows/ci.yml`

```text title=".github/workflows/ci.yml"
# .github/workflows/ci.yml — lint, typecheck, unit tests and builds on every push and pull request.
name: CI

on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  check:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node: [20, 22]
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node }}
          cache: npm
          cache-dependency-path: |
            package-lock.json
            server/package-lock.json
            client/package-lock.json

      - name: Install
        run: |
          npm ci
          npm --prefix server ci
          npm --prefix client ci

      - name: Lint
        run: npm run lint

      - name: Typecheck
        run: npm run typecheck

      - name: Unit tests
        run: npm test

      - name: Build
        run: npm run build
        # No secrets needed: tests never call Spoonacular, and the build doesn't embed the key.

  docker:
    # Builds the production image and checks that it starts, serves the app and the
    # service worker, and passes its own health check. No real API key is used.
    runs-on: ubuntu-latest
    needs: check
    steps:
      - uses: actions/checkout@v4

      - name: Build image
        run: docker build -t low-carb-recipes:ci .

      - name: Smoke test
        run: |
          docker run -d --name app -p 8080:8080 -e SPOONACULAR_API_KEY=ci-dummy-key low-carb-recipes:ci
          for i in $(seq 1 30); do
            curl -fsS http://localhost:8080/api/health && break
            sleep 1
          done
          curl -fsS http://localhost:8080/api/health | grep '"ok":true'
          curl -fsS http://localhost:8080/ | grep -q '<div id="root">'
          curl -fsS -o /dev/null http://localhost:8080/sw.js
          curl -fsS -o /dev/null http://localhost:8080/meal/123   # SPA route falls back to index.html
          test "$(docker exec app id -u)" != "0"                  # not running as root
          for i in $(seq 1 30); do
            status=$(docker inspect -f '{{.State.Health.Status}}' app)
            [ "$status" = healthy ] && break
            sleep 2
          done
          docker inspect -f '{{.State.Health.Status}}' app | grep -q healthy

      - name: Logs on failure
        if: failure()
        run: docker logs app || true
```

### `.gitignore`

```text title=".gitignore"
node_modules
dist
.env
.DS_Store
```

### `Dockerfile`

```text title="Dockerfile"
# syntax=docker/dockerfile:1
#
# Low-Carb Recipes: one image that runs the Express API and serves the built PWA.
#
#   docker build -t low-carb-recipes .
#   docker run --rm -p 8080:8080 -e SPOONACULAR_API_KEY=your-key low-carb-recipes
#   open http://localhost:8080
#
# The API key is NEVER baked into the image: pass it at run time (-e, --env-file,
# or your platform's secret settings).

ARG NODE_VERSION=22

# --- 1. Build the client (React PWA) ----------------------------------------
FROM node:${NODE_VERSION}-alpine AS client-build
WORKDIR /app/client
COPY client/package.json client/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY client/ ./
# Same-origin API: the server below serves both the app and /api.
RUN npm run build

# --- 2. Build the server (TypeScript -> JavaScript) -------------------------
FROM node:${NODE_VERSION}-alpine AS server-build
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY server/tsconfig.json server/tsconfig.build.json ./
COPY server/src ./src
RUN npm run build

# --- 3. Production dependencies only ----------------------------------------
FROM node:${NODE_VERSION}-alpine AS server-deps
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund && npm cache clean --force

# --- 4. Runtime --------------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS runtime
ENV NODE_ENV=production \
    PORT=8080 \
    SERVE_CLIENT=true \
    CLIENT_DIST=/app/client/dist
WORKDIR /app/server

# Files are owned by root and read-only for the app user.
COPY --from=server-deps /app/server/node_modules ./node_modules
COPY --from=server-build /app/server/dist ./dist
COPY server/package.json ./
COPY --from=client-build /app/client/dist /app/client/dist

# Run as the unprivileged "node" user that the official image provides.
USER node
EXPOSE 8080

# Uses Node's built-in fetch, so no curl/wget is needed in the image.
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:'+(process.env.PORT||8080)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]

# Node handles SIGTERM itself (see server/src/index.ts), so `docker stop` shuts down cleanly.
CMD ["node", "dist/index.js"]
```

### `README.md`

````markdown title="README.md"
# Low-Carb Recipes PWA

An installable, offline-capable **low-carb** recipe browser built on the [Spoonacular Food API](https://spoonacular.com/food-api). Every recipe it shows has at most 20 g of carbohydrate per serving; you can change the limit. A React + Vite front end with Tailwind and shadcn/ui talks **only** to a small Express proxy, which keeps your Spoonacular API key on the server.

## Features

- **Low-carb only**: every list request is capped at `LOW_CARB_MAX_CARBS` grams of carbs per serving (default 20). Cards show carbs per serving and cooking time.
- **Search** low-carb recipes by name, **browse meal types** (Main Course, Breakfast, Salad, Soup and more) with chips, and use **Surprise me** for a random low-carb recipe.
- **Recipe details**: a per-serving nutrition panel (net carbs highlighted, plus total carbs, fiber, protein, fat and calories), servings, ready time, diet labels (for example Ketogenic or Gluten Free), ingredients, step-by-step instructions, a **Watch on YouTube** link when a matching recipe video exists (no link otherwise), a link to the original source, and a larger photo in a dialog.
- **US / Metric switch** on every recipe: ingredients switch between US measures (cups, tbsp, oz, lb, with kitchen fractions like 1 ½) and metric (ml, g, kg, l), and oven temperatures and pan sizes in the steps switch to °C and cm. The choice is remembered on the device.
- **Find a store near me**: with your permission, lists the nearest supermarkets and grocers (OpenStreetMap data) with distance, address, opening hours and directions in Google Maps, Waze or Apple Maps, plus a copyable shopping list in your chosen units. No public service reports live store stock, so the nearest supermarket is marked **Best bet** for buying everything in one trip.
- **Search filters**: narrow any search or meal type by **ingredients** the recipe must use (up to 5), **cuisine** and **max cook time**. Filters live in the URL, so filtered views can be bookmarked and shared.
- **Full-text search on the device**: Favorites (and the offline view) are searched with a small built-in index over name, your tags, ingredients, diet labels, cuisine and steps, with prefix matching ("spin" finds spinach).
- **Ingredient scaling**: a servings stepper on each recipe scales every amount. Quantities are structured data (`{ amount, unit }`), so scaling works in both US and metric.
- **Your tags**: add your own tags to any recipe ("meal prep", "kids love it"); rename or delete a tag everywhere from **Manage tags**, and browse favorites by tag.
- **Shopping list**: add recipes at the servings you want; ingredients are combined across recipes (same ingredient and unit are added up), with "got it" checkboxes and export to **CSV**, **JSON**, **print** or clipboard. Saved on the device and usable offline.
- **Meal planner** (`/plan`): a week view (Mon–Sun) with breakfast, lunch, dinner and snack slots. Drag a saved recipe onto a slot, or drag a planned meal to move it; every slot also has an **Add** button and every meal a **Move** dialog for keyboard and touch. Change servings per meal, see each day's **net carbs per person**, add the whole week to the **shopping list** (servings added up per recipe), download the week as an **.ics calendar file**, or add a single meal to **Google Calendar**. Recipe pages have **Add to meal plan**. Stored on the device and usable offline.
- **Step timers**: cooking times in each step ("simmer 10–12 minutes", "bake 1 hour and 15 minutes", "half an hour") become timer buttons. Timers run in a dock on every page, survive reloads and page changes, can be paused, extended (+1 min) or cleared, and alert you when done with a notification (after you allow it), three beeps, a vibration on phones and a message in the app.
- **Cook mode** (`/meal/:id/cook`): a full-screen, step-by-step view in large type. It starts with an ingredients checklist (scaled to your servings), shows one step at a time with its timers, supports ← → keys, and keeps the screen on while open where the browser supports it.
- **Import & export** (`/data`, linked from Favorites and the footer):
  - **Backup and restore**: one JSON file with favorites (and tags), the shopping list, the meal plan and the units setting; restore by merging or by replacing everything.
  - **Export favorites** (all, or one tag) as **Markdown**, **JSON** or **Paprika** (`.paprikarecipes`, opens in Paprika Recipe Manager).
  - **Bulk import** from Paprika (`.paprikarecipes` / `.paprikarecipe`), Markdown or JSON, several files at once, with a preview first. Ingredient lines like "1 ½ cups almond flour" become structured amounts, so imported recipes scale, convert to metric and combine on the shopping list. Imported recipes get the tag "imported" and live only on the device.
- **Favorites** stored in **IndexedDB**. You can view, add and remove them offline. Filter by text, cuisine or ingredient, filter by meal type, sort (including by fewest carbs), remove with undo, or clear all (with a confirmation dialog).
- **Offline mode**: the app opens without a connection. Every recipe you open is saved on the device automatically (the last 30), as well as your favorites. While offline, Home shows an **Available offline** list of all of them, the units switch and shopping list keep working, and the store finder shows the last store list it found.
- **PWA**: web app manifest, a hand-written service worker (no Workbox), precached app shell, runtime caching, an `offline.html` fallback, an install button and an update prompt.
- **UX**: skeleton loaders, toasts (online/offline, served from cache, saved/removed, update available), error boundaries, empty and error states, light/dark theme.
- **Accessibility**: skip link, semantic landmarks (`header`, `nav`, `main`, `footer`, `role="search"`), labelled controls, `aria-pressed` on toggles, `aria-live` result counts, visible focus rings, focus moved to `<main>` on navigation, alt text on every image, and reduced-motion support.

## Tech stack

| Layer   | Tech |
|---------|------|
| Client  | React 18, Vite 6, TypeScript, Tailwind CSS 3, shadcn/ui (Radix), TanStack Query 5, React Router 6, `idb`, sonner, lucide-react |
| Server  | Node ≥ 18.18, Express 4, TypeScript (`tsx` in dev), helmet, cors, compression, dotenv |
| PWA     | Manual service worker (`client/src/sw.js`) plus a ~40-line Vite plugin that injects the precache manifest |
| Data    | Spoonacular Food API (`recipes/complexSearch`, `recipes/{id}/information`) |

## Project tree

```
.
├── README.md
├── package.json              # root helper: runs both apps; lint, typecheck, test, ci scripts
├── eslint.config.js          # ESLint for server + client
├── Dockerfile                # one image: builds client + server, serves both on :8080
├── compose.yaml              # docker compose up --build (reads server/.env)
├── .dockerignore             # keeps .env files and build output out of the image
├── .github/workflows/ci.yml  # GitHub Actions: lint, typecheck, tests, builds
├── render.yaml               # Render blueprint for the API
├── server/
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json         # typecheck (includes tests); tsconfig.build.json excludes them
│   └── src/
│       ├── index.ts          # Express app: helmet, cors, compression, errors, optional static hosting
│       ├── config.ts         # env parsing (the only place SPOONACULAR_API_KEY is read)
│       ├── lib/httpError.ts
│       ├── lib/ttlCache.ts   # in-memory TTL cache with request de-duplication
│       ├── lib/measures.ts   # structured { amount, unit } + US → metric conversion (+ test)
│       ├── lib/videoMatch.ts # YouTube match rules (+ test)
│       ├── routes/recipes.ts # /api/* → Spoonacular proxy + low-carb filter + response mapping
│       └── routes/stores.ts  # /api/stores → nearby grocery stores (OpenStreetMap)
└── client/
    ├── index.html
    ├── vite.config.ts        # dev/preview proxy + service-worker build plugin
    ├── package.json
    ├── postcss.config.cjs
    ├── tailwind.config.cjs
    ├── components.json       # shadcn/ui config
    ├── tsconfig.json
    ├── .env.example
    ├── netlify.toml / vercel.json
    ├── scripts/generate-icons.mjs
    ├── public/
    │   ├── manifest.webmanifest
    │   ├── offline.html
    │   ├── theme-init.js
    │   ├── robots.txt
    │   └── icons/            # placeholder icons (PNG + SVG)
    └── src/
        ├── main.tsx
        ├── App.tsx
        ├── sw.js             # service worker source
        ├── vite-env.d.ts
        ├── styles/globals.css
        ├── lib/              # loadMeal.ts (recipe + offline fallbacks), api.ts, queryClient.ts, registerSW.ts, types.ts, utils.ts,
        │                     # units.ts (US/metric), quantities.ts (scaling), filters.ts, searchIndex.ts (+ tests)
        ├── hooks/            # useOnlineStatus, useDocumentTitle, useInstallPrompt
        ├── features/favorites/  # db.ts (IndexedDB), useFavorites.ts (hooks), recent.ts, tags.ts (+ test)
        ├── features/shoppingList/ # db.ts, useShoppingList.ts, aggregate.ts (combine + export, + test)
        ├── features/mealPlan/ # db.ts, useMealPlan.ts, week.ts, plan.ts, ical.ts (+ test)
        ├── features/timers/  # parseDurations.ts, timerState.ts, store.ts, alerts.ts, useNow.ts (+ test)
        ├── features/data/    # import/export: backup.ts, markdown.ts, paprika.ts, zip.ts, ingredientParser.ts,
        │                     #   sanitize.ts, saveRecipes.ts, readImportFile.ts (+ test)
        ├── pages/            # Home, Details, CookMode, Favorites, ShoppingList, MealPlan, DataTools, NotFound
        ├── components/
        │   ├── ui/           # shadcn/ui: button, card, input, badge, dialog, skeleton, sonner, switch
        │   ├── UnitsToggle.tsx   # US / Metric switch
        │   ├── StoreFinder.tsx   # "Find a store near me" dialog + shopping list
        │   ├── FiltersPanel.tsx, ServingsStepper.tsx, TagEditor.tsx, TagManager.tsx,
        │   │   AddToListButton.tsx, AddToPlanButton.tsx, RecipePicker.tsx, OfflineLibrary.tsx,
        │   │   StepTimers.tsx, TimerDock.tsx
        │   ├── layout/       # AppLayout, Header, SearchForm, NetworkStatus
        │   ├── theme-provider.tsx, theme-toggle.tsx
        │   └── MealCard, MealGrid, CategoryChips, FavoriteButton, ErrorBoundary, ErrorState, EmptyState
```

## Setup

Prerequisites: Node 18.18 or later (Node 20 or later recommended), npm, and a Spoonacular API key. The free plan works; get a key from your Spoonacular console under **Profile**.

```bash
cd server && cp .env.example .env && npm i && npm run dev
```

Open `server/.env`, set `SPOONACULAR_API_KEY=` to your key and save. Then restart the server.

```bash
cd client && npm i && npm run dev
```

Open http://localhost:5173. Vite proxies `/api/*` to the Express server on http://localhost:5174.

To run both from the repo root instead:

```bash
npm run install:all
```

```bash
npm run dev
```

### Scripts

| Where  | Script | What it does |
|--------|--------|--------------|
| server | `npm run dev` | `tsx watch` with auto-reload (restart it after editing `.env`) |
| server | `npm run build` / `npm start` | compile to `dist/` / run compiled |
| client | `npm run dev` | Vite dev server. **The service worker is not registered in dev.** |
| client | `npm run build` | type-check, then a production build that emits `dist/sw.js` |
| client | `npm run preview` | serve `dist/` on :4173, with `/api` proxied to the server |
| client | `npm run icons` | regenerate the placeholder PNG icons |
| server, client | `npm test` / `npm run test:watch` | unit tests (Vitest) |
| root   | `npm run dev` / `npm run preview` / `npm run build` | both apps together (`concurrently`) |
| root   | `npm run lint` | ESLint (TypeScript and React hooks rules) for both apps |
| root   | `npm run typecheck` / `npm test` | both apps |
| root   | `npm run ci` | lint, typecheck, tests and builds: the same as CI |

### Tests and CI

Unit tests cover the core logic, none of which calls Spoonacular:

- `server/src/lib/measures.test.ts`: unit normalisation and US → metric conversion
- `server/src/lib/videoMatch.test.ts`: YouTube match rules
- `client/src/lib/quantities.test.ts`: fractions, scaling, metric formatting, parsing old text amounts
- `client/src/lib/units.test.ts`: °F → °C and inch → cm in recipe steps
- `client/src/lib/searchIndex.test.ts` and `filters.test.ts`: on-device search and URL filters
- `client/src/features/favorites/tags.test.ts`: tag clean-up, counts and rename/merge
- `client/src/features/shoppingList/aggregate.test.ts`: combining, scaling and CSV/JSON/text export
- `client/src/features/data/data.test.ts`: ingredient-line parsing, Markdown round trip, ZIP (CRC-32, stored and deflated entries), Paprika round trip and Paprika-style archives, backup validation, unsafe image URLs, file-type detection
- `client/src/features/timers/timers.test.ts`: finding durations in steps (ranges, combined hours and minutes, fractions, words) and timer pause/resume/add/finish logic
- `client/src/features/mealPlan/mealPlan.test.ts`: week maths, daily carbs, plan → shopping list, iCalendar escaping/folding and Google Calendar links

`.github/workflows/ci.yml` runs lint, typecheck, tests and both builds on Node 20 and 22 for every push to `main` and every pull request, then builds the Docker image and smoke-tests it. It needs no secrets.

## Environment variables

### Server (`server/.env`)

| Variable | Default | Notes |
|----------|---------|-------|
| `SPOONACULAR_API_KEY` | _(empty)_ | **Required. Server-only.** Sent to Spoonacular in the `x-api-key` header and never to the browser. Without it, `/api/*` returns 503. |
| `SPOONACULAR_API_BASE` | `https://api.spoonacular.com` | Upstream base URL |
| `LOW_CARB_MAX_CARBS` | `20` | Maximum grams of carbs per serving for every recipe shown (1–200). Use for example `10` for strict keto or `50` for moderate low-carb. |
| `VIDEO_LINKS` | `true` | Look up a YouTube video for each recipe. Costs 1 extra quota point per newly opened recipe; `false` turns it off. |
| `RESULTS_PER_PAGE` | `24` | Recipes per search or category. Each result costs quota (see below). |
| `PORT` | `5174` | |
| `NODE_ENV` | `development` | In `production`, CORS is closed unless `CORS_ORIGIN` is set |
| `CORS_ORIGIN` | _(empty)_ | Comma-separated allowed origins. Only needed when the client calls the API cross-origin. |
| `UPSTREAM_TIMEOUT_MS` | `8000` | Timeout for upstream requests (returns 504 when exceeded) |
| `HTTPS_ONLY` | `false` | `true` when the app is only reached over HTTPS: adds HSTS and the CSP `upgrade-insecure-requests` rule. `render.yaml` sets it. |
| `SERVE_CLIENT` | `false` | `true` makes the server also serve `client/dist` (single-service deploy) |
| `OVERPASS_API_URLS` | `https://overpass-api.de/api/interpreter` | Store finder: comma-separated Overpass servers, tried in order. No key needed. |
| `STORE_SEARCH_RADIUS_M` | `5000` | Store finder search radius in metres (500–25000) |
| `STORE_TIMEOUT_MS` | `6000` | Timeout per store server. If every Overpass server fails, Nominatim is used. |

### Client (`client/.env`, optional)

| Variable | Default | Notes |
|----------|---------|-------|
| `VITE_API_PROXY_TARGET` | `http://localhost:5174` | Target for the dev/preview `/api` proxy |
| `VITE_API_BASE` | _(empty)_ | Absolute API origin, only if you can't use a rewrite proxy. **Never put the Spoonacular key here:** every `VITE_*` value ends up in the bundle. |

## API (proxy)

The client only calls these routes. The server calls Spoonacular and maps the responses to the small, provider-neutral types in `client/src/lib/types.ts`.

| Route | Upstream | Response | Cache-Control |
|-------|----------|----------|---------------|
| `GET /api/search?q=&ingredients=&cuisine=&maxTime=` | `recipes/complexSearch?query=&maxCarbs=` (popular recipes when `q` is empty) | `{ meals, maxCarbs }` | 15 min, SWR 1 day, plus a 30 min in-memory cache |
| `GET /api/filter?c=&ingredients=&cuisine=&maxTime=` | `complexSearch?type=&maxCarbs=`. `c` must be a known meal type. | `{ meals, maxCarbs }` | same as search |
| `GET /api/meal/:id` | `recipes/{id}/information?includeNutrition=true` | `{ meal }` with nutrition, or 404 | 1 h, SWR 1 day, plus a 6 h in-memory cache |
| `GET /api/categories` | none (fixed list of meal types) | `{ categories }` | 1 day |
| `GET /api/random` | `complexSearch?sort=random&number=1&maxCarbs=` | `{ meal }` (summary) | `no-store` |
| `GET /api/health` | none | `{ ok, configured }` | `no-store` |
| `GET /api/stores?lat=&lon=` | OpenStreetMap Overpass (`shop=supermarket/grocery/greengrocer/health_food`), falling back to Nominatim | `{ stores, radiusKm, attribution }`, nearest 10 | `private, no-store`, plus a 30 min in-memory cache per ~100 m area |

Both list routes accept optional filters: `ingredients` (comma-separated, max 5, sent as `includeIngredients`), `cuisine` (one of Spoonacular's cuisines, sent as `cuisine`) and `maxTime` (5–600 minutes, sent as `maxReadyTime`). Each filter combination is a separate cache entry and costs quota once.

Each ingredient in `/api/meal/:id` has `measure` (original text) and `quantity: { us: { amount, unit }, metric: { amount, unit } }`. Metric amounts are already in ml or g; the client scales and formats them (`client/src/lib/quantities.ts`).

The server validates input (numeric ids, length limits, a meal-type whitelist, a cuisine whitelist) and returns `400`. It maps upstream failures to generic messages:

- an invalid key (Spoonacular 401) → `502`, logged on the server as "Check SPOONACULAR_API_KEY"
- quota used up (402) → `503` "Daily recipe limit reached"
- timeouts → `504`

**Quota:** Spoonacular charges "points" per call, with a daily limit set by your plan (a new free key showed 50 per day; check your Spoonacular console). A search or category list costs about 1 point plus a small amount per result. Opening a recipe costs about 1 point, plus 1 for the YouTube lookup (`VIDEO_LINKS`). The in-memory caches and `RESULTS_PER_PAGE` keep usage down; lower `RESULTS_PER_PAGE` if you hit the limit.

**YouTube links:** Spoonacular doesn't attach videos to recipes, so when a recipe is first loaded the server calls `food/videos/search` with the title's first two key words (usually the main ingredients). A video is used only if its title shares at least two key words with the recipe title; among those, the most on-topic title wins, then the most viewed. Otherwise the recipe has no `youtube` field and the page shows no link. Matches are approximate: the video is a similar dish, not necessarily the exact recipe. The result is cached with the recipe.

**Measurements:** each ingredient carries `measure` (original), `us` and `metric`. Spoonacular's own metric values still use spoons and cups for many ingredients, so the server converts those (1 tbsp = 15 ml, 1 tsp = 5 ml, 1 cup = 240 ml, 1 oz = 28.35 g, 1 lb = 453.6 g). Favorites saved before this feature only have `measure` until you open them online again.

**Store finder:** public Overpass servers are shared and often busy; the server tries each one in `OVERPASS_API_URLS`, then falls back to Nominatim (supermarkets only, no grocers). Both are free and keyless but ask for light use, so results are cached and each client IP is limited to 30 searches per 10 minutes. For heavy production traffic, use a paid places API or host your own Overpass instance.

**Net carbs** are calculated as carbohydrates minus fiber, per serving. All nutrition values are Spoonacular's estimates.

> Recipe **images** load directly from `img.spoonacular.com`, which needs no key. That host sends no CORS headers, so the service worker caches them as opaque responses. Browsers count those as large against storage quota, so the image cache is capped at 80 entries.

## shadcn/ui

This repo already contains the generated shadcn/ui components in `client/src/components/ui/`, plus `components.json`, the CSS variables in `globals.css` and the Tailwind theme. It runs without the CLI.

To add more components, or to regenerate these on a fresh Vite + Tailwind project:

```bash
cd client
```

```bash
npx shadcn@2 init
```

Answer the prompts: TypeScript yes, style Default, base color Stone, CSS file `src/styles/globals.css`, CSS variables yes, Tailwind config `tailwind.config.cjs`, components alias `@/components`, utils alias `@/lib/utils`. The `@/*` path alias is already set in `tsconfig.json` and `vite.config.ts`.

```bash
npx shadcn@2 add button card input badge dialog skeleton sonner
```

Use `shadcn@2` because this project uses Tailwind v3 (`tailwind.config.cjs`). The latest CLI targets Tailwind v4. Re-adding a component overwrites the file. The repo's `sonner.tsx` uses the local `ThemeProvider` instead of `next-themes`, so keep that change if you regenerate it.

## PWA details

- **Manifest**: `client/public/manifest.webmanifest`. It sets `name`/`short_name` ("Low-Carb Recipes" / "Low-Carb"), `display: standalone`, theme and background colors, 192/512 icons, a maskable icon, an SVG icon and a Favorites shortcut.
- **Service worker**: `client/src/sw.js`. At build time, `serviceWorkerPlugin` in `vite.config.ts`:
  1. collects every emitted bundle file plus everything in `public/` into the precache list,
  2. hashes their contents into a `VERSION`,
  3. injects both values and emits `/sw.js`.
  Any change to the app therefore produces a new worker. Activation deletes old caches.
- **Updates**: a new worker waits. The app shows a "New version available → Reload" toast. Clicking it sends `SKIP_WAITING`, and the page reloads once on `controllerchange`.
- **Install**: Chromium shows an install icon in the header when `beforeinstallprompt` fires. Other browsers use their own menu (for example, Safari: Share → Add to Home Screen).

### Testing offline

The service worker is only registered in production builds, so use the preview server.

```bash
cd client && npm run build && npm run preview
```

1. Run the API server and open http://localhost:4173. Browse a few recipes and save some favorites.
2. In DevTools → **Application → Service Workers**, confirm `sw.js` is activated. Under **Cache Storage** you should see `precache-<hash>`, `api-v2` and `images-v2`.
3. In DevTools → **Network**, choose **Offline**, or stop both servers.
4. Reload. The app shell loads and a "You're offline" toast appears. **Favorites** lists saved recipes, and you can open, remove or re-add them. Home shows **Available offline** (favorites and recently viewed). Recipes you opened before still open, from `api-v2` or from the IndexedDB copy. Recipes you never opened show an offline error state. The store finder shows the last saved store list.
5. To see `offline.html`, clear the `precache-*` cache, then reload while offline.
6. Lighthouse → **PWA / Best practices** should report the app as installable.

> Tip: tick **Update on reload** in DevTools while you're changing `sw.js`. Otherwise you'll keep seeing the waiting worker and the update toast.

## Caching strategies

All strategies are in the `fetch` handler of `client/src/sw.js`:

| Request | Strategy | Cache |
|---------|----------|-------|
| Navigations (HTML) | **Network-first** (4 s timeout) → precached `index.html` → `offline.html` | `precache-<version>` |
| `/api/categories`, `/api/filter` | **Stale-while-revalidate** | `api-v2` (max 150 entries) |
| `/api/meal/:id`, `/api/search` | **Network-first** with a timeout race: if the network takes more than 4 s and a cached copy exists, serve the cache and refresh in the background. Otherwise use the cache, then an offline JSON 503. The page gets a `SERVED_FROM_CACHE` message and shows a toast. | `api-v2` |
| `/api/random`, `/api/health` | Network-only | none |
| Images | **Stale-while-revalidate**, with an SVG placeholder when uncached and offline | `images-v2` (max 80 entries) |
| Other same-origin GETs (JS, CSS, icons) | **Cache-first** from the precache, with `ignoreVary` because servers often send `Vary: Origin` | `precache-<version>` |

The client fetches `/api/*` with `cache: 'no-cache'`. The browser revalidates with the server instead of reusing its own HTTP cache, so offline copies come only from the service worker.

**How to change them:**

- **Switch a route's strategy**: edit the `if` branches in the `fetch` listener and pick `networkFirst`, `staleWhileRevalidate` or `cacheFirst`.
- **Tune limits**: `NETWORK_TIMEOUT_MS`, `MAX_API_ENTRIES` and `MAX_IMAGE_ENTRIES` are at the top of `sw.js`.
- **Invalidate runtime caches**: bump `api-v2` or `images-v2`. Caches not listed in `CURRENT_CACHES` are deleted on activate.
- **Server side**: change the `setCacheHeaders(...)` calls and the `TtlCache` lifetimes in `server/src/routes/recipes.ts`.
- **Client memory cache**: `staleTime`/`gcTime` in `client/src/lib/queryClient.ts`.

## Favorites (IndexedDB)

`client/src/features/favorites/db.ts` opens the `recipes-pwa` database (v5) with a `favorites` store keyed by Spoonacular recipe `id`. The store has `by-savedAt` and `by-name` indexes. It exports:

- `saveFavorite(meal)`: upsert. If a full recipe (with nutrition) is already stored, saving a summary doesn't overwrite its details.
- `removeFavorite(id)`, `getFavorite(id)`, `getAllFavorites()` (newest first), `clearFavorites()`
- `updateFavoriteDetails(meal)` and `favoriteToMeal(record)`
- `setFavoriteTags(meal, tags)` (saves the recipe as a favorite if needed), `renameTag(from, to)` and `deleteTag(tag)`; tags are stored as `userTags` on each favorite

v5 adds a `mealPlan` store (keyed by entry `id`, indexed `by-date`). Each entry holds a local date (`YYYY-MM-DD`), a slot, the servings, the recipe's carbs per serving and a copy of its ingredients, so the plan, the carb totals and the exports work offline.

### Import & export details

Code: `client/src/features/data/` and `client/src/pages/DataTools.tsx`. Everything runs in the browser; files are never uploaded.

- **Formats**: backup / recipes JSON (`{ "app": "low-carb-recipes", "kind": "backup" | "recipes", "version": 1, … }`, also a bare array of recipes); Markdown (each recipe starts with `# Name`; `## Ingredients` and `## Instructions` / `Directions` / `Method` / `Steps` sections; optional `Serves 4`, `Ready in 20 min`, `Tags:` and `Source:` lines); Paprika (a ZIP of gzipped JSON files, read and written with the browser's `CompressionStream` / `DecompressionStream` and a small ZIP reader/writer in `zip.ts`).
- **Untrusted input**: files are limited to 25 MB and 2,000 recipes; every field is type-checked and length-limited, unknown fields are dropped, and pictures must be `https:` URLs or image `data:` URLs (`sanitize.ts`).
- **Ids**: recipes from other apps get a `local-<uuid>` id and open from the device without calling the server. Recipes exported from this app keep their Spoonacular id. Duplicates (same id, or an imported recipe with the same name) are skipped and their tags merged.
- **Restore**: "Import and merge" keeps what's on the device and adds the backup; "Replace everything" (with a confirmation) clears favorites, shopping list and meal plan first.
- Imported recipes are favorites: removing one from favorites deletes it (the usual undo toast applies). Back up first if in doubt.

### Timers and Cook mode

Code: `client/src/features/timers/`, `components/StepTimers.tsx`, `components/TimerDock.tsx`, `pages/CookMode.tsx`.

- **Detection** (`parseDurations.ts`): numbers, fractions (1½) and words (an hour, half an hour, two) with hours, minutes or seconds; "1 hour and 15 minutes" is one timer; ranges ("10–12 min") start at the lower number. Times under 5 seconds or over 24 hours are ignored.
- **Storage**: timers are kept in `localStorage` (`recipes-timers`) as end times, not countdowns, so they stay right across reloads, other tabs and a sleeping phone.
- **Alerts** (`alerts.ts`): the service worker shows the notification (one per timer, even with several tabs open), and tapping it opens the recipe. The beep uses Web Audio, unlocked when you start a timer.
- **Limits**: browsers slow down timers in background tabs, so an alert there can be up to about a minute late, and nothing fires while the browser is fully closed. That would need a push server.
- **Wake lock**: Cook mode uses the Screen Wake Lock API and takes the lock again when you return to the tab. Browsers without it (or in battery saver) let the screen sleep as usual.

### Calendar export

`client/src/features/mealPlan/ical.ts` writes RFC 5545 files: CRLF line endings, lines folded at 75 bytes, escaped text, and one `VEVENT` per meal with a stable `UID` (so re-importing updates events in calendars that honour UIDs). Times are floating local times. Change the default meal times (breakfast 08:00, lunch 12:30, snack 15:30, dinner 18:30) in `SLOTS` in `week.ts`. Google Calendar links use the public "create event" URL, so no Google sign-in or API key is involved.

v4 adds a `shoppingList` store (keyed by recipe `id`, indexed `by-addedAt`) with each recipe's ingredients, its own servings and the servings to shop for; see `client/src/features/shoppingList/`. The "got it" checkmarks are kept in `localStorage` (`recipes-list-checked`).

v3 adds a `recent` store (keyed by `id`, indexed `by-viewedAt`) holding full copies of the last 30 recipes opened online; `recent.ts` exports `saveRecent`, `getRecent`, `getAllRecent` and `clearRecent`. The details page falls back to it after the network, the service worker cache and favorites. Change the limit with `MAX_RECENT` in `recent.ts`.

The store finder keeps its last successful result in `localStorage` (`recipes-last-stores`), on this device only, and shows it with its date when offline or when a refresh fails.

Upgrading to v2 clears favorites saved by the earlier TheMealDB version, because those recipe ids don't exist on Spoonacular.

`useFavorites.ts` wraps these in TanStack Query. It uses `networkMode: 'always'`, optimistic updates with rollback, an undo toast, and a `BroadcastChannel` that keeps tabs in sync.

When you favorite a card from a list, the hook fetches the full recipe (ingredients, steps, nutrition) so it's available offline. If that fails offline, it saves the summary and marks it "Summary only". The details are filled in the next time you open that recipe online.

## Deployment

**Recommended setup: the API on Render and the client on Netlify or Vercel, using a rewrite proxy.**

1. **Server → Render**: connect the repo and use `render.yaml`, or create a Web Service with root `server`, build `npm ci --include=dev && npm run build` and start `npm start`. Set `SPOONACULAR_API_KEY` in the dashboard, and optionally `LOW_CARB_MAX_CARBS`. The health check is `/api/health`.
2. **Client → Netlify**: set the base directory to `client`. `client/netlify.toml` builds `dist` and rewrites `/api/*` to your Render URL. Replace `YOUR-RENDER-SERVICE`.
   **Client → Vercel**: set the root to `client`, framework Vite. `client/vercel.json` does the same rewrites.
3. Both configs serve `sw.js` and the manifest with `Cache-Control: no-cache` and hashed `/assets/*` as immutable. Keep it that way, or service worker updates can stall.

**Alternative: a single service.** Build the client, then run the server with `SERVE_CLIENT=true`. Express then serves `client/dist` with the correct cache headers, an SPA fallback and a CSP from helmet that allows Spoonacular images.

### Docker (one container for everything)

The `Dockerfile` builds the client and the server and runs them as one service: Express serves the app and `/api` on port 8080. Node 22 on Alpine, only production packages, running as the unprivileged `node` user, with a built-in health check on `/api/health`.

```bash
docker build -t low-carb-recipes .
```
```bash
docker run --rm -p 8080:8080 -e SPOONACULAR_API_KEY=your-key low-carb-recipes
```

Then open http://localhost:8080. Or, with Docker Compose, which reads your settings from `server/.env`:

```bash
docker compose up --build
```

- **The API key is never in the image.** `.dockerignore` excludes every `.env` file; pass the key at run time (`-e`, `--env-file server/.env`, or your host's secret settings).
- **Any other setting** from the server table above can be passed the same way, e.g. `-e LOW_CARB_MAX_CARBS=10`. Inside the container `PORT` is 8080 and `SERVE_CLIENT` is `true`.
- **HTTPS:** behind an HTTPS proxy or host, add `-e HTTPS_ONLY=true` for HSTS and `upgrade-insecure-requests`. Leave it off for plain `http://`, where those headers would send the browser to `https://` addresses that don't exist.
- **Service worker and installing the app** need HTTPS, or `http://localhost`. Over plain http on another address (e.g. `http://192.168.1.20:8080`) the app works but won't work offline or install.
- Compose runs the container with a read-only file system and `no-new-privileges`. The `env_file` `required: false` form needs Docker Compose 2.24 or later.
- CI builds the image and smoke-tests it (see the `docker` job in `.github/workflows/ci.yml`).

## Security notes

- `SPOONACULAR_API_KEY` is read only in `server/src/config.ts` and used only in `fetchSpoonacular()`. It is sent as a request header, never in a URL, and it is never logged or sent to the client.
- Images: the CSP allows `https:` and `data:` images (imported recipes can link photos on any host); scripts, styles and connections stay limited to the app itself.
- helmet sets a strict CSP (no inline scripts, which is why the theme bootstrap is `public/theme-init.js`), HSTS, `nosniff` and related headers.
- In production, CORS is closed unless you list origins in `CORS_ORIGIN`.
- Inputs are validated, upstream calls have a timeout, and error messages are generic.
- **Location privacy:** the browser asks before sharing location, and only when the user presses "Use my location". Coordinates are rounded to 3 decimals (~100 m) in the browser and again on the server, are never written to the access log (it logs `/api/stores` without the query), are sent only to OpenStreetMap, and are never cached by the service worker.
- Consider adding `express-rate-limit` if you expose the API publicly. Every request can spend your Spoonacular quota.

## Post-generation checklist

- [ ] Set `SPOONACULAR_API_KEY` in `server/.env` (local) and in Render (production).
- [ ] Choose your carb limit with `LOW_CARB_MAX_CARBS`.
- [ ] Replace the placeholder icons in `client/public/icons/` (192, 512, maskable 512, apple-touch 180, `favicon.svg`).
- [ ] Update the manifest colors and the `theme-color` meta tags in `index.html` to match your brand.
- [ ] Replace `YOUR-RENDER-SERVICE` in `client/netlify.toml` or `client/vercel.json`.
- [ ] Review Spoonacular's terms for attribution requirements (the footer links to Spoonacular).
- [ ] Run Lighthouse (PWA, accessibility) against the production build.
- [ ] Optional: add rate limiting, error reporting (in `ErrorBoundary.componentDidCatch`) and Redis in place of `TtlCache` if you scale horizontally.
````

### `compose.yaml`

```yaml title="compose.yaml"
# docker compose up --build   ->  http://localhost:8080
# Reads SPOONACULAR_API_KEY and the other settings from server/.env (never committed).
services:
  app:
    build: .
    image: low-carb-recipes
    ports:
      - "8080:8080"
    env_file:
      - path: server/.env
        required: false
    environment:
      # The container always listens on 8080 and serves the app itself.
      PORT: "8080"
      SERVE_CLIENT: "true"
      NODE_ENV: production
    restart: unless-stopped
    read_only: true
    tmpfs:
      - /tmp
    security_opt:
      - no-new-privileges:true
```

### `eslint.config.js`

```js title="eslint.config.js"
// eslint.config.js — one flat config for server and client (run `npm run lint` at the repo root).
import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['**/dist/**', '**/node_modules/**', 'client/public/**', '**/*.config.cjs'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      // `_name` marks intentionally unused values.
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', destructuredArrayIgnorePattern: '^_' }],
    },
  },
  {
    files: ['server/**/*.ts', 'client/scripts/**/*.mjs', 'eslint.config.js', 'client/vite.config.ts'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['client/src/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    plugins: { 'react-hooks': reactHooks },
    rules: reactHooks.configs.recommended.rules,
  },
  {
    // The service worker runs in a worker scope, not a window.
    files: ['client/src/sw.js'],
    languageOptions: { globals: { ...globals.serviceworker, AbortController: 'readonly' } },
  },
);
```

### `package.json`

```json title="package.json"
{
  "name": "recipes-pwa",
  "version": "1.0.0",
  "private": true,
  "description": "Low-Carb Recipes PWA (React + Vite + shadcn/ui) with an Express proxy for Spoonacular (low-carb).",
  "scripts": {
    "install:all": "npm install && npm --prefix server install && npm --prefix client install",
    "dev": "concurrently -k -n server,client -c blue,magenta \"npm --prefix server run dev\" \"npm --prefix client run dev\"",
    "build": "npm --prefix server run build && npm --prefix client run build",
    "preview": "concurrently -k -n server,client -c blue,magenta \"npm --prefix server run dev\" \"npm --prefix client run preview\"",
    "lint": "eslint .",
    "typecheck": "npm --prefix server run typecheck && npm --prefix client run typecheck",
    "test": "npm --prefix server test && npm --prefix client test",
    "ci": "npm run lint && npm run typecheck && npm test && npm run build",
    "docker:build": "docker build -t low-carb-recipes .",
    "docker:run": "docker run --rm -p 8080:8080 --env-file server/.env -e PORT=8080 -e SERVE_CLIENT=true low-carb-recipes"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.5",
    "concurrently": "^9.1.0",
    "eslint": "^9.39.5",
    "eslint-plugin-react-hooks": "^5.2.0",
    "globals": "^15.15.0",
    "typescript": "~5.7.2",
    "typescript-eslint": "^8.75.0"
  },
  "type": "module"
}
```

### `render.yaml`

```yaml title="render.yaml"
# Render Blueprint for the API proxy (https://render.com/docs/blueprint-spec)
services:
  - type: web
    name: recipes-api
    runtime: node
    rootDir: server
    buildCommand: npm ci --include=dev && npm run build
    startCommand: npm start
    healthCheckPath: /api/health
    envVars:
      - key: NODE_ENV
        value: production
      - key: SPOONACULAR_API_BASE
        value: https://api.spoonacular.com
      - key: SPOONACULAR_API_KEY
        sync: false # set in the Render dashboard; never commit real keys
      - key: LOW_CARB_MAX_CARBS
        value: "20"
      - key: HTTPS_ONLY
        value: "true" # Render serves over HTTPS
      - key: CORS_ORIGIN
        sync: false # only needed if the client calls the API cross-origin
```
