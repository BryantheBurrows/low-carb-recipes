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
