// client/src/features/data/markdown.ts
/**
 * Markdown export and import. Export writes one document with every recipe;
 * import reads that format back, and also simple hand-written recipes:
 *
 *   # Recipe name
 *   Serves 4 · Ready in 20 min            (optional)
 *   Tags: quick, meal prep                (optional)
 *   ## Ingredients
 *   - 2 tbsp butter
 *   ## Instructions                       ("Directions", "Method", "Steps" also work)
 *   1. Heat the pan.
 *
 * Several recipes can be in one file: each starts at a "# " heading.
 */
import { measureFor } from '@/lib/quantities';
import type { Meal } from '@/lib/types';
import type { UnitSystem } from '@/lib/units';
import { parseIngredientLine } from './ingredientParser';
import { clip, LIMITS, safeImageUrl, type ImportedRecipe } from './types';

type Exportable = Meal & { userTags?: string[] };

export function toMarkdown(recipes: Exportable[], units: UnitSystem, baseUrl?: string): string {
  const parts = recipes.map((r) => {
    const meta = [
      r.category && `Meal type: ${r.category}`,
      r.area && `Cuisine: ${r.area}`,
      r.servings && `Serves ${r.servings}`,
      r.readyInMinutes && `Ready in ${r.readyInMinutes} min`,
    ].filter(Boolean);
    const n = r.nutrition;
    const nutrition = n
      ? [
          n.netCarbs !== undefined && `net carbs ${n.netCarbs} g`,
          n.carbs !== undefined && `carbs ${n.carbs} g`,
          n.fiber !== undefined && `fiber ${n.fiber} g`,
          n.protein !== undefined && `protein ${n.protein} g`,
          n.fat !== undefined && `fat ${n.fat} g`,
          n.calories !== undefined && `${Math.round(n.calories)} kcal`,
        ].filter(Boolean)
      : [];
    const steps = r.instructions.split(/\r?\n+/).map((s) => s.trim()).filter(Boolean);
    return [
      `# ${r.name}`,
      '',
      meta.length ? meta.join(' · ') : '',
      nutrition.length ? `Nutrition per serving: ${nutrition.join(', ')}` : '',
      r.tags.length ? `Diets: ${r.tags.join(', ')}` : '',
      r.userTags?.length ? `Tags: ${r.userTags.join(', ')}` : '',
      r.source ? `Source: ${r.source}` : '',
      baseUrl && !r.id.startsWith('local-') ? `Link: ${baseUrl.replace(/\/$/, '')}/meal/${r.id}` : '',
      r.thumbnail && !r.thumbnail.startsWith('data:') ? `Image: ${r.thumbnail}` : '',
      '',
      '## Ingredients',
      '',
      ...r.ingredients.map((i) => `- ${measureFor(i, units)} ${i.name}`.replace(/\s+/g, ' ').trimEnd()),
      '',
      '## Instructions',
      '',
      ...steps.map((s, i) => `${i + 1}. ${s}`),
    ]
      .filter((line, i, all) => !(line === '' && all[i - 1] === ''))
      .join('\n');
  });
  return parts.join('\n\n---\n\n') + '\n';
}

const SECTION = {
  ingredients: /^(ingredients?|zutaten|ingrédients)$/i,
  instructions: /^(instructions?|directions?|method|steps|preparation|zubereitung)$/i,
};

export function parseMarkdown(text: string): ImportedRecipe[] {
  const recipes: ImportedRecipe[] = [];
  const blocks = text.replace(/\r\n?/g, '\n').split(/^# (?!#)/m).slice(1);
  for (const block of blocks.slice(0, LIMITS.recipes)) {
    const lines = block.split('\n');
    const name = clip(lines[0]?.trim(), 200);
    if (!name) continue;
    const r: ImportedRecipe = { name, thumbnail: '', instructions: '', ingredients: [], tags: [] };
    const steps: string[] = [];
    let section: 'meta' | 'ingredients' | 'instructions' = 'meta';
    for (const rawLine of lines.slice(1)) {
      const line = rawLine.trim();
      if (!line || /^-{3,}$/.test(line)) continue;
      const heading = line.match(/^#{2,6}\s+(.*?)\s*:?$/);
      if (heading) {
        section = SECTION.ingredients.test(heading[1]!) ? 'ingredients' : SECTION.instructions.test(heading[1]!) ? 'instructions' : section;
        continue;
      }
      if (section === 'ingredients') {
        if (r.ingredients.length < LIMITS.ingredients) r.ingredients.push(parseIngredientLine(line.replace(/^[-*•]\s*(\[[ x]\]\s*)?/, '')));
      } else if (section === 'instructions') {
        steps.push(line.replace(/^(\d+[.)]|[-*•])\s*/, ''));
      } else {
        readMetaLine(r, line);
      }
    }
    r.instructions = clip(steps.join('\n'));
    recipes.push(r);
  }
  return recipes;
}

function readMetaLine(r: ImportedRecipe, line: string) {
  const list = (s: string) => s.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 20);
  let m: RegExpMatchArray | null;
  if ((m = line.match(/^tags?:\s*(.+)$/i))) r.userTags = list(m[1]!);
  else if ((m = line.match(/^diets?:\s*(.+)$/i))) r.tags = list(m[1]!);
  else if ((m = line.match(/^source:\s*(\S+)/i))) r.source = /^https?:\/\//i.test(m[1]!) ? m[1] : undefined;
  else if ((m = line.match(/^image:\s*(\S+)/i))) r.thumbnail = safeImageUrl(m[1]);
  else {
    if ((m = line.match(/serves\s+(\d+)|servings?:\s*(\d+)/i))) r.servings = Number(m[1] ?? m[2]);
    if ((m = line.match(/ready in\s+(\d+)\s*min|(?:total )?time:\s*(\d+)\s*min/i))) r.readyInMinutes = Number(m[1] ?? m[2]);
    if ((m = line.match(/meal type:\s*([^·]+)/i))) r.category = m[1]!.trim();
    if ((m = line.match(/cuisine:\s*([^·]+)/i))) r.area = m[1]!.trim();
    if ((m = line.match(/net carbs\s+([\d.]+)\s*g/i))) r.nutrition = { ...r.nutrition, netCarbs: Number(m[1]) };
    if ((m = line.match(/(?<!net )\bcarbs\s+([\d.]+)\s*g/i))) {
      r.nutrition = { ...r.nutrition, carbs: Number(m[1]) };
      r.carbs = Number(m[1]);
    }
    if ((m = line.match(/fiber\s+([\d.]+)\s*g/i))) r.nutrition = { ...r.nutrition, fiber: Number(m[1]) };
    if ((m = line.match(/protein\s+([\d.]+)\s*g/i))) r.nutrition = { ...r.nutrition, protein: Number(m[1]) };
    if ((m = line.match(/fat\s+([\d.]+)\s*g/i))) r.nutrition = { ...r.nutrition, fat: Number(m[1]) };
    if ((m = line.match(/(\d+)\s*kcal/i))) r.nutrition = { ...r.nutrition, calories: Number(m[1]) };
  }
}
