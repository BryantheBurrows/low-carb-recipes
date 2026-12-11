// client/src/components/StoreFinder.tsx
/**
 * "Find a store near me": asks for the browser's location (only when the user
 * presses the button), then lists the nearest supermarkets and grocers with
 * directions links, plus a copyable shopping list for the recipe.
 *
 * No public service reports store stock, so supermarkets are flagged as the
 * best bet for buying every ingredient in one trip.
 *
 * Offline: the last successful result is kept in localStorage (on this device
 * only) and shown when there's no connection, with the time it was saved.
 */
import { useMutation } from '@tanstack/react-query';
import { Check, ClipboardCopy, Loader2, LocateFixed, MapPin, Navigation, ShoppingBasket } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { api, ApiError } from '@/lib/api';
import type { Meal, Store, StoreList } from '@/lib/types';
import { measureFor } from '@/lib/quantities';
import { useUnits } from '@/lib/units';

class LocationError extends Error {}

/** Wrap the callback Geolocation API in a promise with friendly messages. */
function getPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new LocationError("This browser can't share your location."));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, (err) => {
      const messages: Record<number, string> = {
        1: 'Location access was blocked. Allow it in your browser’s site settings, or search in Maps instead.',
        2: "Your location isn't available right now. Try again, or search in Maps instead.",
        3: 'Finding your location took too long. Try again.',
      };
      reject(new LocationError(messages[err.code] ?? 'Could not get your location.'));
    }, { enableHighAccuracy: false, timeout: 15_000, maximumAge: 5 * 60_000 });
  });
}

const directionsUrl = (s: Store) =>
  `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}&travelmode=driving`;
/** Waze deep link: opens the Waze app on phones (or waze.com on desktop) and starts navigation. */
const wazeUrl = (s: Store) => `https://waze.com/ul?ll=${s.lat},${s.lon}&navigate=yes`;
const appleMapsUrl = (s: Store) => `https://maps.apple.com/?daddr=${s.lat},${s.lon}&q=${encodeURIComponent(s.name)}`;
/** Works without our server or location permission: Maps uses its own idea of where you are. */
const MAPS_SEARCH_URL = 'https://www.google.com/maps/search/grocery+store+near+me/';

const SAVED_KEY = 'recipes-last-stores';
interface SavedStores {
  savedAt: number;
  data: StoreList;
}
function loadSaved(): SavedStores | undefined {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    return raw ? (JSON.parse(raw) as SavedStores) : undefined;
  } catch {
    return undefined;
  }
}
function storeSaved(data: StoreList): SavedStores {
  const saved = { savedAt: Date.now(), data };
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
  } catch {
    // Storage full or blocked: offline copy just won't be available.
  }
  return saved;
}

function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
}

/** `factor` scales the shopping list to the servings chosen on the recipe page. */
export function StoreFinder({ meal, factor = 1 }: { meal: Meal; factor?: number }) {
  const online = useOnlineStatus();
  const [units] = useUnits();
  const [copied, setCopied] = useState(false);

  const [saved, setSaved] = useState<SavedStores | undefined>(loadSaved);

  const search = useMutation<StoreList, Error>({
    // Run even offline so the user gets an error instead of a paused request.
    networkMode: 'always',
    onSuccess: (data) => setSaved(storeSaved(data)),
    mutationFn: async () => {
      const pos = await getPosition();
      return api.stores(pos.coords.latitude, pos.coords.longitude);
    },
  });

  const shoppingList = meal.ingredients.map((i) => `• ${measureFor(i, units, factor)} ${i.name}`.replace(/\s+/g, ' ')).join('\n');

  async function copyList() {
    try {
      await navigator.clipboard.writeText(`${meal.name}\n${shoppingList}`);
      setCopied(true);
      toast.success('Shopping list copied');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy — select the list and copy it manually.');
    }
  }

  // Offline (or the lookup failed): fall back to the last saved list.
  const showingSaved = !search.data && (!online || search.isError) && saved !== undefined;
  const result = search.data ?? (showingSaved ? saved?.data : undefined);
  const stores = result?.stores ?? [];
  // The nearest supermarket is the best bet for finding everything in one trip.
  const bestId = stores.find((s) => s.kind === 'Supermarket')?.id;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <MapPin aria-hidden="true" /> Find a store near me
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Shop for this recipe</DialogTitle>
          <DialogDescription>
            Find supermarkets and grocers near you. Stores don’t publish live stock, so supermarkets are the safest bet
            for getting everything in one trip.
          </DialogDescription>
        </DialogHeader>

        <section aria-labelledby="stores-heading" className="space-y-3">
          <h3 id="stores-heading" className="sr-only">
            Nearby stores
          </h3>

          {!result && (
            <div className="space-y-2">
              <Button onClick={() => search.mutate()} disabled={search.isPending || !online} className="w-full">
                {search.isPending ? (
                  <Loader2 className="animate-spin" aria-hidden="true" />
                ) : (
                  <LocateFixed aria-hidden="true" />
                )}
                {search.isPending ? 'Finding stores…' : 'Use my location'}
              </Button>
              <p className="text-xs text-muted-foreground">
                {online
                  ? 'Your browser will ask first. Your location is rounded to about 100 m, used only for this search and never saved.'
                  : 'You’re offline. Reconnect to search for stores.'}
              </p>
            </div>
          )}

          <div aria-live="polite" className="space-y-3">
            {search.isError && (
              <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm">
                {search.error instanceof LocationError || search.error instanceof ApiError
                  ? search.error.message
                  : 'Something went wrong while searching for stores.'}
              </p>
            )}

            {showingSaved && saved && (
              <p role="status" className="rounded-md border border-dashed bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
                {online ? 'Couldn’t refresh, so this' : 'You’re offline. This'} is the list saved on{' '}
                {new Date(saved.savedAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}.
                Directions need a connection unless your maps app has offline maps.
              </p>
            )}

            {result && stores.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No grocery stores found within {result.radiusKm} km. Try searching in Maps instead.
              </p>
            )}

            {stores.length > 0 && (
              <>
                <p className="text-sm text-muted-foreground">
                  {stores.length} {stores.length === 1 ? 'store' : 'stores'} within {result?.radiusKm} km, nearest
                  first.
                </p>
                <ul className="divide-y rounded-md border">
                  {stores.map((s) => (
                    <li key={s.id} className="space-y-1 p-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium">{s.name}</span>
                        <Badge variant="outline">{s.kind}</Badge>
                        {s.id === bestId && <Badge>Best bet</Badge>}
                        <span className="ml-auto text-sm tabular-nums text-muted-foreground">
                          {formatDistance(s.distanceKm)}
                        </span>
                      </div>
                      {s.address && <p className="text-sm text-muted-foreground">{s.address}</p>}
                      {s.openingHours && (
                        <p className="text-xs text-muted-foreground">
                          Hours: <span className="font-mono">{s.openingHours}</span>
                        </p>
                      )}
                      <div className="flex flex-wrap gap-2 pt-1" role="group" aria-label={`Directions to ${s.name}`}>
                        <Button size="sm" variant="secondary" asChild>
                          <a href={directionsUrl(s)} target="_blank" rel="noopener noreferrer">
                            <Navigation aria-hidden="true" /> Google Maps
                            <span className="sr-only"> directions to {s.name} (opens in a new tab)</span>
                          </a>
                        </Button>
                        <Button size="sm" variant="secondary" asChild>
                          <a href={wazeUrl(s)} target="_blank" rel="noopener noreferrer">
                            <Navigation aria-hidden="true" /> Waze
                            <span className="sr-only"> directions to {s.name} (opens in a new tab)</span>
                          </a>
                        </Button>
                        <Button size="sm" variant="ghost" asChild>
                          <a href={appleMapsUrl(s)} target="_blank" rel="noopener noreferrer">
                            Apple Maps<span className="sr-only"> directions to {s.name} (opens in a new tab)</span>
                          </a>
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground">
                  Store data {result?.attribution}. Hours may be out of date.
                </p>
              </>
            )}

            {(search.isError || result) && (
              <div className="flex flex-wrap gap-2">
                {search.isError && (
                  <Button size="sm" onClick={() => search.mutate()} disabled={!online}>
                    Try again
                  </Button>
                )}
                <Button size="sm" variant="outline" asChild>
                  <a href={MAPS_SEARCH_URL} target="_blank" rel="noopener noreferrer">
                    <MapPin aria-hidden="true" /> Search in Google Maps
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              </div>
            )}
          </div>
        </section>

        <section aria-labelledby="list-heading" className="space-y-2 border-t pt-4">
          <div className="flex items-center justify-between gap-2">
            <h3 id="list-heading" className="flex items-center gap-2 font-semibold">
              <ShoppingBasket className="h-4 w-4" aria-hidden="true" /> Shopping list
            </h3>
            <Button size="sm" variant="ghost" onClick={() => void copyList()}>
              {copied ? <Check aria-hidden="true" /> : <ClipboardCopy aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
          <pre className="whitespace-pre-wrap rounded-md bg-muted p-3 font-sans text-sm">{shoppingList}</pre>
        </section>
      </DialogContent>
    </Dialog>
  );
}
