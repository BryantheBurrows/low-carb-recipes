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
    // A server error (e.g. the daily recipe quota is used up) is answered from
    // the cache too, so recipes this device has seen keep working.
    if (winner !== 'timeout' && winner.status < 500) return winner;
    if (winner !== 'timeout') {
      const cached = await cache.match(request);
      if (cached) {
        notifyClients({ type: 'SERVED_FROM_CACHE', url: request.url });
        return cached;
      }
      return winner;
    }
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
