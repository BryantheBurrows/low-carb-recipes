// client/src/components/RecipePicker.tsx
/**
 * Searchable list of recipes saved on this device (complete favorites +
 * recently viewed), used by the meal planner. Items can be dragged onto the
 * calendar, or picked with a click / Enter (the keyboard and touch path).
 */
import { useQuery } from '@tanstack/react-query';
import { GripVertical } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { favoriteToMeal } from '@/features/favorites/db';
import { getAllRecent } from '@/features/favorites/recent';
import { useFavorites } from '@/features/favorites/useFavorites';
import { queryKeys } from '@/lib/queryClient';
import { buildIndex } from '@/lib/searchIndex';
import type { Meal } from '@/lib/types';
import { grams, mealImage } from '@/lib/utils';

/** MIME-like type used for drag data (a recipe id). */
export const RECIPE_DRAG_TYPE = 'application/x-recipe-id';

/** Every full recipe saved on this device, favorites first. */
export function useSavedRecipes(): { recipes: Meal[]; isPending: boolean } {
  const favorites = useFavorites();
  const recent = useQuery({ queryKey: queryKeys.recent, queryFn: getAllRecent, networkMode: 'always' });
  const recipes = useMemo(() => {
    const out: Meal[] = (favorites.data ?? []).filter((f) => f.complete).map(favoriteToMeal);
    const seen = new Set(out.map((m) => m.id));
    for (const r of recent.data ?? []) {
      if (seen.has(r.id)) continue;
      const { viewedAt: _viewedAt, ...meal } = r;
      out.push(meal);
    }
    return out;
  }, [favorites.data, recent.data]);
  return { recipes, isPending: favorites.isPending || recent.isPending };
}

interface Props {
  onPick?: (meal: Meal) => void;
  /** Allow dragging items (the sidebar tray). */
  draggable?: boolean;
  className?: string;
}

export function RecipePicker({ onPick, draggable, className }: Props) {
  const searchId = useId();
  const { recipes, isPending } = useSavedRecipes();
  const [text, setText] = useState('');
  const index = useMemo(() => buildIndex(recipes), [recipes]);
  const visible = index.search(text);

  return (
    <div className={className}>
      <label htmlFor={searchId} className="sr-only">
        Search your saved recipes
      </label>
      <Input id={searchId} type="search" placeholder="Search saved recipes" value={text} onChange={(e) => setText(e.target.value)} />
      {isPending ? null : recipes.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">
          No saved recipes yet. Open or favorite recipes from <Link to="/" className="text-primary underline-offset-4 hover:underline">Browse</Link>{' '}
          and they’ll appear here.
        </p>
      ) : (
        <ul className="mt-3 space-y-1" aria-label="Saved recipes">
          {visible.length === 0 && <li className="text-sm text-muted-foreground">No matches.</li>}
          {visible.map((m) => (
            <li
              key={m.id}
              draggable={draggable}
              onDragStart={(e) => {
                e.dataTransfer.setData(RECIPE_DRAG_TYPE, m.id);
                e.dataTransfer.effectAllowed = 'copy';
              }}
              className={draggable ? 'cursor-grab active:cursor-grabbing' : undefined}
            >
              <button
                type="button"
                onClick={() => onPick?.(m)}
                className="flex w-full items-center gap-2 rounded-md p-1.5 text-left text-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {draggable && <GripVertical className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
                <img src={mealImage(m.thumbnail, 'small')} alt="" className="h-9 w-12 shrink-0 rounded object-cover" loading="lazy" />
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 font-medium">{m.name}</span>
                  {m.carbs !== undefined && <span className="text-xs text-muted-foreground">{grams(m.carbs)} carbs</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
