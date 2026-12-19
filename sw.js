/* AAWAL86 Dashboard offline-first service worker.
 * Cache only the app shell and same-origin static assets. Never cache API/data requests.
 */
const CACHE_PREFIX='aawal-dashboard-';
const CACHE_NAME=CACHE_PREFIX+'v11';
const APP_SHELL=[
 './','./index.html','./manifest.webmanifest','./icons/icon.svg',
 './apps/my-economy/index.html','./apps/home-finance/index.html',
 './apps/mosque/index.html','./apps/cfa-website/index.html',
 './apps/portfolio/index.html','./apps/apostille/index.html',
 './apps/cfa-admin/index.html'
];
const STATIC_DESTINATIONS=new Set(['style','script','image','font','manifest','worker','sharedworker']);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  await Promise.allSettled(APP_SHELL.map(path=>cache.add(path)));
 })());
 self.skipWaiting();
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE_NAME).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 if(/\/api(?:\/|$)|\/exec(?:\/|$)|googleapis\.com|script\.google\.com/i.test(url.href))return;
 if(request.mode==='navigate'){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE_NAME);
   try{
    const response=await fetch(request);
    if(response&&response.ok)await cache.put(request,response.clone());
    return response;
   }catch(error){
    const direct=await cache.match(request);
    if(direct)return direct;
    const path=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname+'/index.html';
    return await cache.match(path)||await cache.match('./index.html')||await cache.match('./');
   }
  })());
  return;
 }
 if(!STATIC_DESTINATIONS.has(request.destination))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE_NAME);
  try{
   const response=await fetch(request);
   if(response&&response.ok)await cache.put(request,response.clone());
   return response;
  }catch(error){
   return await cache.match(request)||Response.error();
  }
 })());
});