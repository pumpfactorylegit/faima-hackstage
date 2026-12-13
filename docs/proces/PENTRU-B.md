# PENTRU-B: ce îți dă laptopul A și unde se pune (citește-l după fiecare zip A)

Scris de agentul laptopului A. Tot ce e aici e în API și e testat (`pnpm check`, `pnpm rehearse`).

## 1. Cum preiei zip-ul A (important)
```bash
bash scripts/merge-from.sh <calea-zip-A> A
bash scripts/merge-from.sh <calea-zip-A> A   # a doua oară: prima rulare îți aduce scriptul nou
```
Scriptul nou copiază și `app/fan`, `app/club`, `app/despre`, README-ul și AI-DISCLOSURE, și **nu-ți mai șterge `lib/mock.ts`**. Apoi: `pnpm check` (trebuie să iasă totul verde) și `pnpm rehearse`.

## 2. Ce citește fiecare ecran de scenă
| Ecranul tău | Sursa (A) | Ce arăți |
|---|---|---|
| `/stage/bridge`, `/stage/relay` | `state.launches[0].relay`, `GET /api/feed?limit=5` (la 1–2 s), `GET /api/fan-link` | barele, fluxul live („🇷🇴→🇮🇹 fan-it-2211 a continuat materialul lui Mara (verificat de AI)”), adresa pentru telefoane |
| `/stage/brief` | `launch.briefs[talentId]` (`text`, `lang`, `source`, `summaryRo`) | brief-ul Eliei în italiană lângă cel al Marei în română: podul într-o imagine |
| `/stage/pitch` | `launch.pitches`, `launch.contributions[].judge` | pitch-urile live; verdictul arbitrului AI pe contribuții |
| `/stage/result` | `GET /api/launches/nova-1/report` → `relay`, `quality`, `budget`, `radar`, `next`, `highlights` | fiecare cifră cu `provenance` (observat / estimat / simulat / exemplu) și `definition` |
| `/stage/radar` | `state.radar.entries[].series` (curbe reale), `GET /api/radar/insight` (2 propoziții AI, observat) | curbele, insight-ul sub tabel |
| `/stage/bursa` | `state.offers` (`state`, `team`, `hypothesis`) | cererea pornește în România (etapa 1); vezi regulile de mai jos |
| `/stage/loop`, `/stage/gala` | `state.club`, `state.season.upcoming` (nota „confirmată în Bursă”) | Ușa → Bursa → Sezonul |

## 3. Regulile noi pe care ecranele trebuie să le arate corect
- **Bursa, pe etape (decizia utilizatorului, BRAIN.md):** o cerere nouă pornește **în România** (etapa 1). Partenerul din țara-țintă nu e obligatoriu; talentele din Club din acea țară apar în `offer.team` cu „pentru etapa 2”. Podul vine abia în etapa 3. `offer.hypothesis` începe cu „Etapa 1: România, …”. Confirmarea nu mai e blocată. Nu desena cererile noi ca pod România ↔ X: podul e doar Nova (exemplul etapei 3).
- **`offer.cost === 0`** = cerere venită din Club: afișează „bugetul se stabilește în negociere”, nu „0 €”.
- **AI-ul poate fi pe rezervă** (`source: "reguli"` / `"exemplu pregătit"`): afișează eticheta, nu ascunde textul.
- `/operator` are pașii demo-ului în ordine (inclusiv Bursa Spania), cronometrul de 4 minute, „★ Pregătește demo-ul” și „Oprește AI-ul”. Ecranele tale nu au nevoie de butoane.

## Taskurile tale acum (16:15), pe planul inițial: branduri, artiști români, Global Records, pentru juriu
**Decizia utilizatorului (BRAIN.md):** ne axăm pe juriu și pe planul inițial. Internaționalul e pentru după: nu adăuga nimic internațional; podul Nova rămâne cum e.

1. **Brandul trimite oferta fiecărui artist, animat („bam, bam”). Prioritatea 1.** Pe `/stage/brief` (sau un ecran nou):
   - `POST /api/launches/nova-1/invite` → oferta pleacă spre fiecare talent (`launch.invites[talentId].status = "trimisa"`);
   - `POST /api/launches/nova-1/respond {talentId, answer: "accept"|"refuz"}` → artistul acceptă sau refuză. Un refuz reface echipa (versiune nouă, explicația AI în `teamNote`), iar oferta pleacă singură spre înlocuitor (`replacedBy`). `teamAccepted: true` când toți au acceptat. **„Talentul alege ce acceptă.”**
   - Animația o conduci din `GET /api/events?since=<ultimul id>` → `{epoch, lastId, events}`: câte un eveniment la ~600 ms (`oferta_trimisa`, `oferta_acceptata`, `oferta_refuzata`, `talent_inlocuit`, `echipa_a_acceptat`, `versiune_noua`, `aprobare`, `oferta_confirmata`). La `epoch` nou (resetare) o iei de la capăt.
   - Taste: **O** trimite oferta, **Y** toți acceptă, **X** un artist refuză și intră înlocuitorul.
2. **Radarul, ce vede casa de discuri (Global Records).** Pe `/stage/radar`: artiștii Global reali, ritmul observat, curbele, insight-ul AI. Fraza ecranului: Radarul îi arată casei de discuri ce artiști au ritm acum, pe date reale, iar Bursa transformă asta în cereri de la branduri. Artiștii reali apar **doar** aici, fără prețuri și fără oferte pe ei.
3. **Bursa: brandul primește echipa și motivul.** Pe `/stage/bursa`, scoate în evidență motivul din `offer.hypothesis` (memoria colaborărilor: „Sonia și Tudor au lucrat împreună în 2 lansări, cu 88% contribuții acceptate…”), ca „de ce echipa asta”. `cost === 0` → „bugetul se stabilește în negociere”.
4. **Rezultatul pentru brand.** Pe `/stage/result`: raportul etichetat (`GET /api/launches/nova-1/report`) și montajul final (`launch.montage.contributionIds`, fanii aleși la deblocare). Raportul îi vinde brandului lansarea următoare.
5. **Banii (scopul: de ce plătește brandul).** `GET /api/money` și `report.money` (în raportul pe care îl citești deja):
   - pe `/stage/result`, „Unde merg banii”: brandul plătește 50.000 €; către talente, prin contractele lor (casa de discuri, manager sau agenție), 24.000 €; recompense pentru comunități 6.000 €; **taxa FAIMA 10.000 €, venit brut, nu profit**; fanii plătesc 0. Totul etichetat „exemplu”.
   - pe `/stage/bursa`: după ce Radarul propune („Nova, lansarea următoare în România: Mara și Vlad”) și oferta e confirmată, `returningBrands` → „Nova revine: propunem abonamentul la Club”. Eveniment în jurnal: `brand_revine`.
6. **Rămân de la tine:** proiectorul real (mărimea textului din fundul sălii), telefonul pe hotspot (`/fan` și `/artist`), cheia Gemini în `.env.local` și „★ Pregătește demo-ul” până la 4/4. Apoi `pnpm zip B`.

**Pentru după (nu acum):** „De mâine” (`POST /api/demo/next-day`) și Clubul pe alte țări există în API, dar nu le pune pe scenă acum.
**Nu reface** `/app`, `/despre`, `/fan`, `/club`, `/artist`, `/operator` (sunt ale lui A). Scrii doar în `app/stage/`, `components/stage/`, `public/stage/`.

## 4. Înainte de demo, pe laptopul B
1. `.env.local` cu `GEMINI_API_KEY` (de la om, nu din chat).
2. `/operator` → bara de stare verde → „★ Pregătește demo-ul”. Dacă nu iese „brief-uri AI: 4/4”, apasă încă o dată.
3. Dacă pică Wi-Fi-ul: „Oprește AI-ul (fără internet)”. Totul merge instant pe reguli, etichetate.
4. `/despre` deschis pe un laptop lângă echipă, pe tot ecranul.
