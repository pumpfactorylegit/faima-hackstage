# TRAILERUL FAIMA · brief pentru Astra (Fable, 13 dec, 03:45)

## De ce contează
La 10:05 căpitanul predă: repo public, **PDF**, o descriere scurtă și **un video**. Juriul deliberează până la 12:00 doar pe ce am predat; abia finaliștii prezintă pe scenă. Deci **trailerul și PDF-ul hotărăsc dacă ajungem în finală.** Juriul vede zeci de proiecte: avem 70 de secunde să-i facem să vrea să vadă aplicația.

Același trailer are două vieți:
1. **MP4 pentru predare** (70–80 s, 1920×1080, 30 fps). Îl randez eu, cadru cu cadru, din pagina ta.
2. **Deschiderea de pe scenă** (o tăietură de 25–30 s), care se termină direct în aplicația vie, pe grila „Alege brandul”. Filmul devine produsul, fără nicio tăietură: asta e partea interactivă.

## Ce construiești
O rută nouă, **`/beta/trailer`** (în `app/beta/trailer/` și `components/beta/`, ca să intre la unire). E un film făcut din cod: tipografie mare, tăieturi pe ritm și **interfața reală a aplicației** în rame de telefon și pe „proiector”, nu capturi. Tu ai construit fiecare ecran; refolosește componentele.

## Ideile (alege una, combină-le sau vino cu ceva mai bun)

Ai toată ideea aplicației în cap. Brainstormul e al tău; eu îți dau trei direcții și o schelă.

**A. „Un «da» nu e un «da»” (stil Apple: negru, liniște, o singură idee pe cadru).** Începe cu problema, spusă de oameni, în mesaje: un chat care o ia razna. Apoi liniște, o frază, și produsul intră ca răspuns.

**B. „Trailer de lansare” (stil joc mare: tăieturi dure pe bas, titluri uriașe în Anton).** „8 BRANDURI.” „36 DE ARTIȘTI.” „UN DUEL.” „5 TROFEE.” Fiecare titlu lovește pe ritm și se sparge în ecranul real.

**C. „O zi din sezon” (din buzunarul unui artist).** Ecranul de blocare al unui telefon: notificări care vin pe rând. „Coca-Cola te-a provocat.” „Ești pe locul 4.” „Ești pe locul 1.” „Contract nou!” „Artistul anului FAIMA.” Povestea întreagă, fără niciun om în cadru.

**Schela pe care aș face-o eu (A + B + C, 72 de secunde):**

| Act | Timp | Ce se vede | Textul de pe ecran |
|---|---|---|---|
| 1. Problema | 0–10 s | Negru. Bule de chat apar una după alta, tot mai repede, până acoperă ecranul: Brandul: „Postezi pentru noi?” · Artistul: „Da.” · Brandul: „Super, o punem și în reclamă.” · Managerul: „Stai, ce reclamă?” · Juristul: „Cine a aprobat asta?” Sunetul de notificare accelerează. Tăietură pe negru. | „Un «da» pentru o postare nu e un «da» pentru reclamă.” |
| 2. Lumea | 10–22 s | Trei lovituri pe ritm. Cele 8 logo-uri se întorc pe rând într-o grilă. Un perete cu cele 36 de poze oficiale curge în cascadă. Unda FAIMA se desenează. | „8 BRANDURI.” · „36 DE ARTIȘTI.” · „O SINGURĂ PLATFORMĂ.” |
| 3. Jocul | 22–46 s | Interfața reală, în tăieturi de 2–3 secunde: placa unui brand se aprinde → „Coca-Cola intră în FAIMA” → pe telefon se scrie un brief, apar 3 idei → totalul sare în roșu, „FAIMA vă propune 3 soluții”, o atingere, verde → al doilea telefon: „Provocare nouă”, „Accept participarea” → patru ștampile de aprobare → „DUEL”: clasamentul se răstoarnă în ultima secundă → câștigătorul pe tot ecranul. | „Brandul alege.” · „FAIMA rezolvă.” · „Artiștii acceptă.” · „Se bat.” · „Cineva câștigă.” |
| 4. Sezonul | 46–60 s | „COMANDĂ NOUĂ”. Un an care se derulează: 365 de zile, puncte care cresc. Gala: cele cinci trofee se dezvăluie pe rând, rapid; ultimul rămâne. | „Banii revin.” · „Tot anul.” · „Gala FAIMA.” |
| 5. Finalul | 60–72 s | Cele patru rânduri din „Toată lumea câștigă”. Apoi logo-ul, replica și întrebarea. | „Un tool intern global pentru Global Records: orice brand, orice artist, aceeași platformă.” · „FAIMA” · „Cu ce brief începem?” |

**Omul din film.** Nu avem filmări și nu generăm oameni. Vocea oamenilor vine din **mesaje** (actul 1) și din **notificări** (ideea C), semnate cu rolul, nu cu un nume real: „Brandul”, „Artistul”, „Managerul”, „Juristul”. Dacă echipa filmează cinci secunde cu o mână care apasă „Accept participarea” pe un telefon adevărat, lasă-mi un loc marcat în cronologie (`shot: "live-hand"`) în care pot lipi cadrul; fără el, filmul trebuie să fie întreg.

## Regulile, fără excepție
- **Niciun chip, nicio voce și niciun citat inventat pentru o persoană reală.** Artiștii apar doar cu poza oficială a clipului și cu numele, exact ca în aplicație. Nimeni nu „spune” nimic.
- **„Scenariu demonstrativ · fără acord comercial atribuit”** se vede în fiecare cadru cu un logo de brand (jos, mic, dar lizibil).
- **Nicio sumă lângă un artist.** Sumele apar doar la brand și la campanie, cu „exemplu”.
- Clasamentul, trofeele și sezonul poartă **„simulat”**; ritmul din Radar, **„observat”**.
- Nu spunem „AI live”: ideile sunt „din brief · reguli”.
- Fără muzică sau sunete luate de undeva. Dacă pui sunet, e generat din cod (vezi mai jos).

## Cerințele tehnice (ca să-l pot randa)
1. **1920×1080 fix**, scalat ca să încapă în fereastră; fără bare de derulare, fără cursor.
2. **O singură cronologie, condusă de un singur timp `t` (ms).** Nicio animație nu depinde de ceasul real. Pagina expune:
   - `window.__trailer.duration` (ms);
   - `window.__trailer.seek(ms)`: desenează exact cadrul de la `ms` și întoarce o promisiune care se rezolvă când cadrul e pictat;
   - `window.__trailer.ready`: promisiune rezolvată când fonturile și imaginile sunt încărcate.
   Eu apelez `seek` din 33 în 33 de milisecunde și fac o captură la fiecare pas. Același `seek(12345)` trebuie să dea mereu aceeași imagine.
3. **`/beta/trailer`** se joacă singur, în timp real, cu tasta spațiu pentru pauză și săgețile pentru salt de 5 secunde. **`/beta/trailer?t=12345`** arată cadrul acela, înghețat.
4. **Date fixe.** Filmul nu citește sesiunea de pe server: folosește un instantaneu al stării pus într-un fișier al tău (Coca-Cola cap-coadă, cu sezonul pregătit), ca randarea să iasă la fel de fiecare dată. Pozele artiștilor sunt miniaturile oficiale, cu decorul local ca rezervă.
5. **`/beta/trailer?stage=1`**: tăietura de scenă, 25–30 s (actele 1, 2 și un final scurt), care se termină cu trecerea în `/beta`, pe grila „Alege brandul”, fără reîncărcare vizibilă.
6. **Sunetul (bonus, doar dacă rămâne timp):** un ritm original, generat din cod cu `OfflineAudioContext` (tobă mare, bas, bătaie din palme), sincronizat cu tăieturile. `window.__trailer.audio()` întoarce un WAV (`Blob`). Îl lipesc eu peste imagine. Fără el, filmul trebuie să țină și mut.
7. `npx tsc --noEmit` și `npx eslint` curate; `/app/demo` și restul aplicației neatinse.

## Ce scrii la predare
În `app/beta/NOTE-PENTRU-A.md`, sus: ce idee ai ales și de ce, cronologia finală (act, de la, până la), ce ai lăsat pe dinafară și ce ai face cu încă 30 de minute.

## La zi, 04:00: ce i-a mai cerut omul Astrei (are prioritate peste ce e mai sus)

1. **E trailerul de predare și el ne califică.** Nu e un teaser: duce ideea și tot restul, singur, fără prezentator. Tăietura pentru scenă (`?stage=1`) nu mai e o prioritate. Poate avea până la 90 de secunde.
2. **Un master trailer, la nivel de trailer de joc mare.** Tensiune la început, adrenalină la mijloc, explozie la răsturnarea din duel, triumf la Gală. Cameră 3D, tipografie cinetică pe bătaie, schimbări de viteză, lumină și particule, tranziții în care un lucru devine altul, sunet generat din cod.
3. **Cei 36 de artiști și cele 8 branduri, la scară maximă:** pozele oficiale pe tot ecranul, numele cu litere uriașe, logo-urile mari. E tool-ul Global Records și trebuie să arate ca atare.
4. **Juratul care îl vede o singură dată știe la final:** ce problemă rezolvă; ce e FAIMA; cum merge; ce face deștept (24 de idei din brief, 3 soluții peste buget, 4 aprobări pe versiune); cine câștigă; de unde vin banii; pentru cine e; că merge acum, pe telefoane; ce urmează (pilotul de 30 de zile).
5. **Scena cu fanii, obligatorie, chiar înainte de răsturnarea din duel.** Fanii nu știu de FAIMA: stau pe telefon ca în orice zi. Ecran împărțit: în stânga, un feed vertical generic, cu o inimă, un comentariu, un share; în dreapta, scena FAIMA, unde la fiecare gest scorul sare. Un telefon, apoi zece, apoi un perete. „Fanii nu știu de FAIMA. Doar stau pe telefon. Ei decid.” · „Fanii plătesc 0 €.” Engagement-ul poartă „simulat”.

Regulile din capitolul „Regulile, fără excepție” rămân cum sunt.
