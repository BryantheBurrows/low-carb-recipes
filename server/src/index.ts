// server/src/index.ts
/**
 * Express entry point: security middleware, the /api proxy, optional static
 * hosting of the built client, and centralised error handling.
 */
import compression from 'compression';
import cors, { type CorsOptions } from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import helmet from 'helmet';
import { config } from './config.js';
import { HttpError } from './lib/httpError.js';
import { recipesRouter } from './routes/recipes.js';
import { storesRouter } from './routes/stores.js';

const app = express();

// Behind Render/Heroku/NGINX the client IP and protocol come from X-Forwarded-*.
app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        // Any https image: recipes imported from other apps can link photos anywhere.
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'"],
        workerSrc: ["'self'"],
        manifestSrc: ["'self'"],
        frameSrc: ["'none'"],
        objectSrc: ["'none'"],
        // Only behind HTTPS: on plain http this would send the browser to https:// URLs that don't exist.
        upgradeInsecureRequests: config.httpsOnly ? [] : null,
      },
    },
    strictTransportSecurity: config.httpsOnly ? { maxAge: 31_536_000, includeSubDomains: true } : false,
    // Meal images are cross-origin; don't require CORP on them.
    crossOriginEmbedderPolicy: false,
  }),
);

/**
 * CORS: in dev, reflect any origin (Vite usually proxies anyway, so requests
 * are same-origin). In production only explicitly listed origins are allowed.
 */
const corsOptions: CorsOptions = {
  origin: config.corsOrigins.length > 0 ? config.corsOrigins : !config.isProd,
  methods: ['GET', 'HEAD', 'OPTIONS'],
  maxAge: 600,
};
app.use('/api', cors(corsOptions));
app.use(compression());

// Minimal access log. Only our own path is logged — never the upstream URL/key.
app.use('/api', (req, res, next) => {
  const start = performance.now();
  res.on('finish', () => {
    const ms = (performance.now() - start).toFixed(0);
    // Store lookups carry the user's coordinates: log the path only.
    const url = req.originalUrl.startsWith('/api/stores') ? '/api/stores' : req.originalUrl;
    console.log(`${req.method} ${url} -> ${res.statusCode} ${ms}ms`);
  });
  next();
});

app.use('/api', recipesRouter);
app.use('/api', storesRouter);

// Unknown API routes get JSON, not the SPA's index.html.
app.use('/api', (_req, _res, next) => next(new HttpError(404, 'Not found')));

/**
 * Optional: serve the built client (single-service deploy).
 * sw.js / index.html must not be cached long, or PWA updates would stall.
 */
if (config.serveClient) {
  const dist = config.clientDist;
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    console.warn(`SERVE_CLIENT=true but ${dist}/index.html was not found. Run "npm run build" in /client.`);
  } else {
    app.use(
      express.static(dist, {
        index: false,
        setHeaders(res, filePath) {
          const name = path.basename(filePath);
          if (name === 'sw.js' || name === 'index.html' || name.endsWith('.webmanifest')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      }),
    );
    // SPA fallback for client-side routes.
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(dist, 'index.html'));
    });
  }
}

// Centralised error handler: expose safe messages only.
 
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof HttpError) {
    if (err.status >= 500) console.warn(`[upstream] ${err.message}`);
    res
      .status(err.status)
      .set('Cache-Control', 'no-store')
      .set('Vercel-CDN-Cache-Control', 'no-store')
      .json({ error: err.message, ...(err.code ? { code: err.code } : {}) });
    return;
  }
  console.error('[unhandled]', err);
  res.status(500).set('Cache-Control', 'no-store').json({ error: 'Internal server error' });
});

const server = app.listen(config.port, () => {
  console.log(`Low-carb recipes proxy listening on http://localhost:${config.port} (${config.nodeEnv})`);
  console.log(`Upstream: ${config.apiBase} · max ${config.maxCarbs} g carbs/serving`);
  if (!config.apiKey) console.warn('SPOONACULAR_API_KEY is not set — /api/* will return 503 until it is.');
});

// Graceful shutdown for container platforms.
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    console.log(`${signal} received, shutting down…`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10_000).unref();
  });
}
