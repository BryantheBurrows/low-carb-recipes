# syntax=docker/dockerfile:1
#
# Low-Carb Recipes: one image that runs the Express API and serves the built PWA.
#
#   docker build -t low-carb-recipes .
#   docker run --rm -p 8080:8080 -e SPOONACULAR_API_KEY=your-key low-carb-recipes
#   open http://localhost:8080
#
# The API key is NEVER baked into the image: pass it at run time (-e, --env-file,
# or your platform's secret settings).

ARG NODE_VERSION=22

# --- 1. Build the client (React PWA) ----------------------------------------
FROM node:${NODE_VERSION}-alpine AS client-build
WORKDIR /app/client
COPY client/package.json client/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY client/ ./
# Same-origin API: the server below serves both the app and /api.
RUN npm run build

# --- 2. Build the server (TypeScript -> JavaScript) -------------------------
FROM node:${NODE_VERSION}-alpine AS server-build
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY server/tsconfig.json server/tsconfig.build.json ./
COPY server/src ./src
RUN npm run build

# --- 3. Production dependencies only ----------------------------------------
FROM node:${NODE_VERSION}-alpine AS server-deps
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund && npm cache clean --force

# --- 4. Runtime --------------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS runtime
ENV NODE_ENV=production \
    PORT=8080 \
    SERVE_CLIENT=true \
    CLIENT_DIST=/app/client/dist
WORKDIR /app/server

# Files are owned by root and read-only for the app user.
COPY --from=server-deps /app/server/node_modules ./node_modules
COPY --from=server-build /app/server/dist ./dist
COPY server/package.json ./
COPY --from=client-build /app/client/dist /app/client/dist

# Run as the unprivileged "node" user that the official image provides.
USER node
EXPOSE 8080

# Uses Node's built-in fetch, so no curl/wget is needed in the image.
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:'+(process.env.PORT||8080)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]

# Node handles SIGTERM itself (see server/src/index.ts), so `docker stop` shuts down cleanly.
CMD ["node", "dist/index.js"]
