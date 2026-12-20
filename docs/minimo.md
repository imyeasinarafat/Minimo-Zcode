# Minimo mode and the Docker sandbox

Minimo (`OPENMAN_MINIMO=1`) is this fork's open-deployment mode: no sign-in, no Orgo account, one shared local
user. It exists so the app can run anywhere — including inside Docker — and so a Docker sandbox can later replace
the Orgo cloud computer as the agent's machine. This document says exactly what the mode does today and where a
sandbox plugs in tomorrow.

## What Minimo mode changes

| Area | Upstream | Minimo mode |
|---|---|---|
| Sign-in | Orgo approval flow or pasted Orgo key | None. `/app` opens for anyone who reaches the server (`src/lib/session/bypass.ts`, `src/lib/supabase/config.ts`) |
| Session | Per-user Orgo session | The shared development user (`dev@localhost`, plan Free) — open access, any host |
| Orgo API | `src/lib/orgo` talks to Orgo as the user | Off. Calls that need it return 503 with a pointer to this document |
| Agent runs | Hermes on the user's Orgo computer | The built-in mock agent plays scripted runs while `HERMES_BASE_URL` is unset |
| Computers UI | Orgo cloud computers | Reports "not configured" honestly; no fake options |
| Branding | OpenMan | Minimo (`src/config/brand.ts`) |
| Production | Bypass refused at start | Allowed on purpose, with a loud warning (`OPENMAN_MINIMO=1` implies the bypass, any environment) |

Everything else — the interface, projects, tasks, knowledge, automations engine, generators' UI, public API — is
untouched upstream code. The database is still Supabase and still required.

## Run it

Development: `OPENMAN_MINIMO=1 npm run dev` (Supabase values in `.env.local`).
Docker: `docker compose -f docker/docker-compose.yml --env-file docker/.env.docker up --build` (builds the app,
sets Minimo mode, runs the scheduler worker).

## Where the Docker sandbox plugs in

The app touches "the computer" through only a few narrow seams. A sandbox can therefore arrive without rewriting
the app — either by speaking the same endpoints from a container (no app changes) or by wiring the provider in
`src/lib/computer-provider/`.

1. **Shell and files**: `src/lib/agent/server/computer.ts` posts bash commands to
   `POST {ORGO_API_BASE}/desktops/{ORGO_COMPUTER_ID}/proxy/bash` with a bearer token (`ORGO_API_KEY` or
   `ORGO_COMPUTER_PASSWORD`). A tiny sidecar that implements that one route inside the sandbox container, plus
   `ORGO_API_BASE=http://sandbox:9000` in the app's env, makes file reads, task folders and the terminal work
   unchanged — no app code changes at all.
2. **Agent runtime**: `src/lib/agent/server` relays runs to Hermes (`HERMES_BASE_URL`, `HERMES_API_KEY`). Point
   those at a Hermes-compatible runtime in the sandbox and real (non-mock) runs work.
3. **Live desktop and terminal streams**: `src/app/api/computers/[id]/view` and `terminal/*` fetch a websocket URL
   from Orgo for noVNC. A sandbox that exposes its own noVNC websocket (X11VNC + websockify, for example) can hand
   one over through the same `ComputerView` shape.
4. **Provisioning**: `src/lib/provision` sets up the "home computer" (Hermes template, API key, toolsets) through
   Orgo. For a sandbox this becomes: start the container, stage the Hermes key, done — the steps live in
   `SETUP_STEPS` and would read from `src/lib/computer-provider` instead.

`src/lib/computer-provider/docker.ts` stages the provider object and lists these four points in code. The
suggested build order: (1) bash sidecar → files and terminal work; (2) Hermes in the container → real runs;
(3) noVNC → live desktop; (4) provision hook → "create sandbox" button in the Computers page.

## Attribution

Minimo is a fork of [nickvasilescu/openman](https://github.com/nickvasilescu/openman) (MIT, © 2026 Organic
Intelligence, Inc.). The upstream license and notices travel with this repository (`LICENSE`, `NOTICE`,
`THIRD_PARTY_NOTICES.md`) and all upstream files keep their SPDX headers.
