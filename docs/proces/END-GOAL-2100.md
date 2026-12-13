# END-GOAL-2100: demo-ul FAIMA gata la 21:00 (scris la 16:20, de laptopul A)

**Obiectivul comun:** la **21:00**, pe laptopul B, demo-ul de 4 minute rulează de **3 ori la rând, fără nicio oprire, sub 3:50**, cu AI live, pe proiector, cu un telefon pe hotspot. De la 21:00 evaluatorii pot trece oricând: demo-ul e înghețat, doar bug-uri se mai repară (până la 02:00).

**Ce e pe scenă (BRAIN.md, deciziile de azi):** artiștii Global (Radarul pe date reale), brandurile și artiștii români. Cele **3 momente live**:
1. brandul trimite oferta fiecărui artist; un artist refuză, intră altul (`/stage/brief`, tastele O, X);
2. un jurat sau un coleg trimite de pe telefon (`/fan`) și bara se mișcă (`/stage/relay`);
3. Radarul pe artiștii Global, pe date reale (`/stage/radar`).
Închiderea: rezultatul și banii, apoi „Beach, Please! aduce lumea în România 5 zile pe an. NIBIRU, 74 de zile. FAIMA, în fiecare zi.” Internaționalul doar în video. Ideea v5.1 e înghețată.

## Ceasul comun
| Ora | Ce se întâmplă | Cine |
|---|---|---|
| 17:45 | Zip B #1 (oferta animată, banii pe rezultat), trimis la A | Fable |
| 18:00 | **Primul demo complet pe B**, cronometrat, după scriptul de lucru al Astrei | omul + Fable |
| 18:30 | Scriptul de 4 minute, v1, pe ecranele reale | Astra |
| 19:45 | Zip B #2 (toate taskurile, verificate), trimis la A | Fable |
| 20:00 | Sincronizarea 2: A unește, verifică, dă zip-ul final | A |
| 20:15–20:45 | **3 repetiții generale** pe B, cronometrate, după scriptul final | omul + toți |
| **21:00** | **Demo gata și înghețat** | toți |

## Laptopul A (creierul, Opus) — obiectivul final
**Gata înseamnă:** creierul nu mai are nicio surpriză până la 02:00, iar laptopul B are tot ce-i trebuie ca să ruleze singur.
1. **Fără funcții noi.** Doar unire, verificare, reparații.
2. **La fiecare zip B (17:45, 19:45):** `merge-from.sh <zip> B`, `pnpm check` (toate verzi), `pnpm rehearse` (toate verzi), `tsc` și `eslint` curate pe tot proiectul, cele 10 ecrane răspund 200. Orice pică se repară în **20 de minute** sau se raportează imediat omului.
3. **Fișa tehnică a demo-ului (`docs/RUNBOOK-DEMO.md`), până la 18:00:** pentru fiecare moment, ecranul, tasta sau butonul din `/operator`, ce trebuie să apară și **planul B** dacă nu apare (AI oprit, rețeaua căzută, telefonul nu intră, ecranul nu se încarcă).
4. **Zip-ul final pentru B la 20:15**, cu `pnpm check` și `pnpm rehearse` verzi pe A.
5. **Plasa de siguranță:** `/operator` (bara de stare, „★ Pregătește demo-ul”, „Oprește AI-ul”), `/despre` deschis lângă echipă, `.faima-state.json` (o repornire nu pierde nimic).

## Laptopul B (scena, Fable 5.2) — obiectivul final
**Gata înseamnă:** cele 10 ecrane rulează demo-ul de 4 minute pe proiector, cu cele 3 momente live, fără erori, fără text tăiat, citibile din fundul sălii.
1. **Până la 17:45 (zip B #1):** unește `faima-A-1616.zip`, `pnpm check` verde; **cheia Gemini în `.env.local`** (de la om) și „★ Pregătește demo-ul” → 4/4; **oferta brandului către fiecare artist, animată** pe `/stage/brief` (O / Y / X, din `GET /api/events`), cu criteriul de acceptare din `docs/PENTRU-B.md`; „Unde merg banii” pe `/stage/result` (`report.money`).
2. **Până la 19:45 (zip B #2):** fraza pentru casa de discuri pe `/stage/radar`; motivul echipei în `/stage/bursa` (fără accent pe „etapa 2”); „brandul revine → abonament la Club” (`returningBrands`); montajul final pe `/stage/result`; tastele noi în `screens.ts` (tasta H).
3. **Testele reale (doar pe B):** proiectorul (textul se citește din fundul sălii), telefonul pe hotspot pe `/fan` (bara se mișcă pe ecranul mare în sub 2 secunde), „Oprește AI-ul” o dată (totul merge pe reguli), Home (repetiție nouă) de 3 ori la rând fără erori în consolă.
4. **Nu faci:** nimic internațional nou, nimic din folderele lui A (`/app`, `/despre`, `/fan`, `/club`, `/artist`, `/operator`, `lib/`, `app/api/`). Scrii doar în `app/stage/`, `components/stage/`, `public/stage/`.
5. După fiecare task: PLAN.md și secțiunea ta din HANDOFF.md; la final `pnpm zip B`.

## Astra 6.3 (texte) — obiectivul final
**Gata înseamnă:** vorbitorul are un script care încape în 3:50 pe ecranele reale, iar echipa are răspunsurile la întrebări și textul de trimitere.
1. **Până la 18:00:** scriptul de lucru (v0) pentru demo-ul de la 18:00, pe cele 3 momente, cu închiderea exactă.
2. **Până la 18:30:** **scriptul de 4 minute, v1**, pe cele 10 ecrane reale (din capturile de pe B): pentru fiecare ecran, timpul (mm:ss), ce spune vorbitorul, ce apasă operatorul (tasta sau butonul din `/operator`, din `docs/RUNBOOK-DEMO.md`). Sub 3:50.
3. **Până la 19:30:** **minimum 12 răspunsuri de 20 de secunde** (obligatorii: de ce plătește un brand, ce primește Global Records, ce primește artistul, de ce revine fanul, real vs simulat, ce face AI-ul și ce nu, diferența față de agenții, dacă pică AI-ul sau internetul, pilotul, de ce România întâi).
4. **Până la 20:15:** scriptul final (v2), după primul demo; verificarea etichetelor pe capturile ecranelor (orice cifră fără etichetă, orice preț pe un om, orice artist Global real în afara Radarului).
5. **După 21:00 (nu blochează demo-ul):** scriptul video (internaționalul și cum se leagă totul) și textul de trimitere (Art. 5.5), din `AI-DISCLOSURE.md`.
6. **Nu faci:** cod; idei noi; afirmații care nu sunt în `PENTRU-ASTRA.md` (nu „4/4”, nu branduri sau fani reali, nu „brandul plătește deja”).

## Criteriul final la 21:00 (bifat de om)
- [ ] 3 repetiții la rând, fără oprire, toate sub 3:50
- [ ] AI live 4/4 la „★ Pregătește demo-ul”, pe B
- [ ] Telefonul pe hotspot mută bara pe proiector
- [ ] „Oprește AI-ul” testat o dată: demo-ul merge pe reguli
- [ ] `pnpm check` și `pnpm rehearse` verzi pe B
- [ ] `/despre` deschis pe un laptop lângă echipă, `/operator` pe un telefon
- [ ] Răspunsurile la întrebări tipărite sau pe telefonul vorbitorului
