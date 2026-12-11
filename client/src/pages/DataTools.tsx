// client/src/pages/DataTools.tsx
/**
 * Import & export.
 *  - Back up everything on this device to one JSON file, and restore it (merge or replace).
 *  - Export favorites (all, or one tag) as Markdown, JSON or Paprika.
 *  - Bulk-import recipes from Paprika (.paprikarecipes / .paprikarecipe), Markdown or JSON;
 *    several files at once, with a preview before anything is saved.
 * Everything runs in the browser; nothing is uploaded.
 */
import { useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, Archive, CheckCircle2, Download, FileJson, FileText, FileUp, Loader2, Upload } from 'lucide-react';
import { useId, useMemo, useRef, useState, type DragEvent } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { applyBackup, createBackup, recipesToJson } from '@/features/data/backup';
import { toMarkdown } from '@/features/data/markdown';
import { toPaprikaArchive } from '@/features/data/paprika';
import { readImportFile, type FileResult } from '@/features/data/readImportFile';
import { saveImportedRecipes } from '@/features/data/saveRecipes';
import { favoriteToMeal } from '@/features/favorites/db';
import { tagCounts } from '@/features/favorites/tags';
import { useFavorites } from '@/features/favorites/useFavorites';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { queryKeys } from '@/lib/queryClient';
import { useUnits } from '@/lib/units';
import { pluralize } from '@/lib/utils';

const selectClass =
  'h-10 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

function download(filename: string, type: string, data: string | Uint8Array) {
  const url = URL.createObjectURL(new Blob([data as BlobPart], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function DataTools() {
  useDocumentTitle('Import & export');
  const ids = { tag: useId(), file: useId() };
  const queryClient = useQueryClient();
  const [units, setUnits] = useUnits();
  const { data: favorites } = useFavorites();
  const [tag, setTag] = useState('');
  const [results, setResults] = useState<FileResult[]>([]);
  const [reading, setReading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const date = new Date().toISOString().slice(0, 10);

  const tags = useMemo(() => tagCounts(favorites ?? []), [favorites]);
  // Only complete favorites can be exported with ingredients and steps.
  const exportable = useMemo(
    () => (favorites ?? []).filter((f) => f.complete && (!tag || f.userTags?.includes(tag))),
    [favorites, tag],
  );
  const exportMeals = () => exportable.map((f) => ({ ...favoriteToMeal(f), userTags: f.userTags }));
  const suffix = tag ? `-${tag.replace(/\s+/g, '-')}` : '';

  const refreshAll = () =>
    Promise.all(
      [queryKeys.favorites, ['shoppingList'], ['mealPlan']].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
    );

  const readFiles = async (files: FileList | File[]) => {
    setReading(true);
    try {
      const list = [...files].slice(0, 50);
      setResults(await Promise.all(list.map(async (f) => readImportFile(f.name, new Uint8Array(await f.arrayBuffer())))));
    } finally {
      setReading(false);
    }
  };

  const recipeCount = results.reduce((n, r) => n + (r.kind === 'recipes' ? r.recipes.length : 0), 0);
  const backups = results.filter((r): r is Extract<FileResult, { kind: 'backup' }> => r.kind === 'backup');

  const runImport = async (mode: 'merge' | 'replace') => {
    setSaving(true);
    try {
      let added = 0;
      let duplicates = 0;
      for (const b of backups) {
        await applyBackup(b.data, mode);
        if (b.data.units) setUnits(b.data.units);
      }
      const recipes = results.flatMap((r) => (r.kind === 'recipes' ? r.recipes : []));
      if (recipes.length) ({ added, duplicates } = await saveImportedRecipes(recipes, 'imported'));
      await refreshAll();
      const restored = backups.reduce((n, b) => n + b.data.favorites.length, 0);
      toast.success('Import finished', {
        description: [
          backups.length ? `Backup restored (${pluralize(restored, 'favorite')})` : '',
          recipes.length ? `${pluralize(added, 'recipe')} added` : '',
          duplicates ? `${duplicates} already saved, skipped` : '',
        ]
          .filter(Boolean)
          .join(' · '),
      });
      setResults([]);
      if (fileInput.current) fileInput.current.value = '';
    } catch (err) {
      toast.error('Import failed', { description: err instanceof Error ? err.message : undefined });
    } finally {
      setSaving(false);
    }
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length) void readFiles(e.dataTransfer.files);
  };

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Import & export</h1>
        <p className="text-muted-foreground">Everything happens in your browser; files are never uploaded.</p>
      </div>

      <section aria-labelledby="backup-heading" className="space-y-3 rounded-lg border p-4">
        <h2 id="backup-heading" className="flex items-center gap-2 text-lg font-semibold">
          <Archive className="h-5 w-5" aria-hidden="true" /> Back up this device
        </h2>
        <p className="text-sm text-muted-foreground">
          One JSON file with your favorites (including tags and imported recipes), shopping list, meal plan and units setting.
          Restore it below on any device.
        </p>
        <Button
          onClick={async () => download(`low-carb-recipes-backup-${date}.json`, 'application/json', await createBackup(units))}
        >
          <Download aria-hidden="true" /> Download backup
        </Button>
      </section>

      <section aria-labelledby="export-heading" className="space-y-3 rounded-lg border p-4">
        <h2 id="export-heading" className="flex items-center gap-2 text-lg font-semibold">
          <Upload className="h-5 w-5" aria-hidden="true" /> Export favorites
        </h2>
        <div className="flex flex-wrap items-end gap-3">
          <div className="space-y-1">
            <label htmlFor={ids.tag} className="block text-sm font-medium">
              Which recipes
            </label>
            <select id={ids.tag} className={selectClass} value={tag} onChange={(e) => setTag(e.target.value)}>
              <option value="">All favorites</option>
              {tags.map((t) => (
                <option key={t.tag} value={t.tag}>
                  Tagged “{t.tag}” ({t.count})
                </option>
              ))}
            </select>
          </div>
          <p className="pb-2 text-sm text-muted-foreground" aria-live="polite">
            {pluralize(exportable.length, 'recipe')} · amounts in {units === 'metric' ? 'metric' : 'US'} units
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Export format">
          <Button
            variant="outline"
            disabled={!exportable.length}
            onClick={() => download(`recipes${suffix}-${date}.md`, 'text/markdown', toMarkdown(exportMeals(), units, window.location.origin))}
          >
            <FileText aria-hidden="true" /> Markdown
          </Button>
          <Button
            variant="outline"
            disabled={!exportable.length}
            onClick={() => download(`recipes${suffix}-${date}.json`, 'application/json', recipesToJson(exportable))}
          >
            <FileJson aria-hidden="true" /> JSON
          </Button>
          <Button
            variant="outline"
            disabled={!exportable.length}
            onClick={async () => {
              try {
                download(`recipes${suffix}-${date}.paprikarecipes`, 'application/zip', await toPaprikaArchive(exportMeals(), units));
              } catch {
                toast.error('This browser cannot create Paprika files.');
              }
            }}
          >
            <Archive aria-hidden="true" /> Paprika
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Paprika: open the .paprikarecipes file in Paprika Recipe Manager (File → Import). Favorites marked “Summary only” are skipped
          because their ingredients aren’t saved yet.
        </p>
      </section>

      <section aria-labelledby="import-heading" className="space-y-3 rounded-lg border p-4">
        <h2 id="import-heading" className="flex items-center gap-2 text-lg font-semibold">
          <FileUp className="h-5 w-5" aria-hidden="true" /> Import
        </h2>
        <p className="text-sm text-muted-foreground">
          A backup from this app, or recipes from Paprika (.paprikarecipes), Markdown (.md) or JSON. You can choose several files.
          Imported recipes are saved to your favorites with the tag “imported”.
        </p>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          className={`flex flex-col items-center gap-2 rounded-lg border-2 border-dashed p-6 text-center ${dragOver ? 'border-primary bg-primary/5' : ''}`}
        >
          <label htmlFor={ids.file} className="text-sm">
            Drop files here, or
          </label>
          <input
            ref={fileInput}
            id={ids.file}
            type="file"
            multiple
            accept=".json,.md,.markdown,.txt,.paprikarecipes,.paprikarecipe,application/json,text/markdown,text/plain"
            onChange={(e) => e.target.files && void readFiles(e.target.files)}
            className="max-w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-2 file:text-sm file:font-medium"
          />
        </div>

        <div aria-live="polite" className="space-y-3">
          {reading && (
            <p className="flex items-center gap-2 text-sm">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Reading files…
            </p>
          )}
          {results.length > 0 && (
            <>
              <ul className="divide-y rounded-md border text-sm">
                {results.map((r, i) => (
                  <li key={`${r.file}-${i}`} className="flex flex-wrap items-start gap-2 p-3">
                    {r.kind === 'error' ? (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="break-all font-medium">{r.file}</p>
                      {r.kind === 'error' && <p className="text-destructive">{r.message}</p>}
                      {r.kind === 'backup' && (
                        <p className="text-muted-foreground">
                          Backup: {pluralize(r.data.favorites.length, 'favorite')}, {pluralize(r.data.shoppingList.length, 'shopping-list recipe')},{' '}
                          {pluralize(r.data.mealPlan.length, 'planned meal')}
                          {r.skipped ? ` · ${r.skipped} invalid entries ignored` : ''}
                        </p>
                      )}
                      {r.kind === 'recipes' && (
                        <>
                          <p className="text-muted-foreground">
                            <Badge variant="outline" className="mr-1">
                              {r.format}
                            </Badge>
                            {pluralize(r.recipes.length, 'recipe')}
                            {r.skipped ? ` · ${r.skipped} could not be read` : ''}
                          </p>
                          <p className="line-clamp-2 text-xs text-muted-foreground">
                            {r.recipes
                              .slice(0, 8)
                              .map((x) => x.name)
                              .join(', ')}
                            {r.recipes.length > 8 ? ', …' : ''}
                          </p>
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                <Button disabled={saving || (recipeCount === 0 && backups.length === 0)} onClick={() => void runImport('merge')}>
                  {saving ? <Loader2 className="animate-spin" aria-hidden="true" /> : <FileUp aria-hidden="true" />}
                  {backups.length ? 'Import and merge' : `Import ${pluralize(recipeCount, 'recipe')}`}
                </Button>
                {backups.length > 0 && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" disabled={saving}>
                        Replace everything
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Replace everything on this device?</DialogTitle>
                        <DialogDescription>
                          Your current favorites, shopping list and meal plan are deleted and replaced by the backup. This can’t be undone;
                          download a backup first if you might need them.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <DialogClose asChild>
                          <Button variant="destructive" onClick={() => void runImport('replace')}>
                            Replace
                          </Button>
                        </DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                )}
                <Button variant="ghost" onClick={() => setResults([])} disabled={saving}>
                  Cancel
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      <p className="text-sm text-muted-foreground">
        Imported recipes appear in <Link to="/favorites?tag=imported" className="text-primary underline-offset-4 hover:underline">Favorites</Link>. They
        can be scaled, planned and added to the shopping list like any other recipe.
      </p>
    </div>
  );
}
