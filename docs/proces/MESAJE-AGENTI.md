# SINGURUL SCOP PÂNĂ LA 20:00: DEMO-UL `/app/demo`. Restul vine după.

## END GOAL-URILE (cine ce creează pentru demo)
| Cine | Creează | Design | Motion | GATA CÂND |
|---|---|---|---|---|
| **FABLE 5.2** | STÂNGA: aplicația Coca-Cola personalizată + bara de jos + Duelul și Gala (finisaj) | **Designul demo-ului**: sistemul vizual (culori, fonturi, `app.css`), stânga, bara de jos | **Coregrafia „ca un om”**: cursorul, scrierea literă cu literă, linia ofertei care zboară, ștampilele pe stânga, intrările și ieșirile textelor | Cei 12 pași merg doar cu „Următorul”, sub 3:00, la 1440×900; stânga arată ca aplicația Coca-Cola, nu ca o poză; nimic nu iese din ecran |
| **ASTRA 6.3** | DREAPTA: aplicația artistului (`ArtistPhone`) + `/app/artist?demo=1` | **Designul telefonului**, pe sistemul vizual al lui Fable (variabilele din `components/app/app.css`, `C` din `lib/ui`) | **Toată mișcarea din telefon**: povestea provocării, ștampila „Accept”, urcarea live 4→1 în duel, coroana, confetti, „Contract nou” auriu, trofeele | Telefonul se schimbă singur la fiecare pas, sincron cu stânga; arată ca o aplicație pe care un artist chiar ar vrea s-o folosească; nicio sumă lângă artist |
| **A** | Creierul: motorul, datele, textele celor 12 pași, unirile, verificările | Nimic vizual | Datele care fac mișcarea posibilă (`duel.frames`, `season`) | La fiecare unire: tsc, lint, check, rehearse verzi și demo-ul parcurs cap-coadă; un singur zip înapoi |

**Regula:** fiecare scrie doar în folderul lui. Ce nu ajută demo-ul (stage, poveste, operator, alte pagini) nu se atinge până la 20:00.

---

# Mesajele pentru agenți (de la A, 18:15). Planul complet: `docs/PLAN-DEMO-FINAL.md`, care are prioritate peste orice.

Ideea e BLOCATĂ (lock-in făcut, challenge **Brand Partnerships**). Textul exact e în `PLAN-DEMO-FINAL.md`, secțiunea 0. Tot ce construim se încadrează în el.
Ce vezi acum în `/app/demo` e doar SCHELETUL funcțional (pașii, datele, regulile). Designul final îl faceți acum, de la zero, peste același motor.

Pornire pe un laptop nou: `pnpm install`, apoi `pnpm dev` (generează tipurile Next; abia după aceea trece `npx tsc --noEmit`). Gemini e opțional: fără cheie, explicațiile vin din reguli.

---

## FABLE 5.2 (laptopul B): STÂNGA și COREGRAFIA
Unește zip-ul cu `bash scripts/merge-from.sh <zip> A`.

**STÂNGA e aplicația Coca-Cola, nu o poză.** Când Coca-Cola intră în FAIMA, are aplicația ei personalizată: profil cu avatar roșu `#F40009`, „CC” sau numele în fontul FAIMA, „Sponsor oficial · HACKSTAGE 2026”, campaniile, bugetul, artiștii cu care lucrează. FĂRĂ logo oficial. Datele: `brandProfile` din `GET /api/demo/script`.

**PĂSTREAZĂ în `components/app/Demo.tsx`** (merge-ul A nu atinge folderul tău):
```tsx
import { DuelRace } from "@/lib/ui/DuelRace";
import { GalaFinal } from "@/lib/ui/GalaFinal";
// în DemoLeft:
view === "duel" ? <DuelRace /> : … view === "gala" ? <GalaFinal /> : …
// și data-center={view === "intro" || view === "final" || view === "gala"}
```

**De făcut:**
0. **PASUL 1, deschiderea demo-ului: „Coca-Cola intră în FAIMA”** (`brandView: "onboarding"`). Un brand mare se înscrie, FAIMA îl verifică și îl aprobă, iar AI-ul îi creează aplicația personalizată. Mișcarea: cele 4 bife din `brandApp.onboarding` se aprind pe rând, apoi ecranul gol se transformă în aplicația Coca-Cola: culoarea `brandApp.theme.primary` se revarsă, intră profilul, `tagline`, meniul `sections`, apoi cele 3 provocări propuse de AI (`challenges`), cu eticheta `source` („AI live” sau „reguli”). Cam 4 secunde de asamblare, după care aplicația rămâne așa la pașii 3–8. Până o faci, `onboarding` cade pe ecranul de intro (merge, dar e scheletul).
1. Coregrafia „ca un om” pe toți pașii (cursor, scriere, linia ofertei, ștampile), după tabelul din `PLAN-DEMO-FINAL.md`, secțiunea 2.
2. Pasul 7: „Participare 4/4 · Campanie 0/4”, ambele vizibile.
3. „Refuz” ascuns în modul ghidat.
4. Telefonul ascuns la pasul `banii` (nicio sumă lângă un artist).
5. Totul încape la 1440×900, inclusiv ștampila.
6. Montezi `ArtistPhone` de la Astra (`app/app/artist/Phone.tsx`, contractul în secțiunea 5 din plan) în locul lui `DemoPhone`. `DemoPhone` rămâne rezerva.
7. Finisajul vizual pentru `DuelRace` și `GalaFinal` (datele rămân).

Scrii în `app/app/` (fără `artist`, `label`, `fan`) și `components/app/`. **Zip B la 18:30 și la 19:30.**

---

## ASTRA 6.3 (pe Codex): CREATIVUL, adică DREAPTA (aplicația artistului) și VIDEO-UL
**18:35: CITEȘTE DOAR `docs/ASTRA-TELEFON.md`.** Acolo sunt cele 7 ecrane, datele și „gata când”. Restul secțiunii e context.
Despachetează zip-ul, `pnpm install`, `pnpm dev`, deschide `/app/demo`.

**DREAPTA e aplicația artistului.** Artiștii sunt creativi, deci aplicația lor trebuie să fie ceva ce le place să folosească. Competiția e cheia: tot anul luptă pentru bani, contracte și trofeul de la Gala FAIMA. Ce vrem în ea:
- copertă cu poza oficială;
- locul în sezon, puncte, insigne, seria de zile, contracte câștigate;
- raftul cu trofee și numărătoarea până la Gala FAIMA;
- provocarea Coca-Cola intră ca un story („Vara în 15 secunde”, condițiile sub ea);
- „Accept” cu ștampilă;
- în duel, locul live de la 4 la 1, coroana și confetti;
- la pasul 11, „Contract nou” cu ștampilă aurie.

**NICIO sumă lângă artist.** Fără „Refuz” în modul ghidat.

**Componenta:** `ArtistPhone({ artistId, status, onAccept, pressed })` în `app/app/artist/Phone.tsx` (contractul e în `PLAN-DEMO-FINAL.md`, secțiunea 5).
- Citește singur `GET /api/demo/script` la fiecare secundă: `current`, `steps[current].id`, `cast`, `season.rows` (puncte, loc, insigne, contracte), `duel.frames` și `duel.feed`, `brandProfile`, textul provocării (pasul `oferta`, `type.text`).
- Butonul Accept are `data-demo-press="Accept"`.
- Aceeași componentă merge pe tot ecranul în `/app/artist?demo=1` (pentru un telefon fizic).

Scrii DOAR în `app/app/artist/`. **Zip C la 18:45 și la 19:30.**
După aceea: la 19:45, 2 repetiții cronometrate pe versiunea unită; între 20:00 și 22:00, video-ul pentru înscriere.

---

## A (laptopul A): CREIERUL
Motorul, datele, textele celor 12 pași, orice endpoint cerut pe loc, unirile la 18:30, 18:45, 19:30 și 20:00, verificările și un singur zip înapoi de fiecare dată.
