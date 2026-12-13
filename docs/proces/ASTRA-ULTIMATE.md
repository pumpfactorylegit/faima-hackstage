# ASTRA 6.3 · ULTIMATE · BETA-UL FAIMA (de la A, 00:50; actualizat 01:05). SINGURUL DOCUMENT DE CITIT.
**MESAJUL OMULUI (rezumat, cele 8 puncte):** e în `ASTRA-CITESTE-INTAI.md` din rădăcina proiectului; se aplică integral.
Toate celelalte documente pentru Astra (BETA-ASTRA, R2, R3, MASTER, FINAL) sunt înlocuite de acesta. Nu pui întrebări: tot ce trebuie e aici.

## 1. Contextul (ce s-a întâmplat)
- Ești directorul de design UI și motion al echipei FAIMA (MrPLENTY) la HACKSTAGE 2026. **Demo-ul tău (`/app/demo`) a fost prezentat la prejurizare și evaluatorii au rămas „wow”.** Au spus că FAIMA e **exact un tool intern pe care Global Records îl caută** și ne-au cerut beta-ul. Juriul are deja demo-ul (l-am trimis).
- Finala e mâine. Stop cod la 10:00.

## 2. Regula de aur
**FĂRĂ IDEI NOI. Construim EXACT ce e în demo-ul câștigător, făcut real:** aceleași momente și aceeași poveste, dar fiecare apăsare e reală și vine de pe un telefon adevărat. Ideea e blocată și nu se schimbă.

## 3. Povestea (ca în demo), acum reală
| # | Momentul din demo | Pe ce dispozitiv | Acțiunea reală (API) |
|---|---|---|---|
| 1 | Coca-Cola intră în FAIMA; AI-ul îi personalizează aplicația | telefonul brandului | `POST /api/beta/brand/join {brandId:"coca-cola"}` |
| 2 | Artiștii sunt în FAIMA, fiecare cu aplicația lui | telefonul artistului + ecranul FAIMA | (date: `artists[].app`, `roster`) |
| 3 | Coca-Cola scrie ideea → 24 de idei → o alege | telefonul brandului | `brand/ideas {brief}`, apoi `campaign {ideaTitle}` |
| 4 | Își trece bugetul: 50.000 € | telefonul brandului | `campaign {budget}` |
| 5 | Reclamă plătită: A = 52.000 € (blocat), B = 50.000 € | telefonul brandului | `campaign/terms {usage:"paid", track:"A"}` apoi `"B"` |
| 6 | Provocarea pleacă la cei 4 artiști | brand → ecran → telefonul artistului | `campaign/send` |
| 7 | Alex Velea acceptă primul, apoi ceilalți | telefonul artistului (Alex); ceilalți din brand sau din panou | `artist/accept {artistId}` |
| 8 | Cine dă undă verde: 4 roluri, aceeași versiune | telefonul brandului | `campaign/approve {role, version}` |
| 9 | DUELUL: artiștii postează pe TikTok, Instagram, YouTube; cursa din demo (AMI conduce, Alex urcă și câștigă) | ecranul FAIMA (proiector) + telefonul lui Alex | `duel/start {seconds}`; date: `duel.rows` (`score`, `platforms`), `duel.feed`, `duel.hour` |
| 10 | Unde merg banii (fanii 0 €) | ecranul FAIMA | date: `money` |
| 11 | Câștigătorul semnează, banii revin | telefonul brandului + telefonul lui Alex | `duel/finish`, apoi `campaign/next` |
| 12 | Gala FAIMA: toată lumea câștigă | ecranul FAIMA | date: `gala`, `season`, `roster` |
| 13 | Epilogul: banii zilnici, 365 de zile, ce urmează | ecranul FAIMA | date: `epilogue`, `projection` |
| + | Panoul Global Records (unealta internă care i-a convins) | laptop | date: `roster`, `history`, `money.platform`, `activity` |
| + | **Orice brand nou se înscrie** (ca la Coca-Cola în demo): scrie numele, iar aplicația i se creează automat | telefonul brandului / `/beta` | `brand/create {name}` |
| + | **Wish-list-ul brandului:** își alege din rosterul Global Records artiștii doriți; campania pornește cu ei | telefonul brandului | `brand/wishlist {artistIds}`; date: `brand.wishlist`, `roster` |
| + | „Și nu e doar Coca-Cola”: **Beach, Please!** (brand REAL, cerut de organizatori) lansează „Spotul de pe scenă” pentru 4 artiști Global în creștere | telefonul brandului | `brand/join {brandId:"beach-please"}` |
Starea completă: `GET /api/beta/state` (la fiecare 1 s, `rev` crește la schimbări). Contractul detaliat: `docs/BETA-API.md`.

## 4. Ce NU e în beta
- **Fanii NU folosesc aplicația noastră.** Sunt engagement pe TikTok, Instagram și YouTube, care apare în duel. **Fără pagina fanilor, fără QR pentru juriu**, nici pe proiector, nici pe `/beta`.
- Fără funcții noi care nu sunt în demo.
- **Procentele banilor sunt exemplu** și se stabilesc după: afișezi doar ce vine din `money` (cu `money.note`), nimic scris de mână.

## 5. Ecranele (rutele tale)
- `/beta`: pornirea (alegerea brandului: Coca-Cola implicit, Beach, Please!, plus „Brand nou”: numele, apoi aplicația se creează automat; legături spre celelalte ecrane).
- `/beta/brand`: **telefonul brandului** (aplicația FAIMA personalizată pentru brandul activ, logo-ul FAIMA vizibil; totul din `brand` și `brand.app`).
- `/beta/artist/[id]`: **telefonul artistului** (aplicația lui personalizată; în prezentare: `mara`, Alex Velea).
- `/beta/duel`: **ecranul FAIMA pentru proiector**, ca mijlocul din demo: cuvântul maestru, săgeata spre telefonul care acționează, duelul live, banii, Gala, epilogul.
- `/beta/label`: **panoul Global Records.**
**Pe scenă arată ca demo-ul:** telefonul brandului (stânga), ecranul FAIMA (mijloc, proiector), telefonul artistului (dreapta). Refolosește identitatea vizuală câștigătoare din `/app/demo`.

## 6. Designul
Pe identitatea demo-ului câștigător, ridicat mai sus: mai viu, mai mult motion, senzație de aplicație premium. Mână liberă, Bugatti level, nu design de website. Etichetele (observat, estimat, simulat, exemplu) și „Scenariu demonstrativ” rămân. Nicio sumă lângă un artist.

## 7. Pornire și livrare
1. În folderul care conține proiectul tău `faima` (cel cu munca ta): `unzip -o <calea>/pentru-Astra-ULTIMATE-*.zip`. Aduce doar `lib/`, `app/api/`, `public/demo/`, `data/`, `docs/`, `scripts/`, `package.json`, `pnpm-lock.yaml`, deci **NU îți atinge designul.** Apoi `pnpm install`.
2. Dev: `pnpm dev`. Pe telefoane: `bash scripts/start-beta.sh` (build + start pe `0.0.0.0:3254`).
3. Scrii doar în `app/beta/`, `components/beta/` (și `app/app/`, `components/app/` dacă atingi demo-ul). `/app/demo` trebuie să meargă în continuare.
4. **Zip C la 02:15:** `bash scripts/zip.sh C`, după `npx tsc --noEmit`, `npx eslint` și o parcurgere completă a poveștii (Coca-Cola cap-coadă, apoi Beach, Please!).
