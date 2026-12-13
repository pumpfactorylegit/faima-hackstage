# END-GOAL-FINAL — aplicația FAIMA, nivel Bugatti, la 21:00 (ținta 20:00)

**Regula numărul 1: juriul judecă ce vede cu ochii.** Evaluatorii trec pe la noi și decid finala din ce văd pe ecran în câteva minute. Câștigă o aplicație care arată excepțional și merge, nu o listă de funcții. Creierul e gata și verificat (59 de scenarii). **Acum facem fața.**

**Încrederea:** documentul e minimul. Fiecare agent are voie, și e rugat, să facă mai bine decât scrie aici, dacă ține de regula 1 și de regulile de la final. Ce schimbi notezi în HANDOFF.md.

---

## Ce vede juriul la 21:00: povestea „Cât valorează un «da»?” în `/app`, 3 minute, fără să ieși din aplicație
1. **Casa de discuri** (Global Records): artiștii cu ritm acum, pe date reale. **Curbele se desenează** când intri.
2. **Bursa:** un brand caută o echipă; FAIMA propune „Sonia și Tudor” și **spune de ce** (memoria colaborărilor).
3. **Brandul cere reclamă plătită:** **cifra sare** la 52.000 €, **aprobarea cade vizibil**; cu înregistrarea B, cifra coboară la 50.000 €, iar **versiunea se întoarce** (v1 → v2).
4. **Oferta pleacă spre fiecare artist:** **linia zboară** spre fiecare card, pe rând, iar **ștampila** cade: „Acceptă”. Vlad refuză: **cardul tremură, numele se taie**, Tudor intră și acceptă. „4 din 4”.
5. **Campania se aprobă:** cele două etape se văd (artiștii, apoi campania). Ștampila finală: „Confirmată, versiunea 2”.
6. **Unde merg banii:** **totalul se desface** în bucăți: talentele prin contracte, comunitățile, taxa FAIMA (venit brut). Fanii plătesc 0.
7. **Fanul, de pe telefonul unui jurat:** contribuie, iar **bara crește pe ecranul mare** în sub 2 secunde.
8. **Închiderea:** „Beach, Please! aduce lumea în România 5 zile pe an. NIBIRU, 74 de zile. FAIMA, în fiecare zi.” și pilotul cu o casă de discuri.

**Dacă un pas nu e gata la 20:30, iese din demo.** Scena `/stage/*` (11 ecrane) îl acoperă.

## Specificația de mișcare (aceeași peste tot; „wow” înseamnă precis, nu mult)
| Moment | Mișcarea | Durată |
|---|---|---|
| Oferta pleacă | linie SVG care se desenează de la brand la card (`stroke-dashoffset`), pe rând | 500 ms pe artist, pauză 150 ms |
| Ștampila | scale 1.6 → 1, rotire −8°, ușoară umbră | 180 ms, ease-out |
| Refuzul | shake orizontal 3 cicluri, apoi linie de tăiere peste nume | 300 ms + 250 ms |
| Înlocuitorul | intră de jos, fade + slide 16 px | 400 ms |
| Cifra care se schimbă (bani, total) | numărătoare (`CountUp` / `useSpring` existent) | 600 ms |
| Aprobarea care cade | bifele dispar pe rând, de la dreapta | 80 ms între ele |
| Versiunea nouă | chip-ul se întoarce (rotateX) v1 → v2 | 350 ms |
| Banii se desfac | bara totalului se împarte în segmente cu lățime animată | 700 ms |
| Curbele Radarului | se desenează de la stânga la dreapta | 900 ms, decalat 80 ms |
| Bara fanului | crește cu arc; la prag, puls auriu + ștampila „Finalul comun e deblocat” | 500 ms |
Fără tranziții între pagini (cel mult fade 120 ms). **„Reduce motion” respectat peste tot.** Fără confetti, fără efecte de umplutură.

## Designul (criterii verificabile)
- Același limbaj ca scena: noaptea FAIMA (`app/stage/stage.css`), Anton și Figtree, fonturile locale (merge fără internet).
- Elementul-semnătură: **oferta care zboară și ștampila**. Restul e liniștit.
- Fără kitul generic: fără numerotări decorative, fără majuscule peste tot, fără umbre și gradienți de umplutură.
- Fiecare cifră are eticheta ei (observat / estimat / simulat / exemplu), la fel peste tot.
- Arată perfect pe **1440×900** (proiector și laptop) și pe **375×812** (telefonul juratului). Contrast bun pe proiector.

---

## A — laptopul A (Opus 5.5): creierul, kitul de mișcare, casa de discuri, fanul, unirea
**Gata înseamnă:** Fable asamblează aplicația din piesele mele, fără să mai scrie animații de la zero, iar la 20:00 unesc totul și garantez că merge.
1. **17:30 — kitul de mișcare `lib/ui/`** (piese gata, cu „reduce motion”, pe culorile FAIMA): `Stamp` (ștampila), `OfferFlight` (linia care zboară + cardurile, condusă de `GET /api/events`), `CountUp`, `MoneySplit` (totalul care se desface), `VersionChip` (v1 → v2), `DrawCurve` (curbele Radarului), `LiveBar` (bara cu prag și puls), `Tag` (etichetele). Fiecare cu un exemplu de folosire în capul fișierului.
2. **18:00:** `/app/label` (gata) și `/app/fan`, refăcute pe kit.
3. **18:30:** `pnpm rehearse` exact pe povestea de mai sus.
4. **Oricând:** un endpoint cerut de Fable, în cel mult 20 de minute.
5. **20:00–20:30, unirea finală și controlul:**
   - `tsc`, lint, `check`, `rehearse`, toate verzi;
   - toate rutele `/app/*` și `/stage/*` răspund 200;
   - povestea parcursă de mână pe 1440×900 și pe 375×812;
   - zip-ul final.

## Fable 5.2 — laptopul B: aplicația și designul
**Gata înseamnă:** `/app` spune povestea de mai sus, cu mișcarea din specificație. O captură din aplicație arată ca un produs, nu ca un prototip.
1. **17:30, scheletul `/app`:**
   - `app/app/layout.tsx`: antetul FAIMA, ziua din 365, navigarea pe roluri (Brand, Artist, Casa de discuri, Fan);
   - `app/app/page.tsx`: alegerea rolului, cu povestea într-o frază.
2. **18:30, `/app/brand`**, pașii 2–6 din poveste, cu kitul `lib/ui/` (sau mai bine, dacă poți):
   - `POST /api/launches/nova-1/team {usage, track}`;
   - `invite` / `respond`, cu animația din `GET /api/events`;
   - `approve {who, version}` (la 409 arăți „oferta s-a schimbat”);
   - `GET /api/launches/nova-1/report` → `money`;
   - `POST /api/offers/cerere-1`.
3. **19:30:** `/app/artist` (oferta primită → ștampila „Accept” / „Refuz” → brief → pitch), plus `/app/label` și `/app/fan` ale lui A legate în navigare.
4. **20:00:** zip-ul final. Între 20:00 și 21:00, doar finisaj și bug-uri.
5. Folderele tale: `app/app/` (fără `label/`, `fan/`), `components/app/`. Scena primește doar bug-uri.

## Astra 6.3 — vocea, scriptul, verificarea
**Gata înseamnă:** fiecare ecran are textele lui, iar vorbitorul are povestea în 3 minute pe ecranele reale.
1. **17:30, `APP-TEXTE.md`:**
   - textele pentru fiecare pas al poveștii (titlu, buton, textul ștampilei, ce apare după), pe `/app`, `/app/brand`, `/app/artist`, `/app/label`, `/app/fan`;
   - stările goale și erorile, inclusiv 409 („oferta s-a schimbat”) și „așteaptă acceptul artiștilor”.
2. **19:00, scriptul pe aplicație:** discursul tău „Cât valorează un «da»?”, mutat pe `/app`. Pentru fiecare moment: ce spune vorbitorul, ce apasă operatorul, ce mișcare trebuie să se vadă înainte să vorbească. Sub 3:00, cu 1 minut rezervă.
3. **19:30:** răspunsurile de juriu, actualizate. Limitele reparate devin funcții: campania așteaptă artiștii; o versiune veche e refuzată.
4. **20:30:** verifici capturile aplicației: orice cifră fără etichetă, orice text care nu e adevărat în cod.
5. **După 21:00:** scriptul video (internaționalul) și textul de trimitere (Art. 5.2).

---

## Ceasul
| Ora | Ce |
|---|---|
| 17:30 | Kitul de mișcare (A), scheletul `/app` (Fable), `APP-TEXTE.md` (Astra) |
| 18:30 | `/app/brand` merge cap-coadă (Fable); `/app/fan` + rehearse (A) |
| 19:00 | Scriptul pe aplicație (Astra) |
| 19:30 | `/app/artist` + navigarea completă (Fable); zip-uri |
| 20:00 | **Unirea finală (A) → aplicația demonstrabilă** |
| 20:00–20:45 | 3 repetiții cronometrate, finisaj, bug-uri |
| **21:00** | **Gata. Înghețat.** Doar bug-uri până la 02:00 |

## Regulile (nu se negociază)
- Brandul, talentele din scenariu și fanii sunt fictivi și marcați. Artiștii Global reali apar **doar** la casa de discuri / Radar, fără prețuri și fără oferte pe ei.
- Fiecare cifră are etichetă. Fără prețuri pe oameni. Fanii nu plătesc niciodată.
- Ideea v5.1 e înghețată; internaționalul doar în video.
- Fiecare scrie doar în folderele lui. `lib/types.ts`: doar câmpuri opționale, anunțate.

## Bifat de om la 21:00
- [ ] Povestea cap-coadă în `/app`, cu toate mișcările din specificație
- [ ] Telefonul unui jurat mută bara pe proiector
- [ ] AI 4/4, `check` și `rehearse` verzi
- [ ] 3 repetiții sub 3:00
- [ ] O captură din `/app` arată ca un produs gata de lansare
