// client/src/pages/NotFound.tsx
import { ErrorState } from '@/components/ErrorState';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found');
  return <ErrorState title="Page not found" message="We couldn't find that page." showHomeLink />;
}
