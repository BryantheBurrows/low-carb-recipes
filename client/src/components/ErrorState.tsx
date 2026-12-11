// client/src/components/ErrorState.tsx
import { AlertTriangle, WifiOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface Props {
  title?: string;
  message: string;
  offline?: boolean;
  onRetry?: () => void;
  showHomeLink?: boolean;
  /** Offer the user's saved recipes, which work without the recipe service. */
  showSavedLink?: boolean;
}

export function ErrorState({ title = 'Could not load recipes', message, offline, onRetry, showHomeLink, showSavedLink }: Props) {
  const Icon = offline ? WifiOff : AlertTriangle;
  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-lg border border-dashed p-8 text-center">
      <Icon className="h-10 w-10 text-muted-foreground" aria-hidden="true" />
      <h2 className="text-lg font-semibold">{offline ? "You're offline" : title}</h2>
      <p className="text-sm text-muted-foreground">{message}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {onRetry && <Button onClick={onRetry}>Try again</Button>}
        {(offline || showSavedLink) && (
          <Button variant="outline" asChild>
            <Link to="/favorites">View favorites</Link>
          </Button>
        )}
        {showHomeLink && (
          <Button variant="outline" asChild>
            <Link to="/">Go home</Link>
          </Button>
        )}
      </div>
    </div>
  );
}
