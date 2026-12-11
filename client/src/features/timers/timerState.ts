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
