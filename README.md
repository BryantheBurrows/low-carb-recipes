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

**Recommended: one service on Render.** `render.yaml` is a Render Blueprint that builds the `Dockerfile` and runs the app and the API together on one HTTPS address (free plan).

1. In Render, choose **New → Blueprint**, connect your GitHub account, and pick this repository.
2. When asked, paste your Spoonacular key into `SPOONACULAR_API_KEY`. It is stored by Render, never in the repository.
3. Create the Blueprint. The first build takes a few minutes; then the site is at `https://<service-name>.onrender.com`. Every push to `main` deploys again.

On the free plan the service sleeps after about 15 minutes without visits, so the next visit takes 30–60 seconds to wake it. A paid plan stays awake.

**Alternative: client on Netlify or Vercel.** Deploy the server alone on Render (Web Service, root `server`, build `npm ci --include=dev && npm run build`, start `npm start`, health check `/api/health`), and the client from `client/` on Netlify (`client/netlify.toml`) or Vercel (`client/vercel.json`). Replace `YOUR-RENDER-SERVICE` in those files with the server's address; they proxy `/api/*` to it and serve `sw.js` and the manifest uncached.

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

- [ ] Set `SPOONACULAR_API_KEY` in `server/.env` (local) and in Render (production, asked for when you create the Blueprint).
- [ ] Choose your carb limit with `LOW_CARB_MAX_CARBS`.
- [ ] Replace the placeholder icons in `client/public/icons/` (192, 512, maskable 512, apple-touch 180, `favicon.svg`).
- [ ] Update the manifest colors and the `theme-color` meta tags in `index.html` to match your brand.
- [x] `client/vercel.json` and `client/netlify.toml` forward `/api` to `https://low-carb-recipes.onrender.com` (change it if you rename the Render service).
- [ ] Review Spoonacular's terms for attribution requirements (the footer links to Spoonacular).
- [ ] Run Lighthouse (PWA, accessibility) against the production build.
- [ ] Optional: add rate limiting, error reporting (in `ErrorBoundary.componentDidCatch`) and Redis in place of `TtlCache` if you scale horizontally.
