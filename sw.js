const CACHE="gita-20261218a";
const ASSETS=["./", "index.html", "gita.json", "quiz.json", "manifest.webmanifest", "audio/shankhnaad.mp3", "img/all-01.webp", "img/all-02.webp", "img/ch01-a.webp", "img/ch01-b.webp", "img/ch02-a.webp", "img/ch02-b.webp", "img/ch03-a.webp", "img/ch03-b.webp", "img/ch04-a.webp", "img/ch04-b.webp", "img/ch05-a.webp", "img/ch05-b.webp", "img/ch06-a.webp", "img/ch06-b.webp", "img/ch07-a.webp", "img/ch07-b.webp", "img/ch08-a.webp", "img/ch08-b.webp", "img/ch09-a.webp", "img/ch09-b.webp", "img/ch10-a.webp", "img/ch10-b.webp", "img/ch11-a.webp", "img/ch11-b.webp", "img/ch12-a.webp", "img/ch12-b.webp", "img/ch13-a.webp", "img/ch13-b.webp", "img/ch14-a.webp", "img/ch14-b.webp", "img/ch15-a.webp", "img/ch15-b.webp", "img/ch16-a.webp", "img/ch16-b.webp", "img/ch17-a.webp", "img/ch17-b.webp", "img/ch18-a.webp", "img/ch18-b.webp", "img/hero-vishvarupa-720.webp", "img/hero-vishvarupa.webp", "img/op-01.webp", "img/op-02.webp", "img/op-03.webp", "img/op-04.webp", "img/op-05.webp", "img/op-06.webp", "fonts/Cinzel-Bold.woff2", "fonts/NotoSerif-Italic.woff2", "fonts/NotoSerif-Regular.woff2", "fonts/NotoSerifDevanagari-Bold.woff2", "fonts/NotoSerifDevanagari-Regular.woff2", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.startsWith("/vo/")||u.pathname.startsWith("/_vercel/")) return;  // narration streams straight from the server (range requests)
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));} return res;
  }).catch(()=>caches.match("index.html"))));
});
