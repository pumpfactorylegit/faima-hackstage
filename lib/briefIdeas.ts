// Ideile din brief-ul scris de brand (01:30, cererea echipei pentru scenă): juriul scrie orice în câmpul de idee,
// iar FAIMA propune campanii din textul LOR, nu din lista presetată. Întâi AI-ul (cel mult ~8 s); dacă tace, reguli
// construite pe cuvintele din brief. Eticheta spune sincer care a răspuns: „AI live” sau „din brief · reguli”.
import { gemini } from "./ai";

export type Idea = { title: string; hook: string; format: string };
export type BriefIdeas = { list: Idea[]; source: "AI live" | "din brief · reguli" | "lista brandului · brief prea scurt" };

// 02:55 (raportul lui Fable): tema = EXPRESIA din brief („prietenia la munte”, „băutură pentru gameri”), nu un cuvânt;
// fără verbe, fără nume de artiști, fără bani; comparația merge și fără diacritice; cuvinte de legătură și în engleză.
const fold = (w: string) => w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const STOP = new Set(
  ("vrem vreau dorim doreste facem face fie fost este sunt suntem eram ceva cineva orice tot toata toate toti " +
    "care ca ce cum cand unde acest aceasta aceste acesti asta astea ala aia " +
    "pentru prin intre despre dupa pana fara catre spre langa sub peste intr dintr printre cu din la de pe in si sau dar iar nici " +
    "mai foarte mult multa multi multe putin putina " +
    "noi voi ei ele lor nostru noastra nostri noastre vostru meu mea tau ta sau sa se il ii le ne va o un unui unei unor una unul " +
    "brand brandul brandului campanie campania campanii campaniei idee ideea ceva " +
    "bani banii buget bugetul ieftin ieftina scump cost costuri euro lei bun buna bune buni frumos frumoasa tare cool nou noua mare super " +
    "we want wanna need something some for the a an and with our your to of in on at is are be make like really very about")
    .split(/\s+/),
);
/** Cuvinte de legătură care pot sta ÎN expresie (între două cuvinte cu sens). */
const JOIN = new Set("la de cu pentru din in pe si al ale a for of and with nostru noastra nostri noastre spre langa".split(" "));
const VERB = /(am|em|im|ez|ati|eti|iti|esc|eaza)$/;
// 03:45 (Fable, după raportul de la runda 3): cuvintele care numesc FORMATUL nu pot fi temă („un refren despre…” dădea „Refren: refren”).
const FORMAT = new Set(("refren refrenul refrene piesa piese cantec cantecul cantece melodie melodia clip clipul clipuri video videoclip " +
  "challenge provocare provocarea postare postarea postari serie seria duel duelul reclama reclame spot spotul continut tema teme " +
  "song track chorus").split(/\s+/));
// După „despre”, „cu tema”, „pe tema”, „about” urmează de obicei tema: expresia de acolo câștigă la egalitate.
const TOPIC = new Set("despre tema about".split(" "));
// „mare” e adjectiv („ceva mare”), dar după o prepoziție e substantiv („la mare”, „spre mare”).
const PREP = new Set("la spre pe langa de din".split(" "));
// Taste apăsate la întâmplare („asdf”, „qwer”, „aaaa”) sau cuvinte fără vocale: nu sunt temă.
const MASH = /(asdf|sdfg|dfgh|fghj|ghjk|hjkl|qwer|rtyu|tyui|yuio|uiop|zxcv|xcvb|cvbn|vbnm|(.)\2\2)/;
const isMash = (f: string) => MASH.test(f) || (f.length >= 3 && !/[aeiouy]/.test(f));

/** Expresia-temă din brief (cu majusculele originale) sau null dacă nu rămâne nimic cu sens. */
export function themeOf(brief: string, exclude: string[] = []): string | null {
  const ex = new Set(exclude.flatMap((n) => fold(n).split(/\s+/)));
  const parts = brief.split(/[,.;:!?\n]+/);
  let bestPhrase: string[] = [], bestScore = 0;
  for (const part of parts) {
    const words = part.replace(/[„”"'’()[\]{}…–—-]+/g, " ").split(/\s+/).filter(Boolean);
    let cur: string[] = [], pendingJoin: string[] = [], afterTopic = false;
    const flush = () => { const score = cur.length + (afterTopic && cur.length ? 0.5 : 0); if (score > bestScore) { bestPhrase = cur; bestScore = score; } cur = []; pendingJoin = []; };
    for (let i = 0; i < words.length; i++) {
      const w = words[i], f = fold(w), prev = i ? fold(words[i - 1]) : "";
      const seaNoun = f === "mare" && PREP.has(prev);
      const isContent = (seaNoun || !STOP.has(f)) && !FORMAT.has(f) && !isMash(f) && !ex.has(f) && !/^\d+$/.test(f) && !(VERB.test(f) && f.length > 4 && !cur.length) && prev !== "sa" && (f.length > 1 || cur.length > 0);
      if (isContent) { cur.push(...pendingJoin, w); pendingJoin = []; if (cur.length >= 5) flush(); }
      else if (cur.length && JOIN.has(f)) pendingJoin.push(w);
      else { flush(); if (TOPIC.has(f)) afterTopic = true; }
    }
    flush();
    if (bestPhrase.length >= 2) break;
  }
  return bestPhrase.length ? bestPhrase.join(" ") : null;
}

/** Păstrat pentru compatibilitate: cuvintele care contează (din expresia-temă). */
export function keywords(brief: string): string[] {
  return (themeOf(brief) ?? "").split(/\s+/).filter(Boolean);
}

// ── Baza de idei pe tipuri de cerere (Fable, 13 dec, 07:55) ──────────────────────────────────────────────
// Un brief poate cere un REZULTAT („vreau engagement”, „mai mulți urmăritori”, „lansăm un produs”), nu o temă.
// Fiecare tip de cerere are ideile lui; brief-ul alege tipurile, iar ordinea se amestecă după textul lui,
// ca două briefuri diferite să nu primească aceeași listă. Fără sume, fără nume de artiști, fără promisiuni.
// {b} = brandul · {A}/{a} = „Cei patru artiști”/„cei patru artiști” (sau „Artiștii”/„artiștii”).
type Row = [string, string, string];
const BANKS: { match: RegExp; ideas: Row[] }[] = [
  // Interacțiuni
  { match: /\b(?:engagement|interacti|comentari|comente|like|aprecier|reacti|share|distribui|implic|raspunsuri|repost|salvari|raspund|dueturi|voturi)/, ideas: [
    ["Ultimul cuvânt e al fanilor", "{A} lasă ultimul cuvânt din refren la alegerea fanilor.", "Refren deschis · TikTok"],
    ["Duelul din comentarii", "Pe pagina {b}, două refrene se întrec în comentarii.", "Duel · Reels"],
    ["Răspunde cu un duet", "Un artist cântă în stânga ecranului și lasă loc în dreapta pentru un fan.", "Duet · TikTok"],
    ["Întrebarea zilei", "Un artist pune o întrebare pe zi și transformă un răspuns în vers.", "Serie · Stories"],
    ["Alege finalul", "Fanii văd două cadre din finaluri diferite și aleg ce variantă vor să vadă.", "Sondaj · Stories"],
    ["Lanțul de reacții", "Un artist imită o reacție a unui fan și îi pasează gestul altui artist.", "Ștafetă · Reels"],
    ["Comentariul devine piesă", "{A} cântă un dialog din comentariile de sub clipul brandului.", "Co-creație · Shorts"],
    ["O zi de răspunsuri", "Fiecare artist răspunde printr-un clip la întrebarea lăsată sub clipul trecut.", "Dialog · TikTok"],
    ["Echipa mea, echipa ta", "Fanii aleg o tabără și lasă în comentarii o rimă pentru artistul lor.", "Duel · 7 zile"],
    ["Stop-cadru", "Un artist îngheață în mijlocul unui gest. Fanii inventează legenda pozei.", "Joc · Instagram"],
    ["Ce lipsește din cadru?", "Același refren, două filmări aproape identice. Fanii caută ce a dispărut.", "Joc · Shorts"],
    ["Fă-mi semn", "Un fan propune trei gesturi în comentarii. Un artist le leagă într-un dans.", "Dans · Reels"],
    ["Trimite-i refrenul", "{A} scriu refrene scurte de trimis unui prieten care are nevoie de curaj.", "Dedicații · Reels"],
    ["Pauza de aplauze", "Un artist lasă o pauză între versuri. Fanii o umplu cu bătăi din palme.", "Duet · TikTok"],
    ["Desenează coperta", "Pe pagina {b}, fanii aud piesa și desenează coperta.", "Galerie · Instagram"],
    ["Rețeta unui bis", "Publicul alege pe loc ritmul, tonul și ultimul cuvânt al unui bis improvizat.", "Vot · Live"],
    ["Cine e la microfon?", "Fanii recunosc vocea dintr-un vers șoptit. A doua zi se vede și chipul.", "Ghicitoare · Stories"],
    ["Vânătoarea de indicii", "Fanii caută pe pagina {b} câte o literă în clipuri.", "Joc · Reels"],
    ["La cererea publicului", "Fanii aleg obiectul din studio pe care artistul îl va folosi ca instrument.", "Improvizație · Live"],
    ["Schimb de roluri", "Artistul face playback pe vocea unui fan, iar fanul pe vocea artistului.", "Duet · TikTok"],
  ] },
  // Comunitate
  { match: /\b(?:urmaritor|urmareasc|urmarire|follow|abonat|abonari|abone|comunitat|pagin|cont(?:ul|ului)?\b(?! bancar)|profil|subscrib|audienta)/, ideas: [
    ["Preluarea paginii", "Un artist preia pagina {b} o zi, din studio.", "Jurnal · Stories"],
    ["Urmărește ca să afli", "Pe pagina {b}, un artist dezvăluie finalul piesei.", "Serie · Reels"],
    ["Primii veniți", "Primii urmăritori ai seriei propun în comentarii tema următorului episod.", "Vot · Instagram"],
    ["Ușa din culise", "După clip, pagina {b} arată o dublă ratată.", "Culise · Shorts"],
    ["Adu un prieten", "Fanii îi prezintă unui prieten piesa preferată și filmează prima reacție.", "Reacție · Reels"],
    ["Clubul fanilor", "În fiecare vineri, un urmăritor al paginii alege o piesă pentru sesiunea live.", "Comunitate · Live"],
    ["Seria de luni", "Lunea, pe pagina {b}, un artist face vocalize.", "Serie · Shorts"],
    ["Avanpremiera", "Urmăritorii paginii aud în premieră o versiune acustică din studio.", "Avanpremieră · Live"],
    ["Lista de prezență", "Un artist deschide live-ul cântând numele orașelor scrise de urmăritori.", "Salut · Live"],
    ["Un loc pe copertă", "Pagina {b} adună desenele fanilor pe o copertă.", "Colaj · Instagram"],
    ["Ștafeta între profiluri", "Ultima notă din clip deschide piesa de pe pagina brandului.", "Ștafetă · TikTok"],
    ["Ora de ascultare", "La aceeași oră în fiecare seară, un artist ascultă o piesă trimisă de un fan.", "Rubrică · Live"],
    ["Albumul comunității", "O dată pe lună, un artist narează colajul de momente filmate de urmăritori.", "Recapitulare · Reels"],
    ["Din arhiva paginii", "Din arhiva {b}, un artist reface o postare veche.", "Remake · Shorts"],
    ["Portret de fan", "În fiecare episod, un artist cântă despre pasiunea unui membru al comunității.", "Portret · Reels"],
    ["Pentru cei noi", "{A} refac glumele din primele clipuri într-un ghid pentru noii urmăritori.", "Ghid · Carusel"],
    ["Episodul de mâine", "La finalul fiecărui clip, artistul arată un obiect al următorului invitat.", "Serial · TikTok"],
    ["În direct cu pagina", "Un artist invită pe rând urmăritorii la o probă de armonie în direct.", "Duet · Live"],
    ["Alege numele clubului", "{A} testează pe scenă numele propuse de comunitate pentru clubul fanilor.", "Sondaj · Stories"],
    ["Portativul comun", "În fiecare săptămână, urmăritorii paginii adaugă o notă la melodia seriei.", "Compoziție · Stories"],
  ] },
  // Vânzări
  { match: /\b(?:vanzar|vinde|vand|cumpar|produs|ofert|reducer|promoti|magazin|comenz|comand[ae]|black friday|raft|conversi|cosul de cumparaturi|precomand|voucher|retail|discount)/, ideas: [
    ["Produsul în refren", "{A} introduc produsul într-un refren de 15 secunde. Fanii îl continuă.", "Refren deschis · TikTok"],
    ["Cutia surpriză", "Artistul desface cutia cu ochii închiși și încearcă să ghicească produsul.", "Unboxing · Shorts"],
    ["O zi cu produsul", "Un artist filmează cum folosește produsul de dimineață până la concert.", "Vlog · Reels"],
    ["Testul artiștilor", "Fiecare artist încearcă produsul într-o situație propusă de cumpărători.", "Test · TikTok"],
    ["Ediția artistului", "{A} desenează ambalaje pentru o ediție limitată. Fanii aleg unul.", "Vot · Carusel"],
    ["Raftul fanilor", "Fanii filmează traseul până la produs în magazin, pe ritmul refrenului.", "Provocare · Reels"],
    ["Trucul artistului", "Un artist arată într-un singur cadru un mod neașteptat de a folosi produsul.", "Tutorial · 30 s"],
    ["Cuvântul din refren", "Artistul ascunde în refren un cuvânt de pe etichetă. Fanii îl caută la raft.", "Joc · Shorts"],
    ["Povestea din vitrină", "Un artist recreează în vitrina magazinului o scenă din videoclip.", "Sesiune · Live"],
    ["De la raft la scenă", "Un angajat pasează produsul din magazin direct în mâna artistului din culise.", "Tranziție · Reels"],
    ["Coșul pentru turneu", "Artistul își pregătește bagajul de turneu alegând trei produse din magazin.", "Selecție · Shorts"],
    ["La cererea clienților", "Un artist testează în magazin ce îl întreabă clienții despre produs.", "Demonstrație · Live"],
    ["Clinchetul ambalajului", "{A} înregistrează sunete de ambalaj și le transformă în percuție.", "Remix · TikTok"],
    ["Ce alegi pentru mine?", "Fanii aleg dintre două produse. Artistul folosește în clip varianta votată.", "Sondaj · Stories"],
    ["Cadoul potrivit", "Un artist caută în magazin un cadou pentru colegul de trupă. Fanii dau idei.", "Jurnal · Stories"],
    ["Oglinda de la raft", "Artistul reface poza de pe ambalaj chiar lângă raftul produsului.", "Recreare · Reels"],
    ["Primul exemplar", "Camera urmărește produsul din atelier până în mâna artistului la concert.", "Reportaj · Shorts"],
    ["Lista de dorințe", "Un artist își cântă lista de dorințe. Produsele apar pe rând în carusel.", "Catalog · Instagram"],
    ["Oferta în reluare", "Un artist trece în viteză pe lângă ofertele zilei. Reluarea arată detaliile.", "Joc · Reels"],
    ["Ghidul în ritm", "Un pas din refren pentru fiecare etapă, de la alegerea produsului la comandă.", "Tutorial · Shorts"],
  ] },
  // Lansare
  { match: /\b(?:lans(?:am|are|ari|eaz|ez|at|ati|a\b|and|em)|premier|debut|noutat|dezvalui|introducem|nou(?:a|l|lui)?\b|noile\b)/, ideas: [
    ["Numărătoarea inversă", "În fiecare zi, alt artist dezvăluie o bucată din afișul lansării.", "Serie · 7 zile"],
    ["Primul care vede", "{A} văd noutatea pe rând. Se filmează doar reacțiile până la premieră.", "Reacție · Reels"],
    ["Ghici ce lansăm", "Un artist cântă trei indicii. Fanii își scriu ipotezele în comentarii.", "Teaser · TikTok"],
    ["Lansarea în direct", "La premiera {b}, un artist ridică live cortina.", "Premieră · Live"],
    ["Imnul lansării", "Fanii completează ultima măsură a refrenului pregătit pentru lansare.", "Refren deschis · TikTok"],
    ["Ziua unu", "Fiecare artist filmează primul lucru pe care îl face cu noutatea lansată.", "Vlog · Reels"],
    ["Cortina de umbre", "O lumină din spate arată doar conturul noutății până la prima bătaie de tobă.", "Dezvăluire · Shorts"],
    ["Înainte și după", "Un artist filmează aceeași rutină în ajunul lansării și în dimineața de după.", "Comparație · Reels"],
    ["Data ascunsă", "Un artist bate în tobe cifrele datei de lansare. Fanii le descifrează.", "Ghicitoare · Stories"],
    ["Primul minut", "La ora lansării, camera urmărește fără tăieturi primul minut din culise.", "Plan continuu · Live"],
    ["Schimb de plicuri", "Fiecare artist deschide invitația la premieră într-un decor ales de celălalt.", "Ștafetă · Reels"],
    ["Trailer în oglindă", "Un artist pornește clipul de la aplauzele premierei și îl derulează invers.", "Teaser · Shorts"],
    ["Miezul nopții", "La miezul nopții, vocile din teasere se aud pentru prima dată împreună.", "Premieră · YouTube"],
    ["Prima întrebare", "Un artist duce întrebările fanilor direct echipei care a pregătit lansarea.", "Interviu · Live"],
    ["Prima schiță", "Un artist potrivește fragmente de demo cu primele schițe ale noutății.", "Culise · Carusel"],
    ["Dezvăluirea în silabe", "Un artist anunță noutatea printr-un refren cântat silabă cu silabă.", "Montaj · TikTok"],
    ["Două premiere", "O piesă nouă și lansarea {b} împart același clip.", "Ecran împărțit · Reels"],
    ["Până se aprinde scena", "Fanii aleg prin vot culoarea în care se luminează scena în clipa lansării.", "Vot · Stories"],
    ["Proba de premieră", "Un artist repetă dezvăluirea cu obiecte improvizate. La final apare originalul.", "Culise · Shorts"],
    ["Poza de lansare", "La premieră, publicul reface alături de artist fotografia din primul anunț.", "Foto · Instagram"],
  ] },
  // Notorietate
  { match: /\b(?:notoriet|awareness|(?<!putin )cunoscut|recunoscut|vizibil|reach|viral|sa (?:stie|afle|auda)|imaginea brandului|imagine de brand|rebrand|renume|expunere|vizualizari|memorabil)/, ideas: [
    ["Sunetul de semnătură", "{A} repetă aceleași trei note la finalul fiecărui clip pentru brand.", "Semnătură · TikTok"],
    ["Peste tot, în aceeași oră", "{A} postează la aceeași oră câte o piesă dintr-un mozaic video.", "Lansare simultană"],
    ["Refrenul care rămâne", "Trei cuvinte despre {b} revin în fiecare refren.", "Refren scurt · Reels"],
    ["Din oraș în oraș", "Un obiect în culorile {b} trece din clip în clip.", "Ștafetă · Shorts"],
    ["Semnul campaniei", "{A} traduc forma siglei într-un gest simplu pe care fanii îl pot repeta.", "Dans · TikTok"],
    ["Povestea în trei clipuri", "Trei artiști filmează trei capitole din povestea brandului.", "Serie · Reels"],
    ["Colaborarea neașteptată", "În refrenul {b}, doi artiști schimbă rolurile.", "Duet · Shorts"],
    ["Apariția surpriză", "Un artist intră pe neașteptate în clipurile celorlalți cu același accesoriu.", "Joc · TikTok"],
    ["Ghicește după culoare", "Cu sigla acoperită, un artist invită fanii să recunoască brandul după decor.", "Sondaj · Stories"],
    ["Portret din mulțime", "Un artist reface sigla {b} din pozele fanilor.", "Mozaic · Reels"],
    ["Ecoul numelui", "Numele {b} trece de la șoaptă la cor.", "Cor · Shorts"],
    ["Decorul revine", "Un colț de scenă în culorile brandului reapare în locuri alese de artiști.", "Serie · Reels"],
    ["Din prima notă", "Un artist cântă semnătura sonoră pe un singur instrument. Fanii o ghicesc.", "Quiz · Stories"],
    ["Logoul prinde viață", "În fiecare cadru, un artist adaugă o linie la sigla desenată cu lumină.", "Animație · Shorts"],
    ["Afișul cântă", "Un artist se aliniază cu propriul afiș și iese din el cântând.", "Iluzie · TikTok"],
    ["Semnul de pe scenă", "Un val de cartonașe în culorile {b} umple tribuna.", "Spectacol · Reels"],
    ["Schimbarea de imagine", "Artistul trece printr-o ușă din vechiul decor în noua identitate vizuală.", "Tranziție · Shorts"],
    ["Știi al cui e sunetul?", "Un artist ghicește ce produse fac sunetele înregistrate de fani.", "Test auditiv · TikTok"],
    ["Litera din mișcare", "Filmați de sus, dansatorii scriu din pași numele brandului.", "Coregrafie · Reels"],
    ["Refrenul din vitrine", "Un artist cântă în fața unei vitrine. Reflexia continuă piesa în alt decor.", "Montaj · Shorts"],
  ] },
  // Tineri
  { match: /\b(?:tiner|gen ?z\b|adolescen|liceu|licean|student|generati|elev|scoal|scoli|campus|facultat|bacalaureat)/, ideas: [
    ["Pauza mare", "Un artist compune un refren din clinchetul soneriei și zgomotul de pe hol.", "Remix · TikTok"],
    ["Trendul nostru", "{A} încep un dans cu rucsacul. Fiecare clasă adaugă o mișcare.", "Dans · Reels"],
    ["Fără filtru", "Un artist filmează dintr-o singură dublă o dimineață într-un cămin studențesc.", "Jurnal · Shorts"],
    ["Playlistul generației", "Studenții propun piese pentru sesiune. Un artist le ordonează pe stări.", "Playlist · Stories"],
    ["Colegul de bancă", "Doi colegi bat pe rând ritmul în bancă, iar un artist adaugă melodia.", "Duet · TikTok"],
    ["Gluma din clasă", "Fanii trimit glume din pauze. Un artist transformă poanta într-un refren.", "Improvizație · Reels"],
    ["Primul meu clip", "{A} refac primul lor clip din adolescență cu mijloacele de atunci.", "Remake · Shorts"],
    ["Liga campusurilor", "Fiecare campus își compune o scandare. Un artist le pune pe același ritm.", "Duel · TikTok"],
    ["Balul bobocilor", "Fanii aleg intrarea pe scenă a artistului dintre trei variante repetate.", "Vot · Stories"],
    ["Bilet pentru mine", "Un artist pune pe muzică o scrisoare adresată versiunii sale din liceu.", "Poveste · Reels"],
    ["Orchestra din penar", "Un artist dirijează un ritm făcut din creioane, rigle și fermoare.", "Atelier · Shorts"],
    ["Seara în cămin", "Un artist cântă încet pe holul căminului. Din fiecare cameră vine o armonie.", "Acustic · Reels"],
    ["Orarul pe note", "Fiecare materie primește un sunet. Artistul cântă orarul ales de elevi.", "Joc · TikTok"],
    ["Jurnalul unui boboc", "Un student filmează prima zi în campus, iar artistul îi compune coloana sonoră.", "Vlog · Reels"],
    ["Banca din spate", "Un artist recunoaște melodiile fredonate în șoaptă de colegii din ultimul rând.", "Quiz · Shorts"],
    ["Coperta caietului", "Desenele de pe caietele fanilor devin, pe ritm, decorul clipului artistului.", "Colaj · Reels"],
    ["Microfonul din campus", "La ieșirea de la cursuri, un artist invită studenții să improvizeze un vers.", "Microfon deschis · TikTok"],
    ["Primul interviu", "Un artist și un absolvent fac schimb de povești despre primul interviu.", "Dialog · Shorts"],
    ["Poza de final de an", "La fiecare bătaie, alt coleg intră în poza de grup pe refrenul campaniei.", "Tranziție · TikTok"],
    ["O trupă după ore", "{A} împart rolurile dintr-o trupă folosind pasiunile trimise de liceeni.", "Atelier · Live"],
  ] },
  // Aplicații și site-uri
  { match: /\b(?:aplicati|descarc|download|instal|app\b|site(?:ul|uri)?\b|website|accesari|platforma digitala|inregistrari online|online\b|digital\b)/, ideas: [
    ["Deschide și vezi", "În aplicația {b}, artistul cântă finalul piesei.", "Serie · Reels"],
    ["Trei atingeri", "Un artist arată pe ecran, în trei pași, cum folosește o funcție a aplicației.", "Tutorial · Shorts"],
    ["Provocarea zilei", "În aplicația {b}, alt artist dă zilnic o misiune.", "Serie · 7 zile"],
    ["Ecranul meu", "{A} arată unde se află aplicația pe ecranul lor de start.", "Tur · Reels"],
    ["Notificarea", "O notificare de la {b} dă prima notă a piesei.", "Remix · TikTok"],
    ["Scanează refrenul", "Un cod din clip dezvăluie refrenul complet pe site-ul campaniei.", "Descoperire · Shorts"],
    ["Pagina artistului", "Pe site-ul {b}, un artist își face pagina în direct.", "Profil · Live"],
    ["Cât ține refrenul", "Un artist încearcă să termine o acțiune în aplicație până se încheie refrenul.", "Cronometru · Reels"],
    ["Prima pornire", "Artistul deschide aplicația pentru prima dată, cu toate ezitările la vedere.", "Test · TikTok"],
    ["Butonul secret", "Un artist ascunde o notă audio pe site. Fanii primesc un indiciu pe zi.", "Joc · Stories"],
    ["Din ecran în studio", "Artistul glisează pe ecran, iar decorul studioului se schimbă în același sens.", "Tranziție · Reels"],
    ["Funcția uitată", "Un artist arată o scurtătură din aplicație pe care fanii o pot încerca pe loc.", "Ghid · Shorts"],
    ["Tu alegi unde apăs", "Fanii ghidează artistul prin site-ul {b}, în direct.", "Tur · Live"],
    ["Ritmul interfeței", "Sunetele de la deschidere, căutare și salvare devin tobele unei piese.", "Remix · Shorts"],
    ["Seara pe mod întunecat", "Un artist stinge pe rând luminile scenei în timp ce schimbă tema aplicației.", "Tranziție · TikTok"],
    ["Ghid cu două voci", "Un artist descrie ce vrea să facă, altul arată pașii direct în aplicație.", "Duet · Reels"],
    ["Fila de azi", "Un artist deschide câte o rubrică a site-ului și îi cântă titlul.", "Serial · Stories"],
    ["Întrebări de la primul clic", "Echipa {b} și un artist răspund fanilor în direct.", "Interviu · Live"],
    ["Iconița prinde glas", "Un artist asociază fiecărei pictograme un sunet. Fanii refac traseul pe site.", "Joc · TikTok"],
    ["O zi cu aplicația", "Camera urmărește cum folosește un artist aplicația între repetiție și concert.", "Jurnal · Reels"],
  ] },
  // Evenimente
  { match: /\b(?:festival|concert|eveniment|scena\b|scenei|live\b|turneu|party\b|petrecer|spectacol|bilet(?:ul|e|ele)?\b(?! de (?:tren|avion|autobuz))|show\b|recital|backstage|in culise)/, ideas: [
    ["Locul din refren", "La concert, artistul lasă o măsură liberă pentru vocile din public.", "Refren deschis · Live"],
    ["Scena principală", "Pe scena {b}, câștigătorul deschide seara.", "Duel · Live"],
    ["Repetiția deschisă", "{A} transmit proba de sunet și cer o sugestie de la fanii de acasă.", "Culise · Live"],
    ["Drumul spre scenă", "O cameră urmărește artistul de la intrarea în festival până la primul pas pe scenă.", "Plan continuu · Stories"],
    ["Programul fanilor", "Publicul alege prin vot piesa care deschide concertul.", "Sondaj · Stories"],
    ["Din primul rând", "Fanii filmează același refren din mulțime. Trupa montează un colaj de unghiuri.", "Co-creație · Reels"],
    ["După concert", "Un artist își înregistrează prima reacție imediat după coborârea de pe scenă.", "Jurnal · Shorts"],
    ["Sesiunea de după", "După spectacol, artiștii cântă o versiune acustică doar pentru publicul online.", "Acustic · Live"],
    ["Biletul din poveste", "Un fan arată biletul păstrat de la primul concert. Artistul reface acel moment.", "Amintire · Reels"],
    ["Proba de lumini", "La repetiție, un artist testează pe scenă culorile votate de fani.", "Vot · TikTok"],
    ["Între două scene", "Un artist îi conduce pe fani între scenele festivalului cât durează o piesă.", "Ghid · Shorts"],
    ["Valul din mulțime", "Artistul pornește un val de lumini filmat de la pupitrul de sunet.", "Public · Reels"],
    ["Brățara de festival", "Brățara trece prin montaj de la intrare la pupitru și apoi în culise.", "Tranziție · TikTok"],
    ["Cine vine la bis?", "Un invitat cântă din spatele cortinei. Sala încearcă să-i recunoască vocea.", "Surpriză · Live"],
    ["Scena se ridică", "Un refren însoțește montajul accelerat al scenei, de la podea la reflectoare.", "Culise · Shorts"],
    ["Un loc în orchestră", "Un fan repetă alături de trupă o secvență de percuție înainte de concert.", "Reportaj · Reels"],
    ["Harta de turneu", "În fiecare oraș, un artist surprinde același gest al publicului la bis.", "Serie · TikTok"],
    ["Două tribune", "Artistul împarte refrenul între cele două laturi ale sălii și le dirijează.", "Cor · Live"],
    ["De la pupitru", "Sunetistul arată cum se leagă instrumentele între ele înainte de primul concert.", "Culise · Shorts"],
    ["Ultimul stinge lumina", "După plecarea publicului, un artist cântă de pe un scaun din sala goală.", "Epilog · Reels"],
  ] },
  // Sărbători și iarnă
  { match: /\b(?:craciun|sarbator|iarn|revelion|anul nou|mos\b|colind|cadou|zapad|decembrie|sanie|bradul)/, ideas: [
    ["Colindul fanilor", "{A} încep un colind. Fanii adaugă strofe din locurile în care au crescut.", "Refren deschis · TikTok"],
    ["Calendarul de sărbători", "Pagina {b} dezvăluie zilnic o surpriză muzicală.", "Serie · Stories"],
    ["Cadoul de la artist", "Un artist împachetează un cadou ales după povestea trimisă de un fan.", "Surpriză · Shorts"],
    ["Masa de sărbători", "Un artist adună la aceeași masă oamenii care i-au fost alături în turneu.", "Poveste · Reels"],
    ["Scrisoarea de iarnă", "Fanii trimit rânduri pentru cei de departe. Un artist le pune pe muzică.", "Dedicații · Reels"],
    ["Luminile orașului", "Fiecare notă din colind aprinde prin montaj încă o fereastră luminată de Crăciun.", "Montaj · Shorts"],
    ["Ultima zi din an", "Un artist sincronizează ultimele acorduri ale piesei cu trecerea dintre ani.", "Revelion · Live"],
    ["Acasă de sărbători", "{A} revin pe străzile unde mergeau cu colindul în copilărie.", "Jurnal · Stories"],
    ["Fulgi la fereastră", "La prima ninsoare, un artist adună ferestrele filmate de fani într-un videoclip.", "Colaj · Reels"],
    ["Orchestra de sub brad", "Un artist caută ritmul colindului în foșnetul hârtiei și clinchetul globurilor.", "Remix · TikTok"],
    ["Cine e colindătorul?", "Înainte să deschidă ușa, un artist ghicește după glas cine a venit la colindat.", "Ghicitoare · Shorts"],
    ["Globul călător", "Un glob {b} trece din brad în brad prin montaj.", "Ștafetă · Reels"],
    ["Piesa anului meu", "Un artist revede cu fanii câte o piesă pentru fiecare lună din anul care se încheie.", "Retrospectivă · Live"],
    ["Secretul din pachet", "{A} ghicesc după un indiciu cântat cine le-a trimis cadoul de Crăciun.", "Joc · TikTok"],
    ["Colind de la distanță", "Familiile aflate în orașe diferite cântă cu un artist în același cadru împărțit.", "Duet · Reels"],
    ["Urări pe mai multe voci", "În ultima seară din an, fiecare artist armonizează o urare propusă de public.", "Cor · Live"],
    ["Vitrina de iarnă", "Artistul cântă în timp ce un ilustrator desenează povestea pe geamul aburit.", "Sesiune · Shorts"],
    ["La patinoar", "Un artist dirijează din palme perechile de patinatori pe ritmul piesei de iarnă.", "Coregrafie · Reels"],
    ["Primul refren din an", "La răsărit, un artist cântă un refren pornit de la dorințele trimise la miezul nopții.", "Premieră · Shorts"],
    ["Șoseta cu versuri", "Un artist extrage dintr-o șosetă de Crăciun cuvinte de legat într-un colind.", "Improvizație · Live"],
  ] },
  // Vară și litoral
  { match: /\b(?:vara\b|verii\b|verile\b|estival|plaj|vacanta de vara|soare\b|soarele|litoral|(?:la|pe|spre|de) mare\b|marea neagra|malul marii|apus|iunie|iulie|august\b)/, ideas: [
    ["Refrenul verii", "{A} încep refrenul verii. Fanii îl termină de oriunde s-ar afla.", "Refren deschis · TikTok"],
    ["Coloana sonoră a vacanței", "Fanii pun sunetul campaniei peste prima filmare din fiecare zi de vacanță.", "Montaj · Reels"],
    ["Apusul", "În fiecare seară, alt artist filmează același refren în lumina apusului.", "Serie · Reels"],
    ["Drumul spre mare", "Din tren, un artist potrivește refrenul cu ritmul roților pe șine.", "Vlog · Shorts"],
    ["Plaja fanilor", "Un artist leagă în clip valurile filmate de fani pe plaje diferite.", "Colaj · Reels"],
    ["Ultima seară de vară", "Un artist cântă în jurul unui foc despre o amintire de vară trimisă de fani.", "Acustic · Live"],
    ["Vara în oraș", "{A} caută vara printre blocuri, de la terasă la ștrand.", "Tur · Shorts"],
    ["Cartea poștală", "Un fan trimite un clip din vacanță. Un artist răspunde cu o dedicație cântată.", "Duet · TikTok"],
    ["Nisipul ține ritmul", "Un artist scrie versurile în nisip și încearcă să le cânte înainte să vină valul.", "Joc · Reels"],
    ["Răsărit în direct", "Un artist cântă la malul mării până când soarele trece de linia orizontului.", "Sesiune · Live"],
    ["Umbre la prânz", "Fanii refac dansul artistului filmând doar umbrele de pe nisip.", "Coregrafie · TikTok"],
    ["Mingea de plajă", "O minge {b} trece de la artist la un fan de pe mal.", "Tranziție · Reels"],
    ["Sunetul litoralului", "Un artist înregistrează pescăruși, valuri și pași pe ponton pentru o piesă.", "Remix · Shorts"],
    ["Ce intră în geantă?", "Fanii aleg obiectele de plajă cu care un artist va cânta refrenul verii.", "Sondaj · Stories"],
    ["Terasa de seară", "Un artist ia pe loc câte un cuvânt de la fiecare masă și improvizează o strofă.", "Improvizație · Live"],
    ["Prima zi de vacanță", "Un artist trece de la birou la plajă cu fiecare bătaie din palme.", "Tranziție · TikTok"],
    ["Film pe un cearșaf", "Imagini de vacanță de la fani se proiectează în spatele trupei la un concert în aer liber.", "Proiecție · Reels"],
    ["Ploaia de vară", "Un artist urmărește cu vocea ritmul ploii pe umbrela de la terasă.", "Acustic · Shorts"],
    ["Tabăra de compoziție", "Din cort în cort, fiecare artist adaugă câte o linie la piesa de pe malul lacului.", "Ștafetă · Reels"],
    ["Jurnalul unui șezlong", "O cameră fixă surprinde pe rând artiștii veniți să cânte pe același șezlong.", "Serial · TikTok"],
  ] },
  // Muzică
  { match: /\b(?:refren|pies[ae]|cantec|hit(?:uri|ul)?\b|imn|jingle|melodi|vers(?:uri\w*|ul|ului)?\b|muzic|remix|strofa|strofe|cante|coloana sonora|ritmul|playlist)/, ideas: [
    ["Imnul campaniei", "Trei cuvinte despre {b} de la fani devin un imn.", "Compoziție · Reels"],
    ["Aceeași piesă, alt stil", "{A} cântă același refren, fiecare în genul lui muzical.", "Duel de stiluri · TikTok"],
    ["Strofa fanilor", "Fanii propun a doua strofă a piesei. Trupa încearcă variantele la repetiții.", "Co-creație · Live"],
    ["Cinci secunde", "Un artist comprimă refrenul într-o semnătură sonoră de cinci secunde.", "Jingle · Shorts"],
    ["Versul lipsă", "Un artist lasă un vers liber. Fanii îl completează pe același instrumental.", "Refren deschis · Reels"],
    ["Remixul fanilor", "Fanii trimit ritmul bătut pe masă, iar un artist construiește remixul.", "Remix · TikTok"],
    ["Acustic, într-o dublă", "Un artist cântă refrenul la chitară, cu microfonul pornit de la primul acord.", "Acustic · Shorts"],
    ["Corul fanilor", "Un dirijor împarte vocile trimise de fani pe registre și le unește în refren.", "Cor · Reels"],
    ["De la idee la studio", "Un artist arată traseul piesei de la prima notă vocală la versiunea de studio.", "Culise · YouTube"],
    ["Schimb de strofe", "Doi artiști schimbă între ei strofele scrise pentru aceeași linie de bas.", "Duet · Reels"],
    ["Piesa pe straturi", "La fiecare bătaie din palme intră în refren încă un instrument din studio.", "Studio · TikTok"],
    ["Doar vocea", "Un artist cântă doar cu vocea. Fanii îi compun acompaniamentul.", "Duet · Shorts"],
    ["Rime contra cronometru", "Un artist are până la următorul refren să lege în rime cuvintele publicului.", "Improvizație · Live"],
    ["Ascultă pe dos", "Un producător întoarce începutul piesei. Fanii încearcă să recunoască melodia.", "Ghicitoare · Stories"],
    ["Refren în buclă", "Un artist leagă ultima notă de prima. Publicul caută locul tăieturii.", "Buclă · Reels"],
    ["Bătălia tempourilor", "Același refren se cântă tot mai repede. Fanii aleg viteza pentru clip.", "Vot · TikTok"],
    ["Din doi în doi", "Primul artist cântă versurile impare. Următorul le inventează pe cele pare.", "Ștafetă · Reels"],
    ["Coperta se aude", "Un artist vede o copertă desenată de fani și compune piesa pe care o sugerează.", "Atelier · Live"],
    ["Dirijorul din comentarii", "Un artist ridică sau coboară tonalitatea după săgețile lăsate de fani în direct.", "Joc · Live"],
    ["Un cântec, trei camere", "Un artist cântă în hol, în baie și în studio ca să se audă diferența de ecou.", "Experiment · Shorts"],
  ] },
  // Cauze
  { match: /\b(?:cauz|caritab|dona(?:ti|m|re|tor)|donez|mediul?\b|recicl|sustenab|voluntar|(?:cauza|proiect|impact|responsabilitate|campanie|implicare) social|educati|ecologi|solidaritate|strangere de fonduri|ong\b)/, ideas: [
    ["Un refren, o cauză", "{A} cântă pentru cauza susținută de brand. Fanii continuă refrenul.", "Refren deschis · Reels"],
    ["Artiștii pe teren", "Un artist însoțește un voluntar într-o zi obișnuită și îi documentează munca.", "Reportaj · Shorts"],
    ["Povestea unui om", "Un invitat alege o piesă care îi spune povestea și o cântă alături de artist.", "Portret · YouTube"],
    ["Ziua de voluntariat", "{A} lucrează alături de fani și arată cum te poți implica.", "Jurnal · Stories"],
    ["După ce se sting luminile", "La o lună după concert, artistul revine la proiect și întreabă ce s-a schimbat.", "Continuare · Reels"],
    ["Dă mai departe", "Un artist predă microfonul următorului voluntar ca să explice ce mai e de făcut.", "Ștafetă · TikTok"],
    ["Concertul pentru cauză", "Câștigătorul duelului invită pe scenă echipa care organizează acțiunea.", "Concert · Live"],
    ["Harta faptelor bune", "Fanii semnalează inițiative locale, iar un artist vizitează una dintre ele.", "Hartă · Stories"],
    ["Sunetul lucrurilor vechi", "Un artist și un meșter transformă obiecte refolosite în instrumente de percuție.", "Atelier · Shorts"],
    ["Scena fără risipă", "Un artist urmărește decorul după concert și arată ce se poate refolosi.", "Culise · Reels"],
    ["Refren în semne", "Un interpret în limba semnelor și un artist pregătesc împreună un refren.", "Duet · Reels"],
    ["Concertul cu subtitrări", "Alături de fani, un artist verifică lizibilitatea versurilor proiectate la concert.", "Test · Live"],
    ["Întreabă un voluntar", "Un artist adună în comentarii întrebări despre cauză și le duce unui voluntar.", "Interviu · Shorts"],
    ["Unde ajung donațiile?", "Un artist urmărește traseul unui obiect donat, de la colectare la distribuție.", "Reportaj · Reels"],
    ["Ora de muzică", "Un artist arată într-un atelier deschis cum se scrie primul vers al unei piese.", "Atelier · Live"],
    ["Vocile din spatele scenei", "Tehnicienii și voluntarii înregistrează împreună vocile de fundal ale campaniei.", "Culise · TikTok"],
    ["Sortează pe ritm", "Un artist bate un ritm diferit pentru fiecare tip de material de reciclat.", "Joc · Shorts"],
    ["Ce poate face o echipă?", "Un artist arată cum se împart sarcinile când prietenii se înscriu ca voluntari.", "Ghid · Carusel"],
    ["Cântecul locului curat", "Un artist înregistrează sunetele unui parc înainte și după o acțiune de curățenie.", "Peisaj sonor · Reels"],
    ["O invitație de la ONG", "Un artist lasă finalul clipului unui ONG care explică unde e nevoie de ajutor.", "Mesaj · Shorts"],
  ] },
  // Fidelitate
  { match: /\b(?:loial|fidel|client|revin|intoarc|anivers|multum|ani de (?:activitate|la|cand|brand)|traditi|rasplat|recompens)/, ideas: [
    ["Pentru cei care au rămas", "Primii fani ai {b} primesc o dedicație cântată.", "Dedicație · Reels"],
    ["Fanul anului", "Un artist reconstruiește alături de un fan un an de întâlniri la concerte.", "Portret · Shorts"],
    ["Seria a doua", "Un artist revine la o campanie veche și filmează ce s-a întâmplat după ultimul cadru.", "Continuare · Reels"],
    ["Clientul din clip", "Un client povestește de ce a păstrat primul produs al brandului.", "Co-creație · TikTok"],
    ["Aniversarea", "Fiecare artist compune o urare muzicală în stilul deceniului ales de clienți.", "Aniversare · Shorts"],
    ["Povestea de la început", "{A} refac primul clip realizat împreună pentru acest brand.", "Retrospectivă · Reels"],
    ["Cei de la început", "Primii fani ai paginii aleg din arhivă concertul de revăzut împreună cu artistul.", "Revedere · Live"],
    ["Mulțumesc, în refren", "Fanii spun cui vor să îi mulțumească. Un artist cântă mesajele în direct.", "Dedicații · Live"],
    ["Albumul de familie al trupei", "Un artist potrivește fotografii făcute cu aceiași fani în ani diferiți.", "Carusel · Instagram"],
    ["Mesaj pentru cel de mâine", "Clienții vechi filmează pentru cei noi câte un sfat pe instrumentalul campaniei.", "Ștafetă · Shorts"],
    ["Tradiția din culise", "Un artist invită fanii fideli la ritualul de dinaintea concertului.", "Culise · Stories"],
    ["O ediție din arhivă", "{A} votează cu fanii ce ambalaj din trecut să reapară în clipul aniversar.", "Vot · Stories"],
    ["Voci de altădată", "Un artist cântă azi refrenul peste aplauzele înregistrate la primul concert.", "Remix · Reels"],
    ["Ne vedem tot aici", "Un artist repetă în fiecare an aceeași fotografie cu publicul din același loc.", "Tradiție · Instagram"],
    ["Surpriza de la tejghea", "Un artist preia pentru o oră rolul de gazdă și salută clienții obișnuiți.", "Cameră fixă · Shorts"],
    ["Semnătura primului fan", "Scrisul de mână al unui fan devine titlul clipului aniversar.", "Design · Reels"],
    ["De câte ori ai revenit?", "Un artist și un fan își compară colecțiile de bilete de la același turneu.", "Dialog · TikTok"],
    ["Piesa pe care o tot ceri", "Fanii readuc în program o piesă pe care trupa nu a mai cântat-o de mult.", "Bis · Live"],
    ["Ștafeta generațiilor", "Un fan vechi îi arată unui fan nou mișcările originale din primul videoclip.", "Duet · TikTok"],
    ["Capsula aniversară", "Un artist și clienții aleg obiectele care intră într-o capsulă pentru anul viitor.", "Selecție · Stories"],
  ] },
  // Local
  { match: /\b(?:oras|local(?:a|ul|e|i|itate)?\b|cartier|roman(?:ia|iei|i|esc|easca|esti)\b|tar(?:a|ii)\b|bucurest|cluj|iasi\b|timisoar|brasov|constanta|sibiu|oradea|craiova|judet|regiun|moldova|(?<!banca )transilvania\b)/, ideas: [
    ["Orașul meu", "Fiecare artist își începe refrenul în locul care pentru el înseamnă acasă.", "Poveste · Reels"],
    ["Harta României", "Un artist unește pe hartă orașele din care fanii au trimis continuări ale piesei.", "Hartă · Stories"],
    ["Accentul de acasă", "{A} învață de la localnici câte o expresie și o includ în refren.", "Provocare · TikTok"],
    ["Duelul orașelor", "Două orașe răspund cu scandări diferite aceluiași semnal dat de artist.", "Duel · Shorts"],
    ["Locul preferat", "Un artist duce un fan la locul din oraș unde a scris prima piesă.", "Tur · Reels"],
    ["Cartierul", "Un artist cântă pe strada pe care a crescut. Vecinii aleg piesa pentru bis.", "Acustic · Live"],
    ["Turul", "În fiecare săptămână, un artist caută o scenă improvizată într-un alt oraș.", "Serie · Reels"],
    ["Vocea locului", "Un fan din fiecare județ continuă refrenul artistului cu un regionalism.", "Cor · TikTok"],
    ["Soneria tramvaiului", "Un artist combină sunetele transportului în comun într-un ritm al orașului.", "Remix · Shorts"],
    ["Piața de dimineață", "Un artist își caută rime printre numele produselor de pe tarabe.", "Improvizație · Reels"],
    ["Afiș de cartier", "Un ilustrator local desenează afișul concertului cât artistul cântă piesa.", "Atelier · Live"],
    ["Orașul pe nevăzute", "Un artist încearcă să ghicească orașul după sunetele înregistrate de fani.", "Ghicitoare · Stories"],
    ["Stația următoare", "Fiecare stație de pe traseul ales de localnici primește un vers din piesă.", "Jurnal · Shorts"],
    ["Banca din parc", "Un artist cântă cu trecătorii, pe aceeași bancă, din zori până la apus.", "Serie · Reels"],
    ["Străzi cu același nume", "Doi artiști filmează un duet pe străzi cu același nume din orașe diferite.", "Duet · TikTok"],
    ["Fațada de ieri", "Un artist aliniază fotografii vechi ale orașului cu străzile de azi, pe ritm.", "Montaj · Shorts"],
    ["Ghidul unui localnic", "Un fan îi arată artistului trei locuri din oraș care nu apar în ghiduri.", "Tur · Stories"],
    ["Scena de la balcon", "Un artist cântă de la balcon, iar vecinii răspund pe rând de la ferestre.", "Cor · Reels"],
    ["Cântecul meșteșugului", "Un meșter local imprimă ritmul cu uneltele lui, iar un artist intră cu vocea.", "Duet · Shorts"],
    ["Unde ne vedem?", "Fanii lasă indicii despre un loc cunoscut din oraș. Artistul îl caută în direct.", "Joc · Live"],
  ] },
  // Mâncare și băutură
  { match: /\b(?:apa (?:plata|minerala|carbogazoasa)|mancar\w*|mancam|mananc\w*|gust(?:ul|ului|uri\w*|a|am|ari\w*|are\w*|os\w*)?|arom\w*|retet\w*|masa|mese(?:i|le|lor)?|cafea\w*|cafele\w*|cafene\w*|bautur\w*|suc(?:ul|uri\w*)?|limonad\w*|ceai\w*|desert(?:ul|uri\w*)?|inghetat[ae]|bucatar\w*|gatit\w*|mic dejun|pranz\w*|cina|restaurant\w*|pizza|burger\w*|ciocolat\w*|snack\w*)\b/, ideas: [
    ["Studioul din bucătărie", "{A} fac o piesă doar din sunete de tacâmuri, pahare și farfurii.", "Remix · Reels"],
    ["Refrenul la foc mic", "Un artist cântă pașii rețetei. La capătul piesei vedem farfuria.", "Rețetă · Shorts"],
    ["Cum sună gustul?", "Un artist gustă în culise și descrie aroma la pian. Fanii o ghicesc.", "Ghicitoare · TikTok"],
    ["Ultima felie", "Doi artiști improvizează pe rând. Publicul decide cine ia ultima felie.", "Duel · Stories"],
    ["Meniul de turneu", "În fiecare oraș, un artist caută preparatul recomandat de fanii de acolo.", "Jurnal · Reels"],
    ["Cât fierbe cafeaua", "Un artist are timp să cânte o strofă până dă cafeaua în clocot.", "O singură dublă"],
    ["Masa fără capăt", "Farfuria iese dintr-un clip și intră în următorul, la alt artist.", "Ștafetă · TikTok"],
    ["Dulce sau sărat?", "Fanii aleg între o gustare dulce și una sărată. Artistul îi compune un refren.", "Vot · Stories"],
    ["Gheață pe ritm", "Un cub de gheață cade în pahar. Un artist îi transformă ecoul în bas.", "Sunet · Shorts"],
    ["Rețeta din amintiri", "{A} gătesc ceva din copilărie pe muzica pe care o auzeau acasă.", "Poveste · YouTube"],
    ["Ingredientul ascuns", "Un artist strecoară numele unui ingredient în rimă. Fanii caută indiciul.", "Joc · Reels"],
    ["Prima înghițitură", "Muzica se oprește la prima înghițitură și revine în alt stil.", "Tranziție · TikTok"],
    ["Pauza de prânz", "Un artist cântă printre mese, iar bucătarii țin ritmul de la tejghea.", "Concert acustic"],
    ["Meniul în culori", "Fiecare artist compune o farfurie în culorile copertei sale de album.", "Atelier · Reels"],
    ["Refren la pachet", "Fanii aleg pe pagina {b} gustarea de la repetiții.", "Sondaj · Stories"],
    ["Ora de brunch", "Fiecare fel de mâncare vine cu o piesă aleasă de alt artist.", "Playlist · Reels"],
  ] },
  // Sport și mișcare
  { match: /\b(?:sport\w*|miscare\w*|miscari\w*|alerg\w*|maraton\w*|semimaraton\w*|meci\w*|echip[ae]|echipe\w*|energi\w*|antren\w*|fitness|sala de sport|fotbal\w*|tenis\w*|baschet\w*|handbal\w*|volei\w*|ciclism|biciclet\w*|stadion\w*|tribun[ae]|suporter\w*|atlet\w*|gimnasti\w*|campionat\w*|running|workout)\b/, ideas: [
    ["Tobele din tribune", "O galerie bate ritmul în palme. Un artist construiește imnul peste el.", "Imn · Reels"],
    ["Ștafeta refrenului", "La fiecare predare a ștafetei, alt artist preia versul din mers.", "Ștafetă · TikTok"],
    ["Prima tură", "Un artist și un alergător își schimbă listele de piese la start.", "Playlist · Stories"],
    ["Din vestiar pe scenă", "Un artist intră în vestiar cu o minge și iese pe scenă cu microfonul.", "Tranziție · Reels"],
    ["Pasa pe contratimp", "{A} își pasează mingea dintr-un clip în altul, pe accentele piesei.", "Montaj · Shorts"],
    ["Imnul de acasă", "Fanii trimit numele echipei lor. Un artist îl pune în refren.", "Co-creație · TikTok"],
    ["Ecoul sălii", "Un artist cântă fără microfon în sala goală, apoi cu tribuna plină.", "Înainte și după"],
    ["Fluierul de start", "Un fluier de arbitru dă tonul. Fiecare artist continuă în alt gen muzical.", "Remix · Shorts"],
    ["Încălzirea de scenă", "O sportivă și un artist își arată ritualurile dinaintea intrării.", "Ecran împărțit · Reels"],
    ["Pe ritmul pașilor", "Un producător potrivește tobele unei piese cu pașii unui grup de alergare.", "Atelier · YouTube"],
    ["Rezumatul cântat", "Un artist improvizează comentariul muzical al unui meci de cartier.", "Reportaj · TikTok"],
    ["Coșul din ultima secundă", "Fanii aleg ce acord se aude când mingea intră în coș în ultima secundă.", "Suspans · Stories"],
    ["Dansul de după gol", "Un fotbalist și un artist inventează împreună mișcarea de după gol.", "Coregrafie · Reels"],
    ["Peluza în două voci", "Un artist conduce o parte a tribunei, altul răspunde din partea opusă.", "Duel · Live"],
    ["La linia de sosire", "Fiecare alergător alege piesa pe care un artist i-o cântă la sosire.", "Dedicații · Shorts"],
    ["Pauza dintre reprize", "În pauză, un artist transformă strigătele galeriei într-o piesă scurtă.", "Concert · Live"],
  ] },
  // Modă și frumusețe
  { match: /\b(?:moda|modei|fashion|frumuset\w*|beauty|look\w*|machia\w*|make[ -]?up|stil(?:ul|uri\w*|ist\w*)?(?! muzical)|tinuta|tinute\w*|culoar\w*|culor\w*|haine\w*|garderob\w*|accesorii\w*|cosmetic\w*|ruj\w*|parfum\w*|coafur\w*|coafat|manichiur\w*|unghii\w*|piele|ten(?:ul|ului)?|outfit\w*|skincare|ingrijir\w*|incaltaminte|sneakers\w*)\b/, ideas: [
    ["O piesă, două ținute", "Același refren se vede în două ținute. Fanii aleg varianta pentru scenă.", "Vot · Stories"],
    ["Ruj în loc de semnătură", "Un artist trasează pe oglindă cu ruj primul cuvânt din refren.", "Cadru fix · Reels"],
    ["Din schiță sub reflectoare", "Un desen de costum se suprapune peste artist la intrarea pe scenă.", "Tranziție · Shorts"],
    ["Paleta unui album", "Un artist își alege machiajul de scenă din culorile de pe coperta albumului.", "Tutorial · Reels"],
    ["Schimb de garderobă", "Doi artiști își aleg reciproc ținuta pentru aceeași ședință foto.", "Duel de stil · TikTok"],
    ["Nuanța din culise", "Culoarea votată pe pagina {b} devine lumină de scenă.", "Serie · Stories"],
    ["Proba de mișcare", "Un dansator și un artist testează aceeași ținută pe o coregrafie rapidă.", "Dans · Reels"],
    ["Refrenul din fermoare", "Pașii, capsele și fermoarele din cabină devin percuția piesei.", "Remix · Shorts"],
    ["De la stradă la gală", "{A} schimbă un singur accesoriu pentru a trece de la zi la seară.", "Stil · TikTok"],
    ["Cabina fără oglindă", "Un stilist pregătește ținuta în secret. Artistul o vede abia la final.", "Reacție · Reels"],
    ["Concert în monocrom", "În fiecare strofă, artistul poartă altă culoare, din cap până în picioare.", "Videoclip · YouTube"],
    ["Piesa din dulap", "Un artist scoate din dulap prima ținută de scenă și îi spune povestea.", "Arhivă · Shorts"],
    ["Croiala refrenului", "Un croitor taie materialul în ritmul unei piese cântate în atelier.", "Portret · Reels"],
    ["Parfumul în acorduri", "Un artist traduce fiecare notă a unui parfum într-un instrument.", "Sesiune · TikTok"],
    ["Mâinile la pian", "Camera urmărește manichiura pianistului în timp ce se aude refrenul.", "Prim-plan · Shorts"],
    ["Ultima atingere", "Un artist arată ultimul detaliu de machiaj înainte să audă publicul.", "Culise · Stories"],
  ] },
  // Bani și bănci
  { match: /\b(?:bani(?:i|lor)?|banc(?:a(?! de scoala)|i|ii|ile|ilor|ar\w*)|economi(?:i\w*|s\w*)|card(?:ul|ului|uri\w*)?|(?<!apa )plat(?:a|i|ile|ilor|im|iti|it\w*|esc|est\w*)|credit\w*|salari\w*|finant\w*|doban[dz]\w*|portofel\w*|pusculit\w*|rate(?:le|lor)?|cont(?:ul)? bancar|tranzacti\w*|factur\w*|cheltui\w*|bancomat\w*|contactless|cashback)\b/, ideas: [
    ["Ziua de salariu", "Un artist împarte un salariu fictiv pe categorii, câte una pe fiecare tobă.", "Buget · Reels"],
    ["Orchestra de la casă", "Sunetul unei plăți cu cardul dă prima notă. Casa de marcat adaugă ritmul.", "Remix · Shorts"],
    ["Planul pentru turneu", "Fanii aleg ce intră în bugetul unui turneu imaginar, de la drum la lumini.", "Simulare · Stories"],
    ["Cardul de recuzită", "Un card fără date trece prin mai multe decoruri la fiecare plată mimată.", "Tranziție · TikTok"],
    ["Pușculița de studio", "La fiecare monedă pusă deoparte se aude încă un instrument.", "Construcție muzicală"],
    ["Ce costă un concert?", "Un artist și un organizator arată ce cheltuieli se ascund în spatele scenei.", "Culise · YouTube"],
    ["Refrenul recurent", "O voce revine la fiecare strofă, ca un abonament pe extrasul de cont.", "Animație · Reels"],
    ["Prima chitară", "Un artist povestește cum și-a făcut planul pentru primul instrument.", "Poveste · Shorts"],
    ["Cheltuiala invizibilă", "Un artist caută abonamentul uitat pe un extras fictiv. Fanii îl caută și ei.", "Joc · TikTok"],
    ["Bonul de la repetiții", "Pe un bon desenat apar pe rând cheltuielile trupei pentru o repetiție.", "Grafică · Stories"],
    ["Dicționar pe ritm", "Un specialist explică un termen bancar. Un artist îl fixează într-o rimă.", "Serie · Shorts"],
    ["Nota între prieteni", "După concert, membrii trupei împart nota. Fiecare își cântă comanda.", "Scenetă · Reels"],
    ["Dobânda pe înțeles", "Un artist și un invitat de la bancă desenează pe o tablă cum se schimbă o rată.", "Atelier · YouTube"],
    ["Planul din plicuri", "{A} extrag câte o cheltuială de turneu și o descriu în versuri.", "Improvizație · TikTok"],
    ["Acum sau mai târziu?", "Fanii compară două planuri de economisire pentru un concert fictiv.", "Sondaj · Stories"],
    ["Unde merge biletul?", "Biletul unui concert se desface în bucăți pentru sală, tehnică și artiști.", "Colaj · Reels"],
  ] },
  // Auto și călătorii
  { match: /\b(?:auto|autoturism\w*|automobil\w*|masin\w*|volan\w*|sosea\w*|sofer\w*|drum(?:ul|ului|uri\w*|eti\w*)?|calator\w*|excursi\w*|zbor\w*|avion\w*|aeroport\w*|hotel\w*|turis\w*|bagaj\w*|destinati\w*|cazar\w*|city[ -]?break|road[ -]?trip|tren(?:ul|uri\w*)?|gara|peron\w*|itinerari\w*|voiaj\w*|vacant\w*|escapad\w*)\b/, ideas: [
    ["Refrenul de pe banchetă", "Un artist cântă de pe bancheta din spate. Peisajul se schimbă la fiecare vers.", "Sesiune · Reels"],
    ["Valiza cu indicii", "Un artist scoate din bagaj câte un obiect. Fanii ghicesc destinația.", "Ghicitoare · Stories"],
    ["Camera cu ecou", "Fiecare artist înregistrează aceeași strofă în altă cameră de hotel.", "Comparație · Shorts"],
    ["Pe unde o luăm?", "Fanii aleg pe pagina {b} unde se filmează strofa.", "Traseu · Stories"],
    ["Vedere cântată", "Un artist trimite de pe drum o carte poștală cu un refren în loc de text.", "Jurnal · Reels"],
    ["Ritmul de la semafor", "Într-o mașină parcată, un artist face o piesă din clicul semnalizării.", "Remix · TikTok"],
    ["Aeroportul în căști", "Roțile trolerului și anunțurile de la poartă devin intro de concert.", "Sunet · Shorts"],
    ["Geam la geam", "Doi artiști aflați în trenuri diferite cântă un duet în ecran împărțit.", "Duet · Reels"],
    ["Oprire pentru refren", "La fiecare oprire din turneu, trupa cântă aceeași piesă în alt tempo.", "Serie · YouTube"],
    ["Locul din portbagaj", "Fanii aleg instrumentele care încap în mașină pentru un concert acustic.", "Vot · Stories"],
    ["Bilet doar dus", "Un artist începe piesa pe peron și o termină pe scena de la destinație.", "Tranziție · TikTok"],
    ["Ascensorul de hotel", "La fiecare etaj urcă încă un membru al trupei cu propriul instrument.", "O singură dublă"],
    ["Cântec la răsărit", "{A} filmează aceeași piesă la răsărit, în fusuri orare diferite.", "Montaj · Shorts"],
    ["Pe hartă cu degetul", "Linia unei călătorii devine unda sonoră a unui mesaj cântat din vacanță.", "Animație · Reels"],
    ["Scaunul de lângă geam", "Un pasager filmează norii din avion. Un artist pune muzică peste imagini.", "Colaborare · TikTok"],
    ["Ghidul sonor", "Un artist prezintă un oraș prin sunetele locurilor pe care le-a vizitat.", "Tur audio · YouTube"],
  ] },
  // Gaming și tehnologie
  { match: /\b(?:gaming|gamer\w*|joc(?:ul|ului|uri\w*)?(?! de cuvinte)|joaca pe consola|esports?|tehnolog\w*|tech|telefon\w*|smartphone\w*|laptop\w*|gadget\w*|consol[ae]\w*|controller\w*|casti(?:le|lor)?|tastatur\w*|calculator\w*|tableta|tablete\w*|smartwatch\w*|streamer\w*|jucatori\w*|realitate virtuala|inteligenta artificiala)\b/, ideas: [
    ["Piesa de la nivelul final", "Un artist compune muzica pentru ultima probă dintr-un joc imaginar.", "Coloană sonoră · Reels"],
    ["Orchestra de buzunar", "{A} înregistrează câte un instrument folosind doar telefonul.", "Atelier · Shorts"],
    ["Tastatura bate ritmul", "Un artist ia sunetul tastelor dintr-o partidă și îi adaugă o linie de bas.", "Remix · TikTok"],
    ["Refrenul în pixeli", "Un artist se transformă într-un personaj desenat când începe refrenul.", "Animație · Reels"],
    ["Sună a piesă", "O singură notă inspiră tonul de apel creat de un artist pentru campanie.", "Sunet · Shorts"],
    ["Concert cu manetă", "Un jucător pornește și oprește instrumentele trupei din butoanele manetei.", "Interactiv · Live"],
    ["Viața în modul silențios", "Fanii ghicesc piesa din vibrațiile unui telefon așezat pe masa de studio.", "Ghicitoare · TikTok"],
    ["Ștafeta pe laptop", "Un laptop trece de la un artist la altul. Fiecare adaugă o pistă audio.", "Colaborare · Reels"],
    ["Scena din joc", "Un creator construiește o scenă virtuală după schița unui artist.", "Construcție · YouTube"],
    ["Căști pe rând", "Doi artiști aud instrumente diferite în căști și încearcă să cânte împreună.", "Duet · TikTok"],
    ["Pauză de încărcare", "Cât se încarcă jocul, un artist improvizează pe melodia meniului.", "Improvizație · Shorts"],
    ["Camera din telefon", "Un artist filmează același vers cu trei obiective ale telefonului.", "Test video · Reels"],
    ["Alege avatarul", "Publicul alege personajul pe care artistul îl joacă în clipul următor.", "Sondaj · Stories"],
    ["Modul cooperativ", "Un artist cântă, un jucător îi deschide drumul printr-un labirint animat.", "Ecran împărțit · Live"],
    ["Din eroare în refren", "O eroare de sunet regizată se repetă până devine ritmul unei piese.", "Buclă · Shorts"],
    ["Meciul pe note", "Fiecare punct dintr-o partidă schimbă tonalitatea în care cântă artistul.", "Duel · Live"],
  ] },
  // Familie și acasă
  { match: /\b(?:famili\w*|parint\w*|acasa|cas(?:a|ei|ele|elor)(?! de (?:discuri|marcat|schimb))|camin\w*|locuint\w*|apartament\w*|copil\w*|copii\w*|mam(?:a|e\w*|ici\w*)|tat(?:a|al|alui|i\w*)|bunic\w*|frate(?:le|lui)?|frati\w*|sora|surori\w*|gospodar\w*|sufrageri\w*|dormitor\w*|canape\w*|mobilier\w*|amenajari|renovar\w*)\b/, ideas: [
    ["Albumul prinde glas", "Un artist răsfoiește albumul de familie și cântă câte un vers pentru o poză.", "Poveste · Reels"],
    ["Concert în sufragerie", "Trupa cântă acustic în jurul canapelei. Familia alege bisul.", "Concert · YouTube"],
    ["Telefonul de duminică", "Un artist își sună părinții și le cântă piesa lor preferată.", "Dedicație · Shorts"],
    ["Orchestra de acasă", "Soneria, cheile și pașii de pe hol devin ritmul de început al piesei.", "Remix · TikTok"],
    ["Refren între generații", "Un artist învață de la bunici un cântec, apoi le arată varianta lui.", "Duet · Reels"],
    ["Când casa doarme", "{A} transformă piese de dans în cântece de leagăn, în șoaptă.", "Acustic · Shorts"],
    ["Camera copilăriei", "Un artist revine în camera primei repetiții și reface un cadru de atunci.", "Arhivă · YouTube"],
    ["Repetiție în bucătărie", "O familie pregătește masa în ritmul unei piese. Fiecare are altă mișcare.", "Coregrafie · Reels"],
    ["Mutarea pe muzică", "Cu fiecare cutie despachetată în casa nouă intră un instrument în piesă.", "Tranziție · TikTok"],
    ["Caseta părinților", "Un artist caută piesa de pe o casetă veche și o cântă la chitară.", "Descoperire · Shorts"],
    ["Cine știe strofa?", "Mama începe o piesă din anii de liceu. Artistul încearcă să continue strofa.", "Joc · Reels"],
    ["Turul casei în note", "În fiecare cameră, artistul cântă același vers și ascultă cum se schimbă.", "Tur acustic · TikTok"],
    ["Tabloul de pe perete", "Un desen din copilăria artistului devine decorul animat al refrenului.", "Animație · Shorts"],
    ["Locul de la masă", "Un artist așază masa pentru cei dragi. Fiecare loc are propria melodie.", "Dedicații · Stories"],
    ["Mesaj de bun venit", "Fanii trimit sunete care le amintesc de casă. Un artist le unește într-o piesă.", "Colaj · Reels"],
    ["Voci de familie", "Din culise se aude o voce cunoscută. Artistul ghicește cine din familie cântă.", "Ghicitoare · TikTok"],
  ] },
  // Dragoste și prietenie
  { match: /\b(?:dragost\w*|indragost\w*|iubir\w*|iubit\w*|iubes\w*|iubim|prieten\w*|amic\w*|valentine\w*|dragobete\w*|cuplu\w*|romanti\w*|relati\w*|intalnire\w*|gasca|gastii|nunta|nunti\w*|logod\w*|despartir\w*|impacar\w*|suflet pereche|best friend\w*|bff)\b/, ideas: [
    ["Piesa noastră", "Un cuplu povestește unde a auzit prima dată piesa pe care artistul o cântă.", "Poveste · Reels"],
    ["Refren pentru gașcă", "Fanii trimit poreclele prietenilor, iar un artist caută rime pentru ele.", "Dedicație · TikTok"],
    ["Doi la prima întâlnire", "Aceeași întâlnire e cântată din două perspective, câte una în fiecare cască.", "Duet stereo · Shorts"],
    ["Mesajul netrimis", "Un artist transformă în cântec o scrisoare de dragoste anonimă trimisă de un fan.", "Scrisoare · Reels"],
    ["Prieten din primul rând", "Camera se întoarce spre omul care a fost la primul concert al artistului.", "Portret · YouTube"],
    ["Dansul de la nuntă", "Un cuplu reface primul dans pe o versiune acustică pregătită de un artist.", "Surpriză · Shorts"],
    ["La capătul celălalt", "Doi prieteni din orașe diferite filmează jumătățile aceleiași coregrafii.", "Ecran împărțit · TikTok"],
    ["Flori cu dedicație", "O floare aleasă pe pagina {b} dă titlul piesei.", "Vot · Stories"],
    ["Cât de bine mă știi?", "Un prieten al artistului încearcă să-i recunoască piesele după prima notă.", "Joc · Reels"],
    ["Playlist în doi", "Doi prieteni aleg pe rând melodii pentru câte o amintire comună.", "Playlist · Stories"],
    ["Un refren de împăcare", "Doi artiști pornesc în tonalități diferite și se întâlnesc la refren.", "Duet · Live"],
    ["Prieteni fără replici", "Un artist și un prieten refac o amintire doar prin gesturi, pe muzică.", "Pantomimă · TikTok"],
    ["Înainte de primul sărut", "Piesa se oprește chiar înaintea sărutului. Fanii aleg ce se aude apoi.", "Final deschis · Reels"],
    ["O inimă pe hartă", "Un artist cântă pe un traseu în formă de inimă prin locurile dragi unui cuplu.", "Plimbare · Shorts"],
    ["Cântec după despărțire", "{A} cântă aceeași strofă pe rând, de la baladă la piesă de dans.", "Remix · Reels"],
    ["Din nou în aceeași poză", "Un artist își adună prietenii ca să refacă fotografia trupei de liceu.", "Revedere · TikTok"],
  ] },
];
const GENERAL: Row[] = [
  ["Duet cu fanii", "Duel de voci pentru „{p}”.", "Duet · Reels"],
  ["Ultimele 3 secunde", "Artistul cântă, publicul termină refrenul.", "Reacție"],
  ["Prima strofă", "Fanii aleg prima strofă a piesei.", "Co-creație"],
  ["Varianta acustică", "Refrenul campaniei, filmat acustic.", "Acustic · Shorts"],
  ["Dansul campaniei", "Un artist arată primul pas, iar ceilalți adaugă câte unul până la finalul piesei.", "Challenge"],
  ["Sunetul campaniei", "Fiecare artist compune o semnătură sonoră. Fanii o folosesc în propriile clipuri.", "Sound"],
  ["Culisele în cinci cadre", "O zi cu {a}, de la proba de sunet la ultimul bis.", "Stories"],
  ["Refrenul în 3 limbi", "Fanii din alte țări continuă în limba lor.", "Internațional"],
  ["Fanii aleg câștigătorul", "Reacțiile decid cine câștigă duelul și premiul pus în joc de brand.", "Vot"],
  ["Playlistul campaniei", "În playlistul {b} intră piesele preferate de fani.", "Playlist"],
  ["Soundcheck live", "Repetiția dinaintea lansării, live.", "Live"],
  ["Fanii în clip", "Cele mai bune continuări intră în clipul final.", "Recompensă"],
  ["Noul nume al sezonului", "Reacțiile fanilor decid cine câștigă duelul artiștilor aflați la debut.", "Titlu"],
  ["Echipele de fani", "Fiecare artist își face echipa.", "Echipe"],
  ["Duelul săptămânii", "Doi artiști au aceeași provocare. Reacțiile fanilor decid duelul.", "Duel · 7 zile"],
  ["O zi, un artist", "În campania {b}, fiecare artist are ziua lui.", "Serie"],
  ["Cadrul fanilor", "Fanii filmează, artiștii aleg cadrele care rămân.", "Co-creație"],
  ["Întâlnirea", "{A} se văd prima dată față în față, pe cameră.", "Episod · Reels"],
  ["Clasamentul la zi", "Scorul campaniei, arătat în fiecare seară.", "Clasament"],
  ["Finala", "Ultima seară a campaniei, transmisă live.", "Live"],
  ["O piesă din trei cadre", "Trei imagini propuse de fani dau strofa, refrenul și finalul unui clip.", "Montaj · Shorts"],
  ["Afișul care cântă", "Un ilustrator desenează afișul campaniei în timp ce un artist improvizează.", "Ilustrație · Live"],
  ["O poveste pe dos", "Clipul începe cu finalul. Din indicii, fanii refac povestea.", "Joc · TikTok"],
  ["Fotografia de final", "Fiecare artist alege o fotografie din culise și povestește ce nu se vede în ea.", "Poveste · Stories"],
  ["Un pas de la fiecare", "Fiecare fan propune un pas. Un coregraf leagă gesturile într-un dans.", "Dans · TikTok"],
  ["Interviu pe ritm", "Un fan pune o întrebare, iar artistul răspunde pe ritmul piesei.", "Interviu · Shorts"],
  ["Culorile unui refren", "După prima audiție, fanii aleg culorile videoclipului.", "Sondaj · Stories"],
  ["Două viteze", "Aceeași strofă trece de la baladă la ritm de club.", "Remix · Reels"],
  ["Piesa dintr-o dublă", "Trupa cântă piesa campaniei într-o singură dublă, fără montaj.", "Sesiune · YouTube"],
  ["Instrumentul secret", "Fanii ascultă piesa fără imagini și ghicesc instrumentul ascuns în refren.", "Ghicitoare · Stories"],
  ["Din culise la bis", "Camera urmărește refrenul de la prima probă de sunet până la bis.", "Mini-documentar"],
  ["Caietul deschis", "Un artist arată prima schiță a versului și o compară cu versiunea cântată.", "Culise · Stories"],
  ["Albumul de buzunar", "Fanii aleg din trei fotografii coperta unei piese de un minut.", "Design · Stories"],
  ["Primul ascultător", "Un fan ascultă piesa înainte de lansare. Camera îi surprinde reacția.", "Reacție · Shorts"],
  ["Doar cu vocile", "Vocile înlocuiesc pe rând instrumentele din piesa campaniei.", "A cappella · TikTok"],
  ["Refrenul pe pauză", "Muzica se oprește înainte de refren. Fanii încearcă să ghicească primul vers.", "Joc · Live"],
  ["Studioul de carton", "O machetă din carton prinde viață în ritmul refrenului.", "Stop-cadru · Reels"],
  ["Vedere de la balcon", "Un artist cântă de la balcon, altul îi răspunde din curte.", "Duet · Shorts"],
  ["Ritm din mulțime", "Aplauzele din sală dau ritmul primelor măsuri din refren.", "Concert · Live"],
  ["Piesa fără titlu", "După ce aud refrenul, fanii aleg titlul piesei.", "Co-creație · TikTok"],
  ["O voce pe zi", "În fiecare zi, alt artist adaugă o voce la piesa campaniei.", "Serie · Stories"],
  ["Strofa invizibilă", "O strofă apare literă cu literă în decor, pe ritmul piesei.", "Grafică · Reels"],
  ["O piesă, două epoci", "Un vers trece dintr-un studio retro într-unul modern.", "Tranziție · TikTok"],
  ["Gala începe aici", "Punctele din campanie duc spre Gala FAIMA.", "Sezon"],
];
// Cuvinte care spun ce VREA brandul, nu despre ce e campania: nu pot fi temă („crească engagement” nu e o temă).
const GOAL = /^(creasc|crest|adu[ci]|aduc|vrea|vrem|doresc|dorim|mai|mult|putin|nevoie|ajut|fac|faca|obtin|cast|atrag|engagement|urmarit|follower|vanzar|notoriet|pagin|cont|profil|artist|voci|brand)/;
const NUMS: Record<string, string> = { "2": "doi", doi: "doi", doua: "doi", "3": "trei", trei: "trei", "4": "patru", patru: "patru", "5": "cinci", cinci: "cinci", "6": "șase", sase: "șase" };
function mix<T>(list: T[], seed: number): T[] {
  const a = [...list]; let x = seed || 1;
  for (let i = a.length - 1; i > 0; i--) { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** 24 de idei din reguli. Brief cu o cerere (engagement, urmăritori, lansare…) → ideile acelui tip de cerere, amestecate
 *  după textul brief-ului; brief cu o temă („despre prietenie”) → tema în titluri; amândouă → amândouă. Premiul brandului. */
export function ruleIdeas(brief: string, brand: string, opts: { prize?: string; exclude?: string[] } = {}): Idea[] | null {
  const clean = brief.replace(/[-‑](ul|ului|uri|urile|urilor|a|ii|i|le|lor)(?=[\s,.;:!?]|$)/gi, "");
  const f = fold(clean);
  const hits = BANKS.filter((b) => b.match.test(f));
  let theme = themeOf(clean, [...(opts.exclude ?? []), brand]);
  const marked = f.split(/\s+/).some((w) => TOPIC.has(w));
  if (theme && !marked && theme.split(/\s+/).some((w) => GOAL.test(fold(w)))) theme = null;
  if (!theme && !hits.length) return null;
  const prize = opts.prize ?? `campania următoare cu ${brand}`;
  const themed = theme ? themeIdeas(theme, brand, prize) : [];
  if (!hits.length) return themed;
  const n = NUMS[(f.match(/\b([2-6]|doi|doua|trei|patru|cinci|sase)\s+(artist|voci|nume|cantaret)/) ?? [])[1] ?? ""];
  const fill = (s: string) => s.replace(/\{b\}/g, brand).replace(/\{p\}/g, prize).replace(/\{A\}/g, n ? `Cei ${n} artiști` : "Artiștii").replace(/\{a\}/g, n ? `cei ${n} artiști` : "artiștii");
  let seed = 7; for (const ch of f) seed = (Math.imul(seed, 31) + ch.charCodeAt(0)) >>> 0;
  const piles = hits.map((b, i) => mix(b.ideas, seed + i * 97));
  const wanted: Row[] = [];
  for (let i = 0; wanted.length < 16 && piles.some((p) => p.length > i); i++) for (const p of piles) if (p[i] && wanted.length < 16) wanted.push(p[i]);
  const rest = piles.flatMap((p) => p).filter((r) => !wanted.includes(r));
  // Brief cu temă spusă explicit („despre…”, „tema…”): tema deschide lista; altfel conduc ideile cererii.
  const asked = wanted.map(([title, hook, format]) => ({ title: fill(title), hook: fill(hook), format }));
  const rows: Idea[] = [
    ...(marked ? [...themed.slice(0, 8), ...asked] : [...asked, ...themed.slice(0, 6)]),
    ...[...mix(rest, seed + 1), ...mix(GENERAL.slice(0, -1), seed + 2), GENERAL[GENERAL.length - 1]].map(([title, hook, format]) => ({ title: fill(title), hook: fill(hook), format })),
  ];
  const seen = new Set<string>();
  const list = rows.filter((r) => (seen.has(r.title) ? false : (seen.add(r.title), true)));
  const last = list.find((r) => r.title === "Gala începe aici");
  return [...list.filter((r) => r !== last).slice(0, last ? 23 : 24), ...(last ? [last] : [])];
}

/** Ideile construite în jurul unei teme („prietenia la munte”): tema în titluri și în cârlig. */
function themeIdeas(theme: string, brand: string, prize: string): Idea[] {
  const words = theme.split(/\s+/);
  // Titlul ține cel mult 4 cuvinte și nu se termină într-un cuvânt de legătură („drumul spre mare cu” → „drumul spre mare”).
  const short = words.slice(0, 4);
  while (short.length > 1 && JOIN.has(fold(short[short.length - 1]))) short.pop();
  const t = words.length > 4 ? short.join(" ") : theme;
  const T = t.charAt(0).toUpperCase() + t.slice(1);
  return [
    { title: `${T} în 15 secunde`, hook: `Artiștii încep un refren despre ${theme}, fanii îl termină pe platforme.`, format: "Refren deschis · TikTok" },
    { title: `Duelul: ${t}`, hook: `O săptămână de duel pe tema „${theme}”; câștigă engagement-ul real și ${prize}.`, format: "Duel · 7 zile" },
    { title: `${T}, varianta fanilor`, hook: `Fiecare artist dă tonul pentru ${theme}, fanii continuă cu varianta lor.`, format: "Co-creație" },
    { title: `Refren: ${t}`, hook: `Un refren scurt despre ${theme}, terminat de public în ultimele 3 secunde.`, format: "Refren deschis" },
    { title: `${T} live`, hook: `Sesiuni live scurte, cu artiștii, despre ${theme}.`, format: "Live" },
    { title: `Harta: ${t}`, hook: `Fiecare continuare despre ${theme} aprinde un oraș pe hartă.`, format: "Hartă live" },
    { title: `${T} × ${brand}`, hook: `O serie scurtă în care ${brand} și artiștii duc „${theme}” mai departe.`, format: "Serie · Reels" },
    { title: `Countdown: ${t}`, hook: `Un refren pe zi despre ${theme}, până la lansare.`, format: "Serie" },
    { title: "Duet cu fanii", hook: `Cel mai bun duet pe tema „${theme}” primește ${prize}.`, format: "Duet · Reels" },
    { title: "Ultimele 3 secunde", hook: `Artistul cântă despre ${theme}, publicul termină refrenul.`, format: "Reacție" },
    { title: "Remixul fanilor", hook: `Fanii trimit ritmul pentru ${theme}, artiștii fac remixul.`, format: "Remix" },
    { title: "Prima strofă", hook: `Fanii aleg prima strofă a piesei despre ${theme}.`, format: "Co-creație" },
    { title: "Echipele de fani", hook: `Fiecare artist își face echipa pe tema „${theme}”.`, format: "Echipe" },
    { title: "Varianta acustică", hook: `Refrenul despre ${theme}, filmat acustic.`, format: "Acustic · Shorts" },
    { title: "Dansul campaniei", hook: `Un pas de dans pentru ${theme}, o mie de variante.`, format: "Challenge" },
    { title: "Sunetul campaniei", hook: `Sunetul despre ${theme}, folosit de cei mai mulți creatori.`, format: "Sound" },
    { title: "Backstage în 5 story-uri", hook: `O zi cu artiștii și ${brand}, pe tema „${theme}”.`, format: "Stories" },
    { title: "Refrenul în 3 limbi", hook: `Fanii din alte țări continuă în limba lor, pe tema „${theme}”.`, format: "Internațional" },
    { title: "Fanii aleg câștigătorul", hook: `Engagement-ul decide cine primește ${prize}.`, format: "Vot" },
    { title: "Noul nume al sezonului", hook: `Artistul nou al sezonului pe „${theme}”, ales de engagement.`, format: "Titlu" },
    { title: "Playlistul campaniei", hook: `Cele mai bune piese despre ${theme} intră în playlistul ${brand}.`, format: "Playlist" },
    { title: "Soundcheck live", hook: `Repetiția dinaintea lansării, live, cu tema „${theme}”.`, format: "Live" },
    { title: "Fanii în clip", hook: `Cele mai bune continuări despre ${theme} intră în clipul final.`, format: "Recompensă" },
    { title: "Gala începe aici", hook: "Punctele din campanie duc spre Gala FAIMA.", format: "Sezon" },
  ];
}

/** Ideile pentru un brief nou: AI live (24 de idei, JSON), altfel reguli pe cuvintele brief-ului. */
export async function ideasFromBrief(brief: string, brand: string, artists: string[], opts: { prize?: string; exclude?: string[]; fallback?: Idea[] } = {}): Promise<BriefIdeas> {
  const prompt = `Ești FAIMA, platforma în care brandurile lansează provocări pentru artiștii Global Records, iar fanii continuă pe TikTok, Instagram și YouTube.
Brandul ${brand} a scris brief-ul: „${brief}”. Artiștii propuși: ${artists.join(", ")}.
Propune 24 de idei de campanie, în română, legate STRICT de brief: titlu scurt (max 5 cuvinte), cârlig (max 14 cuvinte), format (ex. „Duel · 7 zile”, „Refren deschis · TikTok”).
Fără bani, fără citate puse în gura artiștilor, fără promisiuni de rezultate.
Răspunde DOAR cu JSON: {"ideas":[{"title":"...","hook":"...","format":"..."}]}`;
  const timeout = new Promise<null>((ok) => setTimeout(() => ok(null), 8000));
  const text = await Promise.race([gemini(prompt, { temperature: 0.8, json: true }).catch(() => null), timeout]);
  if (text) {
    try {
      const j = JSON.parse(text) as { ideas?: Idea[] };
      const list = (j.ideas ?? [])
        .filter((i) => i && i.title && i.hook)
        .map((i) => ({ title: String(i.title).slice(0, 40), hook: String(i.hook).slice(0, 120), format: String(i.format ?? "Duel · 7 zile").slice(0, 30) }));
      if (list.length >= 12) return { list: list.slice(0, 24), source: "AI live" };
    } catch {
      /* cade pe reguli */
    }
  }
  const rules = ruleIdeas(brief, brand, { prize: opts.prize, exclude: [...artists, ...(opts.exclude ?? [])] });
  if (rules) return { list: rules, source: "din brief · reguli" };
  // Brief fără nimic cu sens („vară” e ok; „ceva bun” nu): lista pregătită a brandului, spus sincer.
  return { list: opts.fallback ?? [], source: "lista brandului · brief prea scurt" };
}
