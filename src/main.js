if(location.pathname==='/'){
 const route={uslugi:'/garaz/',oferta:'/market/',bledy:'/diagnostyka/',faq:'/centrum-hybryd.html'}[location.hash.slice(1)]
 if(typeof route==='string')location.replace(route)
}
import {fleet} from './fleet'
import {createIcons,Car,Phone,Menu,Search,ArrowRight,ArrowUpRight,ShoppingBag,Activity,Box,Calculator} from 'lucide'
import {sections,items,codes,label} from './data'
createIcons({icons:{Car,Phone,Menu,Search,ArrowRight,ArrowUpRight,ShoppingBag,Activity,Box,Calculator}})
const $=s=>document.querySelector(s)
$('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('nav').classList.toggle('open'))
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
const q=$('#q'),r=$('#results')
if(q){
const links=[...sections.map(([k,t,d])=>[t+' · '+d,'/'+k+'/']),...items.map(([t,c,k],i)=>[t+' · '+k,'/market/#item'+i]),...fleet.map((f,i)=>[f.brand+' '+f.model+' · Garaż 3D','/garaz/?auto='+f.id]),...codes.map(k=>[label(k),'https://hibryd.pl/'+k+'.html'])]
const norm=t=>t.toLowerCase().replace(/prius 3/g,'prius iii').replace(/prius 2/g,'prius ii').normalize('NFD').replace(/[^a-z0-9]/g,'')
let version=0,search
async function show(){
 const n=++version,v=q.value.trim()
 let hits=links.filter(([t])=>norm(t).includes(norm(v))).slice(0,7)
 function render(){
 r.replaceChildren(...hits.map(([t,url])=>{let a=document.createElement('a');a.textContent=t;a.href=url;return a}))
 if(!hits.length)r.textContent='Brak wyników. Spróbuj podać model lub kod.'
 r.hidden=false
 }
 render()
 if(v.length<2||hits.length>=6)return
 try{
 const path='/pagefind/pagefind.js'
 search??=import(/* @vite-ignore */path)
 let data=await (await search).search(v)
 for(let row of data.results.slice(0,3)){
 let {url}=await row.data(),s=sections.find(([k])=>url.includes('/'+k+'/'))
 if(s&&!hits.some(x=>x[1]===url))hits.push([s[1],url])
 }
 if(n===version)render()
 }catch{}
}
q.oninput=q.onfocus=show
$('form').onsubmit=e=>{e.preventDefault();if(!r.hidden&&r.firstElementChild)r.firstElementChild.click();else show()}
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{q.value=b.textContent;q.focus();show()})
function close(){version++;r.hidden=true}
document.addEventListener('focusin',e=>{if(!e.target.closest('form'))close()})
document.addEventListener('click',e=>{if(!e.target.closest('form,.chips'))close()})
q.onkeydown=e=>{if(e.key==='Escape')close();if(e.key==='ArrowDown')r.firstElementChild?.focus()}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)import('gsap').then(({gsap})=>gsap.from('.cards a',{y:12,stagger:.06,duration:.45}))
}
document.querySelectorAll('.chips [aria-pressed]').forEach((b,i)=>b.onclick=()=>{
document.querySelectorAll('.chips [aria-pressed]').forEach(a=>a.setAttribute('aria-pressed',a===b))
document.querySelectorAll('[data-type]').forEach(a=>a.hidden=i&&a.dataset.type!==b.textContent)
})
document.querySelectorAll('article > output:not(#cost)').forEach((o,i)=>{
let box=o.parentNode
box.oninput=()=>{
let fields=[...box.querySelectorAll('input')], [a,b,c]=fields.map(x=>x.valueAsNumber)
o.textContent=fields.every(x=>x.checkValidity()&&x.value!=='')?(i?500+a*200:a*b*c/100).toLocaleString('pl-PL',{style:'currency',currency:'PLN'}):'Sprawdź dane'
}
box.oninput()
})
if($('#start'))$('#start').onclick=async e=>{
let button=e.currentTarget;button.disabled=true;button.textContent="Ładowanie 3D…"
try{(await import('./lab')).run($('#view'),$('#controls'));button.hidden=true}
catch{(await import('./fallback')).fallback($('#view'),$('#controls'));button.hidden=true}
}

const library=$('#knowledge')
if(library){
 const field=library.querySelector('input')
 field.oninput=()=>{
 const terms=field.value.toLowerCase().trim().split(/\s+/)
 let count=0
 for(const a of library.querySelectorAll('.grid a')){
 a.hidden=!terms.every(t=>a.textContent.toLowerCase().includes(t))
 if(!a.hidden) count++
 }
 library.querySelector('output').textContent=count?'Wyniki: '+count:'Brak wyników. Spróbuj np. P0A80 lub Prius.'
 }
 field.oninput()
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('nav').classList.contains('open')){
 $('#menu').click();$('#menu').focus()
 }
})
