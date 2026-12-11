// client/src/components/AddToPlanButton.tsx
/** "Add to meal plan" dialog on a recipe: pick a day and meal; servings come from the recipe page. */
import { CalendarPlus } from 'lucide-react';
import { useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import type { MealSlot } from '@/features/mealPlan/db';
import { useAddToPlan } from '@/features/mealPlan/useMealPlan';
import { formatDay, isISODate, SLOTS, startOfWeek, toISODate } from '@/features/mealPlan/week';
import type { Meal } from '@/lib/types';

const selectClass =
  'h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

/** A sensible default meal for a recipe's meal type. */
function guessSlot(meal: Meal): MealSlot {
  const c = (meal.category ?? '').toLowerCase();
  if (/breakfast|morning|brunch/.test(c)) return 'breakfast';
  if (/snack|appetizer|dessert|drink/.test(c)) return 'snack';
  if (/lunch|salad|soup/.test(c)) return 'lunch';
  return 'dinner';
}

export function AddToPlanButton({ meal, servings }: { meal: Meal; servings?: number }) {
  const ids = { date: useId(), slot: useId() };
  const navigate = useNavigate();
  const add = useAddToPlan();
  const [date, setDate] = useState(() => toISODate(new Date()));
  const [slot, setSlot] = useState<MealSlot>(() => guessSlot(meal));

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <CalendarPlus aria-hidden="true" /> Add to meal plan
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add to meal plan</DialogTitle>
          <DialogDescription>
            {meal.name}
            {servings ? ` · ${servings} servings` : ''}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor={ids.date} className="text-sm font-medium">
              Day
            </label>
            <Input id={ids.date} type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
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
            <Button
              disabled={!isISODate(date)}
              onClick={() =>
                add.mutate(
                  { meal, date, slot, servings },
                  {
                    onSuccess: () =>
                      toast.success(`Planned for ${formatDay(date, { weekday: 'long', day: 'numeric', month: 'short' })}`, {
                        action: { label: 'View plan', onClick: () => navigate(`/plan?week=${startOfWeek(date)}`) },
                      }),
                    onError: () => toast.error('Could not add to the plan'),
                  },
                )
              }
            >
              Add to plan
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
