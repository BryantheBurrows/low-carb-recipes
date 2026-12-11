// server/src/routes/recipes.ts
/**
 * Spoonacular proxy routes for a LOW-CARB recipe app.
 *
 * The browser only ever talks to `/api/*`. Each handler validates its input,
 * calls Spoonacular with the key in the `x-api-key` header (so it never
 * appears in a URL or log), and maps the response to the small,
 * provider-neutral shape the client uses (see client/src/lib/types.ts).
 *
 * Low-carb rule: every list request sends `maxCarbs=LOW_CARB_MAX_CARBS`
 * (grams per serving), so only low-carb recipes reach the app.
 *
 *   GET /api/search?q=      -> { meals: MealSummary[], maxCarbs }  (recipes/complexSearch)
 *   GET /api/filter?c=      -> { meals: MealSummary[], maxCarbs }  (complexSearch &type=)
 *     both also accept &ingredients=a,b &cuisine=Italian &maxTime=30
 *   GET /api/meal/:id       -> { meal: Meal }                      (recipes/{id}/information)
 *   GET /api/categories     -> { categories: Category[] }          (static list, no upstream call)
 *   GET /api/random         -> { meal: MealSummary }               (complexSearch &sort=random)
 *   GET /api/health         -> { ok: true }
 *
 * Spoonacular bills "points" per call (free plan: 150/day), so results are
 * cached in memory to save quota.
 */
import { Router, type NextFunction, type Request, type RequestHandler, type Response } from 'express';
import { config } from '../config.js';
import { HttpError } from '../lib/httpError.js';
import { TtlCache } from '../lib/ttlCache.js';
import { toQuantity, type Quantity, type RawMeasure } from '../lib/measures.js';
import { keywords, pickVideo, type VideoCandidate } from '../lib/videoMatch.js';

// ---------------------------------------------------------------------------
// Output shapes (mirrors client/src/lib/types.ts)
// ---------------------------------------------------------------------------

interface Nutrition {
  calories?: number;
  carbs?: number;
  netCarbs?: number;
  fiber?: number;
  protein?: number;
  fat?: number;
}
interface MealSummary {
  id: string;
  name: string;
  thumbnail: string;
  category?: string;
  area?: string;
  carbs?: number;
  readyInMinutes?: number;
}
interface Meal extends MealSummary {
  instructions: string;
  ingredients: { name: string; measure: string; quantity: { us?: Quantity; metric?: Quantity } }[];
  tags: string[];
  source?: string;
  servings?: number;
  nutrition?: Nutrition;
  /** YouTube URL, only when a matching recipe video was found. */
  youtube?: string;
}
interface ListResponse {
  meals: MealSummary[];
  maxCarbs: number;
}

// ---------------------------------------------------------------------------
// Spoonacular raw shapes (only the fields we read)
// ---------------------------------------------------------------------------

interface RawNutrient {
  name: string;
  amount: number;
  unit: string;
}
interface RawRecipe {
  id: number;
  title: string;
  image?: string;
  dishTypes?: string[];
  cuisines?: string[];
  diets?: string[];
  readyInMinutes?: number;
  servings?: number;
  sourceUrl?: string;
  instructions?: string | null;
  analyzedInstructions?: { steps: { number: number; step: string }[] }[];
  extendedIngredients?: {
    name: string;
    nameClean?: string | null;
    amount: number;
    unit: string;
    measures?: Partial<Record<'us' | 'metric', RawMeasure>>;
  }[];
  nutrition?: { nutrients?: RawNutrient[] };
}

/**
 * Meal types offered as category chips. Values are Spoonacular `type` values;
 * a whitelist both validates input and avoids an upstream call.
 */
const CATEGORIES = [
  'main course',
  'breakfast',
  'salad',
  'soup',
  'side dish',
  'appetizer',
  'snack',
  'dessert',
  'sauce',
  'drink',
] as const;

/** Spoonacular's cuisine values (also listed in client/src/lib/filters.ts). */
export const CUISINES = [
  'African', 'American', 'Asian', 'British', 'Cajun', 'Caribbean', 'Chinese', 'Eastern European', 'European',
  'French', 'German', 'Greek', 'Indian', 'Irish', 'Italian', 'Japanese', 'Jewish', 'Korean', 'Latin American',
  'Mediterranean', 'Mexican', 'Middle Eastern', 'Nordic', 'Southern', 'Spanish', 'Thai', 'Vietnamese',
] as const;

const titleCase = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

// Caches save Spoonacular quota points. Recipes rarely change.
/**
 * Optional filters shared by /search and /filter:
 *   ingredients=egg,spinach  (recipes must use all of them; max 5)
 *   cuisine=Italian          (one of CUISINES)
 *   maxTime=30               (minutes, 5–600)
 * Returns Spoonacular params plus a stable cache-key suffix.
 */
function parseFilters(req: Request): { params: Record<string, string | number>; key: string } {
  const params: Record<string, string | number> = {};
  const ingredients = queryString(req, ['ingredients'], 150);
  if (ingredients) {
    const list = ingredients
      .split(',')
      .map((i) => i.trim().toLowerCase())
      .filter(Boolean);
    if (list.length > 5) throw new HttpError(400, 'At most 5 ingredients');
    if (list.some((i) => !/^[\p{L} '-]{2,40}$/u.test(i))) throw new HttpError(400, 'Ingredients must be words separated by commas');
    params.includeIngredients = [...new Set(list)].sort().join(',');
  }
  const cuisine = queryString(req, ['cuisine'], 40);
  if (cuisine) {
    const match = CUISINES.find((c) => c.toLowerCase() === cuisine.toLowerCase());
    if (!match) throw new HttpError(400, 'Unknown cuisine');
    params.cuisine = match;
  }
  const maxTime = queryString(req, ['maxTime'], 4);
  if (maxTime) {
    const minutes = Number(maxTime);
    if (!Number.isInteger(minutes) || minutes < 5 || minutes > 600) throw new HttpError(400, 'maxTime must be 5–600 minutes');
    params.maxReadyTime = minutes;
  }
  return { params, key: JSON.stringify(params) };
}

const listCache = new TtlCache<ListResponse>(30 * 60 * 1000, 200);
const mealCache = new TtlCache<Meal>(6 * 60 * 60 * 1000, 500);

/**
 * Forward a request to Spoonacular.
 *
 * - The key travels in the `x-api-key` header, never in the URL, so it can't
 *   leak through logs or error messages.
 * - An AbortController enforces a timeout.
 * - 401/402 (bad key / quota used up) are logged clearly server-side but
 *   returned to the browser as generic messages.
 */
async function fetchSpoonacular<T>(endpoint: string, params: Record<string, string | number | boolean> = {}): Promise<T> {
  if (!config.apiKey) {
    throw new HttpError(503, 'Recipe service is not configured (missing API key on the server)');
  }
  const url = new URL(`${config.apiBase}/${endpoint}`);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, String(value));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.upstreamTimeoutMs);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { accept: 'application/json', 'x-api-key': config.apiKey },
    });
    if (res.status === 401) {
      console.warn('[upstream] Spoonacular rejected the API key (401). Check SPOONACULAR_API_KEY.');
      throw new HttpError(502, 'Recipe service rejected the server configuration');
    }
    if (res.status === 402) {
      console.warn('[upstream] Spoonacular daily quota exhausted (402).');
      throw new HttpError(503, 'Daily recipe limit reached — please try again tomorrow');
    }
    if (res.status === 404) throw new HttpError(404, 'Recipe not found');
    if (!res.ok) throw new HttpError(502, `Recipe service responded with status ${res.status}`);
    try {
      return (await res.json()) as T;
    } catch {
      throw new HttpError(502, 'Recipe service returned an invalid response');
    }
  } catch (err) {
    if (err instanceof HttpError) throw err;
    if (err instanceof Error && err.name === 'AbortError') throw new HttpError(504, 'Recipe service timed out');
    throw new HttpError(502, 'Could not reach the recipe service');
  } finally {
    clearTimeout(timer);
  }
}

// ---------------------------------------------------------------------------
// Mapping
// ---------------------------------------------------------------------------

const round = (n: number | undefined) => (typeof n === 'number' ? Math.round(n * 10) / 10 : undefined);

function nutrient(recipe: RawRecipe, name: string): number | undefined {
  return round(recipe.nutrition?.nutrients?.find((n) => n.name.toLowerCase() === name.toLowerCase())?.amount);
}

function toSummary(r: RawRecipe, category?: string): MealSummary {
  return {
    id: String(r.id),
    name: r.title,
    thumbnail: r.image ?? '',
    category: category ?? (r.dishTypes?.[0] ? titleCase(r.dishTypes[0]) : undefined),
    area: r.cuisines?.[0],
    carbs: nutrient(r, 'Carbohydrates'),
    readyInMinutes: r.readyInMinutes,
  };
}

/** Spoonacular's free-text instructions may contain HTML; reduce it to plain text lines. */
function stripHtml(html: string): string {
  return html
    .replace(/<\/(li|p|div|br)>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

function formatAmount(amount: number, unit: string): string {
  const rounded = Math.round(amount * 100) / 100;
  return `${rounded} ${unit}`.trim();
}

function toMeal(r: RawRecipe): Meal {
  const steps = (r.analyzedInstructions ?? []).flatMap((block) => block.steps.map((s) => s.step.trim()));
  const carbs = nutrient(r, 'Carbohydrates');
  const fiber = nutrient(r, 'Fiber');
  return {
    ...toSummary(r),
    carbs,
    instructions: steps.length > 0 ? steps.join('\n') : stripHtml(r.instructions ?? ''),
    ingredients: (r.extendedIngredients ?? []).map((i) => ({
      name: i.nameClean || i.name,
      measure: formatAmount(i.amount, i.unit),
      // Structured amounts in both systems; the client scales and formats them
      // (and falls back to `measure` for older saved copies).
      quantity: { us: toQuantity(i.measures?.us, 'us'), metric: toQuantity(i.measures?.metric, 'metric') },
    })),
    tags: (r.diets ?? []).map(titleCase),
    source: r.sourceUrl || undefined,
    servings: r.servings,
    nutrition: {
      calories: nutrient(r, 'Calories'),
      carbs,
      fiber,
      netCarbs: carbs !== undefined && fiber !== undefined ? round(Math.max(0, carbs - fiber)) : undefined,
      protein: nutrient(r, 'Protein'),
      fat: nutrient(r, 'Fat'),
    },
  };
}

// ---------------------------------------------------------------------------
// Recipe videos (YouTube) via Spoonacular's video search
// ---------------------------------------------------------------------------

/**
 * Find a YouTube video for a recipe, or undefined.
 *
 * Spoonacular's video index rarely matches a full recipe title, so we search
 * for the first two key words (usually the main ingredients) and let
 * pickVideo() keep only a close match. Costs 1 quota point per recipe; the
 * result is cached with the recipe. Any failure just means "no link".
 */
async function findVideo(title: string): Promise<string | undefined> {
  if (!config.videoLinks) return undefined;
  const words = keywords(title);
  if (words.length === 0) return undefined;
  try {
    const data = await fetchSpoonacular<{ videos?: VideoCandidate[] }>('food/videos/search', {
      query: words.slice(0, 2).join(' '),
      number: 10,
    });
    const best = pickVideo(title, data.videos ?? []);
    return best ? `https://www.youtube.com/watch?v=${best.youTubeId}` : undefined;
  } catch {
    return undefined;
  }
}

/** One low-carb list query. `maxCarbs` makes Spoonacular include carbs per result. */
async function lowCarbSearch(params: Record<string, string | number | boolean>, category?: string): Promise<ListResponse> {
  const data = await fetchSpoonacular<{ results: RawRecipe[] }>('recipes/complexSearch', {
    maxCarbs: config.maxCarbs,
    number: config.resultsPerPage,
    addRecipeInformation: true,
    ...params,
  });
  return { meals: data.results.map((r) => toSummary(r, category)), maxCarbs: config.maxCarbs };
}

// ---------------------------------------------------------------------------
// Express plumbing
// ---------------------------------------------------------------------------

const asyncHandler =
  (fn: (req: Request, res: Response) => Promise<void>): RequestHandler =>
  (req: Request, res: Response, next: NextFunction) => {
    fn(req, res).catch(next);
  };

function setCacheHeaders(res: Response, maxAgeSeconds: number, swrSeconds = 0): void {
  res.set(
    'Cache-Control',
    `public, max-age=${maxAgeSeconds}${swrSeconds ? `, stale-while-revalidate=${swrSeconds}` : ''}`,
  );
}

function queryString(req: Request, names: string[], maxLength: number): string | undefined {
  for (const name of names) {
    const value = req.query[name];
    if (value === undefined) continue;
    if (typeof value !== 'string') throw new HttpError(400, `Query parameter "${name}" must be a string`);
    const trimmed = value.trim();
    if (trimmed.length > maxLength) {
      throw new HttpError(400, `Query parameter "${name}" must be at most ${maxLength} characters`);
    }
    return trimmed;
  }
  return undefined;
}

export const recipesRouter = Router();

recipesRouter.get('/health', (_req, res) => {
  res.set('Cache-Control', 'no-store').json({ ok: true, configured: Boolean(config.apiKey) });
});

recipesRouter.get(
  '/search',
  asyncHandler(async (req, res) => {
    const q = queryString(req, ['q', 's'], 100) ?? '';
    const filters = parseFilters(req);
    const key = `search:${q.toLowerCase()}:${filters.key}`;
    // No query = "browse": most popular low-carb recipes.
    const [data, hit] = await listCache.getOrLoad(key, () =>
      lowCarbSearch({ ...(q ? { query: q } : { sort: 'popularity' }), ...filters.params }),
    );
    res.set('X-Cache', hit ? 'HIT' : 'MISS');
    setCacheHeaders(res, 900, 86_400);
    res.json(data);
  }),
);

recipesRouter.get(
  '/filter',
  asyncHandler(async (req, res) => {
    const raw = queryString(req, ['c'], 50);
    if (!raw) throw new HttpError(400, 'Query parameter "c" (category) is required');
    const type = raw.toLowerCase();
    if (!(CATEGORIES as readonly string[]).includes(type)) throw new HttpError(400, 'Unknown category');

    const filters = parseFilters(req);
    const [data, hit] = await listCache.getOrLoad(`filter:${type}:${filters.key}`, () =>
      lowCarbSearch({ type, sort: 'popularity', ...filters.params }, titleCase(type)),
    );
    res.set('X-Cache', hit ? 'HIT' : 'MISS');
    setCacheHeaders(res, 900, 86_400);
    res.json(data);
  }),
);

recipesRouter.get(
  '/meal/:id',
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    if (!/^\d{1,10}$/.test(id ?? '')) throw new HttpError(400, 'Recipe id must be numeric');
    const [meal, hit] = await mealCache.getOrLoad(id!, async () => {
      const raw = await fetchSpoonacular<RawRecipe>(`recipes/${id}/information`, { includeNutrition: true });
      const youtube = await findVideo(raw.title);
      return { ...toMeal(raw), ...(youtube ? { youtube } : {}) };
    });
    res.set('X-Cache', hit ? 'HIT' : 'MISS');
    setCacheHeaders(res, 3600, 86_400);
    res.json({ meal });
  }),
);

recipesRouter.get('/categories', (_req, res) => {
  setCacheHeaders(res, 86_400, 7 * 86_400);
  res.json({
    categories: CATEGORIES.map((value, i) => ({
      id: String(i + 1),
      name: titleCase(value),
      thumbnail: '',
      description: '',
    })),
  });
});

recipesRouter.get(
  '/random',
  asyncHandler(async (_req, res) => {
    // /recipes/random can't filter by carbs, so use complexSearch with random sort.
    const data = await lowCarbSearch({ sort: 'random', number: 1 });
    const meal = data.meals[0];
    if (!meal) throw new HttpError(502, 'Recipe service returned no recipe');
    res.set('Cache-Control', 'no-store');
    res.json({ meal });
  }),
);
