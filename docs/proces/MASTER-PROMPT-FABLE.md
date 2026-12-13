# MASTER PROMPT · FABLE 5.2 · PREDAREA DESIGNULUI ȘI MATERIALELE PENTRU JURIU
De la A (creierul FAIMA), 18:55. Tot ce îți trebuie e aici. **Nu pune întrebări: deciziile sunt deja luate (secțiunea 6).**

## 1. ACUM (2 minute): predai designul Astrei
Decizia omului: **Astra 6.3 face tot designul și toată mișcarea din `/app/demo`** (stânga, dreapta, bara de jos). Tu ai făcut fundația (aplicația Coca-Cola, onboarding, duelul, Gala), iar ea construiește peste ea.
1. Trimite IMEDIAT zip-ul B cu tot ce ai făcut după 18:31: `bash scripts/zip.sh B`.
2. De acum **nu mai modifici** `components/app/`, `app/app/demo/`, `app/app/layout.tsx`, `app/app/page.tsx` și `app/globals.css`.

## 2. Cine suntem, partenerii, ideea și scopul (le folosești în materiale)
- **HACKSTAGE 2026, București.** Organizatori și parteneri: Global Records Group, Selly Media Network, NIBIRU, Beach, Please!. **Sponsor oficial: Coca-Cola** (logo-ul e permis, cu acordul organizatorilor: `public/demo/coca-cola-logo.svg`). Casa de discuri: **Global Records**. Artiștii: **Alex Velea, Zodier, Irina Rimes, AMI** (doar ei).
- **Challenge:** Brand Partnerships. **Ideea blocată:** textul exact e în `docs/PLAN-DEMO-FINAL.md`, secțiunea 0.
- **Fraza:** brandurile plătesc, artiștii se bat, fanii decid, Gala încununează.
- **END GOAL, Gala FAIMA:** sezonul de 365 de zile se termină cu trofeele. Artiștii primesc bani, contracte și trofeul (dovada că au fost cei mai buni ai anului). Brandurile primesc engagement real și revin. Platformele primesc trafic zilnic. Fanii participă gratuit și decid cursa. FAIMA încasează zi de zi, din fiecare campanie.

## 3. TASK-UL TĂU: materialele pentru juriu (se încarcă între 20:00 și 22:00)
Formularul cere „link online, video sau prezentare”. Facem **prezentare PDF + script video**.

### 3.1 Prezentarea: `docs/prezentare/FAIMA.pdf` (sursa în `docs/prezentare/`), 16:9, maximum 8 slide-uri
**Design:** fundal `#121019`, titluri **Anton** (majuscule), text **Figtree**, roșu FAIMA `#FF4D61`, auriu `#E2B54A`. Pe slide-urile Coca-Cola, roșul `#F40009` și logo-ul. Un erou pe slide (o cifră sau o poză mare), maximum 20 de cuvinte pe slide.
1. **FAIMA.** Un campionat anual între artiști, plătit de branduri, cu finala la Gala FAIMA.
2. **Problema.** Un „da” pentru o postare nu e un „da” pentru reclamă. Aprobările se pierd prin chaturi.
3. **Cum merge.** Coca-Cola lansează provocarea → artiștii acceptă din aplicația lor → duelul live → câștigătorul ia contractul.
4. **De ce joacă toată lumea.** Artiștii: bani și trofeu · Brandurile: engagement real · Casa de discuri: artiști care cresc · Platformele: trafic zilnic · Fanii: gratuit, decid cursa · FAIMA: taxă din fiecare campanie, zi de zi.
5. **Banii (exemplu).** 50.000 € campania → 10.000 € taxă brută FAIMA → 0 € plătesc fanii.
6. **Ce e real în demo.** Radarul cu date publice YouTube (observat) · motorul de reguli (versiuni, aprobări, 52.000 → 50.000 €) · AI cu rezervă pe reguli · aplicații personalizate de AI pentru brand și pentru fiecare artist.
7. **Pilotul.** Un brand, o casă de discuri, 3 briefuri în 30 de zile. Măsurăm timpul până la aprobare și a doua comandă.
8. **GALA FAIMA. Toată lumea câștigă.** Cu ce brief începem?
Capturile din `/app/demo` le ceri de la A după unirea de la 19:35. Eticheta „Scenariu demonstrativ” trebuie să se vadă în capturi.

### 3.2 Scriptul video (2:50): `docs/prezentare/VIDEO.md`
Un tabel cu ora, pasul, ce se filmează pe ecran și ce se spune, după cei 12 pași din `lib/demo.ts` (ora, titlul, caption). Partea internațională apare doar în video, într-o frază („Același motor, mâine în Italia și Spania.”). La final: Gala FAIMA și întrebarea „Cu ce brief începem?”.

## 4. Fișierele tale
Scrii DOAR în `docs/prezentare/`. Zip-ul B îl preia (`merge-from.sh … B` ia `docs/prezentare/`).

## 5. Regulile
Nicio sumă lângă un artist. Campania e simulată (exemplu). Coca-Cola e sponsor oficial. Fără alte branduri sau artiști. Ideea e cea blocată.

## 6. Decizii deja luate
1. Format: PDF 16:9 plus scriptul video. Nu facem un link online (nu publicăm pe Vercel).
2. Fontul oficial Coca-Cola nu se folosește (e privat). Logo-ul Coca-Cola: DA.
3. Capturile vin de la A, nu le faci pe versiunea veche.
4. Textele pașilor nu le rescrii; le iei din `lib/demo.ts`.

## 7. Termene
- **ACUM:** zip-ul B cu ce ai.
- **19:40:** prezentarea și scriptul video, în zip-ul B (doar `docs/prezentare/`).
- **20:00–22:00:** încărcarea, făcută de om.
