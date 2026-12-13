"""FAIMA tracker: records public YouTube view counts for Global Records artists.

Reads each channel's public RSS feed (no API key needed), which lists the latest
15 uploads with their view counts, and appends one snapshot per video to
data/snapshots.jsonl every INTERVAL seconds. The daily 1v1 matches are computed
later from these snapshots.
"""

import json
import time
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

INTERVAL = 600  # seconds between polls

CHANNELS = {
    "UCr8RbU-D7iSvpy0ZO-AasoQ": "INNA",
    "UCmDmSSTt_4vMuPM1jk4zUtg": "ANTONIA",
    "UCsWV6xMRN2Xx9LL3S4MRbEw": "Minelli",
    "UCVH4CfUtEZ6A0q2fJkOuCjw": "The Motans",
    "UCiaRvjs_KZL_5jS0tl5PEoQ": "Carla's Dreams",
    "UC__X_iXX_aLcfNnFEZs1AZg": "Irina Rimes",
    "UCfuFmKmtny4iQmDK6wREP4w": "Alina Eremia",
    "UCFOWeeFanOlsfwro3hq-SIw": "Alex Velea",
    "UCAQSE0ps8htNtmO_vR8dmDw": "Nicole Cherry",
    "UCITKUFviQQWOeBKkfN2_XKA": "Olivia Addams",
    "UCLV9oJFU9W_OX6pYsDlSwCA": "KILLA FONIC",
    "UCOI_GEqpZPLS2HeCY0PGYvA": "ROXEN",
    "UCmOGkmGIji07sLhvC6Mb9Rg": "Florian Rus",
    "UCnJbTThZaqYjJW1jT-fxrXQ": "SICKOTOY",
    "UCyVCeG7JjkVef52-Pbvt0ng": "DJ Project",
    "UCD2GNS8lUCQe57TKfNBOYbA": "Cezar Guna",
    "UC6rKRuz5CkWC4l_Al8gZUpQ": "AMI",
    "UCcwuN6aauiAPd_pAldVYY7Q": "Zodier",
    "UCNvkJeJc5EQrlUYqp-hyWiA": "PRESTIGE Orchestra",
    "UC0fFhAcvNI5cRgZODXN_29Q": "rares",
    "UC7KDvRFC5UgxDv3jFGxdjsw": "Mario",
    "UCXH2R1015c-YCZ2PO-0kanQ": "Global Records",
}

# Restul rosterului oficial (globalrecords.com/our-artists, 13 dec, 00:30): canalele de pe pagina fiecărui artist.
# Rulează separat (python3 tracker.py extra → data/snapshots-extra.jsonl), ca tracker-ul de mai sus să nu se oprească.
EXTRA_CHANNELS = {
    "UCiJEzFjpYeRwouIX-pms7sA": "ADI",
    "UCl5EWQcHJJ-6jSfelY9H4jw": "Andrei Bănuță",
    "UCDACcNyKUezdoz_6GoeHqcQ": "Andrei Ursu",
    "UC2QkaSsNxZo0wP4xkDbpH6g": "Bastien",
    "UCJCDXrf8BXVEUjxQ6VCV7aQ": "Bianca Dragomir",
    "UCePBfZ6Jtw3txJw10aiHS6Q": "DAYANA",
    "UCiz8-h08vD8fm3pVsCmCklA": "DOMINO",
    "UCPm1DeaST-B6akwduEuJVyQ": "EMAA",
    "UCuYDs7jdglTrLBNyFgHY7ZA": "Erika Isac",
    "UCl-lGbcQVp2Iu9PSINGxIfA": "Eva Timush",
    "UCU17ccXgoLiV1UR2-gv5X7A": "Gran Error",
    "UCzdJryaKfOpxiH3kYLNmAQQ": "HOLY MOLLY",
    "UCB8oboX8EzyrUoa2wE0oxNg": "IRAIDA",
    "UCy_dZcXEe61m5VtFUFcT8nQ": "Majii",
    "UCgmA2WNENBwDwgzgjSE6oFQ": "RANDI",
    "UCGpH20G7dnADk7AgUE5YNoA": "STEFANIA",
    "UCPMs-O9Zxv0JrpF0F57eAvA": "Vescan",
    "UC-IEVkreTn6PH-AMq29G_RQ": "YUKA",
}

NS = {
    "atom": "http://www.w3.org/2005/Atom",
    "yt": "http://www.youtube.com/xml/schemas/2015",
    "media": "http://search.yahoo.com/mrss/",
}

OUT = Path(__file__).parent / "data" / "snapshots.jsonl"


def fetch(channel_id):
    url = f"https://www.youtube.com/feeds/videos.xml?channel_id={channel_id}"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=20) as r:
        root = ET.fromstring(r.read())
    for e in root.findall("atom:entry", NS):
        stats = e.find("media:group/media:community/media:statistics", NS)
        yield {
            "video_id": e.findtext("yt:videoId", namespaces=NS),
            "title": e.findtext("atom:title", namespaces=NS),
            "published": e.findtext("atom:published", namespaces=NS),
            "views": int(stats.get("views")) if stats is not None else None,
        }


def poll():
    ts = datetime.now(timezone.utc).isoformat(timespec="seconds")
    rows = 0
    with OUT.open("a") as f:
        for cid, name in CHANNELS.items():
            try:
                for v in fetch(cid):
                    f.write(json.dumps({"ts": ts, "channel_id": cid, "artist": name, **v}, ensure_ascii=False) + "\n")
                    rows += 1
            except Exception as ex:
                print(f"{ts} {name}: {ex}", flush=True)
    print(f"{ts} saved {rows} rows", flush=True)


if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1 and sys.argv[1] == "extra":
        CHANNELS, OUT = EXTRA_CHANNELS, Path(__file__).parent / "data" / "snapshots-extra.jsonl"
    OUT.parent.mkdir(exist_ok=True)
    while True:
        poll()
        time.sleep(INTERVAL)
