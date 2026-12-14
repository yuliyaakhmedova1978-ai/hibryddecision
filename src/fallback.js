export function fallback(view,controls){
 const scene=document.createElement('div')
 scene.className='pack'
 view.replaceChildren(scene)
 for(let i=0;i<28;i++){
 let cell=document.createElement('div')
 cell.className='cell'
 for(let face of ['rotateY(90deg) translateZ(4px)','rotateY(-90deg) translateZ(4px)','translateZ(60px)','rotateY(180deg) translateZ(60px)','rotateX(90deg) translateZ(33px)','rotateX(-90deg) translateZ(33px)']){
 let el=document.createElement('div')
 el.style.transform=face
 cell.append(el)
 }
 scene.append(cell)
 }
 let angle=-32,tilt=-24,drag
 function draw(){
 scene.style.transform='scale('+Math.min(view.clientHeight/245,view.clientWidth/(365+controls.querySelector('input').value*2.35))+') rotateX('+tilt+'deg) rotateY('+angle+'deg)'
 Array.from(scene.children).forEach((el,i)=>el.style.transform='translateX('+(i-13.5)*(9+controls.querySelector('input').value*.08)+'px)')
 }
 view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,tilt]}
 view.onpointermove=e=>{if(drag){angle=drag[2]+(e.clientX-drag[0])*.5;tilt=drag[3]-(e.clientY-drag[1])*.5;draw()}}
 view.onlostpointercapture=()=>drag=null
 controls.hidden=false;controls.oninput=draw;controls.querySelector('button').onclick=()=>{angle+=45;draw()}
 new ResizeObserver(draw).observe(view);draw()
}
