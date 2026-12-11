// client/src/pages/Favorites.tsx
/**
 * Favorites: read entirely from IndexedDB, so this page works fully offline.
 * Client-side filter (text + category) and sort; remove per card (with undo
 * toast) and "clear all" behind a confirmation dialog.
 */
import { ArrowDownUp, Heart, Trash2 } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { MealGrid, MealGridSkeleton } from '@/components/MealGrid';
import { TagManager } from '@/components/TagManager';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import type { FavoriteRecord } from '@/features/favorites/db';
import { tagCounts } from '@/features/favorites/tags';
import { useClearFavorites, useFavorites } from '@/features/favorites/useFavorites';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { buildIndex } from '@/lib/searchIndex';
import { pluralize } from '@/lib/utils';

type SortKey = 'recent' | 'oldest' | 'carbs-asc' | 'name-asc' | 'name-desc';

const sorters: Record<SortKey, (a: FavoriteRecord, b: FavoriteRecord) => number> = {
  recent: (a, b) => b.savedAt - a.savedAt,
  oldest: (a, b) => a.savedAt - b.savedAt,
  'carbs-asc': (a, b) => (a.carbs ?? Infinity) - (b.carbs ?? Infinity),
  'name-asc': (a, b) => a.name.localeCompare(b.name),
  'name-desc': (a, b) => b.name.localeCompare(a.name),
};

const selectClass =
  'h-10 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

export default function Favorites() {
  useDocumentTitle('Favorites');
  const ids = { filter: useId(), category: useId(), sort: useId() };
  const { data: favorites, isPending, isError, error, refetch } = useFavorites();
  const clearAll = useClearFavorites();

  const [text, setText] = useState('');
  // Tag filter lives in the URL (/favorites?tag=meal%20prep) so recipe pages can link to it.
  const [params, setParams] = useSearchParams();
  const tag = params.get('tag') ?? '';
  const setTag = (t: string) => setParams(t ? { tag: t } : {});
  const tags = useMemo(() => tagCounts(favorites ?? []), [favorites]);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState<SortKey>('recent');

  const categories = useMemo(
    () => Array.from(new Set((favorites ?? []).map((f) => f.category).filter(Boolean) as string[])).sort(),
    [favorites],
  );

  const index = useMemo(() => buildIndex(favorites ?? []), [favorites]);

  const visible = useMemo(() => {
    // Full-text search over name, your tags, ingredients, diet labels, cuisine and steps.
    const matches = index.search(text);
    return matches
      .filter((f) => !category || f.category === category)
      .filter((f) => !tag || f.userTags?.includes(tag))
      .sort(sorters[sort]);
  }, [index, text, category, tag, sort]);

  if (isPending) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Favorites</h1>
        <MealGridSkeleton count={4} />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        title="Could not open your favorites"
        message={`Local storage is unavailable (${error.message}). Private browsing modes can block IndexedDB.`}
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Favorites</h1>
          <p className="text-muted-foreground">
            {pluralize(favorites.length, 'saved recipe')} · stored on this device, available offline.
          </p>
        </div>

        {favorites.length > 0 && (
          <div className="flex flex-wrap gap-2">
          <Button variant="outline" asChild>
            <Link to="/data">
              <ArrowDownUp aria-hidden="true" /> Import & export
            </Link>
          </Button>
          <TagManager tags={tags} />
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Trash2 aria-hidden="true" /> Clear all
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Remove all favorites?</DialogTitle>
                <DialogDescription>
                  This deletes {pluralize(favorites.length, 'saved recipe')} from this device, including offline copies.
                  This can't be undone.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button variant="destructive" onClick={() => clearAll.mutate()}>
                    Remove all
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          </div>
        )}
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No favorites yet"
          description="Tap the heart on any recipe to save it here. Saved recipes are available even when you're offline."
        >
          <Button asChild>
            <Link to="/">Browse recipes</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/data">Import recipes</Link>
          </Button>
        </EmptyState>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]" role="group" aria-label="Filter and sort favorites">
            <div className="space-y-1">
              <label htmlFor={ids.filter} className="text-sm font-medium">
                Filter
              </label>
              <Input
                id={ids.filter}
                type="search"
                placeholder="Name, ingredient, tag or step"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label htmlFor={ids.category} className="block text-sm font-medium">
                Category
              </label>
              <select id={ids.category} className={selectClass} value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor={ids.sort} className="block text-sm font-medium">
                Sort by
              </label>
              <select id={ids.sort} className={selectClass} value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                <option value="recent">Recently saved</option>
                <option value="oldest">Oldest first</option>
                <option value="carbs-asc">Fewest carbs</option>
                <option value="name-asc">Name (A–Z)</option>
                <option value="name-desc">Name (Z–A)</option>
              </select>
            </div>
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Browse by tag">
              <Button size="sm" variant={tag ? 'outline' : 'default'} aria-pressed={!tag} onClick={() => setTag('')}>
                All tags
              </Button>
              {tags.map((t) => (
                <Button
                  key={t.tag}
                  size="sm"
                  variant={tag === t.tag ? 'default' : 'outline'}
                  aria-pressed={tag === t.tag}
                  onClick={() => setTag(tag === t.tag ? '' : t.tag)}
                >
                  {t.tag} <span className="text-xs opacity-70">{t.count}</span>
                </Button>
              ))}
            </div>
          )}

          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing {visible.length} of {favorites.length}
          </p>

          {visible.length === 0 ? (
            <EmptyState icon={Heart} title="No matches" description="No favorites match these filters.">
              <Button
                variant="outline"
                onClick={() => {
                  setText('');
                  setCategory('');
                  setTag('');
                }}
              >
                Reset filters
              </Button>
            </EmptyState>
          ) : (
            <MealGrid meals={visible} label="Saved recipes" isPartial={(m) => !(m as FavoriteRecord).complete} />
          )}
        </>
      )}
    </div>
  );
}
