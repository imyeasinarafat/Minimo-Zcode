# Minimo — OpenMan fork, Docker image for the app itself.
# SPDX-License-Identifier: MIT
# Builds the Next.js app and runs it with Minimo mode on (OPENMAN_MINIMO=1): open, no sign-in, no Orgo.
# Build:  docker build -t minimo -f docker/Dockerfile .
# Run:    see docker/docker-compose.yml (supabase + app + worker). Fill .env.docker first.
FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Build-time env: only NEXT_PUBLIC_* values are baked into browser code. The rest are read at runtime.
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
ENV NEXT_PUBLIC_SUPABASE_URL=$NEXT_PUBLIC_SUPABASE_URL
ENV NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=$NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
RUN npm run build

FROM node:22-bookworm-slim AS run
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    OPENMAN_MINIMO=1 \
    OPENMAN_DATA_DIR=/app/.data
RUN mkdir -p /app/.data && chown node:node /app/.data
COPY --from=build --chown=node:node /app/.next ./.next
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json
USER node
EXPOSE 3000
CMD ["npm", "run", "start"]
