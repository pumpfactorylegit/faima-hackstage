> **ÎNLOCUIT de `docs/ASTRA-FINAL.md` (19:35).** Aici sunt doar detalii de referință (culori, fonturi, coregrafie); unde diferă, câștigă ASTRA-FINAL.

# ASTRA: POVESTEA NOUĂ A DEMO-ULUI (19:20, decizia omului). Are prioritate peste secțiunile 5 și 6 din MASTER-PROMPT.

**Cum aplici:** despachetezi `pentru-Astra-motor-*.zip` PESTE copia ta. Atinge doar `lib/`, `app/api/`, `public/demo/` și `docs/`; NU atinge designul tău. Apoi R în `/app/demo`. Pașii vin din motor, deci ordinea nouă apare singură. Tu faci doar ecranele de mai jos.

## Ordinea nouă: 13 pași, sub 3:00
| # | Ora | `id` · `brandView` | Titlu | Ce se vede |
|---|---|---|---|---|
| 1 | 00:00 | `casa-de-discuri` · **`label`** | **Artiștii intră în FAIMA** | Cei 4 artiști își primesc aplicația creată de AI, unul după altul. **NU în aplicația Coca-Cola** (Coca-Cola n-a intrat încă): ecran FAIMA, pe tot ecranul stâng. |
| 2 | 00:14 | `intrebarea` · `onboarding` | Coca-Cola intră în FAIMA | Înscrierea (cele 4 bife), apoi aplicația Coca-Cola se asamblează. |
| 3 | 00:26 | `ideile` · **`ideas`** (NOU) | **AI-ul îi dă zeci de idei** | Coca-Cola scrie ideea, AI-ul îi propune 24 de campanii, iar Coca-Cola o alege pe „Vara în 15 secunde”. |
| 4 | 00:40 | `organic` · `drepturi` | Coca-Cola lansează campania | 50.000 €, aprobarea organică. |
| 5 | 00:52 | `platit` · `drepturi` | Două cuvinte în plus | 52.000 €, aprobarea cade. |
| 6 | 01:02 | `inregistrarea-b` · `drepturi` | Schimbăm înregistrarea | 50.000 €, v3. |
| 7 | 01:12 | `oferta` · `oferta` | Provocarea ajunge la artiști | Linia ofertei spre cele 4 portrete; story-ul pe telefon. |
| 8 | 01:24 | `accepta` · `oferta` | **Alex Velea se înscrie** | Alex Velea acceptă primul (pe telefon), apoi Zodier, Irina Rimes, AMI (ștampilele pe stânga). Campania are încă 0 aprobări. |
| 9 | 01:34 | `aprobarea` | Cine dă undă verde? | 4/4, „Confirmată · v3”. |
| 10 | 01:44 | `duelul` · `duel` | Duelul | 22 s de cursă live. |
| 11 | 02:06 | `banii` | Unde merg banii? | Telefonul ascuns. |
| 12 | 02:18 | `revine` · `banii` | Câștigătorul semnează | „Contract nou”. |
| 13 | 02:30 | `gala` | Gala FAIMA | Finalul. |

## Pasul 1: „Artiștii intră în FAIMA” (`brandView: "label"`), EROUL DESCHIDERII
- Ecran FAIMA (fundal `#121019`), fără antetul Coca-Cola.
- Cele 4 aplicații ale artiștilor apar pe rând (400 ms una după alta), fiecare ca o carte de telefon mică în **culorile și fontul ei** (`artistApps[id].theme`, `appFont(id)`): poza oficială (`cast[id].thumbnail`), numele, titlul (`headline`: Sezonul solar · Sezonul pop · Sezonul live · Sezonul acustic) și cele 3 cuvinte de stil (`vibe`).
- Sub fiecare: ritmul real de pe YouTube, `cast[id].viewsPerHour` vizualizări pe oră, numărat (CountUp), cu eticheta verde „observat”. Jos: „Sursa: YouTube, canalele oficiale Global Records”.
- Eticheta „Aplicație creată de AI” (`artistApps[id].source`: „AI live” sau „reguli”).
- Telefonul (dreapta): profilul lui Alex Velea.

## Pasul 3: „AI-ul îi dă zeci de idei” (`brandView: "ideas"`), MOMENTUL WOW
Datele: `brandApp.brief` (textul scris), `brandApp.ideas` (24 de idei: `title`, `hook`, `format`; prima e „Vara în 15 secunde”), `brandApp.ideasSource` (eticheta: „reguli” sau „AI live”).
1. În aplicația Coca-Cola, câmpul **„Ideea Coca-Cola”** se scrie literă cu literă (`type`, deja în motor).
2. Imediat după: „AI-ul gândește…” (shimmer 600 ms), apoi **cele 24 de idei explodează pe ecran ca un zid** (carduri mici, intrare în cascadă la 30 ms, fiecare cu `title` mare, `hook` mic și cipul `format`), cu eticheta „AI · ” + `ideasSource`.
3. Cursorul merge la cardul **„Vara în 15 secunde”** și apasă butonul **„Alege „Vara în 15 secunde””** (`press.label`, exact textul ăsta, cu `data-demo-press`). Cardul ales crește și se aprinde în roșu Coca-Cola, celelalte 23 se estompează.
4. La pasul 4, cardul ales devine titlul campaniei (shared element).
- Telefonul: profilul lui Alex Velea (neschimbat).

## Prioritate dacă nu termini tot
**Pasul 3 (ideile), apoi pasul 1 (artiștii), apoi duelul (10), apoi Gala (13).** Fără ecranul `ideas`, pasul 3 cade pe rezervă: zip-ul C de la 19:35 TREBUIE să-l aibă.
