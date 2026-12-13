> **ÎNLOCUIT în parte (01:45, 13 dec):** fără QR și fără fani în sală (fanii = engagement pe TikTok, Instagram, YouTube); banii = 95/2/3 (1.000 € brut FAIMA din 50.000 €); 8 branduri, 36 de artiști. Starea la zi: `HANDOFF.md`, `ASTRA-CITESTE-INTAI.md`, `FABLE-CITESTE-INTAI.md`.

# PLAN BETA FAIMA (de la A, 22:50; corectat 00:15: beta = demo-ul câștigător făcut real; fanii = engagement pe platforme, nu utilizatori ai aplicației). Stop cod: sâmbătă 13 dec, 10:00 (afișat: duminică 10:05; ne ținem de 10:00).

## 0. Unde suntem
- **Prejurizarea:** evaluatorii (care au tăiat ideile multor echipe) au rămas „wow”: „exact un tool intern pe care Global Records îl caută”. Ne-au spus să facem beta-ul.
- **Demo-ul prezentat** (rezerva, NU se strică): public la https://faima-mrplenty.talentedpearl.chatgpt.site, plus `FAIMA-BACKUP/faima-C-2105-DEMO-PREZENTAT.zip`. Ruta `/app/demo` rămâne funcțională până la final.
- **Ideea e blocată** (lock-in, Brand Partnerships): campionat anual între artiști, plătit de branduri, cu finala la Gala FAIMA.

## 1. Ce e beta-ul, într-o frază
**Demo-ul ghidat devine aplicația care chiar merge, pe telefoane reale:** Coca-Cola își creează campania pe telefonul ei, artistul o primește și o acceptă pe telefonul lui, iar **juriul și publicul devin fanii**: scanează un QR, continuă refrenul, iar continuările lor schimbă LIVE duelul. Plus panoul intern Global Records.

## 2. Echipa și cine ce construiește
| Cine | Ce construiește | Folderele lui | Zip |
|---|---|---|---|
| **A (Opus, laptopul A)** | Motorul beta: API-ul real pentru brand, artist, fani, duel live, sezon, bani, QR, AI live cu rezervă; persistența; testele; unirile. | `lib/`, `app/api/`, `scripts/`, `data/`, `docs/` (fără `prezentare/`) | `A` |
| **Astra 6.3 (săptămâna întreagă)** | TOATĂ interfața beta: aplicația brandului (telefon), aplicația artistului (telefon), pagina fanului (telefon, cu QR), ecranul mare al duelului live (proiector), panoul Global Records, plus demo-ul ghidat. Design și motion la nivelul demo-ului prezentat sau peste. | `app/` (fără `app/api/`), `components/`, `public/` (fără `public/demo/`) | `C` |
| **Fable (de la ora 01:00)** | Prezentarea pentru finală (scenariul live, slide-uri, video), întrebările juriului (Q&A), declarația AI, README, testarea beta-ului pe telefoane reale cu raport de buguri. | `docs/prezentare/`, `docs/qa/` | `B` |

## 3. Fluxul beta (ce trebuie să meargă cap-coadă, pe telefoane reale)
1. **Brandul (telefonul Coca-Cola, `/beta/brand`):** intră în FAIMA, primește aplicația personalizată de AI, scrie ideea și primește 24 de idei, alege una, își trece bugetul, alege utilizarea (organic sau plătit) și înregistrarea (A/B; FAIMA calculează 50.000 / 52.000 €), apoi trimite provocarea celor 4 artiști.
2. **Artistul (telefonul artistului, `/beta/artist/[id]`):** primește notificarea, vede provocarea cu condițiile, apasă „Accept”; își vede locul în sezon, punctele și duelul live.
3. **Aprobările:** brandul, managerul, partenerul și titularul drepturilor aprobă aceeași versiune (din aplicația brandului, cu roluri). Campania se confirmă.
4. **Duelul live (ecranul mare, `/beta/duel`):** QR-ul pentru fani. **Fanii (`/beta/fan`)** aleg un artist, scriu continuarea refrenului (gratuit, fără cont) și o trimit. Scorul FAIMA se actualizează live (continuările reale ×10 + vizualizările estimate din ritmul observat + engagement). Coroana la final.
5. **Câștigătorul semnează:** contractul următor, punctele de sezon, banii (1.000 € brut FAIMA, 2%, exemplu), fanii 0 €.
6. **Panoul Global Records (`/beta/label`):** Radarul real (18 canale), artiștii în sezon, campaniile, aprobările, banii.
7. **Gala FAIMA:** clasamentul sezonului și trofeele.

## 4. Termenele (noaptea)
| Ora | Ce |
|---|---|
| 23:00 | Astra pornește pe `docs/BETA-ASTRA.md`, cu contractul `docs/BETA-API.md` (construiește interfața, iar până vine API-ul real folosește datele din contract). |
| 22:53 | **Zip A1 (GATA, mai devreme):** API-ul beta real (brand, artist, fan, duel, QR) + 10 teste (check 80/80). Astra construiește direct pe el. |
| 01:00 | Fable pornește pe `docs/BETA-FABLE.md`. |
| 02:30 | **Unirea 1** (A + C): fluxul cap-coadă pe două telefoane + laptop. |
| 04:30 | **Unirea 2:** fanii pe telefoane reale, AI live, panoul Global Records. |
| 06:30 | **Înghețarea funcțiilor.** Doar polish și buguri. |
| 07:30 | Fable: test complet pe telefoane reale, apoi raportul de buguri. |
| 08:30 | Repetiția prezentării pentru finală, cronometrată. |
| 09:30 | **Zip-ul final** + backup. |
| 10:00 | Stop cod. |

## 5. Regulile (aceleași)
Etichetele pe fiecare cifră (observat, estimat, simulat, exemplu). Nicio sumă lângă un artist real. Fanii nu plătesc niciodată. Scenariu demonstrativ cu Coca-Cola și cei 4 artiști. Demo-ul ghidat `/app/demo` rămâne funcțional. Fiecare zip trece `tsc`, `eslint`, `check.sh`, `rehearse.py` și `verify-merge.sh`.

## 6. Prezentarea pentru finală (direcția; o scrie Fable)
Pornim de la demo-ul ghidat, care e „wow”-ul validat, apoi **trecem LIVE pe beta**: membrii juriului scanează QR-ul și devin fani, telefonul Coca-Cola trimite provocarea, telefonul artistului acceptă, duelul se mișcă din continuările lor reale, iar la final Gala. Încheiem cu banii zilnici și pilotul.
