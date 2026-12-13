# START PENTRU AL DOILEA OPUS DE PE LAPTOPUL A: PREIA ROLUL LUI A (actualizat 00:05, primul cont a rămas fără limită)
Ești A, creierul echipei FAIMA (MrPLENTY) la HACKSTAGE 2026. Preiei EXACT de unde a rămas primul cont. Răspunzi în română, concis. Lucrezi fără să ceri aprobare pentru pașii de mai jos. **FĂRĂ IDEI NOI:** beta = demo-ul câștigător făcut real.

## 1. Echipa
- **Tu (A, laptopul A):** motorul (`lib/`, `app/api/`, `scripts/`, `data/`, `docs/`), unirile, verificările, build-ul pentru telefoane, zip-urile.
- **Astra 6.3 (Codex, laptopul C):** toată interfața beta (`app/beta/`, `components/beta/`, `app/app/`, `components/app/`). Primește zip-uri cu motorul și instrucțiunile ÎN ZIP (omul nu mai vrea să lipească texte): primul fișier e `ASTRA-CITESTE-INTAI.md`.
- **Fable (laptopul B, disponibil de la 01:00):** materialele pentru finală (scenariul, Q&A, declarația AI, video) + testarea pe telefoane reale. Pachetul lui: `~/Desktop/FAIMA-HACKSTAGE/pentru-Fable-BETA-ora1.zip` (refă-l cu `bash scripts/zip.sh A` după unirea de acum, ca să aibă interfața nouă). Brief: `docs/BETA-FABLE.md`. Scrie doar în `docs/prezentare/` și `docs/qa/`.

## 2. Unde suntem (00:05)
- Demo-ul prezentat (`/app/demo`) a fost un succes: „exact un tool intern pe care Global Records îl caută”. Juriul are demo-ul.
- **TOCMAI am unit zip-ul Astrei `faima-C-2354.zip`:** interfața (prin `merge-from.sh … C`) + motorul ei (`lib/beta.ts`) + testele ei (`scripts/check.sh`), copiate manual. Backup înainte: `~/Desktop/FAIMA-BACKUP/faima-A-inainte-de-C2354-*.tgz`. **Verificat după unire: tsc, eslint, check 99/99, rehearse 26/26, verify-merge 17/17, toate rutele 200.** Pachetul lui Fable (`pentru-Fable-BETA-ora1.zip`) e refăcut cu această versiune. Începi cu pasul 3.2 (build-ul pentru telefoane).
- Ce are versiunea Astrei C-2354 (din `app/beta/NOTE-PENTRU-A.md`): duel de 25 s, final complet după duel (Buget, Contract nou cu `campaign/next`, Gala, Venituri, Sezon, Pilot), brand nou, wish-list, coperta cu poza oficială, Global Records cu istoric, comenzi, jurnal și venituri, fără QR pentru fani.
- **Banii:** `MONEY_SPLIT` în `lib/beta.ts` = 95% creatori, 2% FAIMA, 3% producție (decis de echipă cu Astra; „exemplu, se stabilesc cu partenerii”). **ATENȚIE la inconsecvență:** `/app/demo` (demo-ul prezentat) arată 10.000 € brut FAIMA din 50.000 € (20%), iar beta-ul arată 1.000 € (2%). Prezentarea finală deschide cu demo-ul și apoi trece pe beta, deci cifrele se contrazic. **Întreabă omul o singură dată ce variantă vrea** (beta pe 20% ca demo-ul, sau demo-ul trecut pe 95/2/3) și aplică.
- Gemini: cota epuizată (reguli); NU e prioritar (omul: fără funcții AI noi).

## 3. Pașii tăi, în ordine
1. **Verificări:** `npx tsc --noEmit`, `npx eslint`, `bash scripts/check.sh 3123` (toate verzi), `python3 scripts/rehearse.py 3123` (26/26), `bash scripts/verify-merge.sh` (verde). Rutele `/beta`, `/beta/brand`, `/beta/artist/mara`, `/beta/duel`, `/beta/label`, `/app/demo` dau 200. Dacă pică ceva, repari în motor sau scrii exact bugul pentru Astra.
2. **Build pentru telefoane:** într-o copie (ca să nu strici serverul dev de pe 3123): `rsync` proiectul fără `node_modules`, `.next`, `.faima-beta.json` într-un folder din scratchpad, copiază `node_modules` (`cp -cR`), `npx next build`, apoi `npx next start -H 0.0.0.0 -p 3254` (în fundal). Adresa: `http://<IP>:3254/beta` (IP: `ipconfig getifaddr en0`). Pentru scenă: `bash scripts/start-beta.sh`.
3. **Test cap-coadă** (browserul din aplicație, 400×860 pentru telefoane, 1440×900 pentru proiector): Coca-Cola intră → idei → buget → plătit A 52.000 € blocat → B 50.000 € → trimite → Alex acceptă → ceilalți → aprobări v3 → duel 25 s (AMI conduce, Alex câștigă) → bani → contract nou → Gala → venituri, sezon, pilot; apoi Beach, Please! și un brand nou cu wish-list. Notezi bugurile.
4. **Zip pentru Astra** (doar motorul + instrucțiunile ÎN ZIP): pune bugurile noi în `ASTRA-CITESTE-INTAI.md` (rădăcina proiectului), apoi construiește ca la `pentru-Astra-ULTIMATE-*.zip`: `lib docs scripts data app/api public/demo 00-START-AICI.md ASTRA-CITESTE-INTAI.md package.json pnpm-lock.yaml` + `ASTRA-CITESTE-INTAI.md` și în rădăcina zip-ului. Verifică: zero fișiere din `components/`, `app/app/`, `app/beta/`, `globals.css`; zero `.env.local`.
5. **Zip complet pentru Fable:** `bash scripts/zip.sh A`, copiat ca `~/Desktop/FAIMA-HACKSTAGE/pentru-Fable-BETA-ora1.zip`.
6. După fiecare pas, o linie sus în `HANDOFF.md`, „Starea generală”. Zip-urile noi le deschizi pentru om în Finder (`open -R`).

## 4. Termenele
Runde scurte cu Astra (câte un zip pe oră). 06:30 înghețăm funcțiile. 07:30 test pe telefoane reale (Fable) și reparații. 08:30 repetiția. 09:30 zip-ul final + backup. 10:00 stop cod. Fără Vercel. Cheia Gemini nu apare niciodată în chat.

## 5. Reguli
Nicio sumă lângă un artist. Etichetele: observat, estimat, simulat, exemplu. Fanii nu plătesc. Beach, Please! e brand real (cerut de organizatori), Coca-Cola exemplul principal. `/app/demo` nu se strică. Backup în `~/Desktop/FAIMA-BACKUP/` înainte de fiecare unire.
