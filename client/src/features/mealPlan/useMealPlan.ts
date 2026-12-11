// client/src/features/mealPlan/useMealPlan.ts
/** React Query bindings for the meal plan (IndexedDB, so networkMode 'always'). */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import type { Meal } from '@/lib/types';
import { addToPlan, getPlan, removeFromPlan, updatePlanEntry, type MealSlot, type PlanEntry } from './db';

const PLAN_KEY = ['mealPlan'] as const;
const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('recipes-meal-plan') : null;

export function useMealPlan(from: string, to: string) {
  const queryClient = useQueryClient();
  useEffect(() => {
    if (!channel) return;
    const onMessage = () => void queryClient.invalidateQueries({ queryKey: PLAN_KEY });
    channel.addEventListener('message', onMessage);
    return () => channel.removeEventListener('message', onMessage);
  }, [queryClient]);
  return useQuery({
    queryKey: [...PLAN_KEY, from, to],
    queryFn: () => getPlan(from, to),
    networkMode: 'always',
    staleTime: Infinity,
    placeholderData: (prev) => prev,
  });
}

function usePlanMutation<V, R = void>(fn: (v: V) => Promise<R>) {
  const queryClient = useQueryClient();
  return useMutation({
    networkMode: 'always',
    mutationFn: fn,
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: PLAN_KEY });
      channel?.postMessage('changed');
    },
  });
}

export const useAddToPlan = () =>
  usePlanMutation(({ meal, date, slot, servings }: { meal: Meal; date: string; slot: MealSlot; servings?: number }) =>
    addToPlan(meal, date, slot, servings),
  );
export const useUpdatePlanEntry = () =>
  usePlanMutation(({ id, ...changes }: { id: string } & Partial<Pick<PlanEntry, 'date' | 'slot' | 'servings'>>) =>
    updatePlanEntry(id, changes),
  );
export const useRemoveFromPlan = () => usePlanMutation((id: string) => removeFromPlan(id));
