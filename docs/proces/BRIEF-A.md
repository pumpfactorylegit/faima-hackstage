# BRIEF-A — obiectivul agentului de pe laptopul A (date, logică, telefonul fanului)

Ești agentul de pe laptopul A (MacBook M1, 8 GB, memorie puțină: nu rula două servere în paralel). Citește întâi `AGENTS.md`, `HANDOFF.md` și `docs/CONCEPT.md`.

## Obiectivul final
Până pe **13 dec, 04:00**, API-ul și paginile de telefon merg cap-coadă:
- Bătăliile au Forma calculată din **date YouTube reale**, culese de scriptul care rulează din 12 dec, 11:11.
- Fanii trimit clipuri de pe telefon, iar arbitrul AI le validează.
- Provocările trec prin toate etapele: lansare, contor, prag, sponsorizare, plată.
- Ecranele laptopului B citesc totul din `/api/state`.

## Datele reale
- Scriptul `scripts/tracker.py` rulează pe laptopul A, cu ieșirea în `faima-tracker/data/snapshots.jsonl` (în afara proiectului).
- Citește RSS-ul public YouTube pentru 22 de canale Global Records, la fiecare 10 minute: vizualizări pe clip, pentru ultimele 15 clipuri ale fiecărui canal.
- `scripts/build-seed.py` transformă snapshot-urile în `data/players.real.json`, cu media fiecărui artist și ultimele lui clipuri cu vizualizările lor.

## Taskurile tale (în ordine; vezi și PLAN.md)
| ID | Ce |
|---|---|
| A1 | Scheletul: Next.js, `lib/types.ts`, `data/seed.json`, `lib/mock.ts`, `lib/useFaimaState.ts`, scriptul `pnpm zip`, docs. |
| A2 | `scripts/build-seed.py`: din snapshot-uri în `data/players.real.json` (media fiecărui artist, ultimele clipuri). Bătăliile demo folosesc artiști reali. |
| A2b | În `data/seed.json`: talente din mai multe nișe (cântăreții Global reali, plus streameri, youtuberi și influenceri **fictivi**, marcați `real: false`), brandurile fictive cu nivelul de Club (Local, Național, Global) și tabla categoriilor pentru Sezonul 1. |
| A3 | `lib/store.ts` (state în memorie, pornit din seed) și `lib/score.ts` (Forma, Valul, scorul, plățile). `GET /api/state`, `POST /api/reset`. |
| A4 | Lansările: `POST /api/launches` (brief-ul brandului), `POST /api/launches/[id]/pitches` (pitch-ul artistului), `POST /api/launches/[id]/select` (alegerea brandului), `POST /api/launches/[id]/window` (fereastra de lansare, cu ora de vârf a fiecărui artist), `POST /api/launches/[id]/finish` (câștigătorul, premiul, plățile, punctele). |
| A5 | `/artist`: aplicația artistului pe telefon. Brief-urile primite, trimiterea pitch-ului (idee plus link de teaser), scorul, banii, locul în clasament. |
| A6 | `lib/arbiter.ts`: arbitrul AI pentru clipurile fanilor (`POST /api/fan-clips`). Dacă există `GEMINI_API_KEY` în `.env.local`, verifică dacă clipul e pe temă. Altfel, reguli simple. Plus pagina de fan minimă `/f/[launchId]/[artistId]`, unde fanul își lipește linkul. |
| A7 | Echipele de fani și deblocarea la țintă. `lib/radar.ts`: Radarul FAIMA (pe cine place publicul, unde, engagement, bani) și Bursa (Prețul FAIMA: ±10% pe punct de Formă, plafon 25% pe zi), calculate din toate lansările și din datele YouTube reale. |
| A8 | Butoanele de demo: „+50 de clipuri de fani”, „Accelerează 72 de ore”, ca scena să nu depindă de 1.000 de telefoane reale. Se apasă de pe ecranul B. |
| A9 | `docs/AI-DISCLOSURE.md` și `README.md` pentru înscriere. Publicarea pe Vercel. |
