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
