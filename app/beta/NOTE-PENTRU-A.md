# FAIMA ULTIMATE 0122 · Predare C

## Pornire

Din directorul `faima`, rulează `bash scripts/start-beta.sh 3266`. Scriptul instalează dependențele, compilează aplicația și afișează adresa de rețea. Compilarea poate necesita internet pentru fonturi. Folosește o singură instanță pe o rețea privată de încredere. Toate ecranele citesc aceeași sesiune. Rolurile sunt demonstrative, fără autentificare.

## Verificări în Chrome și limite

Am verificat build-ul de producție la 400 × 860 pentru telefoane și la 1440 × 900 pentru proiecție. În fiecare campanie am selectat prima idee, reclama plătită cu înregistrarea A, apoi o soluție. Am verificat oferta, acceptarea din profilul fiecărui artist, cele patru aprobări, cursa, ordinea finală, comanda următoare și Gala. Am încheiat accelerat cele opt curse prin acțiunea operatorului. Separat, cursa Coca-Cola de 25 de secunde a parcurs automat cele nouă momente până la ora simulată 48, inclusiv trecerea la buget. În acea repetiție am ales B și bugetul a rămas 50.000 €.

| Campanie | Artiști | Soluția aleasă la test | Bugetul întregii campanii |
| --- | ---: | --- | ---: |
| Coca-Cola | 4 | Majorare cu 2.000 € | 52.000 € |
| Beach, Please! | 4 | Înregistrarea B | 20.000 € |
| NIBIRU | 4 | Înregistrarea B | 40.000 € |
| Banca Transilvania | 6 | Înregistrarea B | 60.000 € |
| Lidl | 5 | Înregistrarea B | 45.000 € |
| eMAG | 5 | Postare organică | 40.000 € |
| Red Bull | 6 | Înregistrarea B | 30.000 € |
| Essence | 2 | Înregistrarea B | 20.000 € |

- Toate cele 36 de profiluri au încărcat miniatura oficială a clipului. Am verificat numele, tema sezonului, fontul indicat de motor și descărcarea fiecărui card PNG la 1080 × 1920.
- Am verificat împărțirea prin `money`, fără sume individuale. Prețul și plafonul se animă separat. Dacă se alege majorarea, costul rămâne același și crește plafonul.
- Într-un test separat am blocat imaginile externe, am întrerupt accesul la starea sesiunii și am simulat răspunsuri lente și o eroare HTTP 500. Decorul local, indicatorii de așteptare și revenirea după reconectare au funcționat. Datele de pe telefoane necesită în continuare o conexiune la laptop.
- Build, TypeScript și ESLint au trecut. Verificări automate 108/108, repetiție 26/26, integrare 17/17. Radarul inclus are 89 de citiri pentru 36 de canale până la 13 decembrie, ora 01:15 în București.
- În sală mai trebuie verificate contrastul și citirea de la 10 metri pe proiectorul real și conexiunea Wi-Fi pe telefoanele fizice. Testele au folosit Chrome cu ecrane emulate, modul pe reguli și descărcare locală. Nu am publicat nimic pe platforme.

## Campaniile de pe platformă

În „Campanii” pe proiector sau în Global Records apar cele 8 campanii. Selectarea unei coperți încarcă brandul pe toate ecranele. Pe telefonul brandului atinge logoul din dreapta sus pentru aceeași alegere. Schimbarea este blocată în timpul cursei. La schimbarea distribuției, în studio selectează artistul dorit pentru codul telefonului. Duelul Essence afișează doi artiști față în față. Banca Transilvania și Red Bull au câte șase.

Am inclus în arhivă [logoul NIBIRU](https://nibiru.net/brand/icon-wordmark-white.svg) la `public/demo/logos/nibiru.svg` și sigla din antetul [essence România](https://www.essence.eu/ro-ro) la `public/demo/logos/essence.svg`. Toate cele opt logouri sunt incluse local și sunt legate în motor prin `brand.logo`.

## Momentele noi pentru juriu

- În Brand, apasă „Scrie alt brief”, scrie „o campanie despre prietenie la munte” și apasă „Vezi 24 de idei”. Fără cheie AI, rezultatul folosește regulile din motor. Brief-ul și sursa se văd pe telefon și proiector. Pentru a reveni la lista inițială, apasă „Modifică ideea”, apoi „Scrie alt brief” și „Revino la exemplu”. Proiectorul primește semnalul de citire la trimitere. Textul devine vizibil după răspunsul motorului.
- Soluțiile se aleg printr-o singură apăsare în Brand, Global Records sau în centrul proiecției. Majorarea la 52.000 € păstrează A și reclama plătită. Cei 52.000 € se împart în 49.400 € pentru creatori, 1.040 € brut pentru FAIMA și 1.560 € pentru producție. Fiecare soluție creează o versiune nouă cu aprobările resetate. Motorul 0122 confirmă înregistrarea A și după majorare.
- Pregătirea unui brand personalizat oferă 12 idei implicite. La un brief diferit se aplică aceeași generare din text ca la cele opt branduri de pe platformă.

## Repetiție pe scenă

1. Deschide `/beta` pentru pregătire și alege operatorul dacă ai nevoie de reset. Resetarea șterge campaniile, istoricul și brandurile personalizate din sesiune. Pentru intrarea completă Coca-Cola lasă brandul implicit și apasă „Intră în FAIMA” de pe telefon.
2. Deschide `/beta/duel` pe proiector și `/beta/label` pe laptopul casei de discuri. Cele două coduri din studio deschid exclusiv telefonul brandului și telefonul artistului selectat. Publicul urmărește duelul.
3. Pe `/beta/brand` scrie ideea și alege „Vara în 15 secunde”. La 50.000 € selectează „Reclamă plătită”. Înregistrarea A duce costul la 52.000 €. Alege „Măriți bugetul cu 2.000 €” pentru a păstra A sau selectează înregistrarea B ori postarea organică pentru a rămâne la 50.000 €. Trimite provocarea.
4. Pe `/beta/artist/mara`, Alex Velea deschide notificarea și apasă „Accept”. Ceilalți artiști pot răspunde pe telefoanele lor sau pot fi confirmați în Brand ori Global Records. Aprobă toate cele patru roluri pe versiunea curentă.
5. Pornește duelul din Brand sau Global Records. Durata selectată implicit este 25 s. Operatorul poate avansa până la duelul de 25 s sau poate încheia cursa direct la ora 48. Ecranul mare arată comentariul și scorurile din motor. AMI conduce la începutul cursei implicite. Alex Velea câștigă la final.
6. După animația câștigătorului, scena trece automat la „Buget”. Poți selecta și manual capitolele. Apasă „Comandă campania următoare” în Brand. Scena afișează contractul. Continuă cu Gala FAIMA, Venituri, Sezon și Pilot. Artistul poate salva cardul PNG. Global Records arată istoricul, comenzile, jurnalul și veniturile brute.
7. Revino în studio și selectează Beach, Please! pentru „Spotul de pe scenă”. Alege primul artist disponibil pe telefonul din dreapta. Schimbarea brandului păstrează sezonul, istoricul și totalurile. Pentru un brand propriu apasă „Brand nou” în studio sau pe telefonul brandului. Înainte de a crea campania folosește „Wish-list” pentru a alege 2–6 artiști în ordinea dorită. Primul apare în dreapta.

## Date și limite

- Global Records și lista de selecție includ 36 de artiști. Radarul afișează ritmul observat din instantaneul YouTube din arhivă sau „în monitorizare” acolo unde încă nu există măsurători. Vizualizările pe platforme sunt estimări. Engagementul, continuările, sezonul și contractele sunt simulate. Nu se publică pe rețele, nu se încasează bani și nu se semnează contracte juridice.
- Afișarea sursei urmează răspunsul motorului. Fără cheie AI, Coca-Cola folosește lista pregătită. Motorul oferă 24 de idei pentru fiecare dintre brandurile inițiale și 12 pentru un brand creat din nume. Pentru un brief nou, motorul încearcă generarea AI și poate reveni la idei construite din cuvintele brief-ului.
- Coperta artistului încarcă miniatura oficială a clipului YouTube. Dacă dispozitivul nu are acces la imagine, apare decorul etichetat „Vizual AI”.
- Starea campaniei se sincronizează aproximativ o dată pe secundă. Proiecția primește și indicii temporare pentru citirea brief-ului, alegerea ideii, deschiderea invitației și cardul artistului. Câmpurile în curs de editare rămân locale până la confirmare. O notificare apare în aplicația deschisă. Nu se trimit notificări de sistem.
- Singura configurație financiară a beta-ului este `MONEY_SPLIT` în `lib/beta.ts`. Interfața folosește `money`, `money.percents` și `money.note`. Pentru exemplul de 50.000 €, creatorii primesc 47.500 €, FAIMA 1.000 € brut, producția 1.500 €. Pentru 20.000 €, sumele sunt 19.000 €, 400 € și 600 €. Fanii plătesc 0 €. La o campanie săptămânală de 50.000 €, proiecția este 52.000 € brut pe an.
- Pentru un import selectiv al interfeței, transferă și directorul `public/demo/logos`, textele din `components/app/Narrator.tsx`, `app/app/label/page.tsx` și `app/app/demo/NOTE-PENTRU-A.md`. Pachetul complet conține deja aceste fișiere și motorul 0043.
