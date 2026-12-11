// client/src/components/layout/SearchForm.tsx
import { Search } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

/** `role="search"` landmark. Submitting navigates to `/?q=…` (shareable, back-button friendly). */
export function SearchForm({ className }: { className?: string }) {
  const inputId = useId();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const urlQuery = params.get('q') ?? '';
  const [value, setValue] = useState(urlQuery);

  // Keep the field in sync when the URL changes (back/forward, chip clicks).
  useEffect(() => setValue(urlQuery), [urlQuery]);

  return (
    <form
      role="search"
      className={cn('flex w-full items-center gap-2', className)}
      onSubmit={(e) => {
        e.preventDefault();
        const q = value.trim();
        navigate(q ? `/?q=${encodeURIComponent(q)}` : '/');
      }}
    >
      <label htmlFor={inputId} className="sr-only">
        Search low-carb recipes by name
      </label>
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          id={inputId}
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder="Search low-carb recipes… e.g. salmon"
          maxLength={100}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="pl-9"
        />
      </div>
      <Button type="submit">Search</Button>
    </form>
  );
}
