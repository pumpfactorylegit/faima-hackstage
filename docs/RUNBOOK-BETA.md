# FIȘA OPERATORULUI · BETA LIVE (de la A, 23:50; corectat 00:15: fără QR pentru juriu; fanii = engagement pe platforme, în duel)
Totul ce trebuie ca beta-ul să meargă pe telefoane reale, în fața juriului.

## 1. Cu 15 minute înainte
1. **Rețeaua:** laptopul și cele 2 telefoane (prezentatorul cu telefonul brandului, colegul cu telefonul artistului) pe aceeași rețea. Cel mai sigur: hotspot de pe un telefon al echipei (nu Wi-Fi-ul sălii, care poate izola dispozitivele).
2. **Pornirea (laptopul A, în folderul `faima`):** `bash scripts/start-beta.sh`. Compilează (~1–2 minute) și afișează adresa: `http://<IP>:3254/beta`.
3. **Ecranele:**
   - laptopul pe proiector: `http://<IP>:3254/beta/duel` (ecranul FAIMA: duelul, banii, Gala);
   - telefonul prezentatorului (brandul): `http://<IP>:3254/beta/brand`;
   - telefonul colegului (artistul): `http://<IP>:3254/beta/artist/mara` (Alex Velea);
   - panoul Global Records (opțional, al doilea ecran): `http://<IP>:3254/beta/label`.
4. **Sesiune curată:** pe `/beta`, „Resetează sesiunea” (sau `curl -X POST http://localhost:3254/api/beta/reset -H 'Content-Type: application/json' -d '{}'`).
5. **Test de 30 s:** ambele telefoane deschid adresele lor și se văd sincron cu proiectorul.

## 2. Fluxul live (ce apasă cine)
1. Brandul: „Intră în FAIMA” → ideea → alege „Vara în 15 secunde” → bugetul 50.000 € → reclamă plătită: cu A apare 52.000 € (blocat), cu B 50.000 € → „Trimite provocarea”.
2. Artistul (telefonul colegului): notificarea → „Accept”. Ceilalți 3 artiști acceptă din aplicația brandului sau din panoul Global Records.
3. Aprobările: cele 4 roluri, din aplicația brandului.
4. Proiectorul: „Pornește duelul” (~25 s). Artiștii postează pe TikTok, Instagram și YouTube; clasamentul se mișcă live exact ca în demo (AMI conduce, Alex urcă și câștigă).
5. La final: câștigătorul, „Comandă campania următoare” (banii revin), Gala FAIMA.
6. (Opțional, 15 s) „Și nu e doar Coca-Cola”: Beach, Please! intră pe aceeași platformă cu „Spotul de pe scenă”.

## 3. Dacă ceva nu merge
| Problema | Ce faci |
|---|---|
| Un telefon nu intră | Verifică rețeaua (același hotspot); deschide adresa cu IP-ul afișat de `start-beta.sh`, nu „localhost”. |
| Telefonul artistului se blochează | Operatorul: `/api/beta/auto {"to":"accepted"}` (sau butonul de operator): toți artiștii acceptă. |
| Aprobările durează | Operatorul: `/api/beta/auto {"to":"approved"}`. |
| Un vers nepotrivit ajunge pe ecran | Butonul de ascundere al operatorului (`fan/hide`). Filtrul oprește oricum înjurăturile. |
| Serverul se oprește | Pornește din nou `start-beta.sh`; starea se păstrează (`.faima-beta.json`). |
| Rețeaua cade complet | Treci pe **demo-ul ghidat** `/app/demo` de pe laptop (merge singur, fără telefoane). |

## 4. Reguli pe scenă
Eticheta „Scenariu demonstrativ” se vede pe ecran. Spunem clar ce e real (Radarul: date publice YouTube, regulile, logo-urile brandurilor) și ce e simulat (engagement-ul și continuările de pe platforme, banii ca exemplu). Nu există fani în sală și nimeni nu scanează nimic. Fanii nu plătesc nimic.

## FĂRĂ INTERNET ÎN SALĂ (A, 02:20)
`bash scripts/start-beta.sh` refolosește build-ul gata făcut când codul nu s-a schimbat (nu mai descarcă fonturi), iar dacă un build nou pică fără internet pornește ultimul build bun, cu avertisment. **Regula:** după ultima unire (≈ 09:00), cât încă ai internet, rulează o dată `bash scripts/start-beta.sh` pe laptopul de scenă, ca build-ul final să fie gata. Fără internet: pozele artiștilor (YouTube) cad pe decorul „Vizual AI”, iar AI-ul pe reguli (etichetat). Testat: build la zi → pornire directă; cod schimbat + build blocat → ultimul build bun, `/beta` 200.

## ECRANUL TREAZ (Astra, 02:13)
Pe adresa locală HTTP (http://<IP>:3254) browserele NU permit ținerea ecranului treaz automat (Wake Lock cere HTTPS). **Înainte de prezentare:** pe ambele telefoane și pe laptop, mărește blocarea automată a ecranului (ex. „Niciodată” / 30 min); după prezentare o readuci. Adresa IP se poate schimba la trecerea pe hotspot: folosește adresa afișată de `start-beta.sh`.
