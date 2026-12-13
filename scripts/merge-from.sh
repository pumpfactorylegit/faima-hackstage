#!/usr/bin/env bash
# Preia munca celuilalt laptop dintr-un zip, FĂRĂ să-ți strice fișierele tale.
# Folosire (din folderul faima):  bash scripts/merge-from.sh ~/Downloads/faima-B-1700.zip B
#   al doilea argument = cine a TRIMIS zip-ul: A (creierul), B (Fable) sau C (Codex constructor, doar app/app/artist/)
# Copiază DOAR ce e al celuilalt laptop (vezi AGENTS.md, „Cine ce deține”).
# Dacă un zip A aduce o versiune nouă a acestui script, o folosește automat pe aceea (scripts/ e al laptopului A).
set -euo pipefail
ZIP="$1"; FROM="${2:?Scrie A, B sau C (Codex constructor): cine a trimis zip-ul}"
TMP="$(mktemp -d)"; unzip -q "$ZIP" -d "$TMP"
SRC="$(find "$TMP" -maxdepth 2 -type d -name faima | head -1)"

# Scriptul din zip e mai nou? Îl folosim pe acela (o singură dată).
if [ "$FROM" = "A" ] && [ -z "${FAIMA_MERGE_NEW:-}" ] && [ -f "$SRC/scripts/merge-from.sh" ] && ! cmp -s "$SRC/scripts/merge-from.sh" "$0"; then
  echo "Zip-ul aduce un merge-from.sh nou: îl folosesc pe acela."
  cp "$SRC/scripts/merge-from.sh" "$TMP/merge-new.sh"
  FAIMA_MERGE_NEW=1 exec bash "$TMP/merge-new.sh" "$ZIP" "$FROM"
fi

if [ "$FROM" = "C" ]; then
  # 18:47 (decizia omului): ASTRA 6.3 face tot designul și toată mișcarea demo-ului: /app/demo (stânga, bara de jos), telefonul, componentele.
  DIRS="app/app/artist app/app/demo components/app app/beta components/beta"
  FILES="app/app/layout.tsx app/app/page.tsx app/globals.css"
  # BETA (23:00): interfața beta e a Astrei: app/beta/ (brand, artist, fan, duel, label) și components/beta/.
  EXCLUDE=""
elif [ "$FROM" = "B" ]; then
  # 18:55: designul demo-ului e al Astrei (C). De la Fable se iau doar materialele pentru juriu și scenele.
  # O singură dată (predarea): FAIMA_B_UI=1 bash scripts/merge-from.sh <zip> B  preia și interfața lui Fable.
  DIRS="app/stage components/stage public/stage docs/prezentare docs/qa docs/predare"
  FILES="lib/mock.ts app/layout.tsx app/page.tsx"
  [ -n "${FAIMA_B_UI:-}" ] && DIRS="$DIRS components/app" && FILES="$FILES app/globals.css"
  EXCLUDE=""
else
  # app/app/ e al lui B (scheletul aplicației, brandul, artistul), în afară de label/ și fan/, care sunt ale lui A.
  # app/app/artist/: A e integratorul și îl duce la B (munca Codex constructor, unită pe A).
  DIRS="docs/astra lib app/api public/demo app/app/label app/app/fan app/app/artist app/ui-kit app/poveste app/brand app/artist app/operator app/fan app/club app/despre data scripts"
  FILES="README.md docs/RUNBOOK-BETA.md docs/BETA-ASTRA-R2.md docs/BETA-ASTRA-R3.md docs/ASTRA-ULTIMATE.md docs/START-CONT-2-A.md docs/BETA-API.md docs/BETA-ASTRA.md docs/BETA-FABLE.md docs/PLAN-BETA.md 00-START-AICI.md docs/MASTER-PROMPT-ASTRA.md docs/MASTER-PROMPT-FABLE.md docs/ASTRA-POVESTEA-NOUA.md docs/ASTRA-FINAL.md docs/PLAN-DEMO-FINAL.md docs/MESAJE-AGENTI.md docs/ASTRA-TELEFON.md docs/AI-DISCLOSURE.md docs/PENTRU-B.md docs/PENTRU-ASTRA.md docs/END-GOAL-APP.md docs/END-GOAL-2100.md docs/END-GOAL-APP-UI.md docs/END-GOAL-FINAL.md docs/END-GOAL-DEMO.md docs/RUNBOOK-DEMO.md docs/BRAIN.md .env.local.example"
  EXCLUDE="--exclude=mock.ts"   # lib/mock.ts e al laptopului B
fi
for d in $DIRS; do
  if [ -d "$SRC/$d" ]; then mkdir -p "$d"; rsync -a --delete $EXCLUDE "$SRC/$d/" "$d/"; echo "preluat: $d/"; fi
done
# Aplicația /app de la B: tot app/app/, fără label/ și fan/ (ale lui A).
if [ "$FROM" = "B" ] && [ -n "${FAIMA_B_UI:-}" ] && [ -d "$SRC/app/app" ]; then
  mkdir -p app/app; rsync -a --delete --exclude=label --exclude=fan --exclude=artist "$SRC/app/app/" "app/app/"; echo "preluat: app/app/ (fără label/, fan/, artist/)"
fi
for f in $FILES; do
  if [ -f "$SRC/$f" ]; then mkdir -p "$(dirname "$f")"; cp "$SRC/$f" "$f"; echo "preluat: $f"; fi
done
# Scripturile noi din package.json (ex. pnpm rehearse) le adaugă fără să atingă dependențele.
if [ "$FROM" = "A" ] && [ -f "$SRC/package.json" ]; then
  python3 - "$SRC/package.json" <<'PY'
import json, sys
src = json.load(open(sys.argv[1])); dst = json.load(open("package.json"))
added = [k for k in src.get("scripts", {}) if k not in dst.get("scripts", {})]
for k in added: dst.setdefault("scripts", {})[k] = src["scripts"][k]
if added:
    json.dump(dst, open("package.json", "w"), indent=2, ensure_ascii=False); open("package.json", "a").write("\n")
    print("preluat în package.json: " + ", ".join(added))
PY
fi
mkdir -p .predari && { [ -f "$SRC/HANDOFF.md" ] && cp "$SRC/HANDOFF.md" ".predari/HANDOFF-de-la-$FROM.md"; [ -f "$SRC/PLAN.md" ] && cp "$SRC/PLAN.md" ".predari/PLAN-de-la-$FROM.md"; true; }
echo "Gata. Cere agentului: integrează în HANDOFF.md și PLAN.md secțiunea laptopului $FROM din .predari/."
