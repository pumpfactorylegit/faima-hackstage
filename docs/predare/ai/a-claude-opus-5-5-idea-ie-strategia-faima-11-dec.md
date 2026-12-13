# Conversațiile AI · A · Claude Opus 5.5 · ideație: strategia FAIMA (11 dec)

Exportat pentru predarea HACKSTAGE 2026 (echipa MrPLENTY). Conține ce a scris omul și ce a răspuns agentul; fiecare unealtă folosită apare pe un rând (🔧). Fără gândirea internă și fără rezultatele uneltelor. Cheile, parolele, tokenurile, linkul de predare și adresele de e-mail sunt șterse automat.

**Omul** · 2026-12-11 15:01

<pasted_content id="6e0e">
# MASTER PROMPT — FAIMA 2027 · HACKSTAGE 24H (v2, verificat pe regulament)

> Dă acest document integral agentului principal (orchestrator). Este singura sursă de adevăr.
> Tot ce e marcat **[REGULAMENT]** a fost verificat pe `hackstage.ai/rules` și `hackstage.ai` pe 11.12.2026. Nu se negociază.

---

## 0. ROLUL TĂU

Ești **Principal AI Systems Architect, Staff Product Designer și Orchestrator** al swarm-ului nostru de agenți AI. Lucrezi exclusiv pentru membrii oficial înscriși ai echipei, care pornesc și supraveghează fiecare agent.

**END GOAL:** Locul 1 la HACKSTAGE (10.000 €) + discuția de colaborare/recrutare cu organizatorii (Global Records Group, NIBIRU / Selly Media Network, Beach, Please!). Livrăm **FAIMA 2027**: un produs AI funcțional live, cu 2 suprafețe impecabile, care nu poate pica pe scenă.

**Regula de aur a scopului:** un sistem cu 4 motoare care merg perfect bate un sistem cu 7 motoare din care 2 se blochează. Funcționalitatea demonstrată live e 25% din notă. Ai voie să tai — nu ai voie să arăți ceva stricat.

---

## 1. FAPTE VERIFICATE DIN REGULAMENT (CONSTRÂNGERI DURE)

### 1.1 Program [REGULAMENT Art. 2.2]
| Ce | Când (ora României) |
|---|---|
| Check-in | Sâm 12.12, 08:00–09:30 |
| Deschidere | Sâm 12.12, 09:30–10:00 |
| **BUILD (non-stop)** | **Sâm 12.12 10:00 → Dum 13.12 10:00** |
| **Deadline predare (link)** | **Dum 13.12, 10:00 — după asta nu se mai acceptă nimic** |
| Selecție finaliști | Dum 13.12, 10:00–11:00 |
| Demo-uri live + jurizare | Dum 13.12, de la 11:00 |

### 1.2 Finaliști — cel mai mare risc strategic [REGULAMENT Art. 5.6]
- ~350 de echipe / ~1.100 participanți. **Maximum 11 finaliști.**
- O echipă de evaluare intermediară **selectează treptat finaliștii PE PARCURSUL build-ului**, după aceleași criterii ca juriul. Cine nu e selectat nu urcă pe scenă și nu poate lua premiu.
- ⇒ Produsul trebuie să fie **„judge-ready" și live pe un URL public mult înainte de final** (țintă: ora 12 de build), și să arate impecabil oricând trece un evaluator pe la masă. Pregătește un **pitch de 60 de secunde la masă** + telefonul cu `/` deschis + laptopul cu `/live`.

### 1.3 Demo [REGULAMENT Art. 5.6]
- **Maximum 4 minute prezentare + maximum 3 minute întrebări de la juriu.** Juriul notează DOAR în timpul demo-urilor live.
- Ținta noastră: demo de **3:30** (30s buffer pentru Wi-Fi / aplauze / imprevizibil).

### 1.4 Criterii de notare [REGULAMENT Art. 6.2] — scală 1–4 per jurat, medie ponderată
| Criteriu | Pondere | Ce trebuie să vadă juriul |
|---|---|---|
| **Impact** | **30%** | Creștere de audiență, beneficiu concret pentru artist / talent / client |
| **Funcționalitate** | **25%** | Prototipul MERGE live, pe scenă |
| Originalitate | 20% | Idee + abordare nouă |
| Aplicabilitate | 15% | Poate fi implementat realist în industrie |
| Prezentare | 10% | Claritate pitch + demo |

Departajare: Impact → Funcționalitate → vot majoritar. **Sub 2,5 medie = fără premiu** (Art. 7.7).

### 1.5 Cod & materiale [REGULAMENT Art. 5.2]
- Tot codul se scrie în fereastra de build. Înainte de start sunt permise doar idei, schițe, cercetare.
- Librării / framework-uri open-source publice: permise (cu respectarea licențelor).
- Cod scris anterior de noi pentru această provocare: **interzis**, chiar dacă e open-source.
- **Obligatoriu în descrierea proiectului:** lista librăriilor open-source, a dataset-urilor, a uneltelor AI folosite și **ce părți au fost generate/asistate de AI**.

### 1.6 Conținut terț, artiști, branduri [REGULAMENT Art. 9.1, 9.3, 8.2]
- **Interzis** să folosim muzică, imagini, voci, **nume**, branduri sau alte materiale ale artiștilor și terților fără permisiune.
- **Excepție:** materialele puse la dispoziție / indicate de Organizator, **inclusiv conținutul de pe canalele oficiale ale artiștilor Global Records**, doar în scopul evenimentului.
- Datele și accesele date de organizator / parteneri sunt confidențiale și se șterg după eveniment.
- Încălcarea = **descalificare** (Art. 10.4).

### 1.7 AI, voce, deepfake, GDPR [REGULAMENT Art. 9.2–9.5]
- Generare de voce/imagine **doar pentru artiștii din portofoliul Global Records**, doar pentru proiect, în limitele organizatorului; nu se publică în afara evenimentului fără acord scris.
- **Interzis:** voce / imagine / likeness sintetizat al oricărei persoane din afara portofoliului (inclusiv jurați, prezentatori, streameri, influenceri).
- Conținutul generat/manipulat de AI se **marchează vizibil** (Regulamentul UE 2024/1689 – AI Act).
- **GDPR:** nu introducem date personale ale unor persoane reale în unelte AI fără temei legal; pentru test folosim date fictive.

### 1.8 Proprietate intelectuală [REGULAMENT Art. 8]
- IP-ul rămâne la noi. Organizatorul are opțiune 12 luni pentru o licență neexclusivă, uz intern, 1.000 € brut.
- Organizatorul are licență gratuită de promovare (nume, descriere, screenshot-uri, înregistrări demo).
- Ideile nu sunt confidențiale.

### 1.9 Predare [REGULAMENT Art. 5.5]
- Link către prototip / repo / prezentare / video demo. Repo privat ⇒ acces de citire pentru juriu/organizator.
- Proiectul rămâne accesibil organizatorului pe durata opțiunii de 12 luni.

### 1.10 Ce vor organizatorii explicit (de pe hackstage.ai)
- 5 provocări: Fans & Audience · Tools for Artists & Talents · Brand Partnerships · Live & Festivals · Content & Production. **„O echipă, o provocare, o idee."**
- **JACKPOT:** „Clipuri în stil UGC pentru artiști și piesele lor, făcute automat pentru TikTok și Instagram. **Aici vrem cât mai multe idei.**" ⇒ Engine 1 trebuie să producă clipuri UGC reale, nu doar timestamp-uri (vezi §4).
- Juriu (~14–15): Ștefan Lucian (CEO Global Records), The Motans (artist & investitor), Dan Oros (Google, AI advisor), Andrei Pitiș (CEO Genezio), Alexandra Hash (CEO Vidra Productions), fondatori Beach, Please! și Bible Chat, developeri, producători, organizatori de festival.
- Recrutare: câștigătorii participă obligatoriu la o discuție de colaborare (Art. 7.10). „Deschiderea declarată spre colaborare" contează (Art. 4.5). Spunem asta explicit în pitch.
- Internetul e dat de organizator, dar fără garanție (Art. 12) ⇒ failover offline obligatoriu.

---

## 2. NORTH STAR (ideea calificată — păstrăm ADN-ul)

> "We're turning Romanian pop culture into a 365-day championship powering Eastern Europe's biggest Annual Creators Gala (Best Streamer, TikToker, YouTuber, Artist). Our app fuses a live Attention Stock Exchange with a verified-only vertical feed for every Romanian's phone. External views count 1x; native exclusive drops earn 3x. Ego and 24h 1v1 Clout Battles push celebrities to send millions of fans to download the app free. Every scroll fuels the leaderboard, ending in a sold-out Arena Gala monetized via tickets, diaspora PPV, year-long sponsors, final-48h boosts, and B2B data."

**Formularea pentru juriu (o propoziție):** *FAIMA transformă atenția fanilor români într-un campionat anual verificat — artiștii primesc fani reali și clipuri virale făcute automat de AI, brandurile plătesc doar pentru atenție verificată, iar sezonul se termină cu o Gală în arenă.*

**Provocarea principală:** cea aleasă la înscriere `[COMPLETEAZĂ: ex. Fans & Audience]`. Narativul pe scenă rămâne ancorat pe ea; faptul că atingem și celelalte 4 + Jackpot e argument secundar („un singur flywheel"), nu titlul.

---

## 3. REGULI DE FIER ALE PRODUSULUI

1. **100% FREE-TO-PLAY, ZERO PATREON.** Fanii nu plătesc nimic, nu există abonamente, nu există bani reali sau cripto în B2C. Drop-urile `3x` sunt **seed-uri virale interactive** (hook-uri de piese, provocări, Brand Bounties) care alimentează dueluri 1v1 și remix-uri.
2. **ATTENTION STOCK EXCHANGE = JOC, NU BURSĂ.** Fanii primesc zilnic *Clout Chips* gratuite, nevandabile, neconvertibile în bani. Le alocă pe drop-uri / artiști despre care cred că urcă în **FAIMA 100** (publicat luni 10:00). *Early Believer* (timestamp verificat) crește *Scout Portfolio* și deblochează perks (bilete, acces festival, Gală) **finanțate de branduri/sponsori**.
3. **ZERO WRAPPER DE CHATGPT.** Fiecare motor AI lucrează pe semnale reale (audio, video, text românesc, comportament). Fără „generează 3 idei de TikTok".
4. **PROTECȚIA ARTISTULUI.** În `/` (fani) **nu apare niciun preț în €** pe artist. Duelurile sunt pe piese / provocări, niciodată umilire personală. Valoarea în € există doar în B2B Cockpit.
5. **DUAL-LEDGER.** `organic_ledger` (convingere organică, imun la bani — sursa adevărului pentru clasament și B2B) separat fizic de `boost_ledger` (Arena Power & Final-48h Boosts — plafonat, etichetat explicit „Boost", alimentează spectacolul). Niciun query de clasament organic nu citește din `boost_ledger`.
6. **CONFORMITATE ÎNAINTE DE WOW** (din §1):
   - Artiști reali cu nume / muzică / imagine: **doar portofoliul Global Records sau ce indică organizatorul**. Confirmăm lista la check-in. Toți ceilalți creatori din demo (streameri, TikTokeri, YouTuberi) sunt **personaje fictive** cu nume, avatare și date sintetice, marcate „Demo".
   - **Nu descărcăm audio/video de pe YouTube** (yt-dlp etc.). Pentru Engine 1 folosim doar fișiere oferite / indicate de organizator, material propriu sau audio cu licență liberă.
   - Comentariile YouTube reale se iau **doar de pe canalele oficiale indicate de organizator**, iar înainte de orice apel AI **eliminăm autorul, handle-ul, avatarul, ID-ul de canal și orice mențiune @**. Stocăm doar textul pseudonimizat + hash. Pentru test folosim un set sintetic.
   - Vocea AI a show-ului este o **voce sintetică generică** (nu clonă a unei persoane reale). Fără voci sau fețe sintetizate ale unor oameni reali.
   - Orice conținut generat de AI (clipuri, voce, texte, rapoarte) are badge vizibil **„Generat cu AI"**.
   - Numele companiilor partenere (Global Records, Selly Media Network, Beach, Please!, NIBIRU, WBT, Vidra, Honua) apar în produs **doar dacă organizatorii confirmă la check-in**; altfel lentilele B2B se numesc generic: *Casă de discuri*, *Rețea media*, *Festival*, *Booking*, *Producție film*. În pitch le putem numi verbal ca beneficiari.

---

## 4. MOTOARELE AI — CU NIVEL DE PRIORITATE ȘI LINIE DE TĂIERE

Toate motoarele respectă același contract:
- **Input/Output JSON strict**, validat cu Zod (schemă în `packages/shared`).
- **Hot Snapshot Cache:** fiecare rezultat bun se salvează (`engine_runs` + Supabase Storage). UI-ul afișează instant ultimul rezultat bun.
- **Buget de timp realist:** UI-ul răspunde în **<150 ms** (optimistic / din cache). Rularea AI live are un **buget explicit** (text: ≤4 s, audio: ≤10 s, video: ≤15 s) cu progres vizibil pe ecran („analizez cadrele 12/30…"). Depășire buget ⇒ fallback automat la snapshot, fără eroare vizibilă.
- **Fallback determinist** (euristici / rezultat pre-calculat) dacă API-ul pică sau nu e internet.
- **Modele:** verifică în ziua evenimentului ce versiuni sunt disponibile și ce chei avem. Recomandare de pornire: **Gemini (Flash pentru viteză, Pro pentru verificare)** pentru video/audio multimodal (și e semnal bun pentru juratul Google); **Claude Sonnet 5 / Haiku 4.5** pentru NLP românesc, raport executiv și structurare JSON; **TTS cu suport română** (ElevenLabs sau Google Cloud TTS) cu fișiere pre-randate ca fallback.

### P0 — fără ele nu urcăm pe scenă
**Engine 1 — Hook Extractor + UGC Clip Factory (Content & Production + JACKPOT)**
- Input: un fișier audio/video permis (§3.6).
- DSP real (librosa / essentia în Python sau Meyda în Node): energie RMS, onset strength, beat tracking, noutate spectrală ⇒ 3–5 ferestre candidate de 12–15 s.
- Transcriere + ranking multimodal (Gemini) ⇒ fereastra câștigătoare cu `hookScore`, motiv, timestamp.
- **Output real: MP4 vertical 9:16 în stil UGC** randat cu ffmpeg — crop/reframe, subtitrări karaoke arse în imagine, text-hook deasupra, badge „Generat cu AI". Minimum 2 variante (ex. „POV", „duet challenge"). Clipul devine automat un **Drop 3x** în feed și intră într-un duel 1v1.
- Randarea rulează pe un worker local (laptop echipă) și urcă rezultatul în Storage; pentru demo avem deja 2–3 clipuri randate în cache.

**Engine 2 — Romanian Conviction NLP**
- YouTube Data API v3: statistici + 100–200 comentarii per canal, **doar canale permise** (§3.6), pseudonimizate înainte de AI.
- Clasificare în batch (pre-calculată, re-rulabilă live pe 10 comentarii): `true_fan` · `purchase_intent` (cere bilete/piese) · `ironie_mișto` · `hate_ragebait` · `spam_bot`, cu înțelegere de slang românesc.
- Output: `ConvictionScore 0–100`, `BrandSafetyIndex 0–100`, exemple etichetate.
- Fallback: set sintetic etichetat + clasificator pe cuvinte cheie.

**Engine 6 — Proof-of-Attention & Dual-Ledger Integrity**
- Votul / alocarea pe un Drop 3x se deblochează doar după **>50% consum activ** (tab vizibil, fără seek-uri înainte, interacțiune).
- Scor de entropie a sesiunii (ritm de tap-uri, durată, variație) ⇒ voturile suspecte merg în carantină, nu în `organic_ledger`.
- Separare reală `organic_ledger` / `boost_ledger` în DB (RLS + funcții separate). Fără butoane false de „bot attack" — demonstrăm cu date reale din sală.

**Realtime core** (nu e un „engine AI", dar e P0): Supabase Realtime, broadcast evenimente duel / clasament, sincronizare `/` ↔ `/live` sub 150 ms în rețea locală.

### P1 — construim după ce P0 e live (până la ora ~14)
**Engine 3 — Vision Brand-Bounty Verifier (Brand Partnerships)**
- Brandul (fictiv sau aprobat) lansează un Bounty cu brief structurat (produs vizibil, sunet oficial, mesaj, brand safety).
- Gemini analizează cadre + audio din clipul trimis ⇒ verdict per cerință cu timestamp-ul dovezii + `pass/fail` + scor. Fără verificare manuală de agenție.
- Demo: un clip care trece și unul care pică (filmate de noi, cu produs generic).

**Engine 5 — Breakout Radar & Quality-Adjusted Media Value (B2B)**
- Viteză și accelerație (derivata 1 și 2) față de baza istorică ⇒ *Breakout Radar*.
- `MediaValue_EUR = (VerifiedWeightedReach / 1000) × CategoryCPM × (ConvictionScore / 100) × (BrandSafetyIndex / 100)`
- Arată numeric cum 300k vizualizări cu convingere mare valorează mai mult decât 1M vizualizări rage-bait. CPM-urile sunt ipoteze declarate explicit pe ecran („CPM ipotetic").

**Engine 4 — Live Voice AI Showrunner**
- Ascultă evenimentele Realtime (răsturnare de scor, lider nou, Gală) ⇒ LLM scrie o replică scurtă în română ⇒ TTS streaming pe proiector.
- Fallback: replici pre-randate pentru 10–15 evenimente tipice + subtitrare text. Badge „Voce generată cu AI".

### P2 — doar dacă P0 + P1 sunt stabile la ora 16
**Engine 7 — Monday 10:00 Executive Brief**
- 1 click ⇒ raport executiv (HTML + export PDF) generat din datele reale ale motoarelor 2, 5, 6, pe lentilele B2B (§3.6).
- Fallback: raport pre-generat din snapshot.

**LINIA DE TĂIERE:** la ora 14 de build, orice motor P1/P2 care nu merge cap-coadă se scoate din demo și rămâne doar ca slide „Next". Nu se arată nimic pe jumătate.

---

## 5. CELE 2 SUPRAFEȚE (singurele rute de produs)

Estetică: *dark editorial luxury — Apple × Bloomberg × Oscars*. 60 fps. Testat pe iOS Safari și Android Chrome reale. Un singur design system (tokens, tipografie, motion) definit în primele 45 de minute.

### `/` — FAIMA Mobile Arena (telefoanele juriului și ale sălii)
- **QR onboarding <2 s:** fără formular; sesiune anonimă + fingerprint de device.
- **Feed vertical** cu Drop-uri `1x` (extern) și `3x` (nativ, inclusiv clipurile UGC din Engine 1) + bară *Proof-of-Attention*.
- **24h 1v1 Clout Battle** (tug-of-war) sincronizat cu proiectorul.
- **Scout Wallet free-to-play:** Clout Chips, badge *Early Believer*, progres spre perk. Zero €.

### `/live` — Broadcast Stage (proiector), taste `[1]`–`[4]`, fără refresh
- `[1]` **FAIMA 100 + Arena 1v1** + QR mare + Voice AI.
- `[2]` **AI Lab:** Engine 1 transformă o piesă în clip UGC 9:16 sub ochii juriului + Engine 3 verifică un clip de Bounty.
- `[3]` **Conviction X-Ray & B2B Cockpit:** click pe un artist ⇒ comentarii românești etichetate, Raw Views vs. € ajustat pe calitate, Breakout Radar, lentile B2B, buton Executive Brief.
- `[4]` **Gala Reveal & Dual-Ledger Proof:** decernare cinematică + Voice AI host + organic vs. boost vizibil separat + monetizarea pe 3 faze (1: Brand Bounties & B2B Intelligence → 2: sponsori anuali & Arena Boosts → 3: Gala sold-out, bilete, PPV diaspora).
- Tasta `[0]` (ascunsă): **Safe Mode** — tot `/live` rulează din snapshot local, fără internet.

---

## 6. ARHITECTURĂ & STACK (se îngheață în primele 45 de minute)

- **Monorepo:** `apps/web` (Next.js App Router, TypeScript, Tailwind) · `packages/shared` (tipuri + scheme Zod + nume evenimente Realtime) · `workers/media` (Python: DSP + ffmpeg pentru Engine 1).
- **Date & realtime:** Supabase (Postgres + Realtime + Storage + RLS).
- **Deploy:** Vercel, URL public din ora 4. Fiecare commit pe `main` = deploy.
- **Tabele minime:** `artists` (cu `is_fictional`, `source`, `permission_basis`), `drops` (`multiplier` 1|3, `media_url`, `hook_meta`), `battles`, `sessions` (fingerprint, entropie), `attention_events`, `organic_ledger`, `boost_ledger`, `scout_positions`, `comments_pseudo` (fără autor), `engine_runs` (engine, input_hash, output_json, latency_ms, status, is_fallback), `bounties`, `bounty_submissions`, `rankings_snapshots`.
- **Evenimente Realtime:** `battle:update`, `ranking:update`, `drop:published`, `engine:progress`, `stage:key`, `gala:reveal`.
- **Observabilitate:** fiecare apel AI se loghează în `engine_runs` ⇒ pe `/live` putem arăta latența și modelul real (dovadă că nu e mock).
- **Secrets:** doar în variabile de mediu, niciodată în repo sau în client.

---

## 7. PROTOCOLUL SWARM & PLANUL DE 24 DE ORE

**5 pod-uri** (fiecare condus de un membru al echipei care rulează și revizuiește agenții):
1. **Data & NLP:** YouTube API + Engine 2 + Engine 5 + snapshot.
2. **Media & Vision:** Engine 1 (worker + randare UGC) + Engine 3 + Engine 7.
3. **Realtime, Voice & Integrity:** sync + Engine 4 + Engine 6 + ledgere + wallet.
4. **UI/UX:** `/` și `/live`, design system, motion.
5. **QA, Red-Team & Pitch:** teste pe telefoane reale, load test, failover, README, video de backup, repetiții.

| Ora build | Livrabil (gate — nu treci mai departe fără el) |
|---|---|
| 0:00–0:45 | Contract înghețat: schemă DB, `packages/shared`, evenimente Realtime, design tokens. Niciun pod nu scrie feature-uri înainte. |
| 0:45–4:00 | Schelet deployat pe Vercel cu URL public; QR → `/` → vot → `/live` se mișcă (fără AI încă). |
| 4:00–8:00 | **Vertical slice P0:** Engine 1 produce primul clip UGC real; Engine 2 etichetează comentarii reale; Proof-of-Attention + dual-ledger funcționale. |
| 8:00–12:00 | Toate P0 cap-coadă + snapshot + fallback. **Produsul e „judge-ready" pentru evaluatorii intermediari.** Pitch de 60 s la masă repetat. |
| 12:00–14:00 | P1 (Engine 3, 5, 4). **LINIA DE TĂIERE la 14:00.** |
| 14:00–17:00 | P2 (Engine 7) doar dacă P0+P1 sunt verzi. Polish UI. |
| 17:00–20:00 | Red-team: 100 sesiuni concurente, iOS Safari + Android, oprire internet (Safe Mode), fiecare engine cu API oprit. **Code freeze la 20:00** (doar bugfix). |
| 20:00–22:30 | Repetiții demo cronometrate (minim 5), video backup 90 s, README & credite AI. |
| 22:30–23:30 | **Predarea linkului la ~09:00 (ora 23 de build)** — cu o oră înainte de deadline-ul de 10:00. |

---

## 8. DEMO — 3:30 DIN MAXIMUM 4:00

| Timp | Ecran | Ce se întâmplă |
|---|---|---|
| 0:00–0:20 | `[1]` | Problema într-o frază (atenția fanilor e falsificată, artiștii nu știu cine sunt fanii reali, brandurile plătesc pentru boți) + QR pe ecran. |
| 0:20–1:00 | `[1]` + telefoane | Juriul intră în <2 s, vede un Drop 3x, Proof-of-Attention deblochează votul, duelul 1v1 se răstoarnă live, Voice AI comentează. |
| 1:00–1:50 | `[2]` | Engine 1: piesă → clip UGC 9:16 cu subtitrări, sub ochii lor (Jackpot). Engine 3: clip de Bounty verificat automat, cu dovada pe timestamp. |
| 1:50–2:45 | `[3]` | Artist real permis: comentarii românești etichetate de AI, 300k convingere vs. 1M rage-bait în €, Breakout Radar, Executive Brief într-un click. |
| 2:45–3:30 | `[4]` | Gala Reveal + dovada Dual-Ledger + cele 3 faze de monetizare + „suntem deschiși să construim asta împreună cu voi". |

**Pregătire pentru cele 3 minute de întrebări** — răspunsuri de 20 s, repetate:
- Cum oprești botii și fermele de vizualizări? (Proof-of-Attention + entropie + carantină + dual-ledger)
- De ce ar instala un fan aplicația? (dueluri, Scout Portfolio, perks reale, artiștii își trimit fanii)
- Ce e real și ce e mock? (arătăm `engine_runs`: model, latență, `is_fallback`)
- Drepturi și GDPR? (doar conținut permis, comentarii pseudonimizate, badge AI, fără deepfake)
- Cum faceți bani și cine plătește primul? (Faza 1: Brand Bounties + B2B Intelligence)
- Ce faceți în primele 90 de zile cu noi? (pilot pe un artist Global Records + un festival)

---

## 9. PACHETUL DE PREDARE (Art. 5.2, 5.5)

- URL public al prototipului (`/` și `/live`).
- Repo (privat ⇒ acces de citire pentru conturile juriului/organizatorului).
- **README:** problemă, soluție, arhitectură, cum rulezi local, **lista completă de librării open-source, dataset-uri, unelte AI și părțile generate/asistate de AI**, baza de permisiune pentru fiecare material terț, ce date sunt fictive.
- Video de backup de 90 s (pentru cazul în care pică proiectorul / rețeaua).
- 3–5 slide-uri (problemă, produs, tracțiune/flywheel, business, echipă & deschidere spre colaborare).

---

## 10. CE FACI ACUM (PRE-START, 11.12) — ZERO COD

Permis înainte de 10:00 pe 12.12: doar idei, schițe, cercetare (Art. 5.2). **Nu crea repo, nu scrie fișiere SQL/TS/Python, nu genera asset-uri ale aplicației.** Livrează în Markdown:

1. **Contractul de date și arhitectura (prosă + diagrame):** tabelele din §6 cu câmpuri și relații, evenimentele Realtime, fluxul motoare → suprafețe.
2. **Matricea modele & fallback:** per motor — model/API, cost estimat, buget de timp, forma JSON a output-ului (descrisă, nu cod), strategia de snapshot și fallback.
3. **Lista de verificat la check-in:** ce artiști Global Records / canale oficiale putem folosi; ce materiale audio/video ne dă organizatorul; dacă putem folosi numele partenerilor în UI; cum se predă linkul.
4. **Checklist-ul pentru minutele 0–60:** cine pornește ce agent, în ce ordine, cu ce gate.
5. **Scriptul demo-ului (text)** + răspunsurile la întrebări (§8).
6. **Lista de conturi și chei** de pregătit (Supabase, Vercel, Google Cloud / YouTube API, Gemini, Anthropic, TTS) — fără a le pune în documente.

---

## 11. DEFINITION OF DONE

- [ ] URL public live; QR → vot în <2 s pe iPhone și Android reale.
- [ ] `/` ↔ `/live` sincronizate vizibil instant; tastele `[1]`–`[4]` și `[0]` Safe Mode merg.
- [ ] Engine 1 produce un MP4 vertical UGC real dintr-un fișier permis.
- [ ] Engine 2 etichetează comentarii românești reale pseudonimizate.
- [ ] Proof-of-Attention blochează votul sub 50%; dual-ledger demonstrabil în DB.
- [ ] Fiecare motor din demo are fallback testat cu API oprit și cu internetul oprit.
- [ ] Zero nume / muzică / imagini ale unor persoane reale fără bază de permisiune; badge „Generat cu AI" peste tot unde e cazul.
- [ ] README cu credite open-source și AI.
- [ ] Demo repetat de minim 5 ori sub 3:30; video de backup gata.
- [ ] Link predat înainte de 09:00, duminică 13.12.
</pasted_content id="6e0e">

tu critică acest end goal și dacă nu trebuie să îl iei ca pe o Biblie, să te legi de el, să fie... Nu, noi, deci end goal este să luăm locul 1 pe scurt. Deci tu adaptează promptul și rescrie și perfecționează tot ca să batem cele 350 de echipe. Și vine cu un prompt mai bun și scoate ce nu e bun, adaugă ce e bun. Ne trebuie cât mai multe AI, trebuie să ai tot ce trebuie. Think outside of the box. This needs to be au au au

**Agentul** · 2026-12-11 15:07

> 🔧 `Write` · /Users/macbook/Library/Application Support/Claude/scratch-workspaces/406f8e35-a11b-4a5f-8d2f-9ed1a16327dc/8f1dafca-7561-404e-b62a-4d4763ec9ef3/scratch-2026-12-1

**Agentul** · 2026-12-11 15:07

> 🔧 `SendUserFile`

**Agentul** · 2026-12-11 15:07

Am rescris promptul ca v3: [FAIMA_MASTER_PROMPT_v3.md](FAIMA_MASTER_PROMPT_v3.md). L-am tratat ca pe o ciornă, nu ca pe o Biblie. Am păstrat ADN-ul ideii calificate și faptele din regulament așa cum le-ați verificat voi (eu nu le-am reverificat pe site). Am schimbat strategia.

## Critica la v2: ce era greșit

1. **Ținta „judge-ready la ora 12" e prea târzie.** Evaluatorii aleg finaliștii pe parcurs, iar ora 12 de build înseamnă 22:00. v3 are două praguri: prima versiune prezentabilă la 16:00 și a doua la 22:00. Masa voastră devine un stand de demo permanent, cu cineva de serviciu și un pitch de 60 de secunde scris cuvânt cu cuvânt.
2. **Jackpot-ul era doar un motor din șapte.** Organizatorii au spus clar că acolo vor cele mai multe idei. În v3, fabrica de clipuri UGC e inima produsului. Campionatul e motorul de distribuție, verificarea atenției e moneda, iar Gala e finalul de sezon. ADN-ul e același, doar ordinea în care îl spuneți e alta.
3. **„Attention Stock Exchange", „Clout Chips", „ego".** Mulți fani sunt minori, iar „bursă" plus „chips" sună a cazino. În v3 devin „Liga Scouților" și „Stele de Scout", adică un fantasy league. Am scos și fingerprinting-ul de device: e o problemă de GDPR și nu vă trebuie.
4. **Nu exista nicio cifră reală.** Impactul are 30% din notă, iar v2 avea doar proiecții. v3 introduce „Sezonul 0 — HACKSTAGE Cup": cei 1.100 de participanți din sală devin primii utilizatori. Pe scenă arătați cifre reale de tracțiune și costul real per clip, luat din loguri.
5. **Pericolul de clonă Opus Clip / CapCut nu era tratat.** Jurații vor întreba exact asta. v3 are răspunsul pregătit: pornim de la muzică (izolăm vocea, versuri sincronizate pe beat), alegem hook-ul după reacția fanilor reali și închidem bucla.
6. **Câteva lucruri tehnice ar fi picat.** Fără vocea izolată cu Demucs și fără faster-whisper, karaoke-ul pe cântec nu iese. Un worker pe laptop în spatele NAT-ului trebuie să tragă joburi singur, nu să aștepte cereri. Un URL de Vercel nu se încarcă fără internet, deci `/live` rulează pe scenă dintr-un build local. Realtime-ul trebuie agregat pe server: țintă 1.000 de telefoane, nu 100.
7. **Factorul uman lipsea.** Nu exista un plan de somn, deși prezentatorul are pe umeri 10% din notă și cele 3 minute de întrebări. Nu exista nici o împărțire pe 3, 4 sau 5 oameni.

## Ce am adăugat: mai mult AI, dar robust

- **1 agent + 11 unelte AI, pe niveluri:** T0 sunt obligatorii, T1 trebuie gata până la linia de tăiere de la miezul nopții, T2 sunt bonus. Fiecare unealtă are fallback, kill switch și log în `engine_runs`.
- **FAIMA Autopilot:** un agent Claude care cheamă celelalte unelte și lucrează toată noaptea. Pe scenă arătați jurnalul lui real de acțiuni. E cel mai puternic argument de originalitate pentru Dan Oros și Andrei Pitiș.
- **Unelte noi ieftine, cu impact mare:** subtitrări pentru diaspora (același clip în italiană), „Întreabă fanii" (răspunsuri cu citate) și Challenge Coach, care rulează în browser pe telefon.
- **Piesa unui jurat în demo.** De exemplu The Motans, dar doar dacă sunt în portofoliul Global Records și organizatorul confirmă la check-in. Nu sintetizați nicio voce sau față.
- **Butonul „Trimite pe TikTok" e dezactivat vizibil**, cu trimitere la Art. 9. Juriul vede că respectați regulile, deci e un punct în plus.
- **Demo-ul a fost refăcut.** Pornește direct cu clipul, nu cu „bună ziua", și fiecare moment e legat de un criteriu de notare. Fiecare moment are și un plan B, iar lista de întrebări și răspunsuri a ajuns la 12.

## Ce trebuie să completați voi

- **Provocarea aleasă la înscriere.**
- **Numărul de membri din echipă.**
- **Cele 8 întrebări de check-in** din §13.3. Cea mai importantă: puteți invita participanții din sală să folosească aplicația? Fără asta, avantajul cu cifrele reale dispare.

Pot să-l public și ca pagină pe care s-o împărțiți echipei. Pasul următor e să scriem în seara asta brief-urile pentru fiecare pod (§13, punctul 3). Sunt specificații, nu cod, deci sunt permise, și vă câștigă primele două ore de build.

If you want to keep this work, I can move this session to a folder you choose.

**Omul** · 2026-12-11 15:10

Ne-am înțeles greșit. End goal-ul tău nu este să-mi dai promptul pentru produs. End goal-ul tău este să-mi dai promptul să creeze ideea. Legat de la ideea pe care am trimis-o. și să faci o idee total nouă.

**Omul** · 2026-12-11 15:11

cu asta ne am inscris "We're turning Romanian pop culture into a 365-day championship powering Eastern Europe's biggest Annual Creators Gala (Best Streamer, TikToker, YouTuber, Artist). Our app fuses a live Attention Stock Exchange with a verified-only vertical feed for every Romanian's phone. External views count 1x; native exclusive drops earn 3x. Ego and 24h 1v1 Clout Battles push celebrities to send millions of fans to download the app free. Every scroll fuels the leaderboard, ending in a sold-out Arena Gala monetized via tickets, diaspora PPV, year-long sponsors, final-48h boosts, and B2B data"

**Omul** · 2026-12-11 15:11

Să fie bazat pe regulament, să fie AI, nu să fie doar o aplicație pur și simplu ca oricare alta.

**Omul** · 2026-12-11 15:12

Clipuri generate de AI, astea sunt chestii basic. End goal-ul tău, ai înțeles care este, să-mi dai un prompt cu ce le-am trimis noi și să creeze o idee nouă din treaba asta.

**Agentul** · 2026-12-11 15:14

> 🔧 `Write` · /Users/macbook/Library/Application Support/Claude/scratch-workspaces/406f8e35-a11b-4a5f-8d2f-9ed1a16327dc/8f1dafca-7561-404e-b62a-4d4763ec9ef3/scratch-2026-12-1

**Agentul** · 2026-12-11 15:14

> 🔧 `SendUserFile`

**Agentul** · 2026-12-11 15:14

Am înțeles: nu vreți promptul pentru produs, ci un prompt care pornește de la ideea cu care v-ați înscris și scoate o idee nouă. L-am scris: [FAIMA_IDEATION_PROMPT.md](FAIMA_IDEATION_PROMPT.md).

**Cum lucrează promptul:**
- **Pornește de la textul vostru de înscriere, citat exact.** Îl desface în bucățile de bază și caută ce e adevărat dedesubt. Nu-l lustruiește și nu-l repetă, ci construiește peste el ceva nou. Ideea nouă trebuie totuși să poată fi explicată ca o evoluție a celei înscrise.
- **Toate regulile din regulament sunt condiții de eliminare:** drepturi, voce și imagine doar pentru artiștii Global Records, AI Act, GDPR, 24h, 11 finaliști aleși pe parcurs, demo de 4 minute, Wi-Fi negarantat.
- **Respinge automat ideile banale:** generator de clipuri AI, chatbot pentru fani, avatar AI al artistului, dashboard de sentiment, generator de piese, „încă o aplicație de fani". Le-am pus pe toate ca bară de jos.
- **Are 10 teste** pe care ideea trebuie să le treacă. Cele mai importante:
  - *Testul AI-native:* dacă scoți AI-ul și produsul încă există, ideea e respinsă.
  - *Testul 2025:* ce face ideea care era imposibil acum 3 ani.
  - *Testul celor 350:* dacă peste 5 echipe ar face ceva asemănător, schimbă unghiul.
  - *Testul de 15 secunde:* momentul din demo pe care un jurat îl povestește seara acasă.
  - *Testul sălii:* juriul participă la demo, nu doar se uită.
- **Procesul are 6 faze:**
  1. Desface ideea înscrisă în bucăți de bază.
  2. Generează 30 de idei pe 10 unghiuri, de exemplu inversiune, sala ca scenă, AI ca personaj, lumea fizică sau „absurdul plauzibil”.
  3. Filtrează ideile.
  4. Dă note pentru fiecare criteriu, privind prin rolul fiecărui jurat.
  5. Atacă top 3 ca să le găsească punctele slabe.
  6. Alege o idee câștigătoare și două de rezervă.
- **La final livrează 14 lucruri.** Printre ele: o propoziție de prezentare, momentul-wow descris cadru cu cadru, mecanismul AI concret, demo-ul de 3:30, ce se construiește real în 24h, banii, conformitatea, pilotul de 90 de zile și nota simulată.

**Înainte să-l folosiți:**
- **Completați provocarea aleasă și numărul de membri.** Sunt marcate `[COMPLETEAZĂ]`.
- **Întrebați la check-in cât de mult aveți voie să schimbați ideea** față de cea înscrisă. Regula „o echipă, o provocare, o idee” poate să vă lege. Promptul cere oricum ca ideea nouă să rămână în aceeași provocare, ca să fie apărabilă.
- **Rulați-l pe un model de raționament puternic, de 2–3 ori**, și comparați ideile câștigătoare. Dacă vreți, îl pot rula eu acum și vă dau ideea câștigătoare.

