'use strict';
// Generated sw.js contains the exact SHA-256 of every immutable shell asset.
const BUILD='0.125-20270101.1';
const CACHE='moamathema-shell:'+self.registration.scope+':'+BUILD;
const ASSETS={
  "./index.html": "da4b84f02c7015bd2eeb6c9132f9b342d1ae3781d47af8b9fcb5d2811d1f261f",
  "./styles.css": "cbf1b30899fa896331edd45249ec6b586a9d8160e4eff4c99f80a81f5359149c",
  "./locales.js": "6b8c06c278799e56b3294f6c7b41e0b545205d410e841aed9e02a8e19b564aa0",
  "./guide-data.js": "0e7e73bada04289ce822c8901c9d2018a8093c1e71cc6243f2c7c9a42fc486d7",
  "./classics-data.js": "968177c5552e3fe4fae6b7adabfc1567f85eec742c919b767c9bef7d4ae1eff7",
  "./constructions.js": "3c2be94a6022ccc8b9f8f32120ebfba334a6755da59e47efea90ba86574cfc1a",
  "./app.js": "9fc8448e947cd6141d9f64b9f28a49eff8a9b6e240c730ebb61160d1d5ed92c5",
  "./manifest.webmanifest": "46d1cdfeaba45680e254c890765fba9cc02189a4120b877c133a619e96b74e2f",
  "./assets/icon-192.png": "dc81f0a2bc3a6df52014f032dfc12053f2f19275e8f1e7238751ba34fa2c878f",
  "./assets/icon-512.png": "1822c92f11f606abdf12207a27ce778a197d9229e4265d90bcb77bee46ce4e98",
  "./assets/icon-maskable-512.png": "ff1c7cf950e95845e84d78d2f5b0f2817d7a4eeb216fdf11e8fa30d05fac4d47"
};
const urls=new Map(Object.entries(ASSETS).map(([p,hash])=>[new URL(p,self.registration.scope).href,hash]));
const INDEX=new URL('./index.html',self.registration.scope).href;
const ROOT=new URL(self.registration.scope).pathname;
async function valid(response,url){
  if(!response || !response.ok || !urls.has(url))return false;
  const digest=await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer());
  const hex=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
  return hex===urls.get(url);
}
async function download(url){
  const response=await fetch(new Request(url,{cache:'reload',credentials:'same-origin',redirect:'error'}));
  if(!await valid(response,url))throw new Error('Shell asset hash mismatch: '+url);
  return response;
}
async function prepare(){
  // Validate every response before any cache writes; failed installs never activate.
  const verified=await Promise.all(Array.from(urls.keys(),async url=>[url,await download(url)]));
  const cache=await caches.open(CACHE);
  for(const [url,response] of verified)await cache.put(url,response);
  // Re-read every asset so quota/write failures also prevent activation.
  if(!await checkCache())throw new Error('Incomplete shell cache');
}
async function checkCache(){
  const cache=await caches.open(CACHE);
  for(const url of urls.keys())if(!await valid(await cache.match(url),url))return false;
  return true;
}
async function getVerified(url){
  const cache=await caches.open(CACHE);
  const hit=await cache.match(url);
  if(await valid(hit,url))return hit;
  const response=await download(url);
  await cache.put(url,response.clone());
  return response;
}
function unavailable(navigation){
  return new Response(navigation
    ? '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>MoaMathema</title><h1>앱 파일을 확인할 수 없습니다 / App files unavailable</h1><p>인터넷 연결 후 새로고침하세요. 저장된 개인 설정은 삭제하지 않았습니다.</p><p>Reconnect and reload. Your saved preferences have not been deleted.</p></html>'
    : 'App asset unavailable', {status:503,headers:{'Content-Type':navigation?'text/html; charset=utf-8':'text/plain; charset=utf-8','Cache-Control':'no-store'}});
}
self.addEventListener('install',event=>event.waitUntil(prepare()));
self.addEventListener('activate',event=>{
  // Preserve previous version caches; never clear settings, notes or other apps.
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==new URL(self.registration.scope).origin||!url.pathname.startsWith(ROOT))return;
  const navigation=req.mode==='navigate'&&(url.pathname===ROOT||url.pathname===new URL(INDEX).pathname);
  if(navigation){
    event.respondWith((async()=>{
      try{
        // Avoid presenting a half-loaded shell after browser eviction or partial updates.
        await Promise.all(Array.from(urls.keys(),p=>getVerified(p)));
        return await getVerified(INDEX);
      }catch{return unavailable(true);}
    })());
    return;
  }
  if(urls.has(url.href))event.respondWith(getVerified(url.href).catch(()=>unavailable(false)));
});
self.addEventListener('message',event=>{
  // Only clients within this installed app's scope may issue maintenance messages.
  const sourceURL=event.source?.url;
  if(!sourceURL||!sourceURL.startsWith(self.registration.scope))return;
  const type=event.data?.type;
  if(type==='ACTIVATE'){
    // Only the app can request activation of a waiting, already verified worker.
    // No data deletion or remote transmission.
    event.waitUntil((async()=>{if(await checkCache())await self.skipWaiting();})());
  }else if(type==='CHECK_CACHE'){
    event.waitUntil((async()=>{
      let complete=false;
      try{complete=await checkCache();}catch{}
      event.ports[0]?.postMessage({type:'CACHE_STATUS',build:BUILD,complete});
    })());
  }else if(type==='REPAIR_CACHE'){
    event.waitUntil((async()=>{
      let complete=false;
      try{await prepare();complete=await checkCache();}catch{}
      event.ports[0]?.postMessage({type:'CACHE_STATUS',build:BUILD,complete});
    })());
  }
});
