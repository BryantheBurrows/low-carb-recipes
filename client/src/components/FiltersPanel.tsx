// client/src/components/FiltersPanel.tsx
/**
 * Ingredient / cuisine / cook-time filters. Ingredients apply on submit (so we
 * don't spend API quota per keystroke); the selects apply immediately.
 */
import { SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useId, useState, type FormEvent } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { activeFilterCount, CUISINES, EMPTY_FILTERS, parseIngredients, TIME_OPTIONS, type SearchFilters } from '@/lib/filters';

export const selectClass =
  'h-10 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

interface Props {
  value: SearchFilters;
  onChange: (next: SearchFilters) => void;
}

export function FiltersPanel({ value, onChange }: Props) {
  const ids = { panel: useId(), ing: useId(), cuisine: useId(), time: useId() };
  const count = activeFilterCount(value);
  const [open, setOpen] = useState(count > 0);
  const [ingredientText, setIngredientText] = useState(value.ingredients.join(', '));

  // Keep the text box in step with the URL (Back/Forward, "Clear").
  const appliedIngredients = value.ingredients.join(', ');
  useEffect(() => setIngredientText(appliedIngredients), [appliedIngredients]);

  const submitIngredients = (e: FormEvent) => {
    e.preventDefault();
    onChange({ ...value, ingredients: parseIngredients(ingredientText) });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" aria-expanded={open} aria-controls={ids.panel} onClick={() => setOpen((o) => !o)}>
          <SlidersHorizontal aria-hidden="true" /> Filters
          {count > 0 && <Badge className="ml-1 h-5 min-w-5 justify-center px-1.5">{count}</Badge>}
        </Button>
        {value.ingredients.map((i) => (
          <Badge key={i} variant="secondary" className="gap-1">
            with {i}
            <button
              type="button"
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => onChange({ ...value, ingredients: value.ingredients.filter((x) => x !== i) })}
              aria-label={`Remove ingredient filter ${i}`}
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          </Badge>
        ))}
        {value.cuisine && <Badge variant="secondary">{value.cuisine}</Badge>}
        {value.maxTime > 0 && <Badge variant="secondary">≤ {value.maxTime} min</Badge>}
        {count > 0 && (
          <Button variant="ghost" size="sm" onClick={() => onChange(EMPTY_FILTERS)}>
            Clear filters
          </Button>
        )}
      </div>

      {open && (
        <div id={ids.panel} className="grid gap-3 rounded-lg border bg-card p-4 sm:grid-cols-[2fr_1fr_1fr]">
          <form onSubmit={submitIngredients} className="space-y-1">
            <label htmlFor={ids.ing} className="text-sm font-medium">
              Must include ingredients
            </label>
            <div className="flex gap-2">
              <Input
                id={ids.ing}
                value={ingredientText}
                onChange={(e) => setIngredientText(e.target.value)}
                placeholder="e.g. eggs, spinach"
                aria-describedby={`${ids.ing}-hint`}
                maxLength={150}
              />
              <Button type="submit" variant="secondary">
                Apply
              </Button>
            </div>
            <p id={`${ids.ing}-hint`} className="text-xs text-muted-foreground">
              Up to 5, separated by commas.
            </p>
          </form>

          <div className="space-y-1">
            <label htmlFor={ids.cuisine} className="block text-sm font-medium">
              Cuisine
            </label>
            <select
              id={ids.cuisine}
              className={`${selectClass} w-full`}
              value={value.cuisine}
              onChange={(e) => onChange({ ...value, cuisine: e.target.value })}
            >
              <option value="">Any cuisine</option>
              {CUISINES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor={ids.time} className="block text-sm font-medium">
              Cook time
            </label>
            <select
              id={ids.time}
              className={`${selectClass} w-full`}
              value={value.maxTime}
              onChange={(e) => onChange({ ...value, maxTime: Number(e.target.value) })}
            >
              <option value={0}>Any time</option>
              {TIME_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t} min or less
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
