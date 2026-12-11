// client/src/components/CategoryChips.tsx
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { api } from '@/lib/api';
import { queryKeys } from '@/lib/queryClient';
import { cn } from '@/lib/utils';

interface Props {
  selected: string;
  onSelect: (category: string) => void;
}

/** Horizontally scrollable toggle chips. `aria-pressed` marks the active filter. */
export function CategoryChips({ selected, onSelect }: Props) {
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: queryKeys.categories,
    queryFn: ({ signal }) => api.categories(signal),
    staleTime: 60 * 60_000,
  });

  if (isPending) {
    return (
      <div className="flex gap-2 overflow-hidden" aria-busy="true">
        <span className="sr-only">Loading categories…</span>
        {Array.from({ length: 8 }, (_, i) => (
          <Skeleton key={i} className="h-9 w-20 shrink-0 rounded-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-sm text-muted-foreground">
        Categories unavailable.{' '}
        <Button variant="link" className="h-auto p-0" onClick={() => void refetch()}>
          Retry
        </Button>
      </p>
    );
  }

  const chips = [{ id: 'all', name: '' }, ...data];

  return (
    <div role="group" aria-label="Filter by category" className="-mx-4 overflow-x-auto px-4 pb-2 [scrollbar-width:thin]">
      <div className="flex w-max gap-2 p-1">
        {chips.map((c) => {
          const active = selected === c.name;
          return (
            <Button
              key={c.id}
              type="button"
              size="sm"
              variant={active ? 'default' : 'outline'}
              aria-pressed={active}
              onClick={() => onSelect(c.name)}
              className={cn('rounded-full', !active && 'bg-card')}
            >
              {c.name || 'All'}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
