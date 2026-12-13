# CONTRACTUL API BETA (A îl implementează; v1 la 00:30). Interfața se construiește pe el de acum.
Toate rutele sunt sub `/api/beta/`. Telefoanele se conectează la laptopul A prin rețeaua locală (aceeași rețea Wi-Fi sau hotspot); adresa o dă `GET /api/beta/state` → `urls`.
**Sincronizarea:** fiecare ecran citește `GET /api/beta/state` la fiecare 1 s. `rev` crește la fiecare schimbare, deci poți re-randa doar când se schimbă.

## GET /api/beta/state
```jsonc
{
  "rev": 12,
  "phase": "inscriere | idei | campanie | oferta | aprobari | duel | incheiat",
  "label": "Scenariu demonstrativ · …",                 // eticheta permanentă
  "urls": { "fan": "http://192.168.x.x:3000/beta/fan", "brand": "…/beta/brand", "artist": "…/beta/artist/mara", "duel": "…/beta/duel", "label": "…/beta/label" },
  "brands": [{ "id": "coca-cola", "name": "Coca-Cola", "initials": "CC", "logo": "/demo/coca-cola-logo.svg", "color": "#F40009", "role": "Sponsor oficial · HACKSTAGE 2026", "prize": "contractul următor cu Coca-Cola", "budget": 50000, "active": true },
             { "id": "beach-please", "name": "Beach, Please!", "initials": "BP", "logo": "/demo/logos/beach-please.jpeg", "color": "#FF5A36", "role": "Partener HACKSTAGE 2026 · festival", "prize": "un spot pe scena Beach, Please!", "budget": 20000, "active": false },
             { "id": "nibiru", "name": "NIBIRU", "initials": "NB", "logo": "/demo/logos/nibiru.svg", "color": "#7B3FF2", "role": "Partener HACKSTAGE 2026 · stațiunea de entertainment de la Costinești", "prize": "o seară pe scena NIBIRU", "budget": 40000, "active": false }],
  // NOU (00:30): campaniile de pe platformă, pe TOATE brandurile, fiecare cu artiștii ei (eticheta „exemplu”).
  // status: "pregătită" | "activă" | "duel live" | "încheiată". Brandurile noi (brand/create) apar și ele aici.
  "campaigns": [{ "brandId": "coca-cola", "brand": "Coca-Cola", "initials": "CC", "color": "#F40009", "logo": "…", "role": "…", "prize": "…", "title": "Vara în 15 secunde", "budget": 50000,
                  "artists": [{ "id": "mara", "name": "Alex Velea", "thumbnail": "…" }], "status": "activă", "active": true, "winner": null, "label": "exemplu" }],
  "brand": {   // brandul ACTIV (Coca-Cola implicit, exemplul principal)
    "id": "coca-cola", "name": "Coca-Cola", "initials": "CC", "logo": "/demo/coca-cola-logo.svg", "color": "#F40009", "role": "…", "prize": "contractul următor cu Coca-Cola",
    "joined": false,                                     // true după /brand/join
    "app": { /* brandApp: onboarding, theme, font, tagline, tone, audience, sections, challenges, brief, ideas[24], ideasSource, source */ }
  },
  "artists": [   // artiștii din CAMPANIA ACTIVĂ (Coca-Cola: cei 4 din demo; Beach, Please!: 4 artiști Global în creștere din roster)
    { "id": "mara", "name": "Alex Velea", "thumbnail": "https://…", "viewsPerHour": 3209,   // observat (Radar real)
      "app": { /* artistApp: theme, font, vibe, headline, challengeSpin, shareCard, source */ },
      "season": { "rank": 4, "points": 990, "badges": ["…"], "contractsWon": 1, "streakDays": 7 },
      "invite": "none | trimisa | acceptata" }
    // … zodier (vlad), irina (lia), ami (elia)
  ],
  "ideas": null | { "brief": "…", "list": [{ "title": "…", "hook": "…", "format": "…" }], "source": "AI live | reguli" },
  "campaign": null | {
    "idea": { "title": "Vara în 15 secunde", "hook": "…", "format": "…" },
    "budget": 50000, "usage": "organic | paid", "track": "A | B",
    "total": 50000, "overBudget": false, "note": "Cu A depășiți plafonul cu 2.000 €. Varianta B intră în buget.",
    "version": 1,                                        // crește la orice schimbare de condiții; aprobările se golesc
    "approvals": { "brand": false, "manager": false, "partener": false, "titular": false },
    "status": "draft | trimisa | confirmata | incheiata"
  },
  "duel": null | {
    "status": "live | incheiat", "startedAt": "ISO", "endsAt": "ISO", "secondsLeft": 74,
    "formula": "Scor FAIMA = vizualizări ÷ 1.000 + 10 × continuările fanilor + 2 × engagement %",
    "rows": [{ "id": "mara", "name": "Alex Velea", "thumbnail": "…", "score": 210, "views": 61234, "engagement": 5.1, "continuations": 7, "realFans": 7, "rank": 1 }],
    "feed": [{ "at": "ISO", "artistId": "elia", "name": "AMI", "text": "…", "by": "Andrei", "source": "fan" }],   // ultimele 30, cele mai noi primele
    "fans": 23,                                          // câte continuări reale au venit
    "winner": null | { "id": "mara", "name": "Alex Velea" }
  },
  "orders": [{ "at": "ISO", "title": "Vara în 15 secunde · partea a doua", "artistId": "mara", "artist": "Alex Velea" }],
  "money": { "total": 50000, "toTalents": 47500, "toCommunities": 0, "prize": 0, "production": 1500, "faimaGross": 1000, "fansPaid": 0, "label": "exemplu",   // banii CAMPANIEI ACTIVE: MONEY_SPLIT 95% creatori / 2% FAIMA / 3% producție
             "platform": { "campaigns": 2, "faimaGross": 14000 } },   // toate campaniile încheiate pe platformă
  "history": [{ "brand": "Coca-Cola", "title": "Vara în 15 secunde", "budget": 50000, "fee": 1000, "winner": "Alex Velea" }],
  "roster": [{ "id": "mara", "name": "Alex Velea", "thumbnail": "…", "viewsPerHour": 3209, "season": { "rank": 1, "points": 1490 }, "app": { /* aplicația lui: theme, font, vibe, headline, challengeSpin, shareCard */ }, "inCampaign": true }],   // TOT rosterul Global Records (36 de artiști, din globalrecords.com/our-artists), după locul în sezon; viewsPerHour = null până când Radarul are ritmul artistului
  "radar": { "readings": 67, "channels": 18, "from": "ISO", "to": "ISO", "entries": [/* top + cei 4 din demo */], "roster": [/* TOȚI cei 18 artiști monitorizați: artist, title, videoId, thumbnail, viewsPerHour (observat), firstViews, lastViews */] },
  "projection": { "label": "exemplu", "perWeek": 1, "campaigns": 52, "faimaGrossYear": 52000, "administeredYear": 2548000, "fansPaid": 0, "pilot": { "days": 30, "briefs": 3, "faimaGross": 3000 }, "note": "…" },   // banii pe an, pentru panoul Global Records și epilog
  "gala": { "title": "Gala FAIMA", "what": "Finala sezonului: …", "trophies": ["Artistul anului FAIMA", "…"], "leader": { "id": "mara", "name": "Alex Velea", "points": 1490 }, "everyoneWins": [{ "who": "Platformele", "get": "…" }], "label": "simulat" },
  "epilogue": { "money": { /* de unde vin banii zilnic */ }, "season": { /* 365 de zile până la Gală */ }, "next": { /* ce urmează */ } },   // același conținut ca pașii 14–16 din demo
  "activity": [{ "at": "ISO", "who": "Coca-Cola", "text": "a trimis provocarea „Vara în 15 secunde” celor 4 artiști" }]   // jurnalul pentru panoul Global Records, cele mai noi primele (max 40)
}
```
Etichetele: `viewsPerHour` = observat · `views` în duel = estimat (din ritmul observat) · `continuations` = **reale** (fanii din sală) · `engagement` = simulat · banii = exemplu.

## POST (corp JSON; răspunsul este mereu starea completă, ca la GET, sau `{ "error": "mesaj pentru om" }` cu cod 400)
| Ruta | Corp | Ce face |
|---|---|---|
| `/api/beta/reset` | `{}` | De la zero (faza `inscriere`). |
| `/api/beta/brand/join` | `{ "brandId": "…" }`: `coca-cola`, `beach-please`, `nibiru`, `banca-transilvania`, `lidl`, `emag`, `red-bull`, `essence` (implicit Coca-Cola; fiecare intră cu artiștii lui, 2–6) | Brandul intră: verificat, aprobat, aplicația personalizată → `brand.joined = true`, faza `idei`. Alt brand = flux nou pe aceeași platformă (sezonul, istoria și banii rămân). |
| `/api/beta/brand/create` | `{ "name": "Numele brandului", "color": "#RRGGBB" (opțional) }` | **Orice brand nou se înscrie:** FAIMA îl verifică, îl aprobă și îi creează automat aplicația personalizată (culoarea, tagline-ul, ideile). Devine brandul activ. |
| `/api/beta/brand/wishlist` | `{ "artistIds": ["mara", "elia", "inna"] }` | **Wish-list-ul brandului activ:** 2–6 artiști din `roster`. Campania pornește cu ei (`brand.wishlist`). |
| `/api/beta/brand/ideas` | `{ "brief": "text" }` | AI-ul dă 24 de idei (AI live sau reguli) → `ideas`. |
| `/api/beta/campaign` | `{ "ideaTitle": "…", "budget": 50000, "artistIds": ["mara", "vlad"] }` (toate opționale) | Creează campania (organic, înregistrarea A). Implicit: ideea, bugetul și artiștii brandului (Coca-Cola: „Vara în 15 secunde”, 50.000 €, cei 4 din demo; Beach, Please!: „Spotul de pe scenă”, 20.000 €, 4 artiști în creștere). `artistIds` = 2–6 id-uri din `roster`. Faza `campanie`. |
| `/api/beta/campaign/terms` | `{ "usage": "paid", "track": "A" }` | Schimbă condițiile: plătit cu A = bugetul +4% (la 50.000 €: 52.000 €, `overBudget: true`), plătit cu B = bugetul. Versiunea crește, aprobările se golesc. |
| `/api/beta/campaign/send` | `{}` | Trimite provocarea celor 4 artiști (refuzat dacă `overBudget`) → `invite: "trimisa"`, faza `oferta`. |
| `/api/beta/artist/accept` | `{ "artistId": "mara" }` | Artistul acceptă de pe telefon. După toți 4 → faza `aprobari`. |
| `/api/beta/campaign/approve` | `{ "role": "brand \| manager \| partener \| titular", "version": 3 }` | O aprobare pe versiunea curentă. **Trimite `version` = `campaign.version` pe care a văzut-o omul:** dacă între timp condițiile s-au schimbat, serverul refuză (400) cu un mesaj clar. Toate 4 → `status: confirmata`. |
| `/api/beta/duel/start` | `{ "seconds": 90 }` | Pornește duelul live (doar dacă e confirmată). |
| `/api/beta/fan` | `{ "artistId": "elia", "text": "continuarea refrenului (3–140 de caractere)", "by": "nume opțional" }` | O continuare reală de la un fan → +10 puncte artistului, apare în `feed`. Gratuit, fără cont. Maximum 1 la 3 secunde de pe același telefon. |
| `/api/beta/fan/hide` | `{ "at": "ISO-ul continuării din feed" }` | Operatorul ascunde o continuare nepotrivită (dispare și nu mai contează la scor). Continuările trec oricum printr-un filtru de cuvinte; dacă sunt respinse, mesajul e „Continuarea n-a trecut filtrul…”. |
| `/api/beta/auto` | `{ "to": "joined \| ideas \| campaign \| sent \| accepted \| approved \| duel" }` | **Planul B (operator):** duce fluxul direct în faza cerută, cu aceleași reguli (dacă un telefon cedează în fața juriului). |
| `/api/beta/fan/simulate` | `{ "count": 10 }` | **Doar pentru repetiții și video:** adaugă continuări SIMULATE (`source: "simulat"` în feed, numărate în `duel.simulatedFans`, separat de `duel.fans`, care înseamnă doar fanii reali). Pe ecran se arată diferit. |
| `/api/beta/duel/finish` | `{}` | Închide duelul: câștigătorul ia contractul următor (+1), puncte de sezon (+500/+200/+120/+80), campania `incheiata`, banii. (Se închide și singur la `endsAt`.) |
| `/api/beta/campaign/next` | `{}` | **Câștigătorul semnează, banii revin:** brandul comandă campania următoare cu câștigătorul duelului → `orders`, `money.faimaGross` crește cu 2% din buget, adică 1.000 € la 50.000 € (exemplu, `MONEY_SPLIT`). |

## GET /api/beta/qr?for=fan
Întoarce un SVG cu codul QR al adresei pentru fani (`urls.fan`), pe care îl pui mare pe ecranul duelului.

## Persistența
Starea beta se salvează în `.faima-beta.json`: dacă serverul repornește în timpul prezentării, campania și duelul continuă de unde au rămas. `/api/beta/reset` pornește curat.

## Ce rămâne neschimbat
`/api/demo/script` și `/app/demo` (demo-ul ghidat prezentat) merg în continuare exact ca acum.

## NOU 01:35: soluții peste buget și idei din brief-ul scris
| `/api/beta/campaign/solve` | `{ "id": "track-b" \| "raise" \| "organic" }` | Aplică o soluție când `campaign.overBudget`: B (în buget, păstrează reclama plătită), mărește bugetul cu diferența (păstrează A + plătit), organic. Versiune nouă, aprobările de la zero. Lista: `campaign.solutions[]` = `{ id, title, detail, total, delta, keeps, recommended }`. |
| `/api/beta/brand/ideas` | `{ "brief": "orice text" }` | Brief-ul presetat → lista brandului. Alt text → 24 de idei din textul scris: `ideas.custom = true`, `ideas.source` = `"AI live"` sau `"din brief · reguli"`. |
