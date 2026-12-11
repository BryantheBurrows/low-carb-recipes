// client/src/components/OfflineLibrary.tsx
/**
 * "Available offline": every recipe that can be opened without a connection —
 * complete favorites plus recently viewed recipes (both in IndexedDB).
 * Shown on Home while offline, in place of search results that need the network.
 */
import { useQuery } from '@tanstack/react-query';
import { WifiOff } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/EmptyState';
import { MealGrid } from '@/components/MealGrid';
import { Button } from '@/components/ui/button';
import { getAllRecent } from '@/features/favorites/recent';
import { useFavorites } from '@/features/favorites/useFavorites';
import { queryKeys } from '@/lib/queryClient';
import type { MealSummary } from '@/lib/types';
import { buildIndex } from '@/lib/searchIndex';
import { pluralize } from '@/lib/utils';

/** `query` (the current search) narrows the list with the on-device full-text index. */
export function OfflineLibrary({ query = '' }: { query?: string }) {
  const favorites = useFavorites();
  const recent = useQuery({ queryKey: queryKeys.recent, queryFn: getAllRecent, networkMode: 'always' });

  const favIndex = useMemo(() => buildIndex((favorites.data ?? []).filter((f) => f.complete)), [favorites.data]);
  const recentIndex = useMemo(() => buildIndex(recent.data ?? []), [recent.data]);

  if (favorites.isPending || recent.isPending) return null;

  const savedFavorites: MealSummary[] = favIndex.search(query);
  const favoriteIds = new Set((favorites.data ?? []).map((f) => f.id));
  const recentOnly: MealSummary[] = recentIndex.search(query).filter((r) => !favoriteIds.has(r.id));

  if (query.trim() && savedFavorites.length === 0 && recentOnly.length === 0) {
    return (
      <EmptyState
        icon={WifiOff}
        title={`No saved recipes match “${query}”`}
        description="You're offline, so only recipes saved on this device can be searched."
      />
    );
  }

  if (savedFavorites.length === 0 && recentOnly.length === 0) {
    return (
      <EmptyState
        icon={WifiOff}
        title="Nothing saved for offline yet"
        description="Recipes you open and recipes you favorite are saved on this device, so you can read them without a connection."
      />
    );
  }

  return (
    <section aria-labelledby="offline-heading" className="space-y-6">
      <div>
        <h2 id="offline-heading" className="flex items-center gap-2 text-xl font-semibold">
          <WifiOff className="h-5 w-5" aria-hidden="true" /> Available offline
        </h2>
        <p className="text-sm text-muted-foreground">
          You’re offline.{' '}
          {query.trim()
            ? `${pluralize(savedFavorites.length + recentOnly.length, 'saved recipe')} on this device ${savedFavorites.length + recentOnly.length === 1 ? 'matches' : 'match'} “${query}”.`
            : `These ${pluralize(savedFavorites.length + recentOnly.length, 'recipe')} are saved on this device.`}
        </p>
      </div>

      {savedFavorites.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold">Favorites</h3>
            <Button variant="link" size="sm" asChild>
              <Link to="/favorites">Manage favorites</Link>
            </Button>
          </div>
          <MealGrid meals={savedFavorites} label="Favorites available offline" />
        </div>
      )}

      {recentOnly.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold">Recently viewed</h3>
          <MealGrid meals={recentOnly} label="Recently viewed recipes available offline" />
        </div>
      )}
    </section>
  );
}
