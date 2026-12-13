"""Construiește data/radar.real.json din citirile scriptului tracker.py.

Ritmul observat = vizualizările câștigate între prima și ultima citire, împărțite la ore.
E o măsură reală (date publice YouTube), cu limitele scrise în fișier.

Rulare (pe laptopul A, unde rulează tracker-ul):
    python3 scripts/build-radar.py [calea/spre/snapshots.jsonl]
"""

import json
import sys
from collections import defaultdict
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_SRC = ROOT.parent / "faima-tracker" / "data" / "snapshots.jsonl"
OUT = ROOT / "data" / "radar.real.json"
SKIP = {"Global Records", "PRESTIGE Orchestra", "rares", "Mario"}
TOP = 5
# Artiștii din demo (/app/demo) sunt mereu în Radar, chiar dacă ies din top: altfel demo-ul rămâne fără poza și cifra lor.
ALWAYS = {"Alex Velea", "Zodier", "Irina Rimes", "AMI"}


def main():
    # Radarul înghețat (PENTRU-A #0): dacă există data/RADAR-INGHETAT, nu se mai regenerează (rezultatele duelurilor și ale Galei rămân cele de la repetiție).
    if (ROOT / "data" / "RADAR-INGHETAT").exists():
        print("radar.real.json: ÎNGHEȚAT (data/RADAR-INGHETAT), nu regenerez")
        return
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_SRC
    rows = [json.loads(line) for line in src.open()]
    # Restul rosterului oficial vine din al doilea tracker (tracker.py extra), pornit mai târziu.
    extra = src.with_name("snapshots-extra.jsonl")
    if extra.exists():
        rows += [json.loads(line) for line in extra.open() if line.strip()]
    stamps = sorted({r["ts"] for r in rows})
    first, last = stamps[0], stamps[-1]
    at = defaultdict(dict)
    seen_at = defaultdict(list)  # fiecare clip: citirile lui, în ordine (artiștii adăugați târziu au fereastra lor)
    for r in rows:
        at[r["ts"]][(r["artist"], r["video_id"])] = r
    for ts in stamps:
        for key, r in at[ts].items():
            seen_at[key].append(r)
    entries = []
    for key, rs in seen_at.items():
        if key[0] in SKIP or len(rs) < 2 or rs[0]["views"] is None or rs[-1]["views"] is None:
            continue
        hours = (datetime.fromisoformat(rs[-1]["ts"]) - datetime.fromisoformat(rs[0]["ts"])).total_seconds() / 3600
        if hours < 0.1:
            continue
        r = rs[-1]
        gained = r["views"] - rs[0]["views"]
        entries.append({
            "artist": r["artist"],
            "videoId": r["video_id"],
            "title": r["title"],
            "published": r["published"],
            "firstViews": rs[0]["views"],
            "lastViews": r["views"],
            "viewsPerHour": round(gained / hours),
        })
    entries.sort(key=lambda e: e["viewsPerHour"], reverse=True)
    best, seen = [], set()
    for e in entries:  # un singur clip per artist, cel cu ritmul cel mai mare
        if e["artist"] not in seen:
            best.append(e)
            seen.add(e["artist"])
    entries = best[:TOP] + [e for e in best[TOP:] if e["artist"] in ALWAYS]
    # Seria reală pentru fiecare clip din top: vizualizările la fiecare citire (pentru curbe pe ecran).
    for e in entries:
        key = (e["artist"], e["videoId"])
        e["series"] = [{"t": ts, "v": at[ts][key]["views"]} for ts in stamps if key in at[ts]]
    channels = len({r["artist"] for r in rows if r["artist"] not in SKIP})
    radar = {
        "provenance": "observat",
        "source": "Feed-ul RSS public YouTube al canalelor oficiale Global Records, citit la fiecare 10 minute",
        "from": first,
        "to": last,
        "readings": len(stamps),
        "channels": channels,
        "selection": f"Primii {TOP} artiști după ritmul observat (cel mai rapid clip al fiecăruia), din {channels} canale, plus artiștii din demo ({', '.join(sorted(ALWAYS))}). Nu e tot rosterul.",
        "limit": "Ritmul nu arată țara publicului și nu se compară cu primele ore ale clipurilor publicate înainte de prima citire.",
        "entries": entries,
        # Rosterul complet (beta, panoul Global Records): cel mai rapid clip al fiecărui artist monitorizat, fără serie.
        "roster": [{k: v for k, v in e.items() if k != "series"} for e in best],
    }
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps(radar, ensure_ascii=False, indent=2))
    hours = (datetime.fromisoformat(last) - datetime.fromisoformat(first)).total_seconds() / 3600
    print(f"{OUT.name}: {len(stamps)} citiri, {hours:.1f} ore, top {TOP} din {channels} canale, roster {len(best)}")


if __name__ == "__main__":
    main()
