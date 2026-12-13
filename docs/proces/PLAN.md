# PLAN (18:05): vezi docs/PLAN-DEMO-FINAL.md, singurul plan valabil până la 20:00.

# PLAN.md — taskurile FAIMA

Marchează cu `[x]` când termini, cu `[~]` când ești în lucru. Un singur `[~]` pe laptop.

## Programul
| Ora | Ce |
|---|---|
| 12 dec, 12:30 | Scheletul ajunge pe ambele laptopuri |
| 12 dec, 18:00 | **Primul demo complet**: toate ecranele merg pe datele demo. Evaluatorii aleg finaliștii în timpul nopții. |
| 12 dec, 18:00 → 13 dec, 02:00 | Date reale, arbitrul AI, podul, Gala, finisaj |
| 13 dec, 02:00 | Nu mai adăugăm nimic nou |
| 13 dec, 06:00 → 09:00 | 10 repetiții, clipul de rezervă, publicarea pe Vercel |
| 13 dec, 09:30 | Trimiterea proiectului (termen: 10:00) |
| 13 dec, 11:00 | Demo |

## Laptopul A — date, API, AI, telefonul
- [x] A1 Scheletul aplicației și contractul de date
- [x] A2 Datele reale: ritmul observat din scriptul YouTube în `data/radar.real.json`
- [x] A3 Store, `GET /api/state`, `POST /api/reset`, seed-ul Nova (4 talente, praguri 10/10)
- [x] A4 AI-ul: propunerea de echipă și refacerea ei când se schimbă o condiție (`POST /api/launches/[id]/team`)
- [x] A5 Telefonul talentului (`/artist`): brief-ul, pitch-ul. API pentru pitch și acceptare.
- [x] A6 Releul: contribuții (cu referința la materialul continuat), validare, cele două bare, deblocarea finalului
- [x] A7 Rezultatul, Radarul (recomandarea) și Bursa (oferta cu stare)
- [x] A8 Butoanele de demo („+contribuții”, „Accelerează”)
- [~] A9 AI-DISCLOSURE și README: gata (actualizate la A31). Mai e publicarea pe Vercel, dimineața.

- [x] A10 `pnpm check`: test automat cu 14 scenarii (îl rulezi înainte de fiecare repetiție)
- [x] A11 `/operator`: telecomanda demo-ului, cu butoanele în ordinea prezentării
- [x] A12 Brief-ul adaptat de AI în limba partenerului (`POST /api/launches/[id]/brief`): italiană pentru Elia și Marco, română pentru ceilalți; în `/artist` și `/brand`
- [x] A13 Telefonul fanului `/fan` (RO/IT, continuă materialul celeilalte țări, barele live) și ecranul de intrare `/fan/intra` (adresa mare, pentru juriu)
- [x] A14 Arbitrul AI pentru contribuțiile fanilor (`lib/arbiter.ts`): pe temă / spam / bani / deepfake, cu rezervă pe reguli
- [x] A15 Raportul lansării (`GET /api/launches/[id]/report`): cifre etichetate observat / estimat / simulat / exemplu, plus „ce urmează”
- [x] A16 `/operator`: pașii noi (brief-uri AI, fan IT, fan RO, clip respins de arbitru), cu verdictul afișat operatorului
- [x] A17 Insight AI pe Radarul real (`GET /api/radar/insight`, observat, în cache pe citire) în `/brand`
- [x] A18 `/artist`: talentul vede câți fani din cealaltă țară i-au continuat materialul și ce au făcut
- [x] A19 Fluxul live pentru scenă (`GET /api/feed`)
- [x] A20 „Idee de la AI” pe `/artist` (`POST /api/launches/[id]/pitch-idea`), în limba talentului
- [x] A21 AI robust pe scenă: timeout 6 s, siguranță automată (2 eșecuri → 60 s pe reguli), comutator „Oprește AI-ul” în `/operator`
- [x] A22 `/api/health` și bara de stare din `/operator` (AI, Radarul real, tracker-ul)
- [x] A23 Starea salvată pe disc (`.faima-state.json`, în afara zip-ului): o repornire nu șterge contribuțiile
- [x] A24 Bucla ecosistemului: oferta confirmată în Bursă devine ziua următoare din sezonul de 365 de zile
- [x] A25 „★ Pregătește demo-ul” în `/operator` (`POST /api/demo/prepare`): resetare + brief-urile echipei și insight-ul Radarului scrise dinainte, ca pe scenă să apară instant
- [x] A26 `/despre` „Ce e FAIMA”: ecranul permanent pentru cine trece pe lângă noi (ideea, cele 4 straturi cu cifre live, bucla, adresa pentru telefon, fraza de final)
- [x] A27 Ușa funcțională: `/club` (telefon) și `POST /api/club`: talentul află unde se potrivește (AI), brandul creează o cerere în Bursă care, confirmată, devine o zi din sezon
- [x] A28 Bursa își compune echipa din Club; fără partener local, cererea nu se confirmă; un talent nou completează propunerea singur
- [x] A29 Cronometrul de 4 minute în `/operator`, cu momentul curent din scenariu și ultimele 10 repetiții (pentru Z2)
- [x] A30 Radarul: seria reală citire cu citire (`entries[].series`) și curbele pe `/despre` și `/brand`
- [x] A31 README pentru trimitere, `.env.local.example`, AI-DISCLOSURE complet
- [x] A32 Telefoanele în stilul FAIMA (Anton + Figtree, aceleași culori): `/artist`, `/fan`, `/club`, `/fan/intra`
- [x] A33 `pnpm rehearse`: repetiția automată a demo-ului, cu AI-ul pornit, în ordinea de pe scenă (24 de pași)
- [x] A34 Reparat: „Echipa inițială” nu o aducea înapoi pe Elia (pasul 2 din `/operator`); rezerva arbitrului prinde și crypto / bani
- [x] A35 `merge-from.sh` nou (copiază `app/fan`, `app/club`, `app/despre`, docs; nu mai șterge `lib/mock.ts`) și `docs/PENTRU-B.md`
- [x] A36 `/app`: aplicația FAIMA unică (roluri: brand, talent, fan, echipa; cele 4 straturi live) și `docs/END-GOAL-APP.md` pentru agentul următor
- [x] A37 Unirea zip-ului B-1542 (10 ecrane de scenă) și răspunsul la notele lui B
- [x] A38 Bursa pe etape (România → internațional → pod; partenerul local nu e obligatoriu) — decizia utilizatorului
- [x] A39 „De mâine”: `POST /api/demo/next-day` (oferta confirmată pornește în etapa 1, în România, cu brief-uri AI; Nova se încheie)
- [x] A40 Talentul alege: `POST .../invite`, `POST .../respond` (refuzul reface echipa și trimite oferta înlocuitorului)
- [x] A41 Jurnalul de evenimente `GET /api/events?since=` (detectat central în store), pentru animațiile aplicației și ale scenei
- [x] A42 Memoria colaborărilor (`/api/memory`); Bursa își alege echipa după ea
- [x] A43 Montajul final (la deblocare) și fanul: seria de zile, finalurile construite, de ce revine (`/api/fans`)
- [x] A44 `docs/PENTRU-ASTRA.md`: ce poate spune pitch-ul, verificat; unirea zip-ului B-1601
- [x] A45 Banii (scopul): `lib/money.ts`, `GET /api/money`, `report.money`; venitul FAIMA brut separat de bugetele administrate; brandul care revine → abonament la Club; Radarul propune lansarea următoare în România
- [x] A46 Unirea B-1621 (`/stage/offer`); reparat acceptul după refuz (versiunea curentă); `/operator` pe „Demo, în ordine” + „Pentru întrebări” (Vlad → Tudor)
- [x] A47 UI-ul aplicației, partea A: `/app/label`, `/app/fan`, pe kit
- [x] A48 Kitul de mișcare `lib/ui/` + `/ui-kit`; reparațiile găsite de Astra (59 de check-uri); `pnpm rehearse` pe povestea Astrei (26/26)
- [ ] A49 Unirea finală la 20:00 (protocolul din `docs/END-GOAL-FINAL.md`)

## Laptopul B — ecranele de scenă
- [x] B0 `/stage/bridge` („Podul de azi”), ecranul-vedetă, finisat
- [x] B1 Baza: `app/stage/layout.tsx`, `app/stage/stage.css`, fonturi locale, `components/stage/StageFrame.tsx`
- [x] B2 `/stage/intro`
- [x] B3 `/stage/brief` (brief-ul și echipa AI, „Scoate un talent”, reclama plătită, aprobările). Mutat din `/brand/new`, vezi HANDOFF.
- [x] B4 `/stage/pitch` (pitch-urile live, accept sau modificări). Mutat din `/brand/launch/[id]`, vezi HANDOFF.
- [x] B5 `/stage/relay/[id]` (releul, cele trei acte, cele două benzi, contribuțiile)
- [x] B6 `/stage/result/[id]`
- [x] B7 `/stage/radar` (date reale)
- [x] B8 `/stage/bursa`
- [x] B9 `/stage/loop` și `/stage/gala`
- [x] B10 Navigarea (← →, PageUp, PageDown, marginile ecranului) și modul repetiție (Home pregătește demo-ul și duce la primul ecran, End duce la ultimul)
- [x] B11 O singură citire live pentru toată scena (`StageData`), tasta H (tastele de demo), `/stage` → primul ecran, adresa telefonului pe `/stage/pitch`
- [x] B12 Unirea zip-ului A-1547 (`merge-from.sh` de două ori, `pnpm check` 39 din 39)
- [x] B13 Ecranele citesc datele noi ale lui A (`docs/PENTRU-B.md`): raportul etichetat pe rezultat, curbele și insight-ul pe Radar, fluxul live și adresa fanilor pe releu, brief-urile RO și IT pe pitch, Clubul și sezonul pe buclă, regulile noi ale Bursei

- [x] B14 Unirea zip-ului A-1611 (`pnpm check` 50 din 50) și taskurile din `docs/PENTRU-B.md` (16:15): `/stage/offer` (brandul trimite oferta, artiștii aleg, animat din `/api/events`), Radarul pentru casa de discuri, „De ce echipa asta” în Bursă, montajul final și „Ce urmează” pe rezultat

- [x] B15 Unirea zip-urilor „pentru-Fable” 16:37 și 16:41 (`pnpm check` 59 din 59). Rol nou (BRAIN.md, decizia de la 16:40): aplicația `/app`
- [x] B16 Scheletul `/app`: `app/app/layout.tsx`, `components/app/` (AppShell, AppData, `ui.tsx`, `app.css` cu fonturile locale), pagina de start cu rolurile
- [x] B17 `/app/brand`, cinci pași cap-coadă: Bursa, Drepturi, Oferta (animată din `/api/events`), Aprobarea (două etape, 409), Banii
- [x] B18 `/app/artist`: oferta, Accept sau Refuz, brief, idee de la AI, pitch
- [ ] B19 Textele Astrei (`APP-TEXTE.md`), când sosesc; finisaj după prima repetiție pe aplicație

## Amândoi, la final
- [ ] Z1 Demo complet pe laptopul B, cu telefoanele pe hotspot
- [ ] Z2 10 repetiții cronometrate (sub 4 minute)
- [ ] Z3 Clipul de rezervă al demo-ului
- [ ] Z4 Trimiterea pe hackstage.ai până la **10:00**: link spre prototip (Vercel), repo (dacă e privat, acces de citire pentru juriu și organizator), clipul de rezervă și lista de librării, unelte AI și părți generate cu AI (Art. 5.5)
- [ ] Z6 Proiectul rămâne accesibil organizatorului 12 luni după eveniment (Art. 5.5)
