# BRIEF-B — obiectivul agentului de pe laptopul B (ecranele de scenă)

Ești agentul de pe laptopul B (MacBook M1 Pro, 16 GB). Pe laptopul ăsta rulează demo-ul live din fața juriului. FAIMA e o aplicație internă pentru branduri, talente (artiști, influenceri, streameri, youtuberi), casa de discuri și agenție. Nu e o aplicație pentru creatori noi. Citește întâi `AGENTS.md`, `HANDOFF.md` și `docs/CONCEPT.md`.

## Obiectivul final
Până pe **13 dec, 06:00**, toate ecranele de scenă de mai jos merg cap-coadă, arată ca un produs real pe un proiector 16:9 (1920×1080) și citesc datele din API-ul făcut de laptopul A. Demo-ul trebuie să poată fi parcurs de 10 ori la rând fără nicio eroare.

## Cum lucrezi cu datele
- Contractul e în `lib/types.ts`. **Nu îl schimba fără să scrii în HANDOFF.md.**
- Până e gata API-ul de la A, citești datele din `lib/mock.ts`, care importă `data/seed.json`.
- Când A anunță în HANDOFF.md că `/api/state` e gata, treci pe `useFaimaState()` din `lib/useFaimaState.ts`. Hook-ul face polling la `/api/state` o dată pe secundă.
- Acțiunile de pe scenă trimit `POST` la endpoint-urile din `lib/types.ts` (secțiunea „API”).

## Direcția vizuală (aceeași cu documentul FAIMA Master)
- Ecranele de scenă sunt întunecate.
  - Fundal `#121019`, suprafață `#1B1824`, linii `#2E2A3A`.
  - Text `#EEEBF4`, text secundar `#A49FB3`.
  - Accent rubin `#FF4D61`, auriu pentru Gală și bani `#E2B54A`.
- Fonturi (Google Fonts):
  - **Anton** pentru titluri mari și scoruri, cu reținere;
  - **Figtree** pentru text;
  - **IBM Plex Mono** pentru cifre, ore și etichete.
- Text mare, lizibil din fundul sălii: minimum 28 px pentru textul important.
- O singură animație bună pe ecran, de exemplu scorul care urcă sau o bară care se umple. Fără efecte peste tot.
- Brandurile sunt fictive („Bura Cola”, „Volt Energy”, „Nordica Telecom”). Sumele poartă eticheta „exemplu”.

## Taskurile tale (în ordine; vezi și PLAN.md)
| ID | Ecranul | Ce trebuie să facă |
|---|---|---|
| B1 | Bază | `app/layout.tsx` cu fonturile, `app/globals.css` cu culorile, componenta `components/stage/StageFrame.tsx` (cadru 16:9, logo FAIMA, ora, butoane ascunse ←/→ pentru ecranul următor). |
| B2 | `/stage/intro` | Începutul românesc (artistul Global) lângă continuarea italiană (creator fictiv). Fraza „Un brief. Mai multe lumi. Un final construit împreună.” |
| B3 | `/brand/new` | Brief-ul Nova (România și Italia, 50.000 €), propunerea de echipă făcută de AI, cu motivul fiecărei alegeri. Butonul „Scoate un talent”: propunerea se reface live și arată ce a păstrat și ce a schimbat. |
| B4 | `/brand/launch/[id]` | Pitch-urile primite de pe telefon apar live, iar managerul le acceptă sau cere modificări. |
| B5 | `/stage/relay/[id]` | **Releul:** harta (România și Italia, fereastra de lansare), cele trei acte, contribuția încrucișată acceptată, două bare RO → IT și IT → RO cu pragul lor (10 în demo), momentul deblocării finalului comun. Etichete „simulat”. |
| B6 | `/stage/result/[id]` | Rezultatele separate (premiul creativ, mobilizarea, rezultatul brandului), sursele, bugetul pe rânduri (3 RO 18.000 €, IT 6.000 €, premiu 5.000 €, recompense 6.000 €, producție 5.000 €, FAIMA 10.000 €). |
| B7 | `/stage/radar` | **Date reale:** ritmul observat (vizualizări pe oră între citiri) pentru artiștii Global, eticheta „observat”, selecția numită, limita scrisă. |
| B8 | `/stage/bursa` | Bursa: oferta de continuare propusă de Radar, cu cele trei stări (cerere finanțată → propunere → lansare confirmată). |
| B9 | `/stage/loop` și `/stage/gala` | Ecosistemul (Ușa, Motorul, Creierul, Scenele), Gala și „Vrem să construim asta cu voi.” |
| B10 | Parcursul | Navigarea cu ← și → în ordinea demo-ului, plus modul repetiție (`POST /api/reset`). |

## Ce NU faci
- Nu atingi `app/api/**`, `app/fan/**`, `data/**`, `lib/store.ts`, `lib/score.ts`, `lib/arbiter.ts`. Sunt ale laptopului A.
- Nu adaugi AI în ecranele de scenă. Nu pui nimic despre TV sau reclame. Nu afișezi prețuri pe artiști și nici scorul 60/40. Orice cifră are eticheta observat, estimat sau simulat.
- Nu folosești poze sau voci generate cu AI pentru artiști reali.

## După fiecare task
Actualizezi `PLAN.md` și secțiunea „Laptopul B” din `HANDOFF.md`, apoi treci la următorul task. La fiecare 2–3 taskuri, rulezi `pnpm zip` și trimiți arhiva pe laptopul A, prin AirDrop.
