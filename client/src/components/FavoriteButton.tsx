// client/src/components/FavoriteButton.tsx
import { Heart } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';
import { useFavoriteIds, useToggleFavorite } from '@/features/favorites/useFavorites';
import type { Meal, MealSummary } from '@/lib/types';
import { cn } from '@/lib/utils';

interface Props extends Omit<ButtonProps, 'onClick'> {
  meal: Meal | MealSummary;
  /** Show a text label next to the icon. */
  withLabel?: boolean;
}

/** Toggle button: `aria-pressed` conveys state; the label names the meal for context. */
export function FavoriteButton({ meal, withLabel = false, className, variant, size, ...props }: Props) {
  const ids = useFavoriteIds();
  const toggle = useToggleFavorite();
  const isFavorite = ids.has(meal.id);
  const label = isFavorite ? `Remove ${meal.name} from favorites` : `Add ${meal.name} to favorites`;

  return (
    <Button
      type="button"
      variant={variant ?? (withLabel ? (isFavorite ? 'secondary' : 'default') : 'secondary')}
      size={size ?? (withLabel ? 'default' : 'icon')}
      aria-pressed={isFavorite}
      aria-label={withLabel ? undefined : label}
      title={label}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle.mutate({ meal, favorite: !isFavorite });
      }}
      className={cn(!withLabel && 'rounded-full shadow-sm', className)}
      {...props}
    >
      <Heart aria-hidden="true" className={cn(isFavorite && 'fill-red-500 text-red-500')} />
      {withLabel && <span>{isFavorite ? 'Saved' : 'Save to favorites'}</span>}
    </Button>
  );
}
