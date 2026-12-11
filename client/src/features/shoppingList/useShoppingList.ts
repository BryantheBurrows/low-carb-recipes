// client/src/features/shoppingList/useShoppingList.ts
/** React Query bindings for the shopping list, plus the "got it" checkmarks. */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useSyncExternalStore } from 'react';
import type { Meal } from '@/lib/types';
import { addToList, clearList, getList, removeFromList, setListServings } from './db';

export const LIST_KEY = ['shoppingList'] as const;
const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('recipes-shopping-list') : null;

export function useShoppingList() {
  const queryClient = useQueryClient();
  // Keep other open tabs in step.
  useEffect(() => {
    if (!channel) return;
    const onMessage = () => void queryClient.invalidateQueries({ queryKey: LIST_KEY });
    channel.addEventListener('message', onMessage);
    return () => channel.removeEventListener('message', onMessage);
  }, [queryClient]);
  return useQuery({ queryKey: LIST_KEY, queryFn: getList, networkMode: 'always', staleTime: Infinity });
}

function useListMutation<V>(fn: (v: V) => Promise<void>) {
  const queryClient = useQueryClient();
  return useMutation({
    networkMode: 'always',
    mutationFn: fn,
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: LIST_KEY });
      channel?.postMessage('changed');
    },
  });
}

export const useAddToList = () => useListMutation(({ meal, servings }: { meal: Meal; servings?: number }) => addToList(meal, servings));
export const useRemoveFromList = () => useListMutation((id: string) => removeFromList(id));
export const useSetListServings = () =>
  useListMutation(({ id, servings }: { id: string; servings: number }) => setListServings(id, servings));
export const useClearList = () => useListMutation(() => clearList());

// --- "Got it" checkmarks: a small set of ingredient keys in localStorage ----

const CHECKED_KEY = 'recipes-list-checked';
const listeners = new Set<() => void>();
let cache: { raw: string | null; set: Set<string> } = { raw: null, set: new Set() };

function readChecked(): Set<string> {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(CHECKED_KEY);
  } catch {
    // storage blocked
  }
  // Return the same Set while storage is unchanged (useSyncExternalStore needs a stable snapshot).
  if (raw !== cache.raw) cache = { raw, set: new Set(raw ? (JSON.parse(raw) as string[]) : []) };
  return cache.set;
}

function writeChecked(set: Set<string>) {
  try {
    localStorage.setItem(CHECKED_KEY, JSON.stringify([...set]));
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
}

export function useCheckedItems() {
  const checked = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      const onStorage = (e: StorageEvent) => e.key === CHECKED_KEY && l();
      window.addEventListener('storage', onStorage);
      return () => {
        listeners.delete(l);
        window.removeEventListener('storage', onStorage);
      };
    },
    readChecked,
    () => new Set<string>(),
  );
  const toggle = useCallback((key: string) => {
    const next = new Set(readChecked());
    if (next.has(key)) next.delete(key);
    else next.add(key);
    writeChecked(next);
  }, []);
  const clear = useCallback(() => writeChecked(new Set()), []);
  return { checked, toggle, clear };
}
