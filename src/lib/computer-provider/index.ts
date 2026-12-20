// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Organic Intelligence, Inc.
import { dockerSandboxProvider } from "./docker";
import type { ComputerProvider } from "./types";

export type { ComputerProvider };
export { dockerSandboxProvider };

/**
 * The computer backend this deployment would use. Minimo mode (`OPENMAN_MINIMO=1`) is built to run without Orgo,
 * so it resolves to the Docker sandbox provider — which reports itself as not configured until the runner lands
 * (docs/minimo.md). Without Minimo mode the deployment is an Orgo one and the upstream paths
 * (`src/lib/orgo`, `src/lib/provision`) keep doing the work; this registry exists so the fork has one place to
 * switch between the two as the Docker runner is built out.
 */
export function activeComputerProvider(env: Record<string, string | undefined> = process.env): ComputerProvider | null {
  if (env.OPENMAN_MINIMO?.trim() === "1") return dockerSandboxProvider;
  return null; // Orgo deployments use the upstream paths; there is no need to answer this question.
}
