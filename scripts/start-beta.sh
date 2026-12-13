#!/usr/bin/env bash
# Pornește BETA-ul pentru telefoane (versiunea compilată; modul dev blochează telefoanele care intră prin IP).
# Folosire (din folderul faima): bash scripts/start-beta.sh [port]   (implicit 3254)
# Telefoanele și laptopul în aceeași rețea Wi-Fi sau pe hotspot. Pagina de start: http://<IP-ul laptopului>:<port>/beta
#
# 02:20 (A): merge și FĂRĂ INTERNET în sală. Fonturile Google se descarcă doar la build și apoi sunt în aplicația
# compilată, deci: (1) dacă build-ul existent e mai nou decât codul, nu se mai compilează nimic; (2) dacă trebuie
# compilat și nu merge (ex. fără internet), pornim build-ul vechi, cu avertisment. Forțezi un build nou: FAIMA_BUILD=1.
set -uo pipefail
PORT="${1:-3254}"
cd "$(dirname "$0")/.."

# Dependențele: întâi normal, apoi din cache-ul local (fără internet); dacă există deja node_modules, mergem mai departe.
if ! pnpm install --frozen-lockfile >/dev/null 2>&1; then
  pnpm install --frozen-lockfile --offline >/dev/null 2>&1 || [ -d node_modules ] || { echo "Lipsesc dependențele și nu e internet: rulează pnpm install cât ai internet."; exit 1; }
fi

needs_build() {
  [ -n "${FAIMA_BUILD:-}" ] && return 0
  [ -f .next/BUILD_ID ] || return 0
  # Orice fișier de cod mai nou decât build-ul → build nou. (data/ se citește la rulare, nu cere build.)
  [ -n "$(find app components lib public package.json next.config.ts -newer .next/BUILD_ID -type f 2>/dev/null | head -1)" ]
}

if needs_build; then
  echo "Compilez aplicația…"
  if ! pnpm build; then
    if [ -f .next/BUILD_ID ]; then
      echo "ATENȚIE: build-ul nou n-a mers (fără internet pentru fonturi?). Pornesc ultimul build bun."
    else
      echo "Build-ul n-a mers și nu există unul vechi. Conectează-te la internet și rulează din nou."; exit 1
    fi
  fi
else
  echo "Build-ul e la zi: pornesc direct, fără să compilez (merge și fără internet)."
fi

IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || echo localhost)
echo "FAIMA beta: http://$IP:$PORT/beta  (demo-ul de rezervă: http://$IP:$PORT/app/demo)"
exec pnpm start -H 0.0.0.0 -p "$PORT"
