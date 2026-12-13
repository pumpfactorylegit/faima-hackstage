# FAIMA / Verificări pentru echipă

12 decembrie 2026 · Pachet 16:13 · Document intern de lucru

Am comparat cele șase fișiere ale arhivei cu sursele locale disponibile până la aproximativ 16:24, pe laptopul cu ecranul de ofertă. Am recitit fluxurile, am refăcut aritmetica și am verificat coerența textelor. Nu am rulat aplicația, testele sau repetiția. Alte copii ale proiectului pot avea modificări mai noi.

## Ce aș repeta prima dată

**Un „da” la postare organică e suficient pentru o reclamă plătită?** Pe Nova, marcați o aprobare în prima versiune. Schimbați utilizarea și lăsați sala să vadă simultan 52.000 € și 0/4. Varianta B rezolvă depășirea. Acordurile oamenilor rămân de obținut. La final, țineți pentru două secunde pe ecran diferența dintre acceptul artiștilor și aprobarea campaniei.

Am folosit prioritatea din nota de la 16:11. Pe scenă contează deciziile managerului, brandului și artiștilor. Nova rămâne exemplul fictiv cu care e posibilă demonstrația ofertelor. Ecranul arată încă România și Italia. În scenariul video am păstrat extinderea, releul și sezonul. „Secunda 12” și stagiul plătit din V6 rămân idei pentru discuțiile despre producție. Nu le-am inclus între funcțiile demonstrate.

## De rezolvat înainte de proiector

### A / Decizia comercială

1. **Acordul artiștilor și aprobările campaniei se pot despărți.** În lib/logic.ts, approve verifică rolurile, bugetul și componența prin recompute. Nu cere teamAccepted din lib/invites.ts. Proba critică este să lipsească un răspuns în timp ce toate rolurile au aprobat. Comportamentul dorit pentru o lansare reală este „în așteptare”. În demonstrație arătați cele două etape în ordine. Dacă nu schimbați regula, descrieți exact ce înseamnă fiecare stare.
2. **O persoană care a refuzat poate reveni.** În app/stage/brief/page.tsx, selecția utilizării sau a piesei transmite lista locală de excluderi. Schimbarea făcută de pe ecranul de ofertă poate lipsi din această listă. lib/logic.ts reconstruiește echipa când primește lista. Proba critică este un refuz urmat de schimbarea piesei. Vlad trebuie să rămână în afara echipei până la o decizie explicită. Pentru repetiție, faceți schimbarea de drepturi înainte de refuz.
3. **O confirmare poate schimba echipa din propunere.** Ruta app/api/offers/[oid]/route.ts recalculează echipa inclusiv la trecerea în „confirmată”. Dacă Tudor a intrat în Nova după prima propunere, verificați că managerul vede diferența și o aprobă înainte de confirmare. Testați și o cerere fără artist disponibil și una fără buget convenit. O propunere nouă trebuie revăzută dacă oamenii s-au schimbat.
4. **Versiunea văzută de om contează.** La un refuz, lib/invites.ts transferă accepturile anterioare la versiunea nouă. Aprobările comerciale se golesc separat. În ruta de aprobare este transmis rolul, iar versiunea este preluată de pe server. Verificați ce se întâmplă dacă o fereastră răspunde la v1 după ce alta a deschis v2. Pentru pilot, cereți reconfirmare când termenii persoanei s-au schimbat.
5. **Raportul la egalitate.** În lib/logic.ts, recommendNext alege varianta românească atunci când scorurile sunt egale și pozitive. La 10 și 10 ambele praguri sunt atinse. Nicio direcție nu are mai multe contribuții. La zero pe ambele direcții nu există dovezi pentru o recomandare. Pentru scenă, rezultatul prezentat este oferta aprobată. Raportul de după publicare se arată separat, pe materialul simulat.

### B / Ce vede juriul

- **Aceeași comandă verbală, două efecte.** Pe /stage/offer, din starea inițială, O trimite, X simulează refuzul lui Vlad și intră Tudor, Y simulează acceptul lui Tudor. Pe /operator, „Talentele răspund” simulează Elia și Marco. Nu amestecați comenzile. app/artist/page.tsx trimite o idee creativă în exemplul citit. La tastatură operatorul joacă răspunsurile. Evitați să atribuiți acțiunea unei persoane de pe telefon.
- **De ce Bursa vine înainte.** lib/club.ts exclude oamenii ocupați. Dacă Nova îl are deja pe Tudor, o cerere nouă nu mai primește perechea Sonia și Tudor cât timp Nova e deschisă. Propuneți perechea la cererea de băuturi înainte de a simula refuzul din Nova. Lăsați prima cerere ca propunere. Sunt două campanii distincte.
- **Text pentru Radar.** „Casa de discuri vede ce clipuri au ritm. Managerul decide pe cine contactează.” În codul citit, cererile vin de la brand, din exemple sau din încheierea unei lansări. Creșterea vizualizărilor publice nu generează direct o ofertă comercială.
- **Text pentru Bursă.** „Propunere de echipă pentru etapa din România.” În fluxul inițial de aici, partenerul din țara vizată poate veni ulterior. Pasajul din README despre condiția obligatorie a partenerului local trebuie precizat pe etape. Cardurile cu buget în negociere merită eticheta „cerere”, fără „finanțată”.
- **Traseul real.** /stage/brief și /stage/offer citesc prima lansare, Nova. /stage/result/nova-1 este pagina de rezultat pentru Nova. Aceasta nu este continuarea cererii de 40.000 €. Descrieți Nova drept simulare și separați vizibil exemplele. În varianta analizată, „Ziua următoare” schimbă lansarea activă, dar ecranele menționate continuă să citească Nova.

## Probe refăcute

**Buget ilustrativ Nova.** Trei roluri românești însumează 18.000 €, iar Elia adaugă 6.000 €. Premiul, recompensele, producția și serviciul însumează 26.000 €. Organic A = 50.000 €. Reclamă A = 52.000 €. Reclamă B = 50.000 €. Tudor și Vlad au același onorariu în exemplu. Cu Marco în locul lui Elia, totalul urcă cu 1.000 € în fiecare variantă. Serviciul FAIMA de 10.000 € este inclus în total. Câștigul net rămâne necunoscut.

**Memorie simulată.** 34/40 = 85%. 28/31 ≈ 90,32%. Media neponderată ≈ 87,66%, afișată 88%. Dacă se adună contribuțiile, 62/71 ≈ 87,32%, afișabil 87%. Formula din lib/memory.ts folosește prima metodă. Cele 56 de continuări atribuite materialelor perechii sunt 19 + 9 + 17 + 11. Cele șase contribuții rămase în prima campanie aparțin Liei. Rata descrie campaniile, iar istoricul nu probează eficiența financiară a perechii.

**Radar.** În copia locală data/radar.real.json sunt 30 de citiri pe serie, între 11:11:28 și 15:58:11, ora Bucureștiului. Durata este de 17.203 secunde. Pentru fiecare clip am verificat diferența dintre ultimul și primul contor, înmulțită cu 3.600 și împărțită la durată, cu rotunjire la cel mai apropiat întreg.

| Artist | Prima valoare | Ultima valoare | Creștere | Vizualizări/oră |
|---|---:|---:|---:|---:|
| Alex Velea | 81.529 | 93.008 | 11.479 | 2.402 |
| Zodier | 33.533 | 38.857 | 5.324 | 1.114 |
| Minelli | 15.879 | 20.449 | 4.570 | 956 |
| AMI | 331.635 | 334.515 | 2.880 | 603 |
| Irina Rimes | 847.513 | 850.084 | 2.571 | 538 |

Tabelul este o verificare a instantaneului salvat. Eticheta de 18 canale vine din fișier. scripts/build-radar.py exclude patru nume, alege un clip per artist și păstrează cinci serii. Cele 22 de canale din nota mai veche pot reprezenta baza înainte de filtrare. Fără setul brut complet din acel moment nu pot confirma independent topul sau proveniența tuturor canalelor. Pe scenă citiți intervalul din ecran. Dacă măsurătoarea e veche, numiți-o „captură”. Ritmul mediu nu măsoară accelerarea, originea geografică sau vânzările.

## Declarații care merită corectate

- **AI și date.** AI-DISCLOSURE.md spune că toate datele transmise sunt fictive. În lib/insight.ts, când este activat modelul și se solicită interpretarea, mesajul include nume de artiști, titluri și cifre publice din Radar. Nu am verificat traficul efectiv. Formulare propusă, dacă folosiți această opțiune și aveți permisiunea necesară — „Scenariile de campanie sunt fictive. Pentru comentariul opțional al Radarului, modelul poate primi metadate publice despre clipurile selectate și valori agregate.” Alternativa este comentariul pe reguli. Evitați texte libere cu date personale la demo.
- **AI și conținut.** lib/arbiter.ts evaluează descrierea. O evaluare a unui text nu autentifică un clip. lib/montage.ts selectează până la șase contribuții prin reguli. O selecție de identificatori nu dovedește randarea unui film. Regula de unicitate din lib/logic.ts compară pseudonimele folosite în demo.
- **Verificare.** În scripts/check.sh am numărat 50 de verificări declarate. scripts/rehearse.py folosește o secvență diferită, cu Italia și contribuții. Un rezultat verde raportat pentru acea secvență nu probează traseul tastelor O, X, Y, animația sau prezentarea pe proiector.
- **Piață.** [Studiul MOCAPP și HypeAuditor](https://mocapp.net/studiu-influencer-marketing-romania-2026/) estimează piața românească de influencer marketing la 121 milioane € în 2026. Aș păstra cifra doar pentru întrebări. Omit cifra de 32,6 miliarde $ ca plată directă către creatori. Sursele secundare amestecă valoarea pieței, cheltuielile brandurilor și încasările creatorilor. Calendarul de 365 de zile este viziunea produsului.
- **Predare.** [Regulamentul HACKSTAGE](https://hackstage.ai/rules) tratează declarația de componente, date și asistență AI la art. 5.2. Art. 5.5 privește predarea până la 13 decembrie, ora 10:00. Art. 5.6 stabilește până la patru minute de prezentare și trei minute de întrebări. Art. 5.8 cere acordul organizatorului pentru echipamente suplimentare pe rețeaua locației. Verificați și limitele de folosire a materialelor din art. 9. Documentul acesta este intern.
