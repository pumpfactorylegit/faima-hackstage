#!/usr/bin/env bash
# Verifică toate scenariile demo-ului pe serverul pornit. Folosire: bash scripts/check.sh [port]
# Rulează-l înainte de fiecare repetiție. La final resetează demo-ul.
B="http://localhost:${1:-3000}"; J='Content-Type: application/json'; ok=0; fail=0
post() { curl -s -X POST -H "$J" -d "${2:-{\}}" "$B$1"; }
check() { if [ "$2" = "$3" ]; then echo "  ✓ $1"; ok=$((ok+1)); else echo "  ✗ $1 (așteptat: $3, primit: $2)"; fail=$((fail+1)); fi; }
val() { python3 -c "import json,sys;d=json.load(sys.stdin);d=d.get('launch',d);print($1)"; }
accept_all() { post /api/launches/nova-1/invite >/dev/null; for t in mara vlad lia elia; do post /api/launches/nova-1/respond "{\"talentId\":\"$t\",\"answer\":\"accept\"}" >/dev/null; done; }
echo "FAIMA: verificarea demo-ului pe $B"
post /api/reset >/dev/null
check "starea de pornire: 50.000 €" "$(curl -s $B/api/state | python3 -c "import json,sys;print(json.load(sys.stdin)['launches'][0]['total'])")" "50000"
check "reclamă plătită, varianta A: 52.000 €, blocat" "$(post /api/launches/nova-1/team '{"usage":"paid","track":"A"}' | val "f\"{d['total']}-{d['withinCap']}\"")" "52000-False"
check "varianta B: 50.000 €, în plafon" "$(post /api/launches/nova-1/team '{"usage":"paid","track":"B"}' | val "f\"{d['total']}-{d['withinCap']}\"")" "50000-True"
check "talent scos (Elia): vine Marco, 51.000 €" "$(post /api/launches/nova-1/team '{"usage":"organic","track":"A","exclude":["elia"]}' | val "f\"{d['team'][3]['talentId']}-{d['total']}\"")" "marco-51000"
check "ambii parteneri scoși: lipsește partenerul" "$(post /api/launches/nova-1/team '{"exclude":["elia","marco"]}' | val "d['team'][3]['talentId']")" "None"
check "„Echipa inițială” o aduce înapoi pe Elia, în plafon" "$(post /api/launches/nova-1/team '{"exclude":[]}' | val "f\"{d['team'][3]['talentId']}-{d['total']}\"")" "elia-50000"
post /api/reset >/dev/null
accept_all
for w in brand manager_ro partener_it titular_drepturi; do post /api/launches/nova-1/approve "{\"who\":\"$w\"}" >/dev/null; done
check "toate aprobările: oferta confirmată" "$(curl -s $B/api/state | python3 -c "import json,sys;print(json.load(sys.stdin)['launches'][0]['status'])")" "confirmata"
check "schimbare după aprobare: versiune nouă, aprobări golite" "$(post /api/launches/nova-1/team '{"track":"B"}' | val "f\"{d['status']}-{list(d['approvals'].values()).count(None)}\"")" "negociere-4"
check "pitch de pe telefon" "$(post /api/launches/nova-1/pitches '{"talentId":"mara","idea":"test"}' | val "len(d['pitches'])")" "1"
check "link greșit: respins" "$(post /api/launches/nova-1/contributions '{"fanName":"t","url":"http://exemplu.ro","direction":"RO_IT","continuesTalentId":"mara"}' | val "d['contributions'][-1]['status']")" "respins"
post /api/demo/boost '{"launchId":"nova-1","direction":"RO_IT","count":10}' >/dev/null
check "releu: o singură bară plină nu deblochează" "$(curl -s $B/api/state | python3 -c "import json,sys;print(json.load(sys.stdin)['launches'][0]['relay']['unlocked'])")" "False"
check "releu: ambele bare deblochează finalul" "$(post /api/demo/boost '{"launchId":"nova-1","direction":"IT_RO","count":10}' | val "d['relay']['unlocked']")" "True"
check "Bursa: Radarul propune continuarea" "$(post /api/launches/nova-1/finish | val "d['state']")" "propunere"
check "Radarul are date reale" "$(curl -s $B/api/state | python3 -c "import json,sys;r=json.load(sys.stdin)['radar'];print(bool(r and r['entries']))")" "True"
check "sezonul: ziua din 365" "$(curl -s $B/api/state | python3 -c "import json,sys;print(json.load(sys.stdin)['season']['total'])")" "365"
bv() { python3 -c "import json,sys;b=json.load(sys.stdin).get('brief') or {};print(f\"{b.get('lang')}-{b.get('source') in ('ai','exemplu pregătit')}\")"; }
check "brief AI: Elia îl primește în italiană" "$(post /api/launches/nova-1/brief '{"talentId":"elia"}' | bv)" "it-True"
check "brief AI: Mara îl primește în română" "$(post /api/launches/nova-1/brief '{"talentId":"mara"}' | bv)" "ro-True"
post /api/reset >/dev/null
check "telefonul fanului: /fan și /fan/intra răspund" "$(curl -s -o /dev/null -w '%{http_code}' $B/fan)-$(curl -s -o /dev/null -w '%{http_code}' $B/fan/intra)" "200-200"
check "fanul din Italia continuă materialul român: bara RO→IT" "$(post /api/launches/nova-1/contributions '{"fanName":"fan-it-check","url":"https://www.tiktok.com/@faima.demo/video/1","direction":"RO_IT","continuesTalentId":"mara"}' | val "d['relay']['counts']['RO_IT']")" "1"
check "același cont a doua oară: respins, bara nu crește" "$(post /api/launches/nova-1/contributions '{"fanName":"fan-it-check","url":"https://www.tiktok.com/@faima.demo/video/2","direction":"RO_IT","continuesTalentId":"mara"}' | val "f\"{d['contributions'][-1]['status']}-{d['relay']['counts']['RO_IT']}\"")" "respins-1"
check "arbitrul: descriere goală respinsă, bara nu crește" "$(post /api/launches/nova-1/contributions '{"fanName":"fan-ro-check","url":"https://youtu.be/x","direction":"IT_RO","continuesTalentId":"elia","note":"ok","lang":"ro"}' | val "f\"{d['contributions'][-1]['status']}-{d['relay']['counts']['IT_RO']}\"")" "respins-0"
check "arbitrul: continuare pe temă acceptată" "$(post /api/launches/nova-1/contributions '{"fanName":"fan-ro-check2","url":"https://youtu.be/y","direction":"IT_RO","continuesTalentId":"elia","note":"Am luat sunetul din Milano si l-am mixat cu un tramvai din Bucuresti","lang":"ro"}' | val "d['contributions'][-1]['status']")" "acceptat"
check "raportul: cifre etichetate, Radarul observat" "$(curl -s $B/api/launches/nova-1/report | python3 -c "import json,sys;r=json.load(sys.stdin);ms=r['relay']+r['quality']+r['budget']+r['radar'];print(all(m['provenance'] in ('observat','estimat','simulat','exemplu') for m in ms) and any(m['provenance']=='observat' for m in r['radar']))")" "True"
check "Radarul: insight pe date reale (observat)" "$(curl -s $B/api/radar/insight | python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('provenance')=='observat' and len(d.get('text',''))>30)")" "True"
check "fluxul live: evenimentele lansării" "$(curl -s $B/api/feed | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['provenance']=='simulat' and len(d['items'])>0)")" "True"
check "idee de pitch AI pentru Elia, în italiană" "$(post /api/launches/nova-1/pitch-idea '{"talentId":"elia"}' | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['lang'], len(d['text'])>20)")" "it True"
post /api/demo/ai '{"mode":"off"}' >/dev/null
check "AI oprit: arbitrul trece instant pe reguli" "$(post /api/launches/nova-1/contributions '{"fanName":"fan-ro-off","url":"https://youtu.be/o","direction":"IT_RO","continuesTalentId":"elia","note":"Am dansat pe refrenul Eliei in metrou","lang":"ro"}' | val "d['contributions'][-1]['judge']['source']")" "reguli"
post /api/demo/ai '{"mode":"auto"}' >/dev/null
check "starea demo-ului: /api/health" "$(curl -s $B/api/health | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['ok'] and d['ai']['mode']=='auto')")" "True"
post /api/reset >/dev/null
post /api/demo/boost '{"launchId":"nova-1","direction":"RO_IT","count":2}' >/dev/null
check "după o repornire, contribuțiile rămân" "$(post /api/demo/reload | python3 -c "import json,sys;print(json.load(sys.stdin)['launches'][0]['relay']['counts']['RO_IT'])")" "2"
post /api/offers/cerere-1 >/dev/null
check "Bursa: etapa 1 pornește în România, fără partener local obligatoriu" "$(curl -s $B/api/state | python3 -c "import json,sys;o=[x for x in json.load(sys.stdin)['offers'] if x['id']=='cerere-1'][0];print(o['hypothesis'].startswith('Etapa 1: România'))")" "True"
post /api/club '{"kind":"talent","name":"Lucia","country":"ES","role":"youtuber","offer":"Vlog-uri despre mâncare în Madrid"}' >/dev/null
check "Bursa: cererea e pentru România, fără parteneri străini (internaționalul doar în video)" "$(curl -s $B/api/state | python3 -c "import json,sys;o=[x for x in json.load(sys.stdin)['offers'] if x['id']=='cerere-1'][0];print(any('din Club' in t for t in o['team']), 'Spania' in o['hypothesis'])")" "False False"
post /api/offers/cerere-1 >/dev/null
check "Bursa → sezon: oferta confirmată devine ziua de mâine" "$(curl -s $B/api/state | python3 -c "import json,sys;s=json.load(sys.stdin)['season'];u=s['upcoming'][0];print(u['day']==s['day']+1 and u['note']=='confirmată în Bursă')")" "True"
check "ecranul Ce e FAIMA (/despre) răspunde" "$(curl -s -o /dev/null -w '%{http_code}' $B/despre)" "200"
check "Ușa: un talent din Spania intră, locul lui e în Bursă" "$(post /api/club '{"kind":"talent","name":"Lucia","country":"ES","role":"youtuber","offer":"Vlog-uri despre mâncare în Madrid"}' | python3 -c "import json,sys;print(json.load(sys.stdin)['member']['fits'].startswith('Bursa'))")" "True"
check "Ușa: un brand intră → cerere nouă în Bursă" "$(post /api/club '{"kind":"brand","name":"Sola","country":"ES","role":"ochelari","offer":"O lansare de vară cu creatori din ambele țări"}' >/dev/null; curl -s $B/api/state | python3 -c "import json,sys;print(any(o['id'].startswith('cerere-club') and o['state']=='cerere' for o in json.load(sys.stdin)['offers']))")" "True"
check "Ușa: profil cu pariuri respins" "$(curl -s -o /dev/null -w '%{http_code}' -X POST -H "$J" -d '{"kind":"talent","name":"x","country":"RO","role":"artist","offer":"pariuri sportive"}' $B/api/club)" "400"
check "pagina /club răspunde" "$(curl -s -o /dev/null -w '%{http_code}' $B/club)" "200"
check "Radarul: seria reală pe citiri pentru curbe" "$(curl -s $B/api/state | python3 -c "import json,sys;r=json.load(sys.stdin)['radar'];print(all(len(e.get('series',[]))>=2 for e in r['entries']))")" "True"
check "aplicația unică /app răspunde" "$(curl -s -o /dev/null -w '%{http_code}' $B/app)" "200"
post /api/reset >/dev/null
post /api/club '{"kind":"brand","name":"Sola","country":"ES","role":"ochelari","offer":"O lansare de vară cu creatori din ambele țări"}' >/dev/null
post /api/offers/cerere-club-2 >/dev/null; post /api/offers/cerere-club-2 >/dev/null
check "ziua următoare: oferta confirmată pornește în etapa 1, în România" "$(post /api/demo/next-day | python3 -c "import json,sys;d=json.load(sys.stdin);l=d['launch'];print(d['day'], l['stage'], l['markets'], l['status'])")" "2 1 ['RO'] activa"
check "ziua următoare: azi e lansarea nouă, Nova e încheiată" "$(curl -s $B/api/state | python3 -c "import json,sys;s=json.load(sys.stdin);print(s['season']['today']['note'], '|', s['launches'][0]['status'])")" "lansarea zilei, etapa 1 | incheiata"
post /api/reset >/dev/null
post /api/launches/nova-1/invite >/dev/null
for t in mara vlad lia; do post /api/launches/nova-1/respond "{\"talentId\":\"$t\",\"answer\":\"accept\"}" >/dev/null; done
check "talentul alege: Elia refuză → Marco primește oferta" "$(post /api/launches/nova-1/respond '{"talentId":"elia","answer":"refuz"}' | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['replacedBy'], d['invites']['marco']['status'], d['teamAccepted'])")" "marco trimisa False"
check "talentul alege: Marco acceptă → toată echipa a acceptat" "$(post /api/launches/nova-1/respond '{"talentId":"marco","answer":"accept"}' | python3 -c "import json,sys;print(json.load(sys.stdin)['teamAccepted'])")" "True"
check "jurnalul: refuz, înlocuire, echipa a acceptat, în ordine" "$(curl -s "$B/api/events?since=0" | python3 -c "import json,sys;k=[e['kind'] for e in json.load(sys.stdin)['events']];i=k.index('oferta_refuzata');print(k[i:i+2]==['oferta_refuzata','talent_inlocuit'] and 'echipa_a_acceptat' in k and k[0]=='reset')")" "True"
check "jurnalul: since întoarce doar ce e nou" "$(curl -s "$B/api/events?since=999999" | python3 -c "import json,sys;print(len(json.load(sys.stdin)['events']))")" "0"
post /api/reset >/dev/null
check "memoria: pornește cu istoricul simulat (3 lansări)" "$(curl -s $B/api/memory | python3 -c "import json,sys;d=json.load(sys.stdin);print(len(d['records']), d['duos'][0]['names'])")" "3 Sonia și Tudor"
check "memoria alege echipa din Bursă (perechea care a mers)" "$(post /api/offers/cerere-1 | python3 -c "import json,sys;o=json.load(sys.stdin);print(o['team'][:2], 'memoria FAIMA' in o['hypothesis'])")" "['Sonia (artist, RO)', 'Tudor (streamer, RO)'] True"
post /api/launches/nova-1/contributions '{"fanName":"fan-ro-ck","url":"https://youtu.be/q","direction":"IT_RO","continuesTalentId":"elia","note":"Am mixat sunetul Eliei cu un tramvai din Bucuresti","lang":"ro"}' >/dev/null
post /api/demo/boost '{"launchId":"nova-1","direction":"RO_IT","count":10}' >/dev/null
check "montajul final: la deblocare, fanul real intră primul" "$(post /api/demo/boost '{"launchId":"nova-1","direction":"IT_RO","count":10}' | python3 -c "import json,sys;d=json.load(sys.stdin);ids=d['montage']['contributionIds'];print(len(ids)<=6, [c['fanName'] for c in d['contributions'] if c['id']==ids[0]][0])")" "True fan-ro-ck"
check "fanul: a construit finalul și e în montaj (de ce revine)" "$(curl -s "$B/api/fans?name=fan-ro-ck" | python3 -c "import json,sys;d=json.load(sys.stdin);f=d['fan'];print(f['finalsBuilt'], len(f['inMontage']), len(d['why']))")" "1 1 4"
post /api/launches/nova-1/finish >/dev/null
check "memoria: lansarea încheiată intră în memorie" "$(curl -s $B/api/memory | python3 -c "import json,sys;print(json.load(sys.stdin)['records'][-1]['launchId'])")" "nova-1"
post /api/reset >/dev/null
check "banii: Nova ca în Master (50.000 €: 24.000 talente, 6.000 comunități, 1.000 taxa FAIMA, 2%)" "$(curl -s $B/api/money | python3 -c "import json,sys;m=json.load(sys.stdin)['launches'][0];print(m['total'], m['toTalents'], m['toCommunities'], m['faimaFee'], m['administered'])")" "50000 24000 6000 1000 49000"
accept_all
for w in brand manager_ro partener_it titular_drepturi; do post /api/launches/nova-1/approve "{\"who\":\"$w\"}" >/dev/null; done
check "banii: după confirmare, venitul FAIMA e brut, fanii plătesc 0" "$(curl -s $B/api/money | python3 -c "import json,sys;t=json.load(sys.stdin)['totals'];print(t['confirmedLaunches'], t['faimaGross'], t['fansPaid'])")" "1 1000 0"
post /api/launches/nova-1/finish >/dev/null
post /api/offers/oferta-2 >/dev/null
check "Radarul propune lansarea următoare în România; brandul revine → abonament la Club" "$(curl -s $B/api/money | python3 -c "import json,sys;print([r['brand'] for r in json.load(sys.stdin)['returningBrands']])") $(curl -s $B/api/state | python3 -c "import json,sys;o=[x for x in json.load(sys.stdin)['offers'] if x['id']=='oferta-2'][0];print('în România' in o['title'])")" "['Nova'] True"
check "banii în raport: taxa FAIMA ca venit brut" "$(curl -s $B/api/launches/nova-1/report | python3 -c "import json,sys;print([m['value'] for m in json.load(sys.stdin)['money'] if m['key']=='faima_fee'])")" "[1000]"
post /api/reset >/dev/null
post /api/launches/nova-1/invite >/dev/null
post /api/launches/nova-1/respond '{"talentId":"vlad","answer":"refuz"}' >/dev/null
for t in mara lia elia tudor; do post /api/launches/nova-1/respond "{\"talentId\":\"$t\",\"answer\":\"accept\"}" >/dev/null; done
check "oferta: acceptul după refuzul altcuiva trece pe versiunea nouă (raportat de B)" "$(curl -s $B/api/state | python3 -c "import json,sys;l=json.load(sys.stdin)['launches'][0];ids=[s['talentId'] for s in l['team']];print(all(l['invites'][i]['status']=='acceptata' and l['invites'][i]['version']==l['version'] for i in ids), l['total'])")" "True 50000"
post /api/reset >/dev/null
post /api/launches/nova-1/invite >/dev/null
for w in brand manager_ro partener_it titular_drepturi; do post /api/launches/nova-1/approve "{\"who\":\"$w\"}" >/dev/null; done
check "Astra 1: campania așteaptă acceptul artiștilor" "$(curl -s $B/api/state | python3 -c "import json,sys;l=json.load(sys.stdin)['launches'][0];print(l['status'], any('Așteaptă acceptul' in b for b in l['blockers']))")" "propunere True"
post /api/launches/nova-1/respond '{"talentId":"vlad","answer":"refuz"}' >/dev/null
check "Astra 2: cine a refuzat nu revine la o schimbare de condiții" "$(post /api/launches/nova-1/team '{"exclude":[],"usage":"paid","track":"B"}' | python3 -c "import json,sys;print('vlad' in [s['talentId'] for s in json.load(sys.stdin)['launch']['team']])")" "False"
check "Astra 4: aprobarea unei versiuni vechi e refuzată (409)" "$(curl -s -o /dev/null -w '%{http_code}' -X POST -H "$J" -d '{"who":"brand","version":1}' $B/api/launches/nova-1/approve)" "409"
post /api/offers/cerere-1 >/dev/null
check "Astra 3: confirmarea din Bursă păstrează echipa văzută" "$(T1=$(curl -s $B/api/state | python3 -c "import json,sys;print([o['team'] for o in json.load(sys.stdin)['offers'] if o['id']=='cerere-1'][0])"); T2=$(post /api/offers/cerere-1 | python3 -c "import json,sys;print(json.load(sys.stdin)['team'])"); [ "$T1" = "$T2" ] && echo same || echo diferit)" "same"
check "demo-ul ghidat /poveste, /ui-kit, /app/label, /app/fan răspund" "$(for r in /poveste /ui-kit /app/label /app/fan; do curl -s -o /dev/null -w '%{http_code} ' $B$r; done)" "200 200 200 200 "
post /api/reset >/dev/null
for w in brand manager_ro partener_it titular_drepturi; do post /api/launches/nova-1/approve "{\"who\":\"$w\"}" >/dev/null; done
check "Astra (16:50) 1: fără ofertă trimisă artiștilor, campania nu se confirmă" "$(curl -s $B/api/state | python3 -c "import json,sys;l=json.load(sys.stdin)['launches'][0];print(l['status'], any('n-a plecat' in b for b in l['blockers']))")" "propunere True"
check "Astra (16:50) 2: aprobările înainte, ultimul accept confirmă campania" "$(accept_all; curl -s $B/api/state | python3 -c "import json,sys;print(json.load(sys.stdin)['launches'][0]['status'])")" "confirmata"
post /api/reset >/dev/null
post /api/launches/nova-1/finish >/dev/null
check "Astra (16:50) 3: încheierea unei campanii neconfirmate nu adaugă venit FAIMA" "$(curl -s $B/api/money | python3 -c "import json,sys;print(json.load(sys.stdin)['totals']['faimaGross'])")" "0"
check "aplicația unită: /app, /app/brand, /app/artist, /app/label, /app/fan" "$(for r in /app /app/brand /app/artist /app/label /app/fan; do curl -s -o /dev/null -w '%{http_code} ' $B$r; done)" "200 200 200 200 200 "
check "Radarul: artiștii Global au imaginea oficială (YouTube)" "$(curl -s $B/api/state | python3 -c "import json,sys;r=json.load(sys.stdin)['radar'];print(all(e.get('thumbnail','').startswith('https://i.ytimg.com/vi/') for e in r['entries']))")" "True"
post /api/reset >/dev/null
post /api/launches/nova-1/invite >/dev/null
for t in mara lia elia; do post /api/launches/nova-1/respond "{\"talentId\":\"$t\",\"answer\":\"accept\"}" >/dev/null; done
check "Astra (17:08): după refuzul lui Vlad, textul spune 3 din 4 și pe cine așteptăm" "$(post /api/launches/nova-1/respond '{"talentId":"vlad","answer":"refuz"}' | python3 -c "import json,sys;b=[x for x in json.load(sys.stdin)['blockers'] if 'Așteaptă' in x];print(b[0] if b else '')")" "Așteaptă acceptul artiștilor: 3 din 4 au acceptat. Așteptăm răspunsul lui Tudor."
check "Astra (17:08): răspunsul pe o versiune veche e refuzat (409)" "$(curl -s -o /dev/null -w '%{http_code}' -X POST -H "$J" -d '{"talentId":"tudor","answer":"accept","version":1}' $B/api/launches/nova-1/respond)" "409"
post /api/demo/script '{"reset":true}' >/dev/null
check "duelul: 4 artiști, clasament după ritmul observat, câștigătorul semnează" "$(curl -s $B/api/demo/script | python3 -c "import json,sys;d=json.load(sys.stdin)['duel'];print(len(d['rows']), d['rows'][0]['name']==d['winner'], d['labels']['viewsPerHour'])")" "4 True observat"
check "motorul demo-ului: 16 pași cu text, „de ce FAIMA” și pozele oficiale ale artiștilor" "$(curl -s $B/api/demo/script | python3 -c "import json,sys;d=json.load(sys.stdin);print(len(d['steps']), all(s.get('caption') and s.get('why') for s in d['steps']), all(c.get('thumbnail') for c in d['cast'].values()))")" "16 True True"
check "motorul demo-ului: până la capăt → confirmată, 50.000 €, echipa întreagă, banii intră" "$(post /api/demo/script '{"to":12}' >/dev/null; curl -s $B/api/state | python3 -c "import json,sys;l=json.load(sys.stdin)['launches'][0];print(l['confirmedVersion']==l['version'] or l['status']=='incheiata', l['total'], [s['talentId'] for s in l['team']]==['mara','vlad','lia','elia'])") $(curl -s $B/api/money | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['totals']['faimaGross'], [r['brand'] for r in d['returningBrands']])")" "True 50000 True 1000 ['Nova']"
# ---------------- BETA (motorul real pe telefoane; docs/BETA-API.md) ----------------
bp() { curl -s -X POST "$B/api/beta/$1" -H "$J" -d "${2:-{\}}"; }
bq() { python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('error') and 'EROARE' or eval(sys.argv[1]))" "$1"; }
bp reset >/dev/null
check "beta: campania nu se creează înainte ca brandul să intre" "$(bp campaign '{"ideaTitle":"x","budget":50000}' | python3 -c "import json,sys;print('error' in json.load(sys.stdin))")" "True"
bp brand/join >/dev/null
check "beta: 24 de idei pentru brand" "$(bp brand/ideas '{"brief":"vara"}' | bq "len(d['ideas']['list'])")" "24"
bp campaign '{"ideaTitle":"Vara în 15 secunde","budget":50000}' >/dev/null
check "beta: plătit cu A = 52.000 €, peste buget" "$(bp campaign/terms '{"usage":"paid","track":"A"}' | bq "(d['campaign']['total'], d['campaign']['overBudget'])")" "(52000, True)"
check "beta: nu se trimite peste buget" "$(bp campaign/send | python3 -c "import json,sys;print('error' in json.load(sys.stdin))")" "True"
check "beta: plătit cu B = 50.000 €" "$(bp campaign/terms '{"usage":"paid","track":"B"}' | bq "(d['campaign']['total'], d['campaign']['overBudget'])")" "(50000, False)"
bp campaign/send >/dev/null
for a in mara vlad lia elia; do bp artist/accept "{\"artistId\":\"$a\"}" >/dev/null; done
check "beta: duelul nu pornește fără aprobări" "$(bp duel/start | python3 -c "import json,sys;print('error' in json.load(sys.stdin))")" "True"
check "beta: aprobarea pe o versiune veche e refuzată" "$(bp campaign/approve '{"role":"brand","version":1}' | python3 -c "import json,sys;print('versiunea' in json.load(sys.stdin).get('error',''))")" "True"
for r in brand manager partener titular; do bp campaign/approve "{\"role\":\"$r\"}" >/dev/null; done
check "beta: 4 accepturi + 4 aprobări = confirmată" "$(curl -s $B/api/beta/state | bq "d['campaign']['status']")" "confirmata"
bp duel/start '{"seconds":30}' >/dev/null
for i in 1 2 3 4 5 6; do bp fan "{\"artistId\":\"lia\",\"text\":\"refrenul fanului $i\",\"device\":\"chk$i\"}" >/dev/null; done
check "beta: duelul urmează cursa demo-ului câștigător (AMI conduce la început)" "$(curl -s $B/api/beta/state | bq "d['duel']['rows'][0]['id']")" "elia"
check "beta: engagement-ul vine de pe platforme (TikTok, Instagram, YouTube)" "$(curl -s $B/api/beta/state | bq "sorted(d['duel']['rows'][0]['platforms'].keys())")" "['instagram', 'tiktok', 'youtube']"
check "beta: filtrul blochează cuvintele nepotrivite pe proiector" "$(bp fan '{"artistId":"elia","text":"Fuuuck asta","device":"chkbad"}' | python3 -c "import json,sys;print('filtrul' in json.load(sys.stdin).get('error',''))")" "True"
check "beta: filtrul lasă cuvintele normale (sugestie)" "$(bp fan '{"artistId":"elia","text":"am o sugestie de refren","device":"chkok"}' | python3 -c "import json,sys;print('error' not in json.load(sys.stdin))")" "True"
check "beta: operatorul ascunde o continuare (nu mai contează)" "$(AT=$(curl -s $B/api/beta/state | python3 -c "import json,sys;print(json.load(sys.stdin)['duel']['feed'][0]['at'])"); bp fan/hide "{\"at\":\"$AT\"}" | bq "d['duel']['fans']")" "6"
check "beta: starea se salvează pe disc (rezistă la restart)" "$([ -s .faima-beta.json ] && echo da)" "da"
check "beta: la final Alex Velea câștigă cursa și ia contractul următor" "$(bp duel/finish | bq "(d['phase'], d['duel']['winner']['id'], [a['season']['contractsWon'] for a in d['artists'] if a['id']=='mara'][0])")" "('incheiat', 'mara', 2)"
check "beta: 95% creatori, 2% FAIMA, 3% producție" "$(curl -s $B/api/beta/state | bq "(d['money']['toTalents'], d['money']['faimaGross'], d['money']['production'], d['money']['toCommunities'], d['money']['prize'], d['money']['fansPaid'])")" "(47500, 1000, 1500, 0, 0, 0)"
check "beta: câștigătorul semnează, banii revin (+1.000 € brut, exemplu)" "$(bp campaign/next | bq "(len(d['orders']), d['money']['platform']['faimaGross'])")" "(1, 2000)"
check "beta: Beach, Please! intră pe aceeași platformă (al doilea brand, sezonul rămâne)" "$(bp brand/join '{"brandId":"beach-please"}' | bq "(d['brand']['name'], d['phase'], len(d['brands']))")" "('Beach, Please!', 'idei', 8)"
check "beta: Beach, Please! propune spotul pe scenă pentru 4 artiști în creștere, buget 20.000 €" "$(bp brand/ideas '{"brief":""}' >/dev/null; bp campaign '{"ideaTitle":"Spotul de pe scenă"}' | bq "(d['campaign']['idea']['title'], d['campaign']['budget'], len(d['artists']), any(a['id'] in ('mara','vlad','lia','elia') for a in d['artists']))")" "('Spotul de pe scenă', 20000, 4, False)"
check "beta: prețul proporțional (plătit cu A = +4%: 20.800 €, peste buget)" "$(bp campaign/terms '{"usage":"paid","track":"A"}' | bq "(d['campaign']['total'], d['campaign']['overBudget'], d['money']['faimaGross'])")" "(20800, True, 400)"
check "beta: 95% creatori, 2% FAIMA, 3% producție" "$(curl -s $B/api/beta/state | bq "(d['money']['toTalents'], d['money']['faimaGross'], d['money']['production'], d['money']['toCommunities'], d['money']['prize'], d['money']['fansPaid'])")" "(19000, 400, 600, 0, 0, 0)"
check "beta: un brand nou se înscrie și primește automat aplicația" "$(bp brand/create '{"name":"Brand Test"}' | bq "(d['brand']['name'], d['brand']['joined'], len(d['brand']['app']['ideas'])>=10)")" "('Brand Test', True, True)"
check "beta: wish-list-ul brandului alege artiștii campaniei" "$(bp brand/wishlist '{"artistIds":["mara","elia","inna"]}' >/dev/null; bp campaign '{}' | bq "[a['id'] for a in d['artists']]")" "['mara', 'elia', 'inna']"
check "beta: jurnalul de activitate și rosterul complet pentru Global Records" "$(curl -s $B/api/beta/state | bq "(len(d['activity'])>=10, len(d['radar']['roster'])>=10)")" "(True, True)"
check "beta: Gala și epilogul ca în demo (trofee, lider, banii zilnici)" "$(curl -s $B/api/beta/state | bq "(len(d['gala']['trophies']), bool(d['gala']['leader']), sorted(d['epilogue'].keys()))")" "(5, True, ['money', 'next', 'season'])"
check "beta: QR-ul pentru fani" "$(curl -s "$B/api/beta/qr?for=fan" | head -c 4)" "<svg"
bp reset >/dev/null
check "beta: planul B duce fluxul direct la duel" "$(bp auto '{"to":"duel"}' | bq "(d['phase'], d['campaign']['status'], d['duel']['status'])")" "('duel', 'confirmata', 'live')"
check "beta: fanii simulați sunt numărați separat de cei reali" "$(bp fan/simulate '{"count":10}' | bq "(d['duel']['fans'], d['duel']['simulatedFans'], d['duel']['feed'][0]['source'])")" "(0, 10, 'simulat')"
check "beta: proiecția banilor (exemplu): 52 de campanii = 52.000 € brut FAIMA" "$(curl -s $B/api/beta/state | bq "(d['projection']['campaigns'], d['projection']['faimaGrossYear'], d['projection']['fansPaid'])")" "(52, 52000, 0)"
bp reset >/dev/null
check "beta: peste buget, FAIMA propune 3 soluții (B, bugetul +2.000 €, organic)" "$(bp brand/join '{}' >/dev/null; bp campaign '{}' >/dev/null; bp campaign/terms '{"usage":"paid","track":"A"}' | bq "[x['id'] for x in d['campaign']['solutions']]")" "['track-b', 'raise', 'organic']"
check "beta: soluția „mărește bugetul” păstrează A și plătit, campania pleacă" "$(bp campaign/solve '{"id":"raise"}' >/dev/null; bp campaign/send | bq "(d['campaign']['usage'], d['campaign']['track'], d['campaign']['total'], d['campaign']['budget'], d['phase'])")" "('paid', 'A', 52000, 52000, 'oferta')"
bp reset >/dev/null
check "beta: brief scris de juriu → idei din textul lui, nu lista presetată" "$(bp brand/join '{}' >/dev/null; bp brand/ideas '{"brief":"Vrem o campanie despre prietenie și vacanța de iarnă la munte"}' | bq "(d['ideas']['custom'], len(d['ideas']['list']), 'Vara în 15 secunde' in [i['title'] for i in d['ideas']['list']], any('rieteni' in i['title'] for i in d['ideas']['list']))")" "(True, 24, False, True)"
bp reset >/dev/null
check "beta: același brand după final pornește o campanie nouă (istoria rămâne)" "$(bp brand/join '{"brandId":"essence"}' >/dev/null; bp auto '{"to":"duel"}' >/dev/null; bp duel/finish >/dev/null; bp brand/join '{"brandId":"essence"}' | bq "(d['phase'], d['campaign'], d['duel'], len(d['history'])>=1, len(d['artists']))")" "('idei', None, None, True, 2)"
bp reset >/dev/null
check "beta: Gala reală: 5 trofee, înainte de duel doar Artistul anului are câștigător" "$(curl -s $B/api/beta/state | bq "([a['id'] for a in d['gala']['awards']], [bool(a['winner']) for a in d['gala']['awards']])")" "(['engagement', 'comunitate', 'duel', 'brand', 'artist'], [False, False, False, False, True])"
check "beta: Gala după 2 campanii: fiecare trofeu are câștigător și nominalizați" "$(for b in coca-cola essence; do bp brand/join "{\"brandId\":\"$b\"}" >/dev/null; bp auto '{"to":"duel"}' >/dev/null; bp duel/finish >/dev/null; done; curl -s $B/api/beta/state | bq "(all(a['winner'] and len(a['nominees'])>=2 for a in d['gala']['awards']), [a['winner']['name'] for a in d['gala']['awards'] if a['id']=='artist'][0])")" "(True, 'Alex Velea')"
bp reset >/dev/null
check "beta: rosterul oficial Global Records în bloc (36 de artiști, toți cu poză și aplicația lor)" "$(curl -s $B/api/beta/state | bq "(len(d['roster'])>=36, all(a['thumbnail'] for a in d['roster']), all(a['app'] and a['app']['theme']['primary'] for a in d['roster']), len({a['app']['headline'] for a in d['roster']})>=6)")" "(True, True, True, True)"
check "beta: 8 campanii pe 8 branduri, 2–6 artiști fiecare, 35 de artiști (DAYANA doar în roster)" "$(curl -s $B/api/beta/state | bq "([c['brandId'] for c in d['campaigns']], sorted({len(c['artists']) for c in d['campaigns']}), len({a['id'] for c in d['campaigns'] for a in c['artists']}))")" "(['coca-cola', 'beach-please', 'nibiru', 'banca-transilvania', 'lidl', 'emag', 'red-bull', 'essence'], [2, 4, 5, 6], 35)"
check "beta: cursa merge și la 2 artiști (Essence) și la 6 (Banca Transilvania)" "$(bp brand/join '{"brandId":"essence"}' >/dev/null; bp auto '{"to":"duel"}' >/dev/null; a=$(bp duel/finish | bq "(len(d['duel']['rows']), d['phase'])"); bp brand/join '{"brandId":"banca-transilvania"}' >/dev/null; bp auto '{"to":"duel"}' >/dev/null; echo "$a $(bp duel/finish | bq "(len(d['duel']['rows']), d['phase'])")")" "(2, 'incheiat') (6, 'incheiat')"
bp reset >/dev/null
check "beta: NIBIRU intră cu artiștii lui, nu cu cei ai Coca-Cola" "$(bp brand/join '{"brandId":"nibiru"}' | bq "[a['id'] for a in d['artists']]")" "['andrei-banuta', 'erika-isac', 'majii', 'holy-molly']"
check "beta: NIBIRU intră și lansează „Seara NIBIRU” (40.000 €, artiștii lui)" "$(bp brand/join '{"brandId":"nibiru"}' >/dev/null; bp brand/ideas '{"brief":""}' >/dev/null; bp campaign '{}' | bq "(d['brand']['name'], d['campaign']['idea']['title'], d['campaign']['budget'], [a['id'] for a in d['artists']])")" "('NIBIRU', 'Seara NIBIRU', 40000, ['andrei-banuta', 'erika-isac', 'majii', 'holy-molly'])"
check "beta: NIBIRU ajunge la duel ca și Coca-Cola" "$(bp auto '{"to":"duel"}' | bq "(d['phase'], d['duel']['status'], [c['status'] for c in d['campaigns'] if c['brandId']=='nibiru'][0])")" "('duel', 'live', 'duel live')"
bp reset >/dev/null
bp reset >/dev/null

post /api/reset >/dev/null
echo "Rezultat: $ok trecute, $fail picate. Demo-ul a fost resetat."
[ "$fail" -eq 0 ]
