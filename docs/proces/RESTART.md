# RESTART.md — cum o luăm de la capăt, dacă e nevoie

Arhiva asta conține toată ideea FAIMA. Cu ea, orice agent nou poate reconstrui proiectul de la zero.

## Ce este FAIMA, într-o frază
Aplicația internă din care brandurile lansează pe internet prin artiști: brandurile aduc provocările, artiștii se bat pe ele și creează engagementul, FAIMA își dă seama pe cine place publicul și cine aduce bani, iar sezonul se încheie cu Gala FAIMA, în România.

## Ce citești, în ordine
1. `docs/CONCEPT.md`: ideea pe scurt și demo-ul de 4 minute, ecran cu ecran.
2. `docs/FAIMA-Master.html`: documentul complet (se deschide în browser), cu sursele, banii, jurații, întrebările grele și nota.
3. `AGENTS.md`: regulile de lucru (un task odată, HANDOFF.md după fiecare task, zip-uri între laptopuri).
4. `PLAN.md`: taskurile A1–A9 (date, API, telefonul fanului) și B1–B10 (ecranele de scenă).
5. `docs/BRIEF-A.md` și `docs/BRIEF-B.md`: obiectivul fiecărui laptop.

## Datele reale
- `scripts/tracker.py` citește RSS-ul public YouTube (fără cheie API) pentru 22 de canale Global Records, la fiecare 10 minute. Pornire:
  ```bash
  nohup caffeinate -i python3 scripts/tracker.py > tracker.log 2>&1 &
  ```
- Rulează pe laptopul A din 12 dec 2026, 11:11. Datele lui sunt în `faima-tracker/data/snapshots.jsonl`.

## Pașii, dacă pornești de la zero
1. `pnpm create next-app@latest faima --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-pnpm --yes`
2. În `next.config.ts`, scoate `cacheComponents` și `partialPrefetching`, ca `/api/state` să nu fie servit din cache.
3. Pune înapoi documentele din arhivă și urmează `PLAN.md`, de la A1 și B1.

## Deciziile deja luate (nu le mai discuta)
- Ideea e finală. Nu mai pivotăm.
- Pe scenă, aplicația rulează local pe laptopul B. Telefoanele intră prin hotspot. O copie pe Vercel servește ca link pentru înscriere.
- Fără bază de date: state-ul stă în memorie, iar datele inițiale vin din `data/seed.json`.
- Nume reale doar pentru artiștii Global Records. Brandurile și ceilalți creatori sunt fictivi. Sumele sunt exemple.
- AI-ul din produs e doar arbitrul care validează clipurile fanilor.
- Nu spunem pe scenă că FAIMA e „mai mare decât Beach, Please!”. Spunem: „Beach, Please! e scena, FAIMA e drumul zilnic până la ea.”
