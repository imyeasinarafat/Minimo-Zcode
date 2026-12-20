# Minimo mode, run in Docker

Minimo mode (`OPENMAN_MINIMO=1`) opens the app without sign-in and without Orgo. The container in
`docker/Dockerfile` sets that flag for you; `docker-compose.yml` also runs the scheduler worker.

## What you still need

A Supabase project for the app's data (Minimo removes the sign-in, not the database):

1. Create a project, apply the schema in `supabase/migrations/`.
2. Generate the four app secrets with `node scripts/setup.mjs` (or `openssl rand -hex 32`).
3. Fill `.env.docker` next to this file with those values (see the variables in `docker-compose.yml`).

## Run

```bash
docker compose -f docker/docker-compose.yml --env-file docker/.env.docker up --build
```

Open http://localhost:3000/app — no sign-in screen, straight into the app as the shared local user.
The worker ticks automations every minute against the app container.

## What works without Orgo, and what waits for the sandbox

Works now: the whole interface, projects, tasks against the built-in mock agent (HERMES_BASE_URL unset plays
scripted runs), knowledge, generators' UI, settings, docs.

Waits for the Docker sandbox provider (`docs/minimo.md`): anything that runs on the user's computer — real agent
runs, the live desktop (noVNC), files, terminal, websites hosting, connectors that reach the machine. Those report
"not configured" instead of pretending.
