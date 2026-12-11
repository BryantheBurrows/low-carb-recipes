// client/src/features/data/paprika.ts
/**
 * Paprika Recipe Manager format.
 *   .paprikarecipe   one recipe: gzip-compressed JSON
 *   .paprikarecipes  many recipes: a ZIP of .paprikarecipe files
 * Field names follow Paprika's export (name, ingredients, directions, servings,
 * source_url, categories, photo_data, …). Ingredients and directions are plain
 * text, one per line.
 */
import { measureFor } from '@/lib/quantities';
import type { Meal } from '@/lib/types';
import type { UnitSystem } from '@/lib/units';
import { parseIngredientLine } from './ingredientParser';
import { clip, LIMITS, safeImageUrl, type ImportedRecipe } from './types';
import { gunzip, gzip, readZip, writeZip } from './zip';

interface PaprikaRecipe {
  uid?: string;
  name?: string;
  ingredients?: string;
  directions?: string;
  servings?: string;
  total_time?: string;
  cook_time?: string;
  prep_time?: string;
  source?: string;
  source_url?: string;
  image_url?: string;
  photo_data?: string | null;
  categories?: string[];
  notes?: string;
  nutritional_info?: string;
  created?: string;
  rating?: number;
  difficulty?: string;
  hash?: string;
}

type Exportable = Meal & { userTags?: string[] };

function hostname(url: string | undefined): string | undefined {
  try {
    return url ? new URL(url).hostname : undefined;
  } catch {
    return undefined;
  }
}

function toPaprikaJson(r: Exportable, units: UnitSystem): PaprikaRecipe {
  const n = r.nutrition;
  return {
    uid: `low-carb-recipes-${r.id}`,
    name: r.name,
    ingredients: r.ingredients.map((i) => `${measureFor(i, units)} ${i.name}`.replace(/\s+/g, ' ').trim()).join('\n'),
    directions: r.instructions,
    servings: r.servings ? String(r.servings) : '',
    total_time: r.readyInMinutes ? `${r.readyInMinutes} min` : '',
    cook_time: '',
    prep_time: '',
    source: hostname(r.source) ?? 'Low-Carb Recipes',
    source_url: r.source ?? '',
    image_url: r.thumbnail.startsWith('http') ? r.thumbnail : '',
    photo_data: r.thumbnail.startsWith('data:') ? r.thumbnail.split(',')[1] : null,
    categories: [...new Set([...(r.userTags ?? []), ...(r.category ? [r.category] : [])])],
    notes: r.tags.length ? `Diets: ${r.tags.join(', ')}` : '',
    nutritional_info: n
      ? [
          n.netCarbs !== undefined && `Net carbs: ${n.netCarbs} g`,
          n.carbs !== undefined && `Carbs: ${n.carbs} g`,
          n.fiber !== undefined && `Fiber: ${n.fiber} g`,
          n.protein !== undefined && `Protein: ${n.protein} g`,
          n.fat !== undefined && `Fat: ${n.fat} g`,
          n.calories !== undefined && `Calories: ${Math.round(n.calories)} kcal`,
        ]
          .filter(Boolean)
          .join('\n')
      : '',
    created: new Date().toISOString().replace('T', ' ').slice(0, 19),
    rating: 0,
    difficulty: '',
    hash: '',
  };
}

/** Safe file name for a ZIP entry. */
const fileName = (name: string, i: number) => `${(name.replace(/[^\p{L}\p{N} _-]+/gu, '').trim() || 'Recipe').slice(0, 60)} ${i + 1}.paprikarecipe`;

export async function toPaprikaArchive(recipes: Exportable[], units: UnitSystem): Promise<Uint8Array> {
  const enc = new TextEncoder();
  const files = await Promise.all(
    recipes.map(async (r, i) => ({ name: fileName(r.name, i), data: await gzip(enc.encode(JSON.stringify(toPaprikaJson(r, units)))) })),
  );
  return writeZip(files);
}

function fromPaprikaJson(p: PaprikaRecipe): ImportedRecipe | undefined {
  const name = clip(p.name, 200).trim();
  if (!name) return undefined;
  const nutrition: NonNullable<Meal['nutrition']> = {};
  const info = clip(p.nutritional_info, 2000);
  const grab = (re: RegExp) => {
    const m = info.match(re);
    return m ? Number(m[1]) : undefined;
  };
  nutrition.netCarbs = grab(/net carbs?:?\s*([\d.]+)/i);
  nutrition.carbs = grab(/(?:^|\n)\s*(?:total )?carb(?:ohydrate)?s?:?\s*([\d.]+)/i);
  nutrition.fiber = grab(/fib(?:er|re):?\s*([\d.]+)/i);
  nutrition.protein = grab(/protein:?\s*([\d.]+)/i);
  nutrition.fat = grab(/(?:^|\n)\s*(?:total )?fat:?\s*([\d.]+)/i);
  nutrition.calories = grab(/calories:?\s*([\d.]+)/i);
  const hasNutrition = Object.values(nutrition).some((v) => v !== undefined);
  const minutes = clip(p.total_time || p.cook_time, 50).match(/(\d+)\s*(h|hr|hour)?/i);
  const photo = typeof p.photo_data === 'string' && p.photo_data.length < LIMITS.photoBytes * 1.4 ? `data:image/jpeg;base64,${p.photo_data}` : '';
  const diets = clip(p.notes, 2000).match(/^diets?:\s*(.+)$/im)?.[1];

  return {
    name,
    thumbnail: safeImageUrl(photo) || safeImageUrl(p.image_url),
    ingredients: clip(p.ingredients)
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, LIMITS.ingredients)
      .map(parseIngredientLine),
    instructions: clip(p.directions).replace(/\r\n?/g, '\n').trim(),
    tags: diets ? diets.split(',').map((t) => t.trim()).filter(Boolean) : [],
    userTags: Array.isArray(p.categories) ? p.categories.filter((c): c is string => typeof c === 'string').slice(0, 20) : undefined,
    servings: Number.parseInt(clip(p.servings, 20), 10) || undefined,
    readyInMinutes: minutes ? Number(minutes[1]) * (minutes[2] ? 60 : 1) : undefined,
    source: /^https?:\/\//i.test(clip(p.source_url, 2000)) ? clip(p.source_url, 2000) : undefined,
    carbs: nutrition.carbs,
    nutrition: hasNutrition ? nutrition : undefined,
  };
}

async function decodeRecipe(gz: Uint8Array): Promise<ImportedRecipe | undefined> {
  try {
    const json = JSON.parse(new TextDecoder().decode(await gunzip(gz))) as PaprikaRecipe;
    return typeof json === 'object' && json ? fromPaprikaJson(json) : undefined;
  } catch {
    return undefined;
  }
}

/** Read a .paprikarecipes archive or a single .paprikarecipe file. */
export async function parsePaprika(bytes: Uint8Array): Promise<{ recipes: ImportedRecipe[]; failed: number }> {
  const isZip = bytes[0] === 0x50 && bytes[1] === 0x4b;
  const entries = isZip ? (await readZip(bytes, LIMITS.recipes)).filter((f) => f.name.endsWith('.paprikarecipe')).map((f) => f.data) : [bytes];
  const recipes: ImportedRecipe[] = [];
  let failed = 0;
  for (const data of entries.slice(0, LIMITS.recipes)) {
    const r = await decodeRecipe(data);
    if (r) recipes.push(r);
    else failed++;
  }
  return { recipes, failed };
}
