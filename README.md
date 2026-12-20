# Minimo

**An autonomous AI agent workspace that runs open — no sign-in screen, no Orgo account, ready for a Docker sandbox.**

Minimo is a fork of [OpenMan](https://github.com/nickvasilescu/openman) (MIT, © 2026 Organic Intelligence, Inc.) — a full Next.js 16 agent workspace (tasks, projects, knowledge, automations, generators, public API). This fork rebuilds its edges so it can run anywhere:

| Changed | How |
|---|---|
| **No sign-in** | One flag, `OPENMAN_MINIMO=1`, opens the app for everyone with a shared local user — in production too (`next start`), with a loud start-up warning. `src/lib/session/bypass.ts`, `src/lib/session/index.ts`, `src/lib/supabase/config.ts` |
| **No Orgo dependency** | Computer-backed features (live desktop, files, terminal, real agent runs) report "not configured" honestly instead of failing on Orgo errors; the built-in mock agent plays scripted runs |
| **Docker sandbox seam** | `src/lib/computer-provider/` defines where a computer backend plugs in, with a Docker provider staged and the four upstream integration points mapped |
| **Docker run files** | `docker/Dockerfile` + `docker-compose.yml`: app and scheduler worker containerized, Minimo mode on |
| **Branding** | The product presents as Minimo (`src/config/brand.ts`); the interface and layout are untouched upstream |

Upstream MIT terms travel with the code (`LICENSE`, `NOTICE`, `THIRD_PARTY_NOTICES.md`) and every modified file keeps its SPDX header.

## Run it

Node 22+ and one Supabase project (the database stays; only the sign-in goes):

```bash
cp .env.example .env.local       # fill Supabase + the four app secrets (node scripts/setup.mjs generates them)
OPENMAN_MINIMO=1 npm run dev     # http://127.0.0.1:3000/app — straight in, no login
```

Or in Docker (app + scheduler worker):

```bash
docker compose -f docker/docker-compose.yml --env-file docker/.env.docker up --build
```

## Get the full codebase

The fork files live on `main` of this repo; the rest of the app is upstream OpenMan. One script joins them — from a machine logged in to GitHub:

```bash
bash setup/sync-from-upstream.sh
```

It clones upstream, checks out the fork files listed below from this repo, and pushes the complete codebase here.

Manual equivalent:

```bash
git clone https://github.com/nickvasilescu/openman.git minimo && cd minimo
git remote add mine https://github.com/imyeasinarafat/Minimo-Zcode.git && git fetch mine main
git checkout mine/main -- README.md README-MINIMO.md docs/minimo.md .env.example src/config/brand.ts \
  src/lib/session/bypass.ts src/lib/session/index.ts src/lib/supabase/config.ts src/lib/computer-provider docker
git commit -am "Minimo: open, no sign-in, no Orgo"
git push -f mine HEAD:main
```

## Roadmap: the Docker sandbox

`docs/minimo.md` maps the build order: (1) a bash sidecar inside the sandbox container → files and terminal work with zero app changes; (2) a Hermes-compatible runtime in the container → real agent runs; (3) noVNC → the live desktop; (4) the provision hook → a "create sandbox" flow in the Computers page. `src/lib/computer-provider/docker.ts` is the staged seam.

## Docs

- `README-MINIMO.md` — what changed from upstream, run instructions
- `docs/minimo.md` — Minimo mode internals and the Docker sandbox integration map
- Upstream `README.md` and `docs/ARCHITECTURE.md` still describe everything this fork did not touch
