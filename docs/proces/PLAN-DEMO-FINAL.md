# PLANUL DEMO-ULUI FINAL (de la 18:00, decis de om). Are prioritate peste orice alt document.

## 0. IDEEA BLOCATĂ (lock-in făcut de căpitan, 12 dec, înainte de 18:15). Challenge: **Brand Partnerships**. Construim DOAR pe ea; dacă o schimbăm complet, echipa e descalificată.
> FAIMA transformă campaniile de brand într-un campionat anual între artiști, cu finala la Gala FAIMA. Brandul (ex. Coca-Cola) lansează din aplicația lui o provocare plătită; artiștii unei case de discuri o acceptă din aplicația lor și se întrec pe vizualizări și engagement, iar fanii participă gratuit. FAIMA ține bugetul, drepturile și aprobările. Câștigătorul fiecărui duel ia următorul contract și puncte pentru trofeu. Toți câștigă: artiștii bani și premii, brandurile engagement real, platformele trafic zilnic, iar FAIMA o taxă din fiecare campanie.

**Fraza de reținut:** brandurile plătesc, artiștii se bat, fanii decid, Gala încununează.

## 1. Ce vede juriul: două aplicații, nu o poză
- **STÂNGA = aplicația Coca-Cola.** Când Coca-Cola intră în FAIMA, are aplicația ei, personalizată: profil cu avatar în culoarea brandului (roșu `#F40009`, inițialele „CC” sau numele în fontul FAIMA), „Sponsor oficial · HACKSTAGE 2026”, campaniile ei, bugetul, artiștii cu care lucrează. **Fără logo oficial** (marcă înregistrată), până nu-l dau organizatorii. Datele: `brandProfile` din `GET /api/demo/script`.
- **DREAPTA = aplicația artistului (o face ASTRA 6.3, modelul creativ: mișcare, invenție).** Artiștii sunt creativi, deci aplicația lor trebuie să fie creativă, ceva ce le place să folosească: copertă cu poza oficială, locul în clasamentul sezonului, puncte, insigne, seria de zile, contracte câștigate, raftul cu trofee și numărătoarea până la Gala. Provocarea vine ca un story. „Accept” se dă cu ștampilă. În duel își vede locul live, iar la victorie primește coroana și „Contract nou”. **Nicio sumă lângă artist.** Datele: `season.rows[]` din `GET /api/demo/script`.
- **JOS:** titlul pasului, textul care intră și iese, „De ce FAIMA” și butonul „Următorul”. Prezentatorul apasă doar „Următorul”.

## 2. Coregrafia: 12 pași, sub 3:00 (cine face mișcarea)
| # | Ora | Pasul | STÂNGA, aplicația Coca-Cola (Fable) | DREAPTA, aplicația artistului (Astra 6.3) | Mișcarea „ca un om” |
|---|---|---|---|---|---|
| 1 | 00:00 | **Coca-Cola intră în FAIMA** | **Înscrierea, cu mișcare:** „Coca-Cola s-a înscris” → „Brand verificat ✓” → „Aprobat de FAIMA ✓” → „AI-ul îi creează aplicația”, apoi ecranul gol se transformă în aplicația Coca-Cola: culoarea brandului se revarsă, profilul, tagline-ul, meniul (`sections`) și cele 3 provocări propuse de AI apar pe rând (`brandApp`) | Profilul lui Alex Velea: locul 4 în sezon, puncte, insigne | ~4 s de asamblare, apoi aplicația stă |
| 2 | 00:14 | Pe cine sunăm? | Radarul casei de discuri: pozele mari, cifrele observate se numără (CountUp, DrawCurve), sursa YouTube | Același profil | Cifrele se numără |
| 3 | 00:30 | Vara în 15 secunde | Campania nouă în aplicația Coca-Cola: 50.000 €, aprobarea organică | „Ceva vine…” (fără ofertă încă) | Cursorul apasă „Aprobă postarea organică” |
| 4 | 00:46 | Două cuvinte în plus | 52.000 €, chenar roșu, aprobarea cade | – | Scrie „Și 14 zile de reclamă plătită.”, apasă butonul |
| 5 | 00:58 | Schimbăm înregistrarea | 50.000 €, versiunea 3, aprobări 0/4 | – | Apasă „Înregistrarea B” |
| 6 | 01:08 | Din brief pe telefon | Scrie provocarea, „Trimite”: linia ofertei zboară spre cele 4 poze | Provocarea intră ca un story: „Vara în 15 secunde”, condițiile sub ea | Scriere literă cu literă, linia zboară |
| 7 | 01:22 | Putem lansa? | „Participare 4/4 · Campanie 0/4”, ambele la vedere | „Accept” → ștampila, +insigna „Provocarea Coca-Cola acceptată”. **Fără „Refuz” în modul ghidat** | Cursorul apasă „Accept” pe telefon, ștampilele cad pe rând |
| 8 | 01:34 | Cine dă undă verde? | 4/4 aprobări, „Confirmată, versiunea 3” | „Campania e confirmată, intri în duel” | Apasă „Aprobă campania” |
| 9 | 01:46 | **DUELUL** | `DuelRace` (A, gata): clasamentul se reordonează live, cifrele cresc, fluxul „cine a postat ce”, coroana pe locul 1 | Locul live al artistului: 4 → 3 → 2 → **1**, coroană, confetti | Totul se joacă singur (~15 s) |
| 10 | 02:10 | Unde merg banii? | Defalcarea: 50.000 €, 10.000 € brut FAIMA, 0 € plătesc fanii | **Telefonul se ascunde** (nicio sumă lângă un artist): în locul lui, clasamentul sezonului fără sume | Banii se desfac (MoneySplit) |
| 11 | 02:24 | Câștigătorul semnează. Banii revin. | „Coca-Cola comandă lansarea următoare”, +10.000 € brut FAIMA, eticheta „exemplu” | Alex Velea: „Contract nou” (ștampilă aurie), +1 contract, locul 1 în sezon | Apasă „Comandă lansarea următoare” |
| 12 | 02:36 | **Gala FAIMA: toată lumea câștigă** | `GalaFinal` (A, gata): trofeul, cei 4 artiști, cine ce câștigă (platforme, artiști, competiție, ego), „Cu ce brief începem?” | Raftul cu trofee și numărătoarea până la Gala | Cardurile intră pe rând |

Eticheta „Scenariu demonstrativ” stă mereu pe ecran. Fiecare cifră are eticheta ei: observat, estimat, simulat sau exemplu.

## 3. Contractele de date (A le-a făcut, 18:00)
`GET /api/demo/script` întoarce acum:
- `steps`, `current`, `brand`, `cast` (poza, numele, cifra observată), `label`;
- `brandProfile`: `{ name, initials, color, ink, role, market, bio, label }`;
- `brandApp` (18:20, aplicația creată de AI la aprobare): `{ onboarding[{label,done}], theme{primary,ink,surface,accent}, tagline, tone, audience, challenges[{title,hook}], sections[], source: "AI live" | "reguli" }`. Se generează la R (reset); dacă Gemini tace, vine din reguli, cu eticheta „reguli”. Prima provocare e mereu „Vara în 15 secunde”.
- `duel`: `{ rows, winner, labels, feed, frames, overtakes }`;
- `season`: `{ day, total, gala, trophies[], leader, label: "simulat", rows: [{ id, name, thumbnail, rank, points, delta, badges[], contractsWon, streakDays }] }`, care se schimbă pe pași: la început conduce AMI; după duel, Alex Velea trece pe locul 1 (+500); după pasul 11 are 2 contracte.

`POST {}` = pasul următor, `{"to":n}` = sari la pasul n, `{"reset":true}` = de la zero. **Înapoi doar arată**: starea nu se mai strică la înapoi și apoi iar înainte (reparat la 17:58).

## 4. Cine ce face (18:12, decis de om: Astra 6.3 = Codex, cel mai puternic pe creativ, mișcare și video)
**ASTRA 6.3 (pe Codex) — CREATIVUL:**
1. DREAPTA: aplicația artistului, creativă, ceva ce le place artiștilor să folosească: `ArtistPhone` în `app/app/artist/Phone.tsx` (contractul e în secțiunea 5), plus `/app/artist?demo=1` pe tot ecranul (pentru un telefon fizic). Toată mișcarea din telefon: povestea provocării, ștampila „Accept”, locul live în duel 4→1, coroana, confetti, „Contract nou” auriu, raftul cu trofee, numărătoarea până la Gala.
2. Video-ul pentru înscriere (20:00–22:00): demo-ul înregistrat, plus partea internațională, care apare doar în video.
3. La 19:45: 2 repetiții cronometrate pe versiunea unită.
Scrie DOAR în `app/app/artist/`. Trimite zip `C` la 18:45 și la 19:30.

**FABLE 5.2 (laptopul B) — STÂNGA și COREGRAFIA:**
1. STÂNGA ca aplicația Coca-Cola personalizată (`brandProfile`).
2. Coregrafia „ca un om” pe toți pașii (cursor, scriere, linia ofertei, ștampile), cu tabelul din secțiunea 2.
3. Fixurile: contorul de la pasul 7, „Refuz” ascuns, telefonul ascuns la `banii`, încadrarea la 1440×900.
4. Montarea `ArtistPhone` (de la Astra) în locul `DemoPhone`, cu `DemoPhone` ca rezervă.
5. Finisajul vizual la `DuelRace` și `GalaFinal` (datele rămân).
Scrie în `app/app/` (fără `artist`, `label`, `fan`) și `components/app/`. Zip `B` la 18:30 și la 19:30.

**A (laptopul A) — CREIERUL:**
1. Motorul și datele (`brandProfile`, `season`, `duel`) și orice endpoint cer Fable sau Astra, pe loc.
2. Textele celor 12 pași (caption și why), aliniate la ideea blocată.
3. Unirile la 18:30, 18:45, 19:30 și 20:00: tsc, lint, check, rehearse, parcurgerea la 1440×900, un singur zip înapoi.
4. HANDOFF și PLAN după fiecare task.

## 5. Contractul telefonului (Astra face, Fable montează)
Fișier: `app/app/artist/Phone.tsx` (folderul Astrei; A îl unește cu `merge-from.sh <zip> C` și îl trimite mai departe lui Fable în zip-ul A).
```tsx
export function ArtistPhone(props: {
  artistId: string;                                  // "mara" = Alex Velea, cheia din cast/season
  status: "none" | "trimisa" | "acceptata";          // din useOfferPlayback (Fable)
  onAccept: () => void;                              // Fable leagă butonul de „ca un om”
  pressed: boolean;                                  // cursorul apasă acum „Accept”
}): JSX.Element
```
- Citește singur `GET /api/demo/script` la fiecare secundă: `current`, `steps[current].id`, `cast`, `season`, `duel`, `brandProfile`, textul provocării (pasul `oferta`, `type.text`).
- Butonul „Accept” are `data-demo-press="Accept"`, ca să-l găsească cursorul lui Fable.
- În pasul `banii` nu se montează (Fable îl ascunde).
- Până ajunge `ArtistPhone`, Fable păstrează `DemoPhone`-ul actual (rezerva).

## 6. Termene
- **18:15:** lock-in făcut de căpitan (textul din secțiunea 0).
- **18:30:** zip B (Fable). **18:45:** zip C (Astra, prima versiune a `ArtistPhone`). A unește de fiecare dată și trimite înapoi un singur zip. A unește și trimite înapoi un singur zip.
- **19:30:** zip B și zip C, complete. A unește.
- **19:45:** Astra face 2 repetiții cronometrate pe versiunea unită.
- **20:00:** demo-ul e gata pentru prejurizare. Între 20:00 și 22:00: materialele (link, video, categoria, ideea).
- După 20:00 se repară doar bug-uri, până la ora încărcării.

## 7. Regulile rămân
Distribuția: Alex Velea, Zodier, Irina Rimes, AMI. Nicio sumă lângă un artist real, niciun refuz pus pe seama unui artist real. Fanii nu plătesc niciodată. Coca-Cola fără logo oficial. Fiecare scrie doar în folderele lui. Ideea e înghețată.
