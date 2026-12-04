// Regenerate static ecosystem pages with Node.js. Existing legal documents remain independent.
import {mkdirSync,writeFileSync,readFileSync} from "node:fs";
import {dirname} from "node:path";
const products=[
  {
    "id": "coast",
    "name": "Coast",
    "tag": "01 / COSTA",
    "accent": "#64e0e7",
    "title": "La costa, letta come mai prima.",
    "desc": "Dalla spiaggia alla scogliera. Prepara la prossima uscita con meteo marino, indice di pescosità, spot e diario.",
    "status": "Disponibile",
    "tech": "Surfcasting · Spinning · Bolognese",
    "topics": [
      [
        "Leggi il mare",
        "Vento, onde, correnti, maree e condizioni marine."
      ],
      [
        "Scegli quando uscire",
        "Indice di pescosità PMFI come supporto alla pianificazione."
      ],
      [
        "Costruisci la tua esperienza",
        "Spot personali, sessioni, catture e statistiche."
      ]
    ]
  },
  {
    "id": "sea",
    "name": "Sea",
    "tag": "02 / MARE APERTO",
    "accent": "#89b7ff",
    "title": "Oltre la linea dell'orizzonte.",
    "desc": "Un'esperienza pensata per la pesca dalla barca e in mare aperto.",
    "status": "In sviluppo",
    "tech": "Traina · Bolentino · Vertical fishing",
    "topics": [
      [
        "Mare aperto",
        "Approccio dedicato alle condizioni meteo-marine offshore."
      ],
      [
        "Tecniche di bordo",
        "Percorso di sviluppo pensato per le tecniche dalla barca."
      ],
      [
        "Pianificazione",
        "Strumenti progettati per organizzare le uscite in mare."
      ]
    ]
  },
  {
    "id": "river",
    "name": "River",
    "tag": "03 / ACQUE CORRENTI",
    "accent": "#9be1ad",
    "title": "Segui il ritmo del fiume.",
    "desc": "Un'app in progettazione per interpretare le acque correnti e le condizioni che le trasformano.",
    "status": "In sviluppo",
    "tech": "Spinning · Mosca · Pesca al colpo",
    "topics": [
      [
        "Dinamica fluviale",
        "Pioggia, livelli e portate: parametri previsti, dove disponibili."
      ],
      [
        "Tecniche d'acqua dolce",
        "Contenuti pensati per fiumi e torrenti."
      ],
      [
        "Condizioni locali",
        "Un modello di pescosità specifico per l'ambiente fluviale."
      ]
    ]
  },
  {
    "id": "lake",
    "name": "Lake",
    "tag": "04 / ACQUE FERME",
    "accent": "#b0dfcf",
    "title": "Scopri cosa si nasconde sotto la calma.",
    "desc": "Un'esperienza dedicata a laghi, bacini e acque ferme, con un modello pensato per il loro equilibrio.",
    "status": "In sviluppo",
    "tech": "Carpfishing · Feeder · Spinning",
    "topics": [
      [
        "Leggi il lago",
        "Temperatura, vento e variazioni del livello sono parametri in studio."
      ],
      [
        "Tecniche lacustri",
        "Contenuti dedicati alle acque ferme."
      ],
      [
        "Conosci l'ambiente",
        "Un indice e strumenti di pianificazione specifici per i laghi."
      ]
    ]
  }
];
function renderSite(products){
const domain="https://www.peskamo.com";
const store=[["https://apps.apple.com/us/app/peskamo/id6772815559","badge-appstore.svg","Scarica su App Store"],["https://play.google.com/store/apps/details?id=com.peskamo.coast","badge-googleplay.png","Disponibile su Google Play"]];
const badges=()=>`<div class="p-stores">${store.map(([href,img,alt])=>`<a href="${href}"><img src="/assets/${img}" alt="${alt}" height="44"></a>`).join("")}</div>`;
const nav=(active)=>`<a class="p-skip" href="#main">Salta al contenuto</a><header class="p-header"><div class="p-nav p-wrap"><a class="p-brand" href="/" aria-label="PeskAMO, homepage"><img src="/assets/peskamo-logo.png" alt="PeskAMO" width="146" height="65"></a><div class="p-navlinks" aria-label="Applicazioni">${products.map(p=>`<a href="/${p.id}/"${active===p.id?' aria-current="page"':''}>${p.name}</a>`).join("")}<a href="/support.html">Supporto</a></div><a class="p-btn p-small" href="/coast/#download">Scarica Coast <span aria-hidden="true">↗</span></a></div></header>`;
const footer=()=>`<footer class="p-footer" id="contatti"><div class="p-wrap"><div class="p-footgrid"><div><a class="p-brand" href="/"><img src="/assets/peskamo-logo.png" width="146" height="65" alt="PeskAMO"></a><p>Veni. Vidi. Pesci.<br>Quattro ambienti. Una passione.</p></div><div><h2>Esplora</h2>${products.map(p=>`<a href="/${p.id}/">${p.name}</a>`).join("")}</div><div><h2>Assistenza</h2><a href="/support.html">Supporto</a><a href="/faq.html">FAQ Coast</a><a href="/abbonamenti.html">Abbonamenti Coast</a><a href="/account-deletion/">Cancellazione account</a></div><div><h2>Informazioni</h2><a href="/legal/">Centro legale</a><a href="/privacy.html">Privacy Policy</a><a href="/termini.html">Termini di servizio</a><a href="mailto:support@peskamo.it">Contattaci</a></div></div><div class="p-footbottom"><span>© 2026 PeskAMO</span><span>Progettato per chi vive la pesca.</span></div></div></footer>`;
const head=(title,desc,url,extra="",image="hero-bg.jpg")=>`<!doctype html>\n<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${desc}"><meta name="theme-color" content="#07151e"><title>${title}</title><link rel="canonical" href="${domain}${url}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${domain}${url}"><meta property="og:image" content="${domain}/assets/${image}"><link rel="icon" href="/assets/favicon.png">${extra}<link rel="stylesheet" href="/css/experience.css"></head>`;
const shell=(title,desc,url,content,active="",image)=>`${head(title,desc,url,"",image)}<body class="p-site">${nav(active)}<main id="main">${content}</main>${footer()}</body></html>\n`;
const intro=(label,title,desc)=>`<div class="p-intro"><p class="p-kicker">${label}</p><h2>${title}</h2><p>${desc}</p></div>`;
const cards=(list)=>`<div class="p-worlds">${list.map(p=>`<a class="p-world p-${p.id}" href="/${p.id}/" style="--accent:${p.accent}"><img class="p-cover" src="/assets/eco-${p.id}.jpg" alt="" loading="lazy" decoding="async" width="1200" height="800"><div class="p-worldshade"></div><div class="p-worldtop"><span>${p.tag}</span><span class="p-status">${p.status}</span></div><div class="p-worldbody"><img src="/assets/${p.id}-icon.png" alt="" width="58" height="58" loading="lazy"><h3>${p.name}<span aria-hidden="true">↗</span></h3><p>${p.tech}</p></div></a>`).join("")}</div>`;
const tiles=(items)=>`<div class="p-tiles">${items.map(([t,d],i)=>`<article><span class="p-index">0${i+1}</span><h3>${t}</h3><p>${d}</p></article>`).join("")}</div>`;
const files={};
files["index.html"]=shell("PeskAMO — Veni. Vidi. Pesci.","Quattro ambienti di pesca, una piattaforma. Scopri PeskAMO Coast, Sea, River e Lake.","/",`<section class="p-hero" id="hero"><div class="p-wrap p-herogrid"><div class="p-herocopy"><p class="p-kicker"><span class="p-live"></span> L'ECOSISTEMA DELLA PESCA</p><h1>Veni. Vidi.<br><em>Pesci.</em></h1><p class="p-lead">Non tutte le acque sono uguali.<br>La tua app di pesca non dovrebbe esserlo.</p><p class="p-muted">Quattro ambienti, strumenti dedicati e un'unica visione: conoscere meglio l'acqua, preparare ogni uscita, imparare dalla tua esperienza.</p><div class="p-actions"><a class="p-btn" href="#ecosistema">Esplora PeskAMO <span aria-hidden="true">↓</span></a><a class="p-outline" href="/coast/#download">Scarica Coast</a></div><p class="p-note">Coast è disponibile su iOS e Android.</p></div><div class="p-radar" aria-hidden="true"><div class="p-rings"></div><div class="p-radarlabel"><span>01 — 04</span><strong>WATER<br>INTELLIGENCE</strong><small>COAST / SEA / RIVER / LAKE</small></div></div></div></section><section id="ecosistema" class="p-section p-wrap">${intro("01 / GLI AMBIENTI","Dove peschi?","Ogni ambiente ha le sue regole. Scegli il tuo mondo.")}${cards(products)}</section><section id="features" class="p-section p-wrap"><div class="p-showcase"><div>${intro("02 / DISPONIBILE ORA","Inizia dalla costa.","PeskAMO Coast riunisce in un'unica app gli strumenti per organizzare la pesca dalla riva.")}<div class="p-minifeatures"><span>Indice di pescosità PMFI</span><span>Meteo e mare</span><span>Spot e diario personale</span><span>Statistiche di pesca</span></div>${badges()}<a class="p-textlink" href="/coast/">Scopri tutte le funzionalità ↗</a></div><div class="p-phone"><img src="/assets/mockup-center.png" alt="Schermata dell'app PeskAMO Coast" width="540" height="1080" loading="lazy" decoding="async"></div></div></section><section id="newsletter" class="p-section p-wrap"><div class="p-callout">${intro("03 / RESTA IN CONTATTO","Il prossimo lancio, insieme.","Ricevi aggiornamenti sulle nuove app e le novità PeskAMO.")}<form class="p-newsform" action="https://formspree.io/f/xvzyrgvj" method="POST"><label for="newsletter-email">Il tuo indirizzo email</label><input id="newsletter-email" name="email" type="email" autocomplete="email" required placeholder="nome@esempio.it"><label class="p-consent"><input type="checkbox" name="newsletter_consent" value="yes" required><span>Acconsento a ricevere novità PeskAMO via email. Ho letto la <a href="/privacy.html">Privacy Policy</a>.</span></label><button class="p-btn" type="submit">Iscriviti ↗</button></form></div></section>`);
for(const p of products){const live=p.id==="coast";files[`${p.id}/index.html`]=shell(`PeskAMO ${p.name} — ${p.title}`,p.desc,`/${p.id}/`,`<section id="hero" class="p-producthero p-${p.id}" style="--accent:${p.accent}"><img class="p-productbg" src="/assets/eco-${p.id}.jpg" alt="" fetchpriority="high"><div class="p-productshade"></div><div class="p-wrap p-productcopy"><div class="p-productid"><img src="/assets/${p.id}-icon.png" width="72" height="72" alt=""><div><p class="p-kicker">${p.tag}</p><p class="p-status">${p.status}</p></div></div><h1>PeskAMO <em>${p.name}.</em></h1><h2>${p.title}</h2><p class="p-lead">${p.desc}</p><p class="p-note">${p.tech}</p>${live?`<div id="download">${badges()}</div>`:`<div class="p-actions"><a class="p-btn" href="mailto:info@peskamo.it?subject=PeskAMO%20${p.name}">Chiedi informazioni ↗</a><a class="p-outline" href="/#ecosistema">Esplora le app</a></div>`}</div></section><section class="p-section p-wrap">${intro(live?"01 / FUNZIONALITÀ":"01 / DIREZIONE DI SVILUPPO",live?"Prepara. Pesca. Impara.":"Progettato per il tuo ambiente.",live?"Strumenti per le uscite dalla costa.":"Le funzionalità descritte sono obiettivi di sviluppo, non ancora disponibili.")}${tiles(p.topics)}</section>${live?`<section class="p-section p-wrap"><div class="p-showcase"><div>${intro("02 / L'APP","La tua pesca, in un unico posto.","Consulta le condizioni, organizza gli spot e ritrova la cronologia delle tue uscite.")}<div class="p-minifeatures"><span>Previsioni meteo-marine</span><span>Diario e statistiche</span><span>Riconoscimento specie</span><span>Enciclopedia</span></div>${badges()}<div class="p-actions"><a class="p-outline" href="/abbonamenti.html">Piani e abbonamenti</a><a class="p-textlink" href="/faq.html">FAQ Coast ↗</a></div></div><div class="p-phone"><img src="/assets/mockup-center.png" alt="Anteprima PeskAMO Coast" width="540" height="1080" loading="lazy"></div></div></section>`:""}<section class="p-section p-wrap">${intro("02 / L'ECOSISTEMA","Altre acque, altre possibilità.","Scopri gli altri ambienti PeskAMO.")}${cards(products.filter(x=>x.id!==p.id))}</section>`,p.id,`eco-${p.id}.jpg`);}
files["legal/index.html"]=shell("Centro legale — PeskAMO","Documenti e informazioni legali PeskAMO.","/legal/",`<section class="p-section p-wrap">${intro("PESKAMO / TRASPARENZA","Centro legale","I documenti attualmente pubblicati riguardano il sito e PeskAMO Coast. Le altre applicazioni avranno informative e condizioni adeguate prima della distribuzione.")}<div class="p-linkgrid">${[["Privacy Policy","/privacy.html","Trattamento dei dati e diritti."],["Termini di servizio","/termini.html","Condizioni di utilizzo."],["Abbonamenti Coast","/abbonamenti.html","Piani, acquisti e gestione."],["Cancellazione account","/account-deletion/","Come richiedere la cancellazione."],["Supporto","/support.html","Assistenza e contatti."]].map(([t,u,d])=>`<a href="${u}"><h2>${t} ↗</h2><p>${d}</p></a>`).join("")}</div></section>`);
files["account-deletion/index.html"]=shell("Cancellazione account — PeskAMO Coast","Come contattare il supporto per richiedere la cancellazione dei dati e dell'account PeskAMO Coast.","/account-deletion/",`<section class="p-section p-wrap p-readable">${intro("PESKAMO COAST / PRIVACY","Cancellazione dell'account","Puoi richiedere la cancellazione del tuo account e dei dati personali associati contattando il supporto.")}<h2>Come inviare la richiesta</h2><p>Scrivi a <a href="mailto:support@peskamo.it?subject=Richiesta%20cancellazione%20account%20PeskAMO%20Coast">support@peskamo.it</a> indicando l'app PeskAMO Coast e l'identificativo o l'indirizzo email utilizzato per l'account, se disponibile. Non inviare password o credenziali.</p><p>Il supporto potrà chiedere informazioni necessarie per verificare la titolarità dell'account e chiarire il perimetro dei dati eliminabili, inclusi eventuali dati soggetti a obblighi di conservazione.</p><h2>Abbonamenti</h2><p>La cancellazione dell'account non sostituisce la disdetta dell'abbonamento tramite App Store o Google Play. Consulta <a href="/abbonamenti.html">la pagina abbonamenti</a>.</p><div class="p-actions"><a class="p-btn" href="mailto:support@peskamo.it?subject=Richiesta%20cancellazione%20account%20PeskAMO%20Coast">Richiedi cancellazione ↗</a><a class="p-outline" href="/privacy.html">Privacy Policy</a></div></section>`);
for(const [path,target] of [["privacy","privacy.html"],["termini","termini.html"],["terms","termini.html"],["support","support.html"],["faq","faq.html"],["abbonamenti","abbonamenti.html"]])files[`${path}/index.html`]=`<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PeskAMO</title><link rel="canonical" href="${domain}/${target}"><meta http-equiv="refresh" content="0;url=/${target}"></head><body><p><a href="/${target}">Continua alla pagina PeskAMO</a></p></body></html>\n`;
files["robots.txt"]=`User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`;
files["sitemap.xml"]=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["/",...products.map(p=>`/${p.id}/`),"/legal/","/account-deletion/","/privacy.html","/termini.html","/support.html","/faq.html","/abbonamenti.html"].map(p=>`<url><loc>${domain}${p}</loc></url>`).join("")}</urlset>\n`;
return {files,nav,footer};
}
const {files}=renderSite(products);
for(const [path,content] of Object.entries(files)){if(process.argv.includes("--check")){if(readFileSync(path,"utf8")!==content)throw new Error("Generated page out of date: "+path);}else{mkdirSync(dirname(path),{recursive:true});writeFileSync(path,content);}}
