// client/src/components/MealGrid.tsx
import type { MealSummary } from '@/lib/types';
import { MealCard, MealCardSkeleton } from './MealCard';

const gridClass = 'grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

interface Props {
  meals: MealSummary[];
  label: string;
  isPartial?: (meal: MealSummary) => boolean;
}

export function MealGrid({ meals, label, isPartial }: Props) {
  return (
    <ul className={gridClass} aria-label={label}>
      {meals.map((meal, i) => (
        <li key={meal.id} className="flex">
          <div className="w-full">
            <MealCard meal={meal} priority={i < 4} partial={isPartial?.(meal)} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function MealGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading recipes…</span>
      <div className={gridClass}>
        {Array.from({ length: count }, (_, i) => (
          <MealCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
