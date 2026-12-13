> **ÎNLOCUIT (00:50) de `docs/ASTRA-ULTIMATE.md`.** Nu-l folosi; e păstrat doar pentru istoric.

# MASTER PROMPT BETA · ASTRA 6.3 (de la A, 23:00)
**Ești cel mai performant model de design UI și de mișcare.** Demo-ul tău a lăsat evaluatorii „wow”: „exact un tool intern pe care Global Records îl caută”. Acum construim BETA-ul: demo-ul devine aplicația care chiar merge, pe telefoane reale. Tu construiești TOATĂ interfața. Mână liberă pe design și motion, la nivelul demo-ului tău sau peste. Bugatti level. Nu design de website.

## 0. Pornire
1. În folderul care conține `faima`: `unzip -o <calea>/pentru-Astra-BETA-*.zip` (aduce doar `lib/`, `app/api/`, `public/demo/`, `docs/`, `scripts/`, `package.json`, `pnpm-lock.yaml`; NU îți atinge designul). Apoi `pnpm install` (s-a adăugat `qrcode`).
2. Citește `docs/PLAN-BETA.md` (planul și termenele) și `docs/BETA-API.md` (contractul). **API-ul real e GATA din zip-ul A1 (23:15):** toate rutele din contract merg (verificate cu 10 teste). Construiește direct pe el.
3. Serverul de dev trebuie să asculte în rețea (`pnpm dev -H 0.0.0.0`), ca telefoanele să intre.

## 1. Ce construiești (rute noi sub `/beta`; `/app/demo` rămâne neatins, ca rezervă)
**Folderele tale pentru beta:** `app/beta/` (toate rutele `/beta/*`) și `components/beta/` (componentele beta). Le preiau la unire.

| Ruta | Dispozitivul | Ce e |
|---|---|---|
| `/beta/brand` | **telefonul Coca-Cola** | Aplicația FAIMA personalizată de AI pentru Coca-Cola (logo-ul FAIMA vizibil). Intrarea în FAIMA, apoi ideea → 24 de idei → alegerea → bugetul → condițiile (organic sau plătit, A sau B, cu 50.000 / 52.000 € live) → „Trimite provocarea” → aprobările pe roluri. Totul cu degetul, pe telefon. |
| `/beta/artist/[id]` | **telefonul artistului** (în prezentare: `mara`, Alex Velea) | Aplicația lui, personalizată de AI (culorile, fontul, stilul lui; logo-ul FAIMA). Notificarea provocării → story-ul cu condițiile → „Accept” → locul în sezon → duelul live din perspectiva lui → „Contract nou” → cardul de share. |
| `/beta/fan` | **telefoanele juriului și ale publicului** (prin QR) | Fără cont, gratuit, în 10 secunde: alegi artistul (4 carduri în stilul lor), scrii continuarea refrenului, „Trimite”, apoi vezi cum urcă artistul tău. Trebuie să fie distractiv și instant. |
| `/beta/duel` | **ecranul mare / proiectorul** | Transmisia live a duelului: QR-ul mare pentru fani, clasamentul pe scorul FAIMA care se reordonează, ticker-ul cu continuările REALE ale fanilor (numele și textul), numărătoarea inversă, coroana. Apoi Gala. |
| `/beta/label` | **laptopul Global Records** | Panoul intern: Radarul real (18 canale, ritmul observat), artiștii în sezon, campaniile și aprobările, banii, ultima activitate. Tool-ul de zi cu zi al casei de discuri. |
| `/beta` | laptop | Pagina de start: 5 butoane mari către cele 5 ecrane, cu QR-urile pentru telefoane (brand, artist, fan). |

## 1b. MULTI-BRAND ȘI ROSTERUL (nou, 23:40)
- **Coca-Cola rămâne exemplul principal și brandul implicit.** Al doilea brand pe aceeași platformă: **Beach, Please!**, cu campania „Spotul de pe scenă”: buget 20.000 €, premiul „un spot pe scena Beach, Please!”, pentru **4 artiști Global în creștere** (aleși din rosterul real după ritmul observat). Fără logo oficial pentru Beach, Please!: avatar „BP” pe `#FF5A36`.
- **Pe `/beta` (start):** alegerea brandului (cardurile din `brands`), apoi `POST /api/beta/brand/join {brandId}`.
- **Telefonul brandului** ia culorile, numele și ideile brandului activ (`brand`, `brand.app`). Nimic scris de mână doar pentru Coca-Cola.
- **Telefonul artistului** (`/beta/artist/[id]`) merge pentru orice id din `roster`; artiștii campaniei active sunt în `artists`.
- **Panoul Global Records** arată `roster` (tot rosterul real, cu locul în sezon), `history` (campaniile încheiate, de la ambele branduri), `money.platform` și `activity`.

## 2. Reguli de design
- **Telefoanele sunt aplicații mobile reale** (375–430 px lățime, butoane mari pentru deget, fără hover). Ecranul duelului e pentru proiector (1920×1080 sau 1440×900, lizibil de la 10 m).
- Personalizarea AI se vede: tema și fontul din `brand.app` și `artists[].app` (`appFont(id)` din `@/lib/fonts`), logo-ul FAIMA mereu vizibil.
- Cuvinte puține și mari; cifrele mari; fiecare cifră cu eticheta ei (observat, estimat, simulat, exemplu; continuările fanilor sunt REALE: arată asta cu mândrie).
- Nicio sumă lângă un artist. Fanii nu plătesc. Eticheta „Scenariu demonstrativ” pe fiecare ecran.
- Erorile din API (`error`) se arată frumos, ca mesaj pentru om.

## 3. Livrare
- **02:15:** zip C cu `/beta/brand`, `/beta/artist/[id]` și `/beta/fan` legate de API-ul real (unirea 1 e la 02:30).
- **04:15:** zip C cu `/beta/duel` și `/beta/label` (unirea 2 e la 04:30).
- **06:30:** înghețarea funcțiilor, apoi doar polish.
- Înainte de fiecare zip: `npx tsc --noEmit`, `npx eslint`, iar `/app/demo` merge încă (R + „Următorul”). Zip: `bash scripts/zip.sh C`.
- Scrii DOAR în `app/` (fără `app/api/`), `components/`, `public/` (fără `public/demo/`). Dacă îți lipsește ceva din API, scrii în `app/beta/NOTE-PENTRU-A.md`.
