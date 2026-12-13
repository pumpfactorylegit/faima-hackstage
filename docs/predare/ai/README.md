# Cum am construit FAIMA cu AI · exportul conversațiilor (echipa MrPLENTY)

Exporturile de aici sunt conversațiile reale ale agenților AI, curățate de chei, parole, e-mailuri și linkul de predare (`scripts/export-ai.py`). Exporturile brute, nefiltrate, nu sunt publice.

## Echipa: doi oameni, trei agenți AI, rulați în paralel
| Agent | Model | Rolul |
|---|---|---|
| **A** | Claude Opus 5.5 (Claude Code, laptopul A) | Ideația, motorul (`lib/`, `app/api/`, `scripts/`), unirile, verificările, predările între agenți |
| **Fable** | Claude Fable 5.2 (laptopul B) | Prezentarea, scenariul finalei, QA-ul, testarea, critica de design, integrarea de la final |
| **Astra** | Astra 6.3 (Codex) | Interfața și designul (aplicațiile celor 8 branduri și 36 de artiști), trailerul, PDF-ul |

Agenții au lucrat în paralel și și-au predat munca prin zipuri numite pe oră (`ASTRA-runda-…`, `FABLE-…`, `faima-A-…`), cu instrucțiuni scrise în fișiere (`HANDOFF.md`, `FABLE-CITESTE-INTAI.md`, `ASTRA-CITESTE-INTAI.md`, acum în `docs/proces/`).

## Cronologia
- **Joi și vineri, 11–12 dec (înainte de start, permis de regulament: doar idei și cercetare, fără cod):** ideația. Ideea înscrisă și selectată: FAIMA, „cultura pop românească ca un campionat de 365 de zile, cu o Gală la final”. Am lucrat-o în mai multe sesiuni A, cu căutare web pe fiecare afirmație.
- **Sâmbătă, 12 dec, 10:00:** start oficial. **Primele fișiere de cod ale proiectului au ora 14:34**: dimineața a mers pe forma finală a ideii și pe planul pentru trei agenți.
- **12 dec, ~18:00–21:00:** primul demo complet (`/app/demo`). **Prejurizarea, 21:05:** evaluatorii au spus „wow” și că FAIMA e „exact un tool intern pe care Global Records îl caută”; ideea a fost validată, iar noi am trecut la construirea beta-ului.
- **Noaptea 12–13 dec:** beta-ul real, la cererea organizatorilor (nu doar Coca-Cola: 8 branduri, toți cei 36 de artiști Global Records, fiecare cu aplicația lui), soluțiile peste buget (cererea evaluatorului), brief-ul scris liber, Gala cu 5 trofee, panoul Global Records, „＋ Brand nou”, sute de verificări automate (check 111/111, repetiția 26/26).
- **Duminică, 13 dec, dimineața:** trailerul, PDF-ul de 16 pagini, testele pe telefoane, repo-ul public și predarea, cu o oră înaintea termenului.

## Cum am făcut brainstormingul și de ce am respins repede
Regula noastră: **nicio idee nu se propune înainte să verificăm pe web că nu există deja**. Am notat fiecare idee pe criteriile juriului (Impact 30, Funcționalitate 25, Originalitate 20, Aplicabilitate 15, Prezentare 10), fără să umflăm notele. Am respins în câteva minute tot ce exista deja sau încălca regulamentul. Câteva exemple din conversații:

| Ideea | De ce am renunțat |
|---|---|
| Recunoașterea pieselor cântate live → playlistul serii | Am testat: Shazam recunoaște piesa chiar și pe un concert cu sunet prost. E o funcție, nu un produs. |
| Dedicații: versul exact dintr-o piesă pentru o situație | Exista deja și nu ne convingea. |
| Hologramă AR cu artistul pe masă | Există în România (CatMusic.AR, Holosee). |
| Bilete NIBIRU cumpărate prin asistenții AI | Ticketmaster e deja în ChatGPT, Gemini și Claude; Fever are server MCP. |
| Prezicerea secundelor la care publicul dă replay | Există (Retensis, ClipForge, cercetarea YTMR500). Era analytics, nu un produs. |
| „România geamănă”: 100.000 de oameni simulați | Contrazicea miezul FAIMA: atenția reală, verificată. Oameni falși. |
| Clipuri AI care evoluează după vot | Testarea creativă cu agenți există deja în reclame; publicul nu vrea conținut AI. |
| Matchmaker de rivalități între artiști | Există (Fan Fair, TikTok LIVE Match, Verzuz). |
| Același refren cântat cu vocile AI ale mai multor artiști | Conținut AI: lumea vrea artiști reali. |
| Verificarea livrabilelor creatorilor, riderele, repertoriul pentru drepturi, potrivirea muzicii cu video | Toate există (HypePipe, EventSynth, BMAT, Epidemic Soundmatch și altele). |

**Ce a rămas:** ideea noastră de bază, construită ca un tool intern pentru Global Records: **„Brandurile plătesc. Artiștii se bat. Fanii decid. Gala încununează.”** Fanii nu instalează nimic: engagement-ul lor obișnuit de pe platforme decide duelul.

## Unde s-au dus creditele
- **Trei agenți au lucrat în paralel aproape toată noaptea**, cu runde de lucru, verificări și predări pe ore.
- **Am atins limita de utilizare de mai multe ori:**
  - A a făcut pauză de la ~02:15 la ~03:40;
  - Fable a fost blocat până la 06:00, iar A a preluat atunci integrarea;
  - A a ieșit din schemă dimineața, iar Fable a preluat predarea.
- **Doar sesiunile A**, exportate brut (cu ieșirea instrumentelor), au aproximativ 68 MB de conversație: 6 sesiuni, de la ideație la predare. Fișierele de aici sunt doar conversația, fără ieșirile instrumentelor.
- **Cifre măsurate pe laptopul B** (din transcrierile Claude Code, 11–13 dec, fără laptopul A și fără Codex):
  - 19 sesiuni și 478 de mesaje scrise de om;
  - Fable 5.2: aproximativ 790 de milioane de tokeni procesați (5,2 milioane scriși de model, 11,8 milioane de context nou, 773 de milioane de context recitit din cache);
  - Opus 5.5, pe același laptop, la ideație: aproximativ 33 de milioane de tokeni procesați.
- **Astra (Codex):** 104 fișiere de sesiune în cele trei zile.
- **Predările prin zipuri:** 128 de zipuri de lucru numite pe oră au rămas pe laptopul B, toate trimise între agenți (32 `faima-C`, 14 `faima-B`, peste 20 `pentru-Astra` și `pentru-Fable`, plus `FABLE-integrat`, `faima-A` și `ASTRA-runda`). Fiecare zip avea un fișier „citește întâi” cu ce s-a schimbat și ce urmează; `scripts/merge-from.sh` prelua din zip doar folderele agentului care l-a trimis, ca nimeni să nu calce peste munca altuia.
- **Rezultatul:** de la primul fișier de cod (sâmbătă, 14:34) la produsul final predat (duminică dimineața) au trecut sub 20 de ore. În acest timp am făcut:
  - o aplicație web completă, sincronizată pe telefoane și proiector;
  - 8 branduri cu aplicațiile lor și 36 de artiști;
  - motorul de campanii, aprobări, duel și Gală;
  - Radarul pe date reale YouTube;
  - trailerul și prezentarea, ambele din cod.

## Fișierele
| Fișier | Ce conține |
|---|---|
| `a-claude-opus-5-5-idea-ie-strategia-faima-11-dec.md` | A · strategia FAIMA pentru HACKSTAGE |
| `a-claude-opus-5-5-idea-ie-master-prompt-11-dec.md` | A · master prompt-ul pentru agenți |
| `a-claude-opus-5-5-idea-ie-campionatul-aten-iei-11-dec.md` | A · ideația: campionatul atenției |
| `a-claude-opus-5-5-idea-ie-concept-review-11-dec.md` | A · ideația: review-ul conceptului |
| `a-claude-opus-5-5-build-1-12-dec-de-la-10-00.md` | A · build-ul, ziua 1 |
| `a-claude-opus-5-5-build-2-12-13-dec-noaptea.md` | A · build-ul, noaptea (beta-ul) |
| `a-claude-opus-5-5-idea-ie-predarea-final-11-13-dec.md` | A · brainstormingul ideii (cu verificările „există deja?”) și predarea de la final |
| `b-claude-fable-5-2.md` | Fable · 6 sesiuni, de la ideație (12 dec, noaptea) la build, QA și integrare (13 dec) |
| `c-astra-6-3-codex.md` | Astra · 7 sesiuni de lucru: interfața, designul, trailerul, PDF-ul |
| `FAIMA-istoric-AI-complet.md` | Toate exporturile de mai sus într-un singur fișier, în ordine: ideația, build-ul A, Fable, Astra |
