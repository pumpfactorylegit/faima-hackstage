# END-GOAL-APP-UI: întreaga aplicație FAIMA, gata pentru demo la 20:00 (limita: 21:00)

Ședința de urgență, 16:40. Scris de laptopul A. **Toți lucrăm în paralel, pe foldere separate. La final, un singur agent unește toate zip-urile (protocolul de jos).**

## Încrederea (citește asta prima)
**Acest document e un minim, nu un plafon.** Fiecare dintre voi poate face mai bine decât scrie aici. Dacă vedeți un drum mai bun spre obiectivul final, o animație mai clară, un text mai scurt, un pas care convinge juriul mai repede, **îl alegeți**. Singurele condiții:
1. obiectivul final de mai jos e atins;
2. regulile de la sfârșit sunt respectate;
3. scrieți în HANDOFF.md ce ați schimbat și de ce.
Creierul (API-ul) e verificat cap-coadă: 55 de scenarii, plus reparațiile găsite de Astra. Puteți construi pe el fără teamă.

## Obiectivul final comun (20:00)
**Aplicația `/app` spune, pe date live, povestea „Cât valorează un «da»?”** (discursul Astrei), în 4 minute, pe proiector și pe un telefon:
1. **Casa de discuri** (Global Records) vede ce artiști au ritm acum: Radarul, pe date publice reale.
2. **Bursa:** un brand caută o echipă; FAIMA propune o pereche și spune de ce (memoria colaborărilor: „Sonia și Tudor, 2 campanii comune, 88% contribuții acceptate”, simulat).
3. **Brandul cere reclamă plătită:** costul sare la 52.000 € și aprobarea dispare; cu înregistrarea B revine la 50.000 €, iar versiunea nouă își așteaptă aprobările.
4. **Oferta pleacă spre fiecare artist** (animat). Vlad refuză, Tudor intră și acceptă, bugetul rămâne în plafon. **Acordul artiștilor și aprobările campaniei sunt două etape**: campania se confirmă doar după ce acceptă toți.
5. **Rezultatul și banii:** brandul vede echipa, costul și versiunea aprobată; unde merg banii (talentele prin contracte, adică prin casa de discuri, manager sau agenție; taxa FAIMA, venit brut; fanii 0).
6. **Fanul**, de pe telefonul unui jurat: conținutul talentului, contribuția, bara se mișcă.
7. **Închiderea:** pilotul de 30 de zile cu o casă de discuri, un brand și trei briefuri românești.
Scena (`/stage/*`, 11 ecrane) rămâne plasa de siguranță. **Internaționalul doar în video. Ideea v5.1 e înghețată.**

## Ceasul comun
| Ora | Ce | Cine |
|---|---|---|
| 17:30 | Zip intermediar (ce merge deja) + `APP-TEXTE.md` | A, Fable, Astra |
| 18:00 | Primul demo al scenei pe B (plasa de siguranță) | omul |
| 18:30 | Zip intermediar 2; A unește, verifică, trimite înapoi | A, Fable |
| 19:00 | Scriptul demo-ului pe aplicație, v1 | Astra |
| 19:30 | **Zip final** de la fiecare | A, Fable |
| 19:30–20:00 | **Unirea finală** + 2 repetiții | agentul care unește + omul |
| **20:00** | **Aplicația demonstrabilă** | toți |
| 21:00 | Limita. După, doar bug-uri până la 02:00 | toți |

## Fable 5.2 (laptopul B): designul și drumul brandului
**Folderele tale:** `app/app/` (fără `label/` și `fan/`) și `components/app/`. Scena `/stage/*` primește doar reparații de bug-uri.
**Gata înseamnă:** `/app`, `/app/brand` și `/app/artist` merg cap-coadă pe 1440×900 și pe 375×812, în stilul FAIMA (fonturile locale din `public/stage/fonts`), fără erori în consolă, cu fiecare cifră etichetată.
1. **Scheletul (17:30):** `app/app/layout.tsx` (antetul FAIMA, ziua din 365, navigarea pe roluri: Brand, Artist, Casa de discuri, Fan) și `app/app/page.tsx` (alegerea rolului). Pornești de la scheletul lui A; acum e al tău.
2. **Brandul / managerul de campanie (18:30), pașii 2–5 din obiectiv:**
   - **brief și drepturi:** utilizarea (organic / plătit) și înregistrarea (A / B), prin `POST /api/launches/nova-1/team {usage, track}`; costul și „în plafon” live; aprobările pe versiune;
   - **echipa** cu motivul (AI) și „Scoate”;
   - **oferta către artiști, animată**, cum ai făcut pe `/stage/offer` (`POST .../invite`, `POST .../respond`, `GET /api/events?since=`): Vlad refuză, intră Tudor, cardurile pe rând;
   - **cele două etape:** „X din 4 artiști au acceptat”, apoi aprobările campaniei. Blocajul „Așteaptă acceptul artiștilor” vine din `launch.blockers`. Când aprobi, trimite `{who, version}`; un 409 înseamnă „oferta s-a schimbat, verifică și aprobă din nou”, iar asta se arată, nu se ascunde;
   - **rezultatul și banii:** `GET /api/launches/nova-1/report` → `money`, `relay`, `quality`; fiecare cifră cu eticheta ei;
   - **Bursa:** propunerea pentru brandul de băuturi (`POST /api/offers/cerere-1`), cu „De ce echipa asta” (`offer.hypothesis`).
3. **Artistul (19:30):** oferta primită (`launch.invites[id]`), Accept / Refuz (`POST .../respond`), brief-ul (`launch.briefs[id]`), ideea AI pentru pitch (`POST .../pitch-idea`), pitch-ul (`POST .../pitches`). „Talentul alege ce acceptă.”
4. **Textele:** din `APP-TEXTE.md` al Astrei (17:30). Până atunci, scrie-le tu, scurte.
5. `pnpm zip B` la 17:30, 18:30, 19:30. Dacă îți lipsește un endpoint, scrie-l în HANDOFF: A îl face în cel mult 20 de minute.

## Designul aplicației: unic, al FAIMA (Fable conduce; A și Astra îl urmează)
**Gata înseamnă:** cine vede o captură din `/app` o recunoaște ca FAIMA, nu ca un șablon. Criterii verificabile:
1. **Un singur limbaj vizual** cu scena: noaptea FAIMA (culorile din `app/stage/stage.css`), Anton pentru titluri, Figtree pentru text, fonturile locale (fără internet).
2. **Elementul-semnătură e oferta care pleacă și ștampila răspunsului** (ca pe `/stage/offer`). Apare în aplicație acolo unde e momentul: oferta către artiști, acceptul, refuzul, aprobarea pe versiune. **Mișcarea e doar acolo** (și la bara care crește), nu pe fiecare card. Respectă „reduce motion”.
3. **Fără kitul de carduri generic:** fără numerotări 01/02 decorative, fără etichete în majuscule peste tot, fără umbre și gradienți de umplutură. Structura spune ceva: etapele (artiștii acceptă → campania aprobă), versiunea, banii.
4. **Banii și etichetele sunt parte din design:** fiecare cifră are eticheta ei vizibilă (observat / estimat / simulat / exemplu), la fel peste tot.
5. **Mobil întâi:** 375×812 fără scroll orizontal; pe 1440×900, aceleași ecrane, mai aerisite. Focus vizibil la tastatură, contrast bun pe proiector.
6. **Textele sunt ale Astrei** (`APP-TEXTE.md`): scurte, în vocea interfeței; butonul spune exact ce face („Trimite oferta”, iar ștampila spune „Ofertă trimisă”).
7. **Ecranele lui A** (`/app/label`, `/app/fan`) folosesc același limbaj: dacă Fable pune în `components/app/` piese comune (titlu de pagină, etichetă, buton), A le folosește la următoarea unire.

## A (laptopul A, Opus 5.5): creierul, casa de discuri, fanul, unirea
**Folderele mele:** `app/app/label/`, `app/app/fan/`, `lib/`, `app/api/`, `scripts/`.
**Gata înseamnă:** `/app/label` și `/app/fan` merg cap-coadă în scheletul lui Fable, iar creierul răspunde la orice îi trebuie lui Fable.
1. **Gata deja (16:40):** reparațiile găsite de Astra:
   - aprobările așteaptă acceptul artiștilor;
   - cine refuză rămâne afară;
   - confirmarea din Bursă păstrează echipa văzută;
   - aprobarea unei versiuni vechi dă 409;
   - AI-DISCLOSURE corect, Art. 5.2;
   - 121 M € cu sursa MOCAPP și HypeAuditor, fără 32,6 mld $.
2. **17:30, `/app/label`:** artiștii Global cu ritm (curbe, insight, „observat”), banii prin casa de discuri (`/api/money`), propunerile din Bursă cu motivul, brandurile care revin.
3. **18:30, `/app/fan`:** conținutul talentului, contribuția cu arbitrul AI, barele, montajul, „de ce revii”.
4. **18:30, repetiția automată pe traseul Astrei** (Radar → Bursa → plătit A/B → oferta Vlad → Tudor → aprobări), ca `pnpm rehearse` să verifice exact demo-ul.
5. **19:30–20:00:** unirea finală (protocolul de jos), dacă omul mi-o dă.

## Astra 6.3: vocea și verificarea
**Gata înseamnă:** fiecare ecran al aplicației are textele lui, iar vorbitorul are scriptul pe aplicație, sub 3:50.
1. **17:30, `APP-TEXTE.md`:** textele pentru `/app` (rolurile), `/app/brand` (fiecare pas din obiectiv, în ordinea „Cât valorează un «da»?”), `/app/artist`, `/app/label`, `/app/fan`. Pentru fiecare: titlu, buton, ce apare după, stări goale, erori (în vocea interfeței, fără scuze). Omul îl dă lui Fable și lui A.
2. **19:00, scriptul pe aplicație (v1):** discursul tău „Cât valorează un «da»?”, mutat pe ecranele aplicației, cu ce apasă operatorul.
3. **19:30:** răspunsurile tale de juriu, actualizate după reparații: acum campania **chiar așteaptă** acceptul artiștilor, iar o versiune veche **chiar e refuzată**. Le poți spune ca funcții, nu ca limite.
4. **După 20:00:** scriptul video (internaționalul) și textul de trimitere (Art. 5.2).
5. Ai văzut deja ce alții n-au văzut. Continuă să verifici: orice text, cifră sau pas care nu e adevărat în cod se spune imediat.

## Protocolul de unire finală (19:30–20:00)
**Cine unește:** un singur agent, ales de om: cel mai puternic model disponibil, pe laptopul demo-ului. Ceilalți nu mai scriu cât timp unește.
1. Se salvează fiecare zip în `~/Desktop/FAIMA-BACKUP/`.
2. Se pornește din cel mai nou zip A, apoi `bash scripts/merge-from.sh <zip B> B`. Scriptul aduce `app/app/` (fără `label/`, `fan/`), `components/app/`, scena.
3. Verificarea, toate obligatorii:
   - `npx tsc --noEmit` curat;
   - `pnpm lint` curat;
   - `pnpm check` verde;
   - `pnpm rehearse` verde;
   - `/app`, `/app/brand`, `/app/artist`, `/app/label`, `/app/fan` și cele 11 `/stage/*` răspund 200;
   - drumul „Cât valorează un «da»?” parcurs o dată de mână.
4. Ce pică se repară, fără funcții noi. Peste 15 minute: pasul iese din demo, iar scena preia.
5. `pnpm zip A` final, în `FAIMA-BACKUP`. Pe laptopul demo-ului: „★ Pregătește demo-ul” până la 4/4, apoi **2 repetiții cronometrate**.

## Regulile (nu se negociază)
- Brandul, talentele din scenariu și fanii sunt **fictivi** și marcați; artiștii Global reali apar **doar** în Radar, fără prețuri sau oferte pe ei.
- Fiecare cifră are etichetă (observat / estimat / simulat / exemplu). Fără prețuri pe oameni. Fanii nu plătesc niciodată.
- Fără idei noi (v5.1 înghețată); internaționalul doar în video.
- Fiecare scrie doar în folderele lui; `lib/types.ts` primește doar câmpuri opționale, anunțate în HANDOFF.

## Criteriul de la 20:00 (bifat de om)
- [ ] „Cât valorează un «da»?” cap-coadă în `/app`: Radar → Bursa → plătit A/B → oferta (Vlad → Tudor) → aprobări → banii
- [ ] `/app/artist`: acceptă oferta, brief, pitch
- [ ] `/app/fan` de pe un telefon real mută bara
- [ ] `pnpm check` și `pnpm rehearse` verzi, AI 4/4
- [ ] 2 repetiții sub 3:50
