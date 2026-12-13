# CRITICA DE DESIGN · pentru Astra · runda 2 (Fable, 13 dec, 02:10)

**Pe ce zip:** `FABLE-runda2-test-aplicatie-0136` (interfața C-0048, C-0111 și C-0130, unită de A).
**Ce am parcurs:** toate cele 8 branduri cap-coadă, prin interfață, la telefon 400×860 și proiector 1440×900; șapte brief-uri scrise de mână; brand nou; schimbarea brandului la mijlocul campaniei; un buget de 1.000.000 €.
**Capturi:** `docs/qa/capturi/runda2/` (cele vechi sunt în `capturi/runda1/`).

## Starea la 03:30, după unirea C-0320

Toate cele 6 puncte din runda „Proiectorul” (03:10) sunt făcute de Astra și verificate: brief-ul scris nu mai rămâne peste soluții, câștigătorul are poză și logo, dezvăluirea din Gală e pe tot ecranul, ideile din brief sunt trei rânduri mari, soluțiile au motivul depășirii, duelul Essence are numele pe fond închis. Din lista de la runda 2 rămân deschise doar punctul 9 (logo-ul dublu la Coca-Cola și notificarea Băncii Transilvania), nereverificat. Detaliile sunt în `RAPORT.md`, „Unirea C-0320”.

## Starea la runda 3 (03:00, zip-ul `FABLE-runda3-prezentarea-finala-0215`)

Critica de mai jos e cea de la runda 2. Din lista ei nouă:
- **Rezolvate:** punctul 3 (brandul ales intră acum pe tot ecranul, două secunde) și punctul 5 (duelul are un singur ceas, cu ora simulată pe un rând mic).
- **Neschimbate:** punctul 1 (cele 24 de pastile cu idei pe proiector) și punctul 2 (câștigătorul fără poză și fără logo). Restul nu le-am reverificat.
- **Nou, blocant pentru scenariu:** după un brief scris de juriu, citatul rămâne peste soluțiile de la „Condiții” și a treia soluție iese peste bara de jos (`capturi/runda3/01-brief-juriu-peste-solutii.jpg`; detaliile sunt în `RAPORT.md`).
- Grila „Alege brandul” din Live Studio e exact ce trebuia pentru momentul în care alege juriul.

## Pe scurt

Interfața nouă e alt produs față de cea de la 01:25. Niciuna dintre cele 8 coperți nu mai arată ca a altui brand, logo-urile sunt în culorile lor, iar soluțiile peste buget arată ca un asistent, nu ca o eroare. Ce a rămas de făcut ține de proiector: momentele în care se uită juriul (brief-ul scris de ei, câștigătorul, brandul ales) sunt încă mici sau fără chip.

## Ce s-a rezolvat din lista de la 01:25

| # vechi | Ce era | Acum |
|---|---|---|
| 1 | Doza Coca-Cola pe coperta altor cinci branduri | **Rezolvat.** Fiecare brand are coperta lui (capturile 01 și 02). |
| 2 | Logo-urile Lidl și Beach, Please! ca pătrat alb | **Rezolvat.** Toate cele 8 logo-uri apar în culorile lor, pe plăcuță. |
| 3 | Juriul alegea brandul din opt pastile de text | **Rezolvat.** Ecranul „Campanii” are opt coperți mari (captura 01). |
| 4 | NIBIRU și Essence fără logo, cu aceeași scenă | **Rezolvat.** Logo și copertă proprii. |
| 5 | Artiștii din duel fără poza lor | **Rezolvat.** Poza oficială a clipului e în fiecare rând și în grilă. |
| 6 | Brandul ales nu avea un moment de intrare | **Parțial.** Vezi punctul 3 de mai jos. |
| 7 | Essence: două rânduri și jumătate de ecran gol | **Rezolvat.** Duel față în față, cu „VS” (captura 06). |
| 8 | Eroul artistului cu benzi negre și text suprapus | **Parțial.** Benzile au dispărut; textul din clip încă se suprapune. Vezi punctul 6. |
| 9 | Două ceasuri și texte mici în duel | **Nerezolvat.** Vezi punctul 5. |
| 10 | Clasamentul nemișcat 21 de secunde | **Rezolvat de A.** Clasamentul se schimbă de 2–4 ori pe parcurs la brandurile cu patru până la șase artiști. |

## Cele patru întrebări din brief

- **Soluțiile arată ca un asistent sau ca o eroare?** Ca un asistent. Titlul „FAIMA vă propune 3 soluții”, soluția recomandată în auriu și totalul care se așază singur fac din depășire un moment bun. Lipsește doar motivul (punctul 4).
- **Momentul brief-ului?** Pe telefon e bun: brief-ul apare ca citat, iar eticheta spune sincer „din brief · reguli”. Pe proiector nu ține (punctul 1), iar ideile din reguli sunt slabe (detaliile sunt în `RAPORT.md`, pentru A).
- **Vreo copertă arată ca a altui brand?** Nu. Singura observație e la Coca-Cola, unde logo-ul apare de două ori (punctul 9).
- **Proiectorul de la 10 m?** Se citesc titlurile mari: „DUEL”, sumele, „CONFIRMATĂ”, „FAIMA vă propune 3 soluții”, numele câștigătorului. Nu se citesc: pastilele cu idei (13 px), sursa „din brief · reguli” (12 px), „Cost cu A” (13 px), numele platformelor din rânduri (12 px), formula (14 px) și eticheta „Scenariu demonstrativ” din subsol (15 px). Numele artiștilor din rândurile duelului au 18 px, la limită.

## Lista nouă, în ordinea importanței

| # | Pagina | Ce se vede acum | Ce trebuie | Captura |
|---|---|---|---|---|
| **1** | `/beta/duel` · după „Scrie alt brief” | Brief-ul juriului apare frumos, ca citat, dar sub el sunt 24 de pastile cu titluri de 13 px. De la 10 m e un perete de text, iar de aproape se văd exact titlurile slabe („Lansăm live”, „Echipe pe lansăm”). | Brief-ul mare, apoi doar primele trei idei, fiecare pe un rând lat, cu titlul la cel puțin 40 px și cârligul sub el; restul devin „+21 idei pe telefon”. | 04 |
| **2** | `/beta/duel` · câștigătorul | Coroana, numele și premiul pe un fond întunecat. Nu apare nici poza artistului, nici logo-ul brandului; toate cele 8 finaluri arată la fel. | Poza oficială a artistului, mare, în spatele numelui, și logo-ul brandului lângă „Duel câștigat”. | 05 |
| **3** | `/beta/duel` · imediat după alegerea brandului | Centrul scenei arată „ARTIȘTII · 4 artiști. 4 aplicații.”. Brandul pe care tocmai l-a ales juriul se vede doar în oglinda telefonului, cu un logo de doi centimetri. | Două secunde cu logo-ul brandului mare și numele campaniei în centru, apoi artiștii. | 08 |
| **4** | Soluțiile, pe telefon și pe proiector | Nu scrie nicăieri de ce s-a depășit bugetul. „COST CU A” e jargon, iar „+2.000 €” e o pastilă mică între două numere mari. | Un rând deasupra soluțiilor: „Reclama plătită cu înregistrarea A cere drepturi în plus: +2.000 €”, cu suma la aceeași mărime ca totalul. | 03 |
| **5** | `/beta/duel` · duelul live | Sunt tot două ceasuri: „DUEL 2:40” (ora simulată) și „LIVE 00:09” (secundele reale). De la 10 m nu se înțelege care contează. | Un singur ceas mare, cu secundele rămase; ora simulată trece într-un rând mic: „ora 2 din 48”. | 10 |
| **6** | Duelul Essence, eroul artistului | Textul ars în miniatura clipului se bate cu numele și cu scorul: „mai simte cineva asta?”, „Cu tine vreau să îmbătrânesc”, „YUKA X Andrei Ursu”, „ochi albaștri” la ADI. La YUKA nici nu se vede artista. | Un gradient dens pe jumătatea de jos a pozei și numele pe el; unde miniatura e doar text, se folosește decorul local. | 06, 07 |
| **7** | `/beta/duel`, „Campanii” · schimbarea brandului cu o campanie în lucru | Apare dialogul nativ al browserului, cu adresa serverului în titlu: „Schimbi brandul? Campania în lucru va fi înlocuită.” Pe proiector arată ca o eroare de sistem. | Aceeași întrebare în fereastra aplicației, ca la „Brand nou”, cu butoanele „Schimbă brandul” și „Rămâi”. | (fără) |
| **8** | „Campanii” · după „Brand nou” | Al nouălea brand intră pe un al treilea rând, tăiat de marginea de jos, fără derulare. Exact brandul cerut de juriu e cel care nu se vede. | La 9 sau mai multe branduri grila trece pe 5 coloane, cu coperți mai scunde, ca toate să încapă în 900 px. | 09 |
| **9** | Coperta Coca-Cola; notificarea de pe telefonul artistului | La Coca-Cola logo-ul apare de două ori, în colțul copertei și pe doză. La Banca Transilvania logo-ul din notificare e ilizibil, iar titlul trece pe două rânduri. | Coca-Cola cu un singur logo pe copertă; în notificare, numele brandului scris, cu logo-ul doar unde încape la cel puțin 28 px înălțime. | 02, 07 |
| **10** | `/beta/brand` · bugetul | Câmpul arată „50000” și „1000000”, fără puncte și fără €, pe când restul aplicației scrie „50.000 €”. | Bugetul se formatează cu puncte în timp ce se tastează, cu „€” fix în dreapta. | (fără) |

## Ce e bun și nu se atinge

- Ecranul „Campanii”: opt coperți, opt logo-uri, distribuția fiecărei campanii cu pozele artiștilor. E cel mai bun ecran pentru „juriul alege”.
- Soluțiile: recomandarea în auriu, cele trei prețuri aliniate la dreapta, „Păstrați…” pe fiecare opțiune.
- După soluție, centrul scenei cu totalul mare în verde și „Disponibil după costuri · 0 €”.
- Duelul față în față de la Essence.
- Telefonul fiecărui brand: culoarea butonului, fontul titlului și tonul sunt ale lui.
- Sumele de un milion încap fără să rupă nimic, pe telefon și pe proiector.

## Cum am verificat

Un Chrome fără fereastră, condus prin protocolul lui de depanare, a apăsat butoanele reale ale aplicației pe copia mea locală (portul 3291) și a făcut o captură la fiecare pas: 8 branduri × 20 de pași, plus brief-urile și cazurile-limită. Mărimile de text sunt cele calculate de browser la 1440×900. Nu sunt telefoane reale și nu e proiectorul din sală; acelea se verifică la 07:30.
