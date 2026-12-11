// client/src/components/StepTimers.tsx
/** Timer buttons for the cooking times found in one recipe step ("⏱ 10–12 min"). */
import { Timer as TimerIcon } from 'lucide-react';
import { useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { unlockAudio } from '@/features/timers/alerts';
import { parseDurations } from '@/features/timers/parseDurations';
import { timerActions, useTimers } from '@/features/timers/store';
import { formatClock, remainingMs } from '@/features/timers/timerState';
import { useNow } from '@/features/timers/useNow';
import { cn } from '@/lib/utils';

interface Props {
  step: string;
  stepNumber: number;
  recipeId: string;
  recipeName: string;
  size?: 'sm' | 'lg';
}

export function StepTimers({ step, stepNumber, recipeId, recipeName, size = 'sm' }: Props) {
  const durations = useMemo(() => parseDurations(step), [step]);
  const timers = useTimers();
  const active = timers.filter((t) => t.recipeId === recipeId && t.label.startsWith(`Step ${stepNumber} ·`));
  const now = useNow(active.some((t) => t.status === 'running'));
  if (durations.length === 0) return null;

  return (
    <div className={cn('flex flex-wrap gap-2', size === 'sm' ? 'mt-2' : 'mt-4')}>
      {durations.map((d, i) => {
        const label = `Step ${stepNumber} · ${d.label}`;
        const timer = active.find((t) => t.label === label && t.status !== 'done');
        return (
          <Button
            key={`${d.seconds}-${i}`}
            variant={timer ? 'default' : 'outline'}
            size={size === 'sm' ? 'sm' : 'lg'}
            className={cn(size === 'sm' && 'h-8')}
            onClick={() => {
              unlockAudio(); // so the alarm can play later
              if (timer) {
                if (timer.status === 'running') timerActions.pause(timer.id);
                else timerActions.resume(timer.id);
              } else {
                timerActions.start({ label, durationMs: d.seconds * 1000, recipeId, recipeName });
              }
            }}
            aria-label={
              timer
                ? `${timer.status === 'running' ? 'Pause' : 'Resume'} timer for step ${stepNumber}, ${formatClock(remainingMs(timer, now))} left`
                : `Start a ${d.label} timer for step ${stepNumber}`
            }
          >
            <TimerIcon aria-hidden="true" />
            {timer ? `${formatClock(remainingMs(timer, now))}${timer.status === 'paused' ? ' (paused)' : ''}` : d.label}
          </Button>
        );
      })}
    </div>
  );
}
