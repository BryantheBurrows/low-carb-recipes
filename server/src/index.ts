// server/src/index.ts
/** Starts the Express app (src/app.ts) as an HTTP server: local dev, Docker and Render. */
import { app } from './app.js';
import { config } from './config.js';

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
