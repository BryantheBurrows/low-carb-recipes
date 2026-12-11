// client/src/components/ErrorBoundary.tsx
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorState } from './ErrorState';

interface Props {
  children: ReactNode;
  /** Optional custom fallback. */
  fallback?: (error: Error, reset: () => void) => ReactNode;
}
interface State {
  error: Error | null;
}

/**
 * Catches render errors so one broken view doesn't blank the whole app.
 * AppLayout keys an instance by pathname, so navigating away also resets it.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Hook up Sentry/LogRocket etc. here.
    console.error('Uncaught UI error:', error, info.componentStack);
  }

  reset = () => this.setState({ error: null });

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (this.props.fallback) return this.props.fallback(error, this.reset);
    return (
      <div className="container py-12">
        <ErrorState
          title="Something went wrong"
          message="This part of the app crashed. You can try again, or head back home."
          onRetry={this.reset}
          showHomeLink
        />
      </div>
    );
  }
}
