# FAIMA ULTIMATE · Predare C

## Pornire

Din directorul `faima`, rulează `bash scripts/start-beta.sh 3263`. Scriptul instalează dependențele, compilează aplicația și afișează adresa de rețea. Compilarea poate necesita internet pentru fonturi. Folosește o singură instanță pe o rețea privată de încredere. Toate ecranele citesc aceeași sesiune. Rolurile sunt demonstrative, fără autentificare.

## Repetiție pe scenă

1. Deschide `/beta` pentru pregătire și alege operatorul dacă ai nevoie de reset. Resetarea șterge campaniile, istoricul și brandurile personalizate din sesiune. Pentru intrarea completă Coca-Cola lasă brandul implicit și apasă „Intră în FAIMA” de pe telefon.
2. Deschide `/beta/duel` pe proiector și `/beta/label` pe laptopul casei de discuri. Cele două coduri din studio deschid exclusiv telefonul brandului și telefonul artistului selectat. Publicul urmărește duelul.
3. Pe `/beta/brand` scrie ideea și alege „Vara în 15 secunde”. La 50.000 € selectează „Reclamă plătită”. Înregistrarea A duce costul la 52.000 € și blochează trimiterea. B revine la 50.000 €. Trimite provocarea.
4. Pe `/beta/artist/mara`, Alex Velea deschide notificarea și apasă „Accept”. Ceilalți artiști pot răspunde pe telefoanele lor sau pot fi confirmați în Brand ori Global Records. Aprobă toate cele patru roluri pe versiunea curentă.
5. Pornește duelul din Brand sau Global Records. Durata selectată implicit este 25 s. Operatorul poate avansa până la duelul de 25 s sau poate încheia cursa direct la ora 48. Ecranul mare arată comentariul și scorurile din motor. AMI conduce la începutul cursei implicite. Alex Velea câștigă la final.
6. După animația câștigătorului, scena trece automat la „Buget”. Poți selecta și manual capitolele. Apasă „Comandă campania următoare” în Brand. Scena afișează contractul. Continuă cu Gala FAIMA, Venituri, Sezon și Pilot. Artistul poate salva cardul PNG. Global Records arată istoricul, comenzile, jurnalul și veniturile brute.
7. Revino în studio și selectează Beach, Please! pentru „Spotul de pe scenă”. Alege primul artist disponibil pe telefonul din dreapta. Schimbarea brandului păstrează sezonul, istoricul și totalurile. Pentru un brand propriu apasă „Brand nou” în studio sau pe telefonul brandului. Înainte de a crea campania folosește „Wish-list” pentru a alege 2–6 artiști în ordinea dorită. Primul apare în dreapta.

## Date și limite

- Radarul citește instantaneul YouTube din arhivă pentru cei 18 artiști. Ritmul este observat. Vizualizările pe platforme sunt estimări. Engagementul, continuările, sezonul și contractele sunt simulate. Nu se publică pe rețele, nu se încasează bani și nu se semnează contracte juridice.
- Afișarea sursei urmează răspunsul motorului. Fără cheie AI, Coca-Cola folosește lista pregătită. Motorul oferă 24 de idei pentru fiecare dintre brandurile inițiale și 12 pentru un brand creat din nume. În modul pe reguli, textul brief-ului se păstrează, iar lista vine din profilul brandului.
- Coperta artistului încarcă miniatura oficială a clipului YouTube. Dacă dispozitivul nu are acces la imagine, apare decorul etichetat „Vizual AI”.
- Starea campaniei se sincronizează aproximativ o dată pe secundă. Proiecția primește și indicii temporare pentru alegerea ideii, deschiderea invitației și cardul artistului. Câmpurile în curs de editare rămân locale până la confirmare. O notificare apare în aplicația deschisă. Nu se trimit notificări de sistem.
- Singura configurație financiară a beta-ului este `MONEY_SPLIT` în `lib/beta.ts`. Interfața folosește `money`, `money.percents` și `money.note`. Pentru exemplul de 50.000 €, creatorii primesc 47.500 €, FAIMA 1.000 € brut, producția 1.500 €. Pentru 20.000 €, sumele sunt 19.000 €, 400 € și 600 €. Fanii plătesc 0 €. La o campanie săptămânală de 50.000 €, proiecția este 52.000 € brut pe an.
- Folosește proiectul complet din această arhivă. Importul selectiv cu `merge-from.sh … C` preia numai interfața. Dacă se face acel import pe altă copie ULTIMATE, integrează și diferențele din `lib/beta.ts` și `scripts/check.sh` pentru calculele, verificările și protecția față de dublarea comenzilor din această versiune. Cifrele din vechile documente de lucru și din `/app/demo` aparțin versiunilor anterioare.
