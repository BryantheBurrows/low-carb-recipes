// client/src/pages/Details.tsx
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ChefHat, Clock, ExternalLink, Expand, Users, Youtube } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AddToListButton } from '@/components/AddToListButton';
import { AddToPlanButton } from '@/components/AddToPlanButton';
import { ErrorState } from '@/components/ErrorState';
import { FavoriteButton } from '@/components/FavoriteButton';
import { ServingsStepper } from '@/components/ServingsStepper';
import { StepTimers } from '@/components/StepTimers';
import { StoreFinder } from '@/components/StoreFinder';
import { TagEditor } from '@/components/TagEditor';
import { UnitsToggle } from '@/components/UnitsToggle';
import { Badge, badgeVariants } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { updateFavoriteDetails } from '@/features/favorites/db';
import { saveRecent } from '@/features/favorites/recent';
import { isRecipeId } from '@/features/data/sanitize';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { ApiError } from '@/lib/api';
import { loadMeal, toSteps } from '@/lib/loadMeal';
import { queryKeys } from '@/lib/queryClient';
import type { Meal } from '@/lib/types';
import { measureFor } from '@/lib/quantities';
import { metricizeText, useUnits } from '@/lib/units';
import { grams, mealImage } from '@/lib/utils';

export default function Details() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [units] = useUnits();
  // Chosen servings for scaling; undefined = the recipe's own count.
  const [servings, setServings] = useState<number | undefined>(undefined);
  useEffect(() => setServings(undefined), [id]);

  const query = useQuery({
    queryKey: [...queryKeys.meal(id), 'detail'],
    queryFn: ({ signal }) => loadMeal(id, signal),
    enabled: isRecipeId(id),
  });

  const meal = query.data?.meal;
  useDocumentTitle(meal?.name);

  // Seed the plain meal cache (used by favorite toggles) and keep any saved
  // favorite's offline copy fresh with the latest details.
  useEffect(() => {
    if (meal && query.data?.source === 'network') {
      queryClient.setQueryData(queryKeys.meal(meal.id), meal);
      void updateFavoriteDetails(meal).catch(() => undefined);
      // Keep a copy so this recipe opens offline later, favorited or not.
      void saveRecent(meal)
        .then(() => queryClient.invalidateQueries({ queryKey: queryKeys.recent }))
        .catch(() => undefined);
    }
  }, [meal, query.data?.source, queryClient]);

  if (!isRecipeId(id)) {
    return <ErrorState title="Recipe not found" message="That recipe link looks invalid." showHomeLink />;
  }
  if (query.isPending) return <DetailsSkeleton />;
  if (query.isError) {
    const err = query.error;
    const notFound = err instanceof ApiError && err.status === 404;
    return (
      <ErrorState
        title={notFound ? 'Recipe not found' : 'Could not load this recipe'}
        message={
          notFound
            ? "We couldn't find that recipe. It may have been removed."
            : err instanceof ApiError && err.offline
              ? "This recipe isn't saved for offline use yet. Recipes you've opened before and your favorites work offline."
              : err.message
        }
        offline={err instanceof ApiError && err.offline}
        onRetry={notFound ? undefined : () => void query.refetch()}
        showHomeLink
      />
    );
  }

  const m = query.data.meal;
  const steps = toSteps(m.instructions);
  const targetServings = servings ?? m.servings;
  const factor = m.servings && targetServings ? targetServings / m.servings : 1;

  return (
    <article className="space-y-6" aria-labelledby="meal-title">
      <Button variant="ghost" size="sm" className="-ml-2" onClick={() => (history.length > 1 ? navigate(-1) : navigate('/'))}>
        <ArrowLeft aria-hidden="true" /> Back
      </Button>

      {query.data.source === 'local' && (
        <p role="status" className="rounded-md border border-dashed bg-muted/50 px-4 py-2 text-sm text-muted-foreground">
          An imported recipe, saved only on this device. Removing it from favorites deletes it.
        </p>
      )}
      {query.data.source !== 'network' && query.data.source !== 'local' && (
        <p role="status" className="rounded-md border border-dashed bg-muted/50 px-4 py-2 text-sm text-muted-foreground">
          {query.data.source === 'favorites'
            ? "Showing the offline copy saved in your favorites."
            : "Showing the offline copy saved when you last opened this recipe."}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <Dialog>
          <DialogTrigger asChild>
            <button
              type="button"
              className="group relative overflow-hidden rounded-lg bg-muted lg:sticky lg:top-24 lg:self-start"
              aria-label={`Enlarge photo of ${m.name}`}
            >
              <img
                src={mealImage(m.thumbnail, 'large')}
                alt={`Photo of ${m.name}`}
                width={636}
                height={393}
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-background/80 p-2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl p-2">
            <DialogTitle className="sr-only">{m.name}</DialogTitle>
            <DialogDescription className="sr-only">Full-size photo</DialogDescription>
            <img src={mealImage(m.thumbnail, 'large')} alt={`Photo of ${m.name}`} className="w-full rounded-md" />
          </DialogContent>
        </Dialog>

        <div className="space-y-6">
          <header className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {m.category && (
                <Link to={`/?c=${encodeURIComponent(m.category)}`} className={badgeVariants()} aria-label={`More ${m.category} recipes`}>
                  {m.category}
                </Link>
              )}
              {m.area && <Badge variant="outline">{m.area}</Badge>}
              {m.tags.map((t) => (
                <Badge key={t} variant="secondary">
                  #{t}
                </Badge>
              ))}
            </div>
            <h1 id="meal-title" className="text-3xl font-bold tracking-tight md:text-4xl">
              {m.name}
            </h1>
            {(m.readyInMinutes !== undefined || m.servings !== undefined) && (
              <p className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                {m.readyInMinutes !== undefined && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-4 w-4" aria-hidden="true" /> Ready in {m.readyInMinutes} min
                  </span>
                )}
                {m.servings !== undefined && (
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-4 w-4" aria-hidden="true" /> Serves {m.servings}
                  </span>
                )}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <Button asChild>
                <Link to={`/meal/${m.id}/cook${targetServings && targetServings !== m.servings ? `?servings=${targetServings}` : ''}`}>
                  <ChefHat aria-hidden="true" /> Cook mode
                </Link>
              </Button>
              <FavoriteButton meal={m} withLabel />
              <AddToPlanButton meal={m} servings={targetServings} />
              <AddToListButton meal={m} servings={targetServings} />
              <StoreFinder meal={m} factor={factor} />
              {m.youtube && (
                <Button variant="outline" asChild>
                  <a href={m.youtube} target="_blank" rel="noopener noreferrer">
                    <Youtube aria-hidden="true" /> Watch on YouTube
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              )}
              {m.source && (
                <Button variant="ghost" asChild>
                  <a href={m.source} target="_blank" rel="noopener noreferrer">
                    <ExternalLink aria-hidden="true" /> Original source
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              )}
            </div>
          </header>

          <TagEditor meal={m} />

          {m.nutrition && <NutritionPanel nutrition={m.nutrition} />}

          <Card>
            <CardHeader className="flex-row flex-wrap items-center justify-between gap-3 space-y-0">
              {/* A real h2 keeps the heading outline correct (CardTitle renders an h3). */}
              <h2 className="text-lg font-semibold leading-tight">
                Ingredients <span className="text-sm font-normal text-muted-foreground">({m.ingredients.length})</span>
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {m.servings !== undefined && targetServings !== undefined && (
                  <ServingsStepper value={targetServings} original={m.servings} onChange={setServings} />
                )}
                <UnitsToggle />
              </div>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {m.ingredients.map((ing, i) => (
                  <li key={`${ing.name}-${i}`} className="flex items-baseline justify-between gap-3 border-b border-dashed pb-2">
                    <span className="font-medium">{ing.name}</span>
                    <span className="text-right text-sm tabular-nums text-muted-foreground">{measureFor(ing, units, factor)}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <section aria-labelledby="instructions-heading" className="space-y-3">
            <h2 id="instructions-heading" className="text-xl font-semibold">
              Instructions
            </h2>
            <ol className="space-y-4">
              {steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="leading-relaxed">{units === 'metric' ? metricizeText(step) : step}</p>
                    <StepTimers step={step} stepNumber={i + 1} recipeId={m.id} recipeName={m.name} />
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <p>
            <Link to="/" className="text-sm text-primary underline-offset-4 hover:underline">
              Browse more recipes
            </Link>
          </p>
        </div>
      </div>
    </article>
  );
}

/** Per-serving macros, with net carbs first since that's what low-carb eaters track. */
function NutritionPanel({ nutrition: n }: { nutrition: NonNullable<Meal['nutrition']> }) {
  const items = [
    { label: 'Net carbs', value: grams(n.netCarbs), highlight: true },
    { label: 'Total carbs', value: grams(n.carbs) },
    { label: 'Fiber', value: grams(n.fiber) },
    { label: 'Protein', value: grams(n.protein) },
    { label: 'Fat', value: grams(n.fat) },
    { label: 'Calories', value: n.calories !== undefined ? `${Math.round(n.calories)} kcal` : '–' },
  ];
  return (
    <section aria-labelledby="nutrition-heading" className="rounded-lg border bg-card p-4">
      <h2 id="nutrition-heading" className="mb-3 text-lg font-semibold">
        Nutrition <span className="text-sm font-normal text-muted-foreground">(per serving)</span>
      </h2>
      <dl className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {items.map((item) => (
          <div
            key={item.label}
            className={item.highlight ? 'rounded-md bg-primary/10 p-2 text-center' : 'rounded-md bg-muted p-2 text-center'}
          >
            <dt className="text-xs text-muted-foreground">{item.label}</dt>
            <dd className={item.highlight ? 'text-lg font-bold text-primary' : 'text-lg font-semibold'}>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function DetailsSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-6">
      <span className="sr-only">Loading recipe…</span>
      <Skeleton className="h-9 w-20" />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <Skeleton className="aspect-[4/3] w-full rounded-lg" />
        <div className="space-y-4">
          <div className="flex gap-2">
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-5 w-16 rounded-full" />
          </div>
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-56 w-full" />
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
