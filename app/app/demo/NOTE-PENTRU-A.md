# FAIMA · Predare C · 12 decembrie 2026

Bază de integrare `pentru-Fable-PROMPT-1959.zip`. Pentru unire folosiți `bash scripts/merge-from.sh <arhiva> C`. Modificările sunt în `components/app/`, `app/app/demo/` și `app/app/artist/`. Motorul, API-ul, datele și dependențele sunt intacte.

La 1440 × 900, deschideți `/app/demo` pe tot ecranul. R readuce „Coca-Cola intră în FAIMA” la 1/16. Apăsați „Următorul” după fiecare scenă. La duel așteptați 22 s pentru a vedea coroana. Cronometrul din scenariu indică 02:30 la intrarea în Gală și 02:50 la începutul epilogului. Pașii 14–16 sunt pentru întrebări. Timpul efectiv depinde de prezentator. Indicațiile din mijloc sunt exclusiv vizuale.

## Tutorial pentru mentor

La prima deschidere în filă, mentorul vede direct scena curentă și trei indicații deasupra butoanelor. „Înapoi” revine la scena anterioară, „Următorul” avansează și execută acțiunile din telefoane, iar „De la capăt” repornește demo-ul. Prima apăsare execută comanda și ascunde indicațiile. „Comenzi” le afișează din nou, iar Esc le ascunde fără a schimba scena.

## Schimbări în ordinea motorului

- `intrebarea` — Înscrierea și personalizarea telefonului Coca-Cola. Alex are deja contul deschis.
- `casa-de-discuri` — Patru profiluri cu ritmul observat pe YouTube. Se pot deschide și închide cu Esc.
- `ideile` — Brief și alegere pe telefon, 24 de propuneri în centru.
- `organic` — Tastarea bugetului, atingerea butonului și aprobarea v1.
- `platit` — Depășirea plafonului și anularea aprobării.
- `inregistrarea-b` — Revenire în plafon, drepturi incluse, v3.
- `oferta` — Trimiterea provocării către patru artiști și story-ul lui Alex.
- `accepta` — Atingere pe telefonul lui Alex și contor de participare separat de aprobări.
- `aprobarea` — Confirmare de pe telefonul brandului și patru sigilii.
- `duelul` — Clasament sincron cu telefonul artistului, flux de evenimente și urcarea de pe 4 pe 1.
- `banii` — Buget defalcat, onorarii agregate și clasamentul sezonului în locul telefonului artistului.
- `revine` — Comandă pe telefonul brandului, bilet și contract fără sumă pe telefonul artistului.
- `gala` — Finala explicată, trofeu, finaliști și card 9:16. Distribuirea se face doar la cerere.
- `bani-zilnic` — Cinci surse și exemple de venit brut. Telefonul artistului este ascuns.
- `sezonul` — Cele trei durate comparate pe o axă anuală.
- `urmeaza` — Pilot, fani live, Italia și Spania, Club. Întrebarea finală rămâne pe ecran.

Testele locale folosesc „reguli”. Miniaturile oficiale YouTube necesită rețea și au inițiale de rezervă. Verificați accesul la Google Fonts la pornirea pe alt laptop. Pentru declarația de utilizare AI includeți asistența la cod și cele cinci imagini generate de produs și decor din `components/app/`. Portretele provin din Radar.

## Repere pentru prezentator

| Timp | Ce se vede | Ce merită explicat |
|---|---|---|
| 00:00 | Cele două telefoane | FAIMA personalizează aceeași aplicație pentru brand și artist. |
| 00:12 | Radarul Global Records | Ritmul provine din citiri publice YouTube. Clasamentul campaniei se simulează separat. |
| 00:24 | Brief și idei | Coca-Cola alege „Vara în 15 secunde”. Artistul începe refrenul, iar fanii compun finalul. |
| 00:40–01:12 | Buget și drepturi | O postare organică încape în 50.000 €. Reclama plătită ridică suma la 52.000 €. Înregistrarea B include drepturile. Versiunea nouă cere aprobări noi. |
| 01:12–01:44 | Notificarea și acordurile | Alex vede condițiile, acceptă și apare propunerea lui. Înscrierea celor patru artiști și aprobarea versiunii sunt decizii separate. |
| 01:44–02:06 | Duelul | Lasă cursa să se încheie. Continuările fanilor aduc câte 10 puncte. Alex urcă în ultimele secunde. |
| 02:06–02:30 | Raport și contract | În exemplul de 50.000 €, FAIMA obține 1.000 € brut (2%). Fanii participă gratuit. Onorariile rămân agregate, iar câștigătorul primește următoarea comandă. |
| 02:30–02:50 | Gala | Finala anuală este o propunere. Punctele din sezon duc la trofee, iar artistul are pregătit cardul de story. |
| După 02:50 | Întrebări | Prezintă sursele de venit, ritmul săptămânal și pilotul. Măsurăm timpul până la aprobare și dacă brandul revine cu altă comandă. Încheie cu „Cu ce brief începem?” |

Pe ultimul ecran, „Revezi în FAIMA” oferă șapte scurtături pentru întrebările juriului. Alege, de exemplu, „Duelul live”, apoi „Înapoi la pilot”. În parcursul obișnuit sunt suficiente comenzile „Următorul” și R. Ține animațiile active pentru cursa de 22 de secunde. Cu reducerea mișcării activată, apare direct rezultatul.

## Regimul de demonstrație

Radarul folosește citirile salvate. Duelul folosește estimări de vizualizări și un flux simulat de interacțiuni și continuări. Cererea, acceptările, bugetul și contractele fac parte din scenariul demonstrativ. La pasul 10, telefonul brandului însumează continuările, iar cel al artistului arată efectul lor asupra locului în clasament. Contribuțiile publicului din sală nu intră în această cursă.
