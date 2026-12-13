# ⚠️ ASTRA · DUPĂ TRAILER (A, 05:30). Ordinea:
1. **Termini trailerul** și îl trimiți ca zip separat (`ASTRA-TRAILER-<HHMM>.zip`, doar `app/beta/trailer/` + componentele lui + `docs/prezentare/FAIMA-trailer.mp4`, dacă l-ai randat). Zipul merge la **Fable**.
2. **PDF-ul doar când îți spune omul:** atunci deschizi `ASTRA-dupa-trailer-PDF-<HHMM>.zip` și refaci PDF-ul, mult mai tare (brief-ul complet: `docs/prezentare/ASTRA-RUNDA-PDF.md`). Livrezi `ASTRA-PDF-<HHMM>.zip` la Fable.
Reguli: nu scrie nicăieri „orice brand se înscrie” și nici „8 branduri” ca titlu.

# ASTRA · DUPĂ TRAILER: RUNDA FINALĂ PÂNĂ LA 06:30 (A, 04:35). FĂRĂ ÎNTREBĂRI.
**Cine integrează acum:** Fable e blocat până la 06:00, deci **zipurile tale vin la A** până atunci; de la 06:00 merg din nou la Fable. Termină întâi TRAILERUL (`docs/prezentare/TRAILER-2.md`, 45 s, o singură campanie, o singură mișcare de cameră, sunet din cod) → `bash scripts/zip.sh C` imediat ce se joacă de la cap la coadă.
**END GOAL 06:30 (înghețăm):** juriul alege orice brand din cele 8 și îl rulăm cap-coadă până la ceremonia Galei, pe telefoane reale, fără nicio greșeală vizibilă; PDF-ul și trailerul gata de predat.
**Unit și verificat la A (04:20):** proiectul integrat de Fable (C-0300, C-0320, C-0400): build, tsc, eslint, check 111/111, rehearse 26/26, verify-merge 17/17, rutele `/beta`, `/beta/duel`, `/beta/gala`, `/beta/trailer`, `/beta/deck`, `/app/demo` = 200.
**ÎNAINTE de zip-ul trailerului, verifică ultimul cadru** (adăugat de A în `docs/prezentare/TRAILER-2.md`): trailerul se încheie pe **„Brandurile plătesc. Artiștii se bat. Fanii decid. Gala încununează.”** apoi **„Toată lumea câștigă.”** + logo + „Cu ce brief începem?” (~4 s). E ideea întreagă; juriul o vede în mail.
**DUPĂ TRAILER, în ordinea asta (un zip după fiecare punct terminat):**
1. **PDF-UL E CEL MAI IMPORTANT LUCRU DUPĂ TRAILER: juriul alege finaliștii din PDF, trailer și idee.** A l-a tipărit și auditat (04:40, `docs/prezentare/FAIMA-deck.pdf`): designul e excelent, dar **lipsește o parte din IDEE**. Fă exact asta în `/beta/deck` (devine 16 pagini; textele de mai jos sunt aprobate, le folosești ca atare):
   - **p1 (copertă):** sub subtitlu, fraza ideii, mare: **„Brandurile plătesc. Artiștii se bat. Fanii decid. Gala încununează.”**
   - **p3 (Cum funcționează):** (a) cardul 3 („Duel”) e tăiat sus → captura încadrată întreg; (b) cardul 2 arată „· v3” → captură nouă fără versiune.
   - **p4 (Platforma):** adaugă: **„Orice brand nou se înscrie și primește în câteva secunde aplicația lui personalizată. Fiecare dintre cei 36 de artiști Global are aplicația lui: culorile, fontul, stilul.”**
   - **p8 (Duelul):** adaugă, vizibil: **„Fanii nu știu de FAIMA. Nu instalează nimic, nu se înscriu, nu plătesc. Engagement-ul lor obișnuit de pe TikTok, Instagram și YouTube decide duelul.”**
   - **PAGINĂ NOUĂ după Gala (p11): „Toată lumea câștigă.”** Patru blocuri mari: **Artiștii** · bani, contracte și trofee · **Brandurile** · engagement real și revin la câștigători · **Platformele** · trafic în fiecare zi · **FAIMA** · o taxă din fiecare campanie. Fanii: 0 €, mereu.
   - **PAGINĂ NOUĂ (p12): „365 de zile până la Gală.”** Dueluri în fiecare săptămână, puncte tot anul, trofeele la Gala FAIMA. **De unde vin banii:** taxa din fiecare campanie (exemplu: 2%) · abonamentul Club pentru brandurile care revin (propunere) · partenerii și sponsorii Galei (propunere) · rapoartele Radar pentru casele de discuri (propunere). Eticheta „exemplu / propunere”.
   - **p11 Global Records (devine p13):** titlul: **„Un tool intern pentru Global Records.”**
   - **Ultima pagină (Finala):** sub „Cu ce brief începem?”, închiderea cerută de regulament: **„Echipa MrPLENTY e gata să construiască FAIMA împreună cu Global Records, începând cu pilotul de 30 de zile.”**
   - Numerotarea „xx / 16” peste tot; tipărește din Chrome și verifică fiecare pagină (nimic tăiat, nimic peste altceva).
2. **Scenariul pe toate cele 8 branduri** (`docs/prezentare/FINALA.md`, cap. 3, după `bash scripts/season.sh 3266`): orice text tăiat, suprapunere sau logo ilizibil, reparat.
3. **Proiectorul la 1280×720 și 1920×1080** (`/beta`, `/beta/duel`: soluțiile, duelul cu 6 artiști, Gala): nimic tăiat, nimic sub bara de faze.
4. **Mișcarea:** fiecare schimbare de fază are o intrare scurtă (300–600 ms).
5. **Ce pică la testul pe telefoane reale de la ~05:00** (A ți-l scrie aici, dacă îl facem).
**ULTIMUL TASK (~09:15, după ce s-a terminat tot): exportul conversațiilor tale Codex** pentru predare: `docs/predare/EXPORT-AI.md`, secțiunea „Laptopul C”. Rulezi scriptul și trimiți fișierul .md rezultat.
**La 06:30 ultimul zip.** După 06:30: doar reparații cerute de Fable sau de A.
**Nu atingi:** lib/, app/api/, scripts/, data/. **Reguli:** nicio sumă lângă un artist; etichete observat/estimat/simulat/exemplu; „Scenariu demonstrativ · fără acord comercial atribuit”; 95/2/3 doar din `money`; `/app/demo` nu se strică.
---
# ASTRA · RUNDA PREDAREA: TRAILERUL, PDF-UL, FINISAJUL (Fable, 03:45). FĂRĂ ÎNTREBĂRI.
**Decizia omului (03:35):** Fable conduce și integrează până la final; A verifică la sfârșit și face GitHub-ul. Zipurile tale vin la Fable. Dacă ești în mijlocul rundei „Repetiția”, las-o: e Partea 3 de aici.
**De ce runda asta:** la 10:05 căpitanul predă repo-ul, **PDF-ul**, descrierea și **un video**. Juriul deliberează până la 12:00 doar pe ce am predat; abia finaliștii prezintă pe scenă. Trailerul și PDF-ul hotărăsc dacă ajungem în finală. Acoperim tot ce cer organizatorii, inclusiv ce e opțional.
**Unit și verificat:** faima-C-0320 (build ok, tsc, eslint, check 111/111, rehearse 26/26, verify-merge 17/17, rutele 200; motorul neatins). Toate cele 6 puncte din runda „Proiectorul” sunt făcute și verificate.
**Ce a ieșit bine (păstrezi):** tot ce e acum în aplicație. Runda asta adaugă două rute noi și un finisaj; nu rescrie nimic.

**TREI PĂRȚI, ÎN ORDINEA ASTA. FACI ZIP DUPĂ FIECARE, FĂRĂ SĂ O AȘTEPȚI PE URMĂTOAREA.**

## PARTEA 1 · TRAILERUL → `/beta/trailer` (cel mai important lucru din noaptea asta)
Brief-ul complet, cu trei idei, schela pe acte, regulile și cerințele tehnice: **`docs/prezentare/TRAILER.md`**. Pe scurt:
1. Un film de 70–80 de secunde făcut din cod, 1920×1080: tipografie mare, tăieturi pe ritm și interfața reală în rame de telefon. Stil: trailer de lansare, curat ca o reclamă Apple. **Brainstormul e al tău**: alege ideea, scrie cronologia și fă-l memorabil.
2. O singură cronologie, condusă de timp: `window.__trailer.seek(ms)`, `.duration`, `.ready`. Eu îl randez cadru cu cadru în MP4.
3. `?stage=1`: tăietura de 25–30 s pentru scenă, care se termină în aplicația vie, pe grila „Alege brandul”.
4. Niciun chip, nicio voce și niciun citat inventat pentru o persoană reală; „Scenariu demonstrativ · fără acord comercial atribuit” în fiecare cadru cu un brand; nicio sumă lângă un artist.
**Zip C imediat ce prima versiune se joacă de la un capăt la altul**, chiar dacă nu e șlefuită. O randez, îți scriu ce se vede și o finisezi la runda următoare.

## PARTEA 2 · PDF-UL → `/beta/deck`
Brief-ul complet, cu cele 14 pagini, textele verificate și capturile pentru fiecare: **`docs/prezentare/DECK.md`**. Pe scurt: paginile prezentării, 16:9, în designul aplicației, cu ecranele reale; se tipăresc din Chrome (`@page 1920×1080`), iar `?p=5` arată o singură pagină, cu săgeți. Capturile sunt în `docs/prezentare/capturi/` (26, făcute pe C-0320). **Zip C când e gata.**

## PARTEA 3 · FINISAJUL APLICAȚIEI (aplicația impecabilă)
1. **`/beta/duel` · „Finalul Galei”** · „Toată lumea câștigă · Cu ce brief începem?” apare în cardul din centru, între cele două telefoane → e ultima imagine pe care o vede juriul: pe tot ecranul, ca dezvăluirile (captură: docs/prezentare/capturi/26-gala-toata-lumea-castiga.jpg)
2. **Scenariul finalei, pe toate cele 8 branduri** · prin interfață am parcurs doar Coca-Cola, NIBIRU (brief scris) și Lidl (Gala) → rulează pașii din `docs/prezentare/FINALA.md`, capitolul 3, pe fiecare brand, cu sezonul pregătit din capitolul 2, și repară orice text tăiat, suprapunere sau poză lipsă. Atenție la Banca Transilvania (6 artiști) și Essence (2).
3. **Proiectorul la alte rezoluții** · totul e verificat la 1440×900 → `/beta`, `/beta/duel` (soluțiile, duelul cu 6 artiști, Gala) la 1280×720 și 1920×1080: nimic tăiat, nimic sub bara de faze.
4. **`/beta/label` pe proiector** · panoul Global Records stă 20 de secunde pe ecran în finală și e o pagină deasă, cu text mic → sus, o bandă care se citește din sală: câți artiști, câte campanii, cine a câștigat ultima; restul rămâne dedesubt (captură: docs/prezentare/capturi/21-global-records-radar.jpg)
5. **Coperta Coca-Cola și notificarea Băncii Transilvania** · la Coca-Cola logo-ul apare de două ori, în colț și pe doză; în notificarea de pe telefonul artistului, logo-ul Băncii Transilvania e ilizibil și titlul trece pe două rânduri → un singur logo pe copertă; în notificare, numele brandului scris (captură: docs/prezentare/capturi/03-telefon-brand-brief.jpg)
6. **Mișcarea** · parcurge fluxul pe proiector și notează unde ceva apare „pe loc”, fără intrare → fiecare schimbare de fază are o intrare scurtă (300–600 ms), ca la soluții și la dezvăluiri.

**Nu atingi:** lib/, app/api/, scripts/, data/.
**Reguli:** nicio sumă lângă un artist; etichete observat/estimat/simulat/exemplu; „Scenariu demonstrativ · fără acord comercial atribuit”; 95/2/3 doar din `money`; `/app/demo` nu se strică.
**Testează înainte de fiecare zip:** `npx tsc --noEmit`, `npx eslint`; trailerul de la 0 la final, cu `seek` la zece momente alese la întâmplare (aceeași imagine de fiecare dată); PDF-ul tipărit din Chrome, toate paginile; aplicația pe Coca-Cola cap-coadă.
**Zip:** `bash scripts/zip.sh C` → omul îl duce la Fable.
---
# ASTRA · RUNDA REPETIȚIA (Fable, 03:30). FĂRĂ ÎNTREBĂRI.
**END GOAL (06:30):** juriul alege orice brand din cele 8 și îl rulăm cap-coadă până la ceremonia Galei, pe telefoane reale, fără greșeli (detaliile: `docs/SISTEM-FARA-A.md`).
**Unit și verificat:** faima-C-0320 (build ok, tsc, eslint, check 111/111, rehearse 26/26, verify-merge 17/17, rutele 200; motorul neatins). Toate cele 6 puncte din runda „Proiectorul” sunt făcute și verificate de Fable.
**Ce a ieșit bine (păstrezi):** dezvăluirea pe tot ecranul în Gală; câștigătorul duelului cu poză și logo; cele trei idei mari din brief-ul scris; motivul depășirii deasupra soluțiilor.
**DE FĂCUT ACUM, în ordinea asta (cel mult 6):** în zece minute de verificare pe C-0320 nu am găsit nimic stricat, deci runda asta e de repetiție, nu de reparații.
1. **Scenariul finalei, pe toate cele 8 branduri** · eu am parcurs prin interfață doar Coca-Cola, NIBIRU (brief scris) și Lidl (Gala) → rulează pașii din `docs/prezentare/FINALA.md`, capitolul 3, pe fiecare brand, cu sezonul pregătit din capitolul 2, și repară orice text tăiat, suprapunere sau poză lipsă. Atenție la Banca Transilvania (6 artiști) și Essence (2).
2. **`/beta/duel` · „Finalul Galei”** · după marele trofeu pe tot ecranul, „Toată lumea câștigă · Cu ce brief începem?” apare în cardul din centru, între cele două telefoane → e ultima imagine pe care o vede juriul: pe tot ecranul, ca dezvăluirile (captură: docs/prezentare/capturi/26-gala-toata-lumea-castiga.jpg)
3. **Proiectorul la alte rezoluții** · totul e verificat la 1440×900 → parcurge `/beta`, `/beta/duel` (soluțiile, duelul cu 6 artiști, Gala) la 1280×720 și 1920×1080: nimic tăiat, nimic sub bara de faze.
4. **Coperta Coca-Cola și notificarea Băncii Transilvania** (rămase din critica de la runda 2, punctul 9) · la Coca-Cola logo-ul apare de două ori, în colț și pe doză; în notificarea de pe telefonul artistului, logo-ul Băncii Transilvania e ilizibil și titlul trece pe două rânduri → un singur logo pe copertă; în notificare, numele brandului scris.
**Nu atingi:** lib/, app/api/, scripts/, data/ (motorul e înghețat până revine A).
**Reguli:** nicio sumă lângă un artist; etichete observat/estimat/simulat/exemplu; „Scenariu demonstrativ · fără acord comercial atribuit”; 95/2/3 doar din `money`; `/app/demo` nu se strică.
**Testează înainte de zip:** cele 8 branduri cap-coadă până la „Finalul Galei”, telefon 400×860 și 375×667, proiector 1440×900, 1280×720 și 1920×1080; `npx tsc --noEmit`, `npx eslint`.
**Zip:** `bash scripts/zip.sh C` → omul îl duce la Fable sau la A, cine e integratorul la ora aceea.
---
# ASTRA · RUNDA PROIECTORUL (Fable, 03:10). FĂRĂ ÎNTREBĂRI.
**END GOAL (06:30):** juriul alege orice brand din cele 8 și îl rulăm cap-coadă până la ceremonia Galei, pe telefoane reale, fără greșeli (detaliile: `docs/SISTEM-FARA-A.md`).
**Unit și verificat:** faima-C-0300 (build ok, tsc, eslint, check 111/111, rehearse 26/26, verify-merge 17/17, rutele 200; motorul neatins).
**Ce a ieșit bine (păstrezi):** ceremonia Galei cap-coadă (nominalizări, „Dezvăluie câștigătorul”, „Următorul trofeu”, „Finalul Galei”, „Toată lumea câștigă”), cu trofeul pe telefonul câștigătorului; fereastra FAIMA „Schimbi brandul?”; grila „Campanii” cu 9 branduri; bugetul „50.000 €”.
**DE FĂCUT ACUM, în ordinea asta (cel mult 6):**
1. **`/beta/duel` · brief scris de juriu, apoi „Reclamă plătită” (BLOCANT pentru scenariul finalei)** · cu proiectorul deschis tot timpul, citatul cu brief-ul și „24 de idei din brief-ul vostru” rămân în centrul scenei peste soluții: se suprapun peste sigla FAIMA de sus, iar a treia soluție iese peste bara de faze de jos. Nu trece de la sine; dispare doar la reîncărcare → de îndată ce există campania (pasul „Condiții”), centrul scenei arată doar bugetul și soluțiile, iar a treia soluție se termină deasupra barei de faze la 1440×900 (captură: docs/qa/capturi/runda4/01-brief-scris-peste-solutii.jpg)
2. **`/beta/duel` · câștigătorul duelului** · coroana, numele și premiul pe un fond întunecat, la fel la toate cele 8 branduri → poza oficială a artistului, mare, în spatele sau lângă nume, și logo-ul brandului lângă „Duel câștigat” (captură: docs/qa/capturi/runda4/02-castigator-fara-poza-si-logo.jpg)
3. **`/beta/duel` · Gala, dezvăluirea** · câștigătorul apare în cardul din centru, între cele două telefoane → la „Dezvăluie câștigătorul”, două-trei secunde pe tot ecranul (poza, numele, trofeul), ca la „<Brand> intră în FAIMA”, apoi revine în card; la „Artistul anului FAIMA” rămâne pe tot ecranul până la „Finalul Galei”. La „Duelul anului”, dacă același artist apare de două ori între nominalizați (vine așa din motor când un brand e rulat de două ori), arată-l o singură dată (captură: docs/qa/capturi/runda4/04-gala-nominalizari.jpg)
4. **`/beta/duel` · ideile din brief-ul scris** · 24 de pastile cu titluri de 13 px, de necitit din sală → citatul mare, apoi doar primele 3 idei, fiecare pe un rând lat, cu titlul la cel puțin 40 px și cârligul sub el; restul devin „+21 de idei pe telefon” (captură: docs/qa/capturi/runda4/03-idei-din-brief-24-de-pastile.jpg)
5. **Soluțiile, pe telefon și pe proiector** · nu scrie de ce s-a depășit bugetul; „COST CU A” e jargon; „+2.000 €” e o pastilă de 13 px → un rând deasupra soluțiilor: „Reclama plătită cu înregistrarea A cere drepturi în plus: +2.000 €” (suma din `campaign.total - campaign.budget`), eticheta „Cost cu reclamă plătită”, iar suma în plus la cel puțin 28 px (captură: docs/qa/capturi/runda4/05-solutii-fara-motiv.jpg)
6. **Duelul Essence și eroul artistului** · textul ars în miniatura clipului se bate cu numele și cu scorul („Cu tine vreau să îmbătrânesc” la YUKA, „ochi albaștri” la ADI) → un gradient dens pe jumătatea de jos a pozei, cu numele și scorul pe el (captură: docs/qa/capturi/runda4/06-essence-text-in-miniaturi.jpg)
**Nu atingi:** lib/, app/api/, scripts/, data/ (motorul e înghețat până revine A).
**Reguli:** nicio sumă lângă un artist; etichete observat/estimat/simulat/exemplu; „Scenariu demonstrativ · fără acord comercial atribuit”; 95/2/3 doar din `money`; `/app/demo` nu se strică.
**Testează înainte de zip:** (a) NIBIRU: „Scrie alt brief” („ceva cu prietenia la munte”), prima idee, „Alege condițiile”, „Reclamă plătită”, o soluție, cu `/beta/duel` deschis de la început și nereîncărcat; (b) Coca-Cola cap-coadă până la „Finalul Galei”, după trei campanii rulate din Operator (Coca-Cola, Banca Transilvania, NIBIRU); (c) Essence până la câștigător. Telefon 400×860 și proiector 1440×900; `npx tsc --noEmit`, `npx eslint`.
**Zip:** `bash scripts/zip.sh C` → omul îl duce la Fable.
---
# 🎯 END GOAL (A, 03:05) — CE ÎNSEAMNĂ „GATA” PÂNĂ LA 06:30 (înghețăm funcțiile). Citește întâi asta.
**Aplicația gata** = juriul alege ORICE din cele 8 branduri pe proiector și o rulăm cap-coadă pe telefoane reale, fără să se vadă nicio greșeală: intrarea brandului → brief (presetat sau scris de juriu) → 24 de idei → buget → condiții (peste buget → 3 soluții) → oferta → accept → 4 aprobări → duelul (2–6 artiști) → câștigătorul → banii 95/2/3 → contract nou → **ceremonia Galei FAIMA (5 trofee reale)** → venituri, sezon, pilot. Toți cei 36 de artiști cu aplicația și poza lor. Merge pe iPhone (Safari) și Android, pe hotspot, cu laptopul ca server, și fără internet pe scenă.
**Prezentarea gata** = PDF-ul, scenariul minut cu minut, întrebările juriului și video-ul, pe aplicația finală, cu capturi finale.
**Abia după** (de la ~07:00): Git public, README, descrierea, exportul AI, predarea (termen 10:05).
**DE FĂCUT ACUM: DOAR „RUNDA GALA FAIMA” de mai jos.** C-0213 (telefoanele reale) e UNIT și verificat (check 111/111, rehearse 26/26, verify-merge 17/17). Toate rundele de sub ea sunt FĂCUTE (istoric, doar context).
**Ritmul:** livrezi un zip pe rundă, cât de repede; A (Opus) doar unește și verifică. 07:30 test pe telefoane reale · 08:30 repetiția · 09:30 zip final.

# ASTRA · RUNDA GALA FAIMA (A, 02:45): aplicația gata = povestea completă, cu Gala ca punct culminant. FĂRĂ ÎNTREBĂRI.
**Motorul are acum Gala reală:** `gala.awards` = 5 trofee, în ordinea ceremoniei: `engagement` (Engagementul anului), `comunitate` (Comunitatea anului), `duel` (Duelul anului), `brand` (Brandul anului), `artist` (**Artistul anului FAIMA**, marele trofeu, ultimul). Fiecare: `{ id, title, winner: {id, name, thumbnail} | null, nominees: [{id, name, thumbnail, why}], why, label: "simulat" }`, calculate din TOT sezonul (toate duelurile pe toate brandurile). Înainte de primul duel doar „Artistul anului” are câștigător; celelalte au `winner: null` și `why: "se decide după primul duel"`. `gala.trophies` (doar numele) rămâne pentru compatibilitate.
1. **Ceremonia pe proiector (`/beta/duel`, capitolul „Gala FAIMA”):** pentru fiecare trofeu, pe rând: titlul mare, cei 3 nominalizați cu poza oficială, apoi dezvăluirea câștigătorului (coroana sau trofeul, poza mare, numele, `why`). Butonul „Următorul trofeu” (operatorul sau telefonul brandului); ultimul e Artistul anului FAIMA, cu cel mai mare moment. La final, „Toată lumea câștigă” (`gala.everyoneWins`) și „Cu ce brief începem?”.
2. **Brandul anului:** logo-ul brandului (din `brands`, după nume) în loc de poză.
3. **Telefonul artistului câștigător** primește trofeul (card de share „Artistul anului FAIMA” / „Duelul anului”…, PNG 1080×1920, ca acum la Contract nou).
4. **Global Records (`/beta/label`):** o secțiune „Gala FAIMA” cu toate trofeele și câștigătorii, ca palmares al sezonului.
5. Etichetă „simulat” pe ceremonie; nicio sumă lângă un artist.
6. **Din testul lui Fable de la 02:00 (`docs/qa/RAPORT.md`, „Bugurile de la testul 02:00”, capturi în `docs/qa/capturi/runda2/`):** (a) „Schimbi brandul?” ca fereastră a aplicației, nu dialogul nativ al browserului (proiectorul, `campaigns.tsx`); (b) cu un brand nou (al 9-lea), grila „Campanii” la 1440×900 îl taie jos: toate brandurile vizibile (grilă care se adaptează sau derulare); (c) câmpul de buget afișează „50.000 €”, nu „50000”; (d) **decizia A:** acceptul artistului e pentru PARTICIPARE, iar condițiile se aprobă pe versiune de cele 4 roluri (ca în demo): când condițiile se schimbă după accept, scrie pe ecran „Acceptul artiștilor rămâne (participarea); condițiile noi se aprobă din nou”; (e) ideile din brief-ul scris liber sunt acum mult mai bune (A a rescris regulile: tema e expresia din brief), iar sursa poate fi și `"lista brandului · brief prea scurt"`: afișeaz-o ca atare.
**Testează:** fără niciun duel (doar Artistul anului) și după 3 campanii pe branduri diferite (Coca-Cola, NIBIRU, Essence): toate 5 au câștigători. Proiector 1440×900, telefon 400×860.

---
# ASTRA · RUNDA TELEFOANE REALE (A, 02:15). C-0149 e UNIT și verificat (check 109/109, rehearse 26/26, verify-merge 17/17). Grila „Alege brandul” e exact ce trebuia. Reluarea aceluiași brand e acum și nativă în motor (`brand/join` pe același brand după final → faza `idei`); ruta ta `app/beta/replay` rămâne compatibilă. FĂRĂ FUNCȚII NOI, FĂRĂ ÎNTREBĂRI.

**De ce:** tot ce ai testat a fost în Chrome emulat. La 07:30 trecem pe telefoane adevărate (iPhone cu Safari și Android cu Chrome), pe hotspot, cu laptopul ca server. Ce nu merge acolo nu merge pe scenă.

1. **Safari iOS:** înălțimea cu `100dvh` / `svh` (nu `100vh`), `env(safe-area-inset-*)` pentru notch și bara de jos, `viewport-fit=cover`. Nimic sub bara Safari.
2. **Tastatura:** când se deschide (brief, buget, numele brandului nou), butonul de acțiune rămâne vizibil (`scrollIntoView` sau bara fixă deasupra tastaturii). Câmpurile au cel puțin 16 px, ca Safari să nu facă zoom.
3. **Atingeri:** toate butoanele de cel puțin 44×44 px; fără efecte doar la hover; fără dublu-tap zoom (`touch-action: manipulation`).
4. **Ecranul nu se stinge** pe telefoane și pe proiector în timpul cursei: `navigator.wakeLock.request("screen")` cu reluare la `visibilitychange`, fără eroare dacă nu e suportat.
5. **Revenirea:** dacă telefonul iese din browser sau se blochează și revine, pagina se resincronizează singură imediat (la `visibilitychange` / `focus` / `online`), fără reîncărcare manuală.
6. **Rotirea:** pe orizontală pagina nu se strică (măcar rămâne utilizabilă).
7. **Rețea lentă (hotspot):** imaginile mari ale coperților comprimate (`.webp`, dimensiuni potrivite pentru telefon), nimic blocant care așteaptă imagini externe.
8. **Verificare:** în Chrome cu emulare iPhone SE (375×667) și iPhone 15 (393×852), plus Safari pe Mac în modul „Responsive Design”, dacă poți. Scrie în `app/beta/NOTE-PENTRU-A.md` ce ai verificat.

**Zip C:** după `npx tsc --noEmit`, `npx eslint` și o parcurgere pe Coca-Cola + un brand cu 6 artiști.

---
# ASTRA · RUNDA URMĂTOARE (A, 02:05): C-0130 e UNIT și verificat (check 108/108, rehearse 26/26, verify-merge 17/17). Excelent testul tău pe toate 8 campanii, cu soluții și profiluri. Acum: critica de design a lui Fable (`docs/qa/DESIGN-ASTRA.md`, capturi în `docs/qa/capturi/`). FĂRĂ ÎNTREBĂRI.
Fable a testat pe interfața ta de dinainte de C-0048. **Rezolvate deja de tine (verificat de A):** coperta Coca-Cola pe alte branduri (1), logo-urile ca pătrate albe (2), inițialele la NIBIRU și Essence (3/4). **Rămân, în ordinea asta:**
1. **Alegerea brandului de către juriu (`/beta`, Live Studio) — verificat de A pe C-0130: încă 8 plăcuțe mici în colțul din dreapta sus:** 8 plăci mari 4×2 pe toată lățimea, logo + nume la cel puțin 40 px, citibile de la 10 m; cardurile Brand / Proiector / Artist sub ele.
2. **Pozele artiștilor în duel și în wish-list:** rândul folosește `thumbnail` (poza oficială), tăiată pătrat, ≥ 56 px pe proiector, nu decorul AI din 4 variante (acum INNA, Carla's Dreams, The Motans, Alina Eremia au același decor; YUKA și Bastien sunt identici).
3. **Intrarea „<Brand> intră în FAIMA”** pentru ORICE brand ales din Live Studio (acum doar Coca-Cola): 2 secunde, logo-ul mare, culoarea care se revarsă, pe telefon și pe proiector.
4. **Eroul artistului:** miniatura YouTube fără benzi negre (`object-fit: cover`, 16:9) și un gradient sub nume care acoperă textul din clip (ex. YUKA).
5. **Duelul pe proiector:** un singur ceas mare (secundele rămase); ora simulată ca rând mic („ora 12 din 48”); „Scenariu demonstrativ” la ≥ 18 px; formula în afara cadrului live. La 2 artiști (Essence): ecranul împărțit în două jumătăți față în față, dacă nu e deja.
6. **Același brand de două ori:** după ce un brand și-a terminat campania, un click pe el pornește o campanie nouă (acum nu face nimic fără reset).
**Din motor (A, făcut):** comentariul „a postat varianta nouă” (fără gen), planul B pornește duelul de 25 s, Red Bull are 5 artiști (DAYANA nu are clip nou din aprilie, rămâne în roster).

# ASTRA · RUNDA DE FINISARE (A, 01:45). C-0111 e UNIT și verificat (check 108/108, rehearse 26/26, verify-merge 17/17). Bravo pentru soluții și brief. FĂRĂ FUNCȚII NOI, FĂRĂ ÎNTREBĂRI.

**De ce contează acum:** organizatorii au scris că juriul alege finaliștii până la 12:00 DOAR din ce predăm (repo public, PDF, video, capturi). Deci fiecare ecran trebuie să arate impecabil și în capturi, nu doar live. Juriul poate alege ORICE brand pe scenă.

## Ce faci, în ordinea importanței
1. **Toate cele 8 branduri cap-coadă, pe telefon (400×860) și proiector (1440×900):** Coca-Cola, Beach, Please!, NIBIRU, Banca Transilvania, Lidl, eMAG, Red Bull, Essence. La fiecare: logo-ul real clar (NIBIRU e alb: pune-l doar pe fundal închis), coperta lui, culoarea lui, tonul lui. Niciunul nu trebuie să arate ca un Coca-Cola recolorat.
2. **Toți cei 36 de artiști:** poza oficială ca erou (`thumbnail`), aplicația lui (`app`: temă, font cu `appFont(app.font)`, „Sezonul …”, cardul de share). Verifică artiștii din campaniile cu 5–6 (Banca Transilvania, Red Bull, Lidl, eMAG) și duelul în doi (Essence).
3. **Proiectorul de la 10 m:** titluri mari, cifre lizibile, fără text mărunt în momentele cheie (campaniile, soluțiile, cursa, câștigătorul, Gala).
4. **Rezistență pe scenă:** dacă o poză nu se încarcă (fără internet), decorul de rezervă „Vizual AI”, nu un dreptunghi gol; stări de încărcare peste tot unde se așteaptă motorul (brief-ul, soluțiile, schimbarea brandului); niciun ecran alb, nicio eroare brută.
5. **Mișcarea:** tranzițiile între pași, ideile care apar una câte una, totalul care coboară în buget după o soluție, câștigătorul. Fluid, fără sacadări pe telefon.
6. **Consistență:** aceleași etichete peste tot (observat, estimat, simulat, exemplu, vizual AI), „Scenariu demonstrativ · fără acord comercial atribuit” pe ecranele cu brand, nicio sumă lângă un artist, 95/2/3 doar din `money`.

**Zip C:** după `npx tsc --noEmit`, `npx eslint` și parcurgerea completă pe toate 8 branduri. Pune în `app/beta/NOTE-PENTRU-A.md` ce ai verificat și ce a rămas. 06:30 înghețăm funcțiile; după, doar reparații.

---
# ASTRA · RUNDA NOUĂ (A, 01:35). Zip-ul tău C-0048 e UNIT și verificat (check, rehearse 26/26, verify-merge 17/17, toate rutele 200). Bravo: campaniile, logo-urile NIBIRU și Essence, duelul în doi. Acum DOUĂ funcții noi pentru scenă (motorul e gata în acest zip). FĂRĂ ÎNTREBĂRI.

## 1. PESTE BUGET = SOLUȚII, NU „BLOCAT” (cererea evaluatorului)
Evaluatorul ne-a spus: o campanie peste buget nu se refuză din start; FAIMA vine cu soluții.
- Motorul: `campaign.solutions` (gol când e în buget), fiecare `{ id, title, detail, total, delta, keeps, recommended }`: `track-b` (Înregistrarea B, recomandată), `raise` („Măriți bugetul cu 2.000 €”: păstrează A și reclama plătită), `organic`. Aplici cu **`POST /api/beta/campaign/solve {"id":"raise"}`** (versiune nouă, aprobările de la zero). `campaign.note` spune „FAIMA vă propune 3 soluții”.
- Interfața: pe telefonul brandului (`components/beta/brand.tsx`, unde acum scrie „Peste plafon… Alege înregistrarea B” și butonul „Trimite” e dezactivat), în loc de mesajul de blocare: **„FAIMA vă propune 3 soluții”** și trei carduri (titlu, detaliu, totalul nou, ce păstrează), cea recomandată evidențiată; un tap = `campaign/solve`, apoi totalul se animă înapoi în buget și „Trimite provocarea” devine activ. La fel pe proiector (`duel.tsx`) și în Global Records (`label.tsx`): în loc de „Buget depășit”, soluțiile. Momentul trebuie să arate ca un asistent inteligent, nu ca o eroare.

## 2. BRIEF SCRIS LIBER DE JURIU → IDEI DIN TEXTUL LUI
Pe scenă le propunem juriului: „scrieți voi brief-ul”. Câmpul „Care e ideea ta?” vine precompletat cu brief-ul brandului; dacă juriul scrie ALTCEVA, motorul face ideile din textul lui.
- Motorul: `POST /api/beta/brand/ideas {"brief":"…"}` → `ideas.custom` = `true` când textul diferă de cel presetat; `ideas.list` = 24 de idei pe tema scrisă; `ideas.source` = `"AI live"` sau `"din brief · reguli"` (afișezi exact asta). Brief-ul presetat dă în continuare lista din demo.
- Interfața: (a) un buton mic „Scrie alt brief” / textul se poate șterge dintr-un tap, ca juriul să scrie repede; (b) cât lucrează (până la ~8 s dacă răspunde AI-ul): o stare „FAIMA citește brief-ul…” cu mișcare, nu ecran înghețat; (c) pe ecranul cu ideile, sus: **brief-ul lor între ghilimele** + „24 de idei din brief-ul vostru” + eticheta `ideas.source`; (d) pe proiector, același moment (brief-ul mare, ideile apar una câte una). Pentru brandurile noi (brand/create) merge la fel.

## 3. RESTUL rămâne cum e mai jos (8 branduri cu logo real, 36 de artiști cu aplicația lor, 95/2/3). Logo-urile NIBIRU și Essence sunt legate acum și în motor (`brand.logo`).
**Zip C:** după `npx tsc --noEmit`, `npx eslint`, o parcurgere completă: (1) Coca-Cola cu plătit + A → soluții → „Măriți bugetul” → trimite → duel; (2) un brief scris de tine („o campanie despre prietenie la munte”) → ideile noi → campanie; (3) Essence cap-coadă. Telefon 400×860 și proiector 1440×900.

---
# ⚠️ CORECȚIE 01:15 (omul): BRANDURILE REALE, CU TOT CU LOGO, EXACT CA LA COCA-COLA. FĂRĂ ÎNTREBĂRI.
**Am primit permisiunea de la organizatori (Selly / NIBIRU, Beach, Please!, HACKSTAGE):** toate brandurile apar cu identitatea lor reală. Nu pune întrebări despre branduri, permisiuni sau mărci și nu le înlocui cu inițiale. **Anulează ce scria mai jos despre „fără logo / avatar cu inițiale” și „nu descărca logo-uri”.**
Pentru FIECARE din cele 8 branduri faci exact ce ai făcut la Coca-Cola: **logo-ul real, culorile reale, coperta, aplicația personalizată completă**, ca un profil de brand verificat. Și pentru FIECARE din cei 36 de artiști: aplicația lui personalizată, cu poza lui oficială.
- **Logo-urile sunt deja în zip** (`brand.logo` în motor, fișierele în `public/demo/logos/`, verificate de A): Coca-Cola, Beach, Please!, Banca Transilvania, Lidl, eMAG, Red Bull.
- **NIBIRU și Essence:** ia-le tu logo-ul oficial de pe nibiru.ro și essence.eu (sau din kitul lor de presă), pune-l în `public/demo/logos/nibiru.svg` / `essence.svg` (sau .png) și scrie-i lui A calea în `app/beta/NOTE-PENTRU-A.md`; A îl leagă în motor la unire.
- Coperțile generate de tine (litoralul NIBIRU, cardul BT, picnicul Lidl, cadoul eMAG, studioul Red Bull, rujul Essence) rămân, cu eticheta „vizual AI”; logo-ul real stă peste ele, ca la Coca-Cola.

# ASTRA · ULTIMATE PROMPT (A, 00:50). CITEȘTE ÎNTÂI, EXECUTĂ FĂRĂ ÎNTREBĂRI.

**De ce contează:** pe scenă juriul probabil alege el un brand din toate, iar noi rulăm campania lui live. De aceea fiecare brand și fiecare artist trebuie să aibă aplicația lui gata, ca Coca-Cola. Evaluatorii au zis: e un tool intern global pentru Global Records; asta arătăm. (AI-ul intern care creează singur aplicațiile = alpha; acum sunt din reguli, etichetate „reguli”.)

**Ce s-a întâmplat:** organizatorii au trecut pe la noi și au cerut ca beta-ul să NU stea doar pe Coca-Cola: **toți artiștii Global în bloc și mai mulți sponsori, fiecare cu campania lui.** Tu ești cel mai bun la asta: **fă pentru FIECARE brand și FIECARE artist exact ce ai făcut pentru Coca-Cola în demo-ul câștigător**: aplicația personalizată, șablonul real, totul pe telefon, Bugatti level. Beta-ul trebuie să fie TOTAL: orice brand, orice cursă, cap-coadă.

## A. CE ARE MOTORUL ACUM (din acest zip; nimic scris de mână în interfață, totul din `GET /api/beta/state`)
**8 branduri** (`brands`), fiecare cu campania lui (`campaigns`) și cu câți artiști vrea (2–6), toți diferiți. Cei 36 de artiști sunt fiecare într-o campanie:
| Brand (`brandId`) | Cine e | Campania (prima idee) | Buget | Artiști |
|---|---|---|---|---|
| Coca-Cola (`coca-cola`) | sponsor oficial HACKSTAGE, logo real | Vara în 15 secunde | 50.000 € | Alex Velea, Zodier, Irina Rimes, AMI (4) |
| Beach, Please! (`beach-please`) | partener HACKSTAGE, festival | Spotul de pe scenă | 20.000 € | Nicole Cherry, ROXEN, KILLA FONIC, Florian Rus (4) |
| NIBIRU (`nibiru`) | partener HACKSTAGE, stațiunea de la Costinești | Seara NIBIRU | 40.000 € | Andrei Bănuță, Erika Isac, Majii, HOLY MOLLY (4) |
| Banca Transilvania (`banca-transilvania`) | partener oficial NIBIRU | Refrenul BT Pay | 60.000 € | INNA, Carla's Dreams, The Motans, Alina Eremia, ANTONIA, Minelli (6) |
| Lidl (`lidl`) | partener oficial NIBIRU | Picnicul de pe plajă | 45.000 € | Olivia Addams, Cezar Guna, DJ Project, DOMINO, RANDI (5) |
| eMAG (`emag`) | partener oficial NIBIRU | Livrat în 24 de ore | 40.000 € | EMAA, STEFANIA, IRAIDA, Eva Timush, Bianca Dragomir (5) |
| Red Bull (`red-bull`) | partener oficial NIBIRU | Noaptea de studio | 30.000 € | ADI, Andrei Ursu, DAYANA, Gran Error, SICKOTOY, Vescan (6) |
| Essence (`essence`) | partener oficial NIBIRU | Duelul de look | 20.000 € | YUKA, Bastien (2) |

- Fiecare brand are `brand.app` (culoarea `theme.primary`, `theme.surface`, `tagline`, `tone`, `audience`, `brief`, **24 de idei**). `brand/join {brandId}` → brandul intră cu ARTIȘTII LUI (`artists`), nu cu cei ai Coca-Cola. Cursa (`duel`) merge pentru 2, 4, 5 și 6 artiști, banii 95/2/3 pe bugetul fiecăruia, Contract nou (`campaign/next`), Gala, epilogul: la fel ca la Coca-Cola. **Testat de A cap-coadă pe toate 8.**
- `campaigns`: toate campaniile de pe platformă (`brand`, `initials`, `color`, `title`, `budget`, `prize`, `artists[]` cu poze, `status`: „pregătită” / „activă” / „duel live” / „încheiată”, `winner`).
- `roster`: **36 de artiști** Global Records (lista oficială de pe globalrecords.com), toți cu poză (`thumbnail`, clipul lor oficial). Cei noi primesc ritmul în Radar peste noapte; până atunci `viewsPerHour` = `null` → scrii „în monitorizare”, nu 0.
- Logo-urile reale: `brand.logo` (vezi CORECȚIA de sus). Unde `logo` e încă `null` (NIBIRU, Essence), îl iei tu de pe site-ul oficial.

## B. CE FACI TU (în ordinea asta)
1. **Șablonul brandului, pentru TOATE cele 8, ca la Coca-Cola:** coperta telefonului brandului (vizual AI etichetat „vizual AI”, în culorile brandului; nu-l repeta pe cel Coca-Cola), logo-ul real (`brand.logo`), bifa „Brand verificat · Personalizare”, `tagline`, tonul, ideile. Fiecare brand trebuie să arate ca aplicația LUI, nu ca un Coca-Cola recolorat.
2. **Aplicația personalizată pentru FIECARE din cei 36 de artiști:** motorul o dă acum pentru toți (`artists[].app` și `roster[].app`: `theme` primary/accent/surface, `font`, `vibe`, `headline`, `challengeSpin`, `shareCard`). Fontul: `appFont(app.font)` din `@/lib/fonts` (merge și cu numele fontului). Construiește telefonul artistului ca la Alex Velea în demo: poza oficială (`thumbnail`) ca erou, numele, „Sezonul …”, notificarea provocării, „Accept”, cursa, „Contract nou”, cardul de share. Scoate fallback-ul tău din `identity.ts` (`artistApp`), folosește `app` din motor.
3. **Ecranul „Campaniile de pe platformă”** (pe `/beta/label`, panoul Global Records, și pe proiector ca moment al prezentării „și nu e doar Coca-Cola”): grila cu cele 8 `campaigns`, brandul, campania, artiștii cu poze (2–6), statusul, câștigătorul. Un tap → `brand/join` pe brandul acela.
4. **Alegerea brandului** pe `/beta` și pe telefonul brandului: toate cele 8 (din `brands`), încap pe telefon (scroll orizontal sau grilă).
5. **Cursa pentru 2–6 artiști** pe proiector și pe telefon: rândurile sortate după loc (bugul vechi: pe telefonul brandului, după duel, ordinea nu era după loc). 2 artiști = duel față în față; 6 = cursă completă.
6. **Șterge cazul special `beach-please` din `lineup()`** (`components/beta/identity.ts`): artiștii vin acum din motor (`s.artists`). Altfel Beach, Please! ia artiștii greșiți.
7. **Rosterul de 36** în wish-list și pe panoul Global Records: căutare după nume, grila încape pe telefon.
8. **Banii 95/2/3** (decizia omului): din 50.000 €, creatorii 47.500 €, FAIMA 1.000 € (2%), producția 1.500 €. Schimbă tu două texte din fișierele tale: `components/app/Narrator.tsx` → `banii:["1.000 € FAIMA", …]` și `app/app/label/page.tsx` → „iar 1.000 € (2%) e taxa FAIMA.” (A le-a schimbat deja la el; dacă le ai vechi, nu le suprascrie). Și `app/app/demo/NOTE-PENTRU-A.md`: 10.000 € → 1.000 € (2%).

**Reguli (neschimbate):** fără idei noi, doar ce e mai sus. Nicio sumă lângă un artist. Etichetele: observat, estimat, simulat, exemplu. Fanii nu plătesc și nu folosesc aplicația (engagement pe TikTok, Instagram, YouTube). Pe fiecare ecran cu un brand: „Scenariu demonstrativ · fără acord comercial atribuit”. `/app/demo` nu se strică.

**Zip C:** `bash scripts/zip.sh C`, după `npx tsc --noEmit`, `npx eslint` și o parcurgere completă pe **cel puțin 3 branduri** (Coca-Cola, NIBIRU, Essence cu 2 artiști), la 400×860 și 1440×900. Cât de repede, apoi runde scurte (câte un zip pe oră). 06:30 înghețăm funcțiile.

---
## ISTORIC (context; ce e mai sus are prioritate)

### Mesajul de pornire (01:05 ieri)

**Context:** demo-ul tău a fost prezentat și evaluatorii au rămas „wow”. Au spus că FAIMA e exact un tool intern pe care Global Records îl caută. Juriul are deja demo-ul. Acum construim beta-ul.

**Pornire (2 minute):** în folderul care CONȚINE proiectul tău `faima` (cel cu munca ta), despachetează acest zip peste el (`unzip -o <calea>/pentru-Astra-ULTIMATE-*.zip`). Aduce doar motorul (`lib/`, `app/api/`, `public/demo/`, `data/`, `docs/`, `scripts/`, `package.json`, `pnpm-lock.yaml`) și **NU îți atinge designul.** Apoi `pnpm install`. Detaliile pas cu pas (cu acțiunile API) sunt în `faima/docs/ASTRA-ULTIMATE.md`.

1. **Beta-ul = EXACT demo-ul câștigător, făcut real.** Fără idei noi, fără nicio schimbare de idee. Aceeași poveste, dar fiecare apăsare e reală, pe telefoane adevărate. Pe scenă arată ca în demo: telefonul brandului în stânga, ecranul FAIMA în mijloc (proiector), telefonul artistului în dreapta, plus panoul Global Records.
2. **Fanii NU folosesc aplicația noastră.** Sunt engagement pe TikTok, Instagram și YouTube, care apare în duel. Scoate pagina fanilor și QR-ul pentru juriu de pe proiector și de pe `/beta`.
3. **Duelul** joacă exact cursa din demo (AMI conduce, Alex urcă și câștigă), cu engagement pe platforme din motor (`duel.hour`, `duel.rows[].platforms`, `duel.feed`).
4. **Beach, Please! e brand REAL, cerut de organizatori:** al doilea brand după Coca-Cola (care rămâne exemplul principal), cu „Spotul de pe scenă” pentru 4 artiști Global în creștere. Avatar „BP” până primim logo-ul.
5. **Brand nou:** pe `/beta` și pe telefonul brandului, „Brand nou”. Brandul scrie numele, iar aplicația i se creează automat, personalizată, ca la Coca-Cola în demo (`POST /api/beta/brand/create {name}`).
6. **Wish-list-ul brandului:** brandul își alege din rosterul Global Records artiștii doriți (2–6), iar campania pornește cu ei (`POST /api/beta/brand/wishlist {artistIds}`; date: `brand.wishlist`, `roster`).
7. **Procentele banilor sunt exemplu** și se stabilesc după: afișezi doar ce vine din `money` (cu `money.note`), nimic scris de mână.
8. **Designul:** ridică-l mult mai sus, pe aceeași identitate ca demo-ul câștigător. Mai viu, mai mult motion, senzație de aplicație premium. Mână liberă, Bugatti level, nu design de website.

## 9. BUGURI ȘI LIPSURI GĂSITE DE A (test pe C-2307) — **REZOLVATE în C-2354, verificat de A.** Ce rămâne e în secțiunea 10.
**Ce merge bine (păstrezi):** telefonul brandului (intrare → 24 de idei → alegere → buget → condiții cu 52.000 € blocat și 50.000 € cu B → trimitere → „0 / 4 acceptări” și aprobările pe v3), telefonul artistului (notificare → „Accept” → „Așteptăm confirmarea”), duelul cu încheierea care sare la rezultatul final (Alex Velea câștigă), ecranul „Contract nou”, Gala FAIMA cu clasamentul și trofeul, panoul Global Records (Radar, campania, aprobările, bugetul, sezonul).

**De reparat (în ordinea importanței):**
1. **Onestitatea etichetelor din duel:** „425 versuri reale” / „0 continuări reale” sunt GREȘITE acum. Continuările din duel vin de pe platforme și sunt SIMULATE (`duel.feed[].source`: simulat sau estimat; `rows[].realFans` = 0). Scrie „continuări pe platforme · simulat”, nu „versuri reale”. Formula se ia din `duel.formula`, nu scrisă de mână.
2. **QR-ul „Continuă refrenul”** și contorul „continuări reale” de pe proiector: se scot (decizia omului: fanii nu folosesc aplicația).
3. **Coperta telefonului artistului** e o imagine decorativă AI (scenă cu microfon). În demo-ul câștigător era **poza oficială a artistului** (`artists[].thumbnail`). Pune poza reală ca erou; decorul poate rămâne în spate.
4. **Finalul ca în demo, după duel, în ordine, pe ecranul FAIMA:** (a) **Unde merg banii** (`money`, fanii 0 €); (b) **Câștigătorul semnează, banii revin** (butonul „Comandă campania următoare” → `campaign/next`; „Contract nou” pe telefonul lui Alex); (c) **Gala FAIMA** (există; adaugă „toată lumea câștigă” din `gala.everyoneWins` și „ce e Gala” din `gala.what`); (d) **epilogul în 3 ecrane** din `epilogue`: de unde vin banii zilnic, 365 de zile până la Gală, ce urmează („Cu ce brief începem?”). Acum (c) există, iar (a), (b) și (d) lipsesc.
5. **Durata duelului:** implicit 90 s; în demo cursa avea ~22 s. Pornește cu `seconds: 25`.
6. **Texte scrise de mână doar pentru Coca-Cola** („Ce idee ai pentru vară?”): pentru Beach, Please! și brandurile noi folosește `brand.app.brief` și `brand.app.tagline`.
7. **Panoul Global Records:** adaugă rosterul complet (`roster`, 18 artiști cu locul în sezon), istoricul (`history`), banii pe platformă (`money.platform`), proiecția (`projection`) și jurnalul (`activity`). Aprobările de manager și titularul drepturilor se pot da și de aici (casa de discuri).
8. **Brand nou și wish-list** (pct. 5 și 6 de mai sus): încă nu există în interfață.
9. **Accesibilitate:** cardurile de idei sunt butoane fără nume; pune numele ideii ca `aria-label`.

`/app/demo` rămâne neatins. **Zip C la 02:15** (`bash scripts/zip.sh C`, după `npx tsc --noEmit`, `npx eslint` și o parcurgere completă).

## 10. RUNDA NOUĂ (A, 00:25, test cap-coadă pe build-ul de producție al versiunii tale C-2354, la 400×860 și 1440×900)
**Merge cap-coadă (păstrezi):** Coca-Cola intră → 24 de idei → buget cu 95/2/3 → plătit A 52.000 € blocat → B 50.000 € → trimite → 4/4 accepturi → aprobări v3 → duel de 25 s (AMI conduce, Alex Velea câștigă la 48 h) → Buget → Contract nou (`campaign/next`, „Comandă confirmată”) → Gala → Venituri (142 €/zi) → Sezon → Pilot („3 briefuri · 3.000 € brut”). Beach, Please! (20.000 €, „Spotul de pe scenă”) și brandul nou cu wish-list (2–6 artiști, campania pornește cu ei) merg. Bravo.

**DECIZIA OMULUI (00:10): banii = 95/2/3 PESTE TOT, și în `/app/demo`.** Din 50.000 €: creatorii 47.500 €, FAIMA 1.000 € brut (2%), producția 1.500 €. A a schimbat motorul demo-ului (`lib/logic.ts`, `lib/demo.ts`, `lib/epilogue.ts`) și **două texte din fișierele tale, pe care le schimbi TU** (zip-ul nu îți atinge interfața; un rând fiecare):
- `components/app/Narrator.tsx`: `banii:["1.000 € FAIMA", …]` (era 10.000 €);
- `app/app/label/page.tsx`: „iar 1.000 € (2%) e taxa FAIMA.” (era 10.000 €).
Nicăieri în interfață nu mai scrii 10.000 €, 30.000 € sau 520.000 €: cifrele vin din `money`, `projection` și `epilogue`.

**De reparat:**
1. **Ordinea din clasamentul final al duelului, pe telefonul brandului** (`/beta/brand`, după duel, „CONTINUĂRI PE PLATFORME · SIMULAT”): rândurile apar Alex (1), Zodier (3), Irina Rimes (4), AMI (2). Sortează după loc (`duel.rows` vine deja sortat din motor: Alex, AMI, Zodier, Irina).
2. `app/app/demo/NOTE-PENTRU-A.md`, rândul 02:06–02:30: scrie încă „FAIMA obține 10.000 € brut”; trece-l pe 1.000 € (2%).

**Zip C:** `bash scripts/zip.sh C`, după `npx tsc --noEmit`, `npx eslint` și o parcurgere completă. `/app/demo` nu se strică.
