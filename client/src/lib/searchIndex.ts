// client/src/lib/searchIndex.ts
/**
 * A small in-memory full-text index for recipes saved on the device
 * (favorites and recently viewed), so they can be searched offline.
 *
 * - Fields are weighted: name 5, your tags 4, ingredients 3, diet labels 2,
 *   meal type / cuisine 2, instructions 1.
 * - Every query word must match (AND); a query word matches any indexed word
 *   it is a prefix of ("spin" -> "spinach"), with a bonus for exact words.
 * - Results are ordered by score.
 *
 * Built in a few milliseconds for hundreds of recipes, so it is simply rebuilt
 * when the data changes (useMemo) instead of being persisted.
 */
import type { Meal, MealSummary } from './types';

export type Searchable = MealSummary & Partial<Pick<Meal, 'ingredients' | 'instructions' | 'tags'>> & { userTags?: string[] };

const FIELD_WEIGHTS = { name: 5, userTags: 4, ingredients: 3, tags: 2, meta: 2, instructions: 1 } as const;

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // strip accents: "jalapeño" -> "jalapeno"
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1);
}

export interface SearchIndex<T extends Searchable> {
  search(query: string): T[];
}

export function buildIndex<T extends Searchable>(items: T[]): SearchIndex<T> {
  // For each item: word -> best field weight it appears in.
  const docs = items.map((item) => {
    const words = new Map<string, number>();
    const add = (text: string | undefined, weight: number) => {
      for (const w of tokenize(text ?? '')) words.set(w, Math.max(words.get(w) ?? 0, weight));
    };
    add(item.name, FIELD_WEIGHTS.name);
    add(item.userTags?.join(' '), FIELD_WEIGHTS.userTags);
    add(item.ingredients?.map((i) => i.name).join(' '), FIELD_WEIGHTS.ingredients);
    add(item.tags?.join(' '), FIELD_WEIGHTS.tags);
    add(`${item.category ?? ''} ${item.area ?? ''}`, FIELD_WEIGHTS.meta);
    add(item.instructions, FIELD_WEIGHTS.instructions);
    return { item, words };
  });

  return {
    search(query: string): T[] {
      const terms = tokenize(query);
      if (terms.length === 0) return items;
      const scored: { item: T; score: number }[] = [];
      for (const doc of docs) {
        let total = 0;
        for (const term of terms) {
          let best = 0;
          for (const [word, weight] of doc.words) {
            if (word === term) best = Math.max(best, weight * 1.5);
            else if (word.startsWith(term)) best = Math.max(best, weight);
          }
          if (best === 0) {
            total = 0;
            break;
          }
          total += best;
        }
        if (total > 0) scored.push({ item: doc.item, score: total });
      }
      return scored.sort((a, b) => b.score - a.score).map((s) => s.item);
    },
  };
}
