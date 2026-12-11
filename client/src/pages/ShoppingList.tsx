// client/src/pages/ShoppingList.tsx
/**
 * Shopping list: recipes you added (each with its own servings), their
 * ingredients combined into one list with "got it" checkboxes, and export to
 * CSV, JSON, print or clipboard. Stored in IndexedDB, so it works offline.
 */
import { ClipboardCopy, FileJson, FileSpreadsheet, Printer, ShoppingCart, Trash2, X } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { ServingsStepper } from '@/components/ServingsStepper';
import { UnitsToggle } from '@/components/UnitsToggle';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { aggregateList, toCsv, toJson, toText } from '@/features/shoppingList/aggregate';
import {
  useCheckedItems,
  useClearList,
  useRemoveFromList,
  useSetListServings,
  useShoppingList,
} from '@/features/shoppingList/useShoppingList';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useUnits } from '@/lib/units';
import { mealImage, pluralize } from '@/lib/utils';

/** Save text as a file via a temporary object URL. */
function download(filename: string, type: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function ShoppingList() {
  useDocumentTitle('Shopping list');
  const [units] = useUnits();
  const list = useShoppingList();
  const remove = useRemoveFromList();
  const setServings = useSetListServings();
  const clearList = useClearList();
  const { checked, toggle, clear: clearChecked } = useCheckedItems();

  const recipes = useMemo(() => list.data ?? [], [list.data]);
  const items = useMemo(() => aggregateList(recipes, units), [recipes, units]);
  const toBuy = items.filter((i) => !checked.has(i.key));
  const got = items.filter((i) => checked.has(i.key));
  const date = new Date().toISOString().slice(0, 10);

  if (list.isPending) {
    return (
      <div className="space-y-4" aria-busy="true">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Shopping list</h1>
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }
  if (list.isError) {
    return <ErrorState title="Could not open your shopping list" message={list.error.message} onRetry={() => void list.refetch()} />;
  }

  if (recipes.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Shopping list</h1>
        <EmptyState
          icon={ShoppingCart}
          title="Your shopping list is empty"
          description="Open a recipe and choose “Add to shopping list”. Ingredients from several recipes are combined here."
        >
          <Button asChild>
            <Link to="/">Browse recipes</Link>
          </Button>
        </EmptyState>
      </div>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(toText(items, checked));
      toast.success('Shopping list copied');
    } catch {
      toast.error('Could not copy the list');
    }
  };

  const renderItem = (item: (typeof items)[number]) => {
    const id = `item-${item.key.replace(/[^a-z0-9]+/g, '-')}`;
    const done = checked.has(item.key);
    return (
      <li key={item.key} className="flex items-start gap-3 py-2">
        <input
          id={id}
          type="checkbox"
          checked={done}
          onChange={() => toggle(item.key)}
          className="mt-1 h-4 w-4 shrink-0 accent-[hsl(var(--primary))]"
        />
        <label htmlFor={id} className="flex-1 cursor-pointer">
          <span className={done ? 'text-muted-foreground line-through' : 'font-medium'}>{item.name}</span>
          {item.amount && <span className="ml-2 text-sm tabular-nums text-muted-foreground">{item.amount}</span>}
          {item.recipes.length > 1 && (
            <span className="block text-xs text-muted-foreground">For {item.recipes.join(', ')}</span>
          )}
        </label>
      </li>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Shopping list</h1>
          <p className="text-muted-foreground">
            {pluralize(items.length, 'ingredient')} from {pluralize(recipes.length, 'recipe')} · saved on this device.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden" role="group" aria-label="Export shopping list">
          <Button variant="outline" size="sm" onClick={() => void copy()}>
            <ClipboardCopy aria-hidden="true" /> Copy
          </Button>
          <Button variant="outline" size="sm" onClick={() => download(`shopping-list-${date}.csv`, 'text/csv', toCsv(items, checked))}>
            <FileSpreadsheet aria-hidden="true" /> CSV
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => download(`shopping-list-${date}.json`, 'application/json', toJson(items, checked, recipes, units))}
          >
            <FileJson aria-hidden="true" /> JSON
          </Button>
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer aria-hidden="true" /> Print
          </Button>
        </div>
      </div>

      <section aria-labelledby="list-recipes" className="space-y-2 print:hidden">
        <h2 id="list-recipes" className="text-lg font-semibold">
          Recipes
        </h2>
        <ul className="divide-y rounded-lg border">
          {recipes.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-3 p-3">
              <img src={mealImage(r.thumbnail, 'small')} alt="" className="h-12 w-16 rounded object-cover" loading="lazy" />
              <Link to={`/meal/${r.id}`} className="min-w-0 flex-1 font-medium hover:underline">
                {r.name}
              </Link>
              {r.baseServings ? (
                <ServingsStepper
                  value={r.servings}
                  original={r.baseServings}
                  onChange={(servings) => setServings.mutate({ id: r.id, servings })}
                />
              ) : null}
              <Button variant="ghost" size="icon" onClick={() => remove.mutate(r.id)} aria-label={`Remove ${r.name} from the list`}>
                <X aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="list-items" className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="list-items" className="text-lg font-semibold">
            To buy <span className="text-sm font-normal text-muted-foreground">({toBuy.length})</span>
          </h2>
          <UnitsToggle className="print:hidden" />
        </div>
        {toBuy.length === 0 ? (
          <p className="text-sm text-muted-foreground">You’ve got everything. 🎉</p>
        ) : (
          <ul className="divide-y rounded-lg border px-3">{toBuy.map(renderItem)}</ul>
        )}
      </section>

      {got.length > 0 && (
        <section aria-labelledby="list-got" className="space-y-2 print:hidden">
          <div className="flex items-center justify-between gap-3">
            <h2 id="list-got" className="text-lg font-semibold">
              Got it <span className="text-sm font-normal text-muted-foreground">({got.length})</span>
            </h2>
            <Button variant="ghost" size="sm" onClick={clearChecked}>
              Uncheck all
            </Button>
          </div>
          <ul className="divide-y rounded-lg border px-3">{got.map(renderItem)}</ul>
        </section>
      )}

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" className="print:hidden">
            <Trash2 aria-hidden="true" /> Clear list
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Clear the shopping list?</DialogTitle>
            <DialogDescription>This removes all {pluralize(recipes.length, 'recipe')} from the list on this device.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button
                variant="destructive"
                onClick={() => {
                  clearList.mutate();
                  clearChecked();
                }}
              >
                Clear list
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
