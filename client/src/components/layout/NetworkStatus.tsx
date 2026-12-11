// client/src/components/layout/NetworkStatus.tsx
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';

/**
 * Renders nothing; shows friendly toasts for connectivity changes and for
 * messages from the service worker (e.g. "served from cache").
 * Fixed toast ids make repeated events replace, not stack, toasts.
 */
export function NetworkStatus() {
  const online = useOnlineStatus();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      if (online) return; // don't greet online users with a toast
    }
    if (online) {
      toast.success('Back online', { id: 'network', description: 'Fresh recipes are available again.' });
    } else {
      toast.warning("You're offline", {
        id: 'network',
        description: 'Showing cached recipes. Your favorites still work.',
        duration: 6000,
      });
    }
  }, [online]);

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    const onMessage = (event: MessageEvent<{ type?: string }>) => {
      if (event.data?.type === 'SERVED_FROM_CACHE') {
        toast.info('Showing saved data', {
          id: 'served-from-cache',
          description: "We couldn't reach the network, so this is a cached copy.",
        });
      }
    };
    navigator.serviceWorker.addEventListener('message', onMessage);
    return () => navigator.serviceWorker.removeEventListener('message', onMessage);
  }, []);

  return null;
}
