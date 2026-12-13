# SISTEMUL FĂRĂ A (02:40 → 03:40): Astra și Fable lucrează singuri. Integratorul = FABLE.
A (Opus) e pe pauză până la ~03:40. Între timp **Fable unește, verifică și scrie rundele Astrei**. Omul doar duce zipurile între laptopuri.

## 🎯 END GOAL (gata la 06:30, când înghețăm funcțiile) — ținta fiecărei runde
**Aplicația gata:** juriul alege ORICE din cele 8 branduri pe proiector și o rulăm cap-coadă pe telefoane reale, fără nicio greșeală vizibilă: intrarea brandului → brief (presetat sau scris de juriu) → 24 de idei → buget → condiții (peste buget → 3 soluții) → oferta → accept → 4 aprobări → duelul (2–6 artiști) → câștigătorul → banii 95/2/3 → contract nou → **ceremonia Galei FAIMA (5 trofee reale)** → venituri, sezon, pilot. Toți cei 36 de artiști cu aplicația și poza lor. Merge pe iPhone (Safari) și Android, pe hotspot, cu laptopul ca server, și fără internet pe scenă.
**Prezentarea gata:** PDF-ul, scenariul minut cu minut, întrebările juriului și video-ul, pe aplicația finală, cu capturi finale.
**Abia după (de la ~07:00):** Git public, README, descrierea, exportul AI, predarea (termen 10:05). 07:30 test pe telefoane reale · 08:30 repetiția · 09:30 zip final.

## Regulile
1. **Motorul e ÎNGHEȚAT până revine A:** nimeni nu schimbă `lib/`, `app/api/`, `scripts/`, `data/`. Ce trebuie schimbat acolo se scrie în `docs/qa/PENTRU-A.md` (pagina, ce, de ce). A le face la întoarcere.
2. **Astra** scrie doar în `app/beta/`, `components/beta/`, `app/app/*`, `components/app/`. **Fable** doar în `docs/prezentare/`, `docs/qa/`, `docs/predare/` și în fișierul de instrucțiuni al Astrei (`ASTRA-CITESTE-INTAI.md`).
3. **Fiecare zip are în nume cine, ce și ora:** Astra → `faima-C-<HHMM>.zip` (ca acum); Fable → `FABLE-integrat-<HHMM>.zip` (proiectul întreg) și `ASTRA-runda-<ce>-<HHMM>.zip` (pentru Astra).

## Circuitul (de fiecare dată)
1. **Astra termină** → `bash scripts/zip.sh C` → omul duce `faima-C-<HHMM>.zip` la **Fable** (nu la A).
2. **Fable unește**, în proiectul lui `faima` (laptopul B):
   - backup: `tar czf ~/Desktop/FAIMA-BACKUP/faima-B-inainte-de-<zip>-$(date +%H%M).tgz --exclude node_modules --exclude .next .`
   - `bash scripts/merge-from.sh ~/Downloads/faima-C-<HHMM>.zip C` (ia doar interfața Astrei)
   - verificări: `pnpm build` apoi `npx tsc --noEmit`, `npx eslint`; pornește `pnpm start -p 3291` și rulează `bash scripts/check.sh 3291`, `python3 scripts/rehearse.py 3291`, `bash scripts/verify-merge.sh` (toate verzi; check are 111 teste). Rutele `/beta`, `/beta/brand`, `/beta/duel`, `/beta/label`, `/beta/artist/mara`, `/app/demo` = 200.
   - parcurge vizual ce a livrat Astra (proiector 1440×900, telefon 400×860).
3. **Fable scrie runda următoare a Astrei** SUS în `ASTRA-CITESTE-INTAI.md` (ce e unit, ce rămâne, cel mult 6 puncte, ordinea importanței) și face zip-ul ei (din folderul părinte al lui `faima`):
   `zip -rq ASTRA-runda-<ce>-<HHMM>.zip faima/lib faima/docs faima/scripts faima/data faima/app/api faima/public/demo faima/00-START-AICI.md faima/ASTRA-CITESTE-INTAI.md faima/package.json faima/pnpm-lock.yaml -x "*.DS_Store" "*/.env.local"` apoi `(cd faima && zip -q ../ASTRA-runda-<ce>-<HHMM>.zip ASTRA-CITESTE-INTAI.md)`. Verifică: 0 fișiere din `components/`, `app/app/`, `app/beta/`; 0 `.env.local`; 0 chei (`AIza`).
4. Omul duce zipul la Astra. Repetă.

## Ordinea lucrului (END GOAL, gata la 06:30)
1. **Astra:** ceremonia Galei (runda din `ASTRA-runda-gala-final-0217.zip`) → apoi ce găsește Fable.
2. **Fable:** după fiecare unire: critica scurtă pentru Astra + **capturile finale** (după Gală) + prezentarea finală (PDF, `FINALA.md`, `QA.md`, `VIDEO.md`).

## La 03:40, când revine A
Fable face `FABLE-integrat-<HHMM>.zip` (`bash scripts/zip.sh B` sau zip-ul întregului `faima`, fără `node_modules`, `.next`, `.env.local`), iar omul îl duce la A. A ia proiectul integrat de la Fable (motorul n-a fost atins) și continuă cu `docs/START-CONT-3-A.md`, plus lista `docs/qa/PENTRU-A.md`.

## ȘABLONUL EXACT pentru runda Astrei (Fable îl copiază SUS în `ASTRA-CITESTE-INTAI.md`, completează și șterge nimic de dedesubt)
```
# ASTRA · RUNDA <NUMELE> (Fable, <HH:MM>). FĂRĂ ÎNTREBĂRI.
**END GOAL (06:30):** juriul alege orice brand din cele 8 și îl rulăm cap-coadă până la ceremonia Galei, pe telefoane reale, fără greșeli (detaliile: `docs/SISTEM-FARA-A.md`).
**Unit și verificat:** faima-C-<HHMM> (build ok, tsc, eslint, check <N>/<N>, rehearse 26/26, verify-merge 17/17, rutele 200).
**Ce a ieșit bine (păstrezi):** <1–3 lucruri>.
**DE FĂCUT ACUM, în ordinea asta (cel mult 6):**
1. **<pagina>** · <ce se vede acum> → <ce trebuie> (captură: docs/qa/capturi/<fișier>)
2. …
**Nu atingi:** lib/, app/api/, scripts/, data/ (motorul e înghețat până revine A).
**Reguli:** nicio sumă lângă un artist; etichete observat/estimat/simulat/exemplu; „Scenariu demonstrativ · fără acord comercial atribuit”; 95/2/3 doar din `money`; `/app/demo` nu se strică.
**Testează înainte de zip:** <brandurile și pașii>, telefon 400×860 și proiector 1440×900; `npx tsc --noEmit`, `npx eslint`.
**Zip:** `bash scripts/zip.sh C` → omul îl duce la Fable.
---
```
