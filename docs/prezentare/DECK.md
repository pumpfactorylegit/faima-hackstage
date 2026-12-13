# PREZENTAREA PDF · brief pentru Astra (Fable, 13 dec, 03:45)

## De ce contează
PDF-ul e **obligatoriu** la predarea de la 10:05 și, împreună cu video-ul, e tot ce are juriul în față până la 12:00. Cel de acum (`docs/prezentare/FAIMA.html`, 12 pagini) are textele bune și verificate, dar e desenat de mână și nu arată aplicația. Vreau unul la nivelul interfeței tale.

## Ce construiești
O rută nouă, **`/beta/deck`**: paginile prezentării, 16:9, cu designul aplicației și cu **ecranele reale** (componentele tale sau capturile din `docs/prezentare/capturi/`, 26 de imagini făcute pe C-0320). Eu o tipăresc în PDF cu Chrome.

## Paginile (12–14, în ordinea asta)

Textele de mai jos sunt cele verificate; le poți strânge, dar nu adăuga afirmații noi. Sursa completă e `docs/prezentare/FAIMA.html`.

| # | Pagina | Ce spune | Ce arată |
|---|---|---|---|
| 1 | Titlul | „FAIMA.” · „Un campionat anual între artiști, plătit de branduri, cu finala la Gala FAIMA.” · HACKSTAGE 2026 · Brand Partnerships · Echipa MrPLENTY | Unda FAIMA, mare. |
| 2 | Problema | „Un «da» pentru o postare nu e un «da» pentru reclamă.” · „Aprobările se pierd prin chaturi.” | Bulele de chat din trailer, înghețate. |
| 3 | Ideea | „Brandul lansează provocarea. Artiștii acceptă. Se bat într-un duel. Câștigătorul ia contractul următor.” | Patru pași, cu ecranul real al fiecăruia (capturile 02, 11, 13, 14). |
| 4 | Platforma | „8 branduri. 36 de artiști.” · „Orice brand, orice artist, aceeași platformă.” | Grila „Alege brandul” (captura 01). |
| 5 | Brief-ul liber | „Scrieți ce vreți să facă artiștii. FAIMA face 24 de idei din cuvintele voastre și spune sincer de unde vin.” | Captura 23, cu eticheta „din brief · reguli”. |
| 6 | Asistentul | „Peste buget nu înseamnă blocat. FAIMA propune 3 soluții.” | Captura 07 sau componenta de soluții, cu Coca-Cola: 50.000 € → 52.000 €. |
| 7 | Versiuni și aprobări | „Patru roluri aprobă aceeași versiune. Dacă se schimbă condițiile, aprobările se reiau. Acceptul artistului e pentru participare.” | Captura 12, „CONFIRMATĂ”. |
| 8 | Duelul | „Artiștii se bat pe vizualizări, continuări și engagement. Ritmul fiecăruia e cel observat pe YouTube; cursa e simulată.” | Capturile 13 și 25 (duelul în doi). |
| 9 | Banii | „50.000 €: 47.500 € creatorii, 1.500 € producția, 1.000 € taxa brută FAIMA (2%). Fanii plătesc 0 €.” · „Sume exemplu; procentele se stabilesc cu partenerii.” | Captura 15 (capitolul „Buget”). |
| 10 | Gala | „5 trofee, din cifrele campaniilor. Nu votează nimeni.” | Capturile 19 și 20, cu „simulat”. |
| 11 | Global Records | „Un tool intern global pentru Global Records.” · tot rosterul, fiecare campanie, fiecare aprobare. | Capturile 21 și 22. |
| 12 | Ce e real | Radarul: date publice YouTube, 36 de canale oficiale („observat”). Motorul de reguli: versiuni, aprobări, 3 soluții („reguli”). Ideile: din brief-ul scris („reguli · AI live”). Simulate: duelul, engagement-ul, sezonul, trofeele. Exemplu: toate sumele. | Tabel curat, cu etichetele colorate ca în aplicație. |
| 13 | Pilotul | „30 de zile. Un brand trimite trei briefuri artiștilor unei case de discuri. Măsurăm cât durează aprobarea și dacă brandul comandă din nou.” | Un singur număr mare. |
| 14 | Finalul | „Gala FAIMA. Toată lumea câștigă.” · „Cu ce brief începem?” · rândul cu linkurile (repo, video): lasă-l ca text ușor de înlocuit, îl completez eu. | Captura 26. |

## Regulile
- **„Scenariu demonstrativ · fără acord comercial atribuit”** pe fiecare pagină unde apare un brand; pe pagina 4 și „logo-uri folosite cu permisiunea organizatorilor”.
- **Nicio sumă lângă un artist.** Etichetele „observat”, „estimat”, „simulat”, „exemplu” rămân lângă cifrele lor.
- Nu scrie 10.000 €, 30.000 € sau 520.000 € nicăieri. Taxa FAIMA e 1.000 € (2%).
- Nu spunem „AI live” ca fapt: ideile sunt „din brief · reguli”; aplicațiile sunt „Personalizare · reguli”.
- Fiecare pagină se înțelege singură, fără prezentator: juriul o citește, nu o ascultă.
- Textul cel mai mic de pe o pagină: 28 px la 1920×1080.

## Cerințele tehnice (ca să-l pot tipări)
1. Fiecare pagină e un bloc de **1920×1080**, cu `break-after: page`; `@page { size: 1920px 1080px; margin: 0 }`; culorile se tipăresc (`print-color-adjust: exact`).
2. **`/beta/deck`**: toate paginile, una sub alta, gata de tipărit. Fără animații care lasă ceva invizibil la tipărire, fără conținut care depinde de sesiunea de pe server (date fixe, ca la trailer).
3. **`/beta/deck?p=5`**: o singură pagină pe tot ecranul, cu săgețile stânga și dreapta, ca s-o putem folosi și pe proiector.
4. Imaginile sunt locale (capturile sau componentele tale); nimic care cere internet la tipărire.
5. `npx tsc --noEmit` și `npx eslint` curate.
