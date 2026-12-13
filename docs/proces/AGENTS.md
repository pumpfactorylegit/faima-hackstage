# AGENTS.md — reguli pentru orice agent care lucrează la FAIMA

Citește în ordinea asta, înainte de orice altceva:
0. **`docs/BRAIN.md`**: tot ce trebuie știut, pe o pagină. Are prioritate.
1. `HANDOFF.md` — unde am rămas și care e următorul task. **Începe de acolo.**
2. `PLAN.md` — toate taskurile, cine le face (A sau B) și statusul lor.
3. `docs/CONCEPT.md` — ce este FAIMA (varianta scurtă). Varianta completă: `docs/FAIMA-Master.html`.
4. Dacă ești pe laptopul B: `docs/BRIEF-B.md`. Dacă ești pe laptopul A: `docs/BRIEF-A.md`.

## Contextul
- Hackathon HACKSTAGE 2026, București. Construim între **12 dec 10:00 și 13 dec 10:00**. Demo live pe 13 dec de la 11:00: maximum 4 minute plus 3 minute de întrebări.
- Echipa are 2 oameni și 2 laptopuri:
  - **A:** MacBook M1, 8 GB. Date, logică, API, telefonul fanului.
  - **B:** MacBook M1 Pro, 16 GB. Ecranele de scenă. Pe el rulează demo-ul.
- Codul circulă între laptopuri ca **arhive zip**, nu prin git.

## Regula de aur: maximum un task pierdut
- Lucrezi **un singur task din PLAN.md** odată. Taskurile sunt mici, de 20–60 de minute.
- **După fiecare task terminat**, actualizezi imediat:
  - `PLAN.md`: statusul taskului (`[x]`);
  - `HANDOFF.md`: ce ai făcut, ce urmează, ce trebuie să știe următorul agent.
- Dacă usage-ul se termină în mijlocul unui task, următorul agent reia **doar acel task**, citind `HANDOFF.md`.
- Nu începi un task nou înainte să fi salvat `HANDOFF.md`.

## Cine ce deține (ca zip-urile să nu se calce)
| Folder / fișier | Proprietar |
|---|---|
| `lib/types.ts` | **comun**. Se schimbă doar cu acord. Dacă îl schimbi, scrii în HANDOFF.md. |
| `data/`, `lib/store.ts`, `lib/score.ts`, `lib/arbiter.ts`, `app/api/**`, `app/brand/**`, `app/artist/**`, `app/operator/**`, `scripts/**` | **A** |
| `app/stage/**`, `components/stage/**`, `lib/mock.ts`, `public/stage/**` | **B** |
| `app/layout.tsx`, `app/globals.css`, `app/page.tsx` | **B** (design), A doar dacă e blocant |
| `PLAN.md`, `HANDOFF.md` | amândoi, fiecare își scrie secțiunea lui |

**Când primești un zip de la celălalt laptop:** îl dezarhivezi într-un folder separat și copiezi peste proiectul tău **doar folderele proprietarului celuilalt**, plus secțiunea lui din `PLAN.md` și `HANDOFF.md`. Nu copiezi niciodată `node_modules` sau `.next`.

**Când primești un zip, mai simplu:** `bash scripts/merge-from.sh <zip> <A|B>` copiază doar folderele celuilalt laptop și pune HANDOFF/PLAN-ul lui în `.predari/`, ca să-i integrezi secțiunea.

**Când trimiți un zip:** rulezi `pnpm zip`. Creează `../faima-<laptop>-<ora>.zip` fără `node_modules`, `.next` și `.env.local`.

## Stack
- Next.js (App Router), TypeScript, Tailwind, pnpm. Fără bază de date: state-ul stă în memorie, pe server (`lib/store.ts`), iar datele inițiale vin din `data/seed.json`.
- Pe scenă, aplicația rulează local pe laptopul B (`pnpm dev`). Telefoanele intră prin hotspot pe `http://<ip-laptop-B>:3000/fan`.
- O copie pe Vercel, cu datele salvate, servește ca link pentru înscriere.

## Reguli de conținut (regulamentul HACKSTAGE)
- Nume reale doar pentru artiștii **Global Records** și materialele lor oficiale. Brandurile, fanii și creatorii din afara Global sunt **fictivi** și marcați ca atare.
- Sumele de bani sunt **exemple** și se marchează pe ecran („exemplu”).
- Fără voci, imagini sau clipuri generate cu AI pentru oameni reali.
- AI-ul din produs e doar **arbitrul** care validează clipurile fanilor. Pentru înscriere, ținem lista uneltelor AI folosite în `docs/AI-DISCLOSURE.md`.

## Regulamentul HACKSTAGE, verificat 12 dec (hackstage.ai/rules)
- Programul de duminică, 13 dec: 09:00–10:00 cafea; **10:00 termenul de trimitere**; 10:00–11:00 anunțul finaliștilor; de la 11:00, demo-urile (4 minute plus 3 minute de întrebări).
- **Evaluarea intermediară** trece pe la echipe în timpul construcției și alege maximum 11 echipe. Cine nu e ales nu ajunge la juriu. Trebuie să avem ceva de arătat oricând, din seara de 12 dec.
- La egalitate decide Impactul, apoi Funcționalitatea. Sub 2,5 de medie nu se acordă premiu.
- **Art. 9.1–9.2:** materialele oficiale ale artiștilor Global sunt permise doar pentru eveniment. Fără deepfake-uri ale altor persoane. Conținutul generat cu AI se marchează.
- **Art. 9.5:** date personale doar fictive. Nu băgăm date reale ale oamenilor în unelte AI.
- **Art. 5.2:** la trimitere declarăm librăriile, componentele open-source, datele și uneltele AI, plus ce părți au fost generate sau asistate de AI.
- **Art. 1.9 și 4.5:** scopul principal e recrutarea, iar deschiderea spre colaborare contează. Pitch-ul se încheie cu disponibilitatea echipei de a construi asta cu grupul.

## Stil de lucru
- Merge înainte de frumos. Un ecran simplu care funcționează bate un ecran frumos stricat.
- Fiecare ecran de scenă trebuie să arate bine pe un proiector 16:9 (1920×1080), pe temă întunecată.
- Nu instala librării mari fără motiv. Spune în HANDOFF.md ce ai instalat.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
