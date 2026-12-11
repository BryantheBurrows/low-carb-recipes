// client/src/pages/CookMode.tsx
/**
 * Cook mode (/meal/:id/cook?servings=N): a distraction-free, step-by-step view.
 *  - First screen: the scaled ingredients as a checklist ("Get ready").
 *  - Then one step at a time in large type, with timer buttons for any times in the step.
 *  - Previous/Next buttons, ← → keys, and a progress bar.
 *  - Keeps the screen on (Screen Wake Lock API) while open, where supported.
 * Works offline for any recipe saved on the device.
 */
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Check, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ErrorState } from '@/components/ErrorState';
import { StepTimers } from '@/components/StepTimers';
import { TimerDock } from '@/components/TimerDock';
import { UnitsToggle } from '@/components/UnitsToggle';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { isRecipeId } from '@/features/data/sanitize';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { loadMeal, toSteps } from '@/lib/loadMeal';
import { measureFor } from '@/lib/quantities';
import { queryKeys } from '@/lib/queryClient';
import { metricizeText, useUnits } from '@/lib/units';

/** Hold a screen wake lock while mounted and the page is visible. */
function useWakeLock(): 'on' | 'unsupported' | 'off' {
  const supported = typeof navigator !== 'undefined' && 'wakeLock' in navigator;
  const [state, setState] = useState<'on' | 'unsupported' | 'off'>(supported ? 'off' : 'unsupported');
  useEffect(() => {
    if (!supported) return;
    let lock: WakeLockSentinel | undefined;
    let cancelled = false;
    const acquire = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        lock = await navigator.wakeLock.request('screen');
        if (cancelled) {
          void lock.release();
          return;
        }
        setState('on');
        lock.addEventListener('release', () => setState('off'));
      } catch {
        setState('off'); // e.g. battery saver
      }
    };
    void acquire();
    // The lock is dropped when the tab is hidden; take it again on return.
    const onVisible = () => document.visibilityState === 'visible' && void acquire();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
      void lock?.release();
    };
  }, [supported]);
  return state;
}

export default function CookMode() {
  const { id = '' } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [units] = useUnits();
  const [index, setIndex] = useState(0); // 0 = ingredients, 1..n = steps
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const wake = useWakeLock();

  const query = useQuery({
    queryKey: [...queryKeys.meal(id), 'detail'],
    queryFn: ({ signal }) => loadMeal(id, signal),
    enabled: isRecipeId(id),
  });
  const meal = query.data?.meal;
  useDocumentTitle(meal ? `Cooking: ${meal.name}` : 'Cook mode');

  const steps = meal ? toSteps(meal.instructions) : [];
  const total = steps.length + 1;
  const wanted = Number(params.get('servings'));
  const servings = meal?.servings && Number.isInteger(wanted) && wanted > 0 && wanted <= 48 ? wanted : meal?.servings;
  const factor = meal?.servings && servings ? servings / meal.servings : 1;
  const exit = () => navigate(`/meal/${id}`);

  // ← / → to move between steps, Esc to leave.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(total - 1, i + 1));
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1));
      if (e.key === 'Escape' && !document.querySelector('[role="dialog"]')) navigate(`/meal/${id}`);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [total, navigate, id]);

  if (!isRecipeId(id)) return <ErrorState title="Recipe not found" message="That recipe link looks invalid." showHomeLink />;
  if (query.isPending) {
    return (
      <div className="container space-y-4 py-8" aria-busy="true">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }
  if (query.isError || !meal) {
    return (
      <div className="container py-8">
        <ErrorState title="Could not open this recipe" message={query.error?.message ?? ''} onRetry={() => void query.refetch()} showHomeLink />
      </div>
    );
  }

  const step = index > 0 ? steps[index - 1]! : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="container flex items-center gap-3 py-3">
          <Button variant="ghost" size="icon" onClick={exit} aria-label="Leave cook mode">
            <X aria-hidden="true" />
          </Button>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{meal.name}</p>
            <p className="text-xs text-muted-foreground">
              {index === 0 ? 'Get ready' : `Step ${index} of ${steps.length}`}
              {servings ? ` · ${servings} servings` : ''}
              {wake === 'on' ? ' · screen stays on' : ''}
            </p>
          </div>
          <span className="hidden text-muted-foreground sm:inline" aria-hidden="true">
            {wake === 'on' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </span>
        </div>
        <div
          className="h-1 bg-muted"
          role="progressbar"
          aria-label="Progress"
          aria-valuemin={0}
          aria-valuemax={steps.length}
          aria-valuenow={index}
          aria-valuetext={index === 0 ? 'Ingredients' : `Step ${index} of ${steps.length}`}
        >
          <div className="h-full bg-primary transition-all" style={{ width: `${(index / Math.max(1, steps.length)) * 100}%` }} />
        </div>
      </header>

      <main id="main" className="container flex-1 py-6 md:py-10" aria-live="polite">
        {index === 0 ? (
          <section aria-labelledby="ready-heading" className="mx-auto max-w-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 id="ready-heading" className="text-2xl font-bold md:text-3xl">
                Get ready
              </h1>
              <UnitsToggle />
            </div>
            <p className="text-muted-foreground">Tick off each ingredient as you set it out.</p>
            <ul className="divide-y rounded-lg border">
              {meal.ingredients.map((ing, i) => (
                <li key={`${ing.name}-${i}`}>
                  <label className="flex cursor-pointer items-center gap-3 p-3 text-lg">
                    <input
                      type="checkbox"
                      className="h-5 w-5 accent-[hsl(var(--primary))]"
                      checked={checked.has(i)}
                      onChange={() =>
                        setChecked((prev) => {
                          const next = new Set(prev);
                          if (next.has(i)) next.delete(i);
                          else next.add(i);
                          return next;
                        })
                      }
                    />
                    <span className={checked.has(i) ? 'text-muted-foreground line-through' : ''}>
                      <span className="font-medium tabular-nums">{measureFor(ing, units, factor)}</span> {ing.name}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section aria-labelledby="step-heading" className="mx-auto max-w-3xl">
            <h1 id="step-heading" className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
              Step {index} of {steps.length}
            </h1>
            <p className="text-2xl leading-relaxed md:text-3xl md:leading-relaxed">{units === 'metric' ? metricizeText(step!) : step}</p>
            <StepTimers step={step!} stepNumber={index} recipeId={meal.id} recipeName={meal.name} size="lg" />
          </section>
        )}
      </main>

      <nav aria-label="Steps" className="sticky bottom-0 border-t bg-background/95 backdrop-blur">
        <div className="container flex items-center gap-3 py-3">
          <Button variant="outline" size="lg" className="flex-1" onClick={() => setIndex((i) => i - 1)} disabled={index === 0}>
            <ArrowLeft aria-hidden="true" /> Previous
          </Button>
          {index < total - 1 ? (
            <Button size="lg" className="flex-1" onClick={() => setIndex((i) => i + 1)}>
              {index === 0 ? 'Start cooking' : 'Next'} <ArrowRight aria-hidden="true" />
            </Button>
          ) : (
            <Button size="lg" className="flex-1" asChild>
              <Link to={`/meal/${id}`}>
                <Check aria-hidden="true" /> Done
              </Link>
            </Button>
          )}
        </div>
      </nav>

      {/* Keep timers visible above the step buttons. */}
      <div className="[&>aside]:bottom-24">
        <TimerDock />
      </div>
    </div>
  );
}
