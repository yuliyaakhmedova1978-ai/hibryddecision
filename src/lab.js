import {loadMesh} from './raster'
import {priusPack} from './priusPack'
export async function run(root){
 const q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
 const panels=all('.packPanel'),canvases=all('canvas'),range=q('input'),status=q('#labStatus')
 const renderers=await Promise.all([true,false].map(lithium=>loadMesh({cockpit:priusPack(lithium),length:6})))
 let az=-.45,el=.82,zoom=1,mode=new URLSearchParams(location.search).get('pack')==='both'?2:0,photos=false,drag=null,frame=0,timer
 function render(moving=false){
  const spread=Number(range.value)/100,lid=q('#lid').getAttribute('aria-pressed')==='true'
  canvases.forEach((canvas,i)=>{
   if(photos||panels[i].hidden)return
   const w=canvas.clientWidth,h=canvas.clientHeight
   if(!w||!h)return
   const d=Math.min(2,devicePixelRatio)
   if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
   }
   const ctx=canvas.getContext('2d')
   ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h)
   const L=6.4+spread*3.4,D=2.55+spread*.9,H=1.48+spread*(lid?3.5:2.55)
   const x=Math.abs(Math.cos(az)),z=Math.abs(Math.sin(az))
   const scale=.92*zoom*Math.min(w/(L*x+D*z),h/((L*z+D*x)*Math.abs(Math.sin(el))+H*Math.cos(el)))
   const cy=h/2+scale*spread*(lid?.76:.27)*Math.cos(el)
   renderers[i](ctx,{w,h,az,el,scale,cy,paint:'#c3c3c3',moving,spread,lid})
  })
 }
 function queue(){
  if(!frame)frame=requestAnimationFrame(()=>{frame=0;render(true)})
  clearTimeout(timer);timer=setTimeout(()=>render(),145)
 }
 function update(){
  panels.forEach((panel,i)=>{
   panel.hidden=mode!==2&&i!==mode
   panel.querySelector('img').hidden=!photos;canvases[i].hidden=photos
  })
  all('[data-pack]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)))
  q('.packPair').classList.toggle('both',mode===2)
  q('#photoMode').textContent=photos?'Wróć do 3D':'Zdjęcia Allegro'
  q('.packTools').hidden=photos
  status.textContent=photos?'Zdjęcia HybridServicePL · różne ujęcia i skale.':(mode===2?'Oba modele obracają się razem. ':'')+'Przeciągnij, aby obrócić. Użyj + i −, aby zmienić skalę.'
  q('#lid').textContent=q('#lid').getAttribute('aria-pressed')==='true'?'Zdejmij pokrywę':'Pokaż pokrywę'
  q('#percent').textContent=range.value+'%'
  render()
 }
 all('[data-pack]').forEach((b,i)=>b.onclick=()=>{mode=i;update()})
 q('#photoMode').onclick=()=>{photos=!photos;update()}
 q('#lid').onclick=e=>{const b=e.currentTarget;b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));update()}
 q('#resetLab').onclick=()=>{cancelAnimationFrame(tween);az=-.45;el=.82;zoom=1;range.value=0;q('#lid').setAttribute('aria-pressed','false');update()}
 let tween
 function separate(goal){
  cancelAnimationFrame(tween)
  const from=Number(range.value),start=performance.now()
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){range.value=goal;update();return}
  function step(now){
   const t=Math.min(1,(now-start)/530)
   range.value=Math.round(from+(goal-from)*t*t*(3-2*t))
   q('#percent').textContent=range.value+'%'
   queue()
   if(t<1)tween=requestAnimationFrame(step)
  }
  tween=requestAnimationFrame(step)
 }
 all('[data-separate]').forEach(b=>b.onclick=()=>separate(Number(b.dataset.separate)))
 range.oninput=()=>{cancelAnimationFrame(tween);q('#percent').textContent=range.value+'%';queue()}
 function move(dx,dy,k=1){az+=dx;el=Math.max(-1.57,Math.min(1.57,el+dy));zoom=Math.min(3,Math.max(.55,zoom*k));queue()}
 all('[data-move]').forEach(b=>b.onclick=()=>move(...b.dataset.move.split(',').map(Number)))
 for(const c of canvases){
  c.onpointerdown=e=>{if(!e.isPrimary)return;c.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,e.pointerId]}
  c.onpointermove=e=>{if(drag&&drag[2]===e.pointerId){move((e.clientX-drag[0])*.012,(e.clientY-drag[1])*.012);drag=[e.clientX,e.clientY,e.pointerId]}}
  c.onlostpointercapture=()=>{drag=null}
  c.onkeydown=e=>{
   const args={ArrowRight:[.15,0],ArrowLeft:[-.15,0],ArrowUp:[0,.15],ArrowDown:[0,-.15],'+':[0,0,1.15],'-':[0,0,1/1.15]}[e.key]
   if(Array.isArray(args)){e.preventDefault();move(...args)}
  }
 }
 q('fieldset').disabled=false
 new ResizeObserver(queue).observe(q('.packPair'))
 update()
}
