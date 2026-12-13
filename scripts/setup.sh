#!/usr/bin/env bash
# Pregătește proiectul pe un laptop nou. Îl rulează agentul singur, din folderul faima.
set -euo pipefail
cd "$(dirname "$0")/.."
NODE_MAJOR=$(node -v 2>/dev/null | sed 's/v\([0-9]*\).*/\1/' || echo 0)
if [ "${NODE_MAJOR:-0}" -lt 20 ]; then echo "EROARE: trebuie Node 20 sau mai nou (acum: $(node -v 2>/dev/null || echo lipsă))."; exit 1; fi
if ! command -v pnpm >/dev/null 2>&1; then
  echo "pnpm lipsește, îl activez..."; corepack enable >/dev/null 2>&1 || npm install -g pnpm
fi
pnpm install
[ -f .env.local ] || cp .env.local.example .env.local
echo "Gata. Pornește aplicația cu: pnpm dev  (apoi http://localhost:3000/stage/bridge)"
echo "Cheia GEMINI_API_KEY se pune de om în .env.local (opțional; fără ea AI-ul folosește regulile)."
