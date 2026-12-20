// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Organic Intelligence, Inc.
import type { ComputerProvider } from "./types";

/**
 * The Docker sandbox provider, staged but not wired yet. The plan for Minimo: the agent runs inside a local Docker
 * container (or a remote Docker host) instead of an Orgo cloud computer, so every Orgo-dependent feature works
 * without an Orgo account.
 *
 * What still has to be built, with the files it touches (all upstream, all listed in `docs/minimo.md`):
 *  1. A container runner: create/start/stop a sandbox container, expose the agent runtime's HTTP endpoint, and
 *     stream a desktop or terminal from it (`docker/README.md` sketches the runtime layout).
 *  2. Provisioning: `src/lib/provision` builds a "home computer" per user against Orgo; the Docker provider must
 *     answer the same steps from its own runner.
 *  3. The relay: `src/lib/agent/server` points at Hermes on the computer; a wired Docker provider hands it the
 *     container's base URL instead.
 *  4. Live desktop and terminal: `src/app/api/computers/[id]/view` and `terminal/*` read a websocket URL from Orgo;
 *     the provider supplies one from the container (noVNC works unchanged over any websocket).
 *
 * Until those land, the provider reports itself honestly as not configured, so the UI can say what is missing
 * instead of pretending.
 */
export const dockerSandboxProvider: ComputerProvider = {
  id: "docker",
  label: "Docker sandbox",
  description: "Runs the agent in a local Docker container instead of an Orgo cloud computer. Not wired yet.",
  isConfigured: () => false,
  missingSetup: () => [
    "The Docker sandbox runner is not built yet. See docs/minimo.md for the four integration points and docker/README.md for the planned container layout.",
  ],
};
