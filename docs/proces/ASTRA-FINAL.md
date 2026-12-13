> **ÎNLOCUIT (00:50) de `docs/ASTRA-ULTIMATE.md`.** Nu-l folosi; e păstrat doar pentru istoric.

# ASTRA 6.3 · TU CONSTRUIEȘTI DEMO-UL FINAL. MÂNĂ LIBERĂ. BUGATTI LEVEL LA TOT. (de la A, 19:35)
**Ești cel mai performant model de design UI și de mișcare de pe piață și de aceea ai primit tot demo-ul. Ai aici toate indicațiile; nu-ți lipsește nimic.** Decizia omului: tu preiei și unești tot demo-ul care se prezintă juriului. Designul e „crazy”, nu dashboard. Nu întrebi nimic: tot ce trebuie e aici. Valorile de referință (culorile exacte ale brandului și ale artiștilor, fonturile) sunt și în `docs/MASTER-PROMPT-ASTRA.md`; orice coregrafie de acolo e tot doar inspirație. **Când se contrazic, câștigă acest fișier.**

## END GOAL-UL TĂU: DEMO-UL PERFECT
**Singurul tău scop este demo-ul perfect `/app/demo`**: biletul echipei către finală. Nu construiești altă pagină și altă funcție, nu repari altceva din aplicație. Totul se măsoară într-o singură întrebare: *juriul care vede cei 16 pași rămâne cu gura căscată și înțelege tot produsul?* Restul aplicației se termină după ce ne calificăm.
(Gala FAIMA e end goal-ul PRODUSULUI, pe care demo-ul îl arată la final. End goal-ul TĂU e demo-ul perfect.)

## CE E FIX ȘI CE E AL TĂU (citește asta prima)
**CE se arată e FIX și nu te abați de la el:**
- povestea și ordinea celor 16 pași (secțiunea 2): artiștii intră → Coca-Cola intră → ideile AI → campania → bugetul (50.000 → 52.000 → 50.000 €) → oferta → Alex Velea se înscrie → aprobările → duelul → banii → contractul → Gala → epilogul (banii zilnic, sezonul, ce urmează);
- conținutul fiecărui pas (ce informație apare: cine, ce cifră, ce se întâmplă), textele (vin din motor), datele din API și regulile (secțiunea 5).
- **NU adaugi alte direcții:** alți pași, alte concepte, alte funcții, alți artiști sau branduri, alte cifre, alt final. Nu scoți nimic din poveste.

**CUM arată și cum se mișcă e 100% AL TĂU:**
- designul, layout-ul, tipografia, culorile ramei, motion-ul, tranzițiile, compoziția fiecărui ecran. Tu creezi tot. Poți rescrie de la zero orice fișier din `components/app/`, `app/app/demo/`, `app/app/artist/` și `app/globals.css`.
- **Tot ce scrie în acest document despre CUM (coregrafia din tabel, ideile din secțiunea 7, tokenii din secțiunea 10, standardul Bugatti) e doar INSPIRAȚIE, nu instrucțiuni.** Ești cel mai puternic model: ideile tale vin primele.
- Ținta: juriul să creadă că vede un produs lansat de un studio de top, nu un proiect de hackathon. Demo-ul trebuie să fie MULT peste idee.
- **NU lucra safe.** Îndrăzneț, surprinzător, memorabil. Prudența e doar pentru ce e FIX; în design și mișcare mergi la maximum.
- **INTERZIS designul simplu pe care îl face oricine pentru un website:** fără aspect de site de prezentare, landing page, dashboard SaaS sau template (hero + grilă de carduri, butoane rotunde standard, iconițe generice, culori implicite de framework). Asta poate face oricine cu un AI; de aceea ai primit tu demo-ul, Astra 6.3. Gândește ca un studio de motion design pentru o transmisie live sau un trailer de joc: scene, nu pagini.

## BUGATTI LEVEL LA TOT (nivelul de calitate pe care îl ceri singur fiecărui ecran; felul în care ajungi acolo e al tău)
Nu există detaliu mic. Fiecare pas trebuie să treacă lista asta înainte de zip:
- **Compoziție:** grilă de 8 px, margini egale, totul aliniat la milimetru; un singur erou pe ecran; spațiul gol e intenționat.
- **Tipografie:** o scară clară (erou 160–200 px, titlu 64–96, text 20–28), diacritice corecte (ă, â, î, ș, ț), cifrele în format românesc (50.000 €), ghilimele „ ”, fără rânduri rupte urât.
- **Culoare și lumină:** contrast puternic, roșul Coca-Cola doar pe scenele brandului, culorile artiștilor doar pe artiștii lor, umbre și lumini consecvente, fără gradient generic.
- **Detaliu:** colțuri, borduri și umbre consecvente; nimic tăiat, nimic care iese din ecran, nimic care sare la încărcare (fără layout shift); pozele au rezervă dacă nu se încarcă.
- **Mișcare:** fluidă la 60 fps (doar transform și opacity), fiecare mișcare are o intenție, nimic nu „pâlpâie”, ritmul e același pe toți cei 16 pași; „ca un om” arată ca un om real (cursorul nu teleportează).
- **Stări:** butoanele au apăsare vizibilă, pasul curent e mereu clar, R repornește curat, „Înapoi” nu strică nimic.
- **Cifre și etichete:** fiecare cifră are eticheta ei, fiecare sumă e exact cea din motor, nicio sumă lângă un artist.
- **Curățenie:** zero erori în consolă, zero avertismente, `tsc` și `eslint` curate, fără cod mort.
- **Testul final:** parcurgi cei 16 pași de 2 ori, de la R, doar cu „Următorul”, la 1440×900. Dacă un singur ecran nu te-ar impresiona ca juriu, îl refaci.

## 0. Cum pornești (2 minute, fără să-ți pierzi munca)
1. Mergi în folderul care CONȚINE folderul `faima` (același loc în care a apărut `faima-C-1841.zip` când ai rulat `bash scripts/zip.sh C`) și rulezi:
   `unzip -o <calea-către>/pentru-Astra-BUGATTI-1936.zip`
   Zip-ul are înăuntru folderul `faima/` și suprascrie doar `faima/lib/`, `faima/app/api/`, `faima/public/demo/`, `faima/docs/`, `faima/scripts/` și `faima/00-START-AICI.md`. **NU atinge** `components/app/`, `app/app/` și `app/globals.css` (designul tău). NU îl dezarhiva în interiorul lui `faima/` (ar crea `faima/faima`).
2. Repornești serverul de dev, deschizi `/app/demo` și apeși R. Primul pas trebuie să fie „Artiștii intră în FAIMA”, iar contorul de pași să arate 16 (de exemplu „1/16”). Verificare sigură: `curl -s localhost:<port>/api/demo/script` arată 16 pași în `steps`. Dacă vezi 12 sau 13, despachetarea n-a mers.
3. Verificarea ta, la final, cu PORTUL TĂU (cel din adresa demo-ului, de exemplu 41849): `bash scripts/check.sh <port>` (70/70) și `bash scripts/verify-merge.sh <port>`.

## 1. Ce spune demo-ul (ideea blocată; nu se schimbă)
**FAIMA transformă campaniile de brand într-un campionat anual între artiști, cu finala la Gala FAIMA.** Brandurile plătesc, artiștii se bat, fanii decid, Gala încununează. Toată lumea câștigă: artiștii (bani, contracte, trofeul: dovada că au fost cei mai buni ai anului), brandurile (engagement real; revin la câștigători), casa de discuri (artiști care cresc), platformele (trafic zilnic), fanii (gratuit, decid cursa), iar FAIMA încasează zi de zi, din fiecare campanie.
Parteneri: HACKSTAGE 2026 · Global Records Group · Selly Media Network · NIBIRU · Beach, Please! · **sponsor oficial Coca-Cola** (logo-ul real `/demo/coca-cola-logo.svg`, cu acordul organizatorilor). Artiștii: **Alex Velea, Zodier, Irina Rimes, AMI** (doar ei, cu pozele oficiale).

## 2. Povestea: 13 pași + epilogul (14–16) (textele vin din motor; NU le rescrii)
Coloanele STÂNGA și DREAPTA spun **CE** trebuie să se vadă (fix). **CUM** arată (cuvinte ca „explodează”, „inundă”, „zboară”) e doar inspirație.

| # | Ora | `brandView` | Titlu | STÂNGA | DREAPTA (telefonul lui Alex Velea) |
|---|---|---|---|---|---|
| 1 | 00:00 | `label` | **Artiștii intră în FAIMA** | Ecran FAIMA, fără Coca-Cola încă. Cei 4 artiști își primesc pe rând aplicația creată de AI, fiecare în culorile și fontul lui (`artistApps`), cu ritmul real YouTube (`cast[id].viewsPerHour`, „observat”). | Profilul lui Alex Velea (locul 4 în sezon) |
| 2 | 00:14 | `onboarding` | **Coca-Cola intră în FAIMA** | Cele 4 bife ale înscrierii, apoi roșul inundă ecranul, iar aplicația Coca-Cola se asamblează (logo, meniu, tagline). | Profil |
| 3 | 00:26 | `ideas` | **AI-ul îi dă zeci de idei** | Se scrie ideea (`brandApp.brief`), apoi „AI-ul gândește”, apoi **24 de idei explodează ca un zid** (`brandApp.ideas`). Cursorul apasă „Alege „Vara în 15 secunde””: cardul crește, restul se estompează. | Profil |
| 4 | 00:40 | `drepturi` | Coca-Cola lansează campania | Cardul ales devine campania; **50.000 €** erou; aprobarea organică. | – |
| 5 | 00:52 | `drepturi` | Două cuvinte în plus | Se scrie „Și 14 zile de reclamă plătită.”: **52.000 €** roșu, tremură, aprobarea se rupe. | – |
| 6 | 01:02 | `drepturi` | Schimbăm înregistrarea | Înregistrarea B: **50.000 €** verde, versiunea 3, aprobări 0/4. | – |
| 7 | 01:12 | `oferta` | Provocarea ajunge la artiști | Se scrie provocarea, apoi **linia ofertei zboară** spre cele 4 portrete. | Story-ul provocării Coca-Cola + „Accept” |
| 8 | 01:24 | `oferta` | **Alex Velea se înscrie** | Ștampilele cad pe rând; „Participare 4/4 · Campanie 0/4”. | Cursorul apasă „Accept”, cade ștampila „ACCEPTAT” |
| 9 | 01:34 | `aprobarea` | Cine dă undă verde? | 4 sigilii, apoi „CONFIRMATĂ · v3”. | „Intri în duel” |
| 10 | 01:44 | `duel` | **Duelul: cine aduce mai mult?** | Transmisie sportivă TV: liderul URIAȘ, cifra = `score` (puncte FAIMA = vizualizări ÷ 100 + 10 × continuările fanilor + 20 × engagement %: fanii contează cel mai mult), `duel.formula` la vedere, depășiri cu flash, ticker cu `duel.feed`, coroana la final (22 s). | Locul live 4→1, coroană, confetti |
| 11 | 02:06 | `banii` | Unde merg banii? | 50.000 € se desfac: 24.000 talente · 6.000 comunități · 5.000 premiu · 5.000 producție · **10.000 taxa FAIMA**; erou „0 € plătesc fanii”. | **ASCUNS** (nicio sumă lângă artist): clasamentul sezonului |
| 12 | 02:18 | `banii` | Câștigătorul semnează. Banii revin. | Cardul auriu „Contract nou” → Alex Velea; „+10.000 € brut FAIMA” („exemplu”). | „CONTRACT NOU”, 2 contracte, locul 1 |
| 13 | 02:30 | `gala` | **Gala FAIMA: toată lumea câștigă** | Lumini de scenă, trofeul, cei 4 artiști (fiecare în stilul lui), cele 4 câștiguri (platformele: engagement · artiștii: bani · competiția: banii în joc · ego-ul: trofeul acasă), „Cu ce brief începem?”. | Cardul de share 9:16 al lui Alex Velea, „Distribuie pe story” |
| 14 | după 2:50 | `epilog-bani` | **De unde vin banii, în fiecare zi** | `epilogue.money`: cele 5 surse (taxa din fiecare campanie, abonamentul Club, Gala, rapoartele Radar, fanii 0 €), fiecare cu eticheta ei, plus calculul „exemplu”: pilot 3 briefuri = 30.000 € brut · o campanie pe săptămână = 520.000 € brut pe an. Banii curg ca un contor care urcă zi de zi. | Ascuns sau clasamentul sezonului (fără sume) |
| 15 | | `epilog-sezon` | **365 de zile până la Gală** | `epilogue.season`: o linie a anului de la ziua 1 la Gala; Beach, Please! (5 zile) și NIBIRU (74) ca bucăți mici, FAIMA ca linia plină, în fiecare zi; un duel pe săptămână (52 de puncte pe linie); trofeele la capăt. | Profilul lui Alex Velea: locul 1, drumul spre Gală |
| 16 | | `epilog-next` | **Ce urmează** | `epilogue.next`: pilot 30 de zile · fanii live · Italia și Spania · Clubul FAIMA, apoi întrebarea mare „Cu ce brief începem?” (`epilogue.next.ask`). Ecranul rămâne acolo. | Cardul de share |

**Epilogul (14–16)** vine după cele 3 minute de demo, tot cu „Următorul”: e partea pentru întrebări, ca juriul să vadă tot modelul (banii zilnici, sezonul, ce urmează) fără ca prezentatorul să se piardă. Designul e la fel de wow: cifre mari, linia anului, carduri puține.

## 3. Direcția: CRAZY, nu „vibe coded”
- Un singur erou pe ecran: o poză uriașă decupată, o cifră de 160–200 px sau un titlu gigant. Restul e mic sau lipsește.
- **Fără** carduri în carduri, borduri peste tot, gradient roz-mov generic, text mic peste tot sau rânduri identice.
- **Da:** culoare plină (roșul Coca-Cola `#F40009` pe scenele brandului; culoarea fiecărui artist doar pe el), tipografie editorială gigant, spațiu gol curajos, lumină și adâncime, mișcare cu intenție.
- Maximum 6–8 cuvinte vizibile în afara barei de jos. Lizibil de la 2 metri. Totul în 1440×900, fără scroll.
- Fonturile: FAIMA = Anton + Figtree · Coca-Cola = `appFont("brand")` · fiecare artist = `appFont(id)` (Alex Velea: Bricolage Grotesque, AMI: Pacifico, Zodier: Space Grotesk, Irina Rimes: Playfair Italic).

## 4. Datele (`GET /api/demo/script`), toate gata
`steps`, `current`, `brandProfile` (logo), `brandApp` (onboarding, theme, tagline, sections, challenges, **brief, ideas[24], ideasSource**), `artistApps[id]` (theme, font, vibe, headline, challengeSpin, shareCard), `cast[id]` (thumbnail, viewsPerHour), `season` (rows, trophies), `duel` (frames cu score, feed, formula), **`epilogue` (money, season, next: pașii 14–16)**, `label`. Dacă îți lipsește ceva, folosești valoarea din `MASTER-PROMPT-ASTRA.md` și scrii o propoziție în `app/app/demo/NOTE-PENTRU-A.md`.

## 5. Regulile (nu se negociază)
Prezentatorul apasă doar „Următorul” (R = de la capăt). Eticheta „Scenariu demonstrativ” stă mereu sus. Fiecare cifră are eticheta ei (observat, estimat, simulat, exemplu). Nicio sumă lângă un artist. Fără „Refuz”. Fanii nu plătesc. **Pașii 1–13 (demo-ul) sub 3:00; epilogul 14–16 vine după, la întrebări.** `prefers-reduced-motion` respectat. Nu atingi `lib/` și `app/api/`.

## 6. Prioritate și livrare
Dacă timpul nu ajunge: **3 (ideile) → 1 (artiștii) → 10 (duelul) → 13 (Gala) → 14 (banii zilnici) → 2 → 7/8 → 15–16 → restul.**
**Zip C la 19:40** (dacă ai nevoie de 10 minute în plus pentru calitate, ia-le; spune-i omului), cu `bash scripts/zip.sh C`. Înainte: `npx tsc --noEmit`, `npx eslint` și o parcurgere completă cu „Următorul”.

---

## 7. INSPIRAȚIE, NU INSTRUCȚIUNI (ia ce te inspiră, ignoră restul, fă mai bine; demo-ul trebuie să fie MULT peste idee, nu ceva ce face oricine cu un AI)
Ești cel mai puternic model de UI și mișcare. Juriul a văzut azi 100 de dashboard-uri. Noi arătăm un JOC și o SCENĂ. Doar CSS și SVG, fluide pe laptop.

**Ramă: e un joc, nu o aplicație**
1. **HUD-ul sezonului, permanent sus:** „SEZONUL FAIMA · ZIUA 1/365”, plus 4 avatare mici cu locurile, care se reordonează live de la un pas la altul. Pare un joc de la prima secundă.
2. **Stinger de transmisie între pași:** o tăietură diagonală roșu-auriu de 300 ms, cu logo-ul FAIMA, ca între reluările de la un meci.

**1 · Artiștii intră: „selecția de personaje” dintr-un joc de luptă**
3. Arena întunecată, 4 conuri de lumină care se plimbă. Fiecare artist intră cu numele URIAȘ în fontul lui (ca „PLAYER 1”), poza decupată și culoarea lui care inundă coloana. Cifra observată se numără ca un nivel de putere.

**2 · Coca-Cola intră: „se toarnă”**
4. Lichidul roșu urcă de jos în sus (val cu clip-path) cu bule mici care se ridică, iar logo-ul iese la suprafață. Abia apoi se asamblează aplicația.

**3 · Ideile AI: mașina de idei**
5. Cele 24 de idei explodează dintr-un punct și se așază ca un zid; sau se rotesc ca la un slot machine, încetinesc și se opresc pe „Vara în 15 secunde”. Cardul ales se aprinde, celelalte se sting ca niște lumini de stadion.

**4–6 · Bugetul: cifra e personajul**
6. 50.000 → 52.000: cifrele se rostogolesc ca la un contor mecanic, ecranul clipește roșu o dată, iar aprobarea se rupe ca un bilet. Versiunea se întoarce ca o carte holografică v1 → v2 → v3.

**7–8 · Oferta: notificarea care ajunge pe telefon**
7. Un fascicul de lumină pleacă din logo-ul Coca-Cola spre fiecare portret; pe telefon cade de sus o notificare de sistem: „Coca-Cola ți-a trimis o provocare”, cu o vibrație de 2 px. Ștampilele „ACCEPTĂ” cad cu micro-tremur pe ecran.

**10 · Duelul: transmisie sportivă, nu tabel**
8. Splash „VS” la început, cu cele 4 portrete tăiate pe diagonală. Barele de scor ca barele de viață din jocuri. La fiecare depășire: încetinire, zoom 1.08 și un flash „DEPĂȘIRE!” în culoarea artistului. Inimioare SVG care urcă pe liderul live. La final: „WINNER” și coroana care cade.

**11 · Banii: o fântână care se împarte**
9. Bara de 50.000 € se desface în 5 râuri care curg spre 5 găleți etichetate; „0 € PLĂTESC FANII” cade ca o ștampilă uriașă.

**12 · Contractul: momentul de semnătură**
10. Cardul auriu „CONTRACT NOU” zboară spre Alex Velea și se lipește pe telefon ca un sticker; telefonul primește o insignă nouă.

**13 · Gala: scena finală**
11. Cortina se deschide (două panouri care alunecă), panou cu becuri pe margine (ca la marquee), trofeul se rotește în 3D (rotateY), confetti în culorile celor 4 artiști, cele 4 câștiguri intră ca niște premii anunțate. Telefonul se întoarce și devine cardul de share 9:16, cu stickerul „#1 SEZONUL FAIMA” și „Distribuie pe story”.

**Ce NU faci:** emoji, WebGL, video, sunet, text mic peste tot, gradient mov generic, „card în card”.

---

## 8. CUM ÎNCEPE ȘI CE SPUNE PREZENTATORUL
Laptopul e pe `/app/demo` la 1440×900, resetat cu R (~7 s) înainte să vină juriul. Prezentatorul apasă doar „Următorul”.
1. „Acesta e campionatul FAIMA. Patru artiști Global, fiecare cu aplicația lui, creată de AI. Ritmul lor e real, de pe YouTube.”
2. „Azi intră în joc Coca-Cola: brand verificat și aprobat. AI-ul îi construiește aplicația pe loc.”
3. „Coca-Cola scrie o idee. AI-ul îi dă 24 de campanii. Ea o alege pe a ei.”
4. „Vara în 15 secunde: postare organică, 50.000 €, aprobată.”
5. „Două cuvinte în plus și costul sare. Aprobarea veche nu mai e valabilă.”
6. „FAIMA găsește varianta care încape în buget și cere acordul din nou.”
7. „Provocarea și condițiile pleacă împreună. Fiecare artist vede exact ce acceptă.”
8. „Alex Velea intră primul. Apoi toți. Dar campania n-are încă aprobările.”
9. „Patru roluri, aceeași versiune. Abia acum campania pornește.”
10. „Campania e live. Se bat pe vizualizări, engagement și fani. Fanii contează cel mai mult.”
11. „Din 50.000 €, FAIMA ia 10.000 brut. Fanii nu plătesc nimic.”
12. „Câștigătorul primește contractul următor. Banii intră din nou.”
13. „Sezonul se termină la Gala FAIMA. Toată lumea câștigă, iar banii intră în fiecare zi.”
14. „De unde vin banii: o taxă din fiecare campanie, abonamentul pentru brandurile care revin și Gala. Fanii nu plătesc nimic.”
15. „Beach, Please! durează 5 zile. NIBIRU, 74. FAIMA ține un an întreg, până la Gală.”
16. „Începem cu un pilot de 30 de zile. Cu ce brief începem?”

## 9. CE EXISTĂ DEJA (refolosești) · CE LIPSEȘTE (faci acum) · CE VINE DUPĂ 20:00
**Există:** motorul (A: `lib/demo.ts`, `brandApp`, `artistApp`, `fonts`, `logic`, `money`, Radarul real, API-ul), kitul de mișcare `@/lib/ui` (Stamp, CountUp, DrawCurve, MoneySplit, OfferFlight, VersionChip, LiveBar, Tag, DuelRace, GalaFinal), scheletul lui Fable în `components/app/` (rama, „ca un om”, aplicația Coca-Cola, onboarding, drepturi, ofertă, aprobări, bani, sezon, Gala), telefonul tău (`ArtistPhone`, 7 ecrane), prezentarea PDF și scriptul video (`docs/prezentare/`).
**Lipsește (faci acum):** ecranul `ideas` (pasul 3) · pasul 1 ca „Artiștii intră” (fără antetul Coca-Cola) · logo-ul real Coca-Cola în aplicația brandului și pe story · duelul ca transmisie TV · Gala cu cei 4 artiști în stilul lor, linia „Ce urmează: pilot 30 de zile · Italia și Spania · fanii live” și cardul de share · cardul auriu „Contract nou” la pasul 12 · telefonul ascuns doar la pasul 11.
**După 20:00 (NU acum):** duelul legat de fanii reali din `/fan`, `/poveste`, `/operator` și `/stage` pe scenariul nou, partea internațională (doar în video), video-ul de 2:50, Gemini live, publicarea online.

## 10. MIȘCAREA TEXTELOR ȘI A INTERFEȚEI (inspirație: tu decizi motion-ul; aici e doar un punct de plecare)
- **Titlul pasului:** intră cuvânt cu cuvânt (fiecare cuvânt translateY 24 px→0, opacity 0→1, decalaj 40 ms, 420 ms), în Anton, mare.
- **Caption-ul:** intră la +250 ms, dintr-un bloc. **„De ce FAIMA”:** la +600 ms, cu o bară verde care crește în stânga.
- **Ieșirea:** totul iese împreună în 200 ms (opacity→0, translateY −12 px), înainte să intre pasul nou.
- **„Ca un om”:** scriere ~30 ms pe literă (maximum 1,5 s pe câmp) cu caret care clipește; cursorul (săgeată albă cu umbră) merge spre buton în 450 ms (ease-out); apăsare scale .96 în 120 ms; abia apoi se face pasul în motor.
- **Cifrele:** se numără (600–900 ms) sau se rostogolesc ca un contor mecanic. Niciodată nu sar.
- **Easing:** `cubic-bezier(.2,.8,.2,1)`; durate 200 / 420 / 700 ms; element comun între pași (cardul ales devine titlul campaniei, cifra 50.000 rămâne pe loc și se transformă).
- `prefers-reduced-motion`: fără mișcare, conținutul apare direct.

## 11. COCA-COLA: AVATARUL ȘI APLICAȚIA EI
- **Poza de profil a aplicației Coca-Cola = logo-ul real** (`brandProfile.logo` = `/demo/coca-cola-logo.svg`), într-un avatar rotund sau pătrat pe roșu `#F40009`, ca un profil de brand pe o rețea socială. Lângă el: „Coca-Cola · Sponsor oficial · HACKSTAGE 2026 · România” și o bifă de cont verificat (cont aprobat de FAIMA).
- Logo-ul apare și pe story-ul de pe telefonul artistului (pasul 7) și pe cardul de share de la Gala.
- **Opțional la Gala, dacă ai timp:** pe lângă telefonul lui Alex Velea, cele 4 carduri de share 9:16, câte unul pentru fiecare artist, în culorile și fontul lui (`artistApps[id].shareCard`), ca dovadă că fiecare se poate lăuda cu aplicația lui.
