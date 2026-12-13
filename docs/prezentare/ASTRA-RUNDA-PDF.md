# ASTRA · RUNDA PDF (A, 05:30). DUPĂ TRAILER. FĂRĂ ÎNTREBĂRI.
**Decizia omului:** tu ai făcut trailerul, deci tu faci și PDF-ul, mult mai tare. Juriul alege finaliștii din **PDF, trailer și idee**. PDF-ul e jumătate din prima impresie.

**Baza:** în acest zip ai `app/beta/deck/` (16 pagini, versiunea lui A de la 05:25) și `docs/prezentare/FAIMA-deck.pdf`. Copiezi `app/beta/deck/` peste proiectul tău (nu atinge nimic altceva) și pornești de acolo. Ai libertate totală de design: ordine, ritm, imagini, mișcare oprită pentru tipar. Poți folosi cadre din trailer.

**Conținutul OBLIGATORIU (lista IDEII; fiecare punct trebuie să se vadă clar în PDF):**
1. Fraza, mare, pe copertă: **„Brandurile plătesc. Artiștii se bat. Fanii decid. Gala încununează.”**
2. Brandul lansează din aplicația LUI; fiecare brand are aplicația lui (culori, font, stil), la fel fiecare din cei 36 de artiști Global Records.
3. Artiștii acceptă și se întrec pe vizualizări și engagement.
4. **Fanii nu știu de FAIMA:** nu instalează, nu se înscriu, nu plătesc; engagement-ul lor obișnuit de pe TikTok, Instagram, YouTube decide duelul.
5. FAIMA ține bugetul, drepturile și aprobările: peste buget → 3 soluții; 4 roluri aprobă aceeași versiune.
6. Câștigătorul ia următorul contract și puncte pentru trofeu; **sezon de 365 de zile**; **Gala FAIMA cu 5 trofee**.
7. **Toată lumea câștigă:** artiștii bani, contracte și trofee; brandurile engagement real și revin la câștigători; platformele trafic zilnic; FAIMA o taxă din fiecare campanie. Fanii: 0 €. Banii, doar ca exemplu, doar din `intro.money` (95/2/3: din 50.000 €, creatorii 47.500 €, FAIMA 1.000 € (2%), producția 1.500 €). De unde vin banii: taxa (exemplu 2%), abonamentul Club (propunere), partenerii Galei (propunere), rapoartele Radar pentru casele de discuri (propunere).
8. **„Un tool intern pentru Global Records.”** (panoul intern: Radar, campanii, aprobări).
9. Ultima pagină: **„Cu ce brief începem?”** + **„Echipa MrPLENTY e gata să construiască FAIMA împreună cu Global Records, începând cu pilotul de 30 de zile.”** + componenta `<Links/>` (linkurile spre repo și trailer se completează la tipărire cu `?repo=…&video=…`).
10. Pagina „De unde vin datele?” (observat, reguli, estimat, simulat, exemplu) rămâne.

**Reguli (nu le încălca):**
- Nu scrie nicăieri „orice brand se înscrie” (e evident) și nici „8 branduri” ca titlu (pare o listă închisă).
- Nicio sumă lângă un artist. Etichetele: observat / estimat / simulat / exemplu / propunere.
- Pe orice pagină cu un brand: „Scenariu demonstrativ · fără acord comercial atribuit”. Logo-urile: „folosite cu permisiunea organizatorilor”.
- 16:9, 1920×1080, numerotarea „xx / NN” peste tot.
- **Nimic tăiat, nimic peste header sau footer.** A a avut exact problema asta la paginile 8, 12 și 13: verifică FIECARE pagină.

**Cum verifici și tipărești (din `faima/`, cu serverul pornit pe <port>):**
- o pagină: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --virtual-time-budget=8000 --screenshot=p1.png "http://localhost:<port>/beta/deck?p=1"`
- PDF-ul: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf="$PWD/docs/prezentare/FAIMA-deck.pdf" "http://localhost:<port>/beta/deck"`

**Nu atingi:** `lib/`, `app/api/`, `scripts/`, `data/`. `/app/demo` nu se strică.
**Livrare:** zip doar cu `app/beta/deck/` + `docs/prezentare/FAIMA-deck.pdf` (+ imaginile noi, dacă adaugi), numit `ASTRA-PDF-<HHMM>.zip`. De la 06:00 zipurile tale merg la **Fable** (el face critica PDF-ului). **Termen: când îți spune omul.**
