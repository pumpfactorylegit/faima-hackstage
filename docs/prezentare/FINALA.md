# FINALA · scenariul minut cu minut (Fable, 13 dec, 03:30 · după unirea C-0320)

Scris pe aplicația integrată la 03:25 (interfața Astrei C-0320, cu ceremonia Galei și dezvăluirea pe tot ecranul): alegerea brandului din grila „Alege brandul”, intrarea brandului, brief-ul scris de juriu, soluțiile peste buget, Red Bull cu 5 artiști și Gala cu 5 trofee. Pașii sunt verificați prin interfață pe copia mea locală, inclusiv ceremonia, cap-coadă. Tabelele din capitolul 4 depind de datele Radarului: se recalculează dacă `data/radar.real.json` se schimbă.

Durata finalei nu o știm: scenariul e pentru **5 minute**, iar la capitolul 6 e **tăietura de 3 minute**.

**Replica principală (se spune de două ori, la 0:35 și la 3:40):**
> „Un tool intern global pentru Global Records: orice brand, orice artist, aceeași platformă.”

## 1. Cine ține ce

| Cine | Dispozitivul | Adresa |
|---|---|---|
| **P** · prezentatorul | telefonul brandului | `http://<IP>:3254/beta/brand` |
| **C** · colegul | telefonul artistului | `http://<IP>:3254/beta/artist/mara`, apoi „Schimbă artistul” |
| **O** · operatorul | laptopul de pe proiector | 4 taburi, în ordinea de mai jos |

Taburile de pe laptop, de la stânga la dreapta:
1. `/app/demo` (demo-ul ghidat, povestea Coca-Cola)
2. `/beta` (Live Studio: grila „Alege brandul”, 4×2)
3. `/beta/duel` (scena FAIMA, cu cele două telefoane în oglindă)
4. `/beta/label` (panoul Global Records)

Dacă suntem doar doi pe scenă, P ține telefonul brandului, iar C ține telefonul artistului și stă lângă laptop.

## 2. Cu 15 minute înainte

1. **Build-ul, cât mai e internet:** după ultima unire, rulează o dată `bash scripts/start-beta.sh` pe laptopul de scenă. După aceea pornește și fără internet. Fără internet, pozele artiștilor cad pe decorul „Vizual AI”, iar ideile vin din reguli.
2. **Rețeaua:** hotspot de pe un telefon al echipei; laptopul și cele două telefoane pe el. Folosește IP-ul afișat de `start-beta.sh` (se schimbă la trecerea pe hotspot).
3. **Ecranele treze:** pe adresa locală browserul nu poate ține ecranul aprins. Pe ambele telefoane și pe laptop, pune blocarea automată pe „Niciodată” până după prezentare. Luminozitatea la maximum, „Nu deranja” pornit.
4. **Taburile:** deschide cele 4 taburi. În tabul 1 apasă `R` și așteaptă pasul 1.
5. **Sezonul pregătit.** Gala are 5 trofee, calculate din duelurile rulate în sesiune. Cu un singur duel, două trofee au un singur nominalizat. De aceea, înainte de scenă, O face reset și rulează trei campanii din terminal (40 de secunde):

```bash
b(){ curl -sX POST -H 'Content-Type: application/json' -d "$2" "http://localhost:3254/api/beta/$1" >/dev/null; }
b reset '{}'
for x in coca-cola banca-transilvania nibiru; do b brand/join "{\"brandId\":\"$x\"}"; b auto '{"to":"approved"}'; b duel/start '{"seconds":25}'; b duel/finish '{}'; done
```

   După asta, în „Campanii” (tabul 3) cele trei apar „încheiată”, cu câștigătorul lor, iar restul „pregătită”. Juriul poate alege oricare din cele 8, inclusiv una dintre cele trei: brandul își reia campania de la brief, iar sezonul și istoricul rămân.
6. **Test de 30 de secunde:** P apasă ceva pe telefon și se vede în oglindă pe tabul 3. Nu lăsa o campanie începută: schimbarea brandului cu o campanie în lucru scoate un dialog al browserului.
7. Terminalul rămâne deschis în `faima`, cu comenzile de la capitolul 5 într-o notiță.

## 3. Scenariul (5:00)

Eticheta „Scenariu demonstrativ · fără acord comercial atribuit” se vede pe fiecare ecran. O schimbă taburile; P vorbește; C apasă doar când e rândul lui. După fiecare schimbare de tab, O așteaptă o secundă înainte să apese: un tab din fundal se pune la zi abia când e adus în față.

| Timp | Pe proiector | Cine apasă ce | Ce spune P |
|---|---|---|---|
| **0:00–0:25** Deschiderea | Tabul 1, `/app/demo`, pasul 1: Coca-Cola intră, aplicația ei se asamblează. | Nimeni. | „Aseară ați văzut povestea asta. Coca-Cola intră în FAIMA, trimite o provocare, patru artiști Global Records se bat pe ea, iar câștigătorul ia contractul următor. Ne-ați spus că e exact tool-ul intern pe care Global Records îl caută. Azi nu mai e un demo.” |
| **0:25–0:45** „Și nu e doar Coca-Cola” | Tabul 2, `/beta`: „Alege brandul”, opt plăci mari cu logo și nume. | O: schimbă tabul. Nu apasă nimic până nu alege juriul. | „Și nu e doar Coca-Cola. Fiecare brand cu aplicația lui, 36 de artiști Global Records, fiecare cu aplicația lui. **Un tool intern global pentru Global Records: orice brand, orice artist, aceeași platformă.** Alegeți dumneavoastră un brand, de aici sau inventat de voi.” |
| **0:45–0:55** Juriul alege | Placa brandului se aprinde. Apoi, pe tot ecranul: logo-ul și „<Brandul> intră în FAIMA”, două secunde. | O: apasă placa brandului și trece imediat pe tabul 3. C: pe telefon, „Schimbă artistul”, primul artist al brandului (capitolul 4). | „<Brandul>. Telefonul lui e la mine. Telefonul artistului e la colegul meu.” |
| **0:55–1:25** Juriul scrie brief-ul | În oglinda telefonului: „Care e ideea ta?”. În centru: „FAIMA citește brief-ul…”, apoi cuvintele juriului ca citat, primele trei idei, mari, și „+21 de idei pe telefon”. | P: „Scrie alt brief”, tastează cuvintele juriului (cel mult șase), „Vezi 24 de idei”, apoi prima idee. | „Și campania o alegeți tot dumneavoastră. Spuneți-mi în câteva cuvinte ce vreți să facă artiștii.” (repetă cu voce tare ce tastează) „FAIMA face 24 de idei din cuvintele dumneavoastră. Scrie pe ecran de unde vin: acum, din reguli. O iau pe prima.” |
| **1:25–1:35** Bugetul | Bugetul campaniei și împărțirea lui. | P: „Alege condițiile”. | „Bugetul campaniei. Banii vin din campanie. Fanii nu plătesc nimic.” |
| **1:35–2:00** Asistentul FAIMA | Bugetul, costul cu reclamă plătită și motivul: „Reclama plătită cu înregistrarea A cere drepturi în plus: +2.000 €” (suma brandului ales). Dedesubt: „FAIMA vă propune 3 soluții”, cu prima în auriu, „Recomandată”. După alegere: totalul în verde, „În buget”. | P: „Reclamă plătită”. Apoi atinge soluția recomandată, „Înregistrarea B”. Apoi „Trimite provocarea”. | „Brandul mai cere ceva: reclamă plătită. Cu înregistrarea asta, depășește bugetul. FAIMA nu spune «nu se poate». Propune trei soluții: altă înregistrare, cu drepturile incluse; un buget mai mare; sau postare organică. Aleg recomandarea. Un singur tap, și campania pleacă.” |
| **2:00–2:15** Artistul acceptă | Telefonul artistului, în dreapta: oferta se deschide singură în clipa în care brandul o trimite, cu „Ce ai de făcut” în cinci pași; apoi „Ai acceptat provocarea”. | C: ține telefonul spre juriu când sosește oferta, apoi apasă „Accept participarea” (nu mai e nicio notificare de atins). P: „Acceptă” pentru ceilalți artiști. | „Provocarea a ajuns pe telefonul artistului. Acceptă. Ceilalți acceptă și ei.” |
| **2:15–2:30** Aprobările | Centrul scenei: patru bife, apoi „CONFIRMATĂ”. | P: „Aprobă” de patru ori (Brand, Manager, Partener, Titularul drepturilor). | „Patru roluri aprobă aceeași versiune. Soluția de adineauri a făcut o versiune nouă, deci aprobările au pornit de la zero. Un «da» pentru o postare nu trece drept «da» pentru reclamă.” |
| **2:30–3:00** Duelul | „DUEL”, un singur ceas cu secundele rămase; clasamentul se reordonează 25 de secunde. | P: „Pornește duelul” (durata rămâne 25 s). Nimeni nu mai apasă nimic. | „Campania e live. Artiștii postează. Iar fanii nici nu știu de FAIMA: stau pe TikTok, Instagram și YouTube ca în orice zi, dau o inimă, continuă refrenul. Ei decid duelul. Ritmul fiecărui artist e cel observat de noi pe YouTube; cursa de aici e simulată. Uitați-vă cine conduce.” (pauză) „Și cine vine din urmă.” |
| **3:00–3:15** Câștigătorul | Pe tot ecranul: logo-ul brandului, „Duel câștigat”, numele și poza câștigătorului, premiul. După vreo 7 secunde, capitolul „Buget” apare singur. | Nimeni. | „<Câștigătorul> ia <premiul brandului>.” (se citește de pe ecran) „Fanii: zero euro.” |
| **3:15–3:30** Banii revin | „COMANDĂ NOUĂ”; pe telefonul artistului, „Contract nou!”. | P: „Comandă campania următoare”. | „Și brandul comandă campania următoare cu câștigătorul. Așa revin banii, campanie după campanie.” |
| **3:30–3:50** Global Records | Tabul 4, `/beta/label`: Radarul, cei 36 de artiști, apoi „Campanii”. | O: schimbă tabul, apasă „Campanii”. | „Asta vede Global Records. Tot rosterul, cu ritmul fiecărui artist, observat pe YouTube. Fiecare campanie, fiecare aprobare, fiecare brand. **Un tool intern global: orice brand, orice artist, aceeași platformă.**” |
| **3:50–4:35** Gala FAIMA | Tabul 3, capitolul „Gala FAIMA”. Pentru fiecare trofeu: „Nominalizări”, cu trei poze, apoi câștigătorul pe tot ecranul, cu poza mare, numele și motivul; după vreo trei secunde revine în centru. „Artistul anului FAIMA” rămâne pe tot ecranul. Sus în dreapta: „01 / 05” până la „05 / 05”. Ultimul e „Marele trofeu · Artistul anului FAIMA”. | O: tabul 3, „Gala FAIMA”. P, pe telefonul brandului: „Dezvăluie câștigătorul”, apoi „Următorul trofeu”, de cinci ori (zece atingeri în total; săgeata din stânga revine un pas). | „Tot anul, fiecare campanie adună puncte. În decembrie vine Gala FAIMA. Cinci trofee, din cifrele campaniilor.” (citește de pe ecran, câte unul, fără pauze lungi) „Engagementul anului… Comunitatea anului… Duelul anului… Brandul anului: <brandul ales de juriu>, pentru că a comandat din nou.” (pauză) „Și marele trofeu, Artistul anului FAIMA: <numele>.” |
| **4:35–4:55** Închiderea | După ultimul trofeu: „TOATĂ LUMEA CÂȘTIGĂ”, cu cele patru rânduri, și „Cu ce brief începem?”. | P: „Finalul Galei” (butonul e și pe proiector, jos în dreapta). | „Toată lumea câștigă: platformele primesc engagement, artiștii primesc bani, contracte și trofee, brandurile revin la câștigători, iar fanii nu plătesc nimic. Propunem un pilot de 30 de zile: un brand, Global Records, trei briefuri. Cu ce brief începem?” |

Rămân 5 secunde. Dacă juriul întârzie la alegere sau la brief, O sare peste tabul Global Records, iar P spune replica principală peste Gală.

### Dacă juriul nu alege un brand
P așteaptă 5 secunde, apoi: „Atunci luăm sponsorul oficial.” O apasă Coca-Cola. Fiind rulată în sezonul pregătit, își reia campania de la brief. C rămâne pe Alex Velea.

### Dacă juriul nu dictează un brief
P așteaptă 3 secunde, apoi: „Atunci iau brief-ul brandului.” Apasă direct „Vezi 24 de idei”. Replica devine: „Platforma îi dă 24 de idei pe tonul lui.” Câștigi 15 secunde.

### Dacă juriul dictează ceva lung sau fără sens
P tastează doar tema, în trei până la șase cuvinte („prietenia la munte”, nu toată fraza). Dacă brief-ul nu are niciun cuvânt folositor, aplicația arată lista brandului, cu eticheta „lista brandului · brief prea scurt”; P spune: „E prea scurt, îi dau ideile brandului.”

### Dacă juriul vrea să aleagă el soluția
P îl lasă: „Pe care o alegeți?” Toate trei duc la o campanie care pleacă. La „Măriți bugetul”, împărțirea banilor se recalculează pe bugetul nou; P nu comentează suma.

## 4. Brandurile din beta: ce se vede la fiecare

Reverificat la 03:15 pe aplicația integrată, cu dueluri de 25 s lăsate să se încheie singure. Sumele sunt exemplu. Cu „Reclamă plătită” și înregistrarea A costul crește cu 4% și apar cele 3 soluții.

| Brandul | Campania (prima idee din lista brandului) | Bugetul campaniei | Costul cu A | Premiul duelului |
|---|---|---|---|---|
| Coca-Cola | Vara în 15 secunde | 50.000 € | 52.000 € | contractul următor cu Coca-Cola |
| Beach, Please! | Spotul de pe scenă | 20.000 € | 20.800 € | un spot pe scena Beach, Please! |
| NIBIRU | Seara NIBIRU | 40.000 € | 41.600 € | o seară pe scena NIBIRU |
| Banca Transilvania | Refrenul BT Pay | 60.000 € | 62.400 € | concertul BT Pay de pe scena NIBIRU |
| Lidl | Picnicul de pe plajă | 45.000 € | 46.800 € | campania de vară Lidl |
| eMAG | Livrat în 24 de ore | 40.000 € | 41.600 € | campania de toamnă eMAG |
| Red Bull | Noaptea de studio | 30.000 € | 31.200 € | o sesiune de studio Red Bull |
| Essence | Duelul de look | 20.000 € | 20.800 € | campania de vară Essence |

Artiștii fiecărei campanii, fără nicio sumă lângă ei:

| Brandul | Artiștii (primul = telefonul lui C) | Conduce până în ultimele secunde | Câștigă |
|---|---|---|---|
| Coca-Cola | Alex Velea, Zodier, Irina Rimes, AMI | AMI | Alex Velea |
| Beach, Please! | Nicole Cherry, ROXEN, KILLA FONIC, Florian Rus | KILLA FONIC | Florian Rus |
| NIBIRU | Andrei Bănuță, Erika Isac, Majii, HOLY MOLLY | HOLY MOLLY | Andrei Bănuță |
| Banca Transilvania | INNA, Carla's Dreams, The Motans, Alina Eremia, ANTONIA, Minelli | Minelli | INNA |
| Lidl | Olivia Addams, Cezar Guna, DJ Project, DOMINO, RANDI | Cezar Guna | DJ Project |
| eMAG | EMAA, STEFANIA, IRAIDA, Eva Timush, Bianca Dragomir | EMAA | Eva Timush |
| Red Bull | ADI, Andrei Ursu, Gran Error, SICKOTOY, Vescan | Gran Error | Vescan |
| Essence | YUKA, Bastien | Bastien | YUKA |

Ce se schimbă pe scenă în funcție de brand:
- **Câți artiști acceptă:** P apasă „Acceptă” pentru toți în afară de primul (1 la Essence, 3 la cele cu patru artiști, 4 la Lidl, eMAG și Red Bull, 5 la Banca Transilvania). La 5–6 artiști, P spune replica în timp ce apasă.
- **Cine câștigă:** câștigătorul trece în față abia în ultimele secunde, la toate brandurile. La Beach, Please!, Lidl, eMAG și Red Bull câștigătorul nu e artistul de pe telefonul lui C; pe proiector, telefonul din dreapta trece singur pe câștigător.
- **Essence** are doi artiști, față în față, cu „VS”. P spune „duel față în față”.
- **Brief-ul scris de juriu** schimbă numele campaniei (de exemplu „Prietenia la munte în 15 secunde”), nu și artiștii, bugetul sau câștigătorul.

### Trofeele Galei, cu sezonul pregătit

**Recalculate la 07:30, cu Radarul înghețat (`data/RADAR-INGHETAT`),** pe aplicația integrată, cu sezonul din capitolul 2 (Coca-Cola, Banca Transilvania, NIBIRU) și cu brandul juriului rulat live, cu „Comandă campania următoare”. Toate sunt etichetate „simulat”. P le citește de pe ecran; tabelul e pentru repetiție.

| Brandul ales de juriu | Engagementul anului | Comunitatea anului | Duelul anului | Brandul anului | Artistul anului FAIMA |
|---|---|---|---|---|---|
| Coca-Cola | Minelli | Alex Velea | Alex Velea | Coca-Cola | Alex Velea |
| Beach, Please! | Minelli | Alex Velea | Alex Velea | Beach, Please! | Alex Velea |
| NIBIRU | Minelli | Alex Velea | Alex Velea | NIBIRU | Andrei Bănuță |
| Banca Transilvania | Minelli | Alex Velea | Alex Velea | Banca Transilvania | INNA |
| Lidl | Minelli | Alex Velea | Alex Velea | Lidl | Alex Velea |
| eMAG | Minelli | Alex Velea | Alex Velea | eMAG | Alex Velea |
| Red Bull | Minelli | Alex Velea | Alex Velea | Red Bull | Alex Velea |
| Essence | Minelli | Alex Velea | Alex Velea | Essence | Alex Velea |

- **Brandul anului e mereu brandul ales de juriu**: e singurul care a comandat din nou. E cea mai bună replică a ceremoniei.
- Fără sezonul pregătit (doar duelul juriului), „Duelul anului” și „Brandul anului” au câte un singur nominalizat. Ceremonia merge, dar e subțire.
- **La 07:30 câștigătorii duelurilor din tabelul de mai sus au ieșit la fel** (Alex Velea, Florian Rus, Andrei Bănuță, INNA, DJ Project, Eva Timush, Vescan, YUKA). Coloana „conduce la început” nu a fost reverificată: se citește de pe ecran.
- **Tabelele de aici depind de datele Radarului.** Între 02:15 și 02:38 Radarul s-a actualizat și s-au schimbat câștigătorul de la eMAG și „Engagementul anului”. Radarul trebuie înghețat înainte de repetiția de la 08:30; dacă se mai schimbă după aceea, tabelele se recalculează.

## 5. Planul B, pas cu pas

Regula: dacă ceva nu răspunde în 3 secunde, P continuă să vorbească, iar O apasă. Nimeni nu spune „stați puțin”.

Din tabul 2 (`/beta`), butonul „Operator” duce fluxul direct la orice pas: Brand înscris, Idei generate, Campanie creată, Invitații trimise, Artiști confirmați, Aprobări complete, Duel live · 25 s. Aceleași lucruri din terminal (portul 3254), cu funcția `b` din capitolul 2:

```bash
b brand/join '{"brandId":"lidl"}'     # coca-cola, beach-please, nibiru, banca-transilvania, lidl, emag, red-bull, essence
b auto '{"to":"sent"}'                # provocarea trimisă (dacă e peste buget, alege singur înregistrarea B)
b auto '{"to":"accepted"}'            # toți artiștii au acceptat
b auto '{"to":"approved"}'            # cele 4 aprobări
b auto '{"to":"duel"}'                # duelul de 25 s
b duel/finish '{}'                    # închide duelul acum
b campaign/next '{}'                  # comanda nouă
```

| Pasul | Ce poate pica | Ce face O | Ce spune P între timp |
|---|---|---|---|
| Deschiderea | `/app/demo` nu e pe pasul 1 | `R` în tabul 1. | Începe direct replica. |
| Juriul alege | Placa nu răspunde | Tabul 3, „Campanii”, apasă coperta brandului acolo. Sau `brand/join` din terminal. | „Orice brand, aceeași platformă.” |
| Juriul alege | Juriul se răzgândește după ce campania a început | Apasă noul brand, din tabul 2 sau din „Campanii”; aplicația întreabă „Schimbi brandul?”; apasă „Schimbă”. | „Aceeași platformă, alt brand.” |
| Juriul alege (OPȚIONAL, momentul „juriul inventează brandul”; se confirmă la testul de la 07:30) | Juriul cere un brand care nu e pe listă | „Brand nou” în tabul 2, scrie numele. Platforma îi face aplicația și 12 idei. În „Campanii” apare al nouălea, pe 5 coloane. | „Hai să-l facem.” |
| Brief-ul | Telefonul nu răspunde la „Vezi 24 de idei” | „Operator”, „Idei generate”: vin ideile brandului. | „Platforma îi dă 24 de idei pe tonul lui.” |
| Brief-ul | Ideile ies ciudat | Nimic. P alege a doua sau a treia idee, nu prima. | „Sunt din reguli, cum scrie pe ecran. Cu AI-ul pornit scrie «AI live».” |
| Soluțiile | După un brief scris de juriu, pe proiector mai rămâne ceva din ecranul cu idei | Reîncarcă tabul 3 (`Cmd+R`). Bugul din zip-urile de dinainte de C-0320 e reparat; rândul rămâne ca plasă de siguranță. | Vorbește despre buget cât se reîncarcă pagina (o secundă). |
| Soluțiile | Nu apar cele 3 soluții | P apasă „Varianta B” pe telefon. Sau „Operator”, „Invitații trimise”. | „Cu înregistrarea B, drepturile sunt incluse.” |
| Artistul acceptă | Telefonul lui C nu arată notificarea | P apasă „Acceptă” și pentru primul artist. Sau „Artiști confirmați”. | „Artiștii acceptă din aplicația lor.” |
| Aprobările | Butoanele „Aprobă” întârzie | „Aprobări complete”. | „Patru roluri, aceeași versiune.” |
| Duelul | Nu pornește | „Operator”, „Duel live · 25 s”. | „Campania e live.” |
| Duelul | Trece de 30 s și nu se încheie | „Operator”, „Încheie duelul”. | „Și avem câștigătorul.” |
| Banii revin | „Comandă campania următoare” nu răspunde | `b campaign/next '{}'`. Fără comandă, „Brandul anului” nu mai e brandul juriului: P nu promite asta dinainte. | Trece la Global Records. |
| Global Records | Tabul 4 e gol sau vechi | Reîncarcă tabul. Dacă tot nu merge, sare la Gală. | Spune replica principală pe tabul 3. |
| Gala | Telefonul lui P nu răspunde la „Dezvăluie câștigătorul” | Aceleași butoane sunt în centrul tabului 3: O apasă acolo, în ritmul lui P. | Citește trofeele de pe ecran. |
| Gala | Ceremonia a rămas la mijloc de la o repetiție sau serverul a fost repornit | Poziția ceremoniei e ținută în memoria serverului: O închide Gala („Închide Gala” sau X) și o redeschide din capitolul „Gala FAIMA”; pornește de la primul trofeu. | „Cinci trofee, din cifrele campaniilor.” |
| Gala | Nu mai e timp pentru toate cinci | P apasă repede prin primele trei, fără să le citească, și se oprește la „Brandul anului”. | „Trei trofee pentru artiști… și Brandul anului.” |
| Gala | Sezonul nu a fost pregătit | Nimic. | Citește doar „Brandul anului” și „Artistul anului FAIMA”. |
| Oricând | Un telefon iese din rețea | Continuă doar din „Operator”; oglinzile de pe tabul 3 arată tot fluxul. | Nu pomenește telefonul. |
| Oricând | Pozele artiștilor nu se încarcă (fără internet) | Nimic: apare decorul „Vizual AI”. | Nimic. |
| Oricând | Serverul se oprește | `bash scripts/start-beta.sh`. Starea se păstrează, inclusiv sezonul. Pornește direct, fără compilare. Între timp, tabul 1. | Continuă pe demo-ul ghidat. |
| Oricând | Rețeaua cade complet | Tabul 1, `/app/demo`, cu `→` până la Gală. Merge singur, pe laptop. | „Vă arăt campania Coca-Cola cap-coadă”, apoi replica principală și Gala. |

## 6. Finala în 4:00 (cea de pe scenă)

Regulamentul dă 4 minute, nu 5. Scenariul de la cap. 3 rămâne valabil ca text; aici e ritmul. **Calculată din durate, nu repetată cu voce tare: se confirmă cu cronometrul la 08:30.** Replicile vorbite însumează cel mult 430 de cuvinte; restul e timp în care vorbește ecranul.

| Timp | Momentul | Ce se taie față de 5:00 | Criteriul |
|---|---|---|---|
| 0:00–0:15 | Fraza ideii: „Brandurile plătesc. Artiștii se bat. Fanii decid. Gala încununează.” Juriul alege brandul. | Introducerea despre echipă. | Originalitate |
| 0:15–0:40 | Aplicația brandului apare pe loc. Juriul dictează un brief de 3–6 cuvinte. „Vezi 24 de idei.” | Citirea ideilor: se arată lista, se alege prima. | Funcționalitate |
| 0:40–1:05 | Bugetul. Reclamă plătită: peste buget. „FAIMA vă propune 3 soluții.” Una e aleasă, totalul revine în verde. | Explicația despre drepturi: o singură frază. | Aplicabilitate |
| 1:05–1:30 | Artistul acceptă de pe telefon. Patru aprobări. „CONFIRMATĂ.” | Replica despre versiuni: „O schimbare le reia pe toate.” | Funcționalitate |
| 1:30–2:00 | Duelul, 25 de secunde. „Fanii nici nu știu de FAIMA. Stau pe TikTok ca în orice zi. Engagement-ul lor decide.” | Nimic. E momentul filmului. | Impact |
| 2:00–2:20 | Câștigătorul pe tot ecranul. Banii: 95 / 2 / 3. „Fanii: zero euro.” | Citirea fiecărei felii. | Impact |
| 2:20–2:30 | „Comandă campania următoare.” „Așa revin banii.” | | Impact |
| 2:30–2:50 | Panoul Global Records: Radarul observat pe YouTube, apoi „Campanii”. „Un tool intern pentru Global Records.” | Profilurile de artist. | Aplicabilitate |
| 2:50–3:30 | Gala: cinci trofee, câte 8 secunde. Se rostește doar numele câștigătorului. | Motivul fiecărui trofeu: e scris pe ecran. | Prezentare |
| 3:30–3:55 | „Toată lumea câștigă.” Pilot de 30 de zile. „Echipa MrPLENTY e gata să construiască FAIMA cu Global Records. Cu ce brief începem?” | | Impact |

Rezerva e de 5 secunde. Dacă juriul întârzie la brand sau la brief: sari peste panoul Global Records (2:30–2:50) și spune replica lui peste Gală. Dacă tot nu ajunge timpul: dezvălui doar primul și ultimul trofeu.

### Fraza care leagă demo-ul de produs (se spune o singură dată, la început)
„Aseară ați văzut ideea, într-un demo regizat pe Coca-Cola. Azi aceeași idee e un produs: alegeți dumneavoastră brandul și spuneți-ne ce brief să scriem.”

Atât. Nu enumerăm ce am construit; se vede. Dacă întreabă cineva ce s-a schimbat de aseară, răspunsul e tabelul „De la demo la produs” din README și din prezentare: orice brand în loc de unul, juriul conduce în loc de noi, trei soluții în loc de una, 36 de artiști în loc de patru, trei ecrane sincronizate, Gala ca ceremonie, panoul Global Records.

### FĂRĂ TELEFOANE PE SCENĂ (decizia căpitanului, 08:35)
Prezentarea se ține **doar de pe laptop, pe proiector**, cu ghidul de mai jos. Nu mai e nevoie de telefonul brandului și de telefonul artistului în mână, nici de hotspot, nici de coduri QR. Cele două aplicații se văd oricum pe ecran, una lângă alta, și își răspund în direct: ce face brandul în stânga apare la artist în dreapta.

Ce înseamnă asta pentru restul documentului: unde scrie „C apasă pe telefon” sau „P scrie pe telefonul brandului”, pasul se face din banda ghidului, cu săgeata dreapta. O singură persoană poate ține toată prezentarea. „Momentul cu două telefoane” de mai jos rămâne doar ca rezervă, dacă vreți totuși să-l arătați.

### PREZENTAREA INTERACTIVĂ: tutorialul de pe proiector (varianta principală, la zi 08:50)
Se deschide `/beta/duel`. Arată ca tutorialul unui joc și se conduce cu **săgeata dreapta** (sau Enter). Fiecare apăsare face un pas adevărat în aplicație, prin același API ca telefoanele.

**Cum arată:**
- **Deschiderea:** logo-ul FAIMA, mare, urcă și lasă loc unui mesaj într-un chenar luminos: „Bun. Hai să alegem un brand.”
- **La fiecare pas, titlul lovește mare pe ecran**, o secundă, apoi coboară în banda de jos.
- **Un reflector sare exact pe lucrul care se apasă**, cu o etichetă cu săgeată („Brandul apasă aici”), iar restul ecranului se întunecă.
- **Scena se mută:** când pasul e la brand, telefonul brandului vine în mijlocul ecranului și crește; când oferta ajunge la artist, telefonul brandului se retrage și vine cel al artistului.
- Culoarea chenarului e culoarea brandului ales.

| Pas | Titlul de pe ecran | Unde sare reflectorul | Ce apeși | Cine hotărăște |
|---|---|---|---|---|
| 01 | „Bun. Hai să alegem un brand.” | grila de branduri | →, apoi un brand (sau „Brand nou”) | **juriul** |
| 02 | „<Brandul> intră în FAIMA.” | câmpul de brief, pe telefonul brandului | scrii brief-ul în bandă, apoi → | **juriul dictează** |
| 03 | „24 de idei, din brief-ul lui.” | ideile, în mijloc | → | |
| 04 | „Buget: … €.” | butonul „Reclamă plătită” | → | |
| 05 | „Peste buget: … €.” | cele trei soluții | una din cele trei, din bandă | **juriul alege** |
| 06 | „În buget: … €.” | butonul „Trimite provocarea” | → | |
| 07 | „Oferta a ajuns la artist.” | telefonul artistului, care vine în mijloc | → („Deschide oferta”) | |
| 08 | „Știe exact ce are de făcut.” | butonul „Accept participarea” | → | |
| 09 | „Patru roluri, aceeași versiune.” | butonul fiecărui rol, pe rând | → de patru ori | |
| 10 | „Campanie confirmată.” | „Pornește duelul” | → | |
| 11 | „Duelul e live.” | clasamentul, în mijloc | nimic, 25 de secunde | |
| 12 | „<Câștigătorul> câștigă.” | (câștigătorul, pe tot ecranul) | → („Comandă campania următoare”) | |
| 13 | „Banii revin. În fiecare zi.” | „Deschide Gala FAIMA” | →, apoi butoanele Galei | |

Replica de sub titlu e chiar ce spune P; nu trebuie ținută minte. „Ascunde” scoate tutorialul; butonul „Ghid” îl aduce înapoi. Pe telefoane nu apare.

Parcurs cu săgeata pe o copie separată a serverului (08:43): pașii 01–09 cu Lidl, cu reflectorul pe ținta corectă la fiecare; pașii 10–13 au fost parcurși la 08:22, înainte de reflector, cu aceleași acțiuni. **Înainte de scenă: o repetiție cap-coadă pe laptopul de prezentare, la rezoluția proiectorului.**

### Momentul cu două telefoane (nou, 08:15)
P apasă „Trimite provocarea” pe telefonul brandului. În aceeași secundă, telefonul lui C (artistul) deschide singur oferta. P spune: „Brandul a trimis. Artistul a primit, acum, cu tot ce are de făcut.” C arată telefonul și apasă „Accept participarea”. E cel mai simplu mod de a arăta că e un produs, nu un film: două telefoane care își răspund.

În duel, telefonul brandului arată engagement-ul adus de fiecare artist, pe platforme. P: „Brandul vede live ce aduce fiecare artist.”

### Taburile de azi (înlocuiesc lista din cap. 1)
1. `/beta/deck?p=0`: filmul, apoi cele 19 slide-uri (săgeata dreapta).
2. `/beta/duel`: proiectorul, cu ghidul. De aici se face toată partea live.
3. `/beta/label`: panoul Global Records.
4. `/app/demo`: rezerva, dacă pică tot.

Totul rulează pe laptop, la `localhost`. Nu depinde de rețeaua din sală.

### Filmul are 90 de secunde: două variante, căpitanul alege
Filmul plus demo-ul complet nu încap în 4:00. Demo-ul singur, până la Gală, ia vreo 3:30.

**Varianta A, recomandată: fără film pe scenă, 4:00 live.** Juriul a văzut deja filmul în predare. E tabelul de mai sus. Dacă organizatorii lasă filmul să ruleze înaintea celor 4 minute, cu atât mai bine.

**Varianta B: filmul (1:30) + 2:30 live.** Merge doar cu butonul „Operator” pentru pașii de mijloc.

| Timp | Momentul | Cum câștigi timp |
|---|---|---|
| 0:00–1:30 | Filmul, `/beta/deck?p=0`. Nimeni nu vorbește peste el. | |
| 1:30–1:50 | Juriul alege brandul și dictează brief-ul. „Vezi 24 de idei.” Alegi prima. | Brief de 3–4 cuvinte. |
| 1:50–2:05 | Reclamă plătită: peste buget, trei soluții, una aleasă. | O singură frază. |
| 2:05–2:15 | Artistul acceptă pe telefon. „Operator” duce campania la „aprobată”. | Nu apeși cele patru aprobări una câte una. |
| 2:15–2:45 | Duelul, 25 de secunde. Replica despre fani. | |
| 2:45–3:00 | Câștigătorul, banii, „Comandă campania următoare”. | Fără panoul Global Records; îl pomenești în replică. |
| 3:00–3:40 | Gala: dezvălui primul și ultimul trofeu, apoi „Finalul Galei”. | Celelalte trei se trec cu câte o apăsare, fără replică. |
| 3:40–3:55 | „Toată lumea câștigă. Cu ce brief începem?” | |

### Briefuri pe care le poate dicta juriul (testate la 07:45)
Ideile nu mai sunt 24 de șabloane cu tema lipită în ele. Aplicația recunoaște ce cere brief-ul și alege din 14 feluri de cerere. Ce apare primul:

| Brief-ul | Primele idei |
|---|---|
| „vrem engagement pe pagină” | Ultimul cuvânt e al fanilor · Preluarea paginii · Răspunde cu un duet |
| „mai mulți urmăritori pe TikTok” | Preluarea paginii · Ușa din culise · Adu un prieten |
| „lansăm un produs nou de Crăciun” | Cutia surpriză · Imnul lansării · Calendarul de sărbători |
| „vrem să vindem mai mult în magazine” | O zi cu produsul · Trucul artistului · Ediția artistului |
| „vrem ca tinerii să ne cunoască” | Primul meu clip · Gluma campaniei · Trendul nostru |
| „o campanie de vară pe plajă” | Refrenul verii · Drumul spre mare · Vara în oraș |
| „descărcări pentru aplicația noastră” | Deschide și vezi · Trei atingeri · Pagina artistului |
| „un imn pentru brandul nostru” | Aceeași piesă, alt stil · Imnul <brandului> · Versul lipsă |
| „ceva viral” | Semnul campaniei · Refrenul care rămâne · Din oraș în oraș |
| „o campanie despre prietenia la munte” | Prietenia la munte în 15 secunde · Duelul: prietenia la munte |
| „mulțumim clienților fideli” | Fanul anului · Povestea de la început · Clientul din clip |
| „Black Friday” | Testul artiștilor · Raftul fanilor · Ediția artistului |

Ordinea exactă se schimbă cu fiecare cuvânt din brief, deci **titlul ideii se citește de pe ecran**. Un brief fără sens („asdf”, „ceva bun”) primește lista brandului, cu eticheta „brief prea scurt”: P spune „E prea scurt, iau ideile brandului.”

## 6b. Tăietura de 3 minute

Păstrăm alegerea juriului, soluțiile, acceptul de pe telefon, duelul și două trofee.

| Timp | Ce rămâne | Ce se taie |
|---|---|---|
| 0:00–0:10 | Deschiderea, cu primele două fraze, pe pasul 1 din demo. | Restul deschiderii. |
| 0:10–0:30 | „Și nu e doar Coca-Cola”, replica principală, juriul alege, intrarea brandului. | |
| 0:30–0:45 | „Vezi 24 de idei” cu brief-ul brandului, prima idee, „Alege condițiile”. | Brief-ul scris de juriu. P îl oferă la întrebări: „Vreți să scrieți dumneavoastră un brief?” |
| 0:45–1:05 | „Reclamă plătită”, cele 3 soluții, recomandarea, „Trimite provocarea”. | |
| 1:05–1:20 | C apasă „Accept”. O apasă „Operator”, „Aprobări complete”. | Acceptările și aprobările apăsate una câte una. |
| 1:20–1:50 | Duelul de 25 s. | |
| 1:50–2:10 | Câștigătorul, „Comandă campania următoare”. | |
| 2:10–2:55 | Gala: P apasă repede prin primele trei trofee, apoi citește „Brandul anului” și „Artistul anului FAIMA”; „Finalul Galei”, replica principală, „Cu ce brief începem?”. | Tabul Global Records și citirea primelor trei trofee. |

## 7. Criteriile juriului: unde le atingem

| Criteriul | Momentul | Ce vede juriul |
|---|---|---|
| **Impact · 30** | 0:25, 3:30, 3:50 | Brandurile și tot rosterul Global Records pe aceeași platformă; banii revin la fiecare campanie; un sezon întreg care se termină la Gală; fanii nu plătesc. |
| **Funcționalitate · 25** | 0:45–3:30 | Brandul ales de juriu și brief-ul scris de juriu, rulate live pe două telefoane: idei, buget, soluții peste buget, versiuni, patru aprobări, duel, comandă nouă. Nimic filmat. |
| **Originalitate · 20** | 1:35, 2:30, 3:50 | Asistentul care propune soluții în loc să blocheze; campania ca duel între artiști; cinci trofee calculate din campaniile rulate. |
| **Aplicabilitate · 15** | 3:30, 4:35 | Panoul intern Global Records cu date publice observate; pilotul de 30 de zile cu un brand și trei briefuri. |
| **Prezentare · 10** | tot | O singură poveste, o singură replică repetată, juriul alege brandul și scrie brief-ul, închidere cu întrebare. |

## 8. Ce spunem și ce nu spunem

- **Real:** Radarul (date publice YouTube, etichetat „observat”), regulile de buget, soluțiile, versiunile și aprobările, sincronizarea între telefoane.
- **Simulat:** cursa din duel, engagement-ul, continuările fanilor, sezonul și trofeele Galei. **Exemplu:** toate sumele.
- **Ideile din brief** vin acum din reguli și scrie asta pe ecran („din brief · reguli”). Spunem „AI live” doar dacă eticheta de pe ecran spune „AI live”.
- **Aplicațiile** brandurilor și ale artiștilor sunt făcute din reguli („Personalizare · reguli”).
- **Acceptul artistului e pentru participare.** Condițiile (postare sau reclamă, înregistrarea, bugetul) se aprobă pe versiune, de cele patru roluri. Dacă se schimbă condițiile, se reiau aprobările, nu acceptul.
- Campaniile sunt **scenarii demonstrative, fără acord comercial atribuit**. Dacă întreabă cineva de branduri: organizatorii ne-au cerut să le integrăm și ne-au dat permisiunea.
- **Nicio sumă lângă un artist.** Nici pe scenă, nici la întrebări. La trofee se citesc numele și motivul, niciodată bani.
- **Fanii** nu plătesc, nu folosesc aplicația și nici nu trebuie să știe de FAIMA: sunt engagement obișnuit pe TikTok, Instagram și YouTube. Juriul nu scanează nimic.
- **Procentele** nu sunt subiectul. Dacă întreabă: „Sunt exemplu, se stabilesc cu partenerii.”
- Nu apare nicio cheie și niciun terminal pe proiector.

## 9. Repetiția de la 08:30

1. Cronometru pornit la prima replică. Ținta: 4:55.
2. Sezonul pregătit înainte de fiecare trecere (comenzile din capitolul 2).
3. Patru treceri: Coca-Cola (rezerva), Essence (doi artiști), Banca Transilvania (șase artiști) și un brand ales de altcineva din echipă, cu un brief dictat de el, fără să-l anunțe dinainte.
4. La fiecare trecere se încearcă altă soluție: înregistrarea B, „Măriți bugetul”, postarea organică.
5. La fiecare trecere, O simulează o pană (oprește Wi-Fi-ul pe telefonul lui C la „Accept”) și se exersează planul B.
6. După ultima trecere: reset, sezonul pregătit din nou, iar O confirmă cu voce tare că în „Campanii” trei branduri sunt „încheiată” și cinci „pregătită”.
