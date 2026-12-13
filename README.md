# FAIMA

**Brandurile plătesc. Artiștii se bat. Fanii decid. Gala încununează.**

FAIMA e un **tool intern pentru Global Records**, construit pe tema **Brand Partnerships**: un campionat anual între artiști, plătit de branduri, cu finala la **Gala FAIMA**.

Proiect construit la HACKSTAGE 2026 (12–13 decembrie, București) de echipa **MrPLENTY**.

![Alege brandul](docs/prezentare/capturi/01-alege-brandul.jpg)

## Materialele pentru juriu
- **Prezentarea (PDF):** [`docs/prezentare/FAIMA-deck.pdf`](docs/prezentare/FAIMA-deck.pdf)
- **Trailerul (90 de secunde):** încărcat în formularul de predare. Sursa lui e în [`app/beta/trailer/`](app/beta/trailer/), iar fișa de producție în [`docs/prezentare/FAIMA-trailer-master.md`](docs/prezentare/FAIMA-trailer-master.md).
- **Declarația de librării, date și AI:** [`docs/AI-DISCLOSURE.md`](docs/AI-DISCLOSURE.md)
- **Cum am lucrat cu AI-ul:** [`docs/predare/`](docs/predare/)

## Ideea
1. **Brandul intră în FAIMA** și primește în câteva secunde **aplicația lui personalizată**.
2. **Brandul scrie ce vrea**, iar FAIMA îi propune **24 de idei** de campanie din brief-ul lui.
3. **Brandul își alege bugetul și condițiile.** Dacă reclama plătită trece peste buget, FAIMA nu refuză campania: **propune trei soluții** (altă înregistrare, buget mărit sau postare organică).
4. **Provocarea ajunge la artiști**, fiecare cu **aplicația lui**: culorile, fontul, stilul. Artistul acceptă participarea de pe telefon.
5. **Patru roluri aprobă aceeași versiune** a campaniei: brandul, managerul, partenerul și titularul drepturilor. Dacă se schimbă condițiile, aprobările se reiau.
6. **Duelul:** artiștii se întrec pe vizualizări, continuări și engagement pe TikTok, Instagram și YouTube. **Fanii nu știu de FAIMA**: nu instalează nimic, nu se înscriu, nu plătesc. Engagement-ul lor obișnuit decide.
7. **Câștigătorul ia următorul contract** cu brandul și puncte pentru trofeu.
8. **Sezonul ține 365 de zile** și se încheie la **Gala FAIMA**, cu 5 trofee calculate din toate campaniile: Engagementul anului, Comunitatea anului, Duelul anului, Brandul anului și Artistul anului FAIMA.
9. **Toată lumea câștigă:** artiștii primesc bani, contracte și trofee; brandurile primesc engagement real și revin la câștigători; platformele primesc trafic în fiecare zi; FAIMA primește o taxă din fiecare campanie. Fanii plătesc 0 €, mereu.

**Banii, ca exemplu** (procentele se stabilesc cu partenerii): din 50.000 €, creatorii primesc 47.500 € (95%), producția 1.500 € (3%), iar taxa brută FAIMA e 1.000 € (2%).

## De la demo la produs, pe aceeași idee
Ideea e cea prezentată la evaluarea intermediară: brandurile plătesc, artiștii se bat, fanii decid, Gala încununează. Nu am schimbat-o. Am făcut-o să meargă pentru oricine, nu doar într-o poveste regizată.

| | Demo-ul de la evaluarea intermediară | Produsul de azi |
|---|---|---|
| Brandul | Doar Coca-Cola, cu povestea scrisă dinainte | Orice brand: 8 pregătite și „Brand nou”, creat pe loc |
| Cine conduce | Noi, cu săgeata dreapta, prin 16 pași | Juriul: alege brandul și dictează brief-ul |
| Ideile | 24, aceleași de fiecare dată | 24 alese după ce cere brief-ul, dintr-o bază pe feluri de cerere |
| Peste buget | Un singur drum: schimbăm înregistrarea | Trei soluții, brandul alege |
| Artiștii | 4 | Toți cei 36 de artiști Global Records, fiecare cu aplicația lui; dueluri cu 2 până la 6 |
| Ecranele | Unul, pe laptop | Trei, sincronizate: telefonul brandului, al artistului și proiectorul |
| Artistul | Vedea o ofertă și un buton | Primește oferta live și vede, pas cu pas, ce are de făcut: filmează, postează, cheamă fanii |
| Brandul în duel | Privea un clasament | Vede live, în aplicația lui, engagement-ul adus de fiecare artist |
| Gala | Un ecran de final | O ceremonie cu 5 trofee, nominalizați și câștigători calculați din campaniile rulate |
| Global Records | O replică | Un panou intern: Radar, campanii, venituri, jurnal, Gală |
| Verificarea | Repetiții | 111 verificări automate și o repetiție automată în 26 de pași |

Demo-ul inițial a rămas neatins, la `/app/demo`.

## Ce merge în beta
- **Brandurile din beta**, fiecare cu logo-ul, coperta, aplicația și campania lui: Coca-Cola (sponsor oficial HACKSTAGE), Beach, Please! și NIBIRU (parteneri HACKSTAGE), Banca Transilvania, Lidl, eMAG, Red Bull și Essence (partenerii oficiali NIBIRU). Fiecare vine cu câți artiști vrea, de la 2 la 6.
- **36 de artiști Global Records**, din lista oficială, fiecare cu aplicația lui și cu poza oficială a clipului.
- **Juriul poate alege orice brand pe scenă**, iar campania lui rulează cap-coadă, sincronizat pe telefoanele brandului și ale artistului, pe proiector și în panoul Global Records.
- **Brief scris liber:** oricine scrie un brief nou și primește idei pe tema lui.
- **Soluțiile peste buget**, **aprobările pe versiune**, **duelul de 2–6 artiști**, **contractul nou**, **ceremonia Galei** și **panoul intern Global Records**: toți artiștii, campaniile, aprobările, istoricul și Radarul.

| Ecran | Adresa |
|---|---|
| Live Studio: alegerea brandului, codurile pentru telefoane | `/beta` |
| Telefonul brandului | `/beta/brand` |
| Telefonul artistului: oferta sosește live și artistul vede, în cinci pași, ce are de făcut | `/beta/artist/mara` (sau orice artist) |
| Proiectorul: soluțiile, duelul, câștigătorul, Gala. Cu **ghidul de prezentare**: săgeata dreapta duce aplicația reală pas cu pas, iar juriul alege brandul, brief-ul și soluția | `/beta/duel` |
| Panoul intern Global Records | `/beta/label` |
| Trailerul și prezentarea, din cod | `/beta/trailer`, `/beta/deck` |
| Demo-ul ghidat prezentat la evaluarea intermediară | `/app/demo` |

## Cum se pornește
```bash
pnpm install
bash scripts/start-beta.sh
```
Scriptul compilează aplicația (o singură dată; după aceea pornește direct, și fără internet) și afișează adresa din rețea. Telefoanele și laptopul trebuie să fie în aceeași rețea; pagina de start e `http://<IP-ul laptopului>:3254/beta`.

Pentru un sezon pregătit, cu trei campanii încheiate (Gala are atunci câte trei nominalizați la fiecare trofeu): `bash scripts/season.sh`.

Testele: `bash scripts/check.sh 3254`, `python3 scripts/rehearse.py 3254`, `bash scripts/verify-merge.sh`.

## Ce e real și ce e simulat
| Eticheta | Ce |
|---|---|
| **Observat** | Ritmul fiecărui artist: vizualizările publice de pe canalele oficiale YouTube ale celor 36 de artiști, citite la fiecare 10 minute. |
| **Reguli** | Prețul, bugetul, cele trei soluții, versiunile, aprobările, scorul duelului și trofeele: reguli deterministe, nu răspunsuri ale unui model. |
| **Estimat** | Vizualizările din duel, pornind de la ritmul observat. |
| **Simulat** | Engagementul și continuările din duel, sezonul, contractele și trofeele. |
| **Exemplu** | Toate sumele. |

Campaniile sunt **scenarii demonstrative, fără acord comercial atribuit**. Brandurile și logo-urile lor apar la cererea și cu permisiunea organizatorilor. Artiștii apar doar cu poza oficială a clipurilor lor; nu folosim voci, imagini sau chipuri generate cu AI pentru persoane reale. Nu publicăm nimic pe platforme, nu încasăm bani și nu semnăm contracte.

## Cum e construit
- **Next.js (App Router), React, TypeScript.** Fără bază de date: starea stă pe serverul laptopului și se salvează local, ca un restart în timpul prezentării să nu piardă nimic.
- **Motorul:** `lib/beta.ts` (brandurile, campaniile, bugetul, soluțiile, aprobările, duelul, sezonul, Gala, banii), `lib/brands.ts`, `lib/briefIdeas.ts`; API-ul: `app/api/beta/*` (contractul complet: `docs/BETA-API.md`).
- **Radarul:** `scripts/tracker.py` citește feed-ul RSS public YouTube al canalelor oficiale; `scripts/build-radar.py` calculează ritmul observat.
- **AI-ul în produs** (Gemini, opțional): ideile din brief și textele aplicațiilor. Când nu răspunde, totul merge pe reguli, iar ecranul spune sursa.

## Echipa
**MrPLENTY**, HACKSTAGE 2026. Am construit FAIMA cu trei agenți AI care au lucrat în paralel (detalii în [`docs/AI-DISCLOSURE.md`](docs/AI-DISCLOSURE.md)).

**Suntem gata să construim FAIMA împreună cu Global Records, începând cu un pilot de 30 de zile:** un brand, o casă de discuri, trei briefuri. Măsurăm cât durează aprobarea și dacă brandul comandă din nou. Apoi, extinderea în alte țări.
