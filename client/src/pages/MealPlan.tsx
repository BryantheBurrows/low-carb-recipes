// client/src/pages/MealPlan.tsx
/**
 * Weekly meal planner.
 *
 * - Drag a recipe from "Your recipes" onto a day's meal slot, or drag a planned
 *   meal to another slot to move it. Every slot also has an "Add" button, and
 *   every meal a "Move" dialog, so the planner works with keyboard and touch.
 * - Each day shows the carbs one person eats (sum of per-serving net carbs).
 * - Week actions: add everything to the shopping list, download an .ics file,
 *   and per-meal "Add to Google Calendar" links.
 * - Stored in IndexedDB, so it works offline. The week is in the URL (?week=).
 */
import { useQueryClient } from '@tanstack/react-query';
import { CalendarPlus, ChevronLeft, ChevronRight, Download, ListPlus, Minus, MoveRight, Plus, X } from 'lucide-react';
import { useId, useMemo, useState, type DragEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { RECIPE_DRAG_TYPE, RecipePicker, useSavedRecipes } from '@/components/RecipePicker';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import type { MealSlot, PlanEntry } from '@/features/mealPlan/db';
import { googleCalendarUrl, toIcs } from '@/features/mealPlan/ical';
import { dailyCarbs, planToList } from '@/features/mealPlan/plan';
import { useAddToPlan, useMealPlan, useRemoveFromPlan, useUpdatePlanEntry } from '@/features/mealPlan/useMealPlan';
import { addDays, formatDay, isISODate, SLOTS, startOfWeek, toISODate, weekDays } from '@/features/mealPlan/week';
import { putManyOnList } from '@/features/shoppingList/db';
import { LIST_KEY } from '@/features/shoppingList/useShoppingList';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useUnits } from '@/lib/units';
import type { Meal } from '@/lib/types';
import { cn, grams, mealImage, pluralize } from '@/lib/utils';

const ENTRY_DRAG_TYPE = 'application/x-plan-entry-id';
const selectClass =
  'h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

function download(filename: string, type: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function MealPlan() {
  useDocumentTitle('Meal plan');
  const [params, setParams] = useSearchParams();
  const today = toISODate(new Date());
  const weekParam = params.get('week');
  const monday = startOfWeek(isISODate(weekParam) ? weekParam : today);
  const days = weekDays(monday);
  const sunday = days[6]!;

  const plan = useMealPlan(monday, sunday);
  const entries = useMemo(() => plan.data ?? [], [plan.data]);
  const totals = useMemo(() => dailyCarbs(entries), [entries]);
  const { recipes } = useSavedRecipes();
  const add = useAddToPlan();
  const update = useUpdatePlanEntry();
  const [units] = useUnits();
  const queryClient = useQueryClient();

  const goToWeek = (iso: string) => setParams(iso === startOfWeek(today) ? {} : { week: iso });
  const range = `${formatDay(monday, { day: 'numeric', month: 'short' })} – ${formatDay(sunday, { day: 'numeric', month: 'short', year: 'numeric' })}`;

  const placeRecipe = (meal: Meal, date: string, slot: MealSlot) =>
    add.mutate(
      { meal, date, slot },
      {
        onSuccess: () => toast.success(`Planned for ${formatDay(date)}`, { description: meal.name }),
        onError: () => toast.error('Could not add to the plan'),
      },
    );

  const onDrop = (e: DragEvent, date: string, slot: MealSlot) => {
    e.preventDefault();
    const entryId = e.dataTransfer.getData(ENTRY_DRAG_TYPE);
    if (entryId) {
      update.mutate({ id: entryId, date, slot });
      return;
    }
    const recipeId = e.dataTransfer.getData(RECIPE_DRAG_TYPE);
    const meal = recipes.find((r) => r.id === recipeId);
    if (meal) placeRecipe(meal, date, slot);
  };

  const addWeekToList = async () => {
    try {
      const list = planToList(entries);
      await putManyOnList(list);
      await queryClient.invalidateQueries({ queryKey: LIST_KEY });
      toast.success(`Added ${pluralize(list.length, 'recipe')} to the shopping list`, {
        description: 'Servings match the plan for this week.',
      });
    } catch {
      toast.error('Could not update the shopping list');
    }
  };

  const exportIcs = () => {
    const ics = toIcs(entries, { baseUrl: window.location.origin, units, calendarName: `Meal plan ${range}` });
    download(`meal-plan-${monday}.ics`, 'text/calendar', ics);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Meal plan</h1>
          <p className="text-muted-foreground">Drag recipes onto a day, or use “Add”. Saved on this device.</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Plan actions">
          <Button variant="outline" size="sm" onClick={() => void addWeekToList()} disabled={entries.length === 0}>
            <ListPlus aria-hidden="true" /> Add week to shopping list
          </Button>
          <Button variant="outline" size="sm" onClick={exportIcs} disabled={entries.length === 0}>
            <Download aria-hidden="true" /> Download calendar (.ics)
          </Button>
        </div>
      </div>

      <nav className="flex flex-wrap items-center gap-2" aria-label="Week">
        <Button variant="outline" size="icon" onClick={() => goToWeek(addDays(monday, -7))} aria-label="Previous week">
          <ChevronLeft aria-hidden="true" />
        </Button>
        <h2 className="min-w-[12rem] text-center font-semibold" aria-live="polite">
          {range}
        </h2>
        <Button variant="outline" size="icon" onClick={() => goToWeek(addDays(monday, 7))} aria-label="Next week">
          <ChevronRight aria-hidden="true" />
        </Button>
        {monday !== startOfWeek(today) && (
          <Button variant="ghost" size="sm" onClick={() => goToWeek(startOfWeek(today))}>
            This week
          </Button>
        )}
      </nav>

      <div className="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <aside aria-labelledby="tray-heading" className="space-y-2 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
          <h2 id="tray-heading" className="font-semibold">
            Your recipes
          </h2>
          <p className="text-xs text-muted-foreground">Favorites and recently viewed. Drag one onto a meal slot.</p>
          <RecipePicker draggable />
        </aside>

        <ol className="space-y-4" aria-label="Days of the week">
          {days.map((date) => {
            const dayEntries = entries.filter((e) => e.date === date);
            const total = totals.get(date);
            return (
              <li key={date} className={cn('rounded-lg border p-3', date === today && 'border-primary')}>
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">
                    {formatDay(date, { weekday: 'long', day: 'numeric', month: 'short' })}
                    {date === today && <Badge className="ml-2 align-middle">Today</Badge>}
                  </h3>
                  {total && (
                    <span className="text-sm text-muted-foreground" title="Per person: per-serving carbs of each planned meal, added up">
                      {total.estimated ? '≥ ' : '≈ '}
                      {grams(total.grams)} net carbs per person
                    </span>
                  )}
                </div>
                <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
                  {SLOTS.map(({ slot, label }) => (
                    <section
                      key={slot}
                      aria-label={`${label}, ${formatDay(date, { weekday: 'long', day: 'numeric', month: 'long' })}`}
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.dataTransfer.dropEffect = e.dataTransfer.types.includes(ENTRY_DRAG_TYPE) ? 'move' : 'copy';
                      }}
                      onDrop={(e) => onDrop(e, date, slot)}
                      className="min-h-[3rem] rounded-md sm:min-h-[5.5rem] border border-dashed bg-muted/30 p-2 transition-colors [&:has(:focus-visible)]:bg-muted/60"
                    >
                      <div className="mb-1 flex items-center justify-between">
                        <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</h4>
                        <AddToSlotDialog date={date} slot={slot} onPick={(meal) => placeRecipe(meal, date, slot)} />
                      </div>
                      <ul className="space-y-1.5">
                        {dayEntries
                          .filter((e) => e.slot === slot)
                          .map((entry) => (
                            <PlanEntryCard key={entry.id} entry={entry} days={days} />
                          ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function AddToSlotDialog({ date, slot, onPick }: { date: string; slot: MealSlot; onPick: (meal: Meal) => void }) {
  const [open, setOpen] = useState(false);
  const label = SLOTS.find((s) => s.slot === slot)!.label;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-7 px-2" aria-label={`Add ${label.toLowerCase()} on ${formatDay(date, { weekday: 'long', day: 'numeric', month: 'long' })}`}>
          <Plus aria-hidden="true" /> Add
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {label} · {formatDay(date, { weekday: 'long', day: 'numeric', month: 'long' })}
          </DialogTitle>
          <DialogDescription>Pick one of your saved recipes.</DialogDescription>
        </DialogHeader>
        <RecipePicker
          onPick={(meal) => {
            onPick(meal);
            setOpen(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

function PlanEntryCard({ entry, days }: { entry: PlanEntry; days: string[] }) {
  const update = useUpdatePlanEntry();
  const remove = useRemoveFromPlan();
  const [units] = useUnits();
  const carbs = entry.netCarbs ?? entry.carbs;

  return (
    <li
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData(ENTRY_DRAG_TYPE, entry.id);
        e.dataTransfer.effectAllowed = 'move';
      }}
      className="cursor-grab rounded-md border bg-card p-2 text-sm shadow-sm active:cursor-grabbing"
    >
      <div className="flex items-start gap-2">
        <img src={mealImage(entry.thumbnail, 'small')} alt="" className="h-9 w-12 shrink-0 rounded object-cover" loading="lazy" />
        <Link to={`/meal/${entry.recipeId}`} className="line-clamp-2 min-w-0 flex-1 font-medium hover:underline">
          {entry.name}
        </Link>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 shrink-0"
          onClick={() =>
            remove.mutate(entry.id, {
              onSuccess: () => toast(`Removed ${entry.name} from the plan`),
            })
          }
          aria-label={`Remove ${entry.name} from the plan`}
        >
          <X aria-hidden="true" />
        </Button>
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-1">
        <div className="flex items-center" role="group" aria-label={`Servings of ${entry.name}`}>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => update.mutate({ id: entry.id, servings: entry.servings - 1 })}
            disabled={entry.servings <= 1}
            aria-label="Fewer servings"
          >
            <Minus aria-hidden="true" />
          </Button>
          <span className="w-6 text-center text-xs tabular-nums" aria-live="polite" aria-label={`${entry.servings} servings`}>
            {entry.servings}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => update.mutate({ id: entry.id, servings: entry.servings + 1 })}
            disabled={entry.servings >= 48}
            aria-label="More servings"
          >
            <Plus aria-hidden="true" />
          </Button>
        </div>
        {carbs !== undefined && (
          <Badge variant="outline" className="text-[10px]">
            {grams(carbs)} {entry.netCarbs !== undefined ? 'net' : 'carbs'}
          </Badge>
        )}
        <span className="ml-auto flex">
          <MoveDialog entry={entry} days={days} />
          <Button variant="ghost" size="icon" className="h-6 w-6" asChild>
            <a
              href={googleCalendarUrl(entry, { baseUrl: window.location.origin, units })}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Add ${entry.name} to Google Calendar (opens in a new tab)`}
              title="Add to Google Calendar"
            >
              <CalendarPlus aria-hidden="true" />
            </a>
          </Button>
        </span>
      </div>
    </li>
  );
}

/** Keyboard/touch alternative to dragging: pick a new day and meal. */
function MoveDialog({ entry, days }: { entry: PlanEntry; days: string[] }) {
  const ids = { date: useId(), slot: useId() };
  const update = useUpdatePlanEntry();
  const [date, setDate] = useState(entry.date);
  const [slot, setSlot] = useState<MealSlot>(entry.slot);
  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) {
          setDate(entry.date);
          setSlot(entry.slot);
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-6 w-6" aria-label={`Move ${entry.name}`} title="Move">
          <MoveRight aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Move {entry.name}</DialogTitle>
          <DialogDescription>Choose a new day and meal.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor={ids.date} className="text-sm font-medium">
              Day
            </label>
            <Input id={ids.date} type="date" value={date} onChange={(e) => setDate(e.target.value)} list={`${ids.date}-week`} />
            <datalist id={`${ids.date}-week`}>
              {days.map((d) => (
                <option key={d} value={d} />
              ))}
            </datalist>
          </div>
          <div className="space-y-1">
            <label htmlFor={ids.slot} className="text-sm font-medium">
              Meal
            </label>
            <select id={ids.slot} className={selectClass} value={slot} onChange={(e) => setSlot(e.target.value as MealSlot)}>
              {SLOTS.map((s) => (
                <option key={s.slot} value={s.slot}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button disabled={!isISODate(date)} onClick={() => update.mutate({ id: entry.id, date, slot })}>
              Move
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
