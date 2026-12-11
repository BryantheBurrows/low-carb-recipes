// client/vite.config.ts
import react from '@vitejs/plugin-react';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';

const root = path.dirname(fileURLToPath(import.meta.url));

/** Recursively list files in a directory, returned as URL paths ("/icons/x.png"). */
function listFiles(dir: string, base = ''): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const rel = `${base}/${entry.name}`;
    return entry.isDirectory() ? listFiles(path.join(dir, entry.name), rel) : [rel];
  });
}

/**
 * Hand-rolled service worker build step (no Workbox).
 *
 * At build time we know every hashed asset Vite emitted. This plugin:
 *  1. collects bundle files + everything in /public into a precache list,
 *  2. derives a VERSION from the content of those files (so any change to the
 *     app produces a new SW, which triggers install/activate + old-cache cleanup),
 *  3. injects both into src/sw.js and emits it as /sw.js at the site root
 *     (root scope lets it control every route).
 */
function serviceWorkerPlugin(): Plugin {
  const swSource = path.join(root, 'src/sw.js');
  const publicDir = path.join(root, 'public');
  // Deploy-only files that should never be precached.
  const excluded = new Set(['/_redirects', '/_headers', '/sw.js', '/robots.txt']);

  return {
    name: 'recipes-pwa:service-worker',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const hash = crypto.createHash('sha256');
      const bundleFiles: string[] = [];

      for (const [fileName, output] of Object.entries(bundle)) {
        if (fileName.endsWith('.map')) continue;
        bundleFiles.push(`/${fileName}`);
        hash.update(fileName);
        hash.update(output.type === 'chunk' ? output.code : output.source);
      }

      const publicFiles = listFiles(publicDir).filter((f) => !excluded.has(f));
      for (const file of publicFiles) hash.update(fs.readFileSync(path.join(publicDir, file)));

      const swTemplate = fs.readFileSync(swSource, 'utf8');
      hash.update(swTemplate);

      const precache = Array.from(new Set(['/index.html', ...bundleFiles, ...publicFiles])).sort();
      const version = hash.digest('hex').slice(0, 12);

      if (!swTemplate.includes('self.__PRECACHE_MANIFEST__') || !swTemplate.includes('__SW_VERSION__')) {
        this.error('src/sw.js is missing its __SW_VERSION__ / self.__PRECACHE_MANIFEST__ placeholders');
      }
      const code = swTemplate
        .replace(/self\.__PRECACHE_MANIFEST__/g, JSON.stringify(precache, null, 2))
        .replace(/__SW_VERSION__/g, version);

      this.emitFile({ type: 'asset', fileName: 'sw.js', source: code });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, '');
  const apiTarget = env.VITE_API_PROXY_TARGET || 'http://localhost:5174';

  // Dev and preview both proxy /api/* to Express, so the browser only ever
  // sees same-origin /api calls and never TheMealDB or the key.
  const proxy = {
    '/api': { target: apiTarget, changeOrigin: true },
  };

  return {
    plugins: [react(), serviceWorkerPlugin()],
    resolve: {
      alias: { '@': path.resolve(root, 'src') },
    },
    server: { port: 5173, proxy },
    preview: { port: 4173, proxy },
    build: {
      sourcemap: true,
      target: 'es2020',
    },
  };
});
