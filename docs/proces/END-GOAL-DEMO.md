# END-GOAL-DEMO — demo-ul suprem al aplicației FAIMA (gata la 20:00)

**Un singur ecran, împărțit în două. Prezentatorul apasă doar „Următorul”. Aplicația face singură treaba pe ecran: arată cum funcționează și de ce e cea mai bună. La final, banii intră.**
Prejurizarea: 3 minute demo + 2 minute întrebări (BRAIN.md). Juriul judecă ce vede cu ochii.

---

## Ce vede juriul
```
┌──────────────────────────── FAIMA · Cât valorează un «da»? · pasul 8 din 13 ─────────────────────────────┐
│  BRANDUL (laptopul)                                  │  ARTISTUL (telefonul lui Vlad)                     │
│  Nova · v3 · 50.000 €                                │  ┌──────────────┐                                  │
│  ── linia ofertei zboară spre Mara, Vlad, Lia, Elia  │  │ Oferta Nova  │                                  │
│  Vlad ✗ (tăiat, tremură) → Tudor intră               │  │  [Refuz] ←── │  ștampila „Ai refuzat”           │
│  3 din 4 au acceptat. Așteptăm răspunsul lui Tudor.  │  └──────────────┘                                  │
├──────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│  VLAD REFUZĂ · Vlad refuză. Talentul alege ce acceptă. Echipa se reface: Tudor primește oferta.             │
│  De ce FAIMA: Un refuz nu oprește campania: echipa se reface singură, în plafon.          [ Următorul → ]   │
└──────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```
- **Stânga: brandul**, în ecranele reale din `/app/brand` (sau casa de discuri / fanul, după pas).
- **Dreapta: telefonul artistului** (`/app/artist`, la dimensiunea unui telefon), care se schimbă singur după pas: Vlad primește oferta → apasă „Refuz” → Tudor primește oferta → „Ai acceptat”.
- **Jos: bara de prezentare.** Titlul pasului, textul de pe ecran (`caption`), „De ce FAIMA” (`why`) și **„Următorul →”** (sau tasta →). ← înapoi, R de la capăt. Progresul: „pasul 8 din 13”.
- **Mișcarea, doar unde e momentul** (specificația din `END-GOAL-FINAL.md`): linia ofertei, ștampila, refuzul care tremură și se taie, cifra care sare 50.000 → 52.000 → 50.000, versiunea care se întoarce, bifele care cad, banii care se desfac, „Banii intră”.

## ⚡ ACTUALIZARE 17:30 (are prioritate peste tot ce e mai jos)
- **Stânga: Coca-Cola** (`brand` din `GET /api/demo/script`; doar numele, **fără logo**). **Dreapta: artiștii Global reali**: Alex Velea, Zodier, Irina Rimes, AMI, cu **pozele oficiale** (`cast[id].thumbnail`) și cifra observată (`cast[id].viewsPerHour`).
- **11 pași**, nu 13. Nu mai există Bursa, refuzul lui Vlad și Tudor. Artiștii reali **primesc oferta și acceptă**, pe rând; nimeni nu refuză.
- **Pasul cheie, „Oferta și provocarea”:** Coca-Cola **scrie provocarea** literă cu literă („«Vara în 15 secunde». Voi începeți refrenul, fanii îl continuă.”), apasă **„Trimite oferta și provocarea”**, linia ofertei zboară spre cele 4 poze, iar pe telefonul lui Alex Velea **apare provocarea**. Apoi „Accept”, cu ștampila, și ceilalți trei, pe rând (din jurnalul `/api/events`).
- **Protecții obligatorii:** nicio sumă lângă numele sau poza unui artist real (doar totalul și „către talente, prin contractele lor”); pe ecran, mereu, eticheta `label` („Scenariu demonstrativ…”). Restul aplicației rămâne cu personajele fictive.
- **Nivelul:** e un produs Global Records. Demo-ul trebuie să arate ca un story postat de Selly: poze mari, mișcare curată, texte scurte care intră și ies, ritm.

## ⚡ ACTUALIZARE 17:50: DUELUL (player vs player), decis de om
- **12 pași.** Pasul nou, **„Duelul: cine aduce mai mult brandului?”** (`id: "duelul"`, `brandView: "duel"`), vine după aprobare: campania e live, iar **cei 4 artiști se bat între ei** pe vizualizări, engagement și continuări de la fani. Clasamentul se mișcă live. **Câștigătorul semnează următorul contract cu brandul** (pasul următor: „Câștigătorul semnează. Banii revin.”).
- Datele vin din `GET /api/demo/script` → `duel: { rows: [{id, name, thumbnail, viewsPerHour, views48h, engagement, continuations, rank}], winner, labels }`.
- **Ordinea vine din ritmul OBSERVAT** pe YouTube (vizualizări pe oră, public). `views48h` e **estimat** din ritm, iar `engagement` și `continuations` sunt **simulate**. Eticheta fiecărei cifre se vede pe ecran. Câștigătorul de acum: Alex Velea.
- **Fluxul live** `duel.feed[]` (`at`, `name`, `thumbnail`, `text`, `label`): „Alex Velea a postat refrenul provocării”, „AMI a postat varianta ei”, „Zodier a răspuns cu un clip live”… Fiecare apare pe rând (~1 s distanță), cu poza artistului, ca notificările dintr-un story, iar clasamentul se reordonează după fiecare.
- **Pe ecran:** cele 4 poze mari, în cursă (bare sau poziții care urcă și coboară), cifrele numărate, coroana pe locul 1, apoi „semnează”. Fără bani lângă artiști.

## Ce trebuie să vadă juriul în 3 minute (cerința omului, verificabilă)
1. **Utilitatea, clar:** fiecare pas arată o problemă reală a managerului și cum o rezolvă FAIMA (`why`). În 3 minute juriul înțelege: un „da” are condiții, FAIMA le ține sub control, banii intră.
2. **Design frumos:** ecranele reale ale aplicației, în stilul FAIMA, ca un produs gata de lansare. Nimic din kitul generic.
3. **Mișcare curată:** doar mișcările din specificație, fluide (60 fps), fără sacadări, fără efecte de umplutură.
4. **Texte care apar și dispar:** la fiecare pas, titlul și textul **intră** (fade + 12 px de jos, 250 ms) și **ies** la pasul următor (fade, 150 ms). Maximum 2 rânduri de text pe pas, citibile din fundul sălii. Textul vechi nu rămâne niciodată peste cel nou.
5. **Artiștii Global reali:** pe pasul 2, casa de discuri arată artiștii reali din Radar **cu imaginile oficiale ale clipurilor** (`radar.entries[].thumbnail`) și numele lor, mare. Doar aici, fără prețuri, fără oferte pe ei.
6. **Cifre reale:** pe pasul 2, cifrele observate, mari și numărate: vizualizări pe oră (`viewsPerHour`), creșterea de la prima citire (din `series`), câte citiri și câte canale (`radar.readings`, `radar.channels`), cu eticheta „observat” și sursa (YouTube, canalele oficiale Global Records). Cifrele campaniei rămân „exemplu”, iar diferența se vede.

## „Ca un om”: aplicația folosită pe ecran (cerința omului)
La fiecare „Următorul”, înainte ca aplicația să facă pasul, **se vede cum o folosește un om**:
1. **Scrierea:** dacă pasul are `type`, textul apare **literă cu literă** (~30 ms pe literă, cursor care clipește) în câmpul `field`, pe partea `pane` (brandul în stânga, telefonul artistului în dreapta). Ex.: brandul scrie „Și 14 zile de reclamă plătită.”; Vlad scrie pe telefon „Mulțumesc, săptămâna asta nu pot.”
2. **Apăsarea:** dacă pasul are `press`, un cursor se mută lin spre butonul cu eticheta `label` și îl apasă vizibil (scale 0.96 + inel, 150 ms).
3. **Abia apoi** se cheamă `POST /api/demo/script {}`, iar aplicația face pasul real (cifra sare, ștampila cade, echipa se reface).
Fără `type` / `press`, pasul doar arată (ex. casa de discuri, banii). Totul durează sub 2,5 s pe pas, ca demo-ul să încapă în 3 minute. „Reduce motion”: textul apare direct, fără cursor.

## Ce face asta posibil: motorul din creier (gata, laptopul A)
- `GET /api/demo/script` → `{ steps, current }`. **13 pași**, fiecare cu: `id`, `time`, `title`, `caption` (textul de pe ecran), `why` (de ce FAIMA e cea mai bună aici), `focus` (`brand` | `artist` | `both` | `label` | `fan`), `brandView` (`intro` | `label` | `bursa` | `drepturi` | `oferta` | `aprobarea` | `banii` | `final`), `artistId` (al cui telefon e în dreapta), `action` (ce face pasul).
- `POST /api/demo/script {}` → **face acțiunea reală a pasului următor** în creier și îl face curent. `{to: n}` sare la pasul n (face, în ordine, acțiunile sărite). `{reset: true}` pregătește demo-ul de la zero.
- **Pasul curent stă pe server:** brandul (laptopul) și telefonul artistului (alt dispozitiv sau jumătatea dreaptă a ecranului) merg sincron. Fiecare citește `GET /api/demo/script` la ~700 ms.
- Animațiile se conduc din `GET /api/events?since=` (oferta trimisă, acceptă, refuză, înlocuit, toți au acceptat, aprobare, confirmată, montaj, brandul revine).
- **Verificat cap-coadă:** după cei 13 pași, campania e confirmată (v4, 50.000 €, Tudor în locul lui Vlad), venitul FAIMA e 10.000 € brut, Nova revine.

### Cei 13 pași (textele sunt în `lib/demo.ts`; Astra le poate îmbunătăți)
1. Cât valorează un «da»? (amândouă) · 2. Ce vede casa de discuri (Radar real, imaginile oficiale ale artiștilor Global) · 3. De ce tocmai ei? (Bursa, Sonia și Tudor) · 4. Un «da» la postare organică · 5. Reclamă plătită: **52.000 €, aprobarea cade** · 6. Înregistrarea B: **50.000 €** · 7. Oferta pleacă spre fiecare artist (**telefonul lui Vlad o primește**) · 8. **Vlad refuză** (telefonul lui) → Tudor intră · 9. **Tudor acceptă** (telefonul lui) → 4 din 4 · 10. Patru «da». Zero aprobări → campania se confirmă · 11. **Unde merg banii** · 12. **Banii intră. Și revin.** (raportul vinde lansarea următoare; brandul revine → abonament la Club) · 13. Cu ce brief începem? (pilotul + fraza de final).

## „Banii intră, nu ies” (cum o spunem corect)
Pe pașii 11–12, ecranul arată: **brandul plătește 50.000 €** → 24.000 € către talente prin contractele lor (casa de discuri, manager sau agenție) → 6.000 € comunităților → **FAIMA încasează 10.000 €, venit brut** → **brandul revine** (a doua lansare confirmată, abonament la Club propus). Fanii plătesc 0. Totul etichetat „exemplu”. Nu spunem „profit” și nu prezentăm o a doua propunere ca venit recurent sigur (verificarea Astrei).

---

## Cine ce construiește (folderele NU se suprapun)
| Cine | Ce | Folderele lui | Termen |
|---|---|---|---|
| **Fable 5.2** (laptopul B) | **Modul demo**: `/app/demo`, ecranul împărțit, bara de prezentare, „Următorul”, sincronizarea cu motorul, mișcarea. Plus finisajul pe `/app/brand` (secțiunile pe care le arată stânga) | `app/app/` (fără `artist/`, `label/`, `fan/`), `components/app/` | `/app/demo` merge la **18:30**, wow la **19:30** |
| **Codex constructor** (o sesiune nouă, pe o copie separată) | **Telefonul artistului**: `/app/artist` arată perfect la lățimea unui telefon (375 px) și are **modul demo**: `/app/artist?demo=1` urmărește singur `GET /api/demo/script` (al cui telefon, `artistId`) și arată oferta, ștampila „Ai acceptat” / „Ai refuzat”, brief-ul | doar `app/app/artist/` | **18:30**, apoi finisaj |
| **A** (laptopul A) | Motorul (gata), textele și acțiunile pașilor, `/app/label`, `/app/fan`, orice endpoint cerut, **unirile la 18:30 și 19:30, unirea finală la 20:00** | `lib/`, `app/api/`, `app/app/label/`, `app/app/fan/`, `scripts/` | continuu |
| **Astra 6.3** (Codex verificator) | **Textele de pe ecran** (`caption` + `why` pentru fiecare pas) scrise pentru juriu, cronometrul (sub 3:00), verificarea versiunii unite, răspunsurile la întrebări, textul de înscriere | doar documente | textele la **18:00**, verificarea la **19:45** |

## Ceasul
| Ora | Ce |
|---|---|
| 18:00 | Textele pașilor de la Astra → A le pune în `lib/demo.ts` |
| 18:30 | `/app/demo` (Fable) și `/app/artist?demo=1` (Codex) merg cap-coadă; zip-uri → A unește și trimite înapoi |
| 19:30 | Versiunea wow: mișcarea, designul, 1440×900; zip-uri → A unește |
| 19:45 | Astra verifică versiunea unită; 2 repetiții cronometrate |
| **20:00** | **Unirea finală (A) → demo-ul gata.** De la 20:00 prezentăm; după, doar bug-uri |

## Criteriul de la 20:00 (bifat de om)
- [ ] `/app/demo` pe proiector: 13 pași doar cu „Următorul”, fără nicio altă apăsare, în sub 3 minute
- [ ] Dreapta arată telefonul artistului care primește, refuză, acceptă, sincron cu stânga
- [ ] Fiecare pas are titlul, textul și „De ce FAIMA” pe ecran
- [ ] Mișcările din specificație se văd; „reduce motion” respectat
- [ ] La final: banii intră (10.000 € brut FAIMA, brandul revine), etichetat „exemplu”
- [ ] `pnpm check` și `pnpm rehearse` verzi, AI 4/4 la „Pregătește demo-ul”
- [ ] R (de la capăt) pornește curat, oricând

## Regulile (nu se negociază)
Brandul, talentele din scenariu și fanii sunt fictivi și marcați. Artiștii Global reali apar **doar** la casa de discuri (Radar), cu date publice și imaginile oficiale, fără prețuri sau oferte pe ei. Fiecare cifră are eticheta ei. Fanii nu plătesc niciodată. Ideea v5.1 e înghețată (altfel descalificare). Fiecare scrie doar în folderele lui.
**Încrederea:** documentul e minimul. Faceți mai bine dacă servește juriul; notați în HANDOFF ce ați schimbat.
