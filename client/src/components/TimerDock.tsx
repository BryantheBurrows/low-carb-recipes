// client/src/components/TimerDock.tsx
/**
 * Floating list of kitchen timers, on every page. It also "runs" the timers:
 * every half second it checks for timers that reached zero and raises the
 * alerts (notification, beep, vibration, toast). Collapsible; hidden when
 * there are no timers.
 */
import { Bell, BellOff, ChevronDown, ChevronUp, Pause, Play, Plus, Timer as TimerIcon, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { beep, notificationPermission, requestNotifications, showTimerNotification, unlockAudio, vibrate } from '@/features/timers/alerts';
import { readTimers, timerActions, useTimers, writeTimers } from '@/features/timers/store';
import { collectFinished, formatClock, remainingMs } from '@/features/timers/timerState';
import { useNow } from '@/features/timers/useNow';
import { cn } from '@/lib/utils';

export function TimerDock() {
  const timers = useTimers();
  const running = timers.some((t) => t.status === 'running');
  const now = useNow(running);
  const [open, setOpen] = useState(true);
  const [permission, setPermission] = useState(notificationPermission);

  // The engine: detect finished timers and alert once per timer.
  useEffect(() => {
    if (!running) return;
    const check = () => {
      const { list, finished } = collectFinished(readTimers(), Date.now());
      if (!finished.length) return;
      writeTimers(list);
      beep();
      vibrate();
      for (const t of finished) {
        void showTimerNotification(t);
        toast(`⏰ ${t.label} is done`, { description: t.recipeName, duration: 30_000 });
      }
      setOpen(true);
    };
    check();
    const id = setInterval(check, 500);
    // Catch up immediately when the tab becomes visible again.
    document.addEventListener('visibilitychange', check);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', check);
    };
  }, [running]);

  if (timers.length === 0) return null;
  const done = timers.filter((t) => t.status === 'done').length;

  return (
    <aside
      aria-label="Kitchen timers"
      className="fixed bottom-4 right-4 z-40 w-[min(22rem,calc(100vw-2rem))] rounded-lg border bg-background/95 shadow-lg backdrop-blur print:hidden"
    >
      <div className="flex items-center gap-2 border-b px-3 py-2">
        <TimerIcon className="h-4 w-4 text-primary" aria-hidden="true" />
        <h2 className="flex-1 text-sm font-semibold">
          Timers <span className="font-normal text-muted-foreground">({timers.length})</span>
        </h2>
        {permission === 'default' && (
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs"
            onClick={async () => setPermission(await requestNotifications())}
            title="Get a notification when a timer finishes, even in another tab"
          >
            <Bell aria-hidden="true" /> Notify me
          </Button>
        )}
        {permission === 'denied' && (
          <span title="Notifications are blocked in your browser's site settings" className="text-muted-foreground">
            <BellOff className="h-4 w-4" aria-label="Notifications blocked" />
          </span>
        )}
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Collapse timers' : 'Expand timers'}>
          {open ? <ChevronDown aria-hidden="true" /> : <ChevronUp aria-hidden="true" />}
        </Button>
      </div>

      {open && (
        <ul className="max-h-[50vh] divide-y overflow-y-auto">
          {timers.map((t) => {
            const left = remainingMs(t, now);
            return (
              <li key={t.id} className={cn('flex items-center gap-2 px-3 py-2', t.status === 'done' && 'bg-primary/10')}>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{t.label}</p>
                  {t.recipeName && (
                    <p className="truncate text-xs text-muted-foreground">
                      {t.recipeId ? (
                        <Link to={`/meal/${t.recipeId}`} className="hover:underline">
                          {t.recipeName}
                        </Link>
                      ) : (
                        t.recipeName
                      )}
                    </p>
                  )}
                </div>
                <span
                  className={cn('font-mono text-lg tabular-nums', t.status === 'done' && 'font-bold text-primary', t.status === 'paused' && 'text-muted-foreground')}
                  aria-label={t.status === 'done' ? 'Done' : `${formatClock(left)} left${t.status === 'paused' ? ', paused' : ''}`}
                >
                  {t.status === 'done' ? 'Done' : formatClock(left)}
                </span>
                <div className="flex">
                  {t.status !== 'done' && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => (t.status === 'running' ? timerActions.pause(t.id) : timerActions.resume(t.id))}
                      aria-label={t.status === 'running' ? `Pause ${t.label}` : `Resume ${t.label}`}
                    >
                      {t.status === 'running' ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => {
                      unlockAudio();
                      timerActions.add(t.id, 60_000);
                    }}
                    aria-label={`Add 1 minute to ${t.label}`}
                    title="+1 min"
                  >
                    <Plus aria-hidden="true" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => timerActions.remove(t.id)} aria-label={`Remove ${t.label}`}>
                    <X aria-hidden="true" />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {open && done > 1 && (
        <div className="border-t px-3 py-1.5 text-right">
          <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={timerActions.clearDone}>
            Clear finished
          </Button>
        </div>
      )}
      {/* Screen readers hear about finished timers through the toast; this announces the count politely. */}
      <p className="sr-only" aria-live="polite">
        {done ? `${done} timer${done === 1 ? '' : 's'} finished` : ''}
      </p>
    </aside>
  );
}
