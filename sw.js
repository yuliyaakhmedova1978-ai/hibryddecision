self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!='GET'||new URL(r.url).origin!=location.origin||!['document','image','style','font','script'].includes(r.destination))return
 e.respondWith(caches.open('universe4').then(async c=>{
 try{let a=await fetch(r);if(a.ok)c.put(r,a.clone());return a}
 catch{return await c.match(r)||new Response('Brak połączenia. Wróć do poprzedniej strony.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})}
 }))
})
