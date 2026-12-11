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
