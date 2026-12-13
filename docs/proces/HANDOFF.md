# FABLE · jurnalul preluării (cel mai nou sus)

**08:45 · Fable · tutorialul de pe proiector.** `components/beta/guide.tsx` rescris ca tutorial de joc: deschidere cu logo-ul FAIMA și mesajul „Bun. Hai să alegem un brand.” în chenar; titlul pasului apare mare; reflector care sare pe butonul de apăsat (căutat după text în telefonul de pe ecran) și întunecă restul; scena se mută pe telefonul activ (`data-stage` pe `.theatre`, CSS în `app/beta/artist-alfa.css`). 13 pași. Reparat: pasul „oferta la artist” rămânea blocat (se baza pe un semnal care nu ajunge în aceeași fereastră); acum apasă notificarea din telefonul artistului de pe ecran. Tabelul pașilor: `FINALA.md` cap. 6.

**08:34 · Fable.** Căpitanul: fără telefoane pe scenă; prezentarea se ține doar de pe proiector, cu ghidul. `FINALA.md` cap. 6 și `NOTA-PRODUS.md` actualizate. Prezentarea are 19 slide-uri.

**08:32 · Fable · PREDAREA.**
- **Repo public:** https://github.com/[cont]/faima-hackstage (se deschide fără cont; fără film și fără `sound/mix.wav`, care conțin fragmente din piesele artiștilor). PDF-ul din repo are linkul pe ultima pagină.
- **Ghidul are acum și chenarul cu săgeată** (`components/beta/guide.tsx`): la fiecare pas, un chenar luminos cu etichetă arată unde se întâmplă lucrul (telefonul brandului, mijlocul scenei, telefonul artistului).
- Verificat pe build-ul unit: check 111/111, rehearse 26/26, verify-merge 17/17, 12 rute = 200; 22 de briefuri → 22 de liste, 359 de idei distincte.
- **Pachetul pentru formular:** pe Desktop, `FAIMA-PREDARE` (câmpurile, PDF-ul, filmul, istoricul AI, plus două zipuri prin care Opus și Astra sunt rugați să trimită exporturile lor .md).
- Nefăcut: testul pe telefoane reale; repetiția cu cronometrul; transcrierea Astrei (a trimis doar un rezumat); sesiunile lipsă ale lui A.

**08:27 · Fable · ALFA unit.**
- **Ghidul de prezentare** (`components/beta/guide.tsx`, inserat în `components/beta/duel.tsx`, stil în `app/beta/artist-alfa.css`): banda de jos de pe proiector, 12 pași, săgeata dreapta / Enter; fiecare pas e o acțiune reală prin API. Detalii în `FINALA.md` cap. 6.
- **De la Astra (`FAIMA-ALFA-pentru-Fable.zip`), luat tot:** `lib/briefIdeas.ts` (22 de bănci, 452 de rânduri de idei; logica neschimbată), `app/beta/page.tsx` + `studio.css` (pupitrul: „<Brand> a intrat în FAIMA” + „Deschide proiectorul”), `app/beta/deck/` (19 pagini), `docs/predare/ai/c-astra-6-3-codex.md` (e un REZUMAT al contribuției, nu o transcriere). Nu a trimis filmul fără fragmente.
- **Reparat în prezentarea ei, fiindcă schimbase textele de idee:** „Artiștii se întrec… Gala îi premiază pe cei mai buni” → „Artiștii se bat… Gala încununează”; „Un instrument pentru Global Records” → „Un tool intern pentru Global Records”; „Artiștii intră în duel” → „Artiștii se bat”.
- PDF-ul retipărit din build-ul nostru: 19 pagini, verificat în redarea Preview pe paginile 1, 2, 3, 5, 10, 13, 14, 15: nimic tăiat, nimic estompat.

**08:19 · Fable · telefonul brandului în duel.** `components/beta/brand.tsx`: bloc nou „Ce aduce fiecare artist · live” (sub clasament): pentru fiecare artist, vizualizările cu bară comparativă, defalcarea TikTok / Instagram / YouTube, continuările fanilor și procentul de engagement; marcat „vizualizări estimate · engagement simulat”. Cifrele erau deja în starea duelului (`duel.rows[].platforms`), doar nu ajungeau pe telefonul brandului. Stilul e în `app/beta/artist-alfa.css`. Verificat pe copia separată, în duel și la final, la 400 px.
- Test cap-coadă prin interfață cu aplicația de artist nouă: Coca-Cola și Lidl, 58 de pași, 0 picați. check 111/111, rehearse 26/26, verify-merge 17/17.
- Căpitanul a ales: repo-ul se publică ABIA DUPĂ unirea cu alfa-ul Astrei. Folderul `../FAIMA-REPO` e construit și scanat, fără film; se reface cu `predare.sh` după unire.

**08:11 · Fable · aplicația artistului (cererea căpitanului: «e cam slabă»).** `components/beta/artist.tsx` + `app/beta/artist-alfa.css` (importat în `app/beta/layout.tsx`):
- **Oferta sosește live:** când brandul apasă „Trimite provocarea”, telefonul artistului vibrează și deschide singur oferta (înainte trebuia atinsă o notificare). Proiectorul e anunțat la fel ca la atingere (`cue`).
- **„Ce ai de făcut”, în cinci pași**, din campania brandului (ideea, formatul, folosirea, înregistrarea, premiul): apare în ofertă, după acceptare (cu „Aprobări: n din 4”, apoi „Campanie confirmată. Filmează acum…”) și, pe scurt, în duel („Postează și cheamă-ți fanii”).
- În așteptare: „Când un brand îți trimite o provocare, apare aici pe loc.”
- Verificat pe copia separată, la 400 px: toate cele cinci stări, fără derulare orizontală. Astra NU atinge fișierele astea.

**08:06 · Fable · alfa, partea mea (motorul).** `lib/beta.ts`: dacă brief-ul scris cere un număr de artiști (2–6: „vreau 4 artiști care…”, „cu doi artiști”), wish-list-ul brandului se potrivește singur: păstrează alegerile brandului și completează, la nevoie, cu artiștii cu cel mai mare ritm observat în Radar; jurnalul notează „FAIMA a propus N artiști, cum cere brief-ul”. Verificat pe copia separată: Banca Transilvania (6 implicit) + brief cu „4 artiști” → campanie și duel cu 4; Essence (2) + „cinci artiști” → 5; fără număr sau cu „9 artiști” → nimic schimbat. check 111/111, rehearse 26/26, verify-merge 17/17.

**Împărțirea, ca să nu lucrăm același lucru:** Astra = `lib/briefIdeas.ts` (doar tabelele de idei), `app/beta/page.tsx` (pupitrul), `app/beta/deck/` + PDF-ul, exportul ei, filmul fără fragmente. Fable = restul motorului (`lib/beta.ts`), testele, documentele (`FINALA`, `QA`, `README`, `NOTA`), repo-ul, pachetul pentru formular, unirea și verificarea finală.

**08:03 · Fable · testul cap-coadă pe build-ul de acum** (copie separată a serverului, port 3294): Coca-Cola (soluția B), Banca Transilvania (6 artiști, „Măriți bugetul”), Red Bull („Postare organică”) și un brand inventat cu brief scris. 86 de pași trecuți; singurul „picat” e o alarmă falsă (titlul „Care e ideea ta?” e scris în stilul brandului, testul caută litera exactă). Fără derulare orizontală pe niciun ecran. Capturile arată duelul cu 6 artiști, câștigătorul, bugetul 95/2/3, comanda nouă, Gala și pilotul fără nimic tăiat.
- README (`docs/predare/README.md`) și `FINALA.md` au secțiunea „De la demo la produs”. Astra a primit și `ASTRA-ADAOS-demo-la-produs.md` (pagină nouă în PDF).

**07:56 · Fable · spre alfa.** `app/page.tsx`: adresa simplă duce la `/beta` (307). `FINALA.md` cap. 6: taburile de azi, două variante cu și fără film pe scenă (filmul are 90 s; cu demo-ul complet nu încap în 4:00), 12 briefuri de probă. `QA.md`: răspunsul la „ideile sună a șablon”. `NOTA-PRODUS.md`: ce s-a schimbat. Folderul de repo (`../FAIMA-REPO`) e construit și scanat, FĂRĂ film și fără `sound/mix.wav` (conțin fragmente din piesele artiștilor); **nepublicat**: căpitanul nu a confirmat încă contul de GitHub. Pachetul pentru formular e pe Desktop, în `FAIMA-PREDARE`. Astra are `ASTRA-TOT-0753.zip` (5 task-uri, inclusiv PDF-ul).
- Atenție la teste: robotul de interfață trebuie rulat pe o copie separată a serverului (alt port, alt folder de lucru), altfel se amestecă cu ce apasă omul pe serverul principal.

**07:45 · Fable · ideile din brief.** Căpitanul: „orice scriu, primesc aceleași 24 de idei”. Motorul lua o „temă” din brief și o lipea în 24 de șabloane fixe („Crească engagement ul în 15 secunde”). `lib/briefIdeas.ts` (schimbat de mine, la cererea căpitanului; copia veche e în jurnalul sesiunii): 14 bănci de idei pe tipuri de cerere (engagement, urmăritori, vânzări, lansare, notorietate, tineri, aplicație, eveniment, iarnă, vară, muzică, cauză, loialitate, local) + o bancă generală; brief-ul alege băncile, ordinea se amestecă după textul lui; tema spusă explicit („despre…”) deschide lista; numărul de artiști din brief apare în cârlige. Testat cu 22 de briefuri: toate au 24 de idei, liste diferite, 235 de idei distincte. check 111/111, rehearse 26/26, verify-merge 17/17.
- Astra a primit `ASTRA-ULTIMA-RUNDA.md` + `ASTRA-BAZA-*.zip`: exportul ei AI, băncile de idei mărite, pupitrul `/beta`, filmul fără fragmentele pieselor. Întoarce doar fișierele schimbate.

**07:34 · Fable.** Căpitanul: „apăs pe branduri și nu se întâmplă nimic”. Alegerea mergea, dar singurul semn era o bifă; ușile Brand / Proiector / Artist rămâneau sub ecran. `app/beta/page.tsx`: după alegerea unui brand pagina coboară la cele trei uși, iar întrebarea „Înlocuiești campania în lucru?” e adusă în vedere. check 111/111, rehearse 26/26 după schimbare.

**07:28 · Fable · unirea cu Astra.** Din `FAIMA-FINAL-pentru-Fable.zip` am luat DOAR trailerul: `app/beta/trailer/` (fără pistele WAV separate; doar `sound/mix.wav`, de care are nevoie ruta), fișa și subtitrarea filmului în `docs/prezentare/`, secțiunile despre vocea sintetică în `docs/AI-DISCLOSURE.md`. Aplicația Astrei era pe o bază mai veche, deci `lib/`, `components/`, `app/beta/deck/` și Radarul au rămas ale noastre.
- Filmul (90 s): `public/prezentare/FAIMA-trailer.mp4` (1080p, 78 MB, pentru scenă) și `docs/prezentare/FAIMA-trailer.mp4` (1080p, mai ușor, pentru repo). Originalul de 264 MB, 1440p, e în zipul Astrei și depășește limita GitHub de 100 MB.
- Build, tsc, eslint curate; check 111/111; rehearse 26/26; verify-merge 17/17; 12 rute = 200.
- `data/RADAR-INGHETAT` pus la 07:27; `FINALA.md` cap. 4 refăcut: „Engagementul anului” = Minelli la orice brand; restul neschimbat.
- **De hotărât de căpitan înainte de publicare:** filmul conține fragmente de ~1,3 s din piesele a patru artiști, luate din previzualizările Apple Music (fișa Astrei, `docs/prezentare/FAIMA-trailer-master.md`). Există piste separate, deci se poate face o variantă fără ele.

**07:08 · Fable · PDF-ul, varianta a doua (cererea căpitanului: să înceapă cu «aduce bani în fiecare zi»).** Prezentarea are acum **18 pagini** (`/beta/deck?p=1…18`; `?p=0` rămâne trailerul). `docs/prezentare/FAIMA-deck.pdf` retipărit și verificat pagină cu pagină.
- Pagina 1: „FAIMA. Aduce bani în fiecare zi.”, ce primește fiecare, cei 36 de artiști (miniaturile din `components/beta/master/`, prin `app/beta/deck/stars.ts`).
- Pagina 2 (nouă): „Ce aduce FAIMA în fiecare zi?”, bucla în 5 pași.
- Pagina 13: exemplul anual din aplicație (52 de campanii × 50.000 €). Pagina 16 (nouă): „De ce câștigă FAIMA”, pe cele patru criterii.
- Regulile din `deck.css` legate de numărul paginii au fost renumerotate.

**07:01 · Fable · PDF-ul.** `docs/prezentare/FAIMA-deck.pdf` retipărit: 16 pagini, 16:9, verificat pagină cu pagină așa cum îl arată Preview pe Mac.
- Reparat: umbra difuză a capturilor se tipărea ca un dreptunghi care estompa textul din jur (`app/beta/deck/deck.css`, regulă doar pentru tipar).
- Completat, la cererea căpitanului (`app/beta/deck/page.tsx`): pagina 10 (de ce se bat artiștii pentru trofeu), pagina 11 (ce primește fiecare și de ce revine), pagina 12 („Bani în 365 de zile din 365”, cu sursele pe zi / lună / an și Gala ca vârf, marcate exemplu sau propunere).
- Linkurile spre repo și trailer se adaugă pe ultima pagină la retipărirea de după publicare (`?repo=…&video=…`).

**06:56 · Fable.** Baza = `FABLE-PRELUARE-TOTALA-0651`. Serverul meu: portul 3293 (3254 e al altcuiva, neatins).
- Făcut: build, tsc, eslint curate; check 111/111; rehearse 26/26; verify-merge 17/17; 11 rute = 200 (inclusiv `/beta/deck?p=0` și `?p=16`). Prezentarea: `?p=0` arată trailerul (acum prin `/beta/trailer`, fiindcă MP4-ul lipsește), săgeata dreapta trece la pagina 1, `?p=16` e ultima.
- Făcut: exportul meu, `docs/predare/ai/b-claude-fable-5-2.md` (692 de mesaje), scanat: fără chei, fără e-mail, fără linkul de predare, fără numele de utilizator din căi.
- Făcut: proba `scripts/predare.sh` → `../FAIMA-REPO`, 418 fișiere, scanare curată. Nu e publicat nimic. Se rulează din nou după ce vine trailerul.
- Schimbat de mine în documente: „laptopul lui <prenume>” → „laptopul C” (3 fișiere), ca prenumele să nu ajungă în repo-ul public.
- **Urmează, în ordinea din `FABLE-START-AICI.md`:** telefoanele reale (cu omul) · trailerul Astrei (copiat în `app/beta/trailer/`, `docs/prezentare/FAIMA-trailer.mp4`, `public/prezentare/`) · 07:40 `touch data/RADAR-INGHETAT` + `season.sh` + tabelele din `FINALA.md` cap. 4 · repetiția · exportul Astrei · `predare.sh` din nou · căpitanul publică repo-ul · PDF-ul cu linkuri · căpitanul predă.

---

# HANDOFF.md — de aici continuă următorul agent

Regula: după fiecare task, scrii aici ce ai făcut și ce urmează. Cel mai nou sus, în secțiunea laptopului tău.

## ROLURI (omul, 02:40): task-urile mari le fac Astra (interfața, designul) și Fable (prezentarea, testarea, critica). A (Opus 5.5, laptopul A) doar UNEȘTE, VERIFICĂ, repară motorul și scrie zipurile. Continuarea lui A: `docs/START-CONT-3-A.md`.

## ORDINEA (omul, 02:10): 1) aplicația terminată · 2) prezentarea terminată pe aplicația finală · 3) abia apoi Git-ul, README-ul, descrierea, exportul AI și predarea.

## PREDAREA (mail HACKSTAGE, termen DUMINICĂ 10:05; se face LA FINAL, după produs și prezentare; se poate preda devreme și edita)
Doar căpitanul predă, din linkul din mail (nu-l copiați în fișiere: are codul de acces). Fără repo public + PDF la 10:05 = nu suntem jurizați. Juriul alege finaliștii până la 12:00 DOAR din predare.
1. **Repo GitHub PUBLIC** (obligatoriu): `git init` în `faima/`; `.gitignore` exclude deja `.env*` (cheia Gemini), `.faima-state.json`, `.faima-beta.json`, `node_modules`, `.next`. Înainte de push: scanare de chei (`grep -rIE "AIza|sk-|ghp_"`). `gh` nu e logat: căpitanul rulează `gh auth login`.
2. **PDF-ul prezentării** (obligatoriu): deck-ul lui Fable (`docs/prezentare/`), exportat PDF.
3. **Descrierea scurtă** + demo/video/slide-uri.
4. **Extra puncte: exportul conversațiilor AI (.md)** de la A (Claude Code), Astra (Codex), Fable, curățat de parole și chei.
Ținta: prima predare ~08:30–09:00, ultima actualizare ~09:30.

## Starea generală
- **06:52 — A:** exporturile AI ale lui A în `docs/predare/ai/` (6 sesiuni, curățate, scanate) + `README.md` (povestea AI). **De la A la 09:10:** a 7-a sesiune de ideație + sesiunea finală re-exportată + ora de start corectată; predarea NU așteaptă (formularul se editează după).
- **06:47 — A IESE DIN SCHEMĂ.** Fable preia tot și predă până la ~09:00 (o oră mai devreme). Nou: `/beta/deck?p=0` = trailerul înaintea slide-urilor; `scripts/predare.sh` = repo-ul public curat (testat: 410 fișiere, chei curate). Planul complet: sus în `FABLE-START-AICI.md`, „PRELUARE TOTALĂ”. Rezerva: Astra, de la rândul din orar unde a rămas Fable.
- **06:40 — A:** preluat `FABLE-integrat-0635` (artist.tsx, label.tsx, FINALA, QA, NOTA-PRODUS: 3,25 aspru / 3,55–3,75 estimat). Motor: brandul nou 24 de idei, fără „0 vizualizări” în comentariul duelului; „2 contracte” = sezon simulat + duel (corect). Copie curată: check 111/111, rehearse 26/26, verify-merge 17/17, 9 rute 200. Zip înapoi la Fable: `FABLE-de-la-A-<HHMM>.zip`.
- **06:05 — A:** `FABLE-ULTIMATE-<HHMM>.zip` = ultimul zip pentru Fable (proiectul întreg). Trailerul e pe drum (Astra), apoi PDF-ul Astrei. Fable integrează și termină tot; A revine la 09:15.
- **05:30 — A:** decizia omului: **Astra reface PDF-ul** după trailer (brief: `docs/prezentare/ASTRA-RUNDA-PDF.md`, zip `ASTRA-runda-PDF-<HHMM>.zip`, termen 07:00); Fable face critica și integrează doar `app/beta/deck/` + PDF-ul. Rezerva: PDF-ul de 16 pagini al lui A.
- **05:25 — A:** regula omului: nu scriem nicăieri „orice brand se înscrie” (e evident) și nici „8 branduri” ca titlu. p4 = „Fiecare brand, aplicația lui.”; textele curățate (FINALA, QA, VIDEO, README, DESCRIERE, nota Astrei). PDF retipărit (16 pagini).
- **05:20 — A (2):** „＋ Brand nou” testat cap-coadă pe un server izolat (brand inventat → Gala); check 111/111, rehearse 26/26, 9 rute 200 pe izolat. `FINALA.md`, `QA.md` (#29 nou), `VIDEO.md` aliniate pe „orice brand se înscrie”. Scanare de chei: curat. Fără plan B la trailer (decizia omului). **Pentru A la 09:15:** în repo-ul public, documentele interne ale agenților (`ASTRA-*`, `FABLE-*`, `docs/MASTER-PROMPT-*`, `docs/START-*` etc.) se mută în `docs/proces/` ca să nu încurce juriul; README-ul din `docs/predare/README.md` merge în rădăcină.
- **05:20 — A (sesiune nouă):** PDF-ul de 16 pagini făcut de A în `/beta/deck` (toate lipsurile din auditul de la 04:40 + p4 „Orice brand se înscrie.”, cerința omului: nu o listă închisă de 8), tipărit și verificat vizual → `docs/prezentare/FAIMA-deck.pdf`. Motor: mesajul „Coca-Cola trebuie…” → „Brandul trebuie…”. README și DESCRIERE aliniate („orice brand se înscrie; 8 în beta, ca exemplu”). Astra = doar trailerul. Predarea pentru Fable (06:00) + auditul slăbiciunilor: sus în `FABLE-CITESTE-INTAI.md`. Zip: `FABLE-de-la-A-<HHMM>.zip`.
- **05:00 — Exportul AI pregătit (ultimul task, ~09:20):** `docs/predare/EXPORT-AI.md` (pașii pentru A, Fable, Astra) + `scripts/export-ai.py` (din zip-ul Export Claude sau din `~/.codex/sessions` → `docs/predare/ai/<nume>.md`, curățat de chei, linkul de predare, e-mailuri; exportul brut NU se trimite: are câmpuri interne). Testat pe sesiunea A: 713 mesaje, curat.
- **04:50 — A:** auditul ideii pe PDF (6 lipsuri → Astra, deck de 16 pagini) și pe trailer (ultimul cadru: fraza ideii + „Toată lumea câștigă”), `docs/prezentare/FAIMA-deck.pdf` (14 pagini, verificat). README nou (doar demo + beta, fără concept vechi): `docs/predare/README.md`, se mută în rădăcină la predare. Planul lui Fable de la 06:00, cu lista ideii: sus în `FABLE-CITESTE-INTAI.md`.
- **04:35 — Fable e blocat până la 06:00 (utilizare) → A integrează până atunci.** Astra: trailerul, apoi runda finală până la 06:30 (sus în `ASTRA-CITESTE-INTAI.md`); zipurile ei vin la A până la 06:00. Fable la 06:00: planul sus în `FABLE-CITESTE-INTAI.md` (trailer în MP4, critica finală, prezentarea, 07:30 telefoane, 08:00 Radar înghețat + season, 08:30 repetiția, 09:15 zip final la A).
- **04:30 — A a revenit. Bază = `FABLE-integrat-0414`** (Gala, trailer, deck, „Alege brandul”, soluții, brief liber; reparațiile lui Fable din motor acceptate). Verificat: check 111/111, rehearse 26/26, verify-merge 17/17, 9 rute = 200. A: `scripts/season.sh` (sezonul pregătit), `data/RADAR-INGHETAT` (Radar înghețat, de creat la 08:00), PLAN-BETA. **Fable integrează până la final; A face la 09:15 verificarea, README, export AI, repo public.** Riscuri: trailerul (termen 05:30, plan B la Fable), telefoanele reale netestate (test scurt la 05:00), doi autori pe interfață (Astra = doar trailerul).
- **02:40 — UNIT Fable B-0235 (prezentarea). SISTEMUL FĂRĂ A până la 03:40: integratorul = FABLE** (`docs/SISTEM-FARA-A.md`): zipurile Astrei merg la Fable, el le unește, verifică și scrie rundele Astrei; motorul înghețat (cereri în `docs/qa/PENTRU-A.md`). La 03:40 A primește `FABLE-integrat-<HHMM>.zip` și continuă cu `docs/START-CONT-3-A.md`.
- **02:35 — PREDARE către agentul 2 de pe A:** citește `docs/START-CONT-3-A.md`, secțiunea „ACUM (02:30)”. În lucru: Astra = Gala (0217), Fable = prezentarea (0215). Astra C-0215 = identic cu C-0213 (nimic de unit).
- **02:15 — UNIT Astra C-0213 (telefoane reale):** tastatura, Safari, atingeri, resincronizare, imagini WebP; ecranul treaz nu merge pe HTTP local (în RUNBOOK: mărește blocarea ecranului manual). check 111/111, rehearse 26/26. Zip-uri cu END GOAL: Astra = Gala + bugurile lui Fable; Fable = runda 3 (prezentarea). **PAUZĂ A până la 03:40 (utilizare 83%); preia celălalt agent cu `docs/START-CONT-3-A.md`.**
- **02:13 — UNIT Fable B-0209 (testul pe interfața nouă, 8/8 branduri trec).** A: ideile din brief rescrise după raport (tema = expresia; fără verbe/artiști/bani; fără diacritice și engleză; brief fără sens → lista brandului). Astra: runda Gala + bugurile #2, #3, #6 + textul accept/aprobare (sus în `ASTRA-CITESTE-INTAI.md`, zip la unirea runde ei de telefoane). Fable: runda 3 = prezentarea finală. check 111/111. Utilizarea lui A: 81%; continuarea: `docs/START-CONT-3-A.md`.
- **02:40 — Gala reală în motor (A):** `gala.awards` = 5 trofee (Engagementul, Comunitatea, Duelul, Brandul, Artistul anului FAIMA) cu câștigător, nominalizați și motiv, din tot sezonul (toate duelurile pe toate brandurile); `s.duels` păstrează rezultatul fiecărui duel. `gala.trophies` (numele) rămâne pentru interfață. Ceremonia în interfață = runda următoare a Astrei. Continuarea lui A: `docs/START-CONT-3-A.md`.
- **01:59 — Pornirea fără internet (A):** `start-beta.sh` refolosește build-ul la zi (fără fonturi de pe internet) și, dacă un build nou pică offline, pornește ultimul build bun. Testat pe o copie: 3 scenarii, `/beta` 200. Regula în `docs/RUNBOOK-BETA.md`: după ultima unire, rulezi o dată scriptul cu internet.
- **01:58 — Astra: `ASTRA-runda-telefoane-reale-0158.zip`** (telefoane reale: Safari iOS, tastatura, atingeri, ecranul treaz, resincronizare, rotire, rețea lentă). A: fonturile locale + start-beta fără build inutil (risc fără internet în sală).
- **01:55 — UNIT Astra C-0149 (critica lui Fable):** grila mare 4×2 „Alege brandul” (logo + nume 41 px, coperta fiecăruia), intrarea „<Brand> intră în FAIMA” la orice brand, pozele oficiale în clasament (57 px), eroul fără benzi, un singur ceas, Essence față în față, reluarea aceluiași brand (ruta ei `app/beta/replay` + A a făcut-o și nativ în `join`). check 109/109, rehearse 26/26, verify-merge 17/17. Build pe 3254 refăcut. Așteptăm testul lui Fable.
- **01:37 — Astra și Fable au primit zipurile** (`ASTRA-runda-critica-Fable-0136.zip`, `FABLE-runda2-test-aplicatie-0136.zip`). A așteaptă zip-urile C și B: backup, unire, verificări, build pe 3254; bugurile de motor din raportul lui Fable intră imediat în lucru.
- **01:36 — Zip-urile redenumite clar (ca să nu se confunde cu zip-uri vechi):** `ASTRA-runda-critica-Fable-0136.zip` (Astra: cele 6 puncte din critica lui Fable) și `FABLE-runda2-test-aplicatie-0136.zip` (Fable: testul aplicației). Numele vechi `pentru-Fable-BETA-ora1.zip` și `pentru-Astra-ULTIMATE-*` nu se mai folosesc. De acum: `ASTRA-runda-<ce>-<HHMM>.zip`, `FABLE-runda<N>-<ce>-<HHMM>.zip`.
- **01:33 — UNIT Astra C-0130 (finisarea):** testată de ea pe toate 8 campanii cu soluții, cele 36 de profiluri și cardurile PNG, imagini blocate, server lent, eroare 500. check 108/108, rehearse 26/26, verify-merge 17/17, rutele 200. Rămâne de la Fable: alegerea brandului mare (încă plăcuțe mici), pozele artiștilor în duel, intrarea pentru orice brand, eroul fără benzi, un ceas, același brand de două ori. Zip Astra + zip Fable (test pe versiunea nouă) refăcute.
- **01:31 — Fable, runda 2 = PRODUSUL ÎNTÂI (omul):** test cap-coadă pe interfață pe toate 8 branduri, 5 brief-uri scrise liber, critica de design pe interfața nouă (C-0111), bugurile în RAPORT. Predarea (README, descriere, jurnal AI) vine la final. `merge-from.sh` ia și `docs/predare/` de la B.
- **01:29 — UNIT Fable B-0124** (doar `docs/prezentare`, `docs/qa`): `FINALA.md`, `QA.md`, `VIDEO.md`, PDF de 9 slide-uri (verificat: 95/2/3, 8 branduri cu logo, etichete), raportul de test și critica de design. Din raport, reparat de A: comentariul fără gen, planul B la 25 s, Red Bull fără DAYANA (ritm 0), documentele vechi (`BETA-API`, `RUNBOOK-BETA`, `PLAN-BETA`, `AI-DISCLOSURE` rescris pentru predare). Critica rămasă e sus în `ASTRA-CITESTE-INTAI.md` pentru zip-ul următor. check 108/108, rehearse 26/26, verify-merge 17/17. Fable: pe slide-ul 4, NIBIRU și Essence pot primi logo-urile reale (`public/demo/logos/`).
- **01:23 — Astra a primit `pentru-Astra-ULTIMATE-0122.zip`** (runda de finisare: 8 branduri, 36 de artiști, proiector, rezistență, mișcare). Fable e aproape de final cu materialele; zip-ul B vine la A (unire: `merge-from.sh <zip> B`, ia doar `docs/prezentare` și `docs/qa`).
- **01:17 — UNIT Astra C-0111:** soluțiile peste buget (carduri în Brand, Global Records și pe proiector) și „Scrie alt brief” (idei din textul juriului, cu brief-ul și sursa pe telefon și proiector). Reparat în motor (semnalat de Astra): nota campaniei după „Măriți bugetul” spunea B. check 108/108, rehearse 26/26, verify-merge 17/17. Build pe 3254 refăcut.
- **01:07 — Astra a primit `pentru-Astra-ULTIMATE-0105.zip`** (soluțiile peste buget și brief-ul scris de juriu, în interfață). Următorul pas al lui A: zip-ul C → backup, unire, verificări, build pe 3254.
- **01:40 — UNIT Astra C-0048** (campaniile, logo-urile NIBIRU și Essence, duelul în doi, schimbarea brandului pe toate ecranele). **Motor nou:** soluții peste buget (`campaign.solutions`, `campaign/solve`: B, mărește bugetul, organic; ideea evaluatorului) și idei din brief-ul scris liber (`lib/briefIdeas.ts`: AI live, altfel reguli pe cuvintele brief-ului; `ideas.custom`). check 108/108, rehearse 26/26, verify-merge 17/17. Astra: `pentru-Astra-ULTIMATE-0105.zip` (interfața pentru cele două). Fable lucrează pe partea lui (`FABLE-CITESTE-INTAI.md` are cele două momente noi).
- **00:45 — Astra a primit `pentru-Astra-ULTIMATE-0043.zip`.** Fable: `pentru-Fable-BETA-ora1.zip` refăcut (proiectul complet + `FABLE-CITESTE-INTAI.md`).
- **01:15 — Logo-urile reale (cererea organizatorilor, Selly):** Beach, Please!, Banca Transilvania, Lidl, eMAG, Red Bull din Wikimedia Commons (domeniu public/CC0, verificate vizual și fără scripturi) în `public/demo/logos/`, legate în `brand.logo`. NIBIRU și Essence: Astra le ia de pe site-urile oficiale. Astra: zip nou `pentru-Astra-ULTIMATE-0043.zip` (corecția sus: logo real, aplicația completă pe fiecare brand și artist, fără întrebări). Zip-ul 0035 e șters. Fable refăcut. check 105/105.
- **00:37 — Astra a primit `pentru-Astra-ULTIMATE-0035.zip`** (8 branduri, 36 de artiști, aplicațiile personalizate). Urmează: zip-ul C al Astrei → A îl unește cu backup (`merge-from.sh … C`, `lib/` manual), rulează verificările, reface build-ul pe 3254. Fable: `pentru-Fable-BETA-ora1.zip` (cu `FABLE-CITESTE-INTAI.md`).
- **00:35 — A2: BETA TOTAL, CEREREA ORGANIZATORILOR (nu doar Coca-Cola).** 36 de artiști Global Records (lista oficială globalrecords.com; `data/roster.global.json`, `scripts/build-roster.py`; 18 noi urmăriți de al doilea tracker: `tracker.py extra` → `faima-tracker/data/snapshots-extra.jsonl`, pornit și în `start-laptop-a.sh`; Radarul îi socotește pe fiecare de la prima lui citire). 8 branduri, fiecare cu artiștii lui (2–6, toți 36 acoperiți): Coca-Cola, Beach, Please!, NIBIRU, Banca Transilvania, Lidl, eMAG, Red Bull, Essence (partenerii oficiali NIBIRU, fără alcool/tutun; KFC și Taco Bell scoase, la cererea omului). `campaigns` în state; fiecare brand intră cu artiștii lui; aplicație personalizată pentru toți cei 36 (`ruleApp`, `roster[].app`; AI-ul intern = alpha). Cursa testată cap-coadă pe toate 8 (2, 4, 5, 6 artiști). check 105/105, rehearse 26/26, verify-merge 17/17. Prompturi: `ASTRA-CITESTE-INTAI.md` (ULTIMATE, sus) și `FABLE-CITESTE-INTAI.md`. Zip-uri: `pentru-Astra-ULTIMATE-0035.zip`, `pentru-Fable-BETA-ora1.zip`. Build pe 3254 refăcut. Backup: `~/Desktop/FAIMA-BACKUP/faima-A2-inainte-de-roster-*.tgz`.
- **00:20 — A2: TEST CAP-COADĂ + ZIP-URI.** Build-ul pentru telefoane e refăcut cu 95/2/3 și rulează: http://172.20.10.3:3254/beta (copia din scratchpad). Test pe el (400×860 și 1440×900): Coca-Cola intră → idei → buget 95/2/3 → 52.000 € blocat → 50.000 € → 4/4 → aprobări v3 → duel 25 s (AMI conduce, Alex câștigă) → Buget → Contract nou → Gala → Venituri → Sezon → Pilot (3.000 €); Beach, Please! și brandul nou cu wish-list merg. Bug pentru Astra: ordinea clasamentului final pe telefonul brandului (secțiunea 10 din `ASTRA-CITESTE-INTAI.md`, cu cele 2 texte de bani din fișierele ei). Prezentarea (`docs/prezentare/` HTML, PDF, VIDEO.md) trecută pe 1.000 € (2%). Zip-uri: `pentru-Astra-ULTIMATE-0015.zip` (doar motorul, 0 fișiere de interfață, 0 chei), `pentru-Fable-BETA-ora1.zip` (complet, = `faima-A-0016.zip`). Starea beta resetată. **Următorul pas al lui A:** aștepți zip-ul C al Astrei (o rundă pe oră), unești cu backup (`merge-from.sh … C`, `lib/` manual), refaci build-ul pe 3254.
- **00:15 — A2: BANII = 95/2/3 PESTE TOT (omul: „normal că procentul mai mic”).** `/app/demo` trece pe aceleași cifre ca beta-ul: din 50.000 €, creatorii 47.500 € (onorarii 24.000 + premiul 17.500 + comunitățile 6.000), producția 1.500 €, FAIMA 1.000 € brut (2%). Schimbat: `lib/logic.ts` (FIXED), `lib/demo.ts`, `lib/epilogue.ts` (pilot 3.000 €, anul 52.000 €), `components/app/Narrator.tsx`, `app/app/label/page.tsx`, testele. check 99/99, rehearse 26/26, verify-merge 17/17. **Fable: în `docs/prezentare/` (PDF, HTML, VIDEO.md) cifra trebuie trecută pe 1.000 € (2%)**. Backup: `~/Desktop/FAIMA-BACKUP/faima-A2-inainte-de-bani-952-*.tgz`.
- **00:05 — A2 (al doilea cont): verificări verzi.** tsc, eslint, check 99/99, rehearse 26/26, verify-merge 17/17, rutele 200. Reparat: după miezul nopții sezonul arăta „ziua 2” (testul „ziua următoare” pica); `SEASON_START` = 2026-12-13 în `lib/season.ts`, deci la finală e ziua 1, ca la prejurizare.
- **00:10 — UNIT Astra C-2354** (interfața + motorul ei: 95/2/3, protecție la comenzi dublate, duel 2–6 artiști; testele ei). check 99/99, rehearse 26/26, verify-merge 17/17, rutele 200. Pachetul lui Fable e refăcut. **PRIMUL CONT A RĂMAS FĂRĂ LIMITĂ: al doilea Opus preia rolul A din `docs/START-CONT-2-A.md`** (următorul pas: build-ul pentru telefoane, testul cap-coadă, zip pentru Astra, întrebarea către om despre 10.000 € din demo față de 1.000 € din beta).
- **23:55 — ECHIPA (omul):** laptopul A = 2 conturi Opus 5.5 (A = motorul și unirile; **A2 = materialele pentru finală, de acum: `docs/START-OPUS-2-ACUM.md`**, scrie doar în `docs/prezentare/` și `docs/qa/`); laptopul B = Fable (de la 01:00: testare pe telefoane și polish, preia materialele de la A2); Astra 6.3 = interfața beta (zip C cât de repede, apoi runde scurte). Astra a adus în motor 2% FAIMA (95/2/3) și duelul pentru 2–6 artiști: A le preia manual la unire (merge-from C nu ia `lib/`).
- **01:30 — Test cap-coadă de A pe build-ul de producție (interfața Astrei C-2307):** fluxul merge de la intrare până la Gală. Buguri și lipsuri (9) puse în `ASTRA-CITESTE-INTAI.md`, secțiunea 9: etichetele „versuri reale” greșite (sunt simulate), QR-ul fanilor încă pe proiector, coperta artistului nu e poza oficială, lipsesc banii, comanda următoare și epilogul după duel, duelul de 90 s (în demo ~22 s), texte scrise de mână pentru Coca-Cola, panoul fără roster, istoric și jurnal, brandul nou și wish-list-ul lipsă, a11y la idei.
- **01:10 — Build-ul de producție pentru telefoane e actualizat** (brand nou, wish-list) și rulează pe laptopul A: http://172.20.10.3:3254/beta (copia din scratchpad; pentru scenă se folosește `bash scripts/start-beta.sh` din proiect). Astra a primit `pentru-Astra-ULTIMATE-2345.zip`; zip C la 02:15. Fable: `pentru-Fable-BETA-ora1.zip` la reset.
- **01:00 — Brand nou și wish-list (omul, în spiritul demo-ului):** `POST /api/beta/brand/create {name}` (orice brand se înscrie, aplicația i se creează automat: `newBrandDef` și `customBrandApp` în `lib/brands.ts`) și `POST /api/beta/brand/wishlist {artistIds}` (2–6 din roster; campania pornește cu ei). check 97/97. Astra rămâne în ACELAȘI chat; `docs/ASTRA-ULTIMATE.md` e actualizat.
- **00:50 — ASTRA PORNEȘTE ÎNTR-UN CHAT NOU** cu `docs/ASTRA-ULTIMATE.md` (singurul document; toate celelalte pentru Astra sunt marcate ÎNLOCUIT). Pachetul: `pentru-Astra-ULTIMATE-*.zip` (fără design).
- **00:45 — OMUL: FĂRĂ IDEI NOI.** Construim EXACT ce e în demo-ul câștigător, făcut real. „AI de ultimă generație” (evaluatorul) = cum folosește echipa AI-ul, NU funcții AI noi în produs. Nu mai adăugăm funcții; A doar unește, verifică, pregătește build-ul pentru telefoane.
- **00:35 — Omul:** (1) procentele banilor sunt exemplu și se stabilesc după (echipa i-a spus Astrei 95/2/3); în motor sunt O SINGURĂ SETARE: `MONEY_SPLIT` în `lib/beta.ts`, expusă în `money.percents` + `money.note`; se schimbă când decide omul. (2) Beach, Please! = brand REAL în prezentare (cerut de organizatori): instrucțiunea e în `BETA-FABLE.md` și `BETA-ASTRA-R3.md`. (3) Beta-ul se construiește în jurul demo-ului pe care juriul îl are deja, fără să schimbăm ideea.
- **00:25 — Beta are finalul din demo:** `gala` (trofeele, liderul sezonului, „toată lumea câștigă”) și `epilogue` (banii zilnici, 365 de zile, ce urmează) în `GET /api/beta/state`.
- **00:15 — CORECȚIA DE DIRECȚIE (omul):** beta = build-ul demo-ului câștigător, făcut real. Fanii NU folosesc aplicația: sunt engagement pe TikTok, Instagram și YouTube. Motorul: duelul beta joacă exact cursa din demo (AMI conduce, Alex câștigă la 48 h), `duel.hour`, `rows[].platforms`, feed de pe platforme; `duel/finish` sare la rezultatul final. check 94/94, rehearse 26/26. Test de rezistență pe build-ul de producție: 30 de clienți + 10 ecrane, 570 de cereri, mediana 8 ms, 0 erori. Astra: `docs/BETA-ASTRA-R3.md`. Al doilea cont Pro: `docs/START-CONT-2-A.md`.
- **23:55 — Fișa operatorului:** `docs/RUNBOOK-BETA.md` (rețeaua pe hotspot, `start-beta.sh`, adresele pe dispozitive, fluxul live, ce faci dacă ceva nu merge). Pachetul lui Fable (`pentru-Fable-BETA-ora1.zip`) e refăcut și o include. Astra lucrează la R2 + upgrade de design; zip C la 02:15.
- **23:35 — UNIREA BETA 1 (Astra C-2307 + motorul A6):** interfața beta completă (`/beta`, `/beta/brand`, `/beta/artist/[id]`, `/beta/fan`, `/beta/duel`, `/beta/label`), unită; check 93/93 (+ aprobarea pe versiune), rehearse 26/26, verify-merge 17/17; build-ul de producție a trecut și merge prin IP-ul din rețea (`scripts/start-beta.sh`, portul 3254). Runda 2 pentru Astra: `docs/BETA-ASTRA-R2.md` (multi-brand, comanda următoare, panoul cu date reale, operatorul), zip C la 02:15.
- **23:45 — Beta multi-brand și roster:** `lib/brands.ts` (Coca-Cola implicit + Beach, Please!: „Spotul de pe scenă”, 20.000 €, 4 artiști în creștere din roster: Nicole Cherry, ROXEN, KILLA FONIC, Florian Rus după ritmul de azi). Campania își alege artiștii din rosterul real (`artistIds`), sezonul pe tot rosterul (`roster`), prețul și banii proporționali cu bugetul (A = +4%; 48/12/10/10/20%), `history`, `money.platform`. check 92/92, rehearse 26/26. Contractul și brief-ul Astrei sunt actualizate.
- **23:45 — Motorul beta A5:** `POST /api/beta/campaign/next` (câștigătorul semnează, banii revin: `orders`, `money.faimaGross` +10.000 € pe comandă, exemplu). Fluxul beta acoperă acum toată povestea demo-ului: intrare, idei, buget, condiții, ofertă, accepturi, aprobări, duel cu fani reali, câștigător, comanda următoare, sezon, proiecția banilor. check 89/89.
- **23:35 — Motorul beta A4:** planul B pentru operator (`POST /api/beta/auto {to}`: joined, ideas, campaign, sent, accepted, approved, duel), fani simulați DOAR pentru repetiții și video (`POST /api/beta/fan/simulate {count}`, etichetați „simulat”, numărați separat; `duel.fans` = doar fanii reali), proiecția banilor (`projection`, exemplu: 52 de campanii pe an = 520.000 € brut FAIMA). check 88/88.
- **23:20 — Motorul beta pentru panoul Global Records (A3):** `radar.roster` (toți cei 18 artiști monitorizați, cu miniaturi), `activity` (jurnalul: cine a făcut ce, când). check 85/85. Contractul `docs/BETA-API.md` e actualizat.
- **23:10 — Motorul beta întărit (A2):** filtrul de cuvinte pentru continuările fanilor (cuvinte întregi + rădăcini; trece „sugestie”, „future”), `POST /api/beta/fan/hide {at}` pentru operator, starea beta salvată în `.faima-beta.json` (rezistă la restart; exclusă din zip). check 84/84, rehearse 26/26.
- **22:55 — BETA pornit.** Planul: `docs/PLAN-BETA.md` (A = motorul și API-ul; Astra 6.3 = toată interfața beta în `app/beta/` și `components/beta/`; Fable de la 01:00 = prezentarea pentru finală, Q&A, testarea: `docs/BETA-FABLE.md`). **API-ul beta e GATA:** `lib/beta.ts`, `/api/beta/*` (contractul `docs/BETA-API.md`), QR (`qrcode`, adresa din rețea a laptopului), fanii reali decid duelul. check.sh are 10 teste beta (80/80), rehearse 26/26, verify-merge 17/17. Zip pentru Astra: `pentru-Astra-BETA-A1-2253.zip` (fără design; include package.json, deci `pnpm install`).
- **21:05 — PREJURIZAREA A TRECUT FOARTE BINE.** Evaluatorii (sinceri, au tăiat ideile multor echipe) au fost impresionați: „wow”, multe lucruri integrate, „exact un tool intern pe care Global Records îl caută”. Echipa începe **BETA**. Demo-ul prezentat = `faima-C-2105.zip` (Astra), unit pe A (verify-merge 17/17, tsc și eslint curate, check 70/70), copie în `~/Desktop/FAIMA-BACKUP/faima-C-2105-DEMO-PREZENTAT.zip` (versiunea de referință; nu se strică).
  - **Următorul pas (BETA, până mâine 13 dec, 10:00, stop cod):** tool intern pentru Global Records, construit pe același motor. Ordinea propusă: (1) zip A cu demo-ul prezentat pentru toată echipa; (2) din „După 20:00”: duelul legat de contribuțiile reale ale fanilor din `/fan`, Gemini live (cheie cu cotă), `/brand` și aplicația artistului ca ecrane reale (nu doar ghidate), materialele finale și video-ul; (3) Vercel doar când spune omul. Demo-ul prezentat rămâne neatins, ca rezervă.
  - **REPARAT (22:40):** testul picat era poza Irinei Rimes. Bucla Radarului păstra doar top 5, iar Irina ieșise din top. `scripts/build-radar.py` include acum mereu artiștii din demo (`ALWAYS`). Check 70/70, rehearse 26/26, verify-merge 17/17.
- **19:57 — Unit Astra C-1948 (designul nou; verify-merge 17/17, check 70/70, rehearse 26/26).** Omul: încă arată a website sau slideshow. Motorul: pasul 1 = Coca-Cola intră, pasul 2 = artiștii, pasul 4 = Coca-Cola își trece bugetul (type 50.000 €). Runda 2 pentru Astra: `docs/ASTRA-MASTER-DEMO.md` (trei zone, totul pe telefon, logo FAIMA vizibil, săgeata din mijloc, cuvintele maestre, Gala explicată, bătălia cu focus pe telefonul artistului, eticheta pe vizualurile AI). Pachetul: `pentru-Astra-MASTER-1956.zip`.
- **19:33 — EPILOGUL (omul): 16 pași.** După Gala, tot cu „Următorul”: 14 `bani-zilnic` (de unde vin banii în fiecare zi), 15 `sezonul` (365 de zile până la Gală), 16 `urmeaza` (pilot, fanii live, Italia/Spania, Club). Datele: `lib/epilogue.ts` → `epilogue` în API. check.sh și verify-merge.sh așteaptă 16 pași; check 70/70, rehearse 26/26. Brief-ul Astrei (`docs/ASTRA-FINAL.md`) are tot: mână liberă totală, ideile crazy, mișcarea textelor, avatarul Coca-Cola, epilogul, replicile prezentatorului.
- **19:25 — PACHETUL BUGATTI pentru Astra: `pentru-Astra-BUGATTI-1930.zip`** (lib, app/api, public/demo, docs, scripts; zero fișiere de design). Brief-ul unic: `docs/ASTRA-FINAL.md` (povestea în 13 pași, idei crazy pe fiecare pas, ce spune prezentatorul, ce există / ce lipsește / ce vine după 20:00, regulile, livrarea zip C la 19:40). **Următorul pas al lui A:** unește zip-ul C (`merge-from.sh <zip> C`), rulează verify-merge, check (13 pași), rehearse, parcurge `/app/demo` la 1440×900, face zip-ul final cu backup.
- **19:25 — ASTRA construiește demo-ul final (omul), cu mână liberă.** Brief complet: `docs/ASTRA-FINAL.md` (câștigă peste celelalte). Pachetul `pentru-Astra-FINAL-1923.zip` = lib, app/api, public/demo, docs, scripts (nu atinge designul ei). Zip C la 19:40; A unește (`merge-from.sh <zip> C` preia app/app/artist, app/app/demo, components/app, layout, page, globals.css), rulează verify-merge, check, rehearse și parcurge demo-ul.
- **19:20 — POVESTEA NOUĂ (omul): 13 pași.** 1 Artiștii intră în FAIMA (aplicațiile AI ale artiștilor, `label`), 2 Coca-Cola intră (`onboarding`), 3 **AI-ul îi dă zeci de idei** (`ideas`, nou: `brandApp.brief`, `brandApp.ideas` (24), `ideasSource`), 4 Coca-Cola lansează campania … 8 Alex Velea se înscrie … 13 Gala (02:30). check.sh și verify-merge.sh așteaptă 13 pași. Check 70/70, rehearse 26/26. Astra: `docs/ASTRA-POVESTEA-NOUA.md`, pachetul `pentru-Astra-motor-1918.zip` (nu atinge designul ei).
- **19:13 — Unit Fable B-1907:** doar `docs/prezentare/` (FAIMA.pdf, 8 slide-uri; FAIMA.html; VIDEO.md; build.sh) și scenele. UI-ul demo-ului e al Astrei (neatins). A a corectat taxa în prezentare și în video la **10.000 € brut din 50.000 €**, ca în demo (omul: „varianta cea mai rapidă”), și a refăcut PDF-ul (Anton, Figtree și Plex sunt încorporate). Fable NU mai trebuie să schimbe cifra.
- **18:45 — UNIT: Fable B-1831 (aplicația Coca-Cola, onboarding, duel, Gala, clasamentul sezonului) + Astra C-1841 (`ArtistPhone`, `/app/artist?demo=1`).** Nou la A: `artistApps` (aplicația AI a fiecărui artist: temă, font, titlu, abordarea provocării, card de share), `appFont()` în `lib/fonts.ts` (fonturi libere; TCCC Unity e privat, nu se folosește), logo-ul Coca-Cola în `public/demo/coca-cola-logo.svg` (Commons, domeniu public; acord de la organizatori), duelul pe scor FAIMA, resincronizarea după resetări externe, R mai rapid. Check 70/70, rehearse 26/26, verify-merge 16/17 (rămâne: Fable montează `ArtistPhone`). Omul: designul arată prea simplu; prompturi max power pentru Fable (direcția de artă și mișcarea, partea grea) și Astra (telefonul). Zip-uri: `pentru-Fable-1845.zip` (complet), `pentru-Astra-motor-1845.zip` (doar lib, app/api, public/demo, docs).
- **18:19 — PASUL 1 = „Coca-Cola intră în FAIMA”** (cererea omului): brandul mare se înscrie, e verificat și aprobat, iar AI-ul îi creează aplicația personalizată (`lib/brandApp.ts`, `brandApp` în `GET /api/demo/script`, generată la R). Fable face mișcarea (`brandView: "onboarding"`). **Gemini dă 429 (cota epuizată, ultimul apel reușit pe la 16:11)**, deci acum totul merge pe reguli, etichetat. Demo-ul nu depinde de AI. Check 70/70, rehearse 26/26. Zip-uri: `pentru-Fable-1819.zip`, `pentru-Astra-1819.zip`.
- **18:12 — ROLURILE (decise de om), detaliate în `docs/PLAN-DEMO-FINAL.md`, secțiunea 4:** ASTRA 6.3 (pe Codex) face partea creativă: aplicația artistului (`ArtistPhone` în `app/app/artist/Phone.tsx`, `/app/artist?demo=1`) cu toată mișcarea, plus video-ul de înscriere; zip C la 18:45 și 19:30. FABLE face STÂNGA (aplicația Coca-Cola personalizată), coregrafia și fixurile; zip B la 18:30 și 19:30. A face motorul, datele, textele, unirile și verificările.
- **18:1x — IDEEA E BLOCATĂ (lock-in făcut), challenge Brand Partnerships.** Textul exact e în `docs/PLAN-DEMO-FINAL.md`, secțiunea 0. Orice ecran, text sau material de înscriere trebuie să se încadreze în el.
- **18:05 — PLANUL DEMO-ULUI FINAL: `docs/PLAN-DEMO-FINAL.md` (are prioritate peste tot).** Ideea de lock-in (Gala FAIMA = scopul final; competiție anuală între artiști; bani zi de zi; toată lumea câștigă) e în secțiunea 0. Stânga = aplicația Coca-Cola personalizată (Fable), dreapta = aplicația creativă a artistului (Codex, `app/app/artist/Phone.tsx`, `ArtistPhone`), jos = textele.
  - **A, gata și verificat (17:45–18:05):** unit zip-ul `faima-B-1738` (Fable) și pus textele Astrei (pachetul 12) în `lib/demo.ts`, adaptate la 12 pași. Pasul 12 e acum `gala` (Gala FAIMA, `lib/ui/GalaFinal.tsx`). Pasul 9 are duelul live (`lib/ui/DuelRace.tsx`), montat cu 3 linii în `components/app/Demo.tsx`. Noi în API: `brandProfile` și `season` (clasamentul sezonului pe pași). „Înapoi” doar arată (problema 2 a Astrei, reparată). Fără replica artistului la `accepta` (cererea Astrei). `DEMO_LABEL` e eticheta Astrei.
  - **Verificat:** tsc, lint, check 70/70 (`bash scripts/check.sh 3123`; pe laptopul A portul e 3123), rehearse 26/26, toate rutele 200, `/app/demo` parcurs cap-coadă la 1440×900.
  - **Rămâne (Fable):** ascunderea lui „Refuz” în modul ghidat, contorul „Participare 4/4 · Campanie 0/4” la pasul 7, telefonul ascuns la pasul `banii`, profilul Coca-Cola personalizat, montarea `ArtistPhone`.
- **18:00: duelul e complet în motor:** `duel.feed` (cine a postat ce), `duel.frames` (clasamentul care se reordonează), `duel.overtakes`. Check 70/70. Ce rămâne după 20:00: secțiunea 7b din docs/START-CONT-NOU-A.txt.
- **17:29: CINE CE LUCREAZĂ ACUM (toți pe zip-urile 1724; nimeni nu primește alt zip până la 18:30)**
  - **Fable 5.2 (laptopul B):** `/app/demo` (ecranul împărțit: Coca-Cola în stânga, telefonul artistului Global în dreapta, bara de jos cu textele care intră și ies, „De ce FAIMA”, „Următorul”), redarea „ca un om” (`type`, apoi `press`, apoi `POST /api/demo/script`), linia ofertei spre cele 4 poze, ștampila „Accept” și finisajul pe `/app/brand`. Folderele: `app/app/` (fără `artist`, `label`, `fan`) și `components/app/`. Zip `B` la 18:30 și 19:30.
  - **Codex constructor:** doar `app/app/artist/`. Telefonul artistului la 375 px și `/app/artist?demo=1`, care urmărește `GET /api/demo/script` și arată artistul real (`cast[artistId]`: poza, numele), provocarea primită și „Accept” cu ștampila. Zip `C` la 18:30 și 19:30.
  - **Astra 6.3:** până la 18:00, `caption` și `why` pentru cei 11 pași (maximum 2 rânduri, totul sub 3:00); la 19:45 verifică versiunea unită și face 2 repetiții cronometrate; după 20:00, textul de înscriere (Art. 5.2). Ea a primit de la om: Coca-Cola e sponsor oficial.
  - **A (contul nou):** pune textele Astrei în `lib/demo.ts`, face endpointurile cerute, unește la 18:30 și 19:30, face unirea finală la 20:00.
  - **17:50, DUELUL (decis de om):** cei 4 artiști se bat între ei (player vs player) pe vizualizări și engagement. Câștigătorul semnează contractul următor. Pas nou „duelul” (12 pași), datele în `duel` din `GET /api/demo/script`. Fable, Codex și Astra au primit mesajul de la om.
  - **DEMO-UL FINAL (vechi, 11 pași; vezi duelul mai sus, sub 3:00, prezentatorul apasă doar „Următorul”):** 1. Cât valorează un «da»? · 2. Casa de discuri: artiștii Global reali, pozele oficiale, cifrele observate · 3. Coca-Cola aprobă postarea organică (50.000 €) · 4. Cere reclamă plătită: 52.000 €, aprobarea cade · 5. Înregistrarea B: 50.000 € · 6. **Coca-Cola scrie provocarea și o trimite**: linia spre Alex Velea, Zodier, Irina Rimes, AMI · 7. **Artiștii acceptă pe rând**, de pe telefon · 8. Patru «da», zero aprobări: campania se confirmă · 9. Unde merg banii · 10. **Banii intră și revin**: 10.000 € brut FAIMA, brandul comandă din nou · 11. Pilotul și fraza de final.
- **17:23 — PENTRU CONTUL NOU DE PE LAPTOPUL A, ÎNCEPE AICI.** Obiectivul suprem e `docs/END-GOAL-DEMO.md` (citește întâi „⚡ ACTUALIZARE 17:30”). Demo-ul `/app/demo`: în stânga Coca-Cola (`DEMO_BRAND` în `lib/demo.ts`, un singur loc, reversibil în „Nova”), în dreapta artiștii Global reali (Alex Velea, Zodier, Irina Rimes, AMI, pozele oficiale din Radar). Are 11 pași, cu „ca un om” (`type` și `press`). Pasul cheie: Coca-Cola scrie și trimite provocarea, artiștii acceptă pe rând. Motorul: `GET/POST /api/demo/script` (`steps`, `current`, `brand`, `cast`, `label`). Check: 69/69.
  - **Rolul tău (A):** pui textele Astrei în `lib/demo.ts`; faci endpointurile pe care le cer Fable și Codex; unești la 18:30 și 19:30 (`merge-from.sh <zip> B` pentru Fable, `<zip> C` pentru Codex); unirea finală la 20:00 (check, rehearse, rutele, `/app/demo` parcurs de mână pe 1440×900, zip-ul final). Un singur zip pe punct de sincronizare.
  - **Deschis:** (1) Coca-Cola: **confirmată de om la 17:40**, e sponsor oficial și organizatorii au cerut s-o integrăm. Rămâne `DEMO_BRAND = "Coca-Cola"`. (2) Distribuția rămâne Alex Velea, Zodier, Irina Rimes, AMI, exact ce au primit Fable, Codex și Astra (decizia omului). Albert NBN nu intră. (3) `/poveste` și `/operator` folosesc încă scenariul vechi (Vlad → Tudor) și rămân plasa de siguranță.
- **17:14: OBIECTIVUL SUPREM E `docs/END-GOAL-DEMO.md`.** Motorul demo-ului e gata: `GET/POST /api/demo/script` (13 pași, `caption`, `why`, `focus`, `brandView`, `artistId`, `action`; pasul curent pe server, sincron brand ↔ telefon). Verificat cap-coadă: campania confirmată v4, 50.000 €, Tudor în locul lui Vlad, 10.000 € brut FAIMA, Nova revine. Reparate și ultimele 3 probleme ale Astrei (contorul „3 din 4, așteptăm pe Tudor”, versiunea la răspuns, raportul cu contribuții locale). Check: 67.
- **16:55: reparate cele 3 probleme găsite de Astra la 16:50** (63 de check-uri, 3 noi): (1) fără ofertă trimisă artiștilor, campania nu se confirmă (blocaj „Oferta n-a plecat încă spre artiști”); (2) ordinea nu mai contează: ultimul pas (o aprobare SAU un accept) confirmă campania (`settle` în `lib/logic.ts`, `confirmedVersion`); (3) banii numără o lansare încheiată doar dacă a fost confirmată pe versiunea ei. **Pentru Fable:** dacă `/app/brand` aprobă înainte să trimită oferta, vede blocajul „Oferta n-a plecat încă”; ordinea poveștii (oferta → accepturi → aprobări) merge neschimbată (`pnpm rehearse` 26/26).
- **16:48: PLASA DE SIGURANȚĂ PENTRU 20:00 — `/poveste`.** Povestea Astrei „Cât valorează un «da»?” ca demo ghidat, pe tot ecranul, pe date live, cu kitul de mișcare: → face pasul următor în creier și îl animă (Radarul → Bursa cu Sonia și Tudor → aprobarea organică → plătit A, 52.000 € → B → oferta → Vlad refuză, Tudor intră → campania confirmată → banii se desfac → fanii → închiderea). ← înapoi, R de la capăt. Verificat cap-coadă pe 1440×900. Dacă `/app/brand` nu e gata la 20:00, **`/poveste` e demo-ul**.
- **16:44: partea A din aplicație e gata, pe kit.** `/app/label` (casa de discuri: curbele se desenează, banii se numără) și `/app/fan` (conținutul de azi, contribuția pe `/fan`, barele cu ștampila de deblocare, montajul, de ce revii). Doar conținut, fără antet propriu: intră în scheletul lui Fable. **`pnpm rehearse` parcurge acum exact povestea Astrei „Cât valorează un «da»?”: 26 din 26.** (AI-ul iese uneori 0/4 la teste repetate: limita Gemini pe minut, nu o defecțiune.)
- **16:40: KITUL DE MIȘCARE E GATA — `lib/ui/` (pentru Fable).** `import { Stamp, OfferFlight, CountUp, MoneySplit, VersionChip, DrawCurve, LiveBar, Tag, C } from "@/lib/ui"`. Previzualizare live, cu butoane care declanșează fiecare mișcare: **`/ui-kit`**. `OfferFlight` ia adevărul din `launch.invites` / `launch.team` și joacă pe rând (650 ms) ce se schimbă deodată: linia zboară, ștampila cade, refuzul tremură și se taie, înlocuitorul intră. `MoneySplit` desface totalul din `report.money`. Toate respectă „reduce motion”. Fable: le folosești în `/app/brand` sau faci mai bine.
- **16:37: OBIECTIVUL FINAL PENTRU TOȚI E `docs/END-GOAL-FINAL.md`** (aplicația, nivel Bugatti, la 21:00; ținta 20:00). Regula 1: juriul judecă ce vede cu ochii. Are specificația de mișcare și criteriile de design. Înlocuiește documentele END-GOAL mai vechi acolo unde se contrazic.
- **15:05: proiectul s-a mutat permanent în `~/Desktop/FAIMA-HACKSTAGE/`.** Al doilea cont Pro de pe laptopul A lucrează doar acolo. Procesele de fundal se pornesc cu `bash scripts/start-laptop-a.sh`.
- **Predare (14:30):** pachetul FAIMA-07-START-BUILD conține tot. Agentul care îl primește își ia rolul din mesajul de start din `START-AICI.txt` și continuă de aici. Utilizatorul spune cui pasează.
- **13:50: v6 Astra a fost verificat și NU e bază** (scoate fanii și datele reale). Rămânem pe **v5.1** = v5 plus 3 piese din v6 (vezi capul fișierului `docs/CONCEPT.md`). **Construcția a pornit.**
- **12 dec, 13:20: Master v5 e varianta finală și singura validă** (`docs/CONCEPT.md`, `docs/FAIMA-Master.html`). Motorul e acum **Releul** între comunități (România ↔ Italia, două bare cu prag), fără scorul 60/40 și fără prețuri pe artiști. Bursa are stări, AI-ul reface propunerea când se schimbă o condiție, Radarul arată ritmul observat real. Tot ce e mai jos despre variantele vechi e depășit.
- **12 dec, 13:00: Master v3 e varianta finală** (`docs/FAIMA-Master.html`, rezumat în capul fișierului `docs/CONCEPT.md`). Bursa e fără prețuri pe oameni, lansările au partener local (demo România și Italia), există o recompensă comună, cifrele sunt etichetate, scenele grupului apar ca propunere, iar AI-ul adaptează brief-urile.
- 12 dec, 12:30. Conceptul e final (`docs/CONCEPT.md`, `docs/FAIMA-Master.html`): **FAIMA, aplicația internă din care brandurile lansează pe internet prin artiști.** Brandurile aduc provocările, artiștii se bat, Radarul FAIMA își dă seama de tot, iar sezonul se încheie cu Gala. Variantele vechi (TV, creatori noi, NPC) au fost renunțate. **Ideea e înghețată** după ultimul brainstorm (ecosistemul: trei straturi, trei roți, Coeficientul FAIMA). Pe scenă intră doar trei piese: Ușa, Motorul, Creierul.
- Scriptul YouTube rulează pe laptopul A din 11:11 și salvează la fiecare 10 minute.
- Colegul (laptopul B) are usage de la ora 15:00. Până atunci, laptopul A face scheletul. După 15:00, B preia ecranele de scenă și finisajul.
- Scheletul aplicației **nu e încă gata**. Laptopul A îl face acum (A1). Până îl primește, laptopul B poate citi documentele și pregăti designul pentru B1.

## Laptopul A
****Ultima actualizare: 12 dec, 16:30 după ceasul laptopului (Opus 5.5, al doilea cont Pro).**

**Gata și testat (curl plus browser):**
- **Contractul:** `lib/types.ts`. **Reguli:** `lib/logic.ts` (echipa, bugetul, versiunile, aprobările, releul). **Seed fictiv:** `lib/seed.ts`. **Store în memorie:** `lib/store.ts`. **AI cu rezervă:** `lib/ai.ts`. **Hook pentru ecrane:** `lib/useFaimaState.ts`.
- **API:**
  - `GET /api/state`, `POST /api/reset`;
  - `POST /api/launches/nova-1/team` cu `{exclude, usage, track}`;
  - `POST /api/launches/nova-1/approve` cu `{who}`;
  - `POST /api/launches/nova-1/pitches`, `.../pitches/[pid]`;
  - `POST /api/launches/nova-1/contributions`, `POST /api/demo/boost`.
- **Pagini funcționale (simple):** `/brand` (consola: echipa, condițiile, bugetul, aprobările, pitch-urile, releul, Radarul) și `/artist` (telefonul).
- **Radarul real:** `pnpm radar` (pe laptopul A) refăcă `data/radar.real.json` din tracker. Fișierul e în zip, deci laptopul B îl are.
- **Acceptarea din v6, verificată:**
  - utilizare plătită cu varianta A: 52.000 €, blocat; varianta fezabilă e B;
  - varianta B: 50.000 €, OK;
  - Elia scos: vine Marco, 51.000 €, nicio variantă fezabilă;
  - Elia și Marco scoși: „Lipsește partenerul din Italia”;
  - orice schimbare după aprobare: versiune nouă, aprobări golite;
  - link greșit: contribuție respinsă;
  - 10 și 10 contribuții: finalul comun se deblochează.

**Nou, 14:30: `/stage/bridge` („Podul de azi”), versiunea 0, funcțional.** Arată România ↔ Italia, releul live, „Ziua X din 365”, Radarul real și ce urmează în sezon. Taste: 1 = +3 RO→IT, 2 = +3 IT→RO, R = resetare. **Laptopul B îl preia și îl finisează** (e în `app/stage/`, folderul lui). Motivul: evaluatorii au auzit deja „pod România ↔ internațional, engagement zilnic 365 de zile, NIBIRU 74 de zile” și au zis „super”. Ecranul ăsta trebuie să arate exact asta.

**Nou, 14:45:**
- `POST /api/launches/[id]/finish`: Radarul propune continuarea din rezultatele releului, iar Bursa o primește ca „propunere”.
- `POST /api/offers/[oid]`: oferta trece la starea următoare (cerere → propunere → confirmată, fără sărituri).
- Consola `/brand` are secțiunea Bursa.
- Sunt gata `README.md` și `docs/AI-DISCLOSURE.md` (pentru trimitere).
- **Pentru B:** ecranul `/stage/bursa` citește `state.offers` (vezi `lib/types.ts`, Offer).

- Pe laptopul A rulează în fundal: tracker-ul (la 10 minute) și o buclă care reface `data/radar.real.json` și copiază datele pe `~/Desktop/FAIMA-BACKUP/` (tot la 10 minute). Radarul din zip-uri e mereu proaspăt.

**Nou, 15:00: AI-ul live merge.**
- Cheia Gemini e în `.env.local` pe laptopul A (nu intră în zip).
- Modelul e `gemini-3.5-flash-lite` (≈1 s), configurabil cu `GEMINI_MODEL`. Modelele 2.x nu mai sunt disponibile.
- Testat: reclamă plătită cu varianta A dă explicația AI „52.000 € depășește plafonul, treceți pe varianta B, aprobările din nou”. Fără cheie sau internet, explicația vine din reguli.
- **Pe laptopul de demo (B)**, omul pune aceeași cheie în `.env.local` (vezi `.env.local.example`).

**Nou, 15:15:**
- **Sezonul de 365 de zile e acum date în API:** `state.season` = { day, total: 365, today, upcoming[], anchors[] } (vezi `lib/season.ts`, `lib/types.ts`). Ancorele sunt „Beach, Please! 5 zile pe an · NIBIRU 74 de zile · FAIMA în fiecare zi · Gala în decembrie (propunere)”.
- **Pentru B:** în `/stage/bridge`, înlocuiește `seasonDay()` și lista `UPCOMING`, scrise direct în pagină, cu `state.season`.
- Proiectul rulează din `~/Desktop/FAIMA-HACKSTAGE/faima`. Serviciile de fundal se pornesc cu `bash scripts/start-laptop-a.sh`. AI-ul live e verificat în locația nouă.

**Nou, 15:30:**
- **`pnpm check`** (sau `bash scripts/check.sh 3123`) verifică cele 14 scenarii ale demo-ului și resetează la final. Toate trec. **Rulează-l înainte de fiecare repetiție.**
- **`/operator`** e telecomanda demo-ului: butoanele 0–9 în ordinea prezentării (resetare, talent scos, reclamă plătită, varianta B, aprobări, contribuții, încheiere, confirmare). Se deschide pe telefonul colegului care operează, iar ecranul mare se actualizează singur.
- **Pentru B:** ecranele de scenă nu au nevoie de butoane. Le controlează `/operator`. Ajung tastele de rezervă (1, 2, R).

**Nou, 16:30: ȘEDINȚA DE URGENȚĂ, aplicația întreagă pentru demo la 20:00 → `docs/END-GOAL-APP-UI.md` (obiectivele finale pentru A, Fable, Astra, protocolul de unire).**
- **Reparat după verificarea Astrei** (59 de scenarii acum, 4 noi): (1) campania așteaptă acceptul artiștilor (`recompute`: „Așteaptă acceptul artiștilor: X din N”); (2) cine refuză nu revine la o schimbare de condiții (`changeTerms` exclude mereu refuzurile); (3) confirmarea din Bursă păstrează echipa văzută (echipa se propune doar la „propunere”; un talent nou din Club adaugă doar etapa 2); (4) aprobarea cu `version` vechi → 409.
- AI-DISCLOSURE: Art. 5.2; spune corect că insight-ul Radarului poate trimite metadate publice (artist, titlu, vizualizări). Piața: 121 M € (MOCAPP și HypeAuditor); 32,6 mld $ scos (și de pe `/despre`).
- `merge-from.sh`: `app/app/` e al lui B (fără `label/`, `fan/`, ale lui A), plus `components/app/`.

**Nou, 16:16: banii (scopul), după FAIMA-Master.**
- `lib/money.ts`, `GET /api/money`: unde merg banii fiecărei lansări (talente prin contracte, titularul drepturilor, premiul, comunitățile, producția, taxa FAIMA), totaluri doar din lansările confirmate cu buget stabilit (cele „de stabilit în negociere” separat), fanii plătesc 0, `returningBrands` (abonamentul la Club se propune când brandul revine), `rules` (frazele din Master).
- `report.money` (opțional): „Unde merg banii” cu etichete „exemplu”. Eveniment nou: `brand_revine`.
- **Radarul propune acum lansarea următoare a brandului în România** („Nova, lansarea următoare în România: Mara și Vlad, temă nouă”), motivată din releu; podul rămâne pentru după. „De mâine” pornește orice ofertă în etapa 1, în România.
- `pnpm check`: **54 de scenarii**.

**Nou, 16:08: înapoi la planul inițial, pentru juriu (decizia utilizatorului, BRAIN.md).** Focus: branduri, artiști români, casele de discuri (Global Records). Internaționalul e pentru după: nu mai construim nimic internațional. Taskurile lui B rescrise în `docs/PENTRU-B.md` („Taskurile tale acum”): oferta brand → artiști animată, Radarul pentru casa de discuri, motivul echipei în Bursă, rezultatul pentru brand. „De mâine” rămâne în API, pentru întrebări.

**Nou, 16:06 după ceasul laptopului A: creierul complet pentru România (decizia utilizatorului: produsul funcțional e pentru România, globalul doar îl prezentăm).**
- **Decizii noi în BRAIN.md:** drumul unei lansări e România → internațional → pod; produsul funcțional e pentru România.
- **„De mâine”:** `POST /api/demo/next-day` (`lib/nextday.ts`): ziua trece (`state.dayOffset`), prima ofertă confirmată devine lansarea zilei (`state.activeLaunchId`, `stage: 1`, piața RO, aprobările date la confirmare, brief-uri AI de etapa 1 din `writeStageOneBrief`). Nova (`launches[0]`, `stage: 3`) devine `incheiata`. Calendarul de exemplu e rescris pe etape.
- **Talentul alege:** `lib/invites.ts`, `POST .../invite`, `POST .../respond`. Refuzul reface echipa (lista de excluși explicită) cu explicația AI; înlocuitorul primește oferta; `teamAccepted`.
- **Jurnalul de evenimente:** `lib/events.ts` + `GET /api/events?since=`. Detectat central în `saveLaunch` / `touch` (diferența dinainte–după), deci orice rută nouă e acoperită. Se golește la resetare (`epoch` nou, id-urile cresc).
- **Memoria colaborărilor:** `lib/memory.ts`, `GET /api/memory`. Pornește cu 3 lansări istorice simulate; fiecare lansare încheiată intră în memorie (`memorie_noua`). Bursa alege perechea românească care a mers cel mai bine (`bestRomanianTeam`), cu motivul în `offer.hypothesis`.
- **Montajul final:** `lib/montage.ts`, `launch.montage` (max. 6, fanii reali întâi, echilibrat pe direcții), la deblocare sau la încheierea unei lansări de etapa 1.
- **Fanul:** `lib/fans.ts`, `GET /api/fans[?name=]`: seria de zile (`contribution.day`), finalurile construite, montajul în care a intrat, ce poate continua azi, `why` (din Master). Topul e „fanii care au construit cele mai multe finaluri” (Gala), nu un clasament general (Master: nu construim încă un clasament general).
- **Arbitrul** folosește acum brandul și etapa lansării respective (nu mai e Nova scris fix).
- **Docs:** `docs/PENTRU-ASTRA.md` (ce poate spune pitch-ul, verificat; cele 3 momente), `docs/PENTRU-B.md` (secțiunea „Nou pentru scenă”).
- `pnpm check`: **50 de scenarii**. `pnpm rehearse`: 29 de pași.

**Nou, 15:45 după ceasul laptopului A: `/app` (aplicația unică) și unirea zip-ului B.**
- **`/app`**: tot ecosistemul într-un link. Rolul (Brand, Talent, Fan, Echipa FAIMA) alege acțiunile; cele 4 straturi (Ușa, Releul, Creierul, Scenele) sunt file jos, toate live. Ecranele dedicate au legătura „Tot ecosistemul, în aplicația FAIMA”; `/despre` arată adresa `/app`.
- **Agentul următor pornește din `docs/END-GOAL-APP.md`** (obiectivul final, criteriile la 4/4, taskurile în ordine cu testul de acceptare).
- Zip-ul B-1542 e unit (vezi secțiunea B). `merge-from.sh` folosește scriptul din zip doar pentru zip-uri A.

**Nou, 15:37 după ceasul laptopului A: starea finală A înainte de sincronizarea 1.**
- **Pentru B: citește `docs/PENTRU-B.md`** (ce endpoint pe ce ecran de scenă, regulile noi ale Bursei, ritualul de dinainte de demo). **Rulează `merge-from.sh <zip A> A` de două ori**: prima rulare aduce scriptul nou. Testat pe o copie: aduce `app/fan`, `app/club`, `app/despre`, nu atinge `lib/mock.ts` și `app/stage/`.
- **Reparat un bug vechi din demo:** `POST .../team {exclude: []}` („Echipa inițială”, pasul 2 din `/operator`) o lăsa pe Marco în echipă (51.000 €, peste plafon). Acum lista de excluși trimisă explicit alege echipa de la zero; fără listă, echipa curentă rămâne (`lib/logic.ts`, `proposeTeam(..., fresh)`).
- **Rezerva arbitrului** (fără AI) respinge și crypto, bani, câștig, giveaway, „link în bio”, telefon / WhatsApp (și în italiană).
- **`pnpm rehearse`** (`scripts/rehearse.py [port]`): parcurge demo-ul real cu AI-ul pornit, măsoară fiecare pas, spune AI sau rezervă, și la final pregătește din nou demo-ul. Ultima rulare: **24 din 24**. `pnpm check`: **38 din 38**.
- **„★ Pregătește demo-ul”** trimite cererile pe rând, cu pauză, și reîncearcă ce iese pe șablon. Gemini e instabil acum (timeout, 429): dacă nu iese 4/4, apasă încă o dată.
- Telefoanele (`/artist`, `/fan`, `/club`, `/fan/intra`) au stilul FAIMA, ca `/despre`. Fonturile comune: `lib/fonts.ts`.
- **Urmează pentru A:** la sosirea zip-ului B, `bash scripts/merge-from.sh <zip B> B`, integrarea secțiunii B din `.predari/`, apoi `pnpm check` și `pnpm rehearse`.

**Nou, 15:29 după ceasul laptopului A: `/despre` redesenat (cerut de utilizator: „mai frumos”, rapid).**
- Elementul central e **podul**: „România” (roșu) în stânga, „Italia” (auriu) în dreapta, cele două bare live ca arcade, „Finalul comun” la mijloc. Fără carduri, fără numerotări: cele 4 straturi (Ușa, Releul, Radarul, Sezonul) sunt un rând de text cu câte o cifră live etichetată. Fonturi Anton + Figtree (ca în FAIMA-Master). Verificat pe 1920×1080 și 1440×900.

**Nou, 15:26 după ceasul laptopului A: Bursa din Club, cronometrul, curbele Radarului, README.**
- **Bursa ↔ Club:** când o cerere (fără lansare de origine) trece în „propunere”, echipa se compune din 2 talente românești libere (nu din Nova) plus talentele din Club din țara-țintă (`lib/club.ts` → `clubTeam`). **Fără partener local, „confirmată” e refuzată** cu „Lipsește partenerul din Spania. Talentele intră pe /club.” (aceeași regulă ca la Nova). Un talent nou intrat în Club completează singur propunerile deschise. În `/brand`, Bursa arată echipa și motivul refuzului.
- **În `/operator` sunt 3 butoane pentru asta:** „Bursa: cererea Spania trece în propunere”, „Ușa: un talent din Spania intră în Club”, „Bursa: confirmă cererea Spania → Ziua 2 în sezon”.
- **Momentul de demo propus:** „Cererea Spania e blocată: lipsește partenerul” → cineva din public intră pe `/club` ca talent din Spania → echipa se completează pe ecran → confirmare → apare ca Ziua 2 în sezon.
- **Cronometrul** în `/operator`: Start/Stop, 4:00, culoarea se schimbă la 3:30 și 4:00, momentul curent din scenariul CONCEPT și următorul, ultimele 10 repetiții (pe telefonul operatorului).
- **Radarul:** `entries[].series = [{t, v}]` (vizualizările la fiecare citire, observat), din `scripts/build-radar.py` (bucla de 10 minute îl folosește automat). `lib/Sparkline.tsx` desenează curba; e pe `/despre` și în tabelul din `/brand`. **Pentru B: curbele pe `/stage/radar`.**
- **README** rescris pentru trimitere (toate ecranele, AI-ul, pornirea, structura). `.env.local.example` creat. `docs/AI-DISCLOSURE.md` listează toate cele 6 folosiri ale Gemini.
- `pnpm check`: **37 de scenarii**.

**Nou, 15:21 după ceasul laptopului A: Ușa (Clubul) e funcțională. Acum toate cele 4 straturi merg live.**
- **`/club`** (telefon): „Sunt talent / Sunt brand”, pseudonim, țara (RO, IT, ES, MD, DE), rolul sau ce vinde, o propoziție. Răspunsul: locul în ecosistem (determinist, `lib/club.ts` → `fitFor`) și explicația scrisă de AI (în italiană pentru Italia), cu rezervă pe reguli.
- Locurile: IT → rezervă de partener în releul Nova; ES → cererea România ↔ Spania din Bursă; MD → Ziua 5; DE → Ziua 14; RO → releul (artistul deschide, ceilalți duc materialul spre comunitate).
- **Un brand care intră creează o cerere în Bursă** (`cerere-club-N`, `cost: 0` = „bugetul se stabilește în negociere”). Confirmată, apare în sezon ca „România ↔ Spania, Sola (brand de ochelari de soare, fictiv)”. Bucla completă: Ușa → Bursa → Sezonul.
- `lib/types.ts` (compatibil): `ClubMember`, `ClubCountry`, `FaimaState.club?`. Clubul se salvează pe disc, alături de lansări și oferte.
- Afișat în `/despre` (cardul Ușa: câți au intrat, ultimul, adresa `/club`), `/brand` (secțiunea Clubul), `/operator` (pas nou: „Ușa: un brand intră în Club → cerere nouă în Bursă”).
- **Pentru B:** `/stage/intro` sau `/stage/loop` pot citi `state.club` („N au intrat azi în Club”). **Atenție la `offer.cost === 0`** pe ecranul Bursei: afișează „de stabilit”, nu „0 €”.
- `pnpm check`: **34 de scenarii**.

**Nou, 15:18 după ceasul laptopului A: `/despre`, ecranul „Ce e FAIMA” (cerut de utilizator: mereu deschis).**
- **Ține-l deschis permanent pe un laptop, pe tot ecranul (Cmd+Ctrl+F în browser).** Cine trece pe lângă noi înțelege în 10 secunde: „Un brief. Mai multe lumi. Un final construit împreună.”, fraza ecosistemului, cele 4 straturi (Ușa, Motorul, Creierul, Scenele) cu cifre live etichetate (barele releului, Radarul real, AI-ul, ziua din 365), bucla „brief → … → Bursa: ziua următoare ↺”, adresa pentru telefon (din `/api/fan-link`), fluxul live și fraza de final cu Beach, Please! / NIBIRU.
- Verificat pe 1920×1080 și 1440×900: încape pe un ecran, fără scroll. Font Anton (next/font; fără internet cade pe fontul sistemului).
- `app/despre/` e folder nou al laptopului A. `/operator` are linkuri spre `/despre`, `/fan/intra`, `/brand`.
- **Pentru B / Astra:** e și un bun „slide 0” înainte de demo și fundal pentru evaluatorii care trec noaptea.

**Nou, 15:14 după ceasul laptopului A: „★ Pregătește demo-ul”.**
- `POST /api/demo/prepare`: resetare, apoi brief-urile celor 4 talente și insight-ul Radarului scrise dinainte (~5 s). Pe scenă apar instant, etichetate „AI live”. Ce nu reușește AI-ul rămâne pe rezervă, etichetat. Primul buton din `/operator`.
- **Ritualul înainte de fiecare repetiție / când vine juriul:** `/operator` → bara de stare verde → „★ Pregătește demo-ul”. (Nu rula `pnpm check` imediat înainte: îl resetează și golește brief-urile.)
- Gemini dă acum și 429 (prea multe cereri pe minut), nu doar 503. Siguranța din `gemini()` acoperă ambele.

**Nou, 15:13 după ceasul laptopului A: demo-ul rezistent și bucla ecosistemului.**
- **AI robust (`lib/ai.ts`):** toate apelurile trec prin `gemini()`: timeout 6 s, o reîncercare la 503/429, iar după 2 eșecuri la rând AI-ul stă 60 s pe pauză și totul merge instant pe reguli (etichetate). `FAIMA_AI=off` în `.env.local` pornește direct fără AI.
- **Comutatorul:** `GET/POST /api/demo/ai {mode: "auto"|"off"}`. În `/operator`: „Oprește AI-ul (fără internet)”. **Dacă pică Wi-Fi-ul în sală, apasă-l: brief-ul, arbitrul și explicațiile răspund în 10 ms, pe reguli.**
- **`GET /api/health`:** AI (verde / galben / gri), Radarul real (minute de la ultima citire), tracker-ul (doar pe A), demo-ul. `/operator` arată bara de stare la 5 s.
- **Starea pe disc:** lansările și ofertele se salvează în `.faima-state.json` la fiecare schimbare și se încarcă la pornire. Fișierul e în `.gitignore` și exclus din `pnpm zip`. `POST /api/demo/reload` simulează o repornire (îl folosește `pnpm check`). Resetarea golește și fișierul.
- **Bucla ecosistemului:** o ofertă confirmată în Bursă intră în `state.season.upcoming` din ziua următoare, cu nota „confirmată în Bursă” (cererea Spania devine „România ↔ Spania, brand de băuturi (fictiv)”). `/brand` are secțiunea Sezonul. **Pentru B (`/stage/loop`, `/stage/gala`):** releu → Radarul propune → Bursa confirmă → apare ca Ziua 2 în sezon → Gala în decembrie.
- `pnpm check`: **29 de scenarii**, toate trec.

**Nou, 15:08 după ceasul laptopului A: fluxul live și ideea de pitch de la AI.**
- **`GET /api/feed?limit=12`** → `{provenance: "simulat", items: [{at, kind, flag, text}]}`, cele mai noi primele: contribuții (acceptate / respinse, cu verdictul AI), pitch-uri, brief-uri. **Pentru B: bandă de jos pe `/stage/relay` sau `/stage/bridge`** (polling la 1–2 s), ex. „🇷🇴→🇮🇹 fan-it-2211 a continuat materialul lui Mara (verificat de AI)”.
- **`POST /api/launches/[id]/pitch-idea {talentId}`** → `{text, source, lang}`. Nu se salvează. Pe `/artist`, butonul „✨ Idee de la AI” pune ideea în câmp, cu nota „Sugestie AI: schimb-o cum vrei, apoi trimite.” Rezervă: șablon „exemplu pregătit”.
- `pnpm check`: **25 de scenarii**, toate trec.

**Nou, 15:06 după ceasul laptopului A: insight-ul AI pe Radar și podul văzut de talent.**
- **`GET /api/radar/insight`** → `{text, source: "ai"|"reguli", provenance: "observat", basedOn, limit}`. Gemini formulează 2 propoziții pe `radar.real.json` (cine are cel mai rapid ritm, câte videoclipuri oficiale față de alt format; numărătorile le calculăm noi). Se reface doar la o citire nouă a Radarului. Afișat în `/brand`, la Radar. **Pentru B: pune-l pe `/stage/radar`**, sub tabel (date reale + AI live pe același ecran).
- **`/artist`:** caseta „🇷🇴 → 🇮🇹 N fani din Italia ți-au continuat materialul”, cu ultimele două descrieri. Pentru Elia/Marco e în italiană și cu săgeata inversă.
- `pnpm check`: **23 de scenarii**, toate trec.

**Nou, 15:04 după ceasul laptopului A: arbitrul AI, raportul, telecomanda.**
- **Arbitrul (`lib/arbiter.ts`):** `POST .../contributions` primește acum și `note` (ce a făcut fanul în clip) și `lang` ("ro" | "it"). Cu `note`, Gemini decide dacă e pe temă (îngăduitor; respinge spam, bani, pariuri, deepfake, fără legătură). Descrierea e tratată ca date (testat cu „ignore previous instructions”: respinsă). Fără cheie / la eroare: reguli (minimum 10 caractere, fără cuvinte de bani). Linkul și „un cont, o contribuție” rămân în `lib/logic.ts`. Fără `note`, comportamentul e cel vechi (butoanele de demo nu cheamă AI-ul).
- **`/fan`** cere acum și o propoziție despre clip; „exemplu de test” completează linkul și propoziția. Telefonul arată „verificat de AI” și motivul scris de AI, în limba fanului.
- **`lib/types.ts` (comun), compatibil:** `Contribution.note?`, `Contribution.judge?` (`{source, ok, reasonRo}`), tipurile `ReportMetric`, `LaunchReport`.
- **Raportul: `GET /api/launches/[id]/report`** → `LaunchReport`: secțiunile `relay`, `quality`, `budget`, `radar`, fiecare cifră cu `provenance` (observat / estimat / simulat / exemplu), `source`, `definition`; plus `next` (propunerea Radarului, ipoteză) și `highlights` (ultimele 3 contribuții încrucișate cu descriere). **Pentru B: asta e sursa pentru `/stage/result`** (fetch la schimbarea `state.updatedAt`, ca în `/brand`).
- `/brand`: lista ultimelor contribuții (cu verdictul arbitrului) în secțiunea Releul și secțiunea „Raportul lansării”, cu toate cifrele etichetate.
- **`/operator`:** pașii sunt numerotați automat. Noi: „AI: brief-urile echipei”, „Fan din Italia… (arbitru AI)”, „Fan din România… (arbitru AI)”, „Clip în afara temei: arbitrul AI îl respinge”. Sub butoane apare verdictul.
- `lib/ai.ts`: `gemini()` e exportat și reîncearcă o dată la 503/429 (Gemini dă des 503 acum).
- `docs/AI-DISCLOSURE.md` declară cele trei folosiri ale Gemini în produs.
- `pnpm check`: **22 de scenarii**, toate trec.

**Nou, 14:55 după ceasul laptopului A: telefonul fanului (Actul 2, schimbul).**
- **`/fan`** (telefon, temă întunecată): fanul alege 🇷🇴 sau 🇮🇹 (telefonul trece pe italiană), primește un pseudonim (`fan-it-1234`, fără nume reale), alege ce continuă: materialul partenerului din cealaltă țară (umple bara) sau varianta echipei lui (nu umple bara). Lipește linkul sau apasă „link de test” (simulat). Vede imediat dacă a fost acceptat și barele live, cu bifa pe bara lui.
- Direcțiile: fanul din Italia care continuă materialul Marei → **RO→IT**; fanul din România care continuă materialul Eliei → **IT→RO**. O contribuție acceptată pe cont, pe campanie (pseudonimul ține locul contului).
- **`/fan/intra`** (proiector 1920×1080): adresa de rețea a laptopului, mare (ex. `172.20.10.3:3123/fan`), plus barele live. Pentru juriu, ca să intre de pe telefon fără să tasteze mult.
- **`GET /api/fan-link`** → `{urls, local}`: IP-ul din rețeaua locală (en0 întâi) și portul serverului. Pe laptopul B iese automat portul 3000.
- `/brand` are linkuri spre `/fan` și `/fan/intra`, în secțiunea Releul.
- **Fără QR:** instalarea librăriei `qrcode` a fost refuzată. Adresa scrisă mare ține locul codului.
- `pnpm check` are acum **19 scenarii**, toate trec.
- **Pentru B:** pe ecranul releului se poate arăta adresa din `/api/fan-link`, ca publicul să intre direct de pe scenă.
- **Pentru demo:** telefoanele trebuie să fie în aceeași rețea cu laptopul B (hotspot). Dacă macOS cere voie pentru conexiuni la `node`, apasă Allow.

**Nou, 14:51 după ceasul laptopului A (al doilea cont Pro): brief-ul adaptat de AI, în limba partenerului.**
- `POST /api/launches/[id]/brief {talentId, refresh?}` → `{brief, launch}`. Italiană pentru talentele din Italia (Elia, Marco), română pentru ceilalți. Se scrie o dată pe versiunea ofertei; o versiune nouă cere brief nou.
- AI-ul (Gemini, `writeBrief` în `lib/ai.ts`) primește doar faptele lansării; pentru italieni, faptele sunt date direct în italiană. Spune exact ce face fiecare rol în releu (doar artistul român deschide). Fără bani sau onorarii.
- Verificare: dacă brief-ul italian conține română, se reîncearcă (de maximum 3 ori). 503/429 se reîncearcă; după un timeout nu. Altfel: șablon fix, etichetat „exemplu pregătit”. În `faima-dev.log` apar `[brief] ... șablon (motiv)` și `[gemini] HTTP ...`.
- **`lib/types.ts` (comun), schimbare compatibilă:** tipul nou `TalentBrief` și câmpul opțional `Launch.briefs?: Record<talentId, TalentBrief>`. Nu strică nimic din ecranele lui B.
- `/artist`: brief-ul apare singur când alegi talentul; pentru Elia și Marco telefonul e în italiană, cu rezumatul în română dedesubt (pentru juriu).
- `/brand`: secțiunea „Brief-urile echipei, în limba fiecăruia”, cu butonul „Scrie brief-urile pentru versiunea X”. Brief-urile vechi apar marcate „trebuie refăcut”.
- Reparat: caseta cu explicația echipei din `/brand` era ilizibilă pe tema întunecată (text deschis pe fundal deschis).
- `pnpm check` are acum **16 scenarii** (plus brief-ul italian și cel român). Toate trec.
- **Pentru B (opțional):** pe ecranul releului se poate arăta brief-ul italian al Eliei lângă cel român al Marei, din `launch.briefs`. Arată podul și AI-ul live într-o singură imagine.

**Urmează (A), pentru următorul agent de pe laptopul A (al doilea cont Pro):**
1. **Primul lucru:** `bash scripts/start-laptop-a.sh` (dacă nu rulează deja), apoi `bash scripts/check.sh 3123`. Trebuie să iasă 14 din 14.
2. ~~**[recomandat, ~30 min] Brief-ul adaptat de AI în limba partenerului:**~~ **Gata (A12, 14:51).** `POST /api/launches/[id]/brief {talentId}`. AI-ul (Gemini, `lib/ai.ts`) scrie brief-ul în italiană pentru Elia și în română pentru ceilalți, adaptat stilului fiecăruia, doar pe faptele lansării. Rezervă: un șablon fix, etichetat „exemplu pregătit”. Brief-ul apare pe `/artist`, când e ales talentul italian, și în `/brand`. Întărește podul și AI-ul live.
3. **~17:00, sincronizarea cu B:** când utilizatorul aduce zip-ul B, `bash scripts/merge-from.sh <zip> B`, apoi `bash scripts/check.sh 3123`. Pe urmă `pnpm zip A`, iar zip-ul A pleacă la B.
4. **Dimineața, înainte de trimitere (nu acum, decizia utilizatorului: întâi construim):** publicarea pe Vercel, pentru linkul de trimitere. Utilizatorul trebuie să se logheze în Vercel CLI. State-ul e în memorie, deci pe Vercel demo-ul se poate reseta. Notează asta în README.
5. După fiecare task: PLAN.md, HANDOFF.md și `pnpm zip A`, cu o copie în `~/Desktop/FAIMA-BACKUP/`.

**Starea contului de pe laptopul A, 15:30:** contul Pro 1 are 80% din limita de 5 ore consumată (reset la 17:40), iar contextul conversației e aproape plin. **Construcția continuă pe al doilea cont Pro.**

## Laptopul B
**Ultima actualizare: 12 dec, ~17:00 (Fable 5.2).** Proiectul stă în `~/Desktop/FAIMA-HACKSTAGE/faima` și pe laptopul B. `pnpm dev` rulează pe portul 3000. **Rolul nou (BRAIN.md, 16:40): aplicația `/app`. Scena are 11 ecrane și primește doar reparații.**

**Nou la 17:00: aplicația `/app` merge cap-coadă pentru Brand și Artist.**
- Zip-urile „pentru-Fable” 16:37 și 16:41 sunt unite. **`pnpm check`: 59 din 59. `tsc` și `pnpm lint` curate pe tot proiectul.** Verificat în browser pe **1440×900** și **375×812**: fără erori în consolă, fără derulare orizontală.
- **Scheletul (`app/app/layout.tsx`, `components/app/AppShell.tsx`):** antetul FAIMA, „Ziua X din 365”, navigarea pe roluri (Brand, Artist, Casa de discuri, Fan). Pagina lui A, `/app/label`, apare în el fără schimbări. **`/app/fan` nu există încă pe B (404): linkul din navigare așteaptă zip-ul lui A.**
- **`/app`:** „Cât valorează un «da»?”, povestea într-o frază și cele patru roluri.
- **`/app/brand`, cinci pași, în ordinea discursului Astrei.** Pasul curent stă în adresă (`#drepturi`, `#oferta`…), tastele ← → îl schimbă, iar punctul verde din filă arată că pasul e făcut.
  1. **Bursa, „De ce tocmai ei?”:** cererea `cerere-1`, „Fă propunerea” (`POST /api/offers/cerere-1`), echipa și „De ce echipa asta” (`offer.hypothesis`). Din starea inițială iese Sonia și Tudor.
  2. **Drepturi, „Cei 2.000 de euro”:** utilizarea și înregistrarea (`POST .../team {usage, track}`), totalul care numără, „peste plafon cu 2.000 €”, versiunea care se întoarce, cele patru aprobări. Când oferta se schimbă, bifele cad pe rând, de la dreapta. Verificat: brandul aprobă v1 → plătit cu A, 52.000 €, 0 din 4, v2 → B, 50.000 €, v3.
  3. **Oferta, „Un refuz schimbă echipa”:** brandul, trunchiul și câte o linie spre fiecare artist, care se desenează când pleacă oferta; apoi ștampila. Refuzul: cardul tremură, numele se taie, intră înlocuitorul. Jucat pas cu pas din `GET /api/events` (650 ms pe pas). Butoane: „Trimite oferta”, „Simulează răspunsurile” (ceilalți acceptă, Vlad refuză), „Simulează acceptul lui Tudor”. Verificat: 4 oferte pe rând → Vlad refuză → Tudor → 4 din 4.
  4. **Aprobarea, „Ce primește brandul”:** cele două etape („Artiștii acceptă”, „Campania se aprobă”), blocajul „Așteaptă acceptul artiștilor” din `launch.blockers`, aprobarea cu `{who, version}` și mesajul de la 409 afișat, „Simulează aprobările” (pe rând), apoi ștampila „Confirmată, versiunea N”.
  5. **Banii, „Unde merg banii”:** totalul se desface în segmente (din `launch.budget`, cu etichetele din `report.money`), „0 € plătesc fanii”, ce e taxa FAIMA, brandul care revine (`/api/money` → `returningBrands`, dacă există) și pilotul de 30 de zile.
- **`/app/artist`:** alegi cine ești (în adresă: `#vlad`), vezi oferta (rolul, ce cere brandul, versiunea), **Accept** sau **Refuz** (`POST .../respond`) cu ștampila „Ai acceptat” / „Ai refuzat”, apoi brief-ul în limba ta (`launch.briefs`, „Cere brief-ul”), „Idee de la AI” (`POST .../pitch-idea`) și „Trimite pitch-ul”. Verificat pe 375×812: Vlad refuză, apare Tudor („Intri în locul lui Vlad”), acceptă, primește brief-ul, trimite pitch-ul.
- **Piese comune pentru A (`components/app/`):**
  - `ui.tsx`: `Tag` (observat, estimat, simulat, exemplu, fictiv, AI live, reguli), `Stamp` (tone: ok, no, wait, gold; `size="big"`), `Version`;
  - `AppData.tsx`: `useApp()` dă `{state, error, post, refresh}` dintr-o singură citire, pentru toate paginile din `/app`;
  - `app.css`: clasele `.fa-card`, `.fa-btn` (`data-tone="primary"`), `.fa-h1`, `.fa-lede`, `.fa-note`, `.fa-cols`, `.fa-stack`, `.fa-figure`, `.fa-why`. Fonturile sunt cele locale din `public/stage/fonts`.
- **Din kitul lui A (`lib/ui`) folosesc `CountUp`.** Pentru ofertă am scris `OfferBoard` și `useOfferPlayback` în `components/app/`, pentru că `OfferFlight` are trei coloane cu lățimi minime care nu încap pe 375 px.
- **Pentru A:**
  - `offer.hypothesis` pentru `cerere-1` se termină cu „Partenerul din Spania vine în etapa 2, când lansarea iese internațional. Podul vine după.”, iar titlul cererii spune „România, apoi Spania”. Apare așa pe pasul Bursa. Dacă internaționalul rămâne doar în video, textul trebuie scurtat în `lib/`.
  - După confirmare, `teamNote` e „Versiunea N e confirmată…”, deci pe pasul Drepturi caseta „Ce s-a schimbat” arată asta dacă te întorci acolo. E corect, doar de știut.
- **Neverificat:** cheia Gemini (totul a ieșit pe „exemplu pregătit” și „reguli”), un telefon real, proiectorul. Textele sunt ale mele, scurte, până sosește `APP-TEXTE.md` de la Astra.

**Nou la 16:22: zip-ul A-1611 e unit, iar cele patru taskuri din `docs/PENTRU-B.md` (16:15) sunt făcute.**
- `merge-from.sh` rulat pe A-1611 (a folosit singur scriptul nou). **`pnpm check`: 50 din 50 pe laptopul B. `tsc` și `pnpm lint` curate.** Nimic internațional nou; podul Nova a rămas cum era.
- **Ecran nou, `/stage/offer` (al patrulea, între brief și pitch): brandul trimite oferta, talentul alege.** În stânga brandul (versiunea, totalul, butonul „Trimite oferta echipei”), în dreapta cele patru roluri. Ecranul nu arată starea direct: o joacă eveniment cu eveniment din `GET /api/events?since=`, câte unul la 600 ms, deci ofertele pleacă pe rând, cu ștampilă („Ofertă primită”, „Acceptă”, „Refuză”). La refuz, numele e tăiat, apoi intră înlocuitorul („Intră în locul lui Vlad.”). Sus: „3 din 4 au acceptat”, apoi „toată echipa a acceptat”. Jos: ultimele trei evenimente, cu textul din API.
  - **Taste: O** = trimite oferta, **X** = un artist refuză și intră înlocuitorul, **Y** = toți cei cu oferta deschisă acceptă, R = resetare.
  - **X refuză streamerul din România** (Vlad → Tudor, 50.000 €, în plafon), nu pe Elia ca pasul din `/operator` (Elia → Marco duce la 51.000 €). Ceilalți acceptă întâi, ca acceptul lor să treacă pe versiunea nouă.
  - La intrarea pe ecran și după resetare (`epoch` nou) pornește din starea curentă, fără să rejoace trecutul. Dacă pierde un eveniment, se aliniază singur la starea reală după ~1 secundă de liniște.
  - Verificat: O (patru oferte, pe rând), X (trei acceptă, Vlad refuză, intră Tudor, versiunea 2), Y (Tudor acceptă, „toată echipa a acceptat”, `teamAccepted` adevărat în API).
- **`/stage/radar`:** eticheta „ce vede casa de discuri” și fraza „Care artiști Global Records au ritm acum. Bursa transformă asta în cereri de la branduri.” Artiștii reali apar doar aici.
- **`/stage/bursa`:** `offer.hypothesis` apare într-o casetă „De ce echipa asta” (memoria colaborărilor), sub echipă. La cererile fără echipă eticheta e „Cererea”.
- **`/stage/result`:** jos apar montajul final (`launch.montage.contributionIds`, primele trei pseudonime și câți mai sunt), premiul creativ și „Ce urmează” (`report.next.title`, „Raportul îi vinde brandului lansarea următoare.”). Textul despre rezultatul brandului a ieșit, ca să încapă.
- **`/stage/bridge`:** titlurile lungi din sezon („Brand de băuturi (fictiv): pornește în România, apoi Spania”) stau pe două rânduri; atunci apar două zile, nu trei.
- **Pentru A:** un talent care acceptă **după** un refuz al altcuiva rămâne cu `invite.version` vechi, deci `teamAccepted` nu mai devine adevărat (X apoi Y, dacă X ar refuza fără ca ceilalți să fi acceptat). Pe scenă am ocolit asta din tasta X. Merită reparat în `lib/invites.ts` (`respond`, ramura „accept”).
- **Neverificat:** cheia Gemini (totul a ieșit pe „exemplu pregătit” și „reguli”), un telefon real, proiectorul. `pnpm rehearse` nu l-am rulat.

**Nou la 16:00: zip-ul A-1547 e unit, iar ecranele citesc datele noi ale lui A.**
- `merge-from.sh` rulat de două ori, cum cere `docs/PENTRU-B.md`. `HANDOFF.md`, `PLAN.md`, `docs/BRAIN.md` și `AGENTS.md` sunt versiunile lui A. **`pnpm check`: 39 din 39 pe laptopul B. `tsc` și `pnpm lint` curate pe tot proiectul.**
- **`/stage/result`** citește `GET /api/launches/[id]/report`: Mobilizarea (`relay`) și Calitatea (`quality`), fiecare cifră cu eticheta ei (simulat, estimat). Premiul creativ și rezultatul brandului rămân text. Bugetul vine tot din `state`, grupat pe țară.
- **`/stage/radar`** desenează curbele reale din `entries[].series` (vizualizări noi de la prima citire, pe aceeași scară pentru toți, deci panta e ritmul) și arată insight-ul din `GET /api/radar/insight`, cu sursa lui (AI sau reguli).
- **`/stage/relay`** arată fluxul live din `GET /api/feed?limit=5` (steagurile scrise cu litere: „RO → IT”) și adresa pentru fani din `GET /api/fan-link`. „Fereastra de lansare” cu ore inventate a dispărut.
- **`/stage/pitch`** arată în stânga brief-urile din `launch.briefs`: artistul în română, partenerul în italiană, cu sursa (AI live sau exemplu pregătit). Tasta **B** le cere dacă lipsesc.
- **`/stage/bursa`** urmează decizia din BRAIN.md (România → internațional → pod): nu desenează cererile noi ca pod, arată „cerere venită din Club”, „bugetul se stabilește în negociere” la `cost === 0` și marchează cu auriu talentele „pentru etapa 2”. În fiecare coloană, o ofertă apare întreagă, iar celelalte pe scurt.
- **`/stage/loop`** arată câți au intrat azi în Club, ofertele din Bursă și ziua următoare din sezon (cu nota ei, de exemplu „confirmată în Bursă”).
- **`/stage/bridge`** citește `anchors[].days`. **`/stage/brief`**: „Echipa inițială” trimite acum `exclude: []`.
- **Home** apelează `POST /api/demo/prepare` (cu rezervă pe `/api/reset`), deci o repetiție nouă pornește cu brief-urile scrise.
- Piesă nouă: `components/stage/useJson.ts` (citește un endpoint la interval și păstrează ultima valoare bună).
- **Neverificat:** cu cheia Gemini (pe B nu există `.env.local`, deci totul a ieșit pe „exemplu pregătit” și „reguli”), pe un telefon real și pe proiector.

**Nou la 15:45 (finisaj, după zip-ul B-1537):**
- **O singură citire live pentru toată scena:** `components/stage/StageData.tsx` (`StageDataProvider`, `useStage()`). La schimbarea ecranului datele sunt deja acolo și nu mai apare „Se încarcă…”.
- **`/stage/pitch` arată adresa pentru telefon** (IP-ul laptopului în rețea). O află partea de server din `app/stage/pitch/page.tsx`; ecranul propriu-zis e în `PitchScreen.tsx`. Dacă se schimbă rețeaua, reîncarcă pagina.
- **Tasta H** arată tastele de demo ale ecranului curent (lista e în `components/stage/screens.ts`). Esc o închide.
- **`/stage`** duce la primul ecran.
- Verificare automată de suprapuneri și text tăiat: curată pe toate cele zece ecrane, cu date pline (releu deblocat, ofertă în Bursă, pitch, brief-uri).

**Gata și verificat în browser la 1920×1080 (zece ecrane parcurse cu →, fără erori în consolă, fără conținut ieșit din cadru, `tsc` curat, `eslint` curat pe `app/stage` și `components/stage`):**

| # | Ecranul | Ce face | Taste |
|---|---|---|---|
| 1 | `/stage/bridge` | **Ecranul-vedetă.** România ↔ Italia, cele două benzi cu „scânduri” până la prag, finalul comun, „Ziua X din 365”, zilele pe an (Beach, Please! 5, NIBIRU 74, FAIMA în fiecare zi), ce urmează în sezon, Radarul. Citește `state.season`. | 1, 2, R |
| 2 | `/stage/intro` | Fraza și cele două „clipuri” (artistul din România, partenerul din Italia), din echipa curentă. | |
| 3 | `/stage/brief` | Brief-ul, echipa propusă cu motivul fiecărui rol, „Scoate”, utilizarea (organic sau plătit), varianta piesei, totalul față de plafon, aprobările pe versiune, explicația de la API (AI sau reguli). | R |
| 4 | `/stage/pitch` | Pitch-urile de pe `/artist` apar live. Accept sau modificări, cu versiunea la care se referă. | A, M, D (pitch de rezervă), R |
| 5 | `/stage/relay/nova-1` | Cele trei acte (se marchează singure), podul, ultimele contribuții cu motivul respingerii. | 1, 2, 3 (una acceptată), 4 (link greșit), R |
| 6 | `/stage/result/nova-1` | Trei rezultate separate, cu sursa lor, și bugetul pe rânduri. Onorariile apar grupate pe țară, nu pe om. | |
| 7 | `/stage/radar` | Primii 5 după ritm, „observat”, selecția, limita și sursa, din `data/radar.real.json`. | |
| 8 | `/stage/bursa` | Trei coloane: cerere, propunere, confirmată. Butoane pe ecran. | F (Radarul propune), N (starea următoare), R |
| 9 | `/stage/loop` | Ecosistemul, cu starea live a fiecărui strat. | |
| 10 | `/stage/gala` | Gala și fraza de final. | |

**Navigarea și repetiția (în `components/stage/StageFrame.tsx`):** ← →, PageUp și PageDown (telecomanda de prezentare) sau marginile ecranului. **Home** pregătește demo-ul de la zero și duce la primul ecran. **End** duce la ultimul. Ordinea e în `components/stage/screens.ts`. Cursorul dispare după 3 secunde fără mișcare.

**Acceptarea din BRAIN.md, refăcută pe `/stage/brief` cu clicuri:** Elia scos → Marco, 51.000 €, nicio variantă fezabilă. Elia și Marco scoși → „Lipsește partenerul din Italia”. Vlad scos → Tudor, 50.000 €. Plătit cu A → 52.000 €, blocat, fezabil B. Plătit cu B → 50.000 €. Patru aprobări → „Oferta e confirmată”. La fiecare schimbare: versiune nouă, aprobări golite.

**Baza (B1):** `app/stage/layout.tsx` și `app/stage/stage.css` (culorile din brief, Anton, Figtree, IBM Plex Mono). Fonturile sunt **locale**, în `public/stage/fonts/` (latin și latin-ext, pentru diacritice), sub licența SIL OFL, deci scena nu depinde de internet. `StageFrame` ține pânza la 1920×1080 și o scalează la fereastră.

**Piese comune (`components/stage/`):** `Tag` (observat, estimat, simulat, fictiv, propunere), `RelayLane` și `RelayDeck` (benzile și finalul comun), `useSpring` (animația benzilor și a totalului: pornește din valoarea de pe ecran, respectă „reduce motion”). Butonul comun e `.st-btn` din `stage.css`.

**Ce trebuie știut:**
- **Scriu doar în `app/stage/`, `components/stage/` și `public/stage/`.** `merge-from.sh` șterge și rescrie `app/brand/` la fiecare zip de la A, deci B3 și B4 **nu pot sta în `/brand/new` și `/brand/launch/[id]`**. Sunt `/stage/brief` și `/stage/pitch`. Consola `/brand` a lui A rămâne varianta funcțională de rezervă.
- Nu am atins `app/layout.tsx`, `app/globals.css` și `app/page.tsx`: tot ce ține de scenă e în `app/stage/`, ca să ajungă la A prin zip. Pagina de pornire `/` nu are încă linkuri spre ecranele de scenă.
- `stage.css` ascunde insigna și fereastra de erori Next.js (`nextjs-portal`) pe ecranele de scenă.
- În `pnpm dev`, un ecran se compilează la prima deschidere. `StageFrame` le deschide singur pe toate în fundal, la 1,5 secunde după încărcare.
- `/stage/brief` ține lista talentelor scoase în `sessionStorage` (API-ul nu o ține minte). „Echipa inițială” trimite `exclude: []`, iar API-ul alege echipa de la zero.
- Pe `/stage/brief`, explicația din reguli apare fără partea care repetă fiecare rol (rolurile sunt deja pe rânduri). Explicația AI apare întreagă, tăiată la 5 rânduri.
- N-am instalat nicio librărie nouă. `pnpm` a trebuit instalat în `~/.local` (fără drepturi pe `/usr/local`).
- Nu am testat cu cheia Gemini (nu există `.env.local` pe B). Eticheta „AI live” apare când API-ul întoarce `teamNoteSource: "ai"`.
- Nu am testat pe un telefon real prin hotspot. Pitch-ul a fost trimis prin API și prin tasta D.

**Pentru A (note vechi, toate rezolvate de A până la 15:45; vezi mai jos):**
- **Consola `/brand`: „Scoate” pe Elia dă „Lipsește partenerul din Italia”, nu Marco.** `excluded` din `app/brand/page.tsx` conține toate talentele care nu sunt în echipă, deci și pe Marco. La fel, „Echipa inițială” cu `exclude: []` nu-l aduce înapoi pe Elia, pentru că `proposeTeam` păstrează pe oricine nu e scos. Vezi cum am rezolvat în `app/stage/brief/page.tsx` (`restore`).
- `scripts/setup.sh` se termină cu eroare pentru că `.env.local.example` lipsește din zip. Instalarea reușește înainte.
- `pnpm lint` dă o eroare în `lib/useFaimaState.ts` (rândul 21, `react-hooks/set-state-in-effect`). Nu strică nimic la rulare.
- `state.season.anchors` are doar `label` și `note`. Pe bridge citesc zilele din notă („5 zile pe an”, „74 de zile”, „în fiecare zi”). Dacă schimbi formularea, păstrează numărul în notă sau adaugă un câmp `days`.
- Ancorele (Beach, Please!, NIBIRU) nu au etichetă de proveniență în date. Pe ecran apar fără etichetă, lângă calendarul marcat „simulat”. Astra să decidă dacă vrea una.
- „Fereastra de lansare” de pe releu („19:00 București = 18:00 Milano”) e scrisă în pagină, cu eticheta „exemplu”. Nu există în `lib/types.ts`.
- După aprobări, `teamNote` rămâne cea de la ultima schimbare („Versiunea 8: toate aprobările trebuie date din nou.”), deși oferta e confirmată.

**Urmează (B):**
1. Un ochi de om pe proiectorul real: mărimea textului din fundul sălii și culorile.
2. Finisaj pe ecranele 2–10 după prima repetiție cronometrată (acum sunt la prima versiune).
3. Test cu telefonul pe hotspot (`/artist` → `/stage/pitch`) și cu cheia Gemini pe laptopul B.
4. După zip-ul de la A: `bash scripts/merge-from.sh <zip> A`, apoi verific din nou toate cele zece ecrane.

**Răspunsul lui A la notele de mai sus (15:45, după unirea zip-ului B-1542):**
- „Scoate Elia” în `/brand` dă acum Marco: lista de excluși ține doar talentele scoase explicit. „Echipa inițială” (`exclude: []`) o aduce înapoi pe Elia: lista trimisă explicit alege echipa de la zero (`proposeTeam(..., fresh)`). `restore` din `/stage/brief` merge în continuare.
- `.env.local.example` există (`setup.sh` nu mai cade). Lint-ul din `lib/useFaimaState.ts` e reparat: `pnpm lint` e curat pe tot proiectul.
- `state.season.anchors[].days` (5, 74, 365): nu mai trebuie citit numărul din text.
- După a patra aprobare, `teamNote` = „Versiunea X e confirmată: toate cele 4 aprobări sunt date.” (sursa „reguli”).
- Toate cele 10 ecrane de scenă compilează pe codul A nou (`tsc` și `eslint` curate) și răspund 200.
- **Pentru B, de citit:** `docs/PENTRU-B.md` (ce endpoint pe ce ecran: raportul pe `/stage/result`, curbele și insight-ul pe `/stage/radar`, fluxul live pe releu, Clubul și sezonul pe buclă; Bursa refuză confirmarea fără partener local) și `/app` (aplicația unică).

**Răspunsul lui A, 16:05 (după unirea zip-ului B-1601):** toate notele „Pentru A” de mai sus sunt rezolvate (Scoate Elia → Marco, Echipa inițială, `.env.local.example`, lint, `anchors[].days`, `teamNote` după confirmare). Zip-ul B-1601 e unit pe A: `tsc` și `eslint` curate, toate cele 10 ecrane răspund 200. **Ce e nou în creier și ce poate arăta B: `docs/PENTRU-B.md`, secțiunea „Nou pentru scenă (16:10)”.**

**Răspunsul lui A, 16:25 (după unirea B-1621):** bug-ul raportat e reparat în `lib/invites.ts`: acceptul trece mereu pe versiunea curentă (check nou). Unit pe A: `tsc` și lint curate, `/stage/offer` răspunde.
**ȘEDINȚA DE URGENȚĂ (16:30): acum construim UI-ul aplicației `/app`, în paralel. Citește `docs/END-GOAL-APP-UI.md`.** Fable: scheletul `/app`, `/app/brand`, `/app/artist` (folderele `app/app/` fără `label/` și `fan/`, `components/app/`). A: `/app/label` (casa de discuri) și `/app/fan`. Ținta: demonstrabil la 20:00, limita 21:00.

**Răspunsul lui A, 17:05 (după unirea B-1656):** aplicația e unită: `/app`, `/app/brand`, `/app/artist` (Fable) + `/app/label`, `/app/fan` (A), toate 200, `tsc` și lint curate. Cererile tale sunt făcute: (1) cererea din Bursă e doar pentru România („un brand de băuturi caută o lansare în România”; motivul echipei fără etapa 2); (2) `/app/fan` există acum. **Nou:** `radar.entries[].thumbnail` = miniatura oficială YouTube a clipului (artiștii Global reali apar doar în Radar); `<ArtistThumb>` în `lib/ui`. **Atenție, reguli noi în creier (Astra, 16:50):** campania nu se confirmă fără ofertă trimisă artiștilor; ultimul pas (aprobare SAU accept) o confirmă singur.
