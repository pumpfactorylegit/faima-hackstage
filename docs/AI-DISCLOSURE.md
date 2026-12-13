# Declarația de librării, date și AI (regulamentul HACKSTAGE, Art. 5.2)
Actualizată: 13 dec 2026, 01:45 (beta).

## Librării și componente open-source
- Next.js 16.5, React 19.3, TypeScript 5, Tailwind CSS 4.3, ESLint (licențe MIT sau Apache 2.0)
- `qrcode` (MIT) pentru codurile de pe ecranul de pregătire
- Python 3 (doar biblioteca standard) pentru scripturile de date
- Fonturi Google Fonts (Anton, Figtree, Plus Jakarta Sans, Bricolage Grotesque, Pacifico, Space Grotesk, Playfair Display), licență liberă

## Date
- **Real (observat):** feed-ul RSS public YouTube al canalelor oficiale ale celor 36 de artiști Global Records (lista oficială de pe globalrecords.com/our-artists): vizualizări publice pe clip, citite la fiecare 10 minute din 12 dec 2026, 11:11. Pozele artiștilor sunt miniaturile oficiale ale clipurilor lor de pe YouTube. Materiale ale artiștilor Global Records, folosite doar pentru eveniment (Art. 9.1).
- **Branduri reale, la cererea organizatorilor:** Coca-Cola (sponsor oficial HACKSTAGE), Beach, Please! și NIBIRU (parteneri HACKSTAGE) și partenerii oficiali NIBIRU (Banca Transilvania, Lidl, eMAG, Red Bull, Essence). Logo-urile: Wikimedia Commons (domeniu public / CC0) pentru Coca-Cola, Beach, Please!, Banca Transilvania, Lidl, eMAG, Red Bull; site-urile oficiale pentru NIBIRU și Essence. **Campaniile sunt scenarii demonstrative, fără acord comercial atribuit**, etichetate pe ecran.
- **Simulat sau exemplu (etichetat pe ecran):** engagement-ul și continuările de pe platforme din duel, vizualizările estimate pe TikTok/Instagram/YouTube (din ritmul observat), sezonul și contractele, banii (95% creatori, 2% FAIMA, 3% producție: exemplu, se stabilesc cu partenerii). Fanii nu plătesc. Fără date personale (Art. 9.5).

## Unelte AI folosite la construcție
| Unealta | La ce |
|---|---|
| Claude Code, cu Claude Opus 5.5 (Anthropic) | Motorul și API-ul (brandurile, campaniile, bugetul și soluțiile, duelul, sezonul, banii), datele Radarului, regulile, testele (check, rehearse, verify-merge), unirea muncii echipei, build-ul pentru telefoane |
| Astra 6.3 (Codex) | Toată interfața beta: aplicațiile personalizate ale celor 8 branduri și ale celor 36 de artiști, proiectorul, panoul Global Records, demo-ul ghidat; vizualurile de copertă generate cu AI |
| Claude Fable 5.2 (Anthropic) | Scenariul finalei, întrebările juriului, video-ul și slide-urile, critica de design, testarea |
| Gemini (Google), în produs, opțional | Aplicația personalizată a brandului, ideile de campanie din brief-ul scris de brand, titlurile aplicațiilor artiștilor, insight-ul Radarului. Când nu răspunde (cotă, rețea), totul merge pe reguli, etichetat „reguli” |

## Ce e generat sau asistat de AI
- **Generat de AI, verificat de echipă:** majoritatea codului (scris de agenții de mai sus, la cererea și sub controlul echipei), textele de prezentare, vizualurile de copertă ale brandurilor (etichetate „Vizual AI”).
- **Decizii ale echipei:** ideea, alegerile de produs, regulile de business, ce e real și ce e simulat, brandurile și artiștii.
- **În produs, AI-ul propune și formulează; regulile decid.** Bugetul, prețul (+4% pentru reclamă plătită cu înregistrarea A), soluțiile peste buget, versiunile și aprobările, scorul duelului și banii sunt reguli deterministe, nu răspunsuri ale unui model. Fiecare text scris de AI e etichetat pe ecran („AI live”), iar rezerva („reguli”, „din brief · reguli”) e etichetată separat.
- **Ce primește modelul:** numele brandului, brief-ul scris de brand, numele artiștilor din campanie și metadate publice despre clipuri (titlul, vizualizări pe oră). Fără date personale.
- **Nu folosim voci, imagini sau chipuri generate cu AI pentru persoane reale.** Artiștii apar doar cu poza oficială a clipului lor.

## Filmul „Cine ia contractul?”

Narațiunea este generată cu inteligență artificială prin Supertonic 3, F5, în limba română. Folosește o voce de sinteză fără imitarea artiștilor. Codul pentru grafica în mișcare, partitura „Ecou” și mixajul au fost realizate cu asistența Codex. Fragmentele muzicale și fotografiile artiștilor provin din materialele proiectului. Detalii în `docs/prezentare/FAIMA-trailer-master.md`.

## Filmul final de 90 de secunde

Vocea feminină în limba română a fost sintetizată local cu Supertonic 3, profil F5. Muzica originală „Ecou” a fost compusă și sintetizată prin cod. Pentru sursele imaginilor și fragmentelor muzicale, vedeți [fișa filmului](prezentare/FAIMA-trailer-master.md).
