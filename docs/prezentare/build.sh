#!/usr/bin/env bash
# Reface docs/prezentare/FAIMA.pdf din FAIMA.html (12 slide-uri, 16:9). Are nevoie de Google Chrome.
# Folosire, din folderul faima:  bash docs/prezentare/build.sh
set -euo pipefail
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[ -x "$CHROME" ] || { echo "Nu găsesc Google Chrome la: $CHROME"; exit 1; }
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=4000 \
  --print-to-pdf="$(pwd)/FAIMA.pdf" "file://$(pwd)/FAIMA.html" >/dev/null 2>&1
echo "Gata: $(pwd)/FAIMA.pdf"
