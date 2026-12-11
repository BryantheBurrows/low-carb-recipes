// client/src/features/data/types.ts
import type { Meal } from '@/lib/types';

/** A recipe read from an import file, before it is saved. `id` is kept only for this app's own exports. */
export interface ImportedRecipe extends Omit<Meal, 'id'> {
  id?: string;
  userTags?: string[];
}

/** Limits for untrusted import files. */
export const LIMITS = {
  fileBytes: 25 * 1024 * 1024,
  recipes: 2000,
  text: 20_000,
  ingredients: 150,
  photoBytes: 1_500_000,
} as const;

export const clip = (s: unknown, max: number = LIMITS.text): string => (typeof s === 'string' ? s.slice(0, max) : '');

/** Only http(s) and image data URLs may be used as pictures. */
export function safeImageUrl(url: unknown): string {
  if (typeof url !== 'string') return '';
  if (/^https?:\/\//i.test(url) && url.length < 2000) return url;
  if (/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=]+$/i.test(url) && url.length < LIMITS.photoBytes * 1.4) return url;
  return '';
}
