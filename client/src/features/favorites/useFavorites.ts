// client/src/features/favorites/useFavorites.ts
/**
 * React Query bindings over the IndexedDB helpers.
 *
 * - Favorites live under one query key, read straight from IndexedDB with
 *   networkMode 'always' (no network involved, so never pause offline).
 * - Toggling is optimistic: the UI updates instantly, rolls back on failure.
 * - A BroadcastChannel keeps multiple open tabs/windows in sync.
 */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { queryKeys } from '@/lib/queryClient';
import { isFullMeal, type Meal, type MealSummary } from '@/lib/types';
import {
  clearFavorites,
  deleteTag,
  getAllFavorites,
  removeFavorite,
  renameTag,
  saveFavorite,
  setFavoriteTags,
  type FavoriteRecord,
} from './db';

const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('recipes-favorites') : null;

export function useFavorites() {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!channel) return;
    const onMessage = () => void queryClient.invalidateQueries({ queryKey: queryKeys.favorites });
    channel.addEventListener('message', onMessage);
    return () => channel.removeEventListener('message', onMessage);
  }, [queryClient]);

  return useQuery({
    queryKey: queryKeys.favorites,
    queryFn: getAllFavorites,
    networkMode: 'always',
    staleTime: Infinity,
  });
}

/** Set of favorite ids for O(1) "is this a favorite?" checks in grids. */
export function useFavoriteIds(): Set<string> {
  const { data } = useFavorites();
  return useMemo(() => new Set((data ?? []).map((f) => f.id)), [data]);
}

interface ToggleInput {
  meal: Meal | MealSummary;
  /** Desired end state. */
  favorite: boolean;
}

export function useToggleFavorite() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ meal, favorite }: ToggleInput) => {
      if (!favorite) {
        await removeFavorite(meal.id);
        return null;
      }
      // Prefer storing the FULL recipe so it can be opened offline later.
      // Try the React Query cache, then the network/SW cache; fall back to the summary.
      let toSave: Meal | MealSummary = meal;
      if (!isFullMeal(meal)) {
        const cached = queryClient.getQueryData<Meal>(queryKeys.meal(meal.id));
        if (cached) {
          toSave = cached;
        } else {
          try {
            toSave = await queryClient.fetchQuery({
              queryKey: queryKeys.meal(meal.id),
              queryFn: ({ signal }) => api.meal(meal.id, signal),
              retry: false,
            });
          } catch {
            /* offline and not cached: keep the summary; details fill in later */
          }
        }
      }
      return saveFavorite({ ...toSave, category: toSave.category ?? meal.category });
    },

    onMutate: async ({ meal, favorite }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.favorites });
      const previous = queryClient.getQueryData<FavoriteRecord[]>(queryKeys.favorites);
      queryClient.setQueryData<FavoriteRecord[]>(queryKeys.favorites, (old = []) =>
        favorite
          ? [{ ...meal, complete: isFullMeal(meal), savedAt: Date.now() }, ...old.filter((f) => f.id !== meal.id)]
          : old.filter((f) => f.id !== meal.id),
      );
      return { previous };
    },

    onError: (_err, _vars, context) => {
      queryClient.setQueryData(queryKeys.favorites, context?.previous);
      toast.error('Could not update favorites', { description: 'Your browser storage may be full or disabled.' });
    },

    onSuccess: (record, { meal, favorite }) => {
      if (favorite) {
        toast.success(`Saved “${meal.name}”`, {
          description: record?.complete ? 'Available offline.' : 'Open it once online to save the full recipe offline.',
        });
      } else {
        toast(`Removed “${meal.name}”`, {
          action: { label: 'Undo', onClick: () => mutation.mutate({ meal, favorite: true }) },
        });
      }
    },

    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.favorites });
      channel?.postMessage('changed');
    },
  });

  return mutation;
}

export function useClearFavorites() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clearFavorites,
    onSuccess: () => toast('All favorites removed'),
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.favorites });
      channel?.postMessage('changed');
    },
  });
}

/** Shared settle step for tag mutations: refresh and tell other tabs. */
function useFavoritesChanged() {
  const queryClient = useQueryClient();
  return () => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.favorites });
    channel?.postMessage('changed');
  };
}

export function useSetTags() {
  const changed = useFavoritesChanged();
  return useMutation({
    networkMode: 'always',
    mutationFn: ({ meal, tags }: { meal: Meal | MealSummary; tags: string[] }) => setFavoriteTags(meal, tags),
    onError: () => toast.error('Could not save tags'),
    onSettled: changed,
  });
}

export function useRenameTag() {
  const changed = useFavoritesChanged();
  return useMutation({
    networkMode: 'always',
    mutationFn: ({ from, to }: { from: string; to: string }) => renameTag(from, to),
    onSuccess: (_d, { from, to }) => toast.success(`Renamed “${from}” to “${to}”`),
    onError: () => toast.error('Could not rename tag'),
    onSettled: changed,
  });
}

export function useDeleteTag() {
  const changed = useFavoritesChanged();
  return useMutation({
    networkMode: 'always',
    mutationFn: (tag: string) => deleteTag(tag),
    onSuccess: (_d, tag) => toast(`Tag “${tag}” deleted`),
    onError: () => toast.error('Could not delete tag'),
    onSettled: changed,
  });
}
