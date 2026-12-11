// client/src/components/UnitsToggle.tsx
import { useId } from 'react';
import { Switch } from '@/components/ui/switch';
import { useUnits } from '@/lib/units';
import { cn } from '@/lib/utils';

/** "US ◯ Metric" switch. The visible label names the switch; aria-checked says which is on. */
export function UnitsToggle({ className }: { className?: string }) {
  const [units, setUnits] = useUnits();
  const id = useId();
  const metric = units === 'metric';
  return (
    <div className={cn('flex items-center gap-2 text-sm', className)}>
      <span className={metric ? 'text-muted-foreground' : 'font-medium'} aria-hidden="true">
        US
      </span>
      <Switch
        id={id}
        checked={metric}
        onCheckedChange={(on) => setUnits(on ? 'metric' : 'us')}
        aria-label="Metric units"
      />
      <label htmlFor={id} className={cn('cursor-pointer', metric ? 'font-medium' : 'text-muted-foreground')}>
        Metric
      </label>
    </div>
  );
}
