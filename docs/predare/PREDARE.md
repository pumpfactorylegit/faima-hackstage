# PREDAREA · ce cer organizatorii și unde e fiecare lucru (Fable, 13 dec, 04:05)

Termen: **duminică, 10:05**. Predă doar căpitanul, din linkul primit pe mail. Juriul deliberează până la 12:00 pe ce am predat; abia finaliștii prezintă pe scenă. O echipă fără repo public și fără PDF la 10:05 nu e jurizată.

## Lista

| Ce cer | Obligatoriu? | Unde e | Starea | Cine |
|---|---|---|---|---|
| Linkul către repo-ul GitHub, **public** (juriul îl deschide fără cont) | **da** | de creat din proiectul integrat | nefăcut | A, la final |
| Prezentarea **PDF** | **da** | `docs/prezentare/FAIMA.pdf` (12 pagini, verificate; rezerva). Cel nou: `/beta/deck`, tipărit | **`docs/prezentare/FAIMA-deck.pdf` (14 pagini, tipărit și verificat de A la 04:40; auditul ideii la A: 6 lucruri lipsă trimise Astrei, deck-ul devine 16 pagini)**; rezerva `FAIMA.pdf` gata | Astra, apoi Fable |
| O descriere scurtă a ce am construit | cerut | `docs/predare/DESCRIERE.md` (română și engleză) | ciornă gata | Fable; A o verifică |
| Demo, video sau slide-uri | „dacă le aveți” | Trailerul: `/beta/trailer` → `docs/prezentare/FAIMA-trailer.mp4`. Demo-ul: `/app/demo` și `/beta`. | trailerul e la Astra | Astra, apoi Fable |
| Exportul conversațiilor AI, ca `.md` (puncte în plus) | opțional | `docs/predare/` | nefăcut | **ULTIMUL task, ~09:20:** `docs/predare/EXPORT-AI.md` + `scripts/export-ai.py` (testat de A); fiecare laptop își exportă conversația, A le verifică și le urcă |

## Înainte de a face repo-ul public
1. **Nicio cheie și nicio parolă.** `.env.local` nu intră în repo (e în `.gitignore`). Caută `AIza` și `GEMINI_API_KEY=` urmat de o valoare, în tot proiectul și în exporturile AI.
2. **Exporturile AI se citesc o dată cap-coadă** înainte de urcare: fără chei, fără parole, fără linkul de predare (are codul echipei în el).
3. **Fișierele de stare nu intră:** `.faima-beta.json`, `.faima-state.json`, `node_modules/`, `.next/`.
4. **README-ul:** ciorna e gata în `docs/predare/README.md` (ciornă A, 04:50, doar ce am prezentat în demo și beta-ul; la final înlocuiește `README.md` din rădăcină). Spune în primele rânduri: ce e FAIMA, cum se pornește (`pnpm install`, `bash scripts/start-beta.sh`), ce e real și ce e simulat, linkul către video și către PDF, declarația AI (`docs/AI-DISCLOSURE.md`).
5. **Logo-urile brandurilor** sunt în `public/demo/logos/`, folosite cu permisiunea organizatorilor; README-ul spune că sunt scenarii demonstrative, fără acord comercial atribuit.

## Ordinea din dimineața predării
1. 06:30 se îngheață funcțiile. 07:30 testul pe telefoane reale. 08:30 repetiția.
2. 09:00 ultima unire; randarea finală a trailerului și a PDF-ului; capturile finale.
3. 09:15 A: verificarea de ansamblu, README-ul, exporturile AI, repo-ul public.
4. 09:30 zip-ul final, plus o copie de siguranță.
5. Până la 10:00 căpitanul predă: linkul repo-ului, PDF-ul, descrierea, video-ul și exportul AI. Nu lăsăm pe 10:04.
