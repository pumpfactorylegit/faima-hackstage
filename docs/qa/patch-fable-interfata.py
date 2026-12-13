# -*- coding: utf-8 -*-
# Modificările lui Fable în interfața Astrei. Se rulează din folderul faima după fiecare unire a unui zip C:
#   python3 -X utf8 docs/qa/patch-fable-interfata.py
# E idempotent: dacă Astra a făcut deja schimbarea, nu mai înlocuiește nimic.
import io
pairs = {
 "components/beta/duel.tsx": [
  # 1. fără etichetele „vN” (cererea omului, 04:15)
  ('votes + " din 4 aprobări · v" + c.version', 'votes + " din 4 aprobări"'),
  ('<small>Exemplu · v{c.version}</small>', '<small>Exemplu</small>'),
 ],
 "components/beta/ui.tsx": [
  (' · Înregistrarea {c.track} · v{c.version}', ' · Înregistrarea {c.track}'),
  ('<span>Aprobă v{c.version}</span>', '<span>Aprobă</span>'),
 ],
 "components/beta/artist.tsx": [
  # 2. „Trofeele tale” nu apar pe telefonul artistului înainte ca duelul de pe scenă să se încheie și brandul să comande din nou:
  #    altfel, cu sezonul pregătit, telefonul din dreapta proiectorului arată trofeele înaintea ceremoniei.
  ('const trophies = !ceremony.active && s.history.length > 0 && medals.length > 0 && (',
   'const trophies = !ceremony.active && !!s.duel?.winner && s.orders.length > 0 && medals.length > 0 && ('),
 ],
}
for p, reps in pairs.items():
    t = io.open(p, encoding="utf-8").read(); n = 0
    for a, b in reps:
        if a in t: t = t.replace(a, b); n += 1
    io.open(p, "w", encoding="utf-8").write(t); print(p, n, "înlocuiri")
