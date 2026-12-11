// client/src/components/MealCard.tsx
import { Clock, CloudOff, ImageOff } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { MealSummary } from '@/lib/types';
import { grams, mealImage } from '@/lib/utils';
import { FavoriteButton } from './FavoriteButton';

interface Props {
  meal: MealSummary;
  /** Only meaningful on the Favorites page. */
  partial?: boolean;
  /** Load eagerly for above-the-fold cards. */
  priority?: boolean;
}

/**
 * Uses the "stretched link" pattern: the title link's ::after covers the card,
 * so the whole card is clickable while the favorite button stays a separate,
 * focusable control (no nested interactive elements).
 */
export function MealCard({ meal, partial, priority }: Props) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Card className="group relative flex flex-col overflow-hidden transition-shadow focus-within:ring-2 focus-within:ring-ring hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {imgFailed || !meal.thumbnail ? (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <ImageOff className="h-8 w-8" aria-hidden="true" />
            <span className="sr-only">Image unavailable</span>
          </div>
        ) : (
          <img
            src={mealImage(meal.thumbnail, 'medium')}
            alt={`Photo of ${meal.name}`}
            width={500}
            height={375}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 font-semibold leading-snug">
          <Link
            to={`/meal/${meal.id}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-0"
          >
            {meal.name}
          </Link>
        </h3>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {meal.carbs !== undefined && (
            <Badge title="Carbohydrates per serving">{grams(meal.carbs)} carbs</Badge>
          )}
          {meal.category && <Badge variant="secondary">{meal.category}</Badge>}
          {meal.area && <Badge variant="outline">{meal.area}</Badge>}
          {meal.readyInMinutes !== undefined && (
            <Badge variant="outline" className="text-muted-foreground">
              <Clock className="h-3 w-3" aria-hidden="true" /> {meal.readyInMinutes} min
            </Badge>
          )}
          {partial && (
            <Badge variant="outline" className="text-muted-foreground" title="Open once online to save the full recipe">
              <CloudOff className="h-3 w-3" aria-hidden="true" /> Summary only
            </Badge>
          )}
        </div>
      </div>

      {/* z-10 lifts the button above the stretched link overlay. */}
      <FavoriteButton meal={meal} className="absolute right-2 top-2 z-10" />
    </Card>
  );
}

export function MealCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-4">
        <Skeleton className="h-5 w-4/5" />
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-14 rounded-full" />
        </div>
      </div>
    </Card>
  );
}
