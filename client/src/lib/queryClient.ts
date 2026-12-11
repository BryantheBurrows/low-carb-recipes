// client/src/lib/queryClient.ts
import { QueryClient } from '@tanstack/react-query';
import { ApiError } from './api';
import { EMPTY_FILTERS, type SearchFilters } from './filters';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60_000,
      gcTime: 30 * 60_000,
      refetchOnWindowFocus: false,
      /**
       * 'offlineFirst' still fires the request while offline, so the service
       * worker gets a chance to answer from its cache. (The default 'online'
       * mode would pause the query and show nothing.)
       */
      networkMode: 'offlineFirst',
      retry: (failureCount, error) => {
        if (error instanceof ApiError && (error.offline || error.code || (error.status >= 400 && error.status < 500))) {
          return false; // retrying won't help (and a quota error would only get longer)
        }
        return failureCount < 2;
      },
    },
    mutations: {
      // Mutations here only touch IndexedDB, which works offline.
      networkMode: 'always',
    },
  },
});

/** Centralised query keys keep cache reads/invalidations consistent. */
export const queryKeys = {
  search: (q: string, filters: SearchFilters = EMPTY_FILTERS) => ['search', q, filters] as const,
  meal: (id: string) => ['meal', id] as const,
  video: (id: string) => ['video', id] as const,
  categories: ['categories'] as const,
  filter: (category: string, filters: SearchFilters = EMPTY_FILTERS) => ['filter', category, filters] as const,
  favorites: ['favorites'] as const,
  recent: ['recent'] as const,
};
