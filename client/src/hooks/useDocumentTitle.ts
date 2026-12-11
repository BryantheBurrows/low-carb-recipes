// client/src/hooks/useDocumentTitle.ts
import { useEffect } from 'react';

/** Per-page <title>, which screen readers announce on route changes. */
export function useDocumentTitle(title: string | undefined) {
  useEffect(() => {
    document.title = title ? `${title} · Low-Carb Recipes` : 'Low-Carb Recipes';
  }, [title]);
}
