#!/usr/bin/env bash
# Sezonul pregătit pentru Gală (cererea lui Fable, PENTRU-A #4): reset + trei campanii rulate până la final,
# ca fiecare trofeu al Galei să aibă trei nominalizați. Se rulează înainte de fiecare repetiție și înainte de scenă.
# Folosire: bash scripts/season.sh [port]   (implicit 3254)
set -uo pipefail
PORT="${1:-3254}"; API="http://localhost:$PORT/api/beta"
b() { local r; r=$(curl -sS -X POST -H 'Content-Type: application/json' -d "$2" "$API/$1") || { echo "✗ $1: serverul nu răspunde pe portul $PORT"; exit 1; }
      if echo "$r" | grep -q '"error"'; then echo "✗ $1: $(echo "$r" | python3 -c 'import json,sys;print(json.load(sys.stdin).get("error"))')"; exit 1; fi; }
b reset '{}'
for x in coca-cola banca-transilvania nibiru; do
  b brand/join "{\"brandId\":\"$x\"}"; b auto '{"to":"approved"}'; b duel/start '{"seconds":25}'; b duel/finish '{}'
  echo "✓ $x: campanie încheiată"
done
curl -s "$API/state" | python3 -c '
import json,sys
d=json.load(sys.stdin)
for a in d["gala"]["awards"]:
    w=(a["winner"] or {}).get("name","—")
    print("  "+a["title"]+": "+w+" ("+str(len(a["nominees"]))+" nominalizați)")
print("Sezonul e pregătit. Juriul poate alege orice brand.")'
