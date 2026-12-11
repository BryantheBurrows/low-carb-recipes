// client/src/components/TagManager.tsx
/** "Manage tags" dialog: rename or delete a tag across all favorites. */
import { Check, Pencil, Tags, Trash2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { normalizeTag } from '@/features/favorites/tags';
import { useDeleteTag, useRenameTag } from '@/features/favorites/useFavorites';
import { pluralize } from '@/lib/utils';

export function TagManager({ tags }: { tags: { tag: string; count: number }[] }) {
  const rename = useRenameTag();
  const remove = useDeleteTag();
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const save = (e: FormEvent) => {
    e.preventDefault();
    const to = normalizeTag(draft);
    if (editing && to && to !== editing) rename.mutate({ from: editing, to });
    setEditing(null);
  };

  return (
    <Dialog onOpenChange={() => setEditing(null)}>
      <DialogTrigger asChild>
        <Button variant="outline" disabled={tags.length === 0}>
          <Tags aria-hidden="true" /> Manage tags
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Manage tags</DialogTitle>
          <DialogDescription>Renaming or deleting a tag changes it on every favorite. Add tags from a recipe’s page.</DialogDescription>
        </DialogHeader>
        <ul className="divide-y rounded-md border">
          {tags.map(({ tag, count }) => (
            <li key={tag} className="flex items-center gap-2 p-2">
              {editing === tag ? (
                <form onSubmit={save} className="flex flex-1 items-center gap-2">
                  <label htmlFor={`rename-${tag}`} className="sr-only">
                    New name for {tag}
                  </label>
                  <Input
                    id={`rename-${tag}`}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    maxLength={30}
                    autoFocus
                    className="h-9"
                  />
                  <Button type="submit" size="icon" variant="secondary" aria-label="Save new name">
                    <Check aria-hidden="true" />
                  </Button>
                  <Button type="button" size="icon" variant="ghost" onClick={() => setEditing(null)} aria-label="Cancel rename">
                    <X aria-hidden="true" />
                  </Button>
                </form>
              ) : (
                <>
                  <span className="flex-1 font-medium">{tag}</span>
                  <span className="text-sm text-muted-foreground">{pluralize(count, 'recipe')}</span>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => {
                      setEditing(tag);
                      setDraft(tag);
                    }}
                    aria-label={`Rename tag ${tag}`}
                  >
                    <Pencil aria-hidden="true" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => remove.mutate(tag)} aria-label={`Delete tag ${tag}`}>
                    <Trash2 aria-hidden="true" />
                  </Button>
                </>
              )}
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
