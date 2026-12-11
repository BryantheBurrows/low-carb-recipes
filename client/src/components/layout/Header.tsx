// client/src/components/layout/Header.tsx
import { CalendarDays, ChefHat, Compass, Download, Heart, ShoppingCart, WifiOff } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { ThemeToggle } from '@/components/theme-toggle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useFavorites } from '@/features/favorites/useFavorites';
import { useShoppingList } from '@/features/shoppingList/useShoppingList';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { cn } from '@/lib/utils';
import { SearchForm } from './SearchForm';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'inline-flex h-10 items-center gap-2 rounded-md px-2.5 text-sm sm:px-3 font-medium transition-colors hover:bg-accent',
    isActive ? 'text-foreground' : 'text-muted-foreground',
  );

export function Header() {
  const online = useOnlineStatus();
  const { data: favorites } = useFavorites();
  const { canInstall, promptInstall } = useInstallPrompt();
  const count = favorites?.length ?? 0;
  const listCount = useShoppingList().data?.length ?? 0;

  return (
    <header className="sticky top-0 print:hidden z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="container flex flex-wrap items-center gap-x-4 gap-y-3 py-3">
        <Link to="/" className="flex items-center gap-2 rounded-md text-lg font-bold" aria-label="Low-Carb Recipes — home">
          <ChefHat className="h-6 w-6 text-primary" aria-hidden="true" />
          <span>Low-Carb Recipes</span>
        </Link>

        <SearchForm className="order-last basis-full md:order-none md:max-w-md md:flex-1 md:basis-auto" />

        <div className="ml-auto flex items-center gap-1">
          {!online && (
            <Badge variant="outline" className="mr-1 gap-1" role="status">
              <WifiOff className="h-3 w-3" aria-hidden="true" /> Offline
            </Badge>
          )}
          <nav aria-label="Main">
            <ul className="flex items-center gap-1">
              <li>
                <NavLink to="/" end className={navLinkClass}>
                  <Compass className="h-4 w-4 sm:hidden" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">Browse</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/favorites" className={navLinkClass}>
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">Favorites</span>
                  {count > 0 && (
                    <Badge className="h-5 min-w-5 justify-center px-1.5" aria-label={`${count} saved`}>
                      {count}
                    </Badge>
                  )}
                </NavLink>
              </li>
              <li>
                <NavLink to="/plan" className={navLinkClass}>
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">Plan</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/list" className={navLinkClass}>
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">List</span>
                  {listCount > 0 && (
                    <Badge className="h-5 min-w-5 justify-center px-1.5" aria-label={`${listCount} recipes on the list`}>
                      {listCount}
                    </Badge>
                  )}
                </NavLink>
              </li>
            </ul>
          </nav>
          {canInstall && (
            <Button variant="ghost" size="icon" onClick={() => void promptInstall()} aria-label="Install app" title="Install app">
              <Download aria-hidden="true" />
            </Button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
