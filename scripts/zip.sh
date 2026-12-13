#!/usr/bin/env bash
# Creează ../faima-<laptop>-<HHMM>.zip fără node_modules, .next și .env.local.
# Folosire: pnpm zip A   sau   pnpm zip B
set -euo pipefail
LAPTOP="${1:-A}"
cd "$(dirname "$0")/.."
NAME="faima-${LAPTOP}-$(date +%H%M).zip"
cd ..
zip -rq "$NAME" faima -x "faima/node_modules/*" "faima/.next/*" "faima/.env.local" "faima/.faima-state.json" "faima/.faima-beta.json" "*.DS_Store"
echo "Gata: $(pwd)/$NAME"
