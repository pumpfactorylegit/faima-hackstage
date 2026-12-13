#!/usr/bin/env bash
# Pornește pe laptopul A tot ce trebuie să ruleze în fundal. Sigur de rulat de mai multe ori.
set -uo pipefail
cd "$(dirname "$0")/.."
ROOT="$(cd .. && pwd)"
pgrep -f "tracker.py$" >/dev/null || (cd "$ROOT/faima-tracker" && cp ../faima/scripts/tracker.py . && nohup caffeinate -i python3 tracker.py >> tracker.log 2>&1 &)
# Restul rosterului oficial (18 artiști adăugați la 00:30), într-un tracker separat.
pgrep -f "tracker.py extra" >/dev/null || (cd "$ROOT/faima-tracker" && nohup caffeinate -i python3 tracker.py extra >> tracker-extra.log 2>&1 &)
pgrep -f "radar-loop" >/dev/null || nohup bash -c 'exec -a radar-loop bash -c "while true; do python3 scripts/build-radar.py >> ../faima-tracker/radar-refresh.log 2>&1; mkdir -p ~/Desktop/FAIMA-BACKUP; cp ../faima-tracker/data/snapshots.jsonl ~/Desktop/FAIMA-BACKUP/snapshots.jsonl; sleep 600; done"' >/dev/null 2>&1 &
pgrep -f "next dev" >/dev/null || nohup pnpm exec next dev -H 0.0.0.0 -p 3123 > ../faima-dev.log 2>&1 &
sleep 2
echo "tracker: $(pgrep -f 'tracker.py$' >/dev/null && echo pornit || echo OPRIT)"
echo "extra:   $(pgrep -f 'tracker.py extra' >/dev/null && echo pornit || echo OPRIT)"
echo "radar:   $(pgrep -f radar-loop >/dev/null && echo pornit || echo OPRIT)"
echo "server:  http://localhost:3123  (stage: /stage/bridge, consola: /brand)"
