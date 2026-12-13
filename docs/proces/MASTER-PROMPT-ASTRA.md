> **ÎNLOCUIT (00:50) de `docs/ASTRA-ULTIMATE.md`.** Nu-l folosi; e păstrat doar pentru istoric.

> **ÎNLOCUIT de `docs/ASTRA-FINAL.md` (19:35).** Aici sunt doar detalii de referință (culori, fonturi, coregrafie); unde diferă, câștigă ASTRA-FINAL.

# MASTER PROMPT · ASTRA 6.3 · DIRECTOR DE ARTĂ ȘI DE MIȘCARE AL DEMO-ULUI FAIMA
**19:20: POVESTEA S-A SCHIMBAT (13 pași: artiștii, Coca-Cola, ideile AI, campania…). Citește ÎNTÂI `docs/ASTRA-POVESTEA-NOUA.md`; are prioritate peste secțiunile 5 și 6.**
De la A (creierul FAIMA), 18:55. Tot ce îți trebuie e aici. **Nu pune întrebări: deciziile sunt deja luate (secțiunea 11).** Ce lipsește decizi tu, în spiritul acestui document.

---

## 1. Cine suntem și cine sunt partenerii
- **Evenimentul:** HACKSTAGE 2026, București. Prejurizarea e azi, de la 20:00: 3 minute de demo pe laptop, plus 2 minute de întrebări. Juriul judecă ce vede cu ochii. Criterii: Impact 30, Funcționalitate 25, Originalitate 20, Aplicabilitate 15, Prezentare 10.
- **Organizatori și parteneri HACKSTAGE:** Global Records Group, Selly Media Network, NIBIRU, Beach, Please!.
- **Sponsor oficial:** **Coca-Cola**. Organizatorii au cerut să-l integrăm și ne-au dat acordul. Folosim logo-ul real: `public/demo/coca-cola-logo.svg`.
- **Casa de discuri:** **Global Records**.
- **Artiștii (doar ei, nu adaugi alții):** **Alex Velea, Zodier, Irina Rimes, AMI**, cu pozele oficiale ale clipurilor (din Radar, `cast[id].thumbnail`).
- **Echipa FAIMA (MrPLENTY):** A (motorul, datele, unirea), **Astra 6.3 (tot designul și toată mișcarea)**, Fable 5.2 (materialele pentru juriu).

## 2. Ideea blocată (lock-in făcut, challenge Brand Partnerships). Nu se schimbă.
> FAIMA transformă campaniile de brand într-un campionat anual între artiști, cu finala la Gala FAIMA. Brandul (ex. Coca-Cola) lansează din aplicația lui o provocare plătită; artiștii unei case de discuri o acceptă din aplicația lor și se întrec pe vizualizări și engagement, iar fanii participă gratuit. FAIMA ține bugetul, drepturile și aprobările. Câștigătorul fiecărui duel ia următorul contract și puncte pentru trofeu. Toți câștigă: artiștii bani și premii, brandurile engagement real, platformele trafic zilnic, iar FAIMA o taxă din fiecare campanie.

**Fraza demo-ului:** brandurile plătesc, artiștii se bat, fanii decid, Gala încununează.

## 3. END GOAL: GALA FAIMA (ultimul ecran și sensul întregului demo)
Sezonul durează 365 de zile și se termină cu **Gala FAIMA**, unde cei mai buni ai anului primesc trofeele. Gala îi satisface pe toți:
- **Artiștii:** bani, contracte și TROFEUL. Le dovedesc tuturor că au fost cei mai buni ai anului (ego-ul).
- **Brandurile:** engagement real și campaniile lor pe scenă. Revin la câștigători.
- **Casa de discuri:** artiștii ei cresc.
- **Platformele:** trafic zilnic.
- **Fanii:** participă gratuit, decid cursa și își văd câștigătorii pe scenă.
- **FAIMA:** încasează zi de zi, din fiecare campanie și fiecare duel.
Trofeele (`season.trophies`): Artistul anului FAIMA · Duelul anului · Engagementul anului · Comunitatea anului.

## 4. Identitatea vizuală EXACTĂ

### 4.1 Sistemul FAIMA (rama demo-ului, bara de jos, Gala)
- **Culori:** fundal `#121019`, panou `#1B1824`, linie `#2E2A3A`, text `#EEEBF4`, text secundar `#A49FB3`, roșu FAIMA `#FF4D61`, auriu `#E2B54A`, verde `#7FD497` (din `C` în `@/lib/ui` și variabilele din `components/app/app.css`).
- **Fonturi:** **Anton** pentru titluri (majuscule, mari) și **Figtree** 400/600/700 pentru text (`import { display, body } from "@/lib/fonts"`).
- Etichetele cifrelor: observat = verde, estimat = auriu, simulat și exemplu = roșu (componenta `Tag`).

### 4.2 Aplicația Coca-Cola (STÂNGA)
| | Valoare exactă |
|---|---|
| Logo | `/demo/coca-cola-logo.svg` (roșu pe alb sau alb pe roșu) |
| Culori | primary `#F40009`, ink `#FFFFFF`, surface `#1A0B0D`, accent `#FFD23F` |
| Font | **Plus Jakarta Sans** 600/800 → `style={appFont("brand")}`. Fontul oficial TCCC Unity e privat și NU se folosește. |
| Profil | „Coca-Cola” · „Sponsor oficial · HACKSTAGE 2026 · România” |
| Tagline (AI) | „Momente de vară, împărțite cu fanii.” |
| Meniu | Campaniile mele · Provocări · Artiști · Duel live · Banii · Rapoarte |
| Provocări propuse (AI) | **Vara în 15 secunde** (Artiștii încep refrenul, fanii îl termină.) · Refrenul de la mare · Duetul cu fanii |
| Eticheta sursei | `brandApp.source`: „AI live” sau „reguli” |

### 4.3 Aplicațiile artiștilor (DREAPTA), câte una pentru fiecare, create de AI
| Artist (`id`) | Culori (primary / accent / surface) | Font (`appFont(id)`) | Stil | Titlul aplicației | Cum abordează provocarea | Cardul de share |
|---|---|---|---|---|---|---|
| **Alex Velea** (`mara`) | `#F5B83D` / `#5BC0F8` / `#141A24` | **Bricolage Grotesque** 700/800 | solar, dansant, de stadion | Sezonul solar | refrenul pe ritm de vară, cu un duet cu fanii | „Locul 1 în sezonul FAIMA” · „Duelul Coca-Cola: câștigat. Urmează Gala.” · #FAIMA |
| **AMI** (`elia`) | `#FF5FA2` / `#FFD1E6` / `#1E1020` | **Pacifico** | pop, luminos, direct | Sezonul pop | varianta ei, cu un vers nou | „În cursa pentru trofeul FAIMA” · „Am condus duelul Coca-Cola din prima oră.” |
| **Zodier** (`vlad`) | `#4D7CFF` / `#00E5C3` / `#0B1020` | **Space Grotesk** 500/700 | urban, live, energic | Sezonul live | un clip live din concert | „În cursa pentru trofeul FAIMA” · „Clipul live care a ținut ritmul.” |
| **Irina Rimes** (`lia`) | `#9B6BFF` / `#7FE0D2` / `#140F22` | **Playfair Display Italic** 700 | intim, acustic, poetic | Sezonul acustic | refrenul acustic | „În cursa pentru trofeul FAIMA” · „Varianta acustică a refrenului de vară.” |

Datele vin din `artistApps[id]`. Telefonul din demo e al lui **Alex Velea** (`mara`), care câștigă duelul.

**TOȚI cei 4 artiști își au designul lor pe ecran, nu doar Alex Velea.** Oriunde apare un artist în stânga, apare în culoarea (`theme.primary`) și în fontul lui (`appFont(id)`): pozele de la pasul 2, portretele care primesc oferta (6–7), rândurile duelului (9), clasamentul sezonului (10), portretele de la Gala (12). La **Gala (12)**, pe lângă telefonul lui Alex Velea, se văd și **cele 4 carduri de share 9:16**, unul pentru fiecare artist, în culorile și fontul lui (`artistApps[id].shareCard`): fiecare are aplicația lui cu care se laudă pe social media. Poza e mereu cea oficială (`cast[id].thumbnail`). Pe portrete nu generezi și nu modifici fețe.

## 5. Cei 12 pași: textul exact și ce se vede (sub 3:00)
Textele (`title`, `caption`, `why`) vin din motor; NU le rescrii în cod.

| # | Ora | Titlu | Caption | De ce FAIMA | Scrie „ca un om” | Apasă |
|---|---|---|---|---|---|---|
| 1 | 00:00 | Coca-Cola intră în FAIMA | Brand mare, verificat și aprobat. AI-ul îi creează aplicația personalizată. | Fiecare brand primește aplicația lui, gata să lanseze provocări către artiști. | – | – |
| 2 | 00:14 | Pe cine sunăm? | Ce clipuri Global câștigă vizualizări cel mai repede? | Ritmul observat pe YouTube ajută la selecție. | – | – |
| 3 | 00:30 | Vara în 15 secunde | Coca-Cola aprobă postarea organică. Bugetul: 50.000 €. | Aprobarea rămâne legată de această versiune. | – | Aprobă postarea organică |
| 4 | 00:46 | Două cuvinte în plus | Reclamă plătită, 14 zile. Cu A: 52.000 €. Aprobarea se anulează. | Cu A, depășirea de 2.000 € blochează lansarea. | Și 14 zile de reclamă plătită. | Reclamă plătită, 14 zile |
| 5 | 00:58 | Schimbăm înregistrarea | Cu B, drepturile sunt incluse. Revenim la 50.000 €. | Versiunea nouă cere aprobări noi. | – | Înregistrarea B |
| 6 | 01:08 | Din brief pe telefon | Coca-Cola trimite „Vara în 15 secunde” celor 4 artiști. | Artistul vede provocarea și condițiile împreună. | Vara în 15 secunde. Publicul încheie ultimele 3. Postare + 14 zile de reclamă plătită · Înregistrarea B. | Trimite oferta și provocarea |
| 7 | 01:22 | Putem lansa? | 4 artiști au acceptat. Campania are 0 aprobări. | Participarea și lansarea se aprobă separat. | – | Accept (pe telefon) |
| 8 | 01:34 | Cine dă undă verde? | Toate cele 4 roluri aprobă aceeași versiune. Campania e confirmată. | Managerul vede când poate porni campania. | – | Aprobă campania |
| 9 | 01:46 | Duelul: cine aduce mai mult? | Campania e live. Cei 4 se bat pe vizualizări, engagement și continuări. | Câștigătorul duelului primește contractul următor. | – | – |
| 10 | 02:10 | Unde merg banii? | 50.000 € în total. Taxa brută FAIMA e 10.000 €. | Onorariile trec prin contractele existente. Fanii nu plătesc. | – | – |
| 11 | 02:24 | Câștigătorul semnează. Banii revin. | Coca-Cola comandă lansarea următoare cu câștigătorul duelului. | Taxa primei campanii · 10.000 € brut. A doua comandă, în simulare. | – | Comandă lansarea următoare |
| 12 | 02:36 | Gala FAIMA: toată lumea câștigă | Platformele primesc engagement, artiștii primesc bani, iar banii din joc îi pun să se bată. | La final, fiecare vrea trofeul acasă. De aici intră banii. Cu ce brief începem? | – | – |

Eticheta permanentă (sus, mereu vizibilă): **„Scenariu demonstrativ · Campanie, buget și răspunsuri simulate · Fără acord comercial atribuit · Nicio sumă atribuită unui artist”**.
Formula duelului (pe ecran la pasul 9): **„Scor FAIMA = vizualizări ÷ 100 + 10 × continuările fanilor + 20 × engagement %”**.

## 6. Coregrafia: ce face fiecare pas (EROUL + MIȘCAREA)
| # | STÂNGA (aplicația Coca-Cola) | DREAPTA (telefonul lui Alex Velea) |
|---|---|---|
| 1 | Roșul `#F40009` inundă ecranul dinspre centru (clip-path circle, 700 ms). Logo-ul apare cu scale .9→1 și fade. Cele 4 bife ale înscrierii (`brandApp.onboarding`) se aprind la 250 ms una după alta. Apoi aplicația se ASAMBLEAZĂ: bara de sus, meniul și tagline-ul gigant cu kinetic type, iar cele 3 provocări urcă în cascadă. | Profilul: coperta cu poza full-bleed (Ken Burns lent, 1,04→1), numele în `appFont("mara")`, „Locul 4 în sezon”, punctele care se numără, insigna, raftul cu trofee și „Gala FAIMA · 364 de zile”. |
| 2 | Radarul casei de discuri: 4 poze mari în cascadă (100 ms), cifrele „vizualizări pe oră” se numără (CountUp), curbele se desenează (DrawCurve). Eticheta „observat” și sursa „YouTube, canalele oficiale Global Records”. | Profilul rămâne, puțin estompat (focus pe stânga). |
| 3 | Campania „Vara în 15 secunde”: cifra-erou **50.000 €** (160 px) se numără de la 0. Cursorul merge la „Aprobă postarea organică” și apasă; bifa brandului se aprinde. | – |
| 4 | Se scrie „Și 14 zile de reclamă plătită.”, iar **50.000 se transformă în 52.000 €** (aceeași cifră, roll pe cifre). Cifra devine roșie, tremură 2× (translateX ±6 px), aprobarea se „rupe” (linie tăiată). „+2.000 € peste plafon”. | – |
| 5 | Cursorul apasă „Înregistrarea B”: **52.000 → 50.000 €** în verde, cip-ul versiunii se întoarce ca o carte (rotateY) pe „v3”, aprobările se golesc la 0/4. | – |
| 6 | Se scrie provocarea, apoi „Trimite”: **linia ofertei zboară** (SVG path, stroke-dashoffset, 650 ms) din aplicația Coca-Cola spre cele 4 portrete, iar pe fiecare apare „Ofertă primită”. | Story-ul provocării intră de jos (translateY 100%→0), pe roșu Coca-Cola: „VARA ÎN 15 SECUNDE”, condițiile dedesubt, butonul mare „Accept”. |
| 7 | Ștampilele „ACCEPTĂ” cad pe cele 4 portrete la 300 ms una după alta (scale 1.6→1, rotate −8°, umbră). Eroul: **„Participare 4/4 · Campanie 0/4”**. | Cursorul apasă „Accept”: ștampila „ACCEPTAT” cade cu impact, apoi insigna „Provocarea Coca-Cola acceptată”. |
| 8 | 4 sigilii (brandul, managerul, partenerul, titularul drepturilor) se aprind pe rând, apoi ștampila mare **„CONFIRMATĂ · VERSIUNEA 3”**. | „Campania e confirmată. Intri în duel.” |
| 9 | **DUELUL, ca o transmisie sportivă TV:** 4 rânduri cu poze, CIFRA MARE = `score` (puncte FAIMA), vizualizări, engagement și continuări mici dedesubt. Un cadru la 1,7 s (`duel.frames`); la fiecare depășire rândul urcă (translateY, 700 ms) cu flash pe rând. Feed-ul (`duel.feed`) e un ticker live. La final cade coroana pe locul 1: „Alex Velea · semnează contractul următor”. | „Duel în curs”: locul live 4 → 3 → 2 → **1** (cifra uriașă), apoi coroana, confetti, „Ai câștigat duelul · Locul 1 în sezon · 1.490 de puncte”. |
| 10 | Bara de 50.000 € se desface animat în 24.000 talente · 6.000 comunități · 5.000 premiu · 5.000 producție · **10.000 taxa FAIMA**. Eroul: **„0 € plătesc fanii”**. | **Telefonul se ascunde** (nicio sumă lângă un artist). În locul lui, clasamentul sezonului (locurile și punctele, fără sume). |
| 11 | „Coca-Cola comandă lansarea următoare”: cardul auriu „Contract nou” zboară spre Alex Velea; **„+10.000 € brut FAIMA”** cu eticheta „exemplu”. | Ștampila aurie „CONTRACT NOU”, +1 contract (2), locul 1 în sezon. |
| 12 | **GALA FAIMA:** fundal întunecat, două conuri de lumină de scenă, trofeul auriu, „GALA FAIMA” în Anton uriaș, cele 4 portrete în cascadă, apoi cele 4 câștiguri (platformele: engagement · artiștii: bani · competiția: banii în joc · ego-ul: trofeul acasă) și „Fanii nu plătesc nimic. Cu ce brief începem?”. | **Cardul de share 9:16** în culorile și fontul lui Alex Velea: poza, „Locul 1 în sezonul FAIMA”, „Duelul Coca-Cola: câștigat. Urmează Gala.”, #FAIMA, butonul „Distribuie pe story”. |

## 7. Mișcarea textelor (bara de jos și titlurile)
- **Intrare:** titlul pe cuvinte (fiecare cuvânt translateY 24 px→0, opacity 0→1, decalaj 40 ms, 420 ms). Caption-ul intră la +250 ms (un singur bloc). „De ce FAIMA” intră la +600 ms, cu bara verde din stânga care crește.
- **Ieșire:** totul iese împreună în 200 ms (opacity→0, translateY −12 px) înainte să intre pasul nou.
- **Scrierea „ca un om”:** ~30 ms pe literă, maximum 1,5 s pe câmp, cu caret care clipește. Apoi cursorul (o săgeată albă cu umbră) merge spre buton în 450 ms (ease-out), butonul se apasă (scale .96, 120 ms), apoi se face pasul în motor.
- **Cifrele:** se numără (CountUp, 600–900 ms) sau trec cifră cu cifră (roll) când se schimbă valoarea. Niciodată nu sar.
- **Tokens:** easing `cubic-bezier(.2,.8,.2,1)`, durate 200 / 420 / 700 ms. `prefers-reduced-motion`: fără mișcare, conținutul apare direct.

## 8. Datele (toate din `GET /api/demo/script`)
`steps[]`, `current`, `brand`, `brandProfile` (name, color, ink, **logo**, role, market), `brandApp` (onboarding, theme, font, tagline, tone, audience, challenges, sections, source), `artistApps[id]` (theme, font, vibe, headline, challengeSpin, shareCard, source), `cast[id]` (name, thumbnail, viewsPerHour), `season` (rows: rank, points, badges, contractsWon, streakDays; trophies), `duel` (frames: rows cu views, engagement, continuations, **score**, rank; feed; formula; winner), `label`.
`POST {}` = pasul următor · `{"to":n}` = sari la pasul n · `{"reset":true}` = de la zero. Fonturile: `appFont("brand" | "mara" | "elia" | "vlad" | "lia")` din `@/lib/fonts`.

## 9. Fișierele tale și pornirea
- **Scrii DOAR în:** `components/app/`, `app/app/demo/`, `app/app/artist/`, `app/app/layout.tsx`, `app/app/page.tsx`, `app/globals.css`. NU atingi `lib/` și `app/api/` (sunt ale lui A).
- **Pornire:** despachetezi zip-ul A într-un folder NOU. Dacă ai lucrat la telefon după 18:41, copiezi peste folderul tău `app/app/artist/`. Apoi `pnpm install`, `pnpm dev` și deschizi http://localhost:3000/app/demo (R = de la capăt, → = Următorul).
- **Telefonul** e montat în `/app/demo` ca `<ArtistPhone artistId={artistId} status={...} onAccept={...} pressed={...} />` și pe tot ecranul în `/app/artist?demo=1`.

## 10. Regulile care nu se negociază
Cei 12 pași și textele nu se schimbă. Prezentatorul apasă doar „Următorul”. Eticheta „Scenariu demonstrativ” stă mereu pe ecran. Fiecare cifră are eticheta ei. Nicio sumă lângă un artist. Niciun refuz pus pe seama unui artist (fără „Refuz” în modul ghidat). Fanii nu plătesc niciodată. Doar cei 4 artiști. Totul încape în 1440×900, fără scroll, sub 3:00.

## 11. Decizii deja luate (nu întrebi, aplici)
1. Logo-ul Coca-Cola: DA, cel din `public/demo/coca-cola-logo.svg`. Acordul e primit.
2. Fontul oficial Coca-Cola (TCCC Unity): NU (privat). Folosești Plus Jakarta Sans.
3. Logourile sau fonturile oficiale ale artiștilor: NU există public. Fiecare are fontul din tabelul 4.3.
4. Ce telefon arăți: al lui Alex Velea (`mara`), pe tot parcursul.
5. Poți schimba layout-ul, culorile FAIMA, componentele și mișcarea: DA, tot ce e vizual e al tău.
6. Poți schimba textele pașilor: NU (vin din motor). Etichetele mici din interfață (butoane, titluri de secțiuni): DA.
7. Dacă o dată lipsește din API: folosești valoarea din acest document și îi scrii lui A într-o propoziție în zip (`app/app/demo/NOTE-PENTRU-A.md`).
8. AI-ul (Gemini) e pe cota epuizată, deci `source` = „reguli”. Afișezi eticheta exact cum vine.
9. Animații grele (WebGL, video): NU. CSS și SVG, fluide pe laptop.
10. Sunet: NU.
11. Pasul `banii` (10): telefonul ascuns. Pasul `gala` (12): cardul de share pe telefon.
12. Dacă nu termini tot: prioritatea e 1 → 9 → 12 → 6/7 → restul.

## 12. GATA CÂND și termene
- 12 pași doar cu „Următorul”, 1440×900, fără scroll, fiecare pas cu erou și mișcare. Telefonul e sincron. `npx tsc --noEmit` și `npx eslint` sunt curate. Apoi `bash scripts/zip.sh C`.
- **19:15:** primul zip C (ce ai). **19:35:** zip C final. La 20:00, prejurizarea.
