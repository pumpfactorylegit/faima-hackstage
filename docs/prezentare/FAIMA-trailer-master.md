> În această predare, MP4-ul final se află în [02-FILM](../../../../02-FILM/public/faima-film/FAIMA.mp4). Acesta este fișierul denumit în continuare FAIMA-trailer-master.mp4.

# FAIMA | Cine ia contractul?

Acesta este montajul de 90 de secunde pentru ecranul HACKSTAGE și YouTube. Pentru proiecție, redați local fișierul `FAIMA-trailer-master.mp4` la dimensiunea ecranului. Primele secunde trebuie să se audă. Sunetul începe pe primul cadru. Subtitrarea în limba română este opțională. Întrebarea finală apare în liniște.

## Firul filmului

- La 00:00 AMI are 2.432 de puncte, iar Alex Velea are 2.426. Cronometrul se oprește. Vedem ce a pus în joc contractul.
- La 00:05 Coca-Cola intră în FAIMA. Aplicația preia culorile brandului, iar brieful devine 24 de propuneri. Echipa alege „Refrenul verii”.
- La 00:15 încep cele patru refrene. Pentru reclama plătită trebuie clarificate drepturile. FAIMA oferă trei soluții. Alegerea înregistrării B păstrează bugetul.
- La 00:30 artiștii primesc oferta pe telefon și confirmă participarea. Brandul, managerul, partenerul și echipa de drepturi aprobă aceeași versiune.
- La 00:39 reacțiile din feedul obișnuit schimbă ordinea pe scenă. La 00:45 se reia ultima secundă. Alex trece pe primul loc.
- La 00:49 se văd rezultatele. Cele 816 continuări și 251.664 de vizualizări sunt două măsuri distincte, ambele simulate.
- La 00:52 brandul își stabilește bugetul. În exemplul Coca-Cola, din 50.000 € revin 47.500 € creatorilor, 1.500 € producției și 1.000 € brut platformei. La o nouă comandă egală, comisionul cumulat ajunge la 2.000 €. Câștigătorul primește următorul contract. Club FAIMA, sponsorii Galei și rapoartele Radar sunt surse de venit propuse.
- La 01:08 echipa Global Records compară evoluția artiștilor și veniturile. Indicatorul de 2.732 de vizualizări pe oră provine din ecranul Radar din demo, la momentul capturii.
- La 01:14 clasamentul anual conduce la Gala FAIMA. Cele 1.990 de puncte din sezon sunt distincte de cele 5.225 de puncte din duel. Se acordă premiile pentru artist, brand, duel, engagement și comunitate.
- La 01:25 revine sigla originală. Filmul se încheie cu „Cu ce brief începem?”.

## Sunet

Partitura „Ecou” a fost compusă și sintetizată din cod pentru acest montaj. Vocea feminină în limba română a fost generată local prin [Supertonic 3](https://huggingface.co/Supertone/supertonic-3), profil F5. Filmul afișează această informație în generic. Modelul nu este inclus. Licența publicată de furnizor este disponibilă în [Open RAIL-M](https://huggingface.co/Supertone/supertonic-3/blob/main/LICENSE) și în fișierul `Supertonic-3-LICENSE.txt`.

- Sunetul de doză de la 6,45 s combină [Soda Can Open de Kraftaggregat](https://freesound.org/people/Kraftaggregat/sounds/735888/) cu [Can Fizz Open de AndersHolm](https://freesound.org/people/AndersHolm/sounds/411218/), ambele CC0, decupate și mixate.
- Fragmentele muzicale de circa 1,3 secunde provin din previzualizările Apple Music. Sunt montate pe intrarea fiecărui artist, cu suprapunere scurtă și volum ajustat.
  - Alex Velea · [Din vina ta](https://music.apple.com/ro/album/din-vina-ta/1815295662?i=1815295665&uo=4)
  - Zodier · [O crimă](https://music.apple.com/ro/album/o-crim%C4%83/6806177438?i=6806178106&uo=4)
  - Irina Rimes · [Visele](https://music.apple.com/ro/album/visele/1297794881?i=1297795063&uo=4)
  - AMI · [Nostalgia](https://music.apple.com/ro/album/nostalgia/1708137490?i=1708137721&uo=4)

## Materiale și utilizare

Portretele artiștilor și ecranele de produs provin din proiectul FAIMA. Sunt fotografii din miniaturile oficiale ale clipurilor și capturi ale aplicației, integrate în montaj prin grafică în mișcare. Campania, duelul, premiile și cifrele financiare sunt scenarii demonstrative. Narațiunea sintetică nu imită un artist.

Echipa a indicat că deține drepturile pentru piesele folosite. Nu au fost verificate independent acordurile pentru difuzarea publică a fragmentelor, imaginilor artiștilor și mărcilor. Documentația inițială a evenimentului descrie utilizarea materialelor artiștilor în cadrul HACKSTAGE. Înainte de publicarea în afara evenimentului, verificați acoperirea separată pentru canalele de destinație.

## Montaj

În `app/beta/trailer/sound/` se găsesc patru piste WAV stereo la 48 kHz și 16 biți, sincronizate la primul cadru. Suprapuse la câștig unitar, ele reproduc mixul final. Folosiți `naratiune.wav`, `ecou-mix.wav`, `artisti.wav` și `efecte.wav`. Pentru o nouă voce folosiți direct `muzica-si-efecte.wav` și timpii din `cues.txt`. Fișierul `mix.wav` conține întregul mix.

Partitura se poate regenera cu `python3 music.py`, iar mixul cu `python3 compose.py --stems`, din directorul de sunet, cu NumPy, SciPy și FFmpeg instalate. Pista originală înainte de mix este `music.wav`. Grafica se află în `app/beta/trailer/film.ts`. Pentru previzualizare instalați dependențele cu `pnpm install`, porniți `pnpm dev`, apoi deschideți `/beta/trailer`. Un clic pornește filmul cu sunet. Pentru a randa într-un director nou, instalați Playwright și Chrome și rulați `node docs/prezentare/FAIMA-trailer-export.mjs 3000 ../export-FAIMA` cu serverul la portul 3000. Fișierul MP4 livrat a fost randat local din același cod, cu fonturile Anton și Figtree din proiect.
