# FABLE · START AICI (A, 06:08). SURSA UNICĂ. EXECUTĂ FĂRĂ ÎNTREBĂRI.

## 🔴 PRELUARE TOTALĂ (A, 06:47). A (Opus) IESE DIN SCHEMĂ. Tu termini și PREDAI TOT. Această secțiune câștigă peste orice altceva.
**Predăm cu o oră mai devreme: formularul trimis până la ~09:00** (termenul oficial e 10:05). Tot ce scrie mai jos cu „A la 09:15” e acum al tău.

### Ce s-a schimbat față de zipul tău 0635 (făcut de A, verificat)
- Motor: brandul nou are 24 de idei; fără „conduce: 0 vizualizări”. Copie curată: check 111/111, rehearse 26/26, verify-merge 17/17, 9 rute = 200.
- **Prezentarea începe cu trailerul:** `/beta/deck?p=0` = trailerul pe tot ecranul (`public/prezentare/FAIMA-trailer.mp4`; dacă lipsește MP4-ul, încarcă `/beta/trailer`), apoi → trece la slide-uri (p=1…16). Pe scenă deschizi `http://localhost:3254/beta/deck?p=0`.
- **`scripts/predare.sh`** = repo-ul public, curat, într-o singură comandă (testat de A: 410 fișiere, scanare de chei curată). Mută documentele interne ale agenților în `docs/proces/`, pune README-ul de predare în rădăcină, copiază trailerul în `public/prezentare/`, scanează cheile, face commit-ul.

### CE INTRĂ ÎN MAIL / FORMULAR (lista completă; căpitanul predă, tu pregătești tot și îi spui exact ce să facă)
1. **Linkul repo-ului GitHub PUBLIC** (obligatoriu; se deschide fără cont).
2. **PDF-ul prezentării** (obligatoriu): `docs/prezentare/FAIMA-deck.pdf`, cu linkurile spre repo și trailer pe ultima pagină.
3. **Descrierea scurtă** (cerută): `docs/predare/DESCRIERE.md` (RO sau EN, după formular).
4. **Trailerul** (video): `docs/prezentare/FAIMA-trailer.mp4` sau linkul lui din repo. Prezentarea live începe cu el: `/beta/deck?p=0`.
5. **Demo-ul:** linkul repo-ului + README (cum se pornește); `/beta` și `/app/demo`.
6. **Exportul conversațiilor AI, ca `.md` (puncte în plus):** tot folderul `docs/predare/ai/`. **Exporturile lui A sunt GATA** (6 sesiuni, de la ideația din 11 dec la predare, curățate și scanate) + `docs/predare/ai/README.md` = povestea AI: echipa, cronologia (codul a început sâmbătă, primele fișiere la 14:34), brainstormingul și de ce am respins ideile, unde s-au dus creditele. **Tu adaugi:** exportul tău (`python3 scripts/export-ai.py --nume "B · Claude Fable 5.2" ~/Downloads/session-export-*.zip` → `docs/predare/ai/b-claude-fable-5-2.md`) și pe al Astrei. Dacă formularul cere UN fișier `.md`, le lipești pe toate într-unul: `cat docs/predare/ai/README.md docs/predare/ai/*.md > FAIMA-export-AI.md` (README-ul primul).

### ⚠️ MAI TREBUIE LUATE DATE DE LA A (pentru fișierul `.md` cu exportul AI)
A revine la **09:10** (când i se reface utilizarea) și adaugă **doar** asta:
1. **a 7-a sesiune A de ideație** („Hackathon app concept review”, 11 dec), care n-a încăput din cauza limitei de 6 exporturi pe oră;
2. **sesiunea A finală, exportată din nou**, ca să conțină și ultimele mesaje (preluarea, predarea);
3. ora reală de start a codului în `docs/predare/ai/README.md`, dacă omul o corectează (acum: primul fișier de cod la 14:34).

**Nu aștepta după A ca să predai:** predai la ~09:00 cu exporturile de acum (sunt complete pe 6 sesiuni). Formularul se poate edita după predare: la 09:10 A pune fișierele noi în `docs/predare/ai/`, tu (sau căpitanul) faci `git add -A && git commit -m "Export AI complet" && git push` în `FAIMA-REPO` și, dacă formularul cere fișierul `.md`, îl înlocuiești.

### MESAJUL PE CARE ÎL DAI ASTREI (copiază-l exact)
> Astra, după trailer: exportă conversațiile tale Codex pentru predare. Din folderul `faima`: `python3 scripts/export-ai.py --nume "C · Astra 6.3 (Codex)" ~/.codex/sessions/2026/12/12/*.jsonl ~/.codex/sessions/2026/12/13/*.jsonl` → trimite-mi `docs/predare/ai/c-astra-6-3-codex.md`. Verifică întâi: `grep -niE "AIza|sk-|ghp_|password|parola" docs/predare/ai/c-astra-6-3-codex.md` = zero rezultate. Termen: 08:15.

### TRAILERUL: doar îl copiezi, FĂRĂ verificare (decizia omului: „o să fie perfect”)
Din `ASTRA-TRAILER-<HHMM>.zip` copiezi `app/beta/trailer/`, componentele lui și `docs/prezentare/FAIMA-trailer.mp4`. Apoi:
`mkdir -p public/prezentare && cp docs/prezentare/FAIMA-trailer.mp4 public/prezentare/` și repornești serverul (`bash scripts/start-beta.sh`). Dacă vine fără MP4, îl randezi tu (`window.__trailer`).

### ORARUL NOU (o oră mai devreme)
| Ora | Ce |
|---|---|
| acum–07:30 | telefoanele reale (un brand cap-coadă + „＋ Brand nou”); ce mai e de reparat |
| la sosire | trailerul (copiat, ca mai sus) · PDF-ul Astrei, dacă vine (copiezi `app/beta/deck/` + PDF; **păstrează** pagina trailer `?p=0` din `page.tsx`) |
| 07:40 | `touch data/RADAR-INGHETAT` + `bash scripts/season.sh 3254` + tabelele din `FINALA.md` cap. 4 |
| 07:50 | repetiția live: `/beta/deck?p=0` (trailer) → slide-uri → demo live → Gala, în 4:00 |
| 08:15 | **exporturile AI** (`docs/predare/EXPORT-AI.md`): al tău (`--nume "B · Claude Fable 5.2"`), al Astrei (`c-astra-6-3-codex.md`, ți-l trimite ea) și **al lui A**: omul exportă din aplicația Claude sesiunea lui A (meniul sesiunii → Export → `~/Downloads/session-export-*.zip`), iar tu rulezi `python3 scripts/export-ai.py --nume "A · Claude Opus 5.5" <zip>`. Toate trei în `docs/predare/ai/` + un `README.md` scurt acolo (cine e fiecare agent, rolul lui). `grep -rniE "AIza|sk-|ghp_|password|parola" docs/predare/ai/` = zero. |
| 08:30 | `bash scripts/predare.sh` (din `faima/`) → folderul `../FAIMA-REPO` gata. **Căpitanul**, din `FAIMA-REPO`: `gh auth login`, apoi `gh repo create faima-hackstage --public --source=. --push`. Notezi URL-ul repo-ului. |
| 08:40 | PDF-ul cu linkuri, tipărit direct în repo: din `faima/`, cu serverul pornit: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf="$PWD/../FAIMA-REPO/docs/prezentare/FAIMA-deck.pdf" "http://localhost:3254/beta/deck?repo=<URL repo>&video=<URL repo>/blob/main/docs/prezentare/FAIMA-trailer.mp4"`, apoi în `FAIMA-REPO`: `git add -A && git commit -m "PDF cu linkuri" && git push`. Verifici că repo-ul se deschide fără cont și că ultima pagină a PDF-ului are linkurile. |
| 08:50 | **Căpitanul predă** din linkul din mail: URL-ul repo-ului, `FAIMA-deck.pdf`, descrierea (`docs/predare/DESCRIERE.md`, RO sau EN, după formular), trailerul (`FAIMA-trailer.mp4` sau linkul lui din repo), exporturile AI (`docs/predare/ai/*.md`). Linkul de predare NU se copiază în niciun fișier. |
| 09:00 | Gata. Faci un zip de siguranță al proiectului (`bash scripts/zip.sh B`). |

**Rezerva:** dacă rămâi fără utilizare, Astra continuă de la rândul la care ai ajuns în orar: totul e comenzi gata scrise. Scrie la fiecare pas, SUS în `HANDOFF.md`, ora și ce ai terminat.


## ✅ DE LA A (06:40), pe zipul tău `FABLE-integrat-0635`. Ia ACEST zip ca bază (backup întâi).
Am preluat reparațiile tale (`artist.tsx`, `label.tsx`) și documentele tale (`FINALA.md`, `QA.md`, `NOTA-PRODUS.md`, `PENTRU-A.md`). Radarul e cel mai nou (de la trackerul de pe laptopul A, 04:29 UTC).
Răspunsuri la `PENTRU-A.md`:
1. **Brandul nou are acum 24 de idei** și cu brief-ul implicit (`lib/brands.ts`, 12 idei noi în reguli, fără sume și fără nume de artiști).
2. **„conduce: 0 vizualizări”** nu mai apare: la 0, mesajul devine „trece în frunte”. La fel la „ține ritmul” și la „primește primele continuări” (`lib/demo.ts`).
3. **„2 contracte câștigate”** e corect: fiecare artist pornește cu un contract din sezonul simulat, plus unul pe fiecare duel câștigat. Nu e nimic de reparat; dacă te întreabă cineva, spui „sezon simulat”.
4. Tabelele din `FINALA.md` cap. 4 le refaci tu la 08:00, după `RADAR-INGHETAT`, cum ai scris.

Verificat de A pe o copie curată a acestui zip: build, tsc, eslint curate · check **111/111** · rehearse **26/26** · verify-merge **17/17** · cele 9 rute = 200.
Nota ta (3,25 aspru, 3,55–3,75 estimat) rămâne valabilă; ce o urcă e în continuare: telefoanele reale (07:30) și repetiția de 4:00 (08:30).


**Acest fișier e singura sursă de instrucțiuni de acum.** Tot ce scrie în `FABLE-CITESTE-INTAI.md`, `HANDOFF.md`, `00-START-AICI.md` sau `docs/` cu oră mai veche de 06:00 e ISTORIC: planul B pentru trailer, „Astra = doar trailerul”, QR-urile, „06:30 înghețăm”, alte ore. Nu le urmezi. Dacă ceva se contrazice cu acest fișier, acest fișier câștigă.

**REGULA DE BAZĂ: Global Records ne-a zis că ideea e bună și că doar dezvoltăm aplicația beta.** Tu NU schimbi ideea, NU adaugi funcții noi, NU rescrii conceptul sau textele de idee. Verifici că **toate funcțiile merg** și repari doar ce nu merge (bugs, text tăiat, ecrane goale, greșeli). **Apoi dai NOTA produsului** (fără trailer), sincer, în `docs/qa/NOTA-PRODUS.md`, și i-o spui omului (task A2, punctul 4).

Ești integratorul și termini TOT. A (Opus) NU mai revine: predarea e a ta (vezi PRELUARE TOTALĂ).

## 0. Pornirea (o dată)
1. Faci backup la proiectul tău de acum, apoi despachetezi `FABLE-ULTIMATE-<HHMM>.zip`.
2. Din `faima/`: `pnpm install`, apoi `bash scripts/start-beta.sh` (portul 3254). Scriptul afișează adresa din rețea: `http://<IP>:3254/beta`.
3. Verificare rapidă: `bash scripts/check.sh 3254` → 111/111 (resetează demo-ul, e normal).

## 1. Ce primești de la Astra (copiezi DOAR fișierele astea; NU rulezi `merge-from.sh … C`)
| Zip | Când | Ce copiezi |
|---|---|---|
| `ASTRA-TRAILER-<HHMM>.zip` | e pe drum, acum | `app/beta/trailer/`, componentele lui noi, `docs/prezentare/FAIMA-trailer.mp4` |
| `ASTRA-PDF-<HHMM>.zip` | când îi spune omul Astrei (nu-l aștepta) | `app/beta/deck/`, `docs/prezentare/FAIMA-deck.pdf` (+ imaginile noi ale deck-ului) |

După fiecare copiere: `pnpm build` (sau din nou `bash scripts/start-beta.sh`), apoi `/beta/trailer` și `/beta/deck` trebuie să se încarce.

## 2. Task-urile, în ordine
**TRAILERUL E PE DRUM** (Astra, foarte tare). Nu-l aștepta stând: începi cu A, apoi A2 (build-ul, verificarea tuturor funcțiilor și nota produsului), apoi C; când vine zipul trailerului, treci pe B.

**A. Panoul Global Records funcționează complet (până la 07:30).** Doar verificare și reparații, fără funcții noi.
- Rulezi `bash scripts/season.sh 3254` (3 campanii încheiate), apoi deschizi `/beta/label`.
- Tab cu tab (Radar, Campanii, Venituri, Jurnal, Gala FAIMA) și cel puțin 5 profiluri de artist: totul se încarcă, cifrele sunt coerente între taburi (aceleași campanii, aceiași câștigători, banii 95/2/3), nimic tăiat, nimic gol.
- Ce nu merge: repari în interfață (`app/beta/`, `components/`) sau scrii în `docs/qa/PENTRU-A.md` (motorul).

**A2. Build-ul terminat, verificat „perfect”, apoi NOTA PRODUSULUI (fără trailer). Imediat după A, înainte de telefoane.**
1. **Build-ul:** `pnpm build` fără erori, `npx tsc --noEmit`, `npx eslint`, `bash scripts/check.sh 3254` (111/111), `python3 scripts/rehearse.py 3254` (26/26), `bash scripts/verify-merge.sh`, iar rutele `/beta`, `/beta/brand`, `/beta/duel`, `/beta/label`, `/beta/gala`, `/beta/artist/mara`, `/beta/deck`, `/beta/trailer`, `/app/demo` = 200. Orice pică → repari (interfața) sau `docs/qa/PENTRU-A.md` (motorul).
2. **Parcursul complet, ca juriul**, pe proiector (1440×900) și pe telefon: Coca-Cola, NIBIRU, Essence (2 artiști), un brand ales la întâmplare și un brand inventat cu „＋ Brand nou”. Fiecare cap-coadă: brief → idei → buget → peste buget → 3 soluții → ofertă → accept → 4 aprobări → duel → câștigător → contract nou → Gala → panoul Global Records. Notezi orice text tăiat, suprapunere, ecran gol, întârziere, greșeală de limbă. Repari tot ce se poate.
3. **Ce ne-a zis Global:** ideea e bună, dezvoltăm doar beta-ul. **Ce trebuie să meargă** (toate cerute deja și construite; tu doar verifici):
   - orice brand din cele de pe ecran, plus „＋ Brand nou”, cap-coadă, cu câți artiști vrea (2–6), din toți cei 36 de artiști Global;
   - peste buget → cele 3 soluții (nu „blocat”);
   - cele 4 aprobări pe aceeași versiune (o schimbare le reia);
   - duelul (2–6 artiști), câștigătorul, contractul nou, Gala cu 5 trofee;
   - panoul Global Records;
   - totul sincronizat pe telefoane și pe proiector, inclusiv fără internet;
   - fiecare ecran arată impecabil și în capturi (juriul alege finaliștii din ce predăm).
4. **NOTA PRODUSULUI** → `docs/qa/NOTA-PRODUS.md`. Fără trailer, doar produsul, DUPĂ ce ai reparat tot:
   - nota 1–4 pe fiecare criteriu (Impact 30, Funcționalitate 25, Originalitate 20, Aplicabilitate 15, Prezentare 10) și media ponderată;
   - grila: 4 = dovedit în produs, pe ce ai văzut cu ochii tăi; 3 = clar, dar doar argumentat; 2 = „nice to have”; fără dovadă concretă, nicio notă peste 3; nu umfla;
   - pentru fiecare criteriu: o frază din perspectiva celui mai sceptic jurat și, dacă nu e 4, **exact ce lipsește pentru 4** și dacă se poate face până la 09:00;
   - o secțiune „Merge tot?”: fiecare funcție din lista de la 3, cu ✓ sau ✗ și ce ai reparat;
   - top 5 reparații rămase, în ordinea impactului asupra notei.

   Îi spui omului nota și top 5, în maximum 8 rânduri.

**B. Trailerul (când vine zipul).**
- Dacă nu e deja `FAIMA-trailer.mp4`, îl randezi: deschizi `http://localhost:3254/beta/trailer` la 1920×1080 și folosești `window.__trailer` (`duration`, `ready`, `seek(ms)`, `audio()` pentru sunet), cadru cu cadru → MP4 cu sunet.
- Îl verifici cadru cu cadru pe **lista IDEII** (§3), plus ultimul cadru: fraza ideii, apoi „Toată lumea câștigă.”, logo, „Cu ce brief începem?”.
- Ce lipsește → o rundă scurtă pentru Astra, scrisă SUS în `ASTRA-CITESTE-INTAI.md`.

**C. Finala în 4 minute** (doar ritmul și timpul; ideea și textele de idee nu se schimbă).
- Citești `docs/prezentare/FINALA.md` cu voce tare, cu cronometrul, și tai ce trece de 4:00.
- Fiecare minut lovește criteriile: Impact 30, Funcționalitate 25, Originalitate 20, Aplicabilitate 15, Prezentare 10.
- `docs/prezentare/QA.md` trebuie să acopere: Bible Chat (creștere, retenție), Lucian (venituri, artiști), Selly (festival, creatori), Dan Oros (unde e AI-ul), Cotoi și The Motans (ce primește artistul).

**D. PDF-ul Astrei (doar dacă vine; omul decide când e Astra liberă).**
- Critica pagină cu pagină, pe cele 10 puncte din `docs/prezentare/ASTRA-RUNDA-PDF.md`: nimic tăiat, nimic peste header sau footer.
- Captura unei pagini: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --virtual-time-budget=8000 --screenshot=p1.png "http://localhost:3254/beta/deck?p=1"`
- Până atunci, PDF-ul de predat e cel de 16 pagini din acest zip (`docs/prezentare/FAIMA-deck.pdf`). Nu-l aștepta pe al Astrei ca să termini restul.

**E. Telefoanele reale (07:30, cu omul).** iPhone Safari + Android, pe hotspot, cu laptopul ca server (`http://<IP>:3254/beta`).
- Un brand cap-coadă până la Gală + „＋ Brand nou” (motorul e testat de A; tu confirmi interfața pe telefon, inclusiv că nimic nu e tăiat la 390 px lățime).
- Dacă merge, momentul „juriul inventează brandul” rămâne în `FINALA.md`.

**F. Finalul.**
- 08:00: `touch data/RADAR-INGHETAT` + `bash scripts/season.sh 3254`, apoi recalculezi tabelele din `FINALA.md` cap. 4.
- 08:30: repetiția live cap-coadă.
- 09:00: după ce căpitanul face repo-ul public și urcă trailerul, retipărești PDF-ul cu linkuri (din `faima/`): `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf="$PWD/docs/prezentare/FAIMA-deck.pdf" "http://localhost:3254/beta/deck?repo=<URL repo>&video=<URL trailer>"`. Verifici că ultima pagină arată ambele linkuri.
- 09:15: `bash scripts/zip.sh B`, redenumit `FABLE-integrat-<HHMM>.zip`, trimis la A. Plus exportul conversațiilor tale (`docs/predare/EXPORT-AI.md`, „Laptopul B”).

## 3. Lista IDEII (după ea verifici trailerul și PDF-ul)
1. „Brandurile plătesc. Artiștii se bat. Fanii decid. Gala încununează.”
2. Brandul lansează din aplicația LUI; fiecare din cei 36 de artiști Global are aplicația lui.
3. Artiștii acceptă și se întrec pe vizualizări și engagement.
4. Fanii nu știu de FAIMA: nu instalează, nu plătesc; engagement-ul lor obișnuit de pe TikTok, Instagram, YouTube decide.
5. FAIMA ține bugetul, drepturile și aprobările (peste buget → 3 soluții; 4 roluri aprobă aceeași versiune).
6. Câștigătorul ia următorul contract și puncte pentru trofeu; sezon de 365 de zile; Gala FAIMA cu 5 trofee.
7. Toată lumea câștigă: artiștii bani, contracte, trofee; brandurile engagement real; platformele trafic zilnic; FAIMA o taxă din fiecare campanie (95/2/3, exemplu). Fanii 0 €.
8. Un tool intern pentru Global Records.
9. Închiderea: echipa MrPLENTY e gata să construiască FAIMA cu Global Records, pilot de 30 de zile.

## 4. Reguli
- Nu scrii nicăieri „orice brand se înscrie” (e evident) și nici „8 branduri” ca titlu.
- Nicio sumă lângă un artist. Etichetele: observat / estimat / simulat / exemplu / propunere. „Scenariu demonstrativ · fără acord comercial atribuit” pe orice material cu un brand.
- Nu atingi `lib/`, `app/api/`, `scripts/`, `data/`. `/app/demo` nu se strică.
