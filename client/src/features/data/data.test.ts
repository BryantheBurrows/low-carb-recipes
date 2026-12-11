import { deflateRawSync, gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { parseJsonImport } from './backup';
import { parseIngredientLine } from './ingredientParser';
import { parseMarkdown, toMarkdown } from './markdown';
import { parsePaprika, toPaprikaArchive } from './paprika';
import { readImportFile } from './readImportFile';
import { withNetCarbs } from './saveRecipes';
import { safeImageUrl } from './types';
import { crc32, readZip, writeZip } from './zip';
import type { Meal } from '@/lib/types';

const enc = new TextEncoder();

describe('parseIngredientLine', () => {
  it('reads mixed numbers, fractions and US units, adding metric', () => {
    expect(parseIngredientLine('1 1/2 cups almond flour')).toEqual({
      name: 'almond flour',
      measure: '1 1/2 cups',
      quantity: { us: { amount: 1.5, unit: 'cup' }, metric: { amount: 360, unit: 'ml' } },
    });
    expect(parseIngredientLine('½ tsp salt').quantity?.us).toEqual({ amount: 0.5, unit: 'tsp' });
    expect(parseIngredientLine('2 Tbsp. butter').quantity?.metric).toEqual({ amount: 30, unit: 'ml' });
  });
  it('reads metric units into base units with a US equivalent', () => {
    const feta = parseIngredientLine('200 g feta, crumbled');
    expect(feta.name).toBe('feta, crumbled');
    expect(feta.quantity?.metric).toEqual({ amount: 200, unit: 'g' });
    expect(feta.quantity?.us?.unit).toBe('oz');
    expect(parseIngredientLine('1,5 kg chicken thighs').quantity?.metric).toEqual({ amount: 1500, unit: 'g' });
  });
  it('handles counts, ranges and bullets', () => {
    expect(parseIngredientLine('- 3 large eggs')).toMatchObject({ name: 'eggs', quantity: { us: { amount: 3, unit: 'large' } } });
    expect(parseIngredientLine('2-3 cloves garlic')).toMatchObject({ name: 'garlic', quantity: { us: { amount: 2, unit: 'cloves' } } });
    expect(parseIngredientLine('4 avocados')).toMatchObject({ name: 'avocados', quantity: { us: { amount: 4, unit: '' } } });
  });
  it('keeps lines without an amount as the name', () => {
    expect(parseIngredientLine('Salt and pepper to taste')).toEqual({ name: 'Salt and pepper to taste', measure: '' });
  });
});

const meal: Meal & { userTags: string[] } = {
  id: '716429',
  name: 'Garlicky Kale Salmon',
  thumbnail: 'https://img.spoonacular.com/recipes/716429-312x231.jpg',
  category: 'Main Course',
  area: 'Mediterranean',
  carbs: 6.2,
  readyInMinutes: 25,
  servings: 2,
  instructions: 'Heat the pan.\nCook the salmon.',
  ingredients: [
    { name: 'salmon', measure: '2 fillets', quantity: { us: { amount: 2, unit: 'fillets' }, metric: { amount: 2, unit: 'fillets' } } },
    { name: 'butter', measure: '2 Tbsp', quantity: { us: { amount: 2, unit: 'tbsp' }, metric: { amount: 30, unit: 'ml' } } },
  ],
  tags: ['Ketogenic'],
  source: 'https://example.com/salmon',
  nutrition: { carbs: 6.2, netCarbs: 4.1, fiber: 2.1, protein: 35.6, fat: 24.2, calories: 412 },
  userTags: ['quick', 'meal prep'],
};

describe('Markdown', () => {
  it('round-trips a recipe', () => {
    const md = toMarkdown([meal], 'us', 'https://app.example');
    expect(md).toContain('# Garlicky Kale Salmon');
    expect(md).toContain('- 2 tbsp butter');
    expect(md).toContain('1. Heat the pan.');
    const [r] = parseMarkdown(md);
    expect(r).toMatchObject({
      name: 'Garlicky Kale Salmon',
      category: 'Main Course',
      area: 'Mediterranean',
      servings: 2,
      readyInMinutes: 25,
      tags: ['Ketogenic'],
      userTags: ['quick', 'meal prep'],
      source: 'https://example.com/salmon',
      instructions: 'Heat the pan.\nCook the salmon.',
      nutrition: { netCarbs: 4.1, carbs: 6.2, fiber: 2.1, protein: 35.6, fat: 24.2, calories: 412 },
    });
    expect(r!.ingredients.map((i) => i.name)).toEqual(['salmon', 'butter']);
  });
  it('reads hand-written recipes with other section names', () => {
    const recipes = parseMarkdown('# Egg Muffins\nServes 6\n\n### Ingredients:\n* 6 eggs\n* 1 cup spinach\n\n## Directions\n- Whisk.\n- Bake.\n\n# Second\n## Method\n1. Mix');
    expect(recipes).toHaveLength(2);
    expect(recipes[0]).toMatchObject({ name: 'Egg Muffins', servings: 6, instructions: 'Whisk.\nBake.' });
    expect(recipes[0]!.ingredients).toHaveLength(2);
    expect(recipes[1]!.instructions).toBe('Mix');
  });
});

describe('ZIP', () => {
  it('computes the standard CRC-32', () => {
    expect(crc32(enc.encode('123456789'))).toBe(0xcbf43926);
  });
  it('reads back what it writes', async () => {
    const zip = writeZip([{ name: 'a.txt', data: enc.encode('hello') }, { name: 'é.txt', data: enc.encode('world') }]);
    const files = await readZip(zip);
    expect(files.map((f) => [f.name, new TextDecoder().decode(f.data)])).toEqual([['a.txt', 'hello'], ['é.txt', 'world']]);
  });
});

/** A ZIP with deflate-compressed entries, as Paprika and most zip tools write them. */
function deflatedZip(files: { name: string; data: Uint8Array }[]): Uint8Array {
  const stored = writeZip(files);
  // Rebuild with method 8 by hand: simplest is to write each entry again.
  const parts: number[] = [];
  const central: number[] = [];
  const u16 = (a: number[], v: number) => a.push(v & 0xff, (v >> 8) & 0xff);
  const u32 = (a: number[], v: number) => a.push(v & 0xff, (v >> 8) & 0xff, (v >> 16) & 0xff, (v >>> 24) & 0xff);
  for (const f of files) {
    const comp = deflateRawSync(f.data);
    const name = enc.encode(f.name);
    const offset = parts.length;
    u32(parts, 0x04034b50); u16(parts, 20); u16(parts, 0x0800); u16(parts, 8); u16(parts, 0); u16(parts, 0);
    u32(parts, crc32(f.data)); u32(parts, comp.length); u32(parts, f.data.length); u16(parts, name.length); u16(parts, 0);
    parts.push(...name, ...comp);
    u32(central, 0x02014b50); u16(central, 20); u16(central, 20); u16(central, 0x0800); u16(central, 8); u16(central, 0); u16(central, 0);
    u32(central, crc32(f.data)); u32(central, comp.length); u32(central, f.data.length); u16(central, name.length);
    u16(central, 0); u16(central, 0); u16(central, 0); u16(central, 0); u32(central, 0); u32(central, offset);
    central.push(...name);
  }
  const end: number[] = [];
  u32(end, 0x06054b50); u16(end, 0); u16(end, 0); u16(end, files.length); u16(end, files.length);
  u32(end, central.length); u32(end, parts.length); u16(end, 0);
  void stored;
  return new Uint8Array([...parts, ...central, ...end]);
}

describe('Paprika', () => {
  it('round-trips through a .paprikarecipes archive', async () => {
    const archive = await toPaprikaArchive([meal], 'metric');
    const { recipes, failed } = await parsePaprika(archive);
    expect(failed).toBe(0);
    expect(recipes[0]).toMatchObject({
      name: 'Garlicky Kale Salmon',
      servings: 2,
      readyInMinutes: 25,
      source: 'https://example.com/salmon',
      userTags: ['quick', 'meal prep', 'Main Course'],
      nutrition: { netCarbs: 4.1, carbs: 6.2, protein: 35.6 },
    });
    expect(recipes[0]!.ingredients[1]).toMatchObject({ name: 'butter', quantity: { metric: { amount: 30, unit: 'ml' } } });
  });
  it('reads a Paprika-style archive with compressed entries and an embedded photo', async () => {
    const recipe = {
      name: 'Keto Chili',
      ingredients: '1 lb ground beef\n2 tbsp chili powder\nSalt to taste',
      directions: 'Brown the beef.\nSimmer 30 minutes.',
      servings: '4 servings',
      total_time: '1 hr',
      categories: ['Dinner'],
      photo_data: 'aGVsbG8=',
      nutritional_info: 'Calories: 350\nTotal Carbohydrate: 9 g\nDietary Fiber: 3 g',
    };
    const zip = deflatedZip([{ name: 'Keto Chili.paprikarecipe', data: new Uint8Array(gzipSync(JSON.stringify(recipe))) }]);
    const { recipes } = await parsePaprika(zip);
    expect(recipes[0]).toMatchObject({
      name: 'Keto Chili',
      servings: 4,
      readyInMinutes: 60,
      thumbnail: 'data:image/jpeg;base64,aGVsbG8=',
      userTags: ['Dinner'],
      nutrition: { calories: 350, carbs: 9, fiber: 3 },
    });
    expect(recipes[0]!.ingredients[0]).toMatchObject({ name: 'ground beef', quantity: { us: { amount: 1, unit: 'lb' } } });
  });
});

describe('JSON import and safety', () => {
  it('recognises backups and drops invalid entries', () => {
    const parsed = parseJsonImport(
      JSON.stringify({
        favorites: [{ ...meal, complete: true, savedAt: 1 }, { id: 'x', name: '' }],
        mealPlan: [{ id: 'p1', date: '2026-12-14', slot: 'dinner', recipeId: '716429', name: 'Salmon', servings: 2, ingredients: [] }, { id: 'p2', date: 'nope' }],
        shoppingList: [],
        settings: { units: 'metric' },
      }),
    );
    expect(parsed.kind).toBe('backup');
    if (parsed.kind !== 'backup') return;
    expect(parsed.data.favorites).toHaveLength(1);
    expect(parsed.data.mealPlan).toHaveLength(1);
    expect(parsed.data.units).toBe('metric');
    expect(parsed.skipped).toBe(2);
  });
  it('accepts a bare array of recipes and rejects bad JSON', () => {
    const parsed = parseJsonImport(JSON.stringify([{ name: 'Soup', ingredients: [{ name: 'water', measure: '1 l' }], instructions: 'Boil' }]));
    expect(parsed.kind === 'recipes' && parsed.recipes[0]!.name).toBe('Soup');
    expect(() => parseJsonImport('{oops')).toThrow('not valid JSON');
  });
  it('only allows http(s) and image data URLs as pictures', () => {
    expect(safeImageUrl('javascript:alert(1)')).toBe('');
    expect(safeImageUrl('data:text/html;base64,PHA+')).toBe('');
    expect(safeImageUrl('https://example.com/a.jpg')).toBe('https://example.com/a.jpg');
  });
  it('detects file types and reports unreadable files', async () => {
    expect((await readImportFile('r.md', enc.encode('# Tea\n## Ingredients\n- 1 cup water'))).kind).toBe('recipes');
    expect((await readImportFile('notes.txt', enc.encode('just some text'))).kind).toBe('error');
    expect((await readImportFile('x.paprikarecipe', new Uint8Array(gzipSync('{"name":"Tea"}')))).kind).toBe('recipes');
  });
});

describe('withNetCarbs', () => {
  it('computes net carbs from carbs and fiber', () => {
    const m = withNetCarbs({ ...meal, carbs: undefined, nutrition: { carbs: 9, fiber: 3 } });
    expect(m.nutrition?.netCarbs).toBe(6);
    expect(m.carbs).toBe(9);
  });
});
