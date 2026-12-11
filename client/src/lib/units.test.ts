import { describe, expect, it } from 'vitest';
import { metricizeText } from './units';

describe('metricizeText', () => {
  it('converts oven temperatures, rounding to 5 °C', () => {
    expect(metricizeText('Bake at 375°F for 20 min.')).toBe('Bake at 190°C for 20 min.');
    expect(metricizeText('Preheat oven to 425 degrees F.')).toBe('Preheat oven to 220°C.');
  });
  it('converts sizes and pans', () => {
    expect(metricizeText('a 9x13 inch pan')).toBe('a 23 x 33 cm pan');
    expect(metricizeText('Cut 14 by 12-inch foil')).toBe('Cut 36 x 30 cm foil');
    expect(metricizeText('1-inch pieces')).toBe('2.5-cm pieces');
  });
  it('leaves other text alone', () => {
    expect(metricizeText('Stir in the pan.')).toBe('Stir in the pan.');
  });
});
