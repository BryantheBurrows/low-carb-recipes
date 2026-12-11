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
