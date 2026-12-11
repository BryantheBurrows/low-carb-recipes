// client/src/components/layout/AppLayout.tsx
import { useEffect, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { TimerDock } from '@/components/TimerDock';
import { Header } from './Header';
import { NetworkStatus } from './NetworkStatus';

export function AppLayout() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  // On client-side navigation, scroll to top and move focus to <main> so
  // keyboard/screen-reader users land at the new content (not the old link).
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    mainRef.current?.focus({ preventScroll: true });
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="container flex-1 py-6 md:py-8">
        {/* Keyed by path: a crash on one page is cleared by navigating elsewhere. */}
        <ErrorBoundary key={location.pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <TimerDock />
      <footer className="border-t print:hidden">
        <div className="container py-6 text-center text-sm text-muted-foreground">
          Recipe data from{' '}
          <a href="https://spoonacular.com/food-api" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            Spoonacular
          </a>
          . Nutrition values are estimates. Favorites are stored on this device and work offline.{' '}
          <Link to="/data" className="underline underline-offset-4">
            Import & export
          </Link>
        </div>
      </footer>
      <NetworkStatus />
    </div>
  );
}
