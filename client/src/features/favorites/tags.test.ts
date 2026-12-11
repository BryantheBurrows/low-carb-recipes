import { describe, expect, it } from 'vitest';
import { cleanTags, normalizeTag, renameInList, tagCounts } from './tags';

describe('tags', () => {
  it('normalises tags', () => {
    expect(normalizeTag('  Meal   Prep!! ')).toBe('meal prep');
    expect(normalizeTag('Crème brûlée')).toBe('crème brûlée');
    expect(normalizeTag('***')).toBe('');
  });
  it('cleans a list: dedupes and drops empties', () => {
    expect(cleanTags(['Quick', 'quick ', '', 'Kids'])).toEqual(['quick', 'kids']);
  });
  it('counts tags, most used first', () => {
    expect(tagCounts([{ userTags: ['a', 'b'] }, { userTags: ['b'] }, {}])).toEqual([
      { tag: 'b', count: 2 },
      { tag: 'a', count: 1 },
    ]);
  });
  it('renames and merges', () => {
    expect(renameInList(['quick', 'fast'], 'fast', 'quick')).toEqual(['quick']);
    expect(renameInList(['a', 'b'], 'a', 'Z')).toEqual(['z', 'b']);
  });
});
