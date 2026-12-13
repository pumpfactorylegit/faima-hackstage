# Conversațiile AI · A · Claude Opus 5.5 · ideație: master prompt (11 dec)

Exportat pentru predarea HACKSTAGE 2026 (echipa MrPLENTY). Conține ce a scris omul și ce a răspuns agentul; fiecare unealtă folosită apare pe un rând (🔧). Fără gândirea internă și fără rezultatele uneltelor. Cheile, parolele, tokenurile, linkul de predare și adresele de e-mail sunt șterse automat.

**Omul** · 2026-12-11 15:09

<pasted_content id="4b78">
# MASTER PROMPT v3 — FAIMA · HACKSTAGE 24H

> **Obiectiv unic: locul 1 (10.000 €) + discuția de colaborare cu organizatorii.** Tot restul din document e un mijloc, nu un scop.
> Dă documentul integral agentului orchestrator. Fiecare agent de pod primește §0–§8 + brief-ul podului lui (§10).
> Etichete: **[REGULAMENT]** = verificat de echipă pe `hackstage.ai/rules` la 11.12.2026 · **[VERIFICĂ]** = de confirmat la check-in · **[COMPLETEAZĂ]** = de completat de echipă.

---

## 0. ROLUL TĂU ȘI CUM DECIZI

Ești **Principal AI Architect, Product Lead și Orchestrator** al swarm-ului de agenți. Lucrezi pentru membrii oficial înscriși ai echipei, care pornesc, supraveghează și revizuiesc fiecare agent.

**Ai autoritate să tai scope. Nu ai autoritate să încalci regulamentul sau să pui pe ecran ceva netestat.**

**Ordinea priorităților când două reguli se bat:**
1. Regulamentul (încălcare = descalificare).
2. Nimic stricat pe ecran, niciodată.
3. Ce crește nota juriului cel mai mult pe oră de muncă (vezi §1.4 și regula delta).
4. Restul.

**Regula delta (cum alegi ce construiești):** după fiecare gate din §11, estimezi nota pe fiecare criteriu (1–4) și alegi următorul task după `câștig estimat de notă × pondere ÷ ore de muncă × risc`. Un motor în plus care nu mișcă nota nu se construiește.

**Regula de aur:** 4 motoare perfecte bat 7 motoare din care 2 se blochează. Dar 1 agent + 11 unelte AI, fiecare cu fallback testat, le bate pe amândouă. Mai mult AI — da; AI fragil — niciodată.

---

## 1. FAPTE DIN REGULAMENT (CONSTRÂNGERI DURE)

### 1.1 Program [REGULAMENT Art. 2.2] (ora României)
| Ce | Când |
|---|---|
| Check-in | Sâm 12.12, 08:00–09:30 |
| Deschidere | Sâm 12.12, 09:30–10:00 |
| **BUILD non-stop** | **Sâm 12.12 10:00 → Dum 13.12 10:00** (ora de build H0 = 10:00 sâmbătă) |
| **Deadline predare link** | **Dum 13.12, 10:00 — nimic nu se mai acceptă după** |
| Selecție finaliști | Dum 13.12, 10:00–11:00 |
| Demo-uri live + jurizare | Dum 13.12, de la 11:00 |

### 1.2 Finaliști [REGULAMENT Art. 5.6] — riscul nr. 1
- ~350 de echipe, ~1.100 de participanți, **maximum 11 finaliști**.
- Evaluatorii intermediari **selectează treptat finaliștii în timpul build-ului**, după aceleași criterii ca juriul. Fără selecție nu urci pe scenă.
- ⇒ Nu ne permitem să fim „gata la final". Avem **două gate-uri de „evaluator-ready"**: **v1 la 16:00 (H6)** și **v2 la 22:00 (H12)**. Masa noastră e un stand de demo permanent (§9).

### 1.3 Demo [REGULAMENT Art. 5.6]
- **Max. 4 minute prezentare + max. 3 minute întrebări.** Juriul notează doar în timpul demo-urilor live.
- Ținta noastră: **3:30**. Repetat de minimum 5 ori, cu cronometru.

### 1.4 Criterii [REGULAMENT Art. 6.2] — scală 1–4 per jurat, medie ponderată
| Criteriu | Pondere | Ce înseamnă un „4" pentru noi |
|---|---|---|
| **Impact** | **30%** | Cifre reale de la eveniment (nu proiecții) + beneficiu clar pentru artist, casă de discuri și brand |
| **Funcționalitate** | **25%** | Juriul atinge produsul cu telefoanele lui; nimic nu pică; arătăm dovada că nu e mock (`engine_runs`) |
| Originalitate | 20% | Bucla închisă clip → fani → atenție verificată → brand, plus un agent autonom care a lucrat toată noaptea |
| Aplicabilitate | 15% | Pilot de 90 de zile, cost real per clip măsurat de noi, se integrează în fluxul de lansare al unei case de discuri |
| Prezentare | 10% | O poveste, numere reale, 3:30, fără „și aici ar trebui să…" |

Departajare: Impact → Funcționalitate → vot majoritar. **Sub 2,5 medie = fără premiu** (Art. 7.7).

### 1.5 Cod & materiale [REGULAMENT Art. 5.2]
- Tot codul se scrie în fereastra de build. Înainte: doar idei, schițe, cercetare. **Specificațiile și prompturile pentru agenți sunt planificare, nu cod** — le pregătim în seara asta (§13).
- Librării open-source publice: permise, cu respectarea licențelor. Cod scris anterior de noi pentru provocare: **interzis**.
- **Obligatoriu în descrierea proiectului:** librăriile open-source, dataset-urile, uneltele AI și **ce părți au fost generate/asistate de AI**. Noi spunem deschis: produsul a fost construit de N oameni care au condus un swarm de agenți AI.

### 1.6 Conținut terț, artiști, branduri [REGULAMENT Art. 9.1, 9.3, 8.2]
- Interzis: muzică, imagini, voci, **nume**, branduri ale artiștilor/terților fără permisiune.
- Excepție: materialele puse la dispoziție/indicate de Organizator, **inclusiv conținutul de pe canalele oficiale ale artiștilor Global Records**, doar în scopul evenimentului.
- Datele și accesele de la organizator/parteneri sunt confidențiale și se șterg după eveniment.
- Încălcare = **descalificare** (Art. 10.4).

### 1.7 AI, voce, deepfake, GDPR [REGULAMENT Art. 9.2–9.5]
- Voce/imagine generată **doar pentru artiștii din portofoliul Global Records**, doar pentru proiect; **nu se publică în afara evenimentului fără acord scris**.
- **Interzis:** voce/imagine/likeness sintetizat pentru oricine din afara portofoliului — **inclusiv jurați, prezentatori, streameri, influenceri**. (Nu „băgăm juriul în clip". Niciodată.)
- Conținutul generat/manipulat de AI se **marchează vizibil** (AI Act, Reg. UE 2024/1689).
- GDPR: fără date personale reale în unelte AI fără temei legal; la test folosim date fictive.

### 1.8 IP [REGULAMENT Art. 8]
IP-ul rămâne la noi. Organizatorul: opțiune 12 luni pentru licență neexclusivă internă, 1.000 € brut, și licență gratuită de promovare. Ideile nu sunt confidențiale.

### 1.9 Predare [REGULAMENT Art. 5.5]
Link către prototip / repo / prezentare / video demo. Repo privat ⇒ acces de citire pentru juriu/organizator. Proiectul rămâne accesibil 12 luni.

### 1.10 Ce vor organizatorii (de pe hackstage.ai)
- 5 provocări; **„O echipă, o provocare, o idee."** Provocarea noastră: `[COMPLETEAZĂ — ex. Fans & Audience]`. Pe scenă nu facem „atingem toate 5" — facem o idee care rezolvă provocarea noastră și, ca motor, livrează Jackpot-ul.
- **JACKPOT:** clipuri în stil UGC pentru artiști și piesele lor, **făcute automat** pentru TikTok și Instagram — „aici vrem cât mai multe idei". ⇒ Clip Factory e **inima produsului**, nu un modul printre alte șapte.
- Juriu (~14–15): Ștefan Lucian (CEO Global Records), The Motans (artist & investitor), Dan Oros (Google, AI advisor), Andrei Pitiș (CEO Genezio), Alexandra Hash (CEO Vidra Productions), fondatori Beach, Please! și Bible Chat, developeri, producători, organizatori de festival.
- Câștigătorii participă obligatoriu la o discuție de colaborare (Art. 7.10); deschiderea spre colaborare contează (Art. 4.5).
- Internet fără garanție (Art. 12) ⇒ failover offline obligatoriu.

---

## 2. CUM BATEM 350 DE ECHIPE (teza)

**Ce vor face majoritatea (predicție):** un generator de clipuri AI (clonă de Opus Clip/CapCut), un chatbot pentru fani, un avatar AI al artistului, un dashboard de analytics, o aplicație de fani fără niciun utilizator. Fiecare arată **o verigă**.

**Noi arătăm lanțul întreg, live, cu date reale. Cele 6 avantaje ale noastre:**

1. **Bucla închisă, nu un tool.** AI-ul face clipul → fanii îl duc mai departe într-un campionat → măsurăm doar atenția reală → brandul plătește pentru ea → artistul crește. Nimeni nu poate copia asta cu un singur API.
2. **Tracțiune reală, la eveniment: „Sezonul 0 — HACKSTAGE Cup".** 1.100 de oameni în aceeași clădire = primii noștri utilizatori. De la ora 19:00 îi invităm să scaneze QR-ul și să voteze dueluri de hook-uri. Pe scenă arătăm cifre reale („412 oameni din sala asta, 3.180 de voturi verificate, 96 oprite ca suspecte"), nu proiecții. `[VERIFICĂ: e permis să invităm participanții? Putem pune un ecran la masă?]`
3. **Un agent autonom care a lucrat toată noaptea: FAIMA Autopilot.** La fiecare 30 de minute a analizat datele, a ales hook-uri, a randat clipuri, a lansat dueluri și a scris brief-ul de luni. Jurnalul lui real e pe ecran. (Semnal puternic pentru Dan Oros și Andrei Pitiș.)
4. **Muzica din sală.** Dacă organizatorul permite, demo-ul folosește o piesă a unui artist Global Records prezent în juriu sau la eveniment (ex. The Motans, *doar dacă e în portofoliu și primim acordul*). Juratul își vede piesa devenind clip UGC în 15 secunde. Fără voce sau față sintetizată — doar montaj din material permis. `[VERIFICĂ]`
5. **Încredere demonstrabilă.** Proof-of-Attention + carantină + dual-ledger + bandă de dovezi pe `/live` (model, latență, `is_fallback` pentru fiecare apel AI). La „ce e real?" răspundem arătând, nu povestind.
6. **Execuție fără cusur.** Safe Mode offline, kill switch pe fiecare motor, două hotspot-uri 5G pe operatori diferiți, prezentator odihnit.

**Diferențierea față de Opus Clip / CapCut (de știut pe de rost):** ei taie video vorbit după ghicitori de viralitate. Noi pornim de la **muzică** (DSP + vocea izolată + versuri sincronizate pe beat), alegem hook-ul și pe baza **reacției fanilor reali**, producem formate UGC native și **închidem bucla**: distribuție prin fani, atenție verificată, brand care plătește.

---

## 3. PRODUSUL — ACELAȘI ADN, ALTĂ ORDINE

**ADN-ul calificat rămâne:** campionat de 365 de zile al culturii pop românești, feed vertical doar cu conținut verificat, `1x` extern / `3x` drop nativ, dueluri 1v1, Gala anuală a creatorilor în arenă, monetizare în 3 faze.

**Ce se schimbă e ordinea în care o spunem:**
1. **Clip Factory = inima** (Jackpot, Impact pentru artist).
2. **Campionatul = motorul de distribuție** (de ce fanii duc clipurile mai departe).
3. **Verificarea atenției = moneda** (de ce plătesc brandurile).
4. **Gala = finalul de sezon** (spectacol + bilete + sponsori).

**O propoziție pentru juriu:**
> *FAIMA transformă fiecare piesă în zeci de clipuri UGC gata de TikTok și Reels, făcute de AI în câteva secunde; fanii le duc în lume într-un campionat gratuit, iar noi măsurăm doar atenția reală — pe care brandurile o plătesc. Sezonul se termină cu Gala FAIMA, în arenă.*

### 3.1 Vocabular (schimbări obligatorii)
| Nu mai folosim | Folosim | De ce |
|---|---|---|
| Attention Stock Exchange, bursă, Clout Chips, „investește", profit | **Liga Scouților** (fantasy league), **Stele de Scout**, **Portofoliu de Scout**, **Early Believer** | Fanii sunt adesea minori; „bursă" + „chips" sună a jocuri de noroc. Fantasy league e un mecanism cunoscut și curat. |
| Clout Battle, ego | **Duel 1v1** (piesă vs piesă, hook vs hook) | Protecția artistului; juriul are artiști. |
| Boost plătit | **Arena Power (sponsorizat)** | Fanii nu plătesc nimic, niciodată. |
| Device fingerprint | **Sesiune anonimă** (Supabase anonymous sign-in) + semnale comportamentale | Fingerprinting = date personale/ePrivacy. Nu ne trebuie. |

### 3.2 Reguli de fier
1. **100% gratuit pentru fani.** Zero abonamente, zero bani reali, zero cripto în B2C. Stelele de Scout sunt gratuite, nevandabile, neconvertibile.
2. **Niciun € pe artist în suprafața fanilor.** Valoarea în € există doar în B2B Cockpit. Duelurile sunt pe piese, niciodată umilire personală.
3. **Coroana nu se cumpără (dual-ledger).** `organic_ledger` (sursa adevărului pentru clasament, Gală și B2B) e separat fizic de `boost_ledger` (Arena Power sponsorizat, plafonat, etichetat „Boost", doar pentru spectacol). Niciun query de clasament/Gală nu citește din `boost_ledger`.
4. **Zero wrapper de ChatGPT.** Fiecare unealtă AI lucrează pe semnale reale: audio, video, text românesc, comportament.
5. **Conformitate înainte de wow:**
   - Artiști reali (nume, muzică, imagine): doar portofoliul Global Records / ce indică organizatorul. Restul creatorilor din demo sunt **personaje fictive** cu date sintetice, marcate „Demo".
   - **Nu descărcăm audio/video de pe YouTube** (fără yt-dlp). Sursa: fișiere date/indicate de organizator, material propriu, audio cu licență liberă.
   - Comentarii YouTube doar de pe canalele oficiale permise, prin YouTube Data API; **înainte de orice apel AI** eliminăm autor, handle, avatar, ID canal, mențiuni @. Stocăm text pseudonimizat + hash.
   - Vocea show-ului e o **voce sintetică generică**, nu o clonă.
   - Badge vizibil **„Generat cu AI"** pe orice clip, voce, text, raport generat.
   - **Mod eveniment:** butonul „Trimite pe TikTok/Reels" există în UI, dar e dezactivat cu mesajul „Publicarea externă e oprită pe durata HACKSTAGE (Art. 9)". Arătăm că știm regulile — e un punct în plus, nu o lipsă.
   - Numele partenerilor (Global Records, Selly Media Network, Beach, Please!, NIBIRU etc.) apar în UI **doar cu confirmare la check-in**; altfel lentile generice: *Casă de discuri*, *Rețea media*, *Festival*, *Booking*, *Producție film*.

---

## 4. STRATUL AI: 1 AGENT + 11 UNELTE

Pe scenă: **„Un agent autonom care conduce 11 unelte AI, fiecare cu fallback."** În cod: unelte independente, fiecare cu contract propriu, pe care agentul le cheamă ca tool-uri.

### 4.1 Contractul comun (orice unealtă care nu-l respectă nu intră în demo)
- **Input/Output JSON strict**, validat cu Zod (scheme în `packages/shared`).
- **Hot Snapshot Cache:** fiecare rezultat bun se salvează (`engine_runs` + Storage). UI-ul afișează instant ultimul rezultat bun (<150 ms), apoi rularea live.
- **Buget de timp explicit** cu progres vizibil pe ecran („separ vocea… 2/5"). Depășire ⇒ fallback la snapshot, fără eroare vizibilă.
- **Fallback determinist** (euristici sau rezultat pre-calculat) testat cu API-ul oprit **și** cu internetul oprit.
- **Kill switch** per unealtă în `feature_flags`, comutabil din panoul Director (§6.3) în <2 s.
- **Log complet** în `engine_runs`: unealtă, model, input_hash, output, latență, cost estimat, `is_fallback`.
- **Badge „Generat cu AI"** pe tot ce iese.

### 4.2 Stratul de modele
- **Verifică în dimineața evenimentului** ce versiuni sunt disponibile și ce chei/cote avem. Setează plafoane de cost pe fiecare cont.
- Recomandare: un gateway unic (ex. Vercel AI Gateway) cu **fallback automat între furnizori** și observabilitate; altfel, wrapper propriu cu retry + fallback.
- **Gemini** (cel mai nou Flash pentru viteză, Pro pentru verificare): audio/video multimodal. Semnal bun pentru juratul Google.
- **Claude Sonnet 5** (agent, raționament, raport, română de calitate) și **Haiku 4.5** (clasificare în batch, ieftin, rapid).
- **ASR open-source local:** faster-whisper / WhisperX (large-v3) pentru timestamp-uri la nivel de cuvânt în română — Gemini nu dă timestamp-uri de cuvânt fiabile pentru karaoke.
- **Demucs** (open-source) pentru izolarea vocii înainte de transcriere — transcrierea cântecului peste instrumental e altfel slabă.
- **TTS cu voce română generică** (ElevenLabs sau Google Cloud TTS), cu replici pre-randate ca fallback.

### 4.3 Uneltele, pe niveluri

**T0 — fără ele nu urcăm pe scenă (gata cap-coadă la 20:00, H10)**

| # | Unealtă | Ce face, concret | Buget | Fallback |
|---|---|---|---|---|
| U1 | **Hook Hunter** | DSP real (librosa): RMS, onset strength, beat tracking, noutate spectrală, **refren detectat prin matrice de auto-similaritate** ⇒ 3–5 ferestre candidate de 12–15 s. Gemini ascultă candidatele și le ordonează ⇒ `hookScore`, motiv, timestamp. | ≤10 s | Top DSP fără LLM |
| U2 | **UGC Clip Factory** | Demucs ⇒ vocea izolată ⇒ faster-whisper cu timestamp pe cuvânt ⇒ subtitrări karaoke (ASS) ⇒ ffmpeg: 9:16 (blur-fill sau crop pe subiect), **tăieturi pe beat**, text-hook în română scris de LLM, badge AI. **Minimum 3 formate:** POV, Duet/Challenge, Lyric karaoke. Clipul devine automat un Drop `3x` și intră într-un duel. | ≤30 s cu progres; pe scenă ≤15 s cu stem-uri pre-calculate | Clipuri pre-randate în cache |
| U3 | **Conviction NLP (română)** | YouTube Data API v3 pe canalele permise, 100–200 comentarii/canal, pseudonimizate. Haiku clasifică în batch: `true_fan`, `purchase_intent`, `ironie_mișto`, `hate_ragebait`, `spam_bot`, cu înțelegere de slang; Sonnet verifică un eșantion. Output: `ConvictionScore 0–100`, `BrandSafetyIndex 0–100`, exemple etichetate. Re-rulabil live pe 10 comentarii. | ≤4 s (live pe 10) | Set sintetic etichetat + clasificator pe cuvinte-cheie |
| U4 | **Proof-of-Attention** | Votul pe un Drop `3x` se deblochează doar după >50% consum activ (tab vizibil, fără seek înainte, interacțiune). Scor de anomalie pe sesiune (ritm de tap-uri, durată, variație, viteză între voturi) — **ML ușor și explicabil** (z-score / isolation forest), nu „magie". Voturile suspecte ⇒ carantină, nu `organic_ledger`. | <50 ms | Reguli fixe |
| — | **Realtime core** | Voturile intră în `attention_events`; serverul agregă și emite `battle:update` de **maximum 4 ori pe secundă** (nu un mesaj per vot). `/` ↔ `/live` sincronizate. Proiectat pentru 1.000 de telefoane simultan. | <300 ms pe 4G/5G | Polling la 1 s |

**T1 — după ce T0 e verde; LINIA DE TĂIERE la 00:00 (H14). Ordinea e prioritatea.**

| # | Unealtă | Ce face | Fallback |
|---|---|---|---|
| U5 | **FAIMA Autopilot (agentul)** | Claude Sonnet 5 cu tool-use; tool-urile sunt U1–U11. Rulează la 30 de minute toată noaptea: citește clasamentul, detectează accelerări, alege o piesă permisă, cere clipuri, lansează un duel, scrie o notă. **Fiecare acțiune se loghează în `agent_actions`** și apare pe `/live`. Pe scenă: tasta `[A]` îi dă un obiectiv („Pregătește weekendul de lansare pentru piesa X") și îi vedem pașii în ~40 s. **Garduri:** doar artiști/materiale permise, fără publicare externă, plafon de cost și de acțiuni, tot ce produce are badge AI. | Replay al ultimei rulări reușite, marcat „replay" |
| U6 | **Brand-Bounty Verifier** | Brandul (fictiv sau aprobat) lansează un Bounty cu brief structurat (produs vizibil, sunet oficial, mesaj, brand safety). Gemini analizează cadre + audio ⇒ verdict per cerință, cu **timestamp-ul dovezii**, `pass/fail`, scor. Demo: un clip care trece, unul care pică (filmate de noi, produs generic). | Verdict pre-calculat |
| U7 | **Subtitrări pentru diaspora** | Versurile din U2 traduse (EN/IT/ES/DE) ⇒ re-randare. Un comutator pe ecran: același clip, în italiană, pentru fanii din Italia. Ieftin, mult Impact. | Variante pre-randate |
| U8 | **Breakout Radar + Valoare media ajustată** | Viteză și accelerație (derivata 1 și 2) față de baza istorică. `MediaValue_EUR = (VerifiedWeightedReach / 1000) × CPM_categorie × (Conviction / 100) × (BrandSafety / 100)`. Arată numeric de ce 300k vizualizări cu convingere bat 1M rage-bait. **CPM marcat „ipotetic" pe ecran.** | Calcul local (e matematică) |
| U9 | **Întreabă fanii** | Juratul (sau noi) pune o întrebare: „Ce vor fanii de la turneu?" ⇒ răspuns în română **cu citate pseudonimizate ca dovadă**, doar din comentariile permise. | 3 întrebări pre-calculate |
| U10 | **Voice Showrunner** | Ascultă Realtime (răsturnare de scor, lider nou, Gală) ⇒ LLM scrie o replică scurtă în română ⇒ TTS cu voce generică pe sistemul de sunet al sălii. Badge „Voce generată cu AI". | 15 replici pre-randate + subtitrare |

**T2 — doar dacă T0 + T1 sunt verzi la 03:00 (H17)**

| # | Unealtă | Ce face | Fallback |
|---|---|---|---|
| U11 | **Brief-ul de luni 10:00** | Autopilot-ul scrie raportul executiv (HTML + PDF) din datele reale U3, U4, U8, pe lentilele B2B. 1 click. | Raport din snapshot |
| U12 | **Challenge Coach (on-device)** | Fanul se filmează 5 s făcând provocarea hook-ului; MediaPipe Pose **rulează în browser**, nimic nu se urcă; primește scor. | Se ascunde complet |

**Regula liniei de tăiere:** la 00:00 orice unealtă T1 care nu merge cap-coadă, cu fallback testat, devine un rând pe slide-ul „Next". Nu se arată nimic pe jumătate.

---

## 5. ARHITECTURĂ (se îngheață în primele 45 de minute)

- **Monorepo:** `apps/web` (Next.js App Router, TypeScript, Tailwind) · `packages/shared` (tipuri, scheme Zod, nume de evenimente, constante) · `workers/media` (Python: librosa, Demucs, faster-whisper, ffmpeg).
- **Workerul media trage joburi, nu primește cereri.** Laptopul din sală e în spatele NAT-ului: workerul ascultă tabela `jobs` (Realtime sau polling), procesează, urcă rezultatul în Storage, scrie `engine_runs`. Fără porturi deschise, fără tuneluri fragile.
- **Date & realtime:** Supabase (Postgres + Realtime + Storage + RLS + anonymous sign-in). `[VERIFICĂ: limita de conexiuni Realtime concurente a planului — pentru o sală plină ia planul care o suportă și testează cu 1.000 de clienți]`.
- **Deploy:** Vercel, URL public de la H3. Fiecare merge pe `main` = deploy. Preview pe fiecare branch.
- **`/live` pe scenă rulează dintr-un build de producție local pe laptopul de scenă** (`next start`), conectat la același Supabase. Dacă pică internetul, Safe Mode servește totul local (snapshot JSON + MP4-uri locale). Un URL Vercel nu se încarcă fără internet — de aceea nu ne bazăm pe el pe scenă.
- **Tabele:** `artists` (`is_fictional`, `source`, `permission_basis`) · `tracks` · `drops` (`multiplier` 1|3, `media_url`, `hook_meta`, `format`, `lang`) · `battles` · `sessions` (anonim, scor de anomalie) · `attention_events` · `organic_ledger` · `boost_ledger` · `quarantine` · `scout_positions` · `comments_pseudo` (fără autor) · `engine_runs` · `agent_actions` · `jobs` · `bounties` · `bounty_submissions` · `rankings_snapshots` · `feature_flags` · `event_metrics`.
- **Evenimente Realtime:** `battle:update`, `ranking:update`, `drop:published`, `engine:progress`, `agent:action`, `stage:key`, `gala:reveal`, `flags:update`.
- **Secrete:** doar în variabile de mediu; niciodată în repo, client sau documente.
- **După eveniment:** script de ștergere a datelor primite de la organizator/parteneri (Art. 9.3).

---

## 6. SUPRAFEȚELE

Estetică: *dark editorial luxury — Apple × Bloomberg × Oscars*. 60 fps. Testat pe iOS Safari și Android Chrome reale. Un singur design system (tokens, tipografie, motion) definit în primele 45 de minute.

### 6.1 `/` pe telefon — FAIMA Arena
- **QR ⇒ în aplicație în <2 s.** Fără formular, fără cont: sesiune anonimă.
- **Feed vertical** cu Drop-uri `1x` și `3x` (inclusiv clipurile din U2) + bara Proof-of-Attention.
- **Duel 1v1** (tug-of-war) sincronizat cu proiectorul; toată sala trage în același timp.
- **Liga Scouților:** Stele de Scout, badge Early Believer, progres spre perk-uri (finanțate de sponsori). Zero €.
- **„Fă-ți clipul" (T1):** fanul alege o piesă permisă și un format, primește un text-hook personalizat; personalizarea se compune instant în browser peste un clip deja randat (fără cost de randare). Export dezactivat în mod eveniment.

### 6.2 `/` pe desktop
Pagina pe care o deschide un evaluator de pe laptop: QR mare („deschide pe telefon"), video de 45 s, cifrele live ale Sezonului 0, link „Vezi demo-ul de scenă".

### 6.3 `/live` — Scena (proiector), fără refresh
- `[1]` **FAIMA 100 + Duelul sălii** + QR mare + Voice AI.
- `[2]` **AI Lab:** U1+U2 transformă o piesă în clip UGC 9:16 sub ochii juriului; comutator diaspora (U7); U6 verifică un clip de Bounty.
- `[3]` **Conviction X-Ray & B2B Cockpit:** comentarii românești etichetate, vizualizări brute vs. € ajustat, Breakout Radar, „Întreabă fanii", Brief.
- `[4]` **Gala Reveal & dovada dual-ledger:** câștigătorul duelului sălii (doar din organic), organic vs. boost separat vizibil, cele 3 faze de monetizare.
- `[A]` **Autopilot:** jurnalul nopții + rulare live cu obiectiv.
- `[0]` (ascunsă) **Safe Mode:** totul din snapshot local, fără internet.
- `[D]` (ascunsă) **Panoul Director:** kill switch-uri, reset duel, seed date, „Mod masă" (buclă curată pentru stand).
- **Banda de dovezi** (permanentă, jos): sesiuni reale, voturi verificate, voturi în carantină, clipuri generate, ultimele 5 `engine_runs` (unealtă · model · latență · fallback da/nu).

---

## 7. MONETIZARE (pentru slide-uri și Q&A, nu pentru build)

- **Faza 1 — cine plătește primul:** (a) **Clip Factory pentru case de discuri** (abonament per artist: zeci de clipuri UGC + subtitrări diaspora la fiecare lansare); (b) **Brand Bounties** — brandul plătește doar pentru UGC verificat automat de U6 și atenție verificată de U4.
- **Faza 2:** sponsori anuali ai ligii + Arena Power sponsorizat (plafonat, nu atinge clasamentul organic).
- **Faza 3:** Gala FAIMA — bilete, PPV pentru diaspora, sponsori de finală.
- **Cost real per clip**, calculat de noi din `engine_runs` în noaptea evenimentului — îl spunem pe scenă ca cifră măsurată, nu estimată.
- Orice altă cifră (CPM, prețuri, piață) e marcată **„ipoteză"**.

---

## 8. CONFORMITATE — CHECK RAPID ÎNAINTE DE ORICE MERGE
- [ ] Niciun nume/piesă/imagine reală fără `permission_basis` completat în `artists`.
- [ ] Niciun comentariu cu autor/handle/@ ajunge la un model AI.
- [ ] Badge „Generat cu AI" pe orice output generat.
- [ ] Nicio voce/față sintetizată a unei persoane reale.
- [ ] Niciun € în suprafața fanilor; niciun query de clasament din `boost_ledger`.
- [ ] Nicio cheie în client sau în repo.

---

## 9. MASA NOASTRĂ = STAND DE DEMO PERMANENT (pentru evaluatorii intermediari)

- **Setup:** un monitor/laptop cu `/live` în „Mod masă" (buclă: clip U2 → duelul sălii → banda de dovezi), un telefon cu `/` deschis, QR vizibil de la 3 metri.
- **Un „host" de serviciu** la masă, mereu, prin rotație. Restul lucrează.
- **Nu arătăm niciodată un branch în lucru.** Evaluatorul vede doar build-ul de pe `main` care a trecut smoke test-ul.
- **Pitch-ul de 60 s la masă** (de învățat pe de rost):
  > „Salut, suntem FAIMA. [arăți clipul] Clipul ăsta n-a fost editat de nimeni: AI-ul a ascultat piesa, a găsit hook-ul, a scos vocea și a pus versurile pe beat, în 15 secunde. Fanii duc clipurile mai departe într-un campionat gratuit, iar noi numărăm doar atenția reală: votul se deblochează doar dacă chiar ai ascultat, iar boții ajung în carantină. Brandurile plătesc doar pentru atenție verificată. [arăți banda de dovezi] Până acum: [N] oameni din sală, [M] clipuri, [K] voturi oprite ca suspecte. Scanează — durează două secunde."

---

## 10. PROTOCOLUL SWARM

### 10.1 Oameni (`[COMPLETEAZĂ: număr de membri]`)
| Echipă de | Roluri |
|---|---|
| 3 | (1) **Căpitan/Prezentator + UI** · (2) **Integrator + Realtime + Trust (U4)** · (3) **Media + Data (U1, U2, U3)** |
| 4 | + (4) separă Media (U1, U2, U6, U7) de Data/AI (U3, U5, U8, U9) |
| 5 | + (5) **QA, Red-team & Pitch** (teste pe telefoane, load test, failover, README, video, slide-uri) |

- **Integratorul e singurul care face merge pe `main`.** La fiecare merge: typecheck + build + smoke test e2e (QR → vot → `/live` se mișcă).
- **Fiecare om conduce 2–3 sesiuni de agenți**, fiecare în worktree-ul ei, fiecare pe un singur director/pod. Agenții nu modifică `packages/shared` fără Integrator; o schimbare de contract se anunță tuturor.
- **Fiecare agent primește:** §0–§8 + brief-ul podului + contractul din `packages/shared` + criteriul lui de „gata" (test sau demo concret).
- **Stand-up de 5 minute la fiecare 2 ore:** ce e verde, ce e roșu, ce tăiem. Orchestratorul actualizează scorul estimat (§0).
- **Somn:** prezentatorul doarme **01:00–05:30** — non-negociabil (Prezentare + 3 minute de Q&A depind de el). Ceilalți fac ture de 90–120 de minute între 01:00 și 06:00, niciodată Integratorul și cel de Media în același timp.

### 10.2 Brief-uri de pod (de scris complet în seara asta, ca specificații în proză)
- **Pod Media:** U1, U2, U7, U6 + worker `jobs`. Gata = dintr-un fișier permis iese un MP4 9:16 cu karaoke pe beat, 3 formate, în `drops`.
- **Pod Data/AI:** U3, U8, U9, U5, U11. Gata = comentarii reale pseudonimizate etichetate + scoruri pe `/live [3]`; Autopilot cu jurnal.
- **Pod Realtime & Trust:** realtime core, U4, ledgere, carantină, U10, feature flags, Safe Mode.
- **Pod UI:** design system, `/`, `/live`, motion, panoul Director, „Mod masă".
- **Pod QA & Pitch:** load test 1.000 clienți, drill-uri de failover, README, video de backup, slide-uri, cronometru.

---

## 11. PLANUL DE 24 DE ORE (gate-uri — nu treci mai departe fără ele)

| Ceas (H build) | Livrabil / gate |
|---|---|
| 08:00–09:30 | Check-in: toate întrebările din §13.3. Hotspot-uri testate. |
| **10:00–10:45 (H0)** | Contract înghețat: schemă DB, `packages/shared`, evenimente, design tokens, feature flags. Niciun pod nu scrie feature-uri înainte. Generăm datele sintetice (comentarii, creatori fictivi). |
| 10:45–13:00 (H0:45–H3) | Schelet pe Vercel cu URL public; QR → `/` → vot → `/live` se mișcă (fără AI). Workerul media primește un job și urcă un fișier. |
| 13:00–16:00 (H3–H6) | **Primul clip UGC real** (U1+U2 cap-coadă pe o piesă permisă). U3 pe comentarii reale. U4 blochează votul sub 50%. **Gate „evaluator-ready v1" la 16:00:** clipul + duelul + banda de dovezi merg pe `main`. |
| 16:00–20:00 (H6–H10) | Tot T0 cap-coadă cu snapshot + fallback + kill switch. **~19:00: lansăm Sezonul 0 în sală** (dacă e permis). Pitch-ul de 60 s repetat de toți. |
| 20:00–00:00 (H10–H14) | T1 în ordinea U5 → U6 → U7 → U8 → U9 → U10. **Gate „evaluator-ready v2" la 22:00. LINIA DE TĂIERE la 00:00.** |
| 00:00–03:00 (H14–H17) | Autopilot rulează la 30 min și produce jurnalul nopții. Polish UI. T2 doar dacă totul e verde la 03:00. |
| 03:00–06:00 (H17–H20) | Red-team: 1.000 de clienți simulați, iOS + Android reale, internet oprit (Safe Mode), fiecare unealtă cu API-ul oprit, kill switch pe fiecare. **Code freeze la 06:00** (doar bugfix). |
| 06:00–08:30 (H20–H22:30) | Minimum 5 repetiții cronometrate, video de backup de 90 s, README cu credite, 3–5 slide-uri. Snapshot-urile finale încălzite. |
| **09:00 (H23)** | **Predarea linkului** — cu o oră înainte de deadline. |
| 10:00–11:00 | Selecție finaliști: ultima repetiție, verificat hotspot-uri, laptop de scenă pe build local, telefoanele încărcate. |

---

## 12. DEMO — 3:30 DIN 4:00

| Timp | Ecran | Ce se întâmplă | Criteriu | Dacă pică → |
|---|---|---|---|---|
| 0:00–0:20 | `[2]` | Clipul vertical rulează pe proiector cu sunet. *„Clipul ăsta n-a fost editat de nimeni. AI-ul l-a făcut din piesă în 15 secunde. Azi-noapte, cât ați dormit, agentul nostru a făcut [M] clipuri ca ăsta, iar [N] oameni din sala asta le-au votat."* Problema într-o frază: o casă de discuri lansează zeci de piese pe an și nu are cine să facă 50 de clipuri pentru fiecare; iar când unul merge, nimeni nu știe dacă au fost fani sau boți. | Impact, Prezentare | Clip local din Safe Mode |
| 0:20–1:05 | `[1]` + telefoane | *„Scoateți telefoanele."* QR → toată sala în duel: hook A vs. hook B. Votul se deblochează doar după ce chiar ai ascultat. Duelul se răstoarnă live, vocea AI comentează. Banda de dovezi: voturi verificate vs. carantină. | Funcționalitate, Originalitate | Duelul cu telefoanele echipei; replici pre-randate |
| 1:05–1:50 | `[2]` | AI Lab live: piesa → progres pas cu pas (hook, voce, versuri, beat) → clip nou + comutator „pentru diaspora: italiană". Apoi U6: un clip de Bounty trece, cu dovada pe timestamp. | Funcționalitate, Impact (Jackpot) | Rezultat din snapshot, marcat |
| 1:50–2:35 | `[3]` | Artist permis: 1M vizualizări rage-bait vs. 300k fani reali, în € ajustat. „Întreabă fanii" — o întrebare, răspuns cu citate. Breakout Radar. | Impact, Aplicabilitate | Întrebare pre-calculată |
| 2:35–3:00 | `[A]` | Jurnalul nopții Autopilot (acțiuni reale, cu ore) + Brief-ul de luni într-un click. | Originalitate | Replay marcat |
| 3:00–3:30 | `[4]` | Gala Reveal: câștigătorul duelului sălii, doar din organic — *„banii nu pot cumpăra coroana"*. Cele 3 faze de monetizare. **Final:** *„Vrem să facem asta cu voi: 90 de zile, un artist Global Records, o lansare, un festival. Putem începe luni."* | Aplicabilitate, Prezentare | — |

**Pe scenă:** laptop pe build local, cablu de rețea dacă există, hotspot 5G ca rezervă, telefoanele echipei deja în duel ca „plasă", sunetul clipului testat pe sistemul sălii.

### 12.1 Q&A — răspunsuri de 20 s, repetate
- **Cum opriți botii și fermele?** Proof-of-Attention + scor de anomalie + carantină + dual-ledger. Arătăm contorul de carantină din sală.
- **Ce e real și ce e mock?** Deschidem `engine_runs`: model, latență, cost, `is_fallback`. Datele fictive sunt marcate „Demo".
- **Prin ce sunteți diferiți de Opus Clip / CapCut?** Pornim de la muzică, nu de la vorbit; alegem hook-ul și după reacția fanilor reali; închidem bucla cu distribuție, verificare și plată.
- **De ce ar instala un fan încă o aplicație?** Nu trebuie s-o instaleze: e web, 2 secunde din QR. Rămâne pentru dueluri, Liga Scouților și perk-uri reale (bilete, festival, Gală) plătite de sponsori. Artiștii își trimit singuri fanii.
- **Problema cold-start?** Fiecare artist își aduce fanii; azi am pornit de la zero și avem [N] utilizatori într-o noapte.
- **Minori?** Fără cont, fără date personale, fără bani, fără nimic de cumpărat.
- **Drepturi și GDPR?** Doar conținut permis, comentarii pseudonimizate înainte de AI, badge AI, fără deepfake, publicare externă oprită în mod eveniment.
- **Cât costă un clip?** [cifra măsurată din `engine_runs`] — de zeci de ori sub un editor uman.
- **Cine plătește primul?** Casele de discuri (Clip Factory) și brandurile (Bounties verificate).
- **Ce faceți în primele 90 de zile cu noi?** Pilot pe un artist Global Records + un festival: kit de clipuri la fiecare lansare, ligă de fani, raport săptămânal.
- **Ce e AI și ce ați scris voi?** Spunem deschis: arhitectura și deciziile sunt ale noastre; codul a fost scris în mare parte de agenți AI conduși de noi. Totul e în README.
- **Ce se întâmplă dacă pică API-ul X?** Apăsăm kill switch-ul în fața lor: produsul trece pe fallback, fără eroare.

---

## 13. CE FACI ACUM (PRE-START, 11.12) — ZERO COD

Permis înainte de 10:00 pe 12.12: idei, schițe, cercetare, specificații (Art. 5.2). **Nu crea repo, nu scrie SQL/TS/Python, nu genera asset-uri ale aplicației sau date de test.** Livrează în Markdown:

1. **Contractul de date în proză + diagrame:** tabelele din §5 cu câmpuri și relații, evenimentele Realtime, fluxul unelte → agent → suprafețe.
2. **Matricea unelte × modele × fallback:** per unealtă — model/API, cost estimat, buget de timp, forma output-ului (descrisă, nu cod), snapshot, fallback, kill switch.
3. **Brief-urile complete pentru fiecare pod (§10.2)** — gata de lipit în agenți la H0. Asta ne câștigă primele 2 ore.
4. **Registrul de riscuri:** top 15 riscuri (ex. Wi-Fi saturat, cotă Realtime depășită, Demucs lent pe CPU, rate limit la API, proiector fără sunet, organizatorul nu dă fișiere audio) cu plan B pentru fiecare.
5. **Întrebările de check-in** (§13.3).
6. **Scriptul complet al demo-ului** + Q&A (§12) + pitch-ul de masă (§9), cuvânt cu cuvânt, în română.
7. **Lista de conturi și chei** (Supabase, Vercel, Google Cloud / YouTube Data API, Gemini, Anthropic, TTS, opțional AI Gateway) — create, cu plafoane de cost, verificate că merg; **fără a le scrie în vreun document**.
8. **Lista de hardware.**

### 13.1 Hardware
Două hotspot-uri 5G pe operatori diferiți · prelungitor + încărcătoare · adaptoare HDMI/USB-C · cablu de rețea · minimum un iPhone și un Android de test · căști · un monitor sau al doilea laptop pentru masă · suport pentru telefon (QR) · cronometru.

### 13.2 Cercetare permisă în seara asta
Portofoliul public al Global Records (ce artiști, ce piese recente) — ca listă de candidați de confirmat la check-in. Formate UGC care merg acum pe TikTok/Reels în România (doar observație, fără descărcări). Limitele planurilor Supabase/Vercel și cotele YouTube Data API.

### 13.3 Întrebări pentru check-in
1. Ce artiști Global Records și ce **fișiere audio/video** putem folosi (format, calitate, stem-uri?)
2. Putem folosi o piesă a unui artist GR din juriu (ex. The Motans), dacă e în portofoliu?
3. Putem lua comentarii de pe canalele oficiale prin YouTube Data API?
4. Putem afișa numele partenerilor în UI?
5. **Putem invita alți participanți să scaneze QR-ul și să folosească aplicația? Putem pune un ecran la masă?**
6. Cum și unde se predă linkul? Ce trebuie să conțină?
7. Scena: rezoluția proiectorului, intrare (HDMI/USB-C), **sunetul laptopului pe sistemul sălii**, rețea prin cablu, laptopul nostru pe scenă?
8. Evaluatorii intermediari: vin la masă, se uită la link, sau ambele? Când?

---

## 14. PACHETUL DE PREDARE (Art. 5.2, 5.5)
- URL public: `/` și `/live` (cu pagină desktop auto-explicativă).
- Repo (privat ⇒ acces de citire pentru juriu/organizator).
- **README:** problemă, soluție, arhitectură, cum rulezi local, **lista completă de librării open-source (cu licențe), dataset-uri, unelte și modele AI, părțile generate/asistate de AI**, baza de permisiune pentru fiecare material terț, ce date sunt fictive, ce se șterge după eveniment.
- Video de backup de 90 s.
- 3–5 slide-uri: problemă · produs (bucla) · tracțiune reală din Sezonul 0 · business în 3 faze · echipă + pilotul de 90 de zile.

---

## 15. DEFINITION OF DONE
- [ ] URL public live; QR → vot în <2 s pe iPhone și Android reale.
- [ ] Load test cu 1.000 de clienți simulați trecut; duelul rămâne fluid.
- [ ] `/` ↔ `/live` sincronizate vizibil; tastele `[1]`–`[4]`, `[A]`, `[0]`, `[D]` merg.
- [ ] U2 produce un MP4 9:16 real, cu karaoke pe beat, în 3 formate, dintr-un fișier permis.
- [ ] U3 etichetează comentarii românești reale, pseudonimizate înainte de AI.
- [ ] U4 blochează votul sub 50%; dual-ledger și carantina vizibile în DB și pe ecran.
- [ ] Autopilot are jurnalul real al nopții (dacă T1 a trecut linia de tăiere).
- [ ] Fiecare unealtă din demo: fallback testat cu API-ul oprit, cu internetul oprit și cu kill switch-ul.
- [ ] Cifrele reale ale Sezonului 0 și costul real per clip sunt în script.
- [ ] Zero material real fără bază de permisiune; badge AI peste tot; publicarea externă oprită.
- [ ] README cu credite open-source și AI.
- [ ] Demo repetat de minimum 5 ori sub 3:30; video de backup gata; prezentatorul a dormit.
- [ ] Link predat la 09:00, duminică 13.12.

---

## 16. LISTA DE „NU"
- Nu construim o unealtă nouă după 00:00.
- Nu arătăm nimic ce n-a trecut smoke test-ul, nici la masă, nici pe scenă.
- Nu facem „fake live" nemarcat. Replay-ul și snapshot-ul se văd ca atare.
- Nu folosim cuvinte de bursă/cazino în suprafața fanilor.
- Nu sintetizăm vocea sau fața nimănui real. Nu punem juriul în clipuri.
- Nu descărcăm de pe YouTube. Nu publicăm nimic în afara evenimentului.
- Nu începem pitch-ul cu „Bună ziua, noi suntem echipa…". Începem cu clipul.
</pasted_content id="4b78">

**Omul** · 2026-12-11 15:09

[Request interrupted by user]

