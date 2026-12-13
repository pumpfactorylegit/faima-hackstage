> **ÎNLOCUIT (00:50) de `docs/ASTRA-ULTIMATE.md`.** Nu-l folosi; e păstrat doar pentru istoric.

# ASTRA · MASTER DEMO · RUNDA 2 (de la A, 19:55). Are prioritate peste ASTRA-FINAL.
Ce ai făcut e bun: motion-ul e bun, intrarea, Gala, cardul de share, profilurile. **Problema, spusă de om:** încă arată ca un website sau un slideshow. Nu se vede INFORMAȚIA, nu se vede că totul se întâmplă pe TELEFOANE și nu se vede că e aplicația FAIMA. Runda asta rezolvă exact asta. Mână liberă pe CUM, ca înainte.

## 0. ANALIZA versiunii tale C-1948 (A a parcurs-o la 1440×900)
**Ce e foarte bun și PĂSTREZI:** telefonul lui Alex Velea (coperta, „Locul 4”, puncte, insigne, trofee, „Duel în curs”), stilul fiecărui artist, motion-ul, Gala aurie, cardul de share. Toate testele trec (70/70, 26/26, tsc, eslint).
**De ce pare încă un slideshow sau un website (de reparat):**
1. **Stânga e un panou mare de prezentare, nu un TELEFON.** Coca-Cola trebuie să aibă telefonul ei, la fel ca artistul: două telefoane față în față.
2. **Pasul 1 e dominat de imaginea mare a dozei (decor), iar informația lipsește.** Titlul „COCA-COLA INTRĂ” e mic și estompat, jos în colț. Decorul trebuie să susțină informația, nu s-o înlocuiască.
3. **Textul e prea mic și prea estompat** (overlay-uri închise peste conținut). Juriul nu citește nimic de la 2 metri.
4. **Lipsește zona din mijloc:** nu există naratorul cu cuvântul maestru și săgeata care arată unde se întâmplă acțiunea.
5. **Nu se vede că e aplicația FAIMA personalizată** pentru Coca-Cola: lipsește logo-ul FAIMA în telefonul brandului.
Runda asta înseamnă: telefonul Coca-Cola în stânga, naratorul în mijloc, telefonul lui Alex în dreapta, plus cuvintele maestre mari și clare.

## 1. LAYOUT-UL NOU: TREI ZONE, TOTUL PE TELEFON („phone use”: toată lumea folosește telefonul)
| STÂNGA | MIJLOC | DREAPTA |
|---|---|---|
| **Telefonul Coca-Cola.** Aplicația FAIMA, personalizată de AI pentru Coca-Cola. **Logo-ul FAIMA mereu vizibil** (sus în telefon: „FAIMA” + „personalizată de AI pentru Coca-Cola”), ca juriul să înțeleagă: e aplicația FAIMA, nu a Coca-Cola. Culorile, logo-ul și fontul Coca-Cola sunt personalizarea. Toate acțiunile brandului se fac aici: scrie, alege, își trece bugetul, apasă. | **Ecranul care explică (naratorul).** Titlul pasului mare, ce se întâmplă, cifra-cheie și o **SĂGEATĂ animată** care arată la fiecare „Următorul” unde se întâmplă acțiunea: ← spre telefonul Coca-Cola sau → spre telefonul artistului (sau ↔ când se întâmplă pe amândouă). Aici apar și momentele mari: zidul cu ideile AI, duelul, banii, Gala, epilogul. | **Telefonul artistului (Alex Velea).** Aplicația FAIMA personalizată de AI pentru el (logo-ul FAIMA vizibil, culorile și fontul lui). Primește oferta ca notificare, „își scoate telefonul”, se uită, apasă „Accept”, vede duelul live, contractul și cardul de share. |

**Regula:** orice acțiune de om se vede pe un telefon. Mijlocul doar explică și amplifică. Nu mai sunt ecrane de tip website.

## 2. POVESTEA NOUĂ (16 pași; motorul e deja schimbat)
| # | Titlul din motor | STÂNGA (Coca-Cola) | MIJLOC (săgeata) | DREAPTA (Alex Velea) |
|---|---|---|---|---|
| 1 | **Coca-Cola intră în FAIMA** | Ecranul de înscriere în aplicația FAIMA: cele 4 bife (`brandApp.onboarding`), apoi aplicația se personalizează sub ochii juriului (roșu, logo Coca-Cola, meniu, tagline) | ← „FAIMA îi creează Coca-Colei aplicația, cu AI” | telefonul lui Alex, în repaus (profilul lui) |
| 2 | **Artiștii sunt deja în FAIMA** | aplicația Coca-Cola, pe meniul „Artiști” | → cei 4 artiști cu aplicațiile lor (culori, fonturi, ritmul real YouTube „observat”) | aplicația lui Alex: locul în sezon, puncte, trofee |
| 3 | **AI-ul îi dă zeci de idei** | pe telefon se scrie ideea (`brandApp.brief`) și se apasă „Alege „Vara în 15 secunde”” | ← zidul celor 24 de idei (`brandApp.ideas`), cea aleasă se aprinde | profil |
| 4 | **Coca-Cola își trece bugetul** | pe telefon se scrie bugetul „**50.000 €**” (câmpul „Bugetul campaniei”, deja în motor), apoi „Aprobă postarea organică” | ← „Buget 50.000 € · postare organică · aprobată” | – |
| 5 | Două cuvinte în plus | se scrie „Și 14 zile de reclamă plătită.”; pe telefon apare 52.000 €, roșu | ← **52.000 €**, aprobarea cade | – |
| 6 | Schimbăm înregistrarea | apasă „Înregistrarea B” | ← **50.000 €**, versiunea 3, aprobări 0/4 | – |
| 7 | Provocarea ajunge la artiști | scrie provocarea și apasă „Trimite” | → săgeata zboară spre cei 4 artiști | **notificarea** „Coca-Cola ți-a trimis o provocare” cade de sus; se deschide story-ul provocării |
| 8 | **Alex Velea se înscrie** | – | → „Participare 4/4 · Campanie 0/4” | Alex apasă „Accept”; ștampila |
| 9 | Cine dă undă verde? | aprobă campania | ← 4/4, „Confirmată · v3” | „Intri în duel” |
| 10 | Duelul | – | ↔ transmisia live: clasamentul pe scorul FAIMA, fanii, coroana | locul live 4→1, coroana |
| 11 | Unde merg banii? | – | ← banii se desfac: 10.000 € taxa FAIMA, 0 € fanii | ascuns (nicio sumă lângă artist): clasamentul sezonului |
| 12 | Câștigătorul semnează | „Comandă lansarea următoare” | → contractul zboară spre Alex | „Contract nou” |
| 13 | Gala FAIMA | – | GALA: toată lumea câștigă | cardul de share |
| 14–16 | Epilogul | – | banii zilnici · sezonul de 365 de zile · ce urmează | – |

Textele, cifrele și datele vin din motor (`GET /api/demo/script`, 16 pași; nou: pasul 4 are `type` cu „Bugetul campaniei” = „50.000 €”).

## 3. INFORMAȚIA TREBUIE SĂ SE VADĂ
- La fiecare pas, mijlocul arată clar 3 lucruri: **cine** face acțiunea (săgeata), **ce** se întâmplă (titlul) și **cifra sau rezultatul** (50.000 €, 4/4, locul 1, 10.000 €). Juriul înțelege fără să citească bara de jos.
- Cifrele mari se văd de la 2 metri. Etichetele (observat, estimat, simulat, exemplu) rămân.

## 4. VIZUALURILE GENERATE CU AI
`cola.png` (doza Coca-Cola) e o imagine fotorealistă generată cu AI care arată ca o reclamă oficială. Dacă o păstrezi, pune pe ea eticheta mică „vizual generat cu AI · simulare”. La fel pentru celelalte imagini generate (trofeul, stadionul, microfonul, scenele). Imagini cu artiștii nu se generează niciodată.

## 5. RĂMÂN VALABILE
Tot din `ASTRA-FINAL.md`: end goal-ul (demo-ul perfect), ce e fix și ce e al tău, Bugatti level, NU safe, fără design de website, regulile (nicio sumă lângă artist, eticheta „Scenariu demonstrativ”, pașii 1–13 sub 3:00).

## 6. LIVRARE
Zip C cât de repede (ținta 20:10), cu `bash scripts/zip.sh C`, după `npx tsc --noEmit`, `npx eslint` și o parcurgere completă.

## 7. CUVINTELE MAESTRE (cererea omului): text peste tot, dar PUȚIN
În mijloc, la fiecare pas, doar **cuvântul maestru** (mare) și **o singură linie** (mică). Nu mai mult; nu-i dăm juriului peste cap.
| # | Cuvântul maestru | Linia |
|---|---|---|
| 1 | INTRĂ COCA-COLA | FAIMA îi creează aplicația, cu AI. |
| 2 | ARTIȘTII | Patru artiști. Patru aplicații. |
| 3 | 24 DE IDEI | Coca-Cola alege una. |
| 4 | 50.000 € | Bugetul. Postare aprobată. |
| 5 | 52.000 € | Reclamă plătită. Aprobarea cade. |
| 6 | 50.000 € | Înregistrarea B. Se aprobă din nou. |
| 7 | PROVOCAREA | Pleacă spre 4 artiști. |
| 8 | ACCEPT | Alex Velea intră primul. |
| 9 | CONFIRMAT | 4 din 4 aprobări. |
| 10 | DUEL | Fanii decid. |
| 11 | 10.000 € FAIMA | 0 € plătesc fanii. |
| 12 | CONTRACT NOU | Câștigătorul semnează. |
| 13 | GALA FAIMA | Finala anului. Trofeul. Toată lumea câștigă. |
| 14 | BANI ÎN FIECARE ZI | Din fiecare campanie. |
| 15 | 365 DE ZILE | Un duel pe săptămână, până la Gală. |
| 16 | PILOT: 30 DE ZILE | Cu ce brief începem? |

**Ce e Gala, spus o dată, clar, la pasul 13:** „Gala FAIMA e finala sezonului: la sfârșitul anului, cei mai buni artiști primesc trofeele pe scenă, în fața brandurilor și a fanilor.”
Pe telefoane: tot puțin text, butoane clare, o cifră mare. Bara de jos poate rămâne cu textele din motor, mai mică.

## 8. BĂTĂLIA (cererea omului): de la pasul 10, totul se mută pe telefonul artistului
- **Începutul bătăliei, BAM-BUM:** la „Următorul” de pe pasul 10, ecranul din mijloc dă startul ca la un meci: splash „VS” cu cei 4 artiști (fiecare în culoarea și fontul lui), un flash, apoi „DUELUL A ÎNCEPUT”.
- **Focusul trece pe ARTIST:** telefonul Coca-Cola se micșorează și se estompează în stânga, iar **telefonul lui Alex Velea crește și vine în prim-plan** (zoom, lumină). De aici până la Gala, povestea se urmărește din telefonul lui: locul live 4 → 3 → 2 → 1, fanii care îl continuă, coroana, apoi „Contract nou” și cardul de share.
- Mijlocul rămâne transmisia live (clasamentul pe scorul FAIMA și ticker-ul), dar eroul vizual e telefonul artistului.
- La pasul 11 (banii), telefonul artistului se ascunde (nicio sumă lângă artist), iar focusul revine pe mijloc. La 12 revine pe telefonul lui Alex pentru „Contract nou”.
