// Generato: conserva tutti i file dell'app per l'uso senza rete.
const V='el-e1ef8a3e81dc',F=["apocrifi.json", "arca.svg", "carri.json", "copie.json", "costellazione/costellazione.json", "costellazione/index.html", "creazione.json", "ezechiele.svg", "font/assistant-extra-wght-normal.woff2", "font/assistant-hebrew-wght-normal.woff2", "font/assistant-latin-ext-wght-normal.woff2", "font/assistant-latin-wght-normal.woff2", "font/frank-ruhl-libre-extra-wght-normal.woff2", "font/frank-ruhl-libre-hebrew-wght-normal.woff2", "font/frank-ruhl-libre-latin-ext-wght-normal.woff2", "font/frank-ruhl-libre-latin-wght-normal.woff2", "fonti.json", "icona-180.png", "icona-192.png", "icona-512.png", "icona.svg", "index.html", "india.json", "individui.json", "iscrizioni.json", "letterale.json", "manifest.webmanifest", "oggetti.json", "omero.json", "opere.json", "parentele.json", "parole.json", "presi.json", "qumran.json", "recinto.svg", "sacrifici.json", "sancuniatone.json", "siracide.json", "tavolette.json", "tempo.json", "tenda-aperta.svg", "tratti.json", "versetti.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./',...F].map(u=>new Request(u,{cache:'reload'}))))
 // se la rete ha dato ancora la pagina vecchia, l'installazione fallisce e il browser riprova
 .then(()=>caches.open(V)).then(c=>c.match('index.html')).then(p=>p.text()).then(t=>{if(!t.includes('const VN=13;'))throw Error('pagina vecchia')})
 .then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('el-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.endsWith('/costellazione/'))u.pathname+='index.html';
 e.respondWith(caches.open(V).then(c=>c.match(u.href,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
