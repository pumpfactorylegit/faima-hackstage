#!/usr/bin/env bash
# Pregătește repo-ul PUBLIC, curat, într-un folder nou (proiectul de lucru rămâne neatins).
# Folosire (din folderul faima):  bash scripts/predare.sh [destinație]   (implicit ../FAIMA-REPO)
set -euo pipefail
SRC="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${1:-$SRC/../FAIMA-REPO}"
rm -rf "$DEST"; mkdir -p "$DEST"
rsync -a --exclude node_modules --exclude .next --exclude '.env*' --exclude '.faima-*.json' \
  --exclude '*.tsbuildinfo' --exclude .predari --exclude '.DS_Store' "$SRC/" "$DEST/"
[ -f "$SRC/.env.local.example" ] && cp "$SRC/.env.local.example" "$DEST/"
cd "$DEST"
# 1. Documentele interne ale agenților → docs/proces (juriul vede un repo curat; procesul rămâne public, ca dovadă a lucrului cu AI)
mkdir -p docs/proces
for f in 00-START-AICI.md AGENTS.md ASTRA-CITESTE-INTAI.md FABLE-CITESTE-INTAI.md FABLE-START-AICI.md HANDOFF.md PLAN.md START-AICI.txt; do
  [ -e "$f" ] && mv "$f" docs/proces/
done
for f in docs/*; do
  case "$(basename "$f")" in AI-DISCLOSURE.md|RUNBOOK-BETA.md|BETA-API.md|prezentare|predare|qa|proces) ;; *) mv "$f" docs/proces/ ;; esac
done
# 2. README-ul de predare în rădăcină
cp docs/predare/README.md README.md
# 3. Trailerul și în public/, pentru prezentarea care începe cu el (/beta/deck?p=0)
if [ -f docs/prezentare/FAIMA-trailer.mp4 ]; then mkdir -p public/prezentare; cp docs/prezentare/FAIMA-trailer.mp4 public/prezentare/; else echo "ATENȚIE: lipsește docs/prezentare/FAIMA-trailer.mp4"; fi
[ -f docs/prezentare/FAIMA-deck.pdf ] || echo "ATENȚIE: lipsește docs/prezentare/FAIMA-deck.pdf"
# 4. Scanarea de chei (oprește totul dacă găsește ceva)
if grep -rIlE "AIza[0-9A-Za-z_-]{20,}|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|hackstage\.ai/pass[A-Za-z0-9/?=_-]{6,}" . ; then echo "STOP: cheie sau link de predare găsit în fișierele de mai sus. Nu publica."; exit 1; fi
# 5. Git
git init -q -b main
git add -A
git -c user.name="MrPLENTY" -c user.email="mrplenty@users.noreply.github.com" commit -qm "FAIMA · HACKSTAGE 2026 · echipa MrPLENTY"
echo "Gata: $DEST ($(git ls-files | wc -l | tr -d ' ') fișiere, scanare de chei curată)."
echo "Căpitanul, din $DEST:  gh auth login   apoi   gh repo create faima-hackstage --public --source=. --push"
