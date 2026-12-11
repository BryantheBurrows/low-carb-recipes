// client/src/components/ServingsStepper.tsx
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
  value: number;
  original: number;
  onChange: (servings: number) => void;
  min?: number;
  max?: number;
}

/** "– 4 servings +" stepper for scaling a recipe. The count is announced politely. */
export function ServingsStepper({ value, original, onChange, min = 1, max = 48 }: Props) {
  return (
    <div className="flex items-center gap-1" role="group" aria-label="Servings">
      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Fewer servings"
      >
        <Minus aria-hidden="true" />
      </Button>
      <span className="min-w-[6.5rem] text-center text-sm tabular-nums" aria-live="polite">
        {value} {value === 1 ? 'serving' : 'servings'}
      </span>
      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="More servings"
      >
        <Plus aria-hidden="true" />
      </Button>
      {value !== original && (
        <Button variant="ghost" size="sm" onClick={() => onChange(original)} aria-label={`Reset to ${original} servings`}>
          <RotateCcw aria-hidden="true" /> Reset
        </Button>
      )}
    </div>
  );
}
