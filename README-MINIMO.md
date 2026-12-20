# Minimo

**Minimo is a fork of [nickvasilescu/openman](https://github.com/nickvasilescu/openman)** (MIT, © 2026 Organic
Intelligence, Inc.) — an autonomous AI agent workspace — rebuilt to run **open, without sign-in and without an
Orgo account**, and staged to swap the Orgo cloud computer for a **Docker sandbox**.

The interface, the task system, the projects, the automations and the whole UI are the upstream app, unchanged.
What this fork changes is the edges: the login wall and the cloud-computer dependency.

## What changed from upstream

1. **Minimo mode (`OPENMAN_MINIMO=1`)** — one env flag that opens the app: no sign-in screen, no Orgo key, the
   shared local user for everyone. Works in production (`next start`) on purpose, with a start-up warning.
   `src/lib/session/bypass.ts`, `src/lib/session/index.ts`, `src/lib/supabase/config.ts`, `.env.example`.
2. **Branding** — the product presents as Minimo (`src/config/brand.ts`); logos and layout are untouched.
3. **Computer provider seam** — `src/lib/computer-provider/` defines where a computer backend plugs in, with a
   Docker sandbox provider staged (`docker.ts`) and the four upstream integration points mapped (`docs/minimo.md`).
4. **Docker run files** — `docker/Dockerfile`, `docker/docker-compose.yml`, `docker/README.md`: the app and its
   scheduler worker containerized, Minimo mode on.
5. **Honest degradation** — features that need a computer (live desktop, files, terminal, real agent runs) report
   "not configured" with a pointer to `docs/minimo.md` instead of failing with Orgo errors. The built-in mock agent
   plays scripted runs meanwhile.

Upstream MIT terms travel with the code: `LICENSE`, `NOTICE`, `THIRD_PARTY_NOTICES.md` are kept, and every
modified file retains its SPDX header.

## Run it

You need Node 22+ and one Supabase project (the database stays; only the sign-in goes).

```bash
cp .env.example .env.local       # fill Supabase + the four app secrets (node scripts/setup.mjs generates them)
OPENMAN_MINIMO=1 npm run dev     # http://127.0.0.1:3000/app — straight in, no login
```

Or with Docker (app + scheduler worker):

```bash
docker compose -f docker/docker-compose.yml --env-file docker/.env.docker up --build
```

## Roadmap: the Docker sandbox

`docs/minimo.md` maps the plan in build order: (1) a bash sidecar in the sandbox container → files and terminal
work with zero app changes; (2) a Hermes-compatible runtime in the container → real agent runs; (3) noVNC → the
live desktop; (4) the provision hook → a "create sandbox" flow in the Computers page.
`src/lib/computer-provider/docker.ts` is the staged seam.

## Upstream

Everything not listed above — setup, the agent relay, connectors, skills, websites, the public API — is upstream
OpenMan; its README and `docs/ARCHITECTURE.md` still describe this repository.
