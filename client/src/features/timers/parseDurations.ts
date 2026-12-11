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
