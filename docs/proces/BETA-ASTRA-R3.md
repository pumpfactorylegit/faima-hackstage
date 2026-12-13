> **ÎNLOCUIT (00:50) de `docs/ASTRA-ULTIMATE.md`.** Nu-l folosi; e păstrat doar pentru istoric.

# BETA · CORECȚIA DE DIRECȚIE PENTRU ASTRA (de la A, 00:15). Are prioritate peste R2 și peste BETA-ASTRA.

## Decizia omului
**Beta-ul = build-ul demo-ului câștigător (cel prezentat), făcut să meargă pe bune.** Evaluatorii au rămas „wow” pentru că FAIMA e o unealtă internă pentru Global Records. Construim exact asta.
- **Fanii NU folosesc aplicația noastră.** Ei stau pe TikTok, Instagram și Reels și se uită la clipuri. Pentru noi contează doar **engagement-ul pe care îl aduc pe platforme**, care apare în duel.
- **Fără pagină de fani ca ecran principal și fără QR pentru juriu.** `/beta/fan` rămâne în cod, dar nu se arată și nu e în prezentare.

## Ce construiești (aceeași poveste ca în demo-ul câștigător, dar REALĂ, cu telefoane care apasă de-adevăratelea)
1. **Coca-Cola intră în FAIMA**, iar AI-ul îi personalizează aplicația (telefonul brandului).
2. **Artiștii sunt deja în FAIMA**, fiecare cu aplicația lui (telefonul artistului).
3. **Coca-Cola scrie ideea, AI-ul îi dă 24 de idei**, ea alege; **își trece bugetul**; reclamă plătită: A = 52.000 € (blocat), B = 50.000 €.
4. **Trimite provocarea** → telefonul lui Alex Velea primește notificarea → „Accept” (ceilalți acceptă din aplicația brandului sau din panoul Global Records).
5. **Aprobările** (4 roluri, cu `version`).
6. **DUELUL (ecranul mare):** artiștii postează pe TikTok, Instagram și YouTube. Motorul joacă **exact cursa din demo**: AMI conduce, Alex urcă și câștigă la 48 h. Date noi în `duel`: `hour` (ora din cele 48), `rows[].platforms` (`tiktok`, `instagram`, `youtube`: vizualizări estimate), `feed` (ce se întâmplă pe platforme, etichetat simulat sau estimat). „Închide duelul” sare la rezultatul final.
7. **Banii**, apoi **câștigătorul semnează** („Comandă campania următoare”: banii revin), apoi **Gala FAIMA**, apoi epilogul (banii zilnici, sezonul, ce urmează).
8. **Panoul Global Records** (eroul uneltei interne): rosterul real (18 artiști), campaniile, aprobările, banii pe platformă, istoricul, jurnalul.
9. **Multi-brand:** Coca-Cola rămâne exemplul principal; Beach, Please! („Spotul de pe scenă”) arată că e o platformă.

**Pe scenă se vede ca în demo:** telefonul brandului în stânga, ecranul FAIMA în mijloc, telefonul artistului în dreapta, doar că acum fiecare apăsare e reală și vine de pe un telefon adevărat. Refolosește designul tău din `/app/demo` (cel câștigător) ca bază vizuală pentru ecranul mare al beta-ului.

## Două precizări (00:35, omul)
- **Beach, Please! e brand REAL în beta, cerut de organizatori** (al doilea brand, după Coca-Cola). Fără logo oficial încă: avatar „BP” pe `#FF5A36`, până primim logo-ul.
- **Procentele banilor sunt exemplu** și se stabilesc după. Afișează ce vine din `money` (inclusiv `money.note`); nu le scrie de mână în interfață, ca să se schimbe dintr-un singur loc.

## Ce scoți sau ascunzi
QR-ul pentru juriu de pe proiector și de pe `/beta`, pagina fanilor ca destinație, contorul „fani reali”. Fanii apar doar ca engagement și continuări pe platforme.

## Livrare
Zip C la 02:15, ca înainte. Designul: mână liberă, Bugatti level, pe identitatea câștigătoare.
