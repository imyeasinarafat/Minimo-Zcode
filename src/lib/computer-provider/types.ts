// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Organic Intelligence, Inc.
/**
 * The seam where a computer backend plugs in. Minimo mode runs without Orgo, so the agent's computer — the thing
 * that runs tasks, files, the terminal and the live desktop — has to come from somewhere else. This module defines
 * the shape of that "somewhere" without pulling any runtime dependencies: a provider is a small, pure object the
 * rest of the fork can ask questions of.
 *
 * Wiring it end to end is documented in `docs/minimo.md`. The upstream paths it will meet are
 * `src/lib/provision` (home-computer setup), `src/lib/orgo/computers.ts` (computer CRUD) and
 * `src/lib/agent/server` (the relay to the agent runtime on the computer).
 */

/** What the app needs to know about a computer backend, in one place. */
export interface ComputerProvider {
  /** Stable id used in logs and settings, e.g. "docker" or "orgo". */
  readonly id: string;
  /** Human name shown in the UI, e.g. "Docker sandbox". */
  readonly label: string;
  /** One short sentence about this backend, shown where a computer is offered. */
  readonly description: string;
  /** True when this deployment can actually use the provider (credentials, socket or CLI present). */
  isConfigured(env: Record<string, string | undefined>): boolean;
  /** What is missing, in the words the UI should show. Empty when `isConfigured` is true. */
  missingSetup(env: Record<string, string | undefined>): string[];
}
