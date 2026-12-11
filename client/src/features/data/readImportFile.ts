// client/src/features/data/readImportFile.ts
/** Work out what an import file is and read it (no saving happens here). */
import { parseJsonImport, type BackupData } from './backup';
import { parseMarkdown } from './markdown';
import { parsePaprika } from './paprika';
import { LIMITS, type ImportedRecipe } from './types';

export type FileResult =
  | { file: string; kind: 'backup'; data: BackupData; skipped: number }
  | { file: string; kind: 'recipes'; format: 'JSON' | 'Markdown' | 'Paprika'; recipes: ImportedRecipe[]; skipped: number }
  | { file: string; kind: 'error'; message: string };

export async function readImportFile(name: string, bytes: Uint8Array): Promise<FileResult> {
  try {
    if (bytes.length > LIMITS.fileBytes) return { file: name, kind: 'error', message: 'File is larger than 25 MB.' };
    const lower = name.toLowerCase();
    const isGzipOrZip = (bytes[0] === 0x1f && bytes[1] === 0x8b) || (bytes[0] === 0x50 && bytes[1] === 0x4b);
    if (lower.endsWith('.paprikarecipes') || lower.endsWith('.paprikarecipe') || isGzipOrZip) {
      const { recipes, failed } = await parsePaprika(bytes);
      if (recipes.length === 0) return { file: name, kind: 'error', message: 'No Paprika recipes could be read from this file.' };
      return { file: name, kind: 'recipes', format: 'Paprika', recipes, skipped: failed };
    }
    const text = new TextDecoder().decode(bytes).replace(/^\uFEFF/, '');
    if (lower.endsWith('.json') || /^\s*[[{]/.test(text)) {
      const parsed = parseJsonImport(text);
      return parsed.kind === 'backup'
        ? { file: name, kind: 'backup', data: parsed.data, skipped: parsed.skipped }
        : { file: name, kind: 'recipes', format: 'JSON', recipes: parsed.recipes, skipped: parsed.skipped };
    }
    const recipes = parseMarkdown(text);
    if (recipes.length === 0) {
      return { file: name, kind: 'error', message: 'No recipes found. Each recipe should start with a “# Recipe name” line.' };
    }
    return { file: name, kind: 'recipes', format: 'Markdown', recipes, skipped: 0 };
  } catch (err) {
    return { file: name, kind: 'error', message: err instanceof Error ? err.message : 'Could not read this file.' };
  }
}
