#!/usr/bin/env bash
# Sync Minimo-Zcode with the full patched OpenMan codebase. Run ONCE on a machine with git,
# logged in to GitHub with push access to imyeasinarafat/Minimo-Zcode.
set -euo pipefail

REPO="https://github.com/imyeasinarafat/Minimo-Zcode.git"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo "==> cloning upstream OpenMan"
git clone https://github.com/nickvasilescu/openman.git "$TMP/openman"
cd "$TMP/openman"

echo "==> fetching the Minimo fork files from Minimo-Zcode"
git remote add mine "$REPO"
git fetch mine main
git checkout mine/main -- \
  README.md README-MINIMO.md docs/minimo.md .env.example \
  src/config/brand.ts \
  src/lib/session/bypass.ts src/lib/session/index.ts src/lib/supabase/config.ts \
  src/lib/computer-provider docker

git config user.email "yeasinarafatypersonal@gmail.com"
git config user.name "Yeasin Arafat"
git add -A
git commit -m "Minimo: open, no sign-in, no Orgo; Docker sandbox seam + docs"
git branch -M main

echo "==> pushing everything to Minimo-Zcode"
git push -f mine HEAD:main

echo ""
echo "Done. github.com/imyeasinarafat/Minimo-Zcode now holds the full patched codebase."
echo "Next: cp .env.example .env.local (fill Supabase + secrets), then OPENMAN_MINIMO=1 npm run dev"
