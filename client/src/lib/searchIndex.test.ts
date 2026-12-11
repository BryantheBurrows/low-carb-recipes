import { describe, expect, it } from 'vitest';
import { buildIndex, tokenize } from './searchIndex';

const recipes = [
  { id: '1', name: 'Spinach Feta Omelette', thumbnail: '', ingredients: [{ name: 'eggs', measure: '3' }], instructions: 'Whisk the eggs.' },
  { id: '2', name: 'Garlicky Kale Salmon', thumbnail: '', area: 'Mediterranean', userTags: ['meal prep'] },
  { id: '3', name: 'Egg Salad', thumbnail: '', instructions: 'Add spinach on top.' },
];

describe('tokenize', () => {
  it('lower-cases, strips accents and punctuation', () => {
    expect(tokenize('Jalapeño-Lime Chicken!')).toEqual(['jalapeno', 'lime', 'chicken']);
  });
});

describe('buildIndex', () => {
  const index = buildIndex(recipes);
  it('returns everything for an empty query', () => {
    expect(index.search('  ')).toHaveLength(3);
  });
  it('matches word prefixes and ranks name matches above instructions', () => {
    expect(index.search('spin').map((r) => r.id)).toEqual(['1', '3']);
  });
  it('requires every query word (AND)', () => {
    expect(index.search('spinach eggs').map((r) => r.id)).toEqual(['1']);
  });
  it('searches your tags and cuisine', () => {
    expect(index.search('meal prep').map((r) => r.id)).toEqual(['2']);
    expect(index.search('mediterranean').map((r) => r.id)).toEqual(['2']);
  });
  it('returns nothing when a word has no match', () => {
    expect(index.search('chocolate')).toEqual([]);
  });
});
