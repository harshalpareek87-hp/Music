/* Opens Mehfil without a signal. Newest version first whenever there is one. */
const V='mehfil-65a5ea2205',C='mehfil-covers',S=['/','/config.js','/songs.js','/icon.svg','/manifest.webmanifest'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(S)))});
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V&&k!==C&&k!=='mehfil-type')await caches.delete(k);await clients.claim()})()));
const fresh=async(req,key)=>{const c=await caches.open(V);const net=fetch(req).then(r=>{if(r.ok)c.put(key,r.clone());return r});
 try{return await Promise.race([net,new Promise((_,no)=>setTimeout(no,3500))])}catch{net.catch(()=>{});return await c.match(key)||net}};
const kept=async(req,name,max)=>{const c=await caches.open(name),h=await c.match(req.url);if(h)return h;let r;try{r=await fetch(req.url,{mode:'cors',credentials:'omit'})}catch{return fetch(req)}
 if(r.ok){await c.put(req.url,r.clone());const k=await c.keys();if(k.length>max)await Promise.all(k.slice(0,k.length-max).map(x=>c.delete(x)))}return r};
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.origin===location.origin){if(e.request.mode==='navigate')e.respondWith(fresh(e.request,'/'));else if(S.includes(u.pathname))e.respondWith(fresh(e.request,u.pathname));return}
 if(u.hostname==='i.scdn.co')e.respondWith(kept(e.request,C,600));
 else if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')e.respondWith(kept(e.request,'mehfil-type',60))});
