// client/src/components/TagEditor.tsx
/**
 * Your own tags for a recipe ("meal prep", "kids love it"). Adding a tag also
 * saves the recipe to favorites, where tags live. Works offline (IndexedDB).
 */
import { Plus, Tag, X } from 'lucide-react';
import { useId, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { normalizeTag, tagCounts } from '@/features/favorites/tags';
import { useFavorites, useSetTags } from '@/features/favorites/useFavorites';
import type { Meal } from '@/lib/types';

export function TagEditor({ meal }: { meal: Meal }) {
  const ids = { input: useId(), list: useId() };
  const { data: favorites } = useFavorites();
  const setTags = useSetTags();
  const [text, setText] = useState('');

  const current = useMemo(() => favorites?.find((f) => f.id === meal.id)?.userTags ?? [], [favorites, meal.id]);
  const suggestions = useMemo(
    () => tagCounts(favorites ?? []).map((t) => t.tag).filter((t) => !current.includes(t)),
    [favorites, current],
  );

  const add = (e: FormEvent) => {
    e.preventDefault();
    const tag = normalizeTag(text);
    if (!tag) return;
    setTags.mutate({ meal, tags: [...current, tag] });
    setText('');
  };

  return (
    <section aria-labelledby={`${ids.input}-heading`} className="space-y-2">
      <h2 id={`${ids.input}-heading`} className="flex items-center gap-2 text-sm font-semibold">
        <Tag className="h-4 w-4" aria-hidden="true" /> Your tags
      </h2>
      <ul className="flex flex-wrap gap-2" aria-label="Tags on this recipe">
        {current.length === 0 && <li className="text-sm text-muted-foreground">No tags yet.</li>}
        {current.map((t) => (
          <li key={t} className="inline-flex items-center gap-1 rounded-full border bg-secondary px-2.5 py-0.5 text-xs font-medium">
            <Link to={`/favorites?tag=${encodeURIComponent(t)}`} className="hover:underline" aria-label={`Favorites tagged ${t}`}>
              {t}
            </Link>
            <button
              type="button"
              onClick={() => setTags.mutate({ meal, tags: current.filter((x) => x !== t) })}
              className="rounded-full p-0.5 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Remove tag ${t}`}
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <form onSubmit={add} className="flex max-w-sm gap-2">
        <label htmlFor={ids.input} className="sr-only">
          Add a tag
        </label>
        <Input
          id={ids.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a tag, e.g. meal prep"
          list={ids.list}
          maxLength={30}
          className="h-9"
        />
        <datalist id={ids.list}>
          {suggestions.map((t) => (
            <option key={t} value={t} />
          ))}
        </datalist>
        <Button type="submit" size="sm" variant="secondary" disabled={!normalizeTag(text) || setTags.isPending}>
          <Plus aria-hidden="true" /> Add
        </Button>
      </form>
      {current.length === 0 && (
        <p className="text-xs text-muted-foreground">Adding a tag also saves this recipe to your favorites.</p>
      )}
    </section>
  );
}
