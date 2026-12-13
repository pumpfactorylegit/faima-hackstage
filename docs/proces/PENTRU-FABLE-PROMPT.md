# FABLE: SCRIE PROMPTUL PERFECT PENTRU ASTRA (de la A, 20:00). Fără cod.
**Taskul tău unic:** scrii promptul final pentru Astra 6.3, ca ea să transforme demo-ul actual în **master demo-ul perfect**. Nu modifici cod. Livrezi un singur fișier: `docs/PROMPT-ASTRA-DE-LA-FABLE.md` (și textul lui, gata de lipit în chat).

## Ce ai în acest zip
- Proiectul complet, cu **demo-ul Astrei de la 19:48 deja unit** și motorul la zi (16 pași). Rulează `pnpm install`, `pnpm dev`, deschide `/app/demo` la 1440×900, apasă R și parcurge cei 16 pași cu „Următorul”. **Uită-te cu ochi de director de artă.**
- `docs/ASTRA-MASTER-DEMO.md`: analiza lui A despre versiunea Astrei și ce vrea omul (trei zone pe telefoane, logo FAIMA, naratorul cu săgeata, cuvintele maestre, Gala explicată, bătălia cu focus pe telefonul artistului).
- `docs/ASTRA-FINAL.md`: brief-ul complet (povestea, ce e fix și ce e al ei, regulile, Bugatti level, NU safe, fără design de website).
- `docs/PLAN-DEMO-FINAL.md` (ideea blocată la lock-in), `HANDOFF.md` (tot istoricul serii).

## Ce cere omul (cuvintele lui, sintetizate)
- Demo-ul trebuie să iasă PERFECT: e biletul către finală. Acum arată încă a slideshow sau website.
- **Începutul:** Coca-Cola intră în FAIMA, FAIMA îi personalizează aplicația cu AI, Coca-Cola vrea să lanseze o campanie și își trece bugetul pe telefon (bam, bam, bam).
- **Totul pe telefon („phone use”):** stânga = telefonul Coca-Cola (aplicația FAIMA personalizată, cu logo-ul FAIMA vizibil); mijloc = ecranul care explică, iar la „Următorul” o săgeată arată unde se întâmplă acțiunea; dreapta = telefonul artistului (primește oferta, își scoate telefonul, se uită, acceptă).
- **Text peste tot, dar puțin:** cuvintele maestre; să nu-i dăm juriului peste cap.
- **Bătălia dintre artiști**, BAM-BUM, apoi focusul pe telefonul artistului.
- **La final, clar ce e Gala**, cum vin banii în fiecare zi și de unde (epilogul, tot cu „Următorul”).
- Astra are mână liberă pe CUM (design, motion); rămâne exact pe CE (povestea, textele și datele din motor, regulile). Nu design simplu de website.

## Cum scrii promptul
- Pornești de la ce ai văzut efectiv în demo (ce păstrează, ce schimbă, pas cu pas, concret).
- Scurt și ierarhizat: întâi cele 5 schimbări care contează cel mai mult, apoi detaliile pe pași.
- Fără să-i dictezi CUM să deseneze; îi dai direcția, standardul și inspirație.
- Termen și livrare: zip C cât de repede (`bash scripts/zip.sh C`), după tsc, eslint și o parcurgere completă.
- Ea pornește de la pachetul `pentru-Astra-MASTER-1956.zip` (motorul + documentele; nu-i atinge designul).
