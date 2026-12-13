# BRAIN.md: tot ce trebuie să știe un agent care construiește FAIMA (citește-l primul)

Actualizat: 12 dec 2026, 14:25 (ora României). Sursa de adevăr pentru construcție. Dacă ceva din alte fișiere contrazice acest document, câștigă BRAIN.md, apoi `docs/CONCEPT.md`.

## 1. Misiunea
HACKSTAGE 2026, București. Construim până pe **13 dec, 10:00**. La 10:00 se trimite proiectul (link, repo sau video, plus lista de librării, unelte AI și părți generate cu AI). Finaliștii (maximum 11) sunt aleși de evaluatori **care trec pe la echipe în timpul nopții**. Demo-ul are 4 minute plus 3 minute de întrebări. Notare 1–4 pe criterii:

| Criteriu | Pondere |
|---|---|
| Impact | 30% |
| Funcționalitate live | 25% |
| Originalitate | 20% |
| Aplicabilitate | 15% |
| Prezentare | 10% |

Scopul principal al organizatorilor e recrutarea.

**Ce au auzit deja evaluatorii (și au zis „super”, fără niciun „dar”):** „pod între România și internațional, engagement zilnic 365 de zile, NIBIRU 74 de zile”. **Build-ul trebuie să arate exact asta, funcțional.** Nu se mai schimbă ideea.

## 2. Ideea (v5.1, înghețată)
**„Un brief. Mai multe lumi. Un final construit împreună.”** FAIMA e ecosistemul prin care brandurile, talentele și comunitățile din țări diferite creează împreună, coordonate din România.
- **Ușa (Clubul):** brandurile și talentele intră ca să ajungă unele la altele.
- **Motorul (Releul):** un talent român începe, un partener din Italia continuă și întoarce provocarea, iar fanii pot continua materialul celeilalte comunități. Două bare, RO→IT și IT→RO, fiecare cu pragul ei (10/10 în demo). Când ambele ajung la prag, se deblochează finalul comun.
- **Creierul:**
  - **Radarul** (date reale) și **Bursa** (cerere → propunere → lansare confirmată, fără prețuri pe oameni);
  - **AI-ul** reface propunerea când se schimbă o condiție.
- **Scenele:** sezonul de 365 de zile („Ziua X din 365”), Gala în decembrie, oportunitățile grupului ca propunere.
- **Fraza de final:** „Beach, Please! aduce lumea în România 5 zile pe an. NIBIRU, 74 de zile. FAIMA, în fiecare zi.”

**Decizie a utilizatorului, 12 dec, 15:45: drumul unei lansări noi e România → internațional → pod.** O lansare nouă din Bursă pornește cu publicul din România; partenerul din țara-țintă **nu e obligatoriu** la început. Etapa 2 o duce internațional, iar podul (cele două comunități care se continuă reciproc) vine abia în etapa 3. Podul nu se face din prima: asta ar strica ideea. Nova (România ↔ Italia) e exemplul etapei 3, pe scenă.

**Decizie a utilizatorului, 12 dec, 15:56: produsul funcțional e acum pentru România; globalul doar îl prezentăm.** Creierul se construiește pentru piața din România (branduri, talente și fani de aici, lansări în etapa 1, memoria colaborărilor, fanii care revin zilnic). Extinderea internațională și podul sunt viziunea din prezentare: Nova (România ↔ Italia) rămâne exemplul de pe scenă, fără funcții internaționale noi.

**Decizie a utilizatorului, 12 dec, 16:08: înapoi la planul inițial, pentru juriu.** Ne concentrăm pe **branduri, artiști români și casele de discuri (Global Records)**: brandul trimite oferta artiștilor, artiștii aleg, Radarul arată casei de discuri ce artiști au ritm (date reale), Bursa transformă rezultatul în lansarea următoare. **Internaționalul e pentru planul de după:** nu mai construim nimic internațional; podul Nova rămâne cum e, ca exemplul din ideea v5.1.

**Decizie a utilizatorului, 12 dec, 16:11: scena și video-ul au roluri diferite.** **Pe scenă (demo-ul de 4 minute):** scopul pentru care ideea a fost aleasă: artiștii Global (în Radar, pe date reale), brandurile și artiștii români, brandul trimite oferta, artiștii aleg, Bursa, rezultatul. **În video:** cum ne extindem internațional (România → internațional → podul, ca Nova) și cum se leagă totul (Ușa → Releul → Creierul → Scenele, 365 de zile).

**Decizie a utilizatorului, 12 dec, 16:40 (scrisă la 16:41): ședința de urgență. Construim aplicația `/app` pentru demo-ul de la 20:00 (limita 21:00); juriul judecă ce vede cu ochii.** Rolurile se schimbă: **Fable (B)** construiește aplicația și designul ei (scheletul `/app`, `/app/brand`, `/app/artist`, în `app/app/` fără `label/` și `fan/`, plus `components/app/`); scena `/stage/*` primește doar reparații. **A** face kitul de mișcare (`lib/ui/`), `/app/label`, `/app/fan`, creierul și unirea finală. **Astra** face textele aplicației și scriptul pe aplicație. Obiectivul complet: `docs/END-GOAL-FINAL.md`.

**PREJURIZAREA DE DISEARĂ (foaia organizatorilor, primită la 16:51) — are prioritate peste orice program de mai sus:**
- **20:00–22:00: trimitem materialele** în linkul din codul QR de la check-in (vine și pe e-mail): ce am construit până acum (**link online, video sau prezentare**) și **categoria aleasă + ideea în două fraze**.
- **20:00–22:00: prezentăm la masă (sau suntem chemați): 3 minute demo + 2 minute întrebări.** Nu 4 minute.
- Criteriile rămân: Impact 30%, Funcționalitate 25%, Originalitate 20%, Aplicabilitate 15%, Prezentare 10%.
- Nu e eliminatorie, dar contează parțial la selecția pentru finală, alături de predarea finală. **Dacă schimbăm ideea complet, echipa e descalificată**: rămânem pe v5.1, doar îmbunătățim.
- **Mâine 10:00: stop code și predarea finală, în același link.**

**Decizie a utilizatorului, 12 dec, 17:14: demo-ul suprem = `/app/demo`.** Un ecran împărțit în două (brandul | telefonul artistului), prezentatorul apasă doar „Următorul”, aplicația face treaba pe ecran și arată de ce e cea mai bună; la final banii intră. Obiectivul complet: `docs/END-GOAL-DEMO.md` (are prioritate peste END-GOAL-FINAL acolo unde se contrazic). Constructorii: Fable (`/app/demo` + brand), Codex constructor (`app/app/artist/`, zip „C”), A (motorul `/api/demo/script` + unirile), Astra (textele și verificarea).

**Decizie a utilizatorului, 12 dec, 17:30:** în `/app/demo`, brandul afișat e **Coca-Cola** (doar numele, fără logo; `DEMO_BRAND`, reversibil), iar artiștii reali primesc **oferta și provocarea**. **Confirmat de om (17:40): Coca-Cola e sponsor oficial, iar organizatorii au cerut s-o integrăm.**

**Decizie a utilizatorului, 12 dec, 17:20: în `/app/demo`, artiștii Global reali, cu pozele lor oficiale.** „E un produs Global Records: demo-ul trebuie să fie la nivelul ăla, ca un story postat de Selly.” În demo, distribuția e reală (Alex Velea, Zodier, Irina Rimes, AMI), cu miniaturile oficiale ale clipurilor de pe YouTube. **Protecții, obligatorii:** (1) nicio sumă pe un artist real: doar totalul campaniei și „către talente, prin contractele lor”, agregat; (2) artiștii reali nu refuză și nu au replici negative: primesc oferta și acceptă; (3) pe ecran scrie „scenariu demonstrativ”. Restul aplicației (consola, scena) rămâne cu personajele fictive. Această decizie înlocuiește, doar pentru `/app/demo`, regula „artiștii reali doar în Radar”.

## 3. Regulile pe care NU le încălcăm
- Brandul (Nova), talentele din scenariu (Mara, Vlad, Lia, Elia, Sonia, Tudor, Matei, Marco) și fanii sunt **fictivi** și marcați „simulat”.
- **Artiștii Global reali apar DOAR în Radar,** cu date publice reale. Fără onorarii sau prețuri pe artiști reali.
- Fiecare cifră are eticheta: **observat, estimat sau simulat**. O selecție se numește selecție.
- Fără scorul 60/40, fără TV, fără prețuri pe oameni, fără voci sau chipuri generate cu AI.
- Fanii nu plătesc niciodată.
- Nu atribuim juraților angajamente. În demo, ei apasă butoane doar dacă vor.

## 4. Ce există în cod (testat)
- **Proiectul:** `faima/` (Next.js 16.5, App Router, TS, Tailwind, pnpm). `pnpm dev` ascultă pe 0.0.0.0:3000. `pnpm radar` reface datele reale. `pnpm zip A|B` face zip-ul de predare.
- **`lib/types.ts`:** contractul (Launch, Talent, Relay, Radar, Offer, FaimaState).
- **`lib/logic.ts`:** regulile deterministe:
  - `proposeTeam`, `computeBudget`, `recompute` (blocaje);
  - `changeTerms` (versiune nouă, aprobări golite);
  - `feasibleTracks`, `approve`, `addContribution` (validează linkul, un singur cont, cele două bare).
- **`lib/ai.ts`:** `explainTeam`. Cu `GEMINI_API_KEY` în `.env.local` scrie explicația cu Gemini 3.5 Flash-Lite, doar pe faptele din logică. Fără cheie folosește regulile, cu eticheta „reguli”.
- **`lib/seed.ts`** (fictiv), **`lib/store.ts`** (în memorie, pe `globalThis`; Radarul citit din `data/radar.real.json` la fiecare cerere), **`lib/useFaimaState.ts`** (polling pe `/api/state`).
- **API:**
  - `GET /api/state`, `POST /api/reset`;
  - `POST /api/launches/nova-1/team {exclude,usage,track}` → `{launch, feasibleTracks}`;
  - `.../approve {who}`;
  - `.../pitches {talentId, idea}`, `.../pitches/[pid] {status}`;
  - `.../contributions`, `POST /api/demo/boost {launchId, direction, count}`.
- **Pagini:**
  - `/brand`: consola funcțională;
  - `/artist`: telefonul, pitch-ul apare live;
  - **`/stage/bridge`: „Podul de azi”** (România ↔ Italia, barele live, Ziua X din 365, Radarul real, ce urmează în sezon). Taste: 1 = +3 RO→IT, 2 = +3 IT→RO, R = resetare.
- **Date reale:** tracker-ul (`../faima-tracker/tracker.py`) rulează din 11:11 pe laptopul A. Ultima măsurătoare: Alex Velea ≈2.424 vizualizări pe oră, Zodier ≈1.269, Minelli ≈885.

**Acceptarea, verificată:**
| Scenariu | Rezultat |
|---|---|
| Organic | 50.000 € |
| Plătit, varianta A | 52.000 €, blocat, fezabil doar B |
| Plătit, varianta B | 50.000 € |
| Elia scos | Marco, 51.000 €, nicio variantă fezabilă |
| Elia și Marco scoși | „Lipsește partenerul din Italia” |
| Schimbare după aprobare | Versiune nouă, aprobări golite |
| Link greșit | Respins |
| 10/10 contribuții | Finalul comun deblocat |

**Ce a mai construit laptopul A după 15:00 (detalii în HANDOFF.md și `docs/PENTRU-B.md`):** toate cele 4 straturi merg live: Ușa (`/club`), Releul (`/fan` cu arbitrul AI, `/artist` cu brief-ul AI în limba talentului), Creierul (raportul etichetat, insight-ul AI și curbele reale ale Radarului, Bursa care își compune echipa din Club), Scenele (ofertele confirmate devin zilele următoare din sezon). Plus `/despre` („Ce e FAIMA”, ecranul permanent), `/operator` (pași, cronometru, „Pregătește demo-ul”, „Oprește AI-ul”), AI robust (siguranță automată), starea salvată pe disc, `pnpm check` și `pnpm rehearse`.

## 5. Capcane Next.js 16 (citește `node_modules/next/dist/docs/` dacă ai dubii)
- În route handlers, `params` e **Promise**: `ctx: { params: Promise<{ id: string }> }`, apoi `await ctx.params`.
- `cacheComponents` e **scos** din `next.config.ts`, ca `/api/state` să nu fie prerandat static. Nu-l pune la loc.
- `tsc` se plânge de `LayoutProps` în `app/layout.tsx` până rulează `next dev` (tipurile se generează atunci). E normal.
- `next dev` scrie un bloc în AGENTS.md. Lasă-l acolo.

## 6. Ce urmează, în ordinea priorității
1. **[B, de la 15:00]** Finisarea vizuală a `/stage/bridge` (e ecranul-vedetă) și ecranele: intro, releu, rezultat, Radar, Bursă, buclă, Gală. Vezi `docs/BRIEF-B.md`.
2. **[A]** `POST /api/launches/[id]/finish`: Radarul propune continuarea, iar Bursa o primește ca „propunere”, cu stările vizibile.
3. **[A]** AI live: cheia Gemini în `.env.local` (de la utilizator, niciodată în chat).
4. **[A]** README, `docs/AI-DISCLOSURE.md`, publicarea pe Vercel (copie cu date salvate).
5. **[Toți]** 10 repetiții, clipul de rezervă, trimiterea până la 10:00.

## 7. Echipa și usage-ul
| Cine | Cont | Rol |
|---|---|---|
| Laptopul A | Opus 5.5, două conturi Pro (unul se resetează la 17:40, celălalt la 16:10) | Date, API, AI |
| Laptopul B | Fable 5.2, Plan Max | Ecranele de scenă |
| Astra 6.3 | | Pitch, răspunsuri, verificare. Doar documente, niciodată cod. |

Predarea între laptopuri se face prin zip-uri (`pnpm zip A|B`). Un singur scriitor pe fiecare folder. După fiecare task: **PLAN.md și HANDOFF.md**.

## 8. Protocolul de salvare (ca să nu pierdem nimic)
| Când | Ce faci | Unde |
|---|---|---|
| După **fiecare** task | Bifezi în `PLAN.md` și scrii în `HANDOFF.md` ce ai făcut, ce urmează și ce trebuie știut | În proiect |
| La 2–3 taskuri | `pnpm zip A` (sau `B`) și copiezi zip-ul pe Desktop | `~/Desktop/` |
| Când usage-ul scade sub 15% | Te oprești, scrii HANDOFF.md, faci zip-ul. Următorul cont sau agent pornește cu: „Citește docs/BRAIN.md și HANDOFF.md.” | În proiect și pe Desktop |
| La fiecare oră (laptopul A) | `pnpm radar` și copia datelor tracker-ului în `~/Desktop/FAIMA-BACKUP/` | Pe Desktop |
| La o decizie nouă de idee | Doar cu acordul utilizatorului. Se scrie aici, în BRAIN.md, cu ora. | `docs/BRAIN.md` |

**Ce nu se pierde niciodată:**
- conceptul (`docs/CONCEPT.md`, `docs/FAIMA-Master.html`);
- codul (zip-urile de pe Desktop);
- datele reale (`FAIMA-BACKUP/snapshots.jsonl`);
- deciziile (acest fișier și memoria agentului de pe laptopul A).

**Tracker-ul** rulează în fundal pe laptopul A (`caffeinate` ține Mac-ul treaz). Dacă se oprește, se repornește din `faima-tracker/`:
`nohup caffeinate -i python3 tracker.py > tracker.log 2>&1 &`

## 9. Regula de predare (stabilită de utilizator)
- **Un agent lucrează doar după ce primește cel mai nou zip.** Utilizatorul spune mereu cui îl pasează: Opus (A), Fable (B) sau Astra.
- Cine primește zip-ul pornește cu: „Citește faima/docs/BRAIN.md, faima/AGENTS.md și faima/HANDOFF.md, apoi continuă cu taskurile tale.”
- Cine termină o tură face zip-ul (`pnpm zip A` sau `B`), îl pune pe Desktop și scrie în HANDOFF.md cui îi revine următorul task.
- Nimeni nu lucrează pe o versiune veche. Dacă ai dubii, cere utilizatorului cel mai nou zip.

## 10. Programul A + B
| Ora | Laptopul A (Opus) | Laptopul B (Fable) |
|---|---|---|
| 14:30 | Continuă: Bursa (`/finish`), AI-ul live, README | Primește FAIMA-07, `pnpm install`, `pnpm dev`, se uită pe `/stage/bridge` |
| 15:00 | idem | Pornește Fable cu mesajul B din START-AICI.txt. Finisează `/stage/bridge`. |
| ~17:00 | **Sincronizarea 1:** A trimite zip-ul A către B, B trimite zip-ul B către A. Fiecare rulează `merge-from.sh`. | idem |
| 18:00 | **Primul demo complet pe laptopul B** (evaluatorii trec noaptea) | idem |
| 20:00, 23:00 | Sincronizările 2 și 3 | idem |
| 02:00 | Nu mai adăugăm nimic nou. A trimite ultimul zip la B. | B rămâne laptopul de demo |
| 06:00–09:30 | Repetiții, clipul de rezervă | Trimiterea până la 10:00 |

Cheia Gemini o pune omul în `.env.local` pe laptopul de demo (B), nu în chat.

## 11. Locația permanentă pe laptopul A (de la 15:05)
- **Proiectul stă în `~/Desktop/FAIMA-HACKSTAGE/`**:
  - `faima/`: codul;
  - `faima-tracker/`: datele YouTube;
  - `faima-master-v5.html` și celelalte fișiere ale ideii.
- **Orice agent de pe laptopul A** (inclusiv al doilea cont Pro) lucrează **doar acolo**: `~/Desktop/FAIMA-HACKSTAGE/faima`. Nu mai folosește folderul temporar vechi al sesiunii.
- **Pe laptopul A rulează în fundal, din această locație:**
  - tracker-ul YouTube;
  - bucla care reface Radarul și copiază datele în `~/Desktop/FAIMA-BACKUP/` la fiecare 10 minute;
  - `pnpm dev` pe portul 3123.
  Dacă nu rulează: `bash scripts/start-laptop-a.sh` din `faima/`.
- **Copii de siguranță:** `~/Desktop/FAIMA-BACKUP/` (datele, plus zip-urile A făcute la fiecare tură).
