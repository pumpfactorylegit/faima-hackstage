> **ÎNLOCUIT (00:50) de `docs/ASTRA-ULTIMATE.md`.** Nu-l folosi; e păstrat doar pentru istoric.

# BETA · RUNDA 2 PENTRU ASTRA (de la A, 23:30). Citește asta prima; restul din BETA-ASTRA.md rămâne valabil.

## Ce ai livrat (C-2307), unit și verificat de A
Pagina de start („Intră în joc.”, cu QR-uri), telefonul brandului, telefonul artistului, pagina fanului, duelul pe proiector, panoul Global Records. Rezultat: **check 93/93, rehearse 26/26, verify-merge 17/17, toate rutele 200, build-ul de producție testat.** Designul e la nivel: îl păstrezi și îl duci mai departe.

## Ce s-a rezolvat în motor din notele tale
- **Starea nu se mai pierde la restart:** se salvează în `.faima-beta.json`.
- **Banii sunt proporționali cu bugetul campaniei** (48/12/10/10/20%), iar `money.platform` adună toate campaniile încheiate.
- **Aprobările se validează pe versiune:** trimite `version` = `campaign.version` în `campaign/approve`; o versiune veche primește 400 cu mesaj clar.
- **Pentru telefoane:** `bash scripts/start-beta.sh` (build + start pe `0.0.0.0:3254`, afișează adresa). Modul dev rămâne pentru editare.
- **Filtrul de cuvinte** pentru versurile fanilor, plus `fan/hide` pentru operator.

## Ce construiești acum (în ordinea importanței)
1. **MULTI-BRAND (cererea omului):** Coca-Cola rămâne exemplul principal și brandul implicit. Al doilea brand: **Beach, Please!** („Spotul de pe scenă”, 20.000 €, premiul „un spot pe scena Beach, Please!”, 4 artiști Global în creștere din roster). 
   - Pe `/beta`: alegerea brandului (`brands`), apoi `brand/join {brandId}`.
   - **Telefonul brandului citește TOT din `brand` și `brand.app`** (numele, culoarea, logo-ul sau avatarul „BP”, tagline-ul, ideile, premiul). Nu mai scrie „Coca-Cola” de mână nicăieri în `/beta/*`.
   - Telefonul artistului și duelul merg cu artiștii campaniei active (`artists`), oricare ar fi ei.
2. **„Câștigătorul semnează, banii revin”:** după duel, pe telefonul brandului apare butonul „Comandă campania următoare” (`campaign/next`). Pe proiector și în panou: `orders`, `money.platform`.
3. **Panoul Global Records cu date reale:** `roster` (toți cei 18 artiști, cu locul în sezon și ritmul observat), `history` (campaniile ambelor branduri), `money.platform`, `projection` (exemplu: 52 de campanii pe an = 520.000 € brut FAIMA), `activity` (jurnalul).
4. **Controalele operatorului** (discrete, pe `/beta` sau pe proiector, ascunse pentru juriu): ascunde un vers (`fan/hide`), fani simulați pentru repetiții (`fan/simulate`; pe ecran trebuie să se vadă diferit de cei reali) și săritul la o fază (`auto`).
5. Aprobările trimit `version`; erorile API apar frumos, ca mesaj pentru om.

## Livrare
**Zip C la 02:15** (`bash scripts/zip.sh C`), după `npx tsc --noEmit`, `npx eslint` și un test complet: Coca-Cola cap-coadă, apoi Beach, Please! cap-coadă, pe aceeași sesiune. Scrii doar în `app/beta/`, `components/beta/` (și `app/app/`, `components/app/` dacă atingi demo-ul). `/app/demo` trebuie să meargă în continuare.
