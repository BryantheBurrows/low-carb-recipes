import { describe, expect, it } from 'vitest';
import { canonicalUnit, toQuantity } from './measures.js';

describe('canonicalUnit', () => {
  it('normalises spoon, cup and weight labels', () => {
    expect(canonicalUnit('Tbsps')).toBe('tbsp');
    expect(canonicalUnit('teaspoons')).toBe('tsp');
    expect(canonicalUnit('cups')).toBe('cup');
    expect(canonicalUnit('lbs')).toBe('lb');
    expect(canonicalUnit('ounces')).toBe('oz');
  });
  it('keeps count words as they are', () => {
    expect(canonicalUnit('cloves')).toBe('cloves');
    expect(canonicalUnit('')).toBe('');
  });
});

describe('toQuantity', () => {
  it('keeps US amounts and normalises the unit', () => {
    expect(toQuantity({ amount: 1.5, unitShort: 'Tbsps' }, 'us')).toEqual({ amount: 1.5, unit: 'tbsp' });
  });
  it('converts spoons, cups and pounds to ml and g for metric', () => {
    expect(toQuantity({ amount: 6, unitShort: 'Tbsps' }, 'metric')).toEqual({ amount: 90, unit: 'ml' });
    expect(toQuantity({ amount: 2, unitShort: 'tsps' }, 'metric')).toEqual({ amount: 10, unit: 'ml' });
    expect(toQuantity({ amount: 0.25, unitShort: 'cups' }, 'metric')).toEqual({ amount: 60, unit: 'ml' });
    expect(toQuantity({ amount: 1.5, unitShort: 'lb' }, 'metric')).toEqual({ amount: 680.4, unit: 'g' });
  });
  it('turns kg and l into g and ml so amounts add up', () => {
    expect(toQuantity({ amount: 1.2, unitShort: 'kg' }, 'metric')).toEqual({ amount: 1200, unit: 'g' });
  });
  it('rejects missing or invalid amounts', () => {
    expect(toQuantity(undefined, 'us')).toBeUndefined();
    expect(toQuantity({ amount: 0, unitShort: 'g' }, 'metric')).toBeUndefined();
    expect(toQuantity({ amount: Number.NaN, unitShort: 'g' }, 'metric')).toBeUndefined();
  });
});
