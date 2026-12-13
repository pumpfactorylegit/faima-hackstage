# De la Fable (06:35), pe build-ul FABLE-ULTIMATE-0612. Citește întâi asta.

- **Nota produsului: 3,25 din 4 pe grila aspră (fără dovadă, nimic peste 3); 3,55–3,75 estimat la juriu**, fiindcă evaluatorii au numit deja ideea foarte bună. Detaliile și „Merge tot?” sunt în `docs/qa/NOTA-PRODUS.md`.
- Verificat: build, tsc, eslint curate; check 111/111; rehearse 26/26; verify-merge 17/17; 9 rute = 200. Prin interfață: Coca-Cola, NIBIRU, Essence, Lidl și un brand inventat, cap-coadă. Panoul Global Records, Gala cu 5 trofee, reluarea aprobărilor la o schimbare.
- Interfață schimbată de mine: `components/beta/artist.tsx` (trofeele nu mai apar înainte de Gală) și `components/beta/label.tsx` (textul din Venituri). Nimic în `lib/`, `app/api/`, `scripts/`, `data/`.
- Am rulat pe portul 3293: 3254 era ocupat de alt server, pe care nu l-am atins.

**Pentru motor (nu am atins):**
1. Un brand creat cu „＋ Brand nou” arată „Vezi 12 idei” cu brief-ul implicit; toate celelalte arată 24. Cu un brief scris, dă 24.
2. În primele secunde ale duelului, mesajul de jos poate fi „… conduce: 0 vizualizări”.
3. „Artistul anului: 1.550 de puncte, 2 contracte câștigate” la Alex Velea după un singur duel câștigat în sezonul pregătit: dacă al doilea contract vine din sezonul simulat, e în regulă; dacă nu, cifra e greșită.
4. „Engagementul anului” e acum Alina Eremia (era HOLY MOLLY): tabelele din `FINALA.md` cap. 4 se refac după înghețarea Radarului, la 08:00.

**Nefăcut încă:** telefoanele reale (07:30), trailerul și PDF-ul Astrei (nu au venit la mine), repetiția, zip-ul final.

---

# PENTRU A · predarea de la Fable (13 dec, 04:25). Citește întâi asta.

A a fost resetat, deci tot ce trebuie să știi e aici. Zip-ul acesta e proiectul întreg, la zi.

## Unde suntem, în zece rânduri
1. **Proiectul din acest zip** = baza ta de la 02:38 + patru zipuri ale Astrei unite de Fable (C-0300, C-0320 și C-0400, care le conține și pe C-0344 și C-0350) + trei reparații mici în motor + prezentarea, raportul și predarea.
2. **Verificările pe această stare:** build, `tsc`, `eslint` curate. Înainte de ultima modificare (scoaterea etichetelor „v3” din interfață): check 111/111, rehearse 26/26, verify-merge 17/17, cele 6 rute = 200. După ea rulează acum; rezultatul îl are omul de la Fable.
3. **Toate cele 8 branduri trec cap-coadă prin interfață** (telefon 400×860 și proiector 1440×900), cu fiecare dintre cele 3 soluții: 229 de pași, niciunul picat, nicio eroare JavaScript. Rulat pe C-0320 cu motorul reparat.
4. **Aplicația are tot fluxul**, inclusiv ceremonia Galei (5 trofee, dezvăluire pe tot ecranul, „Finalul Galei”), brief-ul scris de juriu, cele 3 soluții peste buget, reluarea aceluiași brand, grila „Alege brandul”.
5. **Rute noi de la Astra (C-0400):** `/beta/trailer` (filmul, cu `window.__trailer.seek(ms)`) și `/beta/deck` (prezentarea în 14 pagini, de tipărit în PDF din Chrome). Pe ele nu le-am verificat încă pagină cu pagină.
6. **Nimic nu e testat pe telefoane reale.** Testul e la 07:30.

## Ce cer organizatorii (mailul de predare)
Termen **duminică 10:05**; predă doar căpitanul. Obligatoriu: **repo GitHub public** și **PDF**. Cerut: o descriere scurtă. „Dacă aveți”: demo, video, slide-uri. Puncte în plus: **exportul conversațiilor AI ca `.md`**, fără parole sau chei. Juriul deliberează până la 12:00 doar pe ce am predat; abia finaliștii prezintă. Lista completă, cu starea fiecărui lucru: `docs/predare/PREDARE.md`. Descrierea scurtă, ciornă în română și engleză: `docs/predare/DESCRIERE.md`.

## Deciziile omului din ultima oră
- **Fable conduce și integrează până la final.** Zipurile Astrei vin la Fable. A verifică la sfârșit și face repo-ul public, README-ul și exportul AI.
- **Acoperim tot ce cer organizatorii, inclusiv ce e opțional.**
- **Trailerul e ce ne califică** și trebuie să ducă toată ideea: un brand intră, i se construiește aplicația, lansează, artiștii acceptă, fanii decid fără să știe, cineva câștigă, totul duce la Gală.
- **Fanii nu știu de FAIMA.** Nu instalează, nu plătesc, nu se înscriu: engagement-ul lor obișnuit de pe platforme decide duelul. E în `FINALA.md` și în `QA.md`.
- **Etichetele „v3” ies din interfață** (făcut de Fable; vezi mai jos).
- **Designul aplicației trebuie adus la forma finală.** Fable a început; nimic din asta nu e încă în zip, în afară de „v3”.

## Ce face Astra chiar acum
**Trailerul 2, de la zero**, după `docs/prezentare/TRAILER-2.md`. Primele ei două filme (76 s și 90 s) au fost respinse de om: erau o prezentare cu slide-uri, nu un trailer. Brief-ul nou cere o singură campanie urmărită cap-coadă, dintr-o singură mișcare de cameră, 45 de secunde, cu sunet generat din cod. Livrează `docs/prezentare/FAIMA-trailer.mp4` și o planșă cu un cadru pe secundă. De trailer se ocupă doar ea; Fable îl primește când e gata.

Atenție la unire: zip-ul ei următor aduce din nou `app/beta/` și `components/beta/` întregi, deci **șterge modificările făcute aici în interfață**. După unire se rulează din nou `python3 -X utf8 <patch>` pentru „v3” (lista celor 4 înlocuiri e mai jos) și se verifică.

## Ce a schimbat Fable în interfața Astrei (de reaplicat după fiecare unire)
| Fișierul | Înlocuirea |
|---|---|
| `components/beta/duel.tsx` | `" din 4 aprobări · v" + c.version` → `" din 4 aprobări"` |
| `components/beta/duel.tsx` | `<small>Exemplu · v{c.version}</small>` → `<small>Exemplu</small>` |
| `components/beta/ui.tsx` | ` · Înregistrarea {c.track} · v{c.version}` → ` · Înregistrarea {c.track}` |
| `components/beta/ui.tsx` | `<span>Aprobă v{c.version}</span>` → `<span>Aprobă</span>` |

Titlurile mici „Versiunea 3” din telefonul brandului au rămas: versiunea e mecanica de aprobare și trebuie să se vadă undeva.

## Ce rămâne de făcut, în ordine
1. Designul final al aplicației (Fable, acum).
2. Unirea trailerului 2 când vine de la Astra; verificarea lui (durata, etichetele în cadru, sunetul).
3. PDF-ul: tipărirea și verificarea celor 14 pagini din `/beta/deck`. Rezerva e `docs/prezentare/FAIMA.pdf` (12 pagini, verificate).
4. Înghețarea Radarului înainte de repetiție (punctul 0 din tabelul de mai jos).
5. 07:30 telefoanele reale · 08:30 repetiția · 09:00 ultima unire și randările finale.
6. A: verificarea finală, README, exporturile AI, repo-ul public; căpitanul predă până la 10:00.

---

# Istoricul integrării și lista pentru motor

## Decizia omului, 03:35: cine ce face până la predare

- **Fable conduce și integrează până la final.** Zipurile Astrei vin la Fable. Astra face trailerul (`/beta/trailer`), PDF-ul (`/beta/deck`) și finisajul aplicației; Fable unește, verifică, randează video-ul și PDF-ul și ține scenariul la zi.
- **A intră la sfârșit:** verificarea finală, repo-ul public pe GitHub, README-ul, descrierea scurtă și exportul conversațiilor AI (`.md`, fără parole sau chei).
- **Ce cer organizatorii la 10:05** (predă doar căpitanul): repo public (obligatoriu), PDF (obligatoriu), descriere scurtă, demo sau video, iar pentru puncte în plus exportul conversațiilor AI. Acoperim tot, inclusiv ce e opțional. Juriul deliberează până la 12:00 doar pe ce am predat; abia finaliștii prezintă.

Motorul e înghețat până revine A: nimic de aici nu e făcut, doar notat. Fiecare rând are pagina, ce se vede, ce trebuie și de ce contează pe scenă. Lista crește după fiecare unire a Astrei; ce e nou stă sus.

## Starea proiectului integrat

| Ora | Ce am unit | Verificări |
|---|---|---|
| 02:45 | Nimic încă. Baza e zip-ul `FABLE-integrator-pana-la-0340-0238` (cu B-0235 unit de A). | build ok · check 111/111 · rehearse 26/26 · verify-merge 17/17 · `/beta`, `/beta/brand`, `/beta/duel`, `/beta/label`, `/beta/artist/mara`, `/app/demo` = 200 |
| 03:05 | **`faima-C-0300`** (Astra: ceremonia Galei, fereastra „Schimbi brandul?”, grila cu 9 branduri, bugetul formatat). Unit cu `merge-from.sh … C`; backup făcut înainte. | build ok · tsc · eslint · check 111/111 · rehearse 26/26 · verify-merge 17/17 · cele 6 rute = 200 · `lib/`, `app/api/`, `scripts/`, `data/` identice cu baza |
| 03:25 | **`faima-C-0320`** (Astra: toate cele 6 puncte din runda „Proiectorul”). Unit cu `merge-from.sh … C`; backup făcut înainte. | build ok · tsc · eslint · check 111/111 · rehearse 26/26 · verify-merge 17/17 · cele 6 rute = 200 · motorul identic cu baza · ceremonia parcursă cap-coadă, cu Lidl ca brand al juriului |
| 04:20 | **`faima-C-0400`** (Astra: `/beta/trailer`, `/beta/deck`, „Finalul Galei” pe tot ecranul, banda din Global Records, coperta Coca-Cola, notificarea BT). Unit cu `merge-from.sh … C`; backup făcut înainte. Apoi Fable a scos etichetele „v3”. | build · tsc · eslint curate; check, rehearse și verify-merge rulează acum pe această stare |
| 03:50 | Reparațiile lui Fable din motor (vezi mai jos). | check 111/111 · rehearse 26/26 · verify-merge 17/17 · apoi cele 8 branduri prin interfață: 229 de pași, 0 picați |
| 03:10 | Runda Astrei „Proiectorul” e scrisă sus în `ASTRA-CITESTE-INTAI.md`; zip-ul `ASTRA-runda-proiector-0310.zip` a plecat la ea (0 fișiere de interfață, 0 `.env.local`, nicio cheie). | |

## Ce a schimbat Fable în motor (03:50, cu acordul omului: „tu preiei toate taskurile”)

Backup înainte: `../backup/motor-inainte-de-reparatii-*.tgz`. După: build, tsc, eslint, check 111/111, rehearse 26/26, verify-merge 17/17, rutele 200.

| Fișierul | Ce am schimbat | Verificat |
|---|---|---|
| `lib/briefIdeas.ts` | Cuvintele care numesc formatul („refren”, „piesă”, „clip”, „challenge”, „duel”…) nu mai pot fi temă. După „despre”, „tema”, „about”, expresia de acolo câștigă la egalitate. „mare” e substantiv după o prepoziție („la mare”, „spre mare”). Titlul scurtat la 4 cuvinte nu se mai termină într-un cuvânt de legătură. „about” e cuvânt de legătură. | „un refren despre drumul spre mare cu prietenii” → „Drumul spre mare în 15 secunde”; „a song about summer nights” → „Summer nights…”; cele 7 brief-uri de la testul 02:00 dau aceleași teme bune ca înainte. |
| `lib/briefIdeas.ts` | Tastele apăsate la întâmplare („asdf”, „qwerty”, „hhh”) și cuvintele de 3+ litere fără vocale nu sunt temă. | „asdf” → „lista brandului · brief prea scurt”. |
| `lib/beta.ts`, `galaAwards` | La „Duelul anului”, un artist apare o singură dată între nominalizați (duelul lui cel mai bun). | Cu Coca-Cola rulată de două ori: Alex Velea, INNA, Andrei Bănuță. |

Restul motorului e neatins.

## De făcut în motor, în ordinea importanței

| # | Grav. | Fișierul | Ce se vede acum | Ce trebuie | De ce contează |
|---|---|---|---|---|---|
| 0 | **M** | `data/radar.real.json` | Rezultatele duelurilor și trofeele Galei se schimbă când se actualizează Radarul. Între zip-ul de la 02:15 și cel de la 02:38, la eMAG câștigătorul la închiderea forțată a trecut de la EMAA la Eva Timush, iar „Engagementul anului” de la ANTONIA la HOLY MOLLY. | Radarul se îngheață înainte de repetiția de la 08:30 și nu se mai regenerează până după finală. Dacă se regenerează, Fable recalculează tabelele din `FINALA.md`, capitolul 4. | Prezentatorul învață la repetiție cine conduce și cine câștigă la fiecare brand. Dacă datele se schimbă după aceea, spune pe scenă alt nume decât cel de pe ecran. |
| 1 | făcut | `lib/briefIdeas.ts` | Brief: „un refren despre drumul spre mare cu prietenii”. Tema aleasă e „refren”: „Refren: refren”, „Artiștii încep un refren despre refren”. | Când brief-ul are „despre”, „cu tema”, „pe tema”, tema e ce urmează după. Cuvintele „refren”, „campanie”, „idee”, „clip”, „piesă”, „challenge” nu pot fi temă singure. | E felul cel mai firesc în care un jurat dictează un brief: „un refren despre…”. |
| 2 | făcut | `lib/briefIdeas.ts` | Brief: „asdf”. Ies „Asdf în 15 secunde”, „Duelul: asdf”. | Un brief dintr-un singur cuvânt care nu e în dicționarul motorului (sau fără vocale destule) dă „lista brandului · brief prea scurt”. | Un jurat care testează limitele scrie exact așa ceva. |
| 3 | făcut | `lib/beta.ts`, `galaAwards` | La „Duelul anului”, când un brand e rulat de două ori în sezon, același artist apare de două ori între nominalizați (Alex Velea, Alex Velea, INNA). Acum se vede pe proiector, în ceremonie, cu două poze identice; Astra îl arată deja o singură dată în interfață (C-0320); în motor a rămas de reparat. | Un artist o singură dată; locul liber trece la următorul duel. | Cu sezonul pregătit din `FINALA.md`, se întâmplă ori de câte ori juriul alege Coca-Cola, Banca Transilvania sau NIBIRU. |
| 4 | m (opțional) | `scripts/` | Sezonul pregătit pentru Gală (trei campanii rulate înainte de scenă) se face acum cu o funcție și o buclă lipite în terminal (`FINALA.md`, capitolul 2). | Un singur script, de exemplu `bash scripts/season.sh 3254`, care face reset și rulează Coca-Cola, Banca Transilvania și NIBIRU până la final. | Operatorul îl rulează înainte de fiecare trecere la repetiție și înainte de scenă; o comandă greșită acolo strică Gala. |
| 5 | m | `docs/PLAN-BETA.md` | Mai scrie „10.000 € brut FAIMA” la pasul 5. | 1.000 € (2%). | E singurul loc rămas cu cifra veche. |

## Întrebări pentru A, fără schimbare de cod

1. **Sezonul pregătit:** în `FINALA.md` am propus ca operatorul să ruleze trei campanii înainte de scenă, ca fiecare trofeu să aibă trei nominalizați. Cu el, „Brandul anului” iese brandul ales de juriu la toate cele 8 alegeri (am verificat prin API). Ești de acord sau preferi Gala doar pe duelul juriului?
2. **Ceremonia:** după unirea Galei, tabelul cu trofeele din `FINALA.md`, capitolul 4, trebuie recalculat dacă se schimbă scorurile sau artiștii vreunui brand.
