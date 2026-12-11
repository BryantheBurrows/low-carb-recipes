// client/src/components/ui/skeleton.tsx  (shadcn/ui)
import { cn } from '@/lib/utils';

/** Decorative placeholder; parents announce loading state via aria-busy / sr-only text. */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden="true" className={cn('animate-pulse rounded-md bg-muted', className)} {...props} />;
}

export { Skeleton };
