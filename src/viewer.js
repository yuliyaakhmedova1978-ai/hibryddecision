import photos from './photos.json'
import {getKit} from './kits.js'
import {credit} from './showroom'
import {drawCar} from './vehicle'
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
export function viewer(){
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
 const canvas=$('.stage canvas'),ctx=canvas.getContext('2d'),stage=$('.stage')
 let primary=null,kit=null,focus=false,mesh=null,epoch=0
 let w,h,az,el,zoom,mode=0,paint,shape='h',frame,panX,panY
 const layers=[true,true,true,true],points=new Map(),pic=new Image()
 let info={},interior,building=false,photoMode='cabin'
 const photoButton=all('.modes button')[3]
 function references(){
 const entries=[['cabin','Wnętrze'],['body','Nadwozie']].filter(([key])=>info[key]!=null)
 photoButton.hidden=!entries.length
 $('#mediaHD').hidden=mode!==3
 $('#locationHD').hidden=mode!==1
 $('#whereHD').textContent=({rear:'Bateria za oparciem tylnej kanapy',seat:'Bateria pod tylną kanapą',console:'Bateria w konsoli środkowej'})[info.zone]||'Widok poglądowy • położenie HV niepotwierdzone'
 $('#limitsHD').textContent=info.link?'Falownik w komorze silnika. Przewody biegną pod podłogą. Schemat 3D upraszcza przebieg i skalę. Dokumentacja dotyczy wersji USA.':'Trasa wiązki i położenie falownika są ilustracyjne. To nie jest schemat serwisowy.'
 $('#ergHD').hidden=!info.link
 if(info.link)$('#ergHD').href=info.link
 if(mode===2){
 $('#caption').textContent='Przekrój kabiny 3D • wizualizacja koncepcyjna, bez odwzorowania wyposażenia.'+(info.cabin!=null?' Otwórz Foto, aby zobaczyć wnętrze auta.':'')
 if(!interior&&!building){
 const token=epoch;building=true
 Promise.all([import('./raster'),import('./cockpit')]).then(async([r,c])=>r.loadMesh({cockpit:await c.cockpit(info),length:2.55,light:1.28})).then(fn=>{if(token===epoch){interior=fn;building=false;update()}}).catch(()=>{if(token===epoch){building=false;$('#caption').textContent='Nie udało się załadować kabiny.'}})
 }
 }
 if(mode!==3||!entries.length)return
 $('#caption').textContent='Zdjęcie referencyjne generacji. Rynek, napęd, położenie kierownicy i wyposażenie mogą się różnić.'
 if(info[photoMode]==null)photoMode=entries[0][0]
 $('#choices').replaceChildren(...entries.map(([key,title])=>{
 const b=document.createElement('button');b.textContent=title;b.setAttribute('aria-pressed',key===photoMode)
 b.onclick=()=>{photoMode=key;references();reset()};return b
 }))
 const id=info[photoMode],[author,lic,link,source,name]=photos[id]
 pic.src='/gallery/'+id+'.webp'
 function anchor(text,url){const a=document.createElement('a');a.textContent=text;a.href=url;a.target='_blank';a.rel='noopener';return a}
 $('#attribution').replaceChildren(anchor(name.replaceAll('_',' '),source),' · '+author+' · ',link?anchor(lic,link):lic,' · Wikimedia Commons · WebP, skalowanie')
 }
 const spin=$('#spin')
 let timer=0,stamp=0
 function stop(){
 cancelAnimationFrame(timer);timer=0;stamp=0
 spin.setAttribute('aria-pressed','false');spin.textContent='▷'
 }
 function rotate(t){
 az+=Math.min(50,t-(stamp||t))*.00038
 stamp=t;update();timer=requestAnimationFrame(rotate)
 }
 spin.onclick=()=>{
 if(timer)return stop()
 spin.setAttribute('aria-pressed','true');spin.textContent='Ⅱ'
 timer=requestAnimationFrame(rotate)
 }
 function draw(){
 frame=0;ctx.clearRect(0,0,w,h)
 if(mode===2){
 if(interior)interior(ctx,{w,h,az,el,scale:Math.min(w*.27,h*.249)*zoom,cy:h*.52,paint:'#c3c3c3',alpha:1,xray:false,moving:timer||points.size})
 }else if(mode===3){
 if(!pic.complete||!pic.naturalWidth)return
 const factor=Math.min(w/pic.naturalWidth,h/pic.naturalHeight)*zoom
 const a=pic.naturalWidth*factor,b=pic.naturalHeight*factor
 panX=a<w?(w-a)/2:clamp(panX,w-a,0);panY=b<h?(h-b)/2:clamp(panY,h-b,0);ctx.fillStyle="#06080c";ctx.fillRect(0,0,w,h)
 ctx.drawImage(pic,panX,panY,a,b)
 }else drawCar(ctx,{w,h,az,el,zoom,paint,shape,layers,info,kit,focus,mesh,moving:timer||points.size,xray:mode===1,alpha:+$('#opacity').value/100})
 }
 function update(){if(!frame)frame=requestAnimationFrame(draw)}
 function reset(){
 stop();spin.hidden=mode===3
 az=mode===2?-.96:focus?1.14:.62;el=mode===2?.79:focus?.86:mode===1?.55:.19;zoom=1
 panX=(w-Math.max(w,h*2.6)*zoom)/2;panY=(h-Math.max(h,w/2.6)*zoom)/2
 update()
 }
 function resize(){
 const d=Math.min(devicePixelRatio,2)
 w=canvas.clientWidth;h=canvas.clientHeight
 canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)
 if(!zoom||mode===3)reset();else update()
 }
 resize();new ResizeObserver(resize).observe(canvas)
 function magnify(r){
 const before=zoom;zoom=clamp(zoom*r,mode===3?1:.55,3.8)
 panX=w/2-(w/2-panX)*zoom/before;panY=h/2-(h/2-panY)*zoom/before;update()
 }
 function move(x,y){
 if(timer)stop()
 if(mode===3){panX+=x;panY+=y}
 else{az+=x*.009;el=clamp(el+y*.008,.02,1.52)}
 update()
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,e)}
 canvas.onpointermove=e=>{
 const a=points.get(e.pointerId);if(!a)return
 if(points.size===1)move(e.clientX-a.clientX,e.clientY-a.clientY)
 if(points.size===2){
 const b=[...points.values()].find(p=>p!==a)
 const dist=p=>Math.hypot(p.clientX-b.clientX,p.clientY-b.clientY)
 magnify(dist(e)/Math.max(1,dist(a)))
 }
 points.set(e.pointerId,e)
 }
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{points.delete(e.pointerId);update()}
 canvas.addEventListener('wheel',e=>{if(document.activeElement!==canvas&&!document.fullscreenElement)return;e.preventDefault();magnify(Math.exp(-e.deltaY*.0015))},{passive:false})
 canvas.onkeydown=e=>{
 let fn={ArrowLeft:()=>move(-16,0),ArrowRight:()=>move(16,0),ArrowUp:()=>move(0,16),ArrowDown:()=>move(0,-16),'+':()=>magnify(1.2),'-':()=>magnify(1/1.2)}[e.key]
 if(fn){e.preventDefault();fn()}
 }
 $('#plus').onclick=()=>magnify(1.22);$('#minus').onclick=()=>magnify(1/1.22);$('#reset').onclick=reset
 $('#full').onclick=async()=>{
 if(document.fullscreenElement)return document.exitFullscreen()
 try{await stage.requestFullscreen()}catch{stage.classList.toggle('wide')}
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape')stage.classList.remove('wide')})
 function radio(selector,fn){
 const list=all(selector)
 list.forEach((b,i)=>b.onclick=()=>{list.forEach(a=>a.setAttribute('aria-pressed',a===b));fn(i,b)})
 list[0].click()
 }
 pic.onload=()=>{panX=panY=0;update()}
 radio('.modes button',i=>{
 mode=i;focus=false;panel()
 if(i===3)photoMode=info.cabin!=null?'cabin':'body'
 $('#paint').hidden=i!==0;$('#layers').hidden=i!==1
 $('#caption').textContent=['Model koncepcyjny typu nadwozia. Nie odwzorowuje konkretnego rocznika ani wersji.','Schemat poglądowy HEV. Położenie podzespołów jest przykładowe i nie służy do napraw.','Kabina 3D','Foto'][i]
 references();$('#hint').textContent=i===3?'Przeciągnij panoramę · + / − zmienia zbliżenie':'Przeciągnij, aby obrócić · powiększ dwoma palcami'
 reset()
 })
 radio('#paint button',(_,b)=>{paint=b.style.getPropertyValue('--ink');update()})
 all('#layers button').forEach((b,i)=>b.onclick=()=>{layers[i]=!layers[i];b.setAttribute('aria-pressed',layers[i]);update()})
 $('#opacity').oninput=update
 $('#closeHV').onclick=()=>$('#documentHV').close()
 for(const b of all('[data-doc]'))b.onclick=()=>{
 $('#documentHV img').src=b.querySelector('img').src
 $('#documentHV h3').textContent=b.textContent
 $('#documentHV').showModal()
 }
 $('#cover').onclick=()=>{
 if(kit)return $('#photos').click()
 $('#exampleHV').showModal()
 }
 $('#closeExample').onclick=()=>$('#exampleHV').close()
 function panel(){
 $('#atlas').hidden=mode!==1||(!kit&&info.key!=='0-2')
 for(const b of all('#atlas [data-doc],#atlas small'))b.hidden=info.key!=='0-2'
 $('#cover').hidden=!kit
 if(!kit){
 $('#cover img').src='/models/al50_0.webp'
 $('#cover span').textContent='Przykład • Prius III, bez potwierdzenia zgodności'
 }
 if(kit){
 $('#cover img').src='/models/'+kit.images[0]+'.webp'
 $('#cover span').textContent=kit.kind+' · '+kit.name+' ↗'
 }
 if(kit){
 $('#swapKit').hidden=!primary.alternative
 $('#swapKit').textContent=kit.key===7?'Pokaż Li-ion':'Porównaj z NiMH'
 $('#packname').textContent=kit.name+' · '+kit.kind+' · '+kit.price.toLocaleString('pl-PL')+' zł'
 $('#packdesc').textContent='Allegro '+kit.id+' · cena z oferty do potwierdzenia. Wizualizacja poglądowa, zgodność po VIN.'
 $('#galleryTitle').textContent=kit.name+' · '+kit.kind
 }
 
 $('#packpanel').hidden=!kit||mode!==1
 $('#focusPack').textContent=focus?'Wróć do auta':'Obejrzyj baterię 3D'
 $('#layers').hidden=mode!==1||focus
 }
 $('#focusPack').onclick=()=>{
 focus=!focus;layers[0]=true;$('#layers button').setAttribute('aria-pressed','true');panel();reset()
 stage.scrollIntoView({block:'center'})
 }
 $('#swapKit').onclick=()=>{
 kit=kit.key===7?primary:{...getKit(7),center:primary.center}
 panel();update()
 }
 let index=0
 function photo(delta){
 const photos=kit.images
 $('#prev').hidden=$('#next').hidden=photos.length===1
 index=(index+delta+photos.length)%photos.length
 $('#photo').src='/models/'+photos[index]+'.webp'
 $('#count').textContent=(index+1)+' / '+photos.length
 }
 $('#photos').onclick=()=>{index=0;photo(0);$('#gallery').showModal()}
 $('#dismiss').onclick=()=>$('#gallery').close()
 $('#next').onclick=()=>photo(1);$('#prev').onclick=()=>photo(-1)
 function caption(){
 if(mode===0)$('#caption').textContent=mesh?'Model poglądowy. Wygląd i wyposażenie mogą różnić się od wybranego auta.':'Schemat typu nadwozia. Brak zweryfikowanego modelu 3D tej wersji.'
 }
 all('.modes button').forEach(b=>b.addEventListener('click',caption))
 async function car(asset,hasPack,details){
 const token=++epoch
 info=details;interior=null;building=false
 mesh=null;primary=kit=hasPack?{...hasPack,center:info.center}:null;focus=false
 if(mode===3&&info.cabin==null&&info.body==null)all('.modes button')[0].click()
 references()
 layers.fill(true);all('#layers button').forEach(b=>b.setAttribute('aria-pressed','true'))
 panel();credit(null);caption();reset()
 if(!asset)return
 if(asset.family&&mode===0)$('#caption').textContent='Bryła orientacyjna rodziny modelowej.'
 if(mode===0)$('#caption').textContent='Ładowanie modelu 3D…'
 try{
 await new Promise(resolve=>setTimeout(resolve,35));if(token!==epoch)return
 const lib=await import('./raster')
 if(token!==epoch)return
 const fn=await lib.loadMesh(asset)
 if(token!==epoch)return
 mesh=fn;credit(asset);caption();update()
 }catch(err){
 if(token===epoch){caption();console.warn('GLB',err)}
 }
 }
 return {car,shape:s=>{shape=s;reset()}}
}
