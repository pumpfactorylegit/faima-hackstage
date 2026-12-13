# NOTA PRODUSULUI · fără trailer (Fable, 13 dec, 06:35)

Notată pe build-ul din `FABLE-ULTIMATE-0612.zip`, după reparațiile de mai jos. Grila: 4 = dovedit în produs, văzut de mine; 3 = clar, dar doar argumentat.

## Nota: 3,25 din 4 pe grila aspră · 3,55–3,75 estimat la juriu

- **3,25** e ce pot dovedi azi, cu regula „fără dovadă, nimic peste 3”.
- **3,55–3,75** e estimarea mea pentru nota reală: evaluatorii au numit deja ideea foarte bună, deci un jurat care notează și ce crede, nu doar ce e dovedit, dă 4 la Impact (media devine 3,55) și, probabil, la Originalitate (3,75). Cu o finală curată de 4 minute, 3,85.
- E o estimare, nu o măsurătoare: depinde de prezentare și de răspunsul la „unde e AI-ul?”.

| Criteriu | Pondere | Nota | Cel mai sceptic jurat ar spune | Ce lipsește pentru 4 | Se poate până la 09:00? |
|---|---|---|---|---|---|
| Impact | 30 | **3** | „Toate sumele sunt «exemplu». Niciun brand n-a plătit nimic.” | O dovadă din afara aplicației: un brand sau cineva de la Global Records care spune „da, facem pilotul”. | Nu din cod. Doar dacă echipa obține o confirmare, chiar și verbală, de la cineva de la Global. |
| Funcționalitate | 25 | **4** | „Merge pe laptopul lor. Pe telefonul meu?” | Nimic în produs. Nota ține doar dacă testul pe telefoane reale de la 07:30 trece. | Da, e testul de la 07:30. |
| Originalitate | 20 | **3** | „Unde e AI-ul? Ideile vin din reguli, nu dintr-un model.” | Idei generate live de un model, cu eticheta „AI live”. Acum eticheta e, corect, „din brief · reguli”. | Riscant. Doar A poate porni asta, și numai cu cheie și testat. Altfel rămâne răspunsul sincer din `QA.md`. |
| Aplicabilitate | 15 | **3** | „Engagement-ul din duel e simulat. Cum îl măsurați pe TikTok?” | Un duel măsurat pe o postare reală. Azi e real doar Radarul: 36 de canale YouTube, citite din oră în oră. | Nu. Se spune deschis și se arată Radarul ca dovadă că măsurarea reală există deja. |
| Prezentare | 10 | **3** | „Arată bine, dar au depășit timpul.” | Finala în 4:00, repetată o dată cap-coadă fără poticneli. Acum există doar pe hârtie (`FINALA.md`, cap. 6). | Da, la repetiția de la 08:30. |

Media ponderată: (3×30 + 4×25 + 3×20 + 3×15 + 3×10) / 100 = **3,25**. Cu repetiția reușită urcă la 3,35. Peste atât nu se ajunge din cod, ci doar cu o dovadă de la un brand sau de la Global Records.

**Cum se citește nota.** E dată intenționat aspru, pe grila „fără dovadă, nimic peste 3”; nu e o părere despre idee. Căpitanul spune că evaluatorii au numit ideea foarte bună și au zis să construim beta-ul și prezentarea. Asta validează ideea, deci juriul poate da 4 la Impact și la Originalitate acolo unde eu am dat 3, iar media reală ar fi atunci 3,5–3,75. Nu e însă un angajament de pilot, așa că în grila mea Impactul rămâne 3.

## Merge tot?

| Funcția | | Cum am verificat |
|---|---|---|
| Orice brand de pe ecran, cap-coadă | ✓ | Prin interfață, cu trei ferestre (proiector 1440×900, telefonul brandului și al artistului la 400×860): Coca-Cola (4 artiști), NIBIRU (4), Essence (2), Lidl (5). 115 pași, 0 picați, 0 erori. Banca Transilvania (6 artiști) doar prin `season.sh`. |
| „＋ Brand nou” | ✓ | „Dacia”, prin interfață: aplicația creată pe loc, 24 de idei din brief-ul scris de mine, campanie, duel, câștigător, apare în panoul Global Records ca al 9-lea brand. |
| Artiști din toți cei 36 | ~ | Lista „Wish-list” se deschide și arată artiștii. Nu am schimbat artiștii prin interfață în runda asta. |
| Peste buget → 3 soluții | ✓ | Toate trei folosite: „Înregistrarea B” (Coca-Cola, Lidl), „Măriți bugetul” (NIBIRU), „Postare organică” (Essence). Totalul revine în buget de fiecare dată. |
| 4 aprobări pe aceeași versiune | ✓ | Două aprobări date, apoi o schimbare de condiții: versiunea trece de la 1 la 2 și aprobările revin la 0. După confirmare, condițiile nu se mai pot schimba. |
| Duel, câștigător, contract nou | ✓ | Cu 2, 4 și 5 artiști prin interfață; cu 6 prin script. Clasamentul se reordonează, câștigătorul apare pe tot ecranul, „Contract nou!” pe telefonul artistului. |
| Gala cu 5 trofee | ✓ | Ceremonia parcursă până la „Toată lumea câștigă · Cu ce brief începem?”. Fiecare trofeu are 3 nominalizați. |
| Panoul Global Records | ✓ | Cele 5 taburi și 5 profiluri de artist. Aceiași câștigători peste tot; banii se leagă: 1.000 + 1.200 + 800 = 3.000 € (2%), iar 38.000 / 800 / 1.200 € la NIBIRU = 95/2/3. |
| Sincronizat pe telefoane și proiector | ~ | Da, între cele trei ferestre. **Pe telefoane reale nu e testat încă** (07:30). |
| Fără internet | ~ | Paginile nu cer nimic din afară, iar pozele și logo-urile sunt locale. Cu rețeaua oprită de tot nu am testat. |
| Verificările automate | ✓ | `pnpm build`, `tsc`, `eslint` curate; `check.sh` 111/111; `rehearse.py` 26/26; `verify-merge.sh` 17/17; cele 9 rute = 200. |

Serverul meu rulează pe portul 3293, fiindcă 3254 e ocupat de alt server, pe care nu l-am atins.

## Ce am reparat
1. **Trofeele apăreau pe telefonul artistului înainte de Gală** și stricau surpriza ceremoniei. Acum apar abia după contractul nou (`components/beta/artist.tsx`).
2. **„3 campanii, inclusiv 0 comenzi noi”** în tabul Venituri. Acum scrie „3 campanii” și pomenește comenzile doar când există (`components/beta/label.tsx`).

## Top 5 reparații rămase, după impactul asupra notei
1. **Testul pe telefoane reale** (07:30). Fără el, 4 la Funcționalitate e o presupunere.
2. **Finala în 4:00, repetată** (08:30). Tăietura e scrisă în `FINALA.md`, cap. 6; nu a fost spusă cu voce tare de nimeni.
3. **Răspunsul la „unde e AI-ul?”**. E în `QA.md`, la Dan Oros. Trebuie spus fără ezitare și fără „AI live”.
4. **Radarul înghețat la 08:00, apoi tabelele din `FINALA.md` refăcute.** „Engagementul anului” s-a mutat de două ori în noaptea asta; dacă prezentatorul citește numele vechi, se vede.
5. ~~Brandul inventat arăta „Vezi 12 idei”.~~ **Reparat de A la 06:40 și confirmat de mine:** un brand nou primește 24 de idei și cu brief-ul implicit.

Mărunte: „conduce: 0 vizualizări” a fost reparat de A (06:40). Rămâne eticheta „8 BRANDURI · 36 ARTIȘTI” din grila de campanii, care devine „9 BRANDURI” după un brand nou.

**La zi, 06:50 (baza de la A, `FABLE-de-la-A-0640`):** build, tsc, eslint curate; check 111/111; rehearse 26/26; verify-merge 17/17; cele 9 rute = 200. Cu Radarul nou, „Engagementul anului” e acum **Minelli** (a fost Alina Eremia, înainte HOLY MOLLY): încă un motiv ca tabelele din `FINALA.md` să fie refăcute abia după înghețarea de la 08:00.

## La zi, 07:55 · ce s-a schimbat de la notă încoace
- **Filmul Astrei (90 s) e integrat**; prezentarea începe cu el (`/beta/deck?p=0`) și are 18 pagini. PDF-ul e retipărit și verificat pagină cu pagină.
- **Ideile din brief nu mai sunt aceleași la orice brief.** Era cel mai slab punct al momentului „juriul dictează brief-ul”: 24 de șabloane cu tema lipită în ele. Acum sunt 14 bănci de idei pe feluri de cerere; 22 de briefuri de probă au dat 22 de liste pe subiect. Asta întărește Funcționalitatea și răspunsul la „unde e AI-ul?”, fără să-l schimbe: eticheta rămâne „din brief · reguli”.
- **Pupitrul `/beta`:** alegerea unui brand se vede (pagina coboară la ușile Brand / Proiector / Artist). Adresa simplă duce acum la `/beta`.
- **Radarul e înghețat** din 07:27; tabelele finalei sunt la zi („Engagementul anului” = Minelli la orice brand).
- **Finala:** filmul plus demo-ul complet nu încap în 4:00. `FINALA.md` cap. 6 are două variante, cu și fără film pe scenă.
- Nota nu se schimbă: **3,25 pe grila aspră, 3,55–3,75 estimat la juriu.** Rămân nefăcute testul pe telefoane reale și repetiția cu cronometrul.

## La zi, 08:35 · fără telefoane pe scenă
Căpitanul a hotărât ca prezentarea să se țină doar de pe proiector, cu ghidul interactiv. Testul pe telefoane reale nu mai condiționează nota la Funcționalitate: ce se arată pe scenă (laptop, proiector, ghid) e exact ce am verificat cap-coadă. Aplicațiile de telefon rămân în produs și în repo; pe dispozitive reale nu au fost testate.
