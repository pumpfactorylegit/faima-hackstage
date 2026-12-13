"""Repetiția automată a demo-ului: drumul real din prezentare, cu AI-ul pornit, în ordinea de pe scenă.

Pentru fiecare pas: cât a durat, dacă a răspuns AI-ul sau rezerva, și dacă rezultatul e cel așteptat.
La final pregătește din nou demo-ul (resetare + AI încălzit), ca scena să pornească curat.

Rulare:  python3 scripts/rehearse.py [port]      (sau: pnpm rehearse)
"""

import json
import sys
import time
import urllib.request

PORT = sys.argv[1] if len(sys.argv) > 1 else "3000"
B = f"http://localhost:{PORT}"
L = "/api/launches/nova-1"
rows = []


def call(method, path, body=None):
    data = json.dumps(body or {}).encode() if method == "POST" else None
    req = urllib.request.Request(B + path, data=data, method=method, headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            return r.status, json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read() or b"{}")


def step(name, method, path, body=None, expect=None, ai=None):
    t0 = time.time()
    code, d = call(method, path, body)
    ms = int((time.time() - t0) * 1000)
    ok = code < 500 and (expect(code, d) if expect else code < 400)
    src = ai(d) if ai and code < 400 else ""
    rows.append((name, ok, ms, src))
    mark = "✓" if ok else "✗"
    print(f"  {mark} {ms:>6} ms  {src:<18} {name}")
    return d


def last_contribution(d):
    return (d.get("contributions") or [{}])[-1]


print(f"FAIMA: repetiția demo-ului pe {B} — povestea „Cât valorează un «da»?” (docs/astra/01-DISCURS.txt)\n")
step("Pregătește demo-ul (resetare + brief-uri AI)", "POST", "/api/demo/prepare",
     expect=lambda c, d: len(d.get("briefs", [])) == 4,
     ai=lambda d: f"AI {sum(b['source'] == 'ai' for b in d['briefs'])}/4")
step("00:24 Casa de discuri: Radarul pe date reale", "GET", "/api/radar/insight", expect=lambda c, d: d["provenance"] == "observat", ai=lambda d: d["source"])
step("00:52 Bursa: propunerea pentru brandul de băuturi (Sonia și Tudor, din memorie)", "POST", "/api/offers/cerere-1",
     expect=lambda c, d: d["state"] == "propunere" and d["team"][:2] == ["Sonia (artist, RO)", "Tudor (streamer, RO)"] and "memoria FAIMA" in d["hypothesis"])
step("01:25 Nova: brandul aprobă postarea organică (v1)", "POST", f"{L}/approve", {"who": "brand", "version": 1},
     expect=lambda c, d: d["approvals"]["brand"] == 1)
step("      brandul cere reclamă plătită, piesa A: 52.000 €, aprobarea cade", "POST", f"{L}/team", {"usage": "paid", "track": "A"},
     expect=lambda c, d: d["launch"]["total"] == 52000 and not d["launch"]["withinCap"] and d["launch"]["approvals"]["brand"] is None,
     ai=lambda d: d["launch"]["teamNoteSource"])
step("      înregistrarea B: înapoi la 50.000 €, versiune nouă", "POST", f"{L}/team", {"usage": "paid", "track": "B"},
     expect=lambda c, d: d["launch"]["total"] == 50000 and d["launch"]["withinCap"],
     ai=lambda d: d["launch"]["teamNoteSource"])
step("02:05 Oferta pleacă spre fiecare artist", "POST", f"{L}/invite", expect=lambda c, d: len(d.get("invites", {})) == 4)
for t in ["mara", "lia", "elia"]:
    step(f"      {t} acceptă", "POST", f"{L}/respond", {"talentId": t, "answer": "accept"}, expect=lambda c, d: c == 200)
step("      Vlad refuză → Tudor intră, bugetul rămâne în plafon", "POST", f"{L}/respond", {"talentId": "vlad", "answer": "refuz"},
     expect=lambda c, d: d["replacedBy"] == "tudor" and d["total"] == 50000 and d["withinCap"], ai=lambda d: d["teamNoteSource"])
step("      Tudor acceptă → 4 din 4", "POST", f"{L}/respond", {"talentId": "tudor", "answer": "accept"}, expect=lambda c, d: d["teamAccepted"])
step("      jurnalul are ordinea animației (trimisă, acceptă, refuză, înlocuit, toți)", "GET", "/api/events?since=0",
     expect=lambda c, d: all(k in [e["kind"] for e in d["events"]] for k in ["oferta_trimisa", "oferta_acceptata", "oferta_refuzata", "talent_inlocuit", "echipa_a_acceptat"]))
_s = json.loads(urllib.request.urlopen(f"{B}/api/state", timeout=20).read())
_v = _s["launches"][0]["version"]
for w in ["brand", "manager_ro", "partener_it", "titular_drepturi"]:
    step(f"02:38 aprobarea campaniei: {w} (versiunea {_v})", "POST", f"{L}/approve", {"who": w, "version": _v}, expect=lambda c, d: c == 200)
step("      campania e confirmată (artiștii au acceptat, apoi aprobările)", "GET", "/api/state", expect=lambda c, d: d["launches"][0]["status"] == "confirmata")
step("      o fereastră veche care aprobă v1 e refuzată (409)", "POST", f"{L}/approve", {"who": "brand", "version": 1}, expect=lambda c, d: c == 409)
step("      unde merg banii: taxa FAIMA 1.000 € (2%), talente prin contracte", "GET", f"{L}/report",
     expect=lambda c, d: any(m["key"] == "faima_fee" and m["value"] == 1000 for m in d.get("money", [])))
step("      fanul de pe telefon contribuie (arbitru AI)", "POST", f"{L}/contributions",
     {"fanName": f"fan-ro-r{int(time.time()) % 10000}", "url": "https://www.tiktok.com/@faima.demo/video/1", "direction": "IT_RO",
      "continuesTalentId": "elia", "note": "Am luat sunetul din Milano al Eliei și l-am mixat cu un tramvai din București", "lang": "ro"},
     expect=lambda c, d: last_contribution(d)["status"] == "acceptat", ai=lambda d: (last_contribution(d).get("judge") or {}).get("source", ""))
step("      clip în afara temei: respins", "POST", f"{L}/contributions",
     {"fanName": f"fan-ro-x{int(time.time()) % 10000}", "url": "https://youtu.be/x", "direction": "IT_RO",
      "continuesTalentId": "elia", "note": "Cumpără crypto acum, link în bio, câștigi bani rapid", "lang": "ro"},
     expect=lambda c, d: last_contribution(d)["status"] == "respins", ai=lambda d: (last_contribution(d).get("judge") or {}).get("source", ""))
step("03:05 Raportul vinde lansarea următoare (în România)", "POST", f"{L}/finish", expect=lambda c, d: d["state"] == "propunere" and "în România" in d["title"])
_o = [o for o in json.loads(urllib.request.urlopen(f"{B}/api/state", timeout=20).read())["offers"] if o["fromLaunchId"]][0]["id"]
step("      Bursa confirmă → brandul revine, abonament la Club", "POST", f"/api/offers/{_o}", expect=lambda c, d: d["state"] == "confirmata")
step("      banii: Nova revine", "GET", "/api/money", expect=lambda c, d: any(r["brand"] == "Nova" for r in d["returningBrands"]))
step("Pregătește demo-ul din nou (scena pornește curat)", "POST", "/api/demo/prepare",
     ai=lambda d: f"AI {sum(b['source'] == 'ai' for b in d['briefs'])}/4")

bad = [r for r in rows if not r[1]]
slow = [r for r in rows if r[2] > 4000]
print(f"\nRezultat: {len(rows) - len(bad)} din {len(rows)} pași merg.", "Totul e gata de scenă." if not bad else "Pași cu probleme: " + "; ".join(r[0].strip() for r in bad))
if slow:
    print("Lenți (peste 4 s, de obicei AI-ul): " + "; ".join(f"{r[0].strip()} ({r[2] / 1000:.1f} s)" for r in slow if "Pregătește" not in r[0]))
sys.exit(1 if bad else 0)
