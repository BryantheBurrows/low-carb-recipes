import { describe, expect, it } from 'vitest';
import { formatDuration, parseDurations } from './parseDurations';
import { addTime, collectFinished, formatClock, pauseTimer, remainingMs, resumeTimer, sanitizeTimers, startTimer, type Timer } from './timerState';

const secs = (s: string) => parseDurations(s).map((d) => d.seconds);

describe('parseDurations', () => {
  it('finds minutes, hours and seconds', () => {
    expect(secs('Simmer for 30 minutes.')).toEqual([1800]);
    expect(secs('Bake 1 hour, then cool.')).toEqual([3600]);
    expect(secs('Microwave 90 seconds')).toEqual([90]);
    expect(secs('Rest 5 mins')).toEqual([300]);
  });
  it('combines "1 hour 15 minutes" into one timer', () => {
    expect(parseDurations('Roast 1 hour and 15 minutes')).toEqual([{ seconds: 4500, label: '1 h 15 min' }]);
    expect(secs('Braise 2 hrs 30 mins')).toEqual([9000]);
  });
  it('uses the lower bound of a range and shows the range', () => {
    expect(parseDurations('Cook 10-12 minutes')).toEqual([{ seconds: 600, label: '10–12 min' }]);
    expect(parseDurations('Bake 20 to 25 min')).toEqual([{ seconds: 1200, label: '20–25 min' }]);
  });
  it('reads fractions and words', () => {
    expect(secs('Simmer 1½ hours')).toEqual([5400]);
    expect(secs('Chill for half an hour')).toEqual([1800]);
    expect(secs('Let it rest for an hour')).toEqual([3600]);
    expect(secs('Boil for two minutes')).toEqual([120]);
  });
  it('finds several times in one step', () => {
    expect(secs('Sear 3 minutes per side, then bake 8 minutes.')).toEqual([180, 480]);
  });
  it('ignores things that are not durations', () => {
    expect(secs('Add 2 cups of water and 1 tsp salt.')).toEqual([]);
    expect(secs('Use a 9 inch pan at 350°F.')).toEqual([]);
    expect(secs('Cut into 3 m pieces')).toEqual([]);
  });
});

describe('formatDuration', () => {
  it('formats compactly', () => {
    expect(formatDuration(45)).toBe('45 s');
    expect(formatDuration(90)).toBe('1 min 30 s');
    expect(formatDuration(3600)).toBe('1 h');
    expect(formatDuration(4500)).toBe('1 h 15 min');
  });
});

describe('timer state', () => {
  const t0 = 1_000_000;
  const [timer] = startTimer([], { id: 'a', label: 'Step 1', durationMs: 60_000 }, t0) as [Timer];

  it('counts down from its end time', () => {
    expect(remainingMs(timer, t0 + 15_000)).toBe(45_000);
  });
  it('pauses and resumes without losing time', () => {
    const paused = pauseTimer(timer, t0 + 20_000);
    expect(remainingMs(paused, t0 + 999_999)).toBe(40_000);
    const resumed = resumeTimer(paused, t0 + 100_000);
    expect(remainingMs(resumed, t0 + 110_000)).toBe(30_000);
  });
  it('adds time, and restarts a finished timer', () => {
    expect(remainingMs(addTime(timer, 60_000, t0), t0)).toBe(120_000);
    const { list, finished } = collectFinished([timer], t0 + 60_000);
    expect(finished).toHaveLength(1);
    expect(list[0]!.status).toBe('done');
    const again = addTime(list[0]!, 60_000, t0 + 70_000);
    expect(again.status).toBe('running');
    expect(remainingMs(again, t0 + 70_000)).toBe(60_000);
  });
  it('reports each timer as finished only once', () => {
    const first = collectFinished([timer], t0 + 61_000);
    expect(collectFinished(first.list, t0 + 62_000).finished).toHaveLength(0);
  });
  it('formats the clock', () => {
    expect(formatClock(245_000)).toBe('4:05');
    expect(formatClock(3_729_000)).toBe('1:02:09');
    expect(formatClock(400)).toBe('0:01');
  });
  it('drops malformed stored timers', () => {
    expect(sanitizeTimers([{ id: 'x' }, timer, 'junk'])).toEqual([timer]);
    expect(sanitizeTimers('nope')).toEqual([]);
  });
});
