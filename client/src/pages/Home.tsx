// client/src/pages/Home.tsx
import { useQuery } from '@tanstack/react-query';
import { SearchX, Shuffle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CategoryChips } from '@/components/CategoryChips';
import { FiltersPanel } from '@/components/FiltersPanel';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { MealGrid, MealGridSkeleton } from '@/components/MealGrid';
import { OfflineLibrary } from '@/components/OfflineLibrary';
import { Button } from '@/components/ui/button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { api, ApiError } from '@/lib/api';
import { activeFilterCount, applyFiltersToParams, filtersFromParams } from '@/lib/filters';
import { queryKeys } from '@/lib/queryClient';
import type { MealList } from '@/lib/types';
import { pluralize } from '@/lib/utils';
import { toast } from 'sonner';

/**
 * Home: category chips + results grid. The URL is the source of truth:
 *   /?q=chicken   -> search by name
 *   /?c=Seafood   -> filter by category
 *   /             -> default browse list (search with empty query)
 */
export default function Home() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const [randomLoading, setRandomLoading] = useState(false);
  const q = params.get('q')?.trim() ?? '';
  const category = q ? '' : (params.get('c') ?? '');
  // Memoised on the query string so the object is stable between renders.
  const paramString = params.toString();
  const filters = useMemo(() => filtersFromParams(new URLSearchParams(paramString)), [paramString]);

  useDocumentTitle(q ? `“${q}”` : category || undefined);

  const query = useQuery<MealList>({
    queryKey: category ? queryKeys.filter(category, filters) : queryKeys.search(q, filters),
    queryFn: ({ signal }) =>
      category ? api.filterByCategory(category, filters, signal) : api.search(q, filters, signal),
    placeholderData: (prev) => prev, // keep old results visible while switching filters
  });

  const online = useOnlineStatus();
  // The server can be unreachable even when the browser thinks it's online.
  const offlineError = query.isError && query.error instanceof ApiError && query.error.offline;

  const heading = q ? `Low-carb results for “${q}”` : category ? `Low-carb ${category.toLowerCase()}` : 'Low-carb recipes';
  const maxCarbs = query.data?.maxCarbs;

  const surpriseMe = async () => {
    setRandomLoading(true);
    try {
      const meal = await api.random();
      navigate(`/meal/${meal.id}`);
    } catch (err) {
      toast.error('Could not fetch a random recipe', {
        description: err instanceof ApiError && err.code ? err.message : 'Check your connection and try again.',
      });
    } finally {
      setRandomLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <section aria-labelledby="home-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 id="home-heading" className="text-2xl font-bold tracking-tight md:text-3xl">
              {heading}
            </h1>
            <p className="text-muted-foreground">
              Every recipe has {maxCarbs ? `${maxCarbs} g` : 'a small amount of'} carbs or less per serving. Search by
              name, or pick a meal type.
            </p>
          </div>
          <Button variant="outline" onClick={() => void surpriseMe()} disabled={randomLoading}>
            <Shuffle aria-hidden="true" />
            {randomLoading ? 'Finding…' : 'Surprise me'}
          </Button>
        </div>

        <CategoryChips
          selected={category}
          // Switching meal type keeps the ingredient/cuisine/time filters.
          onSelect={(c) => setParams(applyFiltersToParams(new URLSearchParams(c ? { c } : {}), filters))}
        />

        <FiltersPanel value={filters} onChange={(next) => setParams(applyFiltersToParams(params, next))} />
      </section>

      {/* Offline with cached results still showing: offer the saved recipes first. */}
      {!online && !offlineError && <OfflineLibrary query={q} />}

      <section aria-labelledby="results-heading" aria-busy={query.isFetching}>
        <h2 id="results-heading" className="sr-only">
          Results
        </h2>
        {/* Polite live region announces result counts after each search/filter. */}
        <p className="mb-3 text-sm text-muted-foreground" aria-live="polite">
          {query.isSuccess && !query.isPlaceholderData && pluralize(query.data.meals.length, 'recipe')}
        </p>

        {query.isPending ? (
          <MealGridSkeleton />
        ) : offlineError ? (
          <OfflineLibrary query={q} />
        ) : query.isError ? (
          <ErrorState
            title={query.error instanceof ApiError && query.error.code === 'quota_exhausted' ? 'New recipes are paused for today' : undefined}
            message={query.error.message}
            offline={query.error instanceof ApiError && query.error.offline}
            showSavedLink={query.error instanceof ApiError && Boolean(query.error.code)}
            onRetry={query.error instanceof ApiError && query.error.code ? undefined : () => void query.refetch()}
          />
        ) : query.data.meals.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No recipes found"
            description={
              activeFilterCount(filters) > 0
                ? 'No low-carb recipes matched these filters. Try removing an ingredient or allowing more cook time.'
                : q
                  ? `No low-carb recipes matched “${q}”. Try a different dish or ingredient, like “salmon” or “cauliflower”.`
                  : 'Nothing here yet.'
            }
          >
            <Button variant="outline" onClick={() => setParams({})}>
              Clear search and filters
            </Button>
          </EmptyState>
        ) : (
          <div className={query.isPlaceholderData ? 'opacity-60 transition-opacity' : undefined}>
            <MealGrid meals={query.data.meals} label={heading} />
          </div>
        )}
      </section>
    </div>
  );
}
