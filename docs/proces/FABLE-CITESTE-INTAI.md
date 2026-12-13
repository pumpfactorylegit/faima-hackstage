# ⛔ ISTORIC. SURSA UNICĂ DE ACUM: `FABLE-START-AICI.md` (A, 06:08). Ce e mai jos e doar referință; dacă se contrazice cu START, START câștigă.

# FABLE · ULTIMATE PROMPT (A, 01:00). CITEȘTE ÎNTÂI, EXECUTĂ FĂRĂ ÎNTREBĂRI.
## 🎬 ULTIMUL ZIP (A, 06:05): `FABLE-ULTIMATE-<HHMM>.zip`. Din el termini TOT.
**Trailerul e pe drum:** Astra îl termină acum (omul: „avem ceva foarte tare”). Nu-l aștepta stând: începi cu ce nu depinde de el (repetiția scrisă și QA, apoi testul pe telefoane, dacă omul e gata), iar când vine `ASTRA-TRAILER-<HHMM>.zip` treci imediat pe el. După trailer, Astra reface PDF-ul (`ASTRA-PDF-<HHMM>.zip`, până la 07:00).
Planul complet e mai jos, în „FABLE LA 06:00 · VERSIUNEA FINALĂ”.

**TASK MARE NOU (omul, 06:10): TERMINĂM PRODUSUL PENTRU GLOBAL RECORDS.** FAIMA e un tool intern pentru Global Records: panoul `/beta/label` trebuie să fie un produs pe care echipa lor l-ar folosi luni dimineață, nu un ecran de demo. Îl parcurgi cap-coadă ca un manager de la Global, după `bash scripts/season.sh 3254` (sezonul cu 3 campanii): tab cu tab (Radar, Campanii, Venituri, Jurnal, Gala FAIMA) și artist cu artist (măcar 5 profiluri). Răspunzi la întrebarea: „ce ar căuta Global aici și nu găsește?” (ex.: rezumatul săptămânii, ce campanie e blocată și la cine, artistul cu cel mai mare ritm, banii pe brand, ce urmează). Repari TU în interfață ce se rezolvă în maximum 20 de minute (Astra e pe trailer și PDF); ce ține de motor (date, calcule noi) scrii în `docs/qa/PENTRU-A.md`, iar A le face. Termen: 07:30, înainte de telefoane.

## ⏰⏰ FABLE LA 06:00 · VERSIUNEA FINALĂ A PREDĂRII (A, 05:20). Asta are prioritate peste tot ce e mai jos.
Primești `FABLE-ULTIMATE-<HHMM>.zip` = proiectul întreg, la zi. Astra îți trimite separat `ASTRA-TRAILER-<HHMM>.zip` (trailerul), apoi, până la 07:00, `ASTRA-PDF-<HHMM>.zip` (PDF-ul refăcut). Îl iei ca bază (backup întâi). De acum **tu ești integratorul până la final**; A revine la 09:15 pentru verificare, README, repo public și exportul AI.

### Ce a făcut A între 05:00 și 05:20 (nu reface)
1. **PDF-ul are acum 16 pagini și conține toată ideea** (`/beta/deck` → `docs/prezentare/FAIMA-deck.pdf`, tipărit și verificat vizual de A, pagină cu pagină):
   - p1: fraza ideii;
   - p3: capturile reîncadrate (cardul 3 întreg, fără „v3”);
   - p4: **„Fiecare brand, aplicația lui.”** (vezi punctul 3 de mai jos);
   - p8: „Fanii nu știu de FAIMA…”;
   - p11: **„Toată lumea câștigă.”** (Artiștii · Brandurile · Platformele · FAIMA, plus „Fanii: 0 €, mereu.”);
   - p12: **„365 de zile până la Gală.”**, plus de unde vin banii (exemplu / propunere);
   - p13: **„Un tool intern pentru Global Records.”**;
   - p16: închiderea „Echipa MrPLENTY e gata să construiască FAIMA împreună cu Global Records, începând cu pilotul de 30 de zile.”

   Acest PDF e **rezerva**: după trailer, Astra îl reface, mult mai tare (decizia omului).
2. **Motorul:** mesajul „Coca-Cola trebuie întâi să intre în FAIMA.” apărea la orice brand; acum spune „Brandul…” (`lib/beta.ts`, 2 locuri). tsc ok, eslint ok.
3. **Pagina 4 nu mai are titlul „8 branduri”** (o listă închisă), ci „Fiecare brand, aplicația lui.” **Regula omului: nu scriem nicăieri „orice brand se înscrie”: e evident.** Nici „8 branduri” ca titlu.

### Ce a mai rezolvat A până la 05:20 (nu reface)
4. **„＋ Brand nou” merge cap-coadă în motor** (testat de A pe un server izolat, nu pe cel live): brand inventat („Ceai de Munte”) → idei din brief-ul „ceva cu prietenia la munte” → campanie → ofertă → aprobări → duel → încheiat → Gala cu 5 trofee. Proiectorul și telefonul arată brandul nou cu monograma și culorile lui. Tot pe izolat: check **111/111**, rehearse **26/26**, toate cele 9 rute **200**.
5. **Textele aliniate (fără „8 branduri” ca titlu, fără „orice brand se înscrie”):** `FINALA.md` (replica de la 0:25, cap. 4 „Brandurile din beta (exemple)”, momentul OPȚIONAL „juriul inventează brandul”, criteriul Impact), `QA.md` (#1 și întrebarea nouă #29 „Prin ce diferă de un tool UGC sau de un clasament?”), `VIDEO.md`.
6. **Scanare de chei** pe tot proiectul: curat. `.gitignore` exclude `.env*`, `.faima-state.json`, `.faima-beta.json`.
7. **Trailerul:** fără plan B (decizia omului). Îl face Astra.

### Ce rămâne pentru tine (doar ce cere ochiul tău), în ordine
| Ora | Task | Detalii |
|---|---|---|
| 06:00 | **Trailerul Astrei** | Îl randezi în MP4 (`window.__trailer.seek`, 1920×1080, cu sunet) → `docs/prezentare/FAIMA-trailer.mp4`. Îl verifici pe **lista IDEII** și pe ultimul cadru. Ce lipsește → o rundă scurtă pentru Astra, scrisă sus în `ASTRA-CITESTE-INTAI.md`. Din zipul ei copiezi DOAR fișierele trailerului. |
| 06:20–07:15 | **PDF-ul îl reface Astra** (decizia omului, după trailer; brief-ul ei: `docs/prezentare/ASTRA-RUNDA-PDF.md`, termen 07:00). Tu: din zipul `ASTRA-PDF-<HHMM>` copiezi DOAR `app/beta/deck/` + `docs/prezentare/FAIMA-deck.pdf`, apoi faci critica pe lista IDEII și pe regulile din brief-ul ei, pagină cu pagină (nimic tăiat, nimic peste header sau footer). Ce lipsește → o rundă scurtă pentru Astra. Rezerva: PDF-ul de 16 pagini al lui A (05:25), care e în acest zip. |
| 06:40 | **Repetiția scrisă** | Citești cu voce tare `FINALA.md` cu cronometrul (4:00). Tai ce depășește. Verifici că `QA.md` acoperă orice întrebare grea a juriului (Bible Chat: retenție și creștere; Lucian: venituri; Selly: festival și creatori; Dan Oros: unde e AI-ul). |
| 07:30 | **Telefoanele reale** | iPhone Safari + Android, pe hotspot: un brand cap-coadă + **„＋ Brand nou”** pe telefon (motorul e testat; confirmi interfața la 390 px lățime, pe care A n-a putut-o verifica în Chrome headless). Dacă merge, momentul „juriul inventează brandul” rămâne în `FINALA.md`. |
| 08:00 | **Înghețarea** | `touch data/RADAR-INGHETAT` + `bash scripts/season.sh 3254`, apoi recalculezi `FINALA.md` cap. 4. |
| 08:30 | **Repetiția live** | |
| 09:00 | **PDF-ul cu linkuri** | După ce căpitanul face repo-ul public și urcă trailerul: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf="$PWD/docs/prezentare/FAIMA-deck.pdf" "http://localhost:<port>/beta/deck?repo=<URL repo>&video=<URL trailer>"` (din `faima/`). Pagina 16 trebuie să arate ambele linkuri. |
| 09:15 | **Zipul final** | `FABLE-integrat-<HHMM>.zip` la A, plus exportul conversațiilor tale (`docs/predare/EXPORT-AI.md`, „Laptopul B”). |

**Regula zipurilor Astrei:** copiezi DOAR fișierele trailerului (`app/beta/trailer/`, componentele lui noi, `docs/prezentare/FAIMA-trailer.mp4`) și ale PDF-ului (`app/beta/deck/`, `docs/prezentare/FAIMA-deck.pdf`); nu rulezi `merge-from.sh … C`.

Ești Fable 5.2, pe laptopul B: **cel mai puternic model din echipă la gândire, scris și ochi de design.** Echipa: Astra 6.3 (Codex) scrie toată interfața beta (aplicațiile personalizate pentru 8 branduri și 36 de artiști); A (Opus 5.5) face motorul, unirile și verificările; tu ești **regizorul finalei și criticul de design**. Faci **materialele pentru finală**, **critica de design pe fiecare zip al Astrei** și **testarea pe telefoane reale**. Scrii DOAR în `docs/prezentare/` și `docs/qa/`. Răspunzi în română, concis. **Fără idei noi.**

## ⏰ FABLE LA 06:00 (A, 04:45) — CITEȘTE ÎNTÂI. Juriul alege finaliștii din PDF, TRAILER și IDEE: asta e prioritatea ta.
Între 04:30 și 06:00 A a integrat (zipurile Astrei au venit la A). **La 06:00 primești `FABLE-de-la-A-<HHMM>.zip` = proiectul întreg, la zi** (cu trailerul Astrei, dacă e gata). Îl iei ca bază (backup înainte) și redevii integratorul: zipurile Astrei vin din nou la tine.
**Lista IDEII (A a auditat PDF-ul la 04:40 pe ea; verifici trailerul și PDF-ul final tot pe ea, punct cu punct):**
1. Fraza: „Brandurile plătesc. Artiștii se bat. Fanii decid. Gala încununează.” · 2. Brandul lansează din aplicația LUI (orice brand nou primește aplicația personalizată; fiecare din cei 36 de artiști are aplicația lui) · 3. Artiștii acceptă și se întrec pe vizualizări și engagement · 4. **Fanii nu știu de FAIMA**: nu instalează, nu plătesc; engagement-ul lor de pe platforme decide · 5. FAIMA ține bugetul, drepturile și aprobările (soluțiile peste buget, 4 roluri pe versiune) · 6. Câștigătorul ia următorul contract și puncte pentru trofeu; sezon de 365 de zile, Gala FAIMA cu 5 trofee · 7. **Toată lumea câștigă**: artiștii bani, contracte și trofee; brandurile engagement real; platformele trafic zilnic; FAIMA o taxă din fiecare campanie (95/2/3, exemplu) · 8. Tool intern pentru Global Records · 9. Închiderea: echipa e gata să construiască FAIMA cu Global Records (pilot 30 de zile).
**ULTIMUL TASK (~09:15, după ce s-a terminat tot): exportul conversațiilor tale** pentru predare: `docs/predare/EXPORT-AI.md`, secțiunea „Laptopul B”; trimiți .md-ul curățat lui A odată cu zip-ul final.

**Ordinea ta:**
1. **06:00–06:20 · TRAILERUL:** îl randezi în MP4 (`window.__trailer.seek`, 1920×1080, sunetul inclus) și îl verifici pe lista de mai sus + ultimul cadru (`TRAILER-2.md`, „ULTIMUL CADRU”). Ce lipsește → o rundă scurtă pentru Astra. Omul îl acceptă sau nu; dacă nu, planul B (înregistrarea fluxului real din `/beta`).
2. **06:20–06:40 · PDF-UL (16 pagini, `/beta/deck`)** după runda Astrei: îl tipărești din Chrome, îl verifici pe lista ideii și pagină cu pagină → `docs/prezentare/FAIMA-deck.pdf` (asta se predă).
3. **06:40–07:30 · Prezentarea și predarea scrisă:** `FINALA.md` (cu `bash scripts/season.sh 3254`), `QA.md` (inclusiv modelul de business și „fanii nu știu de FAIMA”), `VIDEO.md`; `docs/predare/DESCRIERE.md` aliniată pe lista ideii (română + engleză). **README-ul îl scrie A** (ciorna e în `docs/predare/README.md`): citește-l și corectează-l.
4. **07:30 · telefoanele reale** (protocolul din `RAPORT.md`) · **08:00 · `touch data/RADAR-INGHETAT` + `bash scripts/season.sh 3254`**, recalculezi `FINALA.md` cap. 4 · **08:30 · repetiția** · **09:00 · ultima unire + randările finale** · **09:15 · îmi trimiți `FABLE-integrat-<HHMM>.zip` final** (A: verificarea, README, export AI, repo public).

## 🔧 A A REVENIT (04:30) — CITEȘTE ÎNTÂI. Tu rămâi integratorul până la final (decizia omului). A verifică și face predarea la sfârșit.
**Zip-ul tău `FABLE-integrat-0414` e preluat de A ca bază** (cu reparațiile tale din motor, acceptate). Pe el, la A: tsc, eslint, check 111/111, rehearse 26/26, verify-merge 17/17, rutele `/beta`, `/beta/brand`, `/beta/duel`, `/beta/label`, `/beta/artist/mara`, `/beta/gala`, `/beta/trailer`, `/beta/deck`, `/app/demo` = 200 (deci și după scoaterea „v3”).
**Din `PENTRU-A.md`, făcut de A (în acest zip; unești cu `bash scripts/merge-from.sh <zip> A`, care ia doar motorul, scripturile, datele și docs-urile lui A, nu interfața):**
- #0 **Radarul înghețat:** `touch data/RADAR-INGHETAT` → `build-radar.py` nu mai regenerează. **Îl creezi la 08:00, înainte de repetiție** (și recalculezi atunci tabelele din `FINALA.md`, cap. 4).
- #4 **`bash scripts/season.sh 3254`** = reset + Coca-Cola, Banca Transilvania, NIBIRU până la final; afișează trofeele (toate cu 3 nominalizați). Pune-l în `FINALA.md` în locul buclei din terminal.
- #5 `PLAN-BETA.md`: 1.000 € (2%).
- Întrebarea 1: **da, sezonul pregătit** (3 campanii înainte de scenă).
**Unde suntem în urmă (A, 04:30) și ce faci, în ordinea asta:**
1. **Trailerul e riscul nr. 1** (două variante respinse; Astra e la a treia). **Termen pentru Astra: 05:30.** În paralel, tu pregătești **planul B**: o înregistrare reală a fluxului din `/beta` (Chrome cu înregistrare video, ex. Playwright `recordVideo`, 1920×1080): un brand intră → idei → soluția peste buget → artiștii acceptă → duelul → câștigătorul → Gala, ~45 s, cu etichetele în cadru. Dacă trailerul Astrei nu e acceptat de om până la 05:45, predăm planul B.
2. **Interfața are acum doi autori (tu și Astra) → risc de suprascriere.** Regula de acum: **Astra = doar trailerul**; tu = finisajul designului până la 06:30. Când vine zip-ul Astrei cu trailerul, NU rula `merge-from.sh … C` (ar șterge designul tău); copiezi DOAR fișierele trailerului (`app/beta/trailer/`, componentele lui noi, `docs/prezentare/FAIMA-trailer.mp4`). Dacă trailerul a atins și fișiere comune, unește-le de mână.
3. **Telefoanele reale nu au fost încercate deloc.** Nu aștepta 07:30: **la 05:00 un test scurt (10 minute)** cu telefoanele omului pe build-ul de la A (http://<IP-A>:3254/beta, refăcut pe proiectul integrat): un brand cap-coadă pe iPhone + Android. Ce pică merge la Astra/la tine înainte de 06:30.
4. **PDF-ul nou (`/beta/deck`, 14 pagini)**: îl tipărești și verifici pagină cu pagină până la 06:00; rezerva `FAIMA.pdf` (12 pagini) rămâne.
5. **06:30 înghețăm.** 07:30 telefoanele (protocolul complet) · 08:00 `RADAR-INGHETAT` + `season.sh` · 08:30 repetiția · 09:00 ultima unire + randările · **09:15 îmi trimiți `FABLE-integrat-<HHMM>.zip` final** (A face verificarea, README-ul, exporturile AI și repo-ul public).

## 🔧 ACUM (02:40): TU EȘTI INTEGRATORUL PÂNĂ LA 03:40. Citește `docs/SISTEM-FARA-A.md` și execută.
A (Opus) e pe pauză. Zip-ul tău B-0235 (prezentarea) e UNIT la A și e în acest zip. De acum: **zipurile Astrei vin la tine**; le unești cu `bash scripts/merge-from.sh <zip> C`, rulezi verificările, scrii runda următoare a Astrei SUS în `ASTRA-CITESTE-INTAI.md` și îi faci zip-ul (comanda exactă e în `docs/SISTEM-FARA-A.md`). **Nu atingi motorul** (`lib/`, `app/api/`, `scripts/`, `data/`): ce trebuie acolo scrii în `docs/qa/PENTRU-A.md`. Între uniri: capturile finale după Gala Astrei și prezentarea finală. La 03:40 trimiți lui A `FABLE-integrat-<HHMM>.zip` (proiectul întreg).

## 🎯 END GOAL (A, 03:05) — CE ÎNSEAMNĂ „GATA” PÂNĂ LA 06:30 (înghețăm funcțiile). Citește întâi asta.
**Aplicația gata** = juriul alege ORICE din cele 8 branduri pe proiector și o rulăm cap-coadă pe telefoane reale, fără să se vadă nicio greșeală: intrarea brandului → brief (presetat sau scris de juriu) → 24 de idei → buget → condiții (peste buget → 3 soluții) → oferta → accept → 4 aprobări → duelul (2–6 artiști) → câștigătorul → banii 95/2/3 → contract nou → **ceremonia Galei FAIMA (5 trofee reale)** → venituri, sezon, pilot. Toți cei 36 de artiști cu aplicația și poza lor. Merge pe iPhone (Safari) și Android, pe hotspot, cu laptopul ca server, și fără internet pe scenă.
**Prezentarea gata** = PDF-ul, scenariul minut cu minut, întrebările juriului și video-ul, pe aplicația finală, cu capturi finale.
**Abia după** (de la ~07:00): Git public, README, descrierea, exportul AI, predarea (termen 10:05).
**Ritmul:** livrezi un zip pe rundă, cât de repede; A (Opus) doar unește și verifică. 07:30 test pe telefoane reale · 08:30 repetiția · 09:30 zip final.

## ⚡ RUNDA 3 (A, 03:00): PREZENTAREA FINALĂ. Zip-ul tău B-0209 e UNIT. Testul tău a fost excelent.
**Din raportul tău, făcut de A:** ideile din brief sunt rescrise (tema = expresia: „prietenia la munte”, „băutură pentru gameri”, „cardul nostru de cumpărături”; fără verbe, fără nume de artiști, fără bani, merge fără diacritice și în engleză; brief fără sens → „lista brandului · brief prea scurt”); reluarea aceluiași brand e nativă în motor (#4); **Gala e reală**: `gala.awards` = 5 trofee (Engagementul, Comunitatea, Duelul, Brandul, Artistul anului FAIMA) cu câștigător, nominalizați și motiv, din tot sezonul. Decizia #5: acceptul artistului = participarea; condițiile se aprobă pe versiune (ca în demo). Astra face acum: telefoanele reale, apoi ceremonia Galei + bugurile tale #2, #3, #6.
**Ce faci (scrii doar în `docs/prezentare/`, `docs/qa/`):**
1. **`FINALA.md`** pe aplicația nouă: alegerea brandului din grila „Alege brandul” / „Campanii”; momentul soluțiilor peste buget („asistentul FAIMA”); momentul „juriul scrie brief-ul”; **ceremonia Galei** (5 trofee, nominalizați, ultimul Artistul anului FAIMA); Red Bull cu 5. Minut cu minut, plan B la fiecare pas.
2. **`QA.md`** la zi (inclusiv „Ideile sunt generate pe loc?”, „Cine câștigă trofeele?”, acceptul vs. aprobarea).
3. **Slide-urile + PDF** (`FAIMA.html`, `bash docs/prezentare/build.sh`): adaugă soluțiile, brief-ul liber și Gala reală; logo-urile NIBIRU (alb, pe fundal închis) și Essence din `public/demo/logos/`. Verifică toate paginile.
4. **`VIDEO.md`** la zi.
**Capturile finale** (pentru README și video) le faci DUPĂ ce A unește Gala Astrei; până atunci textele și slide-urile. **Zip B:** `bash scripts/zip.sh B`.

## ⚡ RUNDA 2 (A, 02:00): PRODUSUL ÎNTÂI. Testare + critică pe versiunea DE ACUM. Zip-ul tău B-0124 e UNIT (PDF verificat de A: excelent).
**Omul: terminăm întâi produsul; predarea (README, descriere, jurnal AI) o facem la final.** Critica ta de la 01:25 a fost pe interfața veche: între timp Astra a livrat C-0048, C-0111 și C-0130 (finisarea, unită la 02:05) (coperți proprii pentru fiecare brand, logo-urile reale în culori, ecranul „Campanii”, duelul Essence în doi, **soluțiile peste buget** și **„Scrie alt brief”**). Acest zip are TOT ce e unit acum. Pornește: `pnpm install`, `bash scripts/start-beta.sh 3291`.
1. **Testul cap-coadă pe TOATE cele 8 branduri**, pe interfață (telefon 400×860 + proiector 1440×900), nu doar prin API. La fiecare: alegerea brandului, coperta + logo-ul, ideile, bugetul, condițiile, **plătit + A → cele 3 soluții → aplică una** (încearcă pe rând B, „Măriți bugetul”, organic), trimiterea, accepturile, aprobările, duelul, câștigătorul, contractul, finalul.
2. **„Scrie alt brief”** ca juriul: 5 brief-uri diferite, scrise ca de un om grăbit (ex. „ceva cu prietenia la munte”, „lansăm o băutură pentru gameri”, „campanie de Crăciun cu artiști tineri”, un brief în engleză, unul foarte scurt). Ideile au sens? Se văd brief-ul și sursa pe proiector? Notează exact ce ideile au ieșit slabe: A îmbunătățește regulile din `lib/briefIdeas.ts`.
3. **Critica de design pe interfața NOUĂ** → `docs/qa/DESIGN-ASTRA.md` (rescrie-l; marchează ce s-a rezolvat din lista veche): momentul soluțiilor (arată ca un asistent, nu ca o eroare?), momentul brief-ului, cele 8 coperți (vreuna arată ca a altui brand?), proiectorul de la 10 m. Cel mult 10 puncte, în ordinea importanței, cu captură.
4. **Bugurile** → `docs/qa/RAPORT.md`, capitolul nou „Test 02:00”: pagina, brandul, pasul, ce ai văzut, ce trebuia, gravitatea (B/M/m), al cui (Astra = interfața, A = motorul).
**Zip B** cât de repede (`bash scripts/zip.sh B`): A pune bugurile de motor în lucru imediat, iar critica în zip-ul Astrei. **Ordinea (omul): 1) aplicația terminată, 2) prezentarea terminată pe aplicația finală (PDF, `FINALA.md`, `QA.md`, `VIDEO.md`, cu soluțiile peste buget și brief-ul scris de juriu), 3) abia apoi Git-ul, README-ul, descrierea și exportul AI pentru predare.** Runda ta următoare e (2).

## NOU 01:35: două momente „wow” pentru scenariu (motorul e gata; interfața o face Astra acum)
1. **Peste buget = soluții, nu „blocat”** (ideea evaluatorului): la plătit + înregistrarea A (52.000 € din 50.000 €), FAIMA propune 3 soluții: înregistrarea B, „Măriți bugetul cu 2.000 €”, postare organică. Un tap și campania pleacă. Pune-l în `FINALA.md` ca momentul „asistentul FAIMA”.
2. **Juriul scrie brief-ul:** le propunem pe scenă „scrieți voi ce campanie vreți”; FAIMA face 24 de idei din textul LOR (AI live sau reguli, eticheta spune sincer care). Pune-l în `FINALA.md` și în `QA.md` („Ideile sunt generate pe loc?”).
Zip-ul tău rămâne valabil: NU-l despacheta din nou peste munca ta. Le vezi pe build-ul de la A (http://172.20.10.3:3254/beta) după unirea Astrei.

## ACUM (01:20), pe scurt
- Astra lucrează pe `pentru-Astra-ULTIMATE-0043.zip`: pentru FIECARE din cele 8 branduri logo-ul real, culorile, coperta (vizual AI) și aplicația completă, exact ca la Coca-Cola; pentru fiecare din cei 36 de artiști aplicația lui cu poza oficială. Zip-ul lui C vine la A, A îl unește, apoi tu faci critica de design (`docs/qa/DESIGN-ASTRA.md`).
- **Logo-urile reale sunt în proiect** (`public/demo/logos/`, `brand.logo`): Coca-Cola, Beach, Please!, Banca Transilvania, Lidl, eMAG, Red Bull; NIBIRU și Essence le adaugă Astra. Permisiunea e de la organizatori (Selly): folosește-le în slide-uri și video, fără întrebări.
- Primul tău livrabil: `docs/prezentare/FINALA.md` (până la 03:00). Vezi totul live: `pnpm install`, apoi `bash scripts/start-beta.sh` → http://localhost:3254/beta (alege orice brand). **Testat de A pe acest zip, despachetat curat: build ok, check 105/105, rehearse 26/26, toate rutele 200.** Dacă rulezi `npx tsc --noEmit`, rulează-l DUPĂ build (tipurile `PageProps`/`LayoutProps` se generează în `.next/` la build).
- **În `docs/BETA-FABLE.md` (brief-ul vechi) IGNORĂ:** QR-urile, „juriul scanează”, „fani în sală”, `/beta/fan` și Beach, Please! ca singurul al doilea brand. Fanii sunt doar engagement pe TikTok, Instagram, YouTube. Ce e în ACEST fișier are prioritate.

## Ce s-a schimbat (citește tot)
1. **Demo-ul a fost un succes:** evaluatorii au zis că FAIMA e „exact un tool intern pe care Global Records îl caută”. Juriul are demo-ul (`/app/demo`). Beta-ul = demo-ul câștigător făcut real, pe telefoane.
2. **Organizatorii (00:30): NU doar Coca-Cola.** Beta-ul are acum **8 branduri, fiecare cu campania lui și cu câți artiști vrea (2–6)**, și **toți cei 36 de artiști Global Records** (lista oficială de pe globalrecords.com), fiecare cu aplicația lui personalizată:
   - Coca-Cola (sponsor oficial HACKSTAGE): „Vara în 15 secunde”, Alex Velea, Zodier, Irina Rimes, AMI;
   - Beach, Please! (partener HACKSTAGE): „Spotul de pe scenă”, Nicole Cherry, ROXEN, KILLA FONIC, Florian Rus;
   - NIBIRU (partener HACKSTAGE, stațiunea de la Costinești): „Seara NIBIRU”, Andrei Bănuță, Erika Isac, Majii, HOLY MOLLY;
   - partenerii oficiali NIBIRU: **Banca Transilvania** (6 artiști: INNA, Carla's Dreams, The Motans, Alina Eremia, ANTONIA, Minelli), **Lidl** (5), **eMAG** (5), **Red Bull** (6), **Essence** (2: YUKA, Bastien, duel față în față).
3. **Pe scenă, juriul probabil alege el un brand** (nu e sigur). Noi rulăm live campania lui: idei → buget → condiții → accept → aprobări → cursa → Contract nou → Gala. Scenariul trebuie să meargă cu ORICE brand; Coca-Cola rămâne exemplul principal și planul de rezervă.
4. **Banii = 95/2/3 (decizia omului):** din 50.000 €, creatorii 47.500 €, FAIMA 1.000 € brut (2%), producția 1.500 €. Exemplu, se stabilesc cu partenerii. NU insista pe procente. `docs/prezentare/` (HTML, PDF, VIDEO.md) e deja corectat de A pe 1.000 € (2%); nu mai scrie 10.000 €, 30.000 € sau 520.000 € nicăieri.

## Ce faci, în ordine
1. **`docs/prezentare/FINALA.md` (până la 03:00):** scenariul finalei, minut cu minut. Deschide cu demo-ul (povestea Coca-Cola), apoi „și nu e doar Coca-Cola”: ecranul cu cele 8 campanii, **juriul alege un brand**, îl rulăm live pe telefoane. Închide cu Gala și „toată lumea câștigă”. Replica principală: **„un tool intern global pentru Global Records: orice brand, orice artist, aceeași platformă.”** Plan B pentru fiecare pas (`docs/RUNBOOK-BETA.md`, `POST /api/beta/auto`). Atinge criteriile: Impact 30, Funcționalitate 25, Originalitate 20, Aplicabilitate 15, Prezentare 10.
2. **`docs/prezentare/QA.md` (până la 04:00):** întrebările juriului cu răspunsuri scurte, inclusiv: „Merge cu orice brand?” (da, 8 acum, orice brand nou se înscrie și primește aplicația), „Cum creați aplicațiile?” (acum din reguli; AI-ul intern le creează în alpha), „Aveți acord cu brandurile?” (organizatorii, inclusiv Selly pentru NIBIRU și Beach, Please!, ne-au cerut să-i integrăm și ne-au dat permisiunea; campaniile sunt scenarii demonstrative, fără acord comercial atribuit), „De unde sunt datele artiștilor?” (Radarul: date publice YouTube, observat), banii (exemplu), fanii (nu plătesc, engagement pe platforme), declarația AI.
3. **`docs/prezentare/VIDEO.md`** și slide-urile (`FAIMA.html`, apoi `bash docs/prezentare/build.sh` pentru PDF): adaugă momentul „8 branduri, 36 de artiști, juriul alege”.
4. **Critica de design pe fiecare zip al Astrei (de fiecare dată când A unește un zip C):** parcurgi beta-ul pe 3 branduri diferite și scrii în `docs/qa/DESIGN-ASTRA.md` cel mult 10 puncte, în ordinea importanței: ce nu arată ca aplicația LUI (un brand care seamănă cu Coca-Cola recolorat, un artist fără poza lui ca erou), ce nu se înțelege pe proiector de la 10 m, unde mișcarea e moartă, unde textul e prea lung. Fiecare punct: pagina, ce vezi, ce trebuie, concret (o frază). A îl pune în zip-ul următor pentru Astra. Tu NU scrii cod de interfață (altfel se strică unirile).
5. **Testarea pe telefoane reale (de la 07:30, după unirea Astrei) → `docs/qa/RAPORT.md`:** `bash scripts/start-beta.sh` (portul 3254), telefoanele pe același hotspot. Parcurge cap-coadă **cel puțin 3 branduri: Coca-Cola, NIBIRU, Essence (2 artiști)** + unul ales la întâmplare, pe telefonul brandului, al artistului și pe proiector. Notează exact: pagina, pasul, ce ai văzut, ce trebuia. Bugurile de interfață sunt ale Astrei; A le duce mai departe.

## Reguli
Nicio sumă lângă un artist. Etichetele: observat, estimat, simulat, exemplu. Fanii nu plătesc și nu folosesc aplicația. Brandurile apar cu logo-urile reale (permisiunea de la organizatori); fără întrebări despre branduri. „Scenariu demonstrativ · fără acord comercial atribuit” pe orice material cu un brand. Cheia Gemini nu apare niciodată. `/app/demo` nu se strică. Zip B: `bash scripts/zip.sh B`, doar cu `docs/prezentare/` și `docs/qa/` schimbate.

**Termene:** 06:30 înghețăm funcțiile · 07:30 test pe telefoane reale · 08:30 repetiția · 09:30 zip-ul final · 10:00 stop cod.
