# END-GOAL-APP: obiectivul final pentru aplicația FAIMA unică (`/app`)

Pentru agentul care preia aplicația. Citește întâi `docs/BRAIN.md`, `HANDOFF.md` și `docs/PENTRU-B.md`, apoi acest fișier. Lucrezi pe laptopul A, în folderele A (`lib/`, `app/api/`, `app/app/`, `app/brand/`, `app/artist/`, `app/fan/`, `app/club/`, `app/despre/`, `app/operator/`, `data/`, `scripts/`). Nu atingi `app/stage/` (laptopul B).

## Obiectivul final (definiția lui „gata”)
**Un singur link, `/app`, prin care oricine (brand, talent, fan, echipa FAIMA) intră în tot ecosistemul și face, de pe telefon, pasul lui real în buclă: Ușa → Releul → Creierul → Scenele → ziua următoare.** Până la 13 dec, 02:00 (după aceea nu mai adăugăm nimic). Gata înseamnă:
1. Fiecare rol are în `/app` un drum complet, fără să iasă din aplicație decât prin butoanele ei.
2. Tot ce apare e live din API, cu eticheta lui (observat / estimat / simulat / exemplu / AI live / reguli).
3. `pnpm check` și `pnpm rehearse` trec integral, cu scenarii noi pentru tot ce adaugi.
4. Merge fără internet (AI oprit din `/operator`): totul pe reguli, etichetat, instant.

## Ce există deja (scheletul, 12 dec, ~15:45)
- **`/app`** (`app/app/page.tsx`): antet (FAIMA, ziua din 365, ultimul eveniment live), alegerea rolului (Brand, Talent, Fan, Echipa FAIMA; ținută în `localStorage`, `faima.role`), cele 4 straturi ca file jos:
  - **Ușa:** membrii Clubului live, regulile, acțiunea pe rol (`/club`, `/fan`);
  - **Releul:** lansarea Nova, cele două bare, echipa cu starea brief-urilor, fluxul live, acțiunea pe rol (`/fan`, `/artist`, `/brand`, `/operator`);
  - **Creierul:** Radarul real cu curbe și insight AI, 4 cifre din raport (cu definiție la hover), Bursa cu stări și echipe;
  - **Scenele:** ziua din 365, ce urmează (inclusiv ofertele confirmate), anul (Beach, Please! 5 zile, NIBIRU 74 de zile, FAIMA în fiecare zi), legătura spre `/despre`.
- Ecranele dedicate, legate înapoi la `/app`: `/club`, `/fan`, `/artist`, `/brand`, `/despre`, `/operator`, `/fan/intra`.
- API: vezi lista din capul `lib/types.ts`. Stilul: `lib/fonts.ts` (Anton + Figtree), culorile din `app/app/page.tsx` (`C`).

## Cum duce fiecare criteriu la 4/4 (verifică-te după fiecare task)
| Criteriu (pondere) | Ce arătăm deja | Ce lipsește pentru un 4/4 sigur |
|---|---|---|
| Impact (30%) | Podul România ↔ lume, zilnic, 365 de zile; piața: 121 M € în România, 2026 (MOCAPP și HypeAuditor) | **Fanul revine zilnic:** seria de zile („ai continuat 3 zile la rând”), task 3 |
| Funcționalitate live (25%) | Tot ecosistemul merge din telefon; 38 de scenarii + repetiția de 24 de pași | **A doua lansare reală** creată din Bursă, care pornește în România (etapa 1), task 1 |
| Originalitate (20%) | Releul pe două direcții cu prag dublu; Bursa care își compune echipa din Club; arbitrul AI | Talentul care **acceptă sau refuză** brief-ul din aplicație (regula „talentul alege”), task 2 |
| Aplicabilitate (15%) | Reguli reale: plafon, versiuni, aprobări, partener local obligatoriu, fără prețuri pe oameni | Brandul care **mută singur** cererea prin Bursă din `/app`, cu motivul refuzului, task 4 |
| Prezentare (10%) | `/despre`, `/app`, stilul FAIMA, etichete pe fiecare cifră | **Primul pas** la prima deschidere (3 rânduri pe rol), task 5 |

Nu ne dăm singuri 4/4: criteriul e acoperit doar când testul lui de acceptare trece.

## Taskurile, în ordine (fiecare 20–60 de minute; după fiecare: PLAN.md, HANDOFF.md, `pnpm zip A`)
1. **A doua lansare din Bursă.** Când o cerere ajunge „confirmată”, se creează `launches[1]` (id din ofertă, etapa 1: piața RO, țara-țintă pentru etapa 2, echipa din `offer.team`, praguri 10/10, `provenance: "simulat"`). `/app` → Releul arată lansarea activă și permite comutarea între lansări. Atenție: multe locuri folosesc `launches[0]`; adaugă `activeLaunchId` în state, fără să strici ecranele lui B (care citesc `launches[0]`). **Acceptare:** check nou „confirmarea Spaniei creează lansarea România ↔ Spania cu Lucía în echipă”.
2. **Talentul alege.** În `/app` → Releul, rolul Talent: brief-urile primite (din toate lansările), cu „Accept” / „Refuz”. Refuzul scoate talentul și reface echipa (`POST /api/launches/[id]/team` cu `exclude`), cu explicația AI. **Acceptare:** check „Elia refuză → vine Marco, bugetul și aprobările se refac”.
3. **Seria fanului (engagement 365).** Pseudonimul fanului ține zilele în care a contribuit (din `contributions[].createdAt` și ziua sezonului). `/fan` și `/app` arată „ziua ta N” și „ce poți continua azi”. Etichetă: simulat. **Acceptare:** check pe calculul seriei.
4. **Bursa din `/app` pentru brand.** Butoanele „Fă propunerea” / „Confirmă”, cu etapele: România întâi, apoi internațional, apoi podul (decizia din BRAIN.md; partenerul local nu e obligatoriu). Fără prețuri pe oameni; `cost === 0` se afișează „de stabilit”. **Acceptare:** rehearse: drumul Spania făcut doar din `/app`.
5. **Primul pas.** La prima deschidere a `/app`: 3 rânduri pe rol („Ce faci aici”, „Primul tău pas”, „Ce primești”), închise cu un buton. Ținut în `localStorage`. **Acceptare:** vizual, pe 375×812 și 1440×900.
6. **(Dacă rămâne timp) `/app` pe laptop.** Pe ecrane late: straturile în 2 coloane, navigarea sus. Fără scroll orizontal.
7. **(Dimineața, nu acum) Vercel.** Linkul de trimitere. State-ul e în memorie; pe Vercel discul e read-only (`persist()` nu face nimic), deci demo-ul pornește din seed. Scrie asta în README.

## Regulile pe care nu le încalci (din BRAIN.md)
- Ideea v5.1 e înghețată. Nu adaugi concepte noi; doar faci funcțional ce e deja în Master.
- Brandul, talentele din scenariu și fanii sunt fictivi și marcați. Artiștii Global reali apar **doar** în Radar, cu date publice. Fără prețuri sau onorarii pe oameni (nici în texte AI).
- Fiecare cifră are etichetă și sursă. Fanii nu plătesc niciodată. Fără voci sau chipuri generate cu AI.
- AI-ul doar explică, traduce, propune text și verifică tema. Regulile (bani, praguri, aprobări, echipă) rămân în `lib/logic.ts` și `lib/club.ts`. Orice apel AI trece prin `gemini()` din `lib/ai.ts` (siguranța automată) și are rezervă etichetată.
- `lib/types.ts` e comun: doar câmpuri **opționale** noi, notate în HANDOFF.md.

## Cum verifici
```bash
bash scripts/check.sh 3123      # regulile (toate verzi)
python3 scripts/rehearse.py 3123   # demo-ul real, cu AI-ul pornit
```
Apoi `/operator` → „★ Pregătește demo-ul” (4/4 brief-uri AI; dacă nu, încă o dată).
