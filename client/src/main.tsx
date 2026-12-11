// client/src/main.tsx
import { QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ThemeProvider } from './components/theme-provider';
import { Toaster } from './components/ui/sonner';
import { queryClient } from './lib/queryClient';
import { registerServiceWorker } from './lib/registerSW';
import './styles/globals.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Router is outermost so the fallback UI's links work. */}
    <BrowserRouter>
      {/* Last line of defence if a provider itself throws. */}
      <ErrorBoundary>
        <ThemeProvider>
          <QueryClientProvider client={queryClient}>
            <App />
            <Toaster />
          </QueryClientProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
);

registerServiceWorker();
