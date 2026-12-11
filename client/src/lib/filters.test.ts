import { describe, expect, it } from 'vitest';
import { activeFilterCount, applyFiltersToParams, filtersFromParams, filtersToApiQuery, parseIngredients } from './filters';

describe('filters', () => {
  it('parses ingredients: trims, lower-cases, dedupes, max 5', () => {
    expect(parseIngredients(' Eggs, spinach,eggs,,a,b,c,d')).toEqual(['eggs', 'spinach', 'a', 'b', 'c']);
  });
  it('reads valid filters from the URL and ignores bad values', () => {
    expect(filtersFromParams(new URLSearchParams('ing=egg&cuisine=italian&time=30'))).toEqual({
      ingredients: ['egg'],
      cuisine: 'Italian',
      maxTime: 30,
    });
    expect(filtersFromParams(new URLSearchParams('cuisine=martian&time=2'))).toEqual({ ingredients: [], cuisine: '', maxTime: 0 });
  });
  it('round-trips through URL params and keeps other params', () => {
    const f = { ingredients: ['egg', 'kale'], cuisine: 'Greek', maxTime: 45 };
    const params = applyFiltersToParams(new URLSearchParams('c=Breakfast'), f);
    expect(params.get('c')).toBe('Breakfast');
    expect(filtersFromParams(params)).toEqual(f);
    expect(activeFilterCount(f)).toBe(3);
  });
  it('builds the API query string', () => {
    expect(filtersToApiQuery({ ingredients: [], cuisine: '', maxTime: 0 })).toBe('');
    expect(filtersToApiQuery({ ingredients: ['egg', 'kale'], cuisine: 'Greek', maxTime: 45 })).toBe(
      '&ingredients=egg%2Ckale&cuisine=Greek&maxTime=45',
    );
  });
});
