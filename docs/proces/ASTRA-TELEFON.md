# ASTRA: UN SINGUR LUCRU. Telefonul artistului. Zip C la 18:45. Doar cod, fără rapoarte.

**NU rula `merge-from.sh` cu zip-uri de la A și nu despacheta proiecte noi peste copia ta: îți șterg `app/app/artist/`. Lucrezi în copia ta de la 18:19.** Dacă lipsește `score` din `duel.frames` în copia ta, folosește `rank`.

## Ce livrezi
- `app/app/artist/Phone.tsx` cu `export function ArtistPhone({ artistId, status, onAccept, pressed })`
  - `artistId`: "mara" (Alex Velea) · `status`: "none" | "trimisa" | "acceptata" · `onAccept`: apelezi la „Accept” · `pressed`: true cât cursorul demo-ului apasă butonul
- `/app/artist?demo=1`: același telefon, pe tot ecranul (pentru un telefon fizic), cu `artistId="mara"`.
- Scrii DOAR în `app/app/artist/`. Fable îl montează în `/app/demo`.

## De unde iei datele
`GET /api/demo/script`, la fiecare secundă. Ecranul se alege după `steps[current].id`.
- `cast[artistId]`: `name`, `thumbnail` (poza oficială)
- `season.rows[]` (găsești rândul după `id`): `rank`, `points`, `badges[]`, `contractsWon`, `streakDays`; `season.trophies[]`
- `duel.frames[]`: `rows[]` cu `id`, `rank`, `score` (puncte FAIMA), `continuations` · `duel.formula`
- textul provocării: pasul cu `id === "oferta"`, câmpul `type.text`
- `brandProfile.name` (Coca-Cola), `brandProfile.color` (#F40009)

## Cele 7 ecrane
| `steps[current].id` | Ce arată telefonul |
|---|---|
| `intrebarea`, `casa-de-discuri`, `organic`, `platit`, `inregistrarea-b` | **PROFIL**: poza mare, numele, „Locul X în sezon”, punctele, insignele, contractele, seria de zile, „Gala FAIMA” cu trofeul |
| `oferta` | **STORY**: provocarea Coca-Cola pe tot ecranul (textul provocării) și butonul mare „Accept” cu `data-demo-press="Accept"` și `onClick={onAccept}` |
| `accepta` | Ștampila **„ACCEPTAT”** și insigna nouă |
| `aprobarea` | „Campania e confirmată. Intri în duel.” |
| `duelul` | **LIVE**: locul artistului din `duel.frames`, câte un cadru la 1,7 s: 4 → 3 → 2 → 1, apoi **coroana și confetti** |
| `banii` | nimic (Fable ascunde telefonul) |
| `revine` | Ștampila aurie **„CONTRACT NOU”**, +1 contract, locul 1 în sezon |
| `gala` | **Raftul cu trofee** (`season.trophies`) și „Ne vedem la Gala FAIMA” |

## Reguli
- NICIO sumă de bani pe telefon. Fără „Refuz”.
- Culorile și fonturile din `components/app/app.css` (variabilele `--ruby`, `--gold`, `--panel` etc.) sau `C` din `@/lib/ui`.
- Telefonul încape în 400×640. Mișcarea respectă `prefers-reduced-motion`.

## GATA CÂND
Deschizi `/app/demo` și `/app/artist?demo=1` unul lângă altul, apeși „Următorul” de 11 ori, iar telefonul trece singur prin toate cele 7 ecrane, sincron. Apoi `npx tsc --noEmit` și `npx eslint` sunt curate. Apoi zip C (`bash scripts/zip.sh C`).

Pornire: `pnpm install`, `pnpm dev`, deschizi http://localhost:3000/app/demo (R = de la capăt).
