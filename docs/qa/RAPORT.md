# RAPORT DE TEST · beta (Fable)

**Starea la 03:30, 13 dec:** raportul are cinci treceri făcute pe copia mea locală (portul 3291), niciuna pe telefoane reale. Cea mai nouă e **unirea C-0320**, de mai jos. Testul pe telefoane reale e la 07:30, după protocolul din capitolul 3; rezultatele lui se scriu în capitolul 4.

## Unirea C-0320 (03:25) · Fable ca integrator

Am unit `faima-C-0320.zip` (Astra, runda „Proiectorul”) peste C-0300. Motorul a rămas identic cu baza.

| Verificarea | Rezultatul |
|---|---|
| Build, `tsc`, `eslint` | fără erori |
| `check.sh` · `rehearse.py` · `verify-merge.sh` | 111 din 111 · 26 din 26 · 17 din 17 |
| Cele 6 rute | 200 |
| Coca-Cola cap-coadă prin interfață, cu sezonul pregătit | trece, fără erori JavaScript |
| Ceremonia, cu Lidl ca brand al juriului | zece apăsări, apoi „Toată lumea câștigă”; trofeele ies ca în tabelul din `FINALA.md` |

**Toate cele 6 puncte din runda „Proiectorul” sunt făcute și verificate de mine:**

| # | Ce era | Acum |
|---|---|---|
| 1 | Citatul cu brief-ul rămânea peste soluții (blocant) | **Reparat.** Cu proiectorul deschis tot timpul, la „Condiții” centrul arată doar bugetul și soluțiile, iar a treia soluție se termină la 748 px, deasupra barei de faze (776 px). |
| 2 | Câștigătorul duelului fără poză și fără logo | **Reparat.** Logo-ul brandului, „Duel câștigat”, numele, poza și premiul. |
| 3 | Dezvăluirea din Gală, în cardul mic | **Reparat.** Pe tot ecranul, vreo trei secunde; „Artistul anului FAIMA” rămâne până la „Finalul Galei”. Artistul dublat la „Duelul anului” apare o singură dată. |
| 4 | 24 de pastile cu idei | **Reparat.** Citatul, primele trei idei mari cu cârligul lor și „+21 de idei pe telefon”. |
| 5 | Soluțiile fără motiv | **Reparat.** „Reclama plătită cu înregistrarea A cere drepturi în plus: +2.000 €”; eticheta „Cost cu reclamă plătită”. |
| 6 | Textul din miniaturi peste nume | **Reparat la duelul Essence**; eroul artistului nu l-am reverificat. |

**Ce nu am apucat să verific pe C-0320:** celelalte șapte branduri cap-coadă prin interfață (le-am rulat doar prin API, pentru câștigători și trofee), telefoanele la 375×667 și funcționarea fără internet.

**Capturile finale** sunt în `docs/prezentare/capturi/` (26 de imagini, pe Coca-Cola, cu brief-ul scris pe NIBIRU și duelul Essence).

## Unirea C-0300 (03:05) · Fable ca integrator

Am unit `faima-C-0300.zip` (Astra) cu `merge-from.sh … C`, peste zip-ul `FABLE-integrator-pana-la-0340-0238`. Motorul a rămas identic cu baza.

| Verificarea | Rezultatul |
|---|---|
| Build, `tsc`, `eslint` | fără erori |
| `check.sh` | 111 din 111 |
| `rehearse.py` | 26 din 26 |
| `verify-merge.sh` | 17 din 17 |
| Rutele `/beta`, `/beta/brand`, `/beta/duel`, `/beta/label`, `/beta/artist/mara`, `/app/demo` | 200 |
| Coca-Cola cap-coadă prin interfață, cu sezonul pregătit, până la „Finalul Galei” | trece, fără erori JavaScript |

**Ceremonia Galei merge cap-coadă.** Capitolul „Gala FAIMA” se deschide pe nominalizările primului trofeu. Zece apăsări: „Dezvăluie câștigătorul” și „Următorul trofeu”, de cinci ori, apoi „Finalul Galei”, care arată „Toată lumea câștigă” și „Cu ce brief începem?”. Butoanele sunt și pe telefonul brandului. Pe telefonul artistului câștigător apare trofeul.

**Reparate față de rundele trecute:** dialogul nativ la schimbarea brandului (acum e fereastra aplicației, cu „Schimbă”), al nouălea brand în „Campanii” (grila trece pe 5 coloane, toate coperțile sunt întregi la 1440×900) și câmpul de buget („50.000 €”).

**Rămase, trimise Astrei în runda „Proiectorul” (03:10):**

| # | Grav. | Pagina | Ce am văzut | Captura |
|---|---|---|---|---|
| 1 | **B** (pentru scenariul finalei) | `/beta/duel` | Tot bugul de la runda 3: după un brief scris de juriu, citatul rămâne peste soluții și a treia soluție iese peste bara de jos. Reverificat pe C-0300, cu proiectorul deschis tot timpul. | `runda4/01` |
| 2 | M | `/beta/duel` | Câștigătorul duelului, tot fără poza artistului și fără logo-ul brandului. | `runda4/02` |
| 3 | M | `/beta/duel` | La „Duelul anului”, același artist de două ori între nominalizați, cu două poze identice (vine din motor; e și în `PENTRU-A.md`). | `runda4/04` |
| 4 | m | `/beta/duel` | Ideile din brief, tot 24 de pastile de 13 px. | `runda4/03` |
| 5 | m | Soluțiile | Lipsește motivul depășirii; „COST CU A”. | `runda4/05` |
| 6 | m | Duelul Essence, eroul artistului | Textul din miniaturi peste nume și scor. | `runda4/06` |

**Pentru A:** rezultatele duelurilor și trofeele depind de `data/radar.real.json`, care s-a schimbat între zip-uri. Detaliile sunt în `PENTRU-A.md`, punctul 0.

## Verificări la runda 3 (02:30) · pe aplicația pentru prezentare

Nu e un test complet: am verificat ce intră în `FINALA.md`. Prin API am rulat cele 8 branduri cu sezonul pregătit și nouă brief-uri; prin interfață, NIBIRU cap-coadă cu brief scris, soluții și Gală, plus alegerea, intrarea și reluarea brandului.

### Ce s-a reparat de la testul 02:00
| # de la 02:00 | Ce era | Acum |
|---|---|---|
| 1 | Idei slabe din brief | **Reparat de A.** Tema e expresia: „Prietenia la munte în 15 secunde”, „Băutură pentru gameri în 15 secunde”, „Cardul nostru de cumpărături…”. Merge fără diacritice și în engleză; nu mai apar verbe, bani sau nume de artiști. |
| 2 | Dialog nativ la schimbarea brandului | **Încă există** din „Campanii” (tabul 3). Din grila „Alege brandul” (tabul 2) întrebarea apare în pagină. |
| 3 | Al nouălea brand tăiat în „Campanii” | Neverificat din nou; e la Astra. |
| 4 | Brandul terminat nu pornea din nou | **Reparat.** Din grilă, din „Campanii” și din API, brandul reia de la brief, cu sezonul și istoricul păstrate. |
| 5 | Acceptul rămâne după schimbarea condițiilor | **Decis:** acceptul e participarea; condițiile se aprobă pe versiune. E în `QA.md`, întrebarea 11. |
| 6 | Bugetul fără puncte | Neverificat din nou; e la Astra. |

Din critica de design: brandul ales are acum intrarea lui pe tot ecranul („<Brand> intră în FAIMA”, două secunde), duelul are un singur ceas, iar grila „Alege brandul” are plăci mari. Pastilele cu cele 24 de idei și ecranul câștigătorului sunt neschimbate.

### Ce am găsit acum

| # | Grav. | Pagina | Brandul | Pasul | Ce am văzut | Ce trebuia | Al cui |
|---|---|---|---|---|---|---|---|
| 1 | **B** (pentru scenariul finalei) | `/beta/duel` | orice brand | „Scrie alt brief”, „Vezi 24 de idei”, alege o idee, „Alege condițiile”, „Reclamă plătită”, cu proiectorul deschis tot timpul. | Citatul cu brief-ul și „24 de idei din brief-ul vostru” rămân în centrul scenei, deasupra soluțiilor: se suprapun peste sigla FAIMA de sus, iar a treia soluție iese peste bara de jos (captura `runda3/01`). Nu trece de la sine. După reîncărcarea paginii dispare. Cu brief-ul brandului nu apare. | La pasul „Condiții”, centrul scenei arată doar soluțiile. | Astra (`components/beta/duel.tsx`) |
| 2 | M | `/beta/brand` | orice brand | Brief: „un refren despre drumul spre mare cu prietenii”. | Tema aleasă e „refren”: „Refren: refren”, „Artiștii încep un refren despre refren”. | Tema e ce vine după „despre”: „drumul spre mare cu prietenii”. Cuvintele „refren”, „campanie”, „idee”, „clip” nu pot fi temă. | A (`lib/briefIdeas.ts`) |
| 3 | m | `/beta/brand` | orice brand | Brief: „asdf”. | „Asdf în 15 secunde”, „Duelul: asdf”. | Lista brandului, cu eticheta „brief prea scurt”. | A |
| 4 | m | Gala (`gala.awards`) | Coca-Cola sau Banca Transilvania, reluate | Rulează brandul de două ori în același sezon. | La „Duelul anului” același artist apare de două ori între nominalizați (Alex Velea, Alex Velea, INNA). | Un artist, o singură dată; al treilea loc trece la următorul duel. | A (`lib/beta.ts`) |
| 5 | (notă) | `/beta/duel` | toate | Capitolul „Gala FAIMA”. | Arată liderul sezonului și numele celor 5 trofee, fără câștigători și nominalizați. Motorul le are deja. | Ceremonia, pe care o face Astra. După unire trebuie reverificate `FINALA.md` (pașii 3:50–4:40) și capturile. | Astra |

### Sezonul pregătit pentru Gală
Cu un singur duel în sesiune, „Duelul anului” și „Brandul anului” au câte un singur nominalizat. Cu trei campanii rulate dinainte (Coca-Cola, Banca Transilvania, NIBIRU) și cu brandul juriului rulat live, toate trofeele au trei nominalizați, iar „Brandul anului” e brandul ales de juriu la toate cele 8 alegeri posibile. Comenzile și tabelul sunt în `FINALA.md`, capitolele 2 și 4.

## Test 02:00 · interfața nouă, toate cele 8 branduri

### Cum am testat
Un Chrome fără fereastră a apăsat butoanele reale ale aplicației, la telefon 400×860 (brandul și artistul) și la proiector 1440×900, cu o captură la fiecare pas. După fiecare apăsare am comparat ecranul cu starea din `GET /api/beta/state`. Capturile alese sunt în `docs/qa/capturi/runda2/`.

### Rezultatul pe branduri
Pașii, la fiecare brand: alegerea din „Campanii” pe proiector, coperta și logo-ul, „Vezi 24 de idei”, prima idee, bugetul, „Alege condițiile”, „Reclamă plătită” cu A, cele 3 soluții pe telefon și pe proiector, o soluție aplicată, „Trimite provocarea”, notificarea și „Accept” pe telefonul primului artist, ceilalți artiști acceptați din telefonul brandului, cele 4 aprobări, „Pornește duelul” (25 s), câștigătorul, capitolul „Buget” care apare singur, „Comandă campania următoare”, capitolele Gala FAIMA, Venituri, Sezon și Pilot.

| Brandul | Artiști | Soluția aplicată | După soluție | Duelul | Câștigă | Verdict |
|---|---|---|---|---|---|---|
| Coca-Cola | 4 | Măriți bugetul | plătit, A, 52.000 € din 52.000 € | 25 s, 3 schimbări de clasament | Alex Velea | trece |
| Beach, Please! | 4 | Înregistrarea B | plătit, B, 20.000 € din 20.000 € | 25 s, 3 schimbări | Florian Rus | trece |
| NIBIRU | 4 | Postare organică | organic, A, 40.000 € din 40.000 € | 25 s, 3 schimbări | Andrei Bănuță | trece |
| Banca Transilvania | 6 | Măriți bugetul | plătit, A, 62.400 € din 62.400 € | 25 s, 4 schimbări | INNA | trece |
| Lidl | 5 | Înregistrarea B | plătit, B, 45.000 € din 45.000 € | 25 s, 2 schimbări | DJ Project | trece |
| eMAG | 5 | Postare organică | organic, A, 40.000 € din 40.000 € | 25 s, 2 schimbări | EMAA | trece |
| Red Bull | 5 | Măriți bugetul | plătit, A, 31.200 € din 31.200 € | 25 s, 4 schimbări | Vescan | trece |
| Essence | 2 | Înregistrarea B | plătit, B, 20.000 € din 20.000 € | 25 s, 1 schimbare | YUKA | trece |

Ce a ieșit la fel peste tot:
- Toți pașii au trecut la toate cele 8 branduri. Nicio eroare JavaScript, nicio cerere eșuată, nicio derulare orizontală pe telefon sau pe proiector.
- Cele 3 soluții apar pe telefon, în centrul proiectorului și în Global Records. Cât campania e peste buget, „Trimite provocarea” dispare. Fiecare soluție duce la versiunea 3.
- La „Măriți bugetul”, împărțirea se recalculează pe bugetul nou (la Coca-Cola: 49.400 €, 1.040 € și 1.560 € din 52.000 €).
- Câștigătorii sunt aceiași ca la pre-test. După „Comandă campania următoare”, butonul dispare, deci comanda nu se poate dubla.
- Red Bull are acum 5 artiști (fără DAYANA).

Cazuri-limită verificate: brand ales din lista de pe telefon („Alege brandul”); buget de 1.000.000 € cu plătit și A (1.040.000 €, soluția aplicată din centrul proiectorului); condiții schimbate după trimitere (soluția reia aprobările); „Brand nou” cu numele „Dacia” (aplicație cu 12 idei).

### „Scrie alt brief”, ca juriul
Șapte brief-uri, scrise pe telefonul brandului. Tehnic merge de fiecare dată: 24 de idei în 1,9 secunde, sursa „din brief · reguli”, brief-ul și sursa se văd pe telefon și pe proiector, ideea aleasă duce la campanie, iar „Revino la exemplu” readuce lista inițială. Fără cheie AI nu am putut vedea varianta „AI live”.

**Ideile din reguli sunt însă slabe la toate cele șapte.** Regula ia primele cuvinte „cu sens” din brief și le pune în 24 de șabloane; orice cuvânt ales greșit apare în 10–12 titluri deodată, pe proiector.

| Brandul | Brief-ul scris | Cuvintele alese | Ce a ieșit slab |
|---|---|---|---|
| NIBIRU | ceva cu prietenia la munte | prietenia, munte | „Munte pe scenă”, „Echipe pe prietenia”, „Refren: prietenia și munte”, „Câștigătorul duce «munte» pe scena NIBIRU”. Tema „prietenia la munte” se pierde. |
| Red Bull | lansăm o băutură pentru gameri | lansăm, băutură, gameri | Un verb devine tema: „Lansăm în 15 secunde”, „Duelul: lansăm”, „Lansăm live”, „Gala începe cu lansăm”. „Gameri” apare doar în două titluri. |
| Lidl | campanie de Crăciun cu artiști tineri | crăciun, tineri | „Crăciun” scris cu literă mică în cârlige, „Tineri, remix”, „Sunetul: tineri”, „Câștigătorul duce «tineri» pe scena Lidl” (Lidl nu are scenă). |
| Essence | we want something viral for gen z, summer vibes | want, something, viral, summer | „Want în 15 secunde”, „Something pe scenă”, „Refren: want și something”. Lista de cuvinte ignorate e doar în română. |
| Coca-Cola | vară | (niciunul) | Toate cele 24 de idei repetă numele brandului: „Refren: coca-cola și coca-cola”, „Coca-cola × Coca-Cola”, „Câștigătorul duce «coca-cola» pe scena Coca-Cola”. |
| eMAG | o campanie fara bani multi, cu studenti si muzica buna | fara, bani, multi, studenti | Fără diacritice, cuvintele de legătură nu mai sunt recunoscute: „Fara în 15 secunde”, „Bani pe scenă”, „Multi backstage”. „Studenti” și „muzica” nu apar deloc. |
| Banca Transilvania | Vrem ca INNA să cânte despre cardul nostru de cumpărături, 3 clipuri pe TikTok | inna, cânte, cardul, cumpărături | Numele unui artist devine tema: „Inna în 15 secunde”, „Inna × Banca Transilvania”. Plus un verb: „Cânte pe scenă”, „Refren: inna și cânte”. |

Ce trebuie schimbat în `lib/briefIdeas.ts`, în ordinea în care contează pe scenă:
1. **Tema e expresia, nu cuvântul.** Titlurile să folosească bucata din brief dintre cuvintele de legătură („prietenia la munte”, „băutură pentru gameri”, „Crăciun cu artiști tineri”), nu un singur cuvânt pus în 12 șabloane.
2. **Verbele nu pot fi temă.** De scos cuvintele care se termină în „-ăm”, „-em”, „-im”, „-ez”, „-ați” și cuvântul de după „să”.
3. **Compararea fără diacritice.** „fara”, „si”, „multi”, „pana” trebuie tratate la fel ca „fără”, „și”, „mulți”, „până”.
4. **Cuvinte de legătură în engleză** (we, want, something, for, the, with, and, our).
5. **Când nu rămâne niciun cuvânt** (brief de un cuvânt sau doar cuvinte ignorate), tema e brief-ul întreg, nu numele brandului; dacă nici așa nu iese, lista pregătită a brandului, cu un mesaj sincer.
6. **Numele artiștilor din roster nu pot fi temă**, iar „bani”, „buget”, „ieftin” nici ele.
7. **Majusculele din brief se păstrează** în cârlige (Crăciun, INNA, TikTok).
8. **„pe scena <brand>”** să apară doar la brandurile care au scenă; la celelalte, premiul brandului.

Până se schimbă regulile, momentul „juriul scrie brief-ul” e sigur doar cu AI-ul live pornit.

### Bugurile de la testul 02:00

Gravitatea: **B** = blocant pentru scenă, **M** = se vede, dar nu oprește fluxul, **m** = mic.

| # | Grav. | Pagina | Brandul | Pasul | Ce am văzut | Ce trebuia | Al cui |
|---|---|---|---|---|---|---|---|
| 1 | **B** (doar pentru momentul cu juriul, fără AI live) | `/beta/brand`, `/beta/duel` | toate | „Scrie alt brief”, apoi „Vezi 24 de idei” | Ideile din reguli, ca în tabelul de mai sus. Pe proiector se văd toate cele 24 de titluri. | Idei care sună a campanie, pe tema brief-ului. | A (`lib/briefIdeas.ts`) |
| 2 | M | `/beta/duel`, „Campanii” | orice brand cu o campanie în lucru | Alege alt brand din grilă. | Dialogul nativ al browserului („Schimbi brandul? Campania în lucru va fi înlocuită.”), pe proiector. | Întrebarea în fereastra aplicației. | Astra (`components/beta/campaigns.tsx`) |
| 3 | M | `/beta/duel`, „Campanii” | brand nou („Dacia”) | „Brand nou”, apoi „Campanii” la 1440×900. | Al nouălea brand e pe un al treilea rând, tăiat jos; pagina nu derulează. | Toate brandurile vizibile. | Astra |
| 4 | M | `/beta/duel`, „Campanii” | NIBIRU (orice brand terminat) | După „FINAL”, alege din nou același brand. | Rămâne pe „FINAL”; campania nu pornește din nou fără reset sau fără a trece prin alt brand. Era #5 la pre-test. | O campanie nouă, sau un buton „Campanie nouă”. | Astra |
| 5 | m | `/beta/brand` | NIBIRU | Trimite organic, artiștii acceptă, apoi „Modifică condițiile” la plătit cu B. | Aprobările celor 4 roluri se reiau, dar toți artiștii rămân „Acceptat” pe versiunea nouă. | De hotărât: ori acceptul artistului se reia și el, ori ecranul spune că acceptul e pentru participare, nu pentru condiții. Un jurat poate întreba. | A (decizie), apoi Astra |
| 6 | m | `/beta/brand` | toate | Pasul de buget. | Câmpul arată „50000”, fără puncte și fără €. | „50.000 €”, ca în restul aplicației. | Astra |
| 7 | m | `/beta/duel` | toate | „Scrie alt brief”, trimite. | Nu am putut confirma „FAIMA citește brief-ul…” pe proiector: răspunsul vine în 1,9 s, iar robotul meu schimbă fereastra în 1,3 s. | De verificat cu ochiul la 07:30. | (verificare) |
| 8 | m | toate | toate | Un tab lăsat în fundal. | Pagina nu citește starea cât e ascunsă; la revenire se pune la zi în cel mult o secundă. Un tab deschis direct în fundal stă pe „Se pregătește scena…” până e adus în față. | Nu e bug. De știut pe scenă: după schimbarea tabului, O așteaptă o secundă înainte să apese. | (notă pentru operator) |

Ce nu am testat acum: telefoane reale, proiectorul din sală, rețeaua pe hotspot, AI-ul live, `/app/demo`.

### Prezentarea
La testul 02:00, `FINALA.md`, `QA.md`, `VIDEO.md` și slide-urile erau încă pe interfața veche. Au fost rescrise la runda 3, pe aplicația din zip-ul `FABLE-runda3-prezentarea-finala-0215`.

---

# Pre-testul de la 01:30 · interfața veche

Făcut pe zip-ul `pentru-Fable-BETA-ora1`, prin API și în browser la lățime de telefon. Din cele 8 probleme de mai jos, la testul 02:00 sunt reparate #1, #2, #3, #4, #6 și #7; #5 a rămas (acum e #4 în tabelul de sus), iar #8 e reparat pe jumătate (`DESIGN-ASTRA.md`, punctul 3). Documentele rămase în urmă au fost puse la zi de A, în afară de `docs/PLAN-BETA.md`, care mai scrie 10.000 € brut FAIMA.

## 1. Ce am rulat și ce a ieșit

| Ce | Cum | Rezultat |
|---|---|---|
| Instalarea și compilarea | `pnpm install --frozen-lockfile`, `pnpm build` | Fără erori. |
| Toate cele 8 branduri, cap-coadă | API: intrare, 24 de idei, campanie, reclamă plătită cu A (blocat), B, trimitere, acceptări, 4 aprobări, duel, comandă nouă | Merge la toate 8. Blocajul apare la toate (+4%). Banii ies 95/2/3 la fiecare buget. |
| Cine câștigă | Fiecare duel de 25 s, de două ori | Același câștigător și același lider de fiecare dată (tabelul din `docs/prezentare/FINALA.md`, capitolul 4). Duelul se închide singur în cel mult 28 s. |
| Planul B | `auto` până la `approved`, apoi `duel/start`, `duel/finish`, `campaign/next` | Merge la toate 8. |
| Coca-Cola în interfață | Telefonul brandului și al artistului la lățime de telefon; proiectorul la 1440×900 | Tot fluxul merge, inclusiv oglinda telefoanelor pe proiector și capitolele de final. |
| Celelalte branduri în interfață | Coperta și primul ecran la toate; duelul la Red Bull (6 artiști) și Essence (2 artiști); finalul la Beach, Please! | Fluxul merge. Problemele de aspect sunt mai jos. |

## 2. Ce am găsit

Gravitatea: **B** = blocant pentru scenă, **M** = se vede, dar nu oprește fluxul, **m** = mic.

| # | Grav. | Pagina | Pașii | Ce am văzut | Ce trebuia | Al cui |
|---|---|---|---|---|---|---|
| 1 | **B** | `/beta`, `/beta/brand`, `/beta/duel` | Alege Beach, Please!, Banca Transilvania, Lidl, eMAG sau Red Bull. | Coperta brandului e doza Coca-Cola, cu scrisul Coca-Cola. La Beach, Please! apare și pe cardul câștigătorului. | Coperta brandului ales, sau un fond în culoarea lui. | Astra (`BrandArt`, în `components/beta/ui.tsx`) |
| 2 | **B** | Oriunde apare logo-ul | Alege Lidl sau Beach, Please!. | Logo-ul e un pătrat alb plin. La Banca Transilvania scutul nu mai are „BT”. | Logo-ul în culorile lui. | Astra (`Logo`, în `ui.tsx`) |
| 3 | M | `/beta`, `/beta/brand` | Alege NIBIRU sau Essence. | Inițiale în loc de logo; aceeași imagine de festival la amândouă. | Logo și copertă proprii. | Astra (știut, e în zip-ul ULTIMATE) |
| 4 | M | `/beta/duel`, Red Bull | Pornește duelul. | DAYANA pornește cu 0 vizualizări pe toate platformele (văzut la ora 0:12 a cursei) și termină ultima. Radarul nu are ritm pentru ea (singura din 36). | Un ritm observat sau un artist înlocuitor în campania Red Bull. | A (Radar, `lib/brands.ts`) |
| 5 | M | `/beta` | După ce un brand și-a terminat campania, apasă din nou pe el. | Din cod: click-ul pe brandul activ și deja înscris nu face nimic, deci campania nu pornește din nou fără reset sau fără a trece prin alt brand. De confirmat la 07:30. | O campanie nouă a aceluiași brand. | Astra (`app/beta/page.tsx`) |
| 6 | m | `/beta/duel` | Orice duel. | Comentariul spune „a postat varianta ei” la orice artist, inclusiv la Gran Error. | Un text fără gen. | A (`lib/beta.ts`) |
| 7 | m | Terminal | `POST /api/beta/auto {"to":"duel"}` | Pornește un duel de 90 s; butonul din „Operator” pornește 25 s. | Aceeași durată. Până atunci: `auto approved`, apoi `duel/start {"seconds":25}`. | A |
| 8 | m | `/beta` | Brand ales din Live Studio. | Telefonul sare peste ecranul „<Brand> intră în FAIMA”. | Vezi `DESIGN-ASTRA.md`, punctul 6. | Astra |

Capturile de atunci sunt în `docs/qa/capturi/runda1/`.

### Documente rămase în urmă (pentru A; nu sunt în folderele mele)
- `docs/RUNBOOK-BETA.md`, capitolul 4: spune că „continuările fanilor din sală” sunt reale. Nu mai există fani în sală.
- `docs/BETA-API.md`: exemplul `money` are încă 10.000 € și împărțirea 48/12/10/10/20; `projection` are 520.000 € și 30.000 €. Motorul dă 1.000 €, 52.000 € și 3.000 €.
- `docs/PLAN-BETA.md`: juriul scanează QR și 10.000 € brut FAIMA.
- `docs/AI-DISCLOSURE.md`: vorbește de brandul fictiv Nova, nu pomenește vizualurile generate cu AI din beta, brandurile reale sau cele 36 de canale, iar rolurile Fable și Astra sunt cele vechi.

## 3. Protocolul pentru telefoanele reale (07:30)

**Pregătire:** hotspot de pe un telefon al echipei; `bash scripts/start-beta.sh`; proiectorul pe `/beta/duel`; telefonul 1 pe `/beta/brand`; telefonul 2 pe `/beta/artist/<primul artist>`. Reset înainte de fiecare brand.

**Brandurile:** Coca-Cola, NIBIRU, Essence și unul tras la întâmplare dintre celelalte cinci.

Pentru fiecare brand, bifează sau scrie ce ai văzut:

| Pasul | Unde | Ce verifici |
|---|---|---|
| 1. Alegerea | Laptop, `/beta`, „Alege brandul” (apoi și din „Campanii”, pe `/beta/duel`) | Placa brandului se apasă; pe proiector apare „<Brand> intră în FAIMA”; pe ambele telefoane apare brandul nou în cel mult 2 secunde, fără reîncărcare. |
| 1b. Brief-ul | Telefonul 1 | „Scrie alt brief”: tastatura telefonului nu acoperă câmpul și nici butonul „Vezi 24 de idei”; pe proiector apar „FAIMA citește brief-ul…”, apoi brief-ul și sursa. |
| 2. Coperta | Telefonul 1 | Logo-ul și coperta sunt ale brandului ales. Nimic de la alt brand. |
| 3. Ideile | Telefonul 1 | „Vezi 24 de idei” răspunde la prima atingere; lista se derulează cu degetul; tastatura nu acoperă butonul. |
| 4. Bugetul | Telefonul 1 | Câmpul de buget se poate edita; împărțirea se recalculează. |
| 5. Condițiile | Telefonul 1 | „Reclamă plătită” aduce cele 3 soluții, pe telefon și în centrul proiectorului; o atingere pe o soluție readuce „Trimite provocarea”. Încearcă pe rând B, „Măriți bugetul” și organic. |
| 6. Notificarea | Telefonul 2 | Provocarea apare în cel mult 2 secunde de la trimitere, cu logo-ul brandului. |
| 7. Accept | Telefonul 2, apoi 1 | „Accept” se vede pe proiector; ceilalți artiști se acceptă de pe telefonul 1. |
| 8. Aprobările | Telefonul 1 | Patru atingeri, patru bife pe proiector, apoi „CONFIRMATĂ”. |
| 9. Duelul | Toate | Pornește de pe telefonul 1; cele trei ecrane arată aceleași scoruri; se încheie singur în circa 28 s. |
| 10. Câștigătorul | Proiector, telefonul 2 | Coroana pe proiector; telefonul din dreapta al proiectorului trece pe câștigător; „Contract nou!”. |
| 11. Comanda | Telefonul 1 | „Comandă campania următoare” o singură dată; a doua atingere nu dublează comanda. |
| 12. Finalul | Proiector | Capitolele Buget, Contract, Gala FAIMA, Venituri, Sezon, Pilot se deschid la click. |
| 13. Gala | Proiector | Cele 5 trofee apar pe rând, fiecare cu nominalizații și câștigătorul; ultimul e „Artistul anului FAIMA”; „Brandul anului” e brandul rulat live, dacă a comandat din nou. |

**Pe fiecare telefon, o singură dată:** ecranul nu se stinge în 5 minute; rotirea telefonului nu strică pagina; ieși din browser și revii, iar pagina e la zi; textele nu ies din ecran pe cel mai mic telefon al echipei; în Safari și în Chrome.

**Pene de exersat:** oprește Wi-Fi-ul pe telefonul 2 la pasul 6 și continuă din „Operator”; oprește serverul în timpul duelului și pornește-l din nou (starea trebuie să rămână).

**Cum notezi un bug:** pagina, brandul, pasul, ce ai văzut, ce trebuia, telefonul și browserul, gravitatea (B, M, m). Bugurile de interfață sunt ale Astrei; A le duce mai departe.

## 4. Rezultatele de pe telefoanele reale

De completat la 07:30.

| # | Grav. | Telefonul și browserul | Pagina | Brandul | Pasul | Ce am văzut | Ce trebuia |
|---|---|---|---|---|---|---|---|
| | | | | | | | |
