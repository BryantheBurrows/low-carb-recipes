// client/src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** shadcn/ui helper: merge conditional class names, resolving Tailwind conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Spoonacular recipe images end in "-<w>x<h>.<ext>" and come in fixed sizes;
 * swap the suffix to pick one. 'full' leaves the URL as returned.
 */
const IMAGE_SIZES = { small: '312x231', medium: '556x370', large: '636x393' } as const;

export function mealImage(url: string, size: keyof typeof IMAGE_SIZES | 'full' = 'full'): string {
  if (!url || size === 'full') return url;
  return url.replace(/-\d+x\d+\.(jpg|jpeg|png)$/i, `-${IMAGE_SIZES[size]}.$1`);
}

/** "12.5" -> "12.5 g"; rounds to whole grams from 10 g up. */
export function grams(value: number | undefined): string {
  if (value === undefined) return '–';
  return `${value >= 10 ? Math.round(value) : Math.round(value * 10) / 10} g`;
}

export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
