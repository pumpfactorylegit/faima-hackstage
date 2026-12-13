# MASTER PROMPT BETA · FABLE (de la 01:00, de la A)
**01:00: CITEȘTE ÎNTÂI `FABLE-CITESTE-INTAI.md` (rădăcina proiectului): are prioritate peste tot ce e mai jos (8 branduri, 36 de artiști, juriul alege un brand, banii 95/2/3).**
**00:35 (omul): BEACH, PLEASE! E BRAND REAL ÎN PREZENTARE, așa ni s-a cerut.** Pe lângă Coca-Cola (exemplul principal, sponsor oficial), Beach, Please! apare ca brand real și partener HACKSTAGE: în scenariul finalei, în slide-uri și în video. Momentul: „Și nu e doar Coca-Cola”: Beach, Please! lansează pe aceeași platformă „Spotul de pe scenă” (un spot pe scena festivalului) pentru 4 artiști Global în creștere. Campania rămâne un scenariu demonstrativ (fără acord comercial atribuit).
**Procentele banilor NU sunt punctul prezentării:** sunt exemplu și se stabilesc după, cu partenerii. Nu insista pe ele; arată doar că banii vin din fiecare campanie și că fanii nu plătesc.
**Juriul are deja demo-ul** (l-am trimis). Beta-ul se construiește în jurul lui, cu toate funcțiile reale. Scenariul trebuie să atingă fiecare criteriu: Impact 30, Funcționalitate 25, Originalitate 20, Aplicabilitate 15, Prezentare 10.

**CORECȚIE 00:15 (omul): juriul NU scanează nimic și nu există „fani în sală”.** Fanii sunt engagement pe TikTok, Instagram și YouTube, în duel. Beta-ul = demo-ul câștigător făcut real: telefonul brandului, ecranul FAIMA, telefonul artistului, panoul Global Records. Scenariul finalei urmează asta.
Demo-ul a trecut prejurizarea cu „wow”: „exact un tool intern pe care Global Records îl caută”. Acum: BETA-ul (Astra face interfața, A face motorul) și **prezentarea pentru finală**. Tu ai trei taskuri, în ordine. Scrii DOAR în `docs/prezentare/` și `docs/qa/`. Zip B: `bash scripts/zip.sh B`.


## 0. Ce există deja (23:35) și cum îl pornești
- **Beta-ul complet e unit și verificat:** `/beta` (start, cu QR-uri), `/beta/brand` (telefonul brandului), `/beta/artist/[id]` (telefonul artistului), `/beta/fan` (fanii, prin QR), `/beta/duel` (proiectorul), `/beta/label` (panoul Global Records). Demo-ul ghidat prezentat: `/app/demo` (rezerva).
- **Două branduri pe aceeași platformă:** Coca-Cola (exemplul principal: „Vara în 15 secunde”, 50.000 €, Alex Velea, Zodier, Irina Rimes, AMI) și Beach, Please! („Spotul de pe scenă”, 20.000 €, premiul: un spot pe scena festivalului, 4 artiști Global în creștere din roster).
- **Pornire pentru telefoane:** `pnpm install`, apoi `bash scripts/start-beta.sh` (compilează și pornește pe portul 3254; afișează adresa `http://<IP>:3254/beta`). Laptopul și telefoanele în aceeași rețea (Wi-Fi sau hotspot).
- Ce e real și ce e simulat: Radarul (observat, YouTube, 18 canale), regulile de buget, versiuni și aprobări (reale), continuările fanilor (REALE, din sală), engagement-ul (simulat), banii (exemplu), AI-ul (pe reguli acum; Gemini are cota epuizată).

## 1. Scenariul prezentării pentru finală (până la 03:00) → `docs/prezentare/FINALA.md`
Structura (o rafinezi după formatul finalei, dacă îl aflăm):
1. **Deschiderea (30 s):** demo-ul ghidat `/app/demo` (wow-ul validat): Coca-Cola intră, aplicația personalizată de AI, ideile, bugetul.
2. **Trecerea pe LIVE (2 min):** „Acum nu mai e un demo.” Membrii juriului scanează QR-ul de pe ecranul `/beta/duel` și devin fani (`/beta/fan`). Prezentatorul trimite provocarea de pe telefonul Coca-Cola (`/beta/brand`), colegul acceptă de pe telefonul artistului (`/beta/artist/mara`), aprobările, duelul pornește, iar continuările juriului mișcă clasamentul în timp real.
3. **Câștigătorul și Gala (30 s):** contractul următor („Comandă campania următoare”: banii revin), clasamentul sezonului, Gala FAIMA.
3b. **Platforma (15 s):** „Și nu e doar Coca-Cola.” Pe aceeași platformă intră Beach, Please! și lansează „Spotul de pe scenă” pentru 4 artiști Global în creștere; panoul Global Records arată tot rosterul și banii pe platformă.
4. **Banii și pilotul (30 s):** de unde vin banii în fiecare zi (taxa din fiecare campanie, Clubul, Gala), fanii 0 €, pilotul de 30 de zile cu Global Records.
Pentru fiecare bucată: cine ține ce dispozitiv, ce spune (replica exactă), ce apasă, ce se vede, timpul. Plus **planul B** dacă pică rețeaua: demo-ul ghidat `/app/demo` merge singur pe laptop.

## 2. Întrebările juriului (până la 04:00) → `docs/prezentare/QA.md`
Cele mai probabile 12 întrebări și răspunsul de 1–2 fraze: de ce ar plăti un brand, cum câștigă FAIMA, ce e real și ce e simulat, drepturile și aprobările, de ce Global Records, cum convingi artiștii, fanii (gratuit, de ce participă), AI-ul (ce face, ce nu face, rezerva pe reguli), datele Radarului, scalarea (Italia, Spania), primii 30 de zile, riscurile.

## 3. Testarea beta-ului pe telefoane reale (după unirea de la 04:30) → `docs/qa/RAPORT.md`
Parcurgi fluxul din `docs/PLAN-BETA.md` (secțiunea 3) pe 3 dispozitive (laptop + 2 telefoane) și listezi bugurile: ecranul, pașii de reproducere, ce te așteptai, ce s-a întâmplat, gravitatea. Le trimiți lui A și Astrei.

## Plus (dacă rămâne timp)
Prezentarea PDF actualizată cu capturi din beta; scriptul video (2:50) pentru varianta live; declarația AI (`docs/AI-DISCLOSURE.md`: Claude Opus, Fable, Astra/Codex, Gemini; vizualurile generate cu AI în `components/app/`).

## Reguli
Campania e un scenariu demonstrativ. Nicio sumă lângă un artist. Fanii nu plătesc. Ideea e cea blocată (`docs/PLAN-DEMO-FINAL.md`, secțiunea 0).
