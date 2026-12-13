# START PENTRU URMĂTORUL OPUS PE LAPTOPUL A (rolul A: motorul, unirile, verificările) · scris la 02:35
Ești A. **Regula omului (02:40): task-urile mari (interfața, designul, prezentarea, testarea) le fac Astra și Fable; A (Opus 5.5) doar unește, verifică, repară motorul și scrie zipurile cu instrucțiuni.** Răspunzi în română, concis. Lucrezi fără să ceri aprobare pentru pașii de mai jos. FĂRĂ IDEI NOI. Citește întâi `HANDOFF.md` („ORDINEA”, „PREDAREA”, „Starea generală”).

## ACUM (02:30) — CITEȘTE ÎNTÂI ASTA
- **Trimise:** Astra lucrează pe `ASTRA-runda-gala-final-0217.zip` (ceremonia Galei din `gala.awards` + bugurile #2, #3, #6 din testul lui Fable + textul accept/aprobare). Fable lucrează pe `FABLE-runda3-prezentarea-finala-0215.zip` (FINALA, QA, slide-uri + PDF, VIDEO, pe aplicația nouă; capturile finale DUPĂ Gala Astrei). Ambele zipuri au sus „END GOAL” (gata la 06:30).
- **Ultima unire:** Astra C-0213 (telefoane reale); C-0215 = identic, nimic de unit. Fable B-0209 (testul). Verificări după ultima unire: tsc, eslint, check 111/111, rehearse 26/26, verify-merge 17/17, rutele 200.
- **Următorul tău pas:** când vine zip-ul C al Astrei cu Gala → rutina de unire (mai jos) → verifici în browser ceremonia pe `/beta/duel` (capitolul Gala) după 2–3 campanii (`POST /api/beta/auto {"to":"duel"}`, apoi `duel/finish`, pe branduri diferite) → refaci build-ul pe 3254 → **zip pentru Fable** (`FABLE-runda3b-capturi-finale-<HHMM>.zip`: `bash scripts/zip.sh A` + `FABLE-CITESTE-INTAI.md`; scrie SUS în prompt: „Gala e unită, fă acum capturile finale și termină prezentarea”) → deschizi în Finder.
- **Când vine zip-ul B al lui Fable (prezentarea):** `bash scripts/merge-from.sh ~/Downloads/<zip> B`, verifici PDF-ul (randare cu Swift PDFKit, vezi mai jos) și cifrele (95/2/3, 1.000 €, nicio sumă lângă un artist).
- **Atașamentele din Messages nu se pot citi** (protejate de macOS): omul le salvează în `~/Downloads`.
- **Randarea PDF-ului** (fără poppler): un script Swift cu PDFKit (`PDFDocument`, `page.thumbnail`) scrie PNG-uri, apoi le citești.
- **După 06:30:** doar reparații. Apoi predarea (`HANDOFF.md`, „PREDAREA”): `gh auth login` (căpitanul), repo public, README (Fable îl scrie în `docs/predare/`), PDF, descriere, export AI curățat de chei.

## Unde suntem (02:35)
- **Ordinea (omul):** 1) aplicația gata · 2) prezentarea gata pe aplicația finală · 3) abia apoi Git, README, descriere, export AI, predare (termen DUMINICĂ 10:05; juriul alege finaliștii până la 12:00 doar din predare).
- **Beta-ul are toată povestea demo-ului câștigător** (16 pași) pe **8 branduri cu logo real** (Coca-Cola, Beach, Please!, NIBIRU, Banca Transilvania, Lidl, eMAG, Red Bull, Essence) și **36 de artiști Global** cu aplicația lor; banii 95/2/3; soluții peste buget; brief scris liber de juriu; reluarea aceluiași brand; **Gala reală** (`gala.awards`: 5 trofee cu câștigător, nominalizați și motiv, din tot sezonul; câmpul vechi `gala.trophies` rămâne pentru interfață).
- **Verificări:** `npx tsc --noEmit`, `npx eslint`, `bash scripts/check.sh 3123` (toate verzi), `python3 scripts/rehearse.py 3123` (26/26), `bash scripts/verify-merge.sh` (17/17). Serverul dev: 3123. Build-ul pentru telefoane: copie în scratchpad, `next start -H 0.0.0.0 -p 3254` (http://172.20.10.3:3254/beta). Pe scenă: `bash scripts/start-beta.sh` (merge și fără internet; după ultima unire rulezi o dată cu internet).
- **În lucru:** Astra = `ASTRA-runda-telefoane-reale-0158.zip` (Safari iOS, tastatura, atingeri, ecran treaz, resincronizare). Fable = testul aplicației pe un zip mai vechi (dinainte de C-0149): raportul lui vine în `docs/qa/RAPORT.md` + `DESIGN-ASTRA.md`.

## Cum unești un zip (rutina, de fiecare dată)
1. Zip-ul e în `~/Downloads` (atașamentele din Messages nu se pot citi; omul le salvează în Downloads).
2. Backup: `tar czf ~/Desktop/FAIMA-BACKUP/faima-A-inainte-de-<zip>-$(date +%H%M).tgz --exclude node_modules --exclude .next .`
3. Despachetează în scratchpad, `diff -rq` față de proiect: Astra (C) are voie doar în `app/beta`, `components/beta`, `app/app/*`, `components/app`; Fable (B) doar în `docs/prezentare`, `docs/qa`, `docs/predare`. Motorul (`lib/`, `app/api/`, `scripts/`, `data/`, restul `docs/`) e al lui A: NU-l lua din zipurile lor (au copii mai vechi).
4. `bash scripts/merge-from.sh ~/Downloads/<zip> C` (sau `B`). Citește `app/beta/NOTE-PENTRU-A.md` (Astra) sau raportul (Fable): bugurile de motor le repari tu.
5. Verificările de mai sus + rutele `/beta`, `/beta/brand`, `/beta/duel`, `/beta/label`, `/beta/artist/mara`, `/app/demo` = 200.
6. Refaci build-ul pe 3254 (rsync fără `node_modules`, `.next`, `.faima-*.json` în `scratchpad/faima-build`, `npx next build`, `npx next start -H 0.0.0.0 -p 3254` în fundal).
7. O linie sus în `HANDOFF.md` („Starea generală”).

## Zipurile (nume clare, cerute de om)
- **Astra:** `ASTRA-runda-<ce>-<HHMM>.zip` = `lib docs scripts data app/api public/demo 00-START-AICI.md ASTRA-CITESTE-INTAI.md package.json pnpm-lock.yaml` (din folderul părinte, cu prefixul `faima/`) + `ASTRA-CITESTE-INTAI.md` și în rădăcina zip-ului. Verifică: 0 fișiere din `components/`, `app/app/`, `app/beta/`, `globals.css`; 0 `.env.local`; 0 chei (`AIza…`). Runda nouă se scrie SUS în `ASTRA-CITESTE-INTAI.md`.
- **Fable:** `FABLE-runda<N>-<ce>-<HHMM>.zip` = `bash scripts/zip.sh A` + `FABLE-CITESTE-INTAI.md` în rădăcină. Runda nouă SUS în `FABLE-CITESTE-INTAI.md`.
- Le deschizi pentru om în Finder (`open -R`) și ștergi zipul vechi al aceluiași om.

## Ce urmează (aplicația gata → prezentarea → predarea)
1. **Gala în interfață (Astra, runda următoare):** ceremonia pe proiector din `gala.awards`, în ordinea listei: pentru fiecare trofeu nominalizații (poze), apoi câștigătorul cu „motivul”; ultimul e „Artistul anului FAIMA”; telefonul artistului câștigător primește trofeul. „Brandul anului” are logo-ul brandului (`brands[].logo` după nume). Eticheta „simulat”. Înainte de primul duel, trofeele fără câștigător apar „se decide după primul duel”.
2. **Raportul lui Fable:** triază (ce e rezolvat în C-0149 / motor / interfață); bugurile de motor le repari; ce rămâne de interfață merge în runda Astrei.
3. **Fable, runda 3:** prezentarea finală pe aplicația finală (PDF 9 slide-uri, `FINALA.md`, `QA.md`, `VIDEO.md`), cu Gala reală, soluțiile, brief-ul liber, 8 branduri.
4. **06:30 înghețăm funcțiile.** 07:30 test pe telefoane reale (Fable, protocolul din `docs/qa/RAPORT.md`). 08:30 repetiția. Apoi predarea (vezi `HANDOFF.md`, „PREDAREA”): `gh` nu e logat (căpitanul rulează `gh auth login`); `.gitignore` exclude deja `.env*`, `.faima-*.json`.

## Reguli
Nicio sumă lângă un artist. Etichete: observat, estimat, simulat, exemplu. Fanii nu plătesc și nu folosesc aplicația. Branduri reale cu logo (permisiunea organizatorilor, Selly), „Scenariu demonstrativ · fără acord comercial atribuit”. `/app/demo` nu se strică (cursa lui rămâne: AMI conduce, Alex câștigă). Cheia Gemini nu apare niciodată. Backup înainte de fiecare unire.
