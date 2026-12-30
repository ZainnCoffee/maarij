const C='maarij-v12';
const F=['./','./index.html','./data1.js','./data2.js','./data3.js','./data4.js','./data5.js','./data6.js','./manifest.webmanifest','./apple-touch-icon.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  const isPage=e.request.mode==='navigate'||u.pathname.endsWith('.html');
  const isData=/\/data\d+\.js$/.test(u.pathname);
  if(isPage||isData){ // network-first: selalu ambil versi terbaru bila online
    const key=isPage?'./index.html':e.request;
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(key,cp));return res}).catch(()=>caches.match(key,{ignoreSearch:true})));
    return;}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res})));
});
