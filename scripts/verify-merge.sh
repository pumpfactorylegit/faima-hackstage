#!/usr/bin/env bash
# După fiecare unire (Fable B sau Astra C): verifică în 1 minut că demo-ul n-a pierdut nimic.
# Folosire (din folderul faima): bash scripts/verify-merge.sh [port]   (implicit 3123, portul laptopului A)
set -uo pipefail
PORT="${1:-3123}"; B="http://localhost:$PORT"; ok=0; bad=0
t() { if eval "$2" >/dev/null 2>&1; then echo "  ✓ $1"; ok=$((ok+1)); else echo "  ✗ $1"; bad=$((bad+1)); fi; }
echo "FAIMA: verificarea unirii pe $B"
echo "— Ecranele demo-ului (components/app/Demo.tsx, al lui Fable):"
t "pasul 9, duelul, are ecranul lui (Duel sau DuelRace)" "grep -qE 'view === \"duel\" \\? <(Duel|DuelRace) ?/>' components/app/Demo.tsx"
t "pasul 12, Gala, are ecranul lui (Gala sau GalaFinal)" "grep -qE 'view === \"gala\" \\? <(Gala|GalaFinal) ?/>' components/app/Demo.tsx"
t "pasul 1, onboarding (Coca-Cola intră în FAIMA), tratat de Fable" "grep -q 'onboarding' components/app/Demo.tsx"
t "telefonul artistului de la Astra (ArtistPhone) există" "[ -f app/app/artist/Phone.tsx ]"
t "ArtistPhone e montat în /app/demo" "grep -rq '<ArtistPhone' components/app app/app/demo"
echo "— Motorul (A):"
t "16 pași în motor" "[ \$(curl -s $B/api/demo/script | python3 -c 'import json,sys;print(len(json.load(sys.stdin)[\"steps\"]))') = 16 ]"
t "brandProfile, brandApp, season, duel în API" "curl -s $B/api/demo/script | python3 -c 'import json,sys;d=json.load(sys.stdin);assert all(k in d for k in (\"brandProfile\",\"brandApp\",\"season\",\"duel\"))'"
echo "— Codul:"
t "tsc fără erori" "npx tsc --noEmit"
t "lint fără erori" "npx eslint"
echo "— Rutele:"
for r in /app/demo /app/brand /app/label /app/fan /app/artist "/app/artist?demo=1" /poveste /operator; do
  t "$r dă 200" "[ \$(curl -s -o /dev/null -w '%{http_code}' --max-time 90 '$B$r') = 200 ]"
done
echo "Rezultat: $ok trecute, $bad de rezolvat. (Ce e ✗ la Fable sau Astra se scrie în mesajul pentru ei; nu se repară în folderul lor.)"
