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
