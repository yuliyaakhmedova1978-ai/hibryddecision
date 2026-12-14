import {fleet} from './fleet'
import {packFor} from './kits'
import {wa} from './data'
const $=s=>document.querySelector(s)
const box=$('#agent'),form=$('#sendHD'),log=$('#historyHD')
$('#askHD').onclick=()=>{box.showModal();form.elements[0].focus()}
$('#leaveHD').onclick=()=>box.close()
const norm=s=>s.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9а-яё+]+/g,' ').trim()
function intent(text,weights){
 const scores=Array(7).fill(0)
 for(const word of text.split(' ')){
 const token=' '+word+' ',seen=new Set()
 for(const n of [3,4])for(let i=0;i+n<=token.length;i++){
 const key=token.slice(i,i+n),w=weights[key]
 if(!w||seen.has(key))continue
 seen.add(key);scores.forEach((v,j)=>scores[j]+=w[0]*w[j+1])
 }
 }
 return Math.max(...scores)>7?scores.indexOf(Math.max(...scores)):-1
}
function say(text,href,label,user=false){
 const p=document.createElement('p');p.textContent=text
 if(user)p.className='mine'
 if(href){const a=document.createElement('a');a.textContent=label+' →';a.href=href;p.append(a)}
 log.append(p);log.scrollTop=log.scrollHeight
}
let car,version
const names=fleet.flatMap((f,i)=>f.model.split(' / ').map(s=>[norm(s),i])).sort((a,b)=>b[0].length-a[0].length)
async function answer(raw){
 const q=norm(raw);if(!q)return
 say(raw,null,null,true)
 const weights=(await import('./intent.json')).default
 const match=names.find(([n])=>(' '+q+' ').includes(' '+n+' ')||n.length===2&&new RegExp('(^| )'+n+'[0-9]{3}h').test(q))
 if(match){car=match[1];version=undefined}
 if(car===undefined&&$('#model')){car=+$('#model').value;version=fleet[car].versions[$('#version').value]}
 const year=Number(q.match(/\b(?:19|20)\d\d\b/)?.[0])
 const f=fleet[car]
 if(f){
 const gen=q.match(/\b(i{1,3}|iv|v|[1-5])\b/)?.[1]
 const g=Number(gen)?['','i','ii','iii','iv','v'][+gen]:gen
 if(year||g||match){
 const results=f.versions.filter(v=>(!year||year>=v.from&&year<=v.to)&&(!g||norm(v.name).split(' ')[0]===g))
 version=results.length===1?results[0]:undefined
 }
 }
 const kit=f&&version&&packFor(f,version)
 const name=f?f.brand+' '+f.model+(version?' '+version.name:''):''
 const url='/garaz/?auto='+(f?.id??0)+'&view=hv'+(version?'&variant='+f.versions.indexOf(version):'')
 const type=/\b[pcbu][0-9a-f]{4}\b/.test(q)?2:intent(q,weights)
 if(type===1&&version&&!((await import("./hybrid.js")).profile(f,version).modular))return say("Dla tej baterii wymagana jest indywidualna wycena.",wa(name),"Zapytaj serwis")
 if(type===1)return say('Regeneracja NiMH • 500 zł za diagnostykę z demontażem i montażem + 200 zł za wymieniony moduł. Cena orientacyjna.','/narzedzia/','Oblicz koszt')
 if(type===2)return say('Przygotuj kod błędu i rocznik. Sam kod nie potwierdza konieczności wymiany baterii.','/diagnostyka/','Sprawdź kody')
 if(type===3)return say('Serwis w Warszawie · +48 576 996 964',wa(name||'Diagnostyka'),'Zapytaj na WhatsApp')
 if(type===4)return say(name||'Przykład • Prius III',url,'Zobacz rentgen HV')
 if(type===5)return say('Toyota, Lexus i Motor1','/news/','Auto News')
 if(type===6)return say('Moduły, przekaźniki i sterowniki','/market/','Zobacz części')
 if(kit)return say(name+' • Li-ion '+kit.price+' zł według oferty Allegro. Potwierdź cenę i zgodność po VIN.',url,'Zobacz zestaw')
 if(f&&!version)return say(name+' • podaj rok lub generację. Jeśli wersji jest kilka, wybierz ją w garażu.',url,'Wybierz wersję')
 if(f)return say(name+' • brak potwierdzonej ceny zestawu.',wa(name),'Poproś o wycenę')
 say(type===0?'Do wyceny podaj model i rok, np. Yaris 2016.':'Pomagam dobrać model, znaleźć części i sprawdzić ceny. W sprawach technicznych zapytaj serwis.','/kontakt/','Kontakt')
}
form.onsubmit=e=>{e.preventDefault();answer(form.elements[0].value);form.reset()}
for(const b of document.querySelectorAll('#ideas button'))b.onclick=()=>answer(b.textContent)
if($('#wire'))import('./wire.js')
