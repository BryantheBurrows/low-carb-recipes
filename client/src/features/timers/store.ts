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
