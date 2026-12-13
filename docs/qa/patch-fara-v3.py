# -*- coding: utf-8 -*-
# Scoate etichetele „vN” din interfață (cererea omului, 04:15). Se poate rula după fiecare unire: e idempotent.
import io
pairs = {
 "components/beta/duel.tsx": [
  ('votes + " din 4 aprobări · v" + c.version', 'votes + " din 4 aprobări"'),
  ('<small>Exemplu · v{c.version}</small>', '<small>Exemplu</small>'),
 ],
 "components/beta/ui.tsx": [
  (' · Înregistrarea {c.track} · v{c.version}', ' · Înregistrarea {c.track}'),
  ('<span>Aprobă v{c.version}</span>', '<span>Aprobă</span>'),
 ],
}
for p, reps in pairs.items():
    t = io.open(p, encoding="utf-8").read(); n = 0
    for a, b in reps:
        if a in t: t = t.replace(a, b); n += 1
    io.open(p, "w", encoding="utf-8").write(t); print(p, n, "înlocuiri")
