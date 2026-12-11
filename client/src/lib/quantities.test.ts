import { describe, expect, it } from 'vitest';
import { formatMetricAmount, formatQuantity, formatUsAmount, measureFor, parseMeasure } from './quantities';
import type { Ingredient } from './types';

describe('formatUsAmount', () => {
  it('uses kitchen fractions', () => {
    expect(formatUsAmount(0.25)).toBe('¼');
    expect(formatUsAmount(1.5)).toBe('1 ½');
    expect(formatUsAmount(2 / 3)).toBe('⅔');
    expect(formatUsAmount(3)).toBe('3');
  });
  it('rounds near-whole numbers and falls back to decimals', () => {
    expect(formatUsAmount(1.98)).toBe('2');
    expect(formatUsAmount(1.2)).toBe('1.2');
  });
});

describe('formatMetricAmount', () => {
  it('uses whole numbers from 10 up, one decimal below', () => {
    expect(formatMetricAmount(236.59)).toBe('237');
    expect(formatMetricAmount(2.25)).toBe('2.3');
  });
});

describe('formatQuantity', () => {
  it('scales by a servings factor', () => {
    expect(formatQuantity({ amount: 1.5, unit: 'tbsp' }, 'us', 2)).toBe('3 tbsp');
    expect(formatQuantity({ amount: 90, unit: 'ml' }, 'metric', 0.5)).toBe('45 ml');
  });
  it('pluralises cups only above one', () => {
    expect(formatQuantity({ amount: 0.25, unit: 'cup' }, 'us')).toBe('¼ cup');
    expect(formatQuantity({ amount: 0.75, unit: 'cup' }, 'us', 2)).toBe('1 ½ cups');
  });
  it('switches to kg and l for big metric amounts', () => {
    expect(formatQuantity({ amount: 680, unit: 'g' }, 'metric', 2)).toBe('1.4 kg');
    expect(formatQuantity({ amount: 600, unit: 'ml' }, 'metric', 2)).toBe('1.2 l');
  });
  it('handles plain counts', () => {
    expect(formatQuantity({ amount: 3, unit: '' }, 'us', 2)).toBe('6');
  });
});

describe('parseMeasure', () => {
  it('reads decimals, vulgar fractions and mixed numbers', () => {
    expect(parseMeasure('1.5 lbs')).toEqual({ amount: 1.5, unit: 'lbs' });
    expect(parseMeasure('1 ½ tbsp')).toEqual({ amount: 1.5, unit: 'tbsp' });
    expect(parseMeasure('¼ cup')).toEqual({ amount: 0.25, unit: 'cup' });
  });
  it('returns undefined for text without an amount', () => {
    expect(parseMeasure('to taste')).toBeUndefined();
  });
});

describe('measureFor', () => {
  const structured: Ingredient = {
    name: 'butter',
    measure: '6 Tbsp',
    quantity: { us: { amount: 6, unit: 'tbsp' }, metric: { amount: 90, unit: 'ml' } },
  };
  it('formats the structured quantity in the chosen system', () => {
    expect(measureFor(structured, 'us')).toBe('6 tbsp');
    expect(measureFor(structured, 'metric', 2)).toBe('180 ml');
  });
  it('scales older saved text when it can be parsed', () => {
    expect(measureFor({ name: 'shrimp', measure: '1.5 lbs' }, 'us', 2)).toBe('3 lbs');
    expect(measureFor({ name: 'salt', measure: 'to taste' }, 'us', 2)).toBe('to taste');
  });
});
