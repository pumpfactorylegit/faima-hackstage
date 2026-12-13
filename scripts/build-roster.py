"""Construiește data/roster.global.json: rosterul oficial Global Records urmărit de FAIMA.

Sursa: canalele din tracker.py (CHANNELS + EXTRA_CHANNELS, luate de pe globalrecords.com/our-artists) și
ultima citire din snapshots*.jsonl (clipul cel mai nou = poza artistului). Fără cifre: ritmul vine din Radar.
Rulare: python3 scripts/build-roster.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT.parent / "faima-tracker" / "data"
OUT = ROOT / "data" / "roster.global.json"
SKIP = {"Global Records", "PRESTIGE Orchestra", "rares", "Mario"}

spec = importlib.util.spec_from_file_location("tracker", ROOT / "scripts" / "tracker.py")
tracker = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tracker)
channels = {**tracker.CHANNELS, **tracker.EXTRA_CHANNELS}

latest = {}
for name in ("snapshots.jsonl", "snapshots-extra.jsonl"):
    p = DATA / name
    if not p.exists():
        continue
    for line in p.open():
        if not line.strip():
            continue
        r = json.loads(line)
        cur = latest.get(r["artist"])
        if cur is None or (r["published"] or "") > (cur["published"] or ""):
            latest[r["artist"]] = r

out = []
for cid, name in channels.items():
    if name in SKIP:
        continue
    r = latest.get(name)
    out.append({
        "artist": name,
        "channelId": cid,
        "videoId": r["video_id"] if r else None,
        "thumbnail": f"https://i.ytimg.com/vi/{r['video_id']}/hqdefault.jpg" if r else None,
        "extra": cid in tracker.EXTRA_CHANNELS,
    })
OUT.write_text(json.dumps({
    "source": "globalrecords.com/our-artists (canalele oficiale YouTube de pe pagina fiecărui artist)",
    "provenance": "observat",
    "artists": out,
}, ensure_ascii=False, indent=2))
print(f"{OUT.name}: {len(out)} artiști ({sum(a['extra'] for a in out)} adăugați acum)")
