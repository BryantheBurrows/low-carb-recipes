// client/src/components/AddToListButton.tsx
import { Check, ListPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useAddToList, useShoppingList } from '@/features/shoppingList/useShoppingList';
import type { Meal } from '@/lib/types';

/** Adds the recipe at the chosen servings, or updates the servings if it's already on the list. */
export function AddToListButton({ meal, servings }: { meal: Meal; servings?: number }) {
  const navigate = useNavigate();
  const add = useAddToList();
  const onList = useShoppingList().data?.find((r) => r.id === meal.id);
  const target = servings ?? meal.servings;
  const upToDate = onList && onList.servings === target;

  return (
    <Button
      variant="outline"
      disabled={add.isPending}
      onClick={() => {
        if (upToDate) {
          navigate('/list');
          return;
        }
        add.mutate(
          { meal, servings: target },
          {
            onSuccess: () =>
              toast.success(onList ? 'Shopping list updated' : 'Added to shopping list', {
                description: target ? `${target} servings` : undefined,
                action: { label: 'View list', onClick: () => navigate('/list') },
              }),
            onError: () => toast.error('Could not update the shopping list'),
          },
        );
      }}
    >
      {upToDate ? <Check aria-hidden="true" /> : <ListPlus aria-hidden="true" />}
      {upToDate ? 'On shopping list' : onList ? 'Update shopping list' : 'Add to shopping list'}
    </Button>
  );
}
