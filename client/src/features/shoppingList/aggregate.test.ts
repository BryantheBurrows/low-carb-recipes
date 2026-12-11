import { describe, expect, it } from 'vitest';
import { aggregateList, toCsv, toJson, toText } from './aggregate';
import type { ListRecipe } from './db';

const recipe = (id: string, name: string, servings: number, baseServings: number | undefined, ingredients: ListRecipe['ingredients']): ListRecipe => ({
  id, name, thumbnail: '', servings, baseServings, ingredients, addedAt: 0,
});

const shrimp = recipe('1', 'Shrimp Packs', 8, 4, [
  { name: 'butter', measure: '6 Tbsp', quantity: { us: { amount: 6, unit: 'tbsp' }, metric: { amount: 90, unit: 'ml' } } },
  { name: 'salt and pepper', measure: 'to taste' },
]);
const kale = recipe('2', 'Kale Salmon', 2, 2, [
  { name: 'Butter', measure: '1 tbsp', quantity: { us: { amount: 1, unit: 'tbsp' }, metric: { amount: 15, unit: 'ml' } } },
  { name: 'butter', measure: '1 cup', quantity: { us: { amount: 1, unit: 'cup' }, metric: { amount: 240, unit: 'ml' } } },
]);

describe('aggregateList', () => {
  it('scales each recipe and adds matching units (US)', () => {
    const butter = aggregateList([shrimp, kale], 'us').find((i) => i.key === 'butter')!;
    // 6 tbsp × 2 (8 of 4 servings) + 1 tbsp = 13 tbsp; the cup stays separate.
    expect(butter.amount).toBe('13 tbsp + 1 cup');
    expect(butter.recipes).toEqual(['Shrimp Packs', 'Kale Salmon']);
  });
  it('always combines in metric (shared base units)', () => {
    const butter = aggregateList([shrimp, kale], 'metric').find((i) => i.key === 'butter')!;
    expect(butter.amount).toBe('435 ml'); // 180 + 15 + 240
  });
  it('keeps unparseable amounts as notes and sorts by name', () => {
    const items = aggregateList([shrimp], 'us');
    expect(items.map((i) => i.name)).toEqual(['butter', 'salt and pepper']);
    expect(items[1]!.amount).toBe('to taste');
  });
});

describe('exports', () => {
  const items = aggregateList([shrimp], 'us');
  const checked = new Set(['butter']);
  it('writes RFC 4180 CSV', () => {
    expect(toCsv(items, checked)).toBe(
      '"Ingredient","Amount","Recipes","Got it"\r\n"butter","12 tbsp","Shrimp Packs","yes"\r\n"salt and pepper","to taste","Shrimp Packs","no"\r\n',
    );
    expect(toCsv([{ ...items[0]!, name: 'say "cheese"' }], new Set())).toContain('"say ""cheese"""');
  });
  it('writes structured JSON', () => {
    const json = JSON.parse(toJson(items, checked, [shrimp], 'us'));
    expect(json.units).toBe('us');
    expect(json.items[0]).toMatchObject({ name: 'butter', checked: true, quantities: [{ amount: 12, unit: 'tbsp' }] });
  });
  it('writes a plain-text checklist', () => {
    expect(toText(items, checked)).toBe('☑ 12 tbsp butter\n☐ to taste salt and pepper');
  });
});
