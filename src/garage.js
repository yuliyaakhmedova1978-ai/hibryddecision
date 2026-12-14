import {lookup} from './atlas.js'
import {profile,sources} from './hybrid.js'
import {packFor} from './kits.js'
import {identify} from './showroom'
import {fleet} from './fleet'
import {items,wa} from './data'
import {viewer} from './viewer'
const $=s=>document.getElementById(s)
const [make,model,year,version,chem,job,part,units]=['make','model','year','version','chem','job','part','units'].map($)
const view=viewer()

$('customCar').oninput=e=>{
 const value=e.target.value.trim()
 $('customAsk').href=value?wa(value).split(encodeURIComponent('. Model i rocznik: '))[0]:'/kontakt/'
}
const current=()=>fleet[model.value]
const params=new URLSearchParams(location.search)
const seed=fleet.findIndex(f=>f.id===Number(params.get('auto')))
const usa=$('usa'),validMarket=v=>usa.checked||!v.us
usa.checked=!!(fleet[seed]?.versions.every(v=>v.us)||fleet[seed]?.versions[params.get('variant')]?.us)
function system(f,v){
 const spec=profile(f,v)
 $('drive').textContent=(spec.plug?'PHEV • Plug-in':'HEV • Pełna hybryda')+' / '+(v.us?'USA':'Europa')+' / '+year.value
 $('hvtitle').textContent=f.brand+' '+f.model+' '+v.name
 $('factory').textContent=spec.battery
 $('manual').href=sources[f.id]
 $('note').textContent=spec.note
 $('charger').hidden=!spec.plug
 const phases=[
 ['Bateria → falownik → silnik elektryczny','Gdy pozwalają na to temperatura i stan naładowania, auto może ruszyć elektrycznie.'],
 ['Silnik spalinowy + napęd elektryczny → koła','Sterownik dobiera udział obu źródeł mocy do zapotrzebowania i stanu pakietu.'],
 ['Koła → generator → falownik → bateria','Podczas zwalniania część energii wraca do pakietu. Przy wysokim naładowaniu odzysk może być ograniczony.'],
 ['Sieć AC → ładowarka → bateria','Ładowanie z gniazda uzupełnia energię na jazdę elektryczną.']]
 const buttons=[...document.querySelectorAll('#flow button')]
 buttons.forEach((b,i)=>{
 b.hidden=i===3&&!spec.plug
 b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));[$('route').textContent,$('power').textContent]=phases[i]}
 })
 buttons[0].click()
}

function fill(e,list,pick){
 e.replaceChildren(...list.map(([value,name])=>new Option(name,value)))
 if(list.some(x=>x[0]==pick))e.value=pick
}
function models(pick){
 fill(model,fleet.flatMap((f,i)=>f.brand===make.value&&f.versions.some(validMarket)?[[i,f.model]]:[]).sort((a,b)=>a[1].localeCompare(b[1])),pick)
 years()
}
function years(){
 const f=current(),all=[]
 for(let n=2026;n>=1997;n--)if(f.versions.some(v=>validMarket(v)&&n>=v.from&&n<=v.to))all.push([n,n])
 fill(year,all,f.model==='Prius'?2013:all[0][0])
 view.shape(f.shape)

 versions()
}
function versions(){
 fill(version,current().versions.flatMap((v,i)=>validMarket(v)&&year.value>=v.from&&year.value<=v.to?[[i,v.name]]:[]))
 change()
}
function change(){

 const f=current(),v=f.versions[version.value]
 system(f,v)
 sync()
 view.car(identify(f,v,+year.value),packFor(f,v),lookup(f,v))
 $('series').textContent=f.brand+' / '+year.value
 $('carname').textContent=f.model+' '+v.name
 $('selection').textContent=make.value+' '+$('carname').textContent+' · '+year.value
 chem.selectedIndex=job.selectedIndex=part.selectedIndex=0
 units.value=1
 quote()
}
function sync(){
 const url=new URLSearchParams({auto:current().id,variant:version.value,year:year.value})
 if(document.querySelectorAll('.modes button')[1].getAttribute('aria-pressed')==='true'||(initial&&params.get('view')==='hv'))url.set('view','hv')
 history.replaceState(null,'','?'+url)
}
function quote(){
 const v=current().versions[version.value],j=job.selectedIndex,k=part.selectedIndex
 const pack=packFor(current(),v)
 const repair=j===1,unknown=/48V|Mild/.test(v.name)
 $('modules').hidden=!repair
 const rate=[0,180,130,250,400][k]
 let sum='Do ustalenia',d='Potwierdź wersję i zakres usługi z serwisem.'
 const valid=!!units.value&&units.checkValidity()&&Number.isSafeInteger(+units.value*200)
 if(j===0&&!unknown){sum='500 zł';d='Diagnostyka baterii z demontażem i montażem. Bez części.'}
 if(repair){
 if(!profile(current(),v).modular)d='Wycena indywidualna po sprawdzeniu konstrukcji baterii.'
 else if(chem.value!=='NiMH'||unknown)d='Ta kalkulacja wymaga potwierdzonej baterii NiMH.'
 else if(!valid)d='Wpisz dodatnią, całkowitą liczbę modułów.'
 else{sum=(500+200*units.value).toLocaleString('pl-PL')+' zł';d='500 zł + '+units.value+' × 200 zł za wymianę modułu. Liczbę modułów potwierdzi serwis.'}
 }
 if(j===2&&v.offer&&chem.value==='NiMH'){sum=items[v.offer][1]+' zł';d='Szacunkowa cena modernizacji NiMH → Li-ion.'}
 if(j===2&&pack&&chem.value==='NiMH'){sum=pack.price.toLocaleString('pl-PL')+' zł';d='Punkt odniesienia: oferta Allegro '+pack.id+' z montażem. Cenę w serwisie i zgodność potwierdzamy osobno.'}
 if(j===2&&chem.value!=='NiMH')d='Modernizacja dotyczy przejścia z NiMH na Li-ion. Potwierdź typ baterii.'
 if(j===4){sum=rate?rate+' zł / szt.':'Zapytaj o cenę';d=k?part.value:'Wybierz część do wyceny.'}
 $('details').textContent=d
 $('cost').textContent=sum
 $('extra').textContent=k?(j!==4?part.value+(rate?' • ok. '+rate+' zł/szt.':' • wycena indywidualna')+'. Cena części poza sumą. ':'')+'Zgodność do sprawdzenia po OEM.':''
 const fields=[$('selection').textContent,'Bateria: '+chem.value,job.value,repair&&valid&&chem.value==='NiMH'?units.value+' szt.':'',k?part.value:''].filter(Boolean)
 $('ask').href=wa(fields.join(' / ')).split(encodeURIComponent('. Model i rocznik: '))[0]
 $('ask').hidden=j===4&&!k
}
make.onchange=()=>models(make.value==='Toyota'?0:fleet.findIndex(f=>f.model==='RX'))
model.onchange=years;year.onchange=versions;version.onchange=change
for(let el of [chem,job,part,units])el.oninput=quote
let initial=true
make.value=fleet[seed]?.brand||'Toyota'
models(fleet[seed]?seed:0)

const quick=$('quick')
let kitsOnly=false
function shortcuts(){
 $('available').textContent=fleet.filter(f=>f.versions.some(validMarket)).length+' modeli • '+fleet.flatMap(f=>f.versions.filter(validMarket)).length+' wersji'
 quick.length=1
 fleet.forEach((f,i)=>f.versions.forEach((v,j)=>{
 const y=f.model==='IS'?2018:v.to
 if(!validMarket(v))return
 if(kitsOnly?!packFor(f,v):!identify(f,v,y))return
 const text=f.brand+' '+f.model+' '+v.name
 quick.add(new Option(text,[i,j,y].join(',')))
 }))
 quick.options[0].textContent=kitsOnly?'Wybierz zestaw…':'Wybierz model…'
}
shortcuts()
$('quickKit').onclick=()=>{
 kitsOnly=!kitsOnly
 $('quickKit').textContent=kitsOnly?'Wszystkie modele 3D':'Zestawy HybridServicePL'
 quick.previousElementSibling.textContent=kitsOnly?'Baterie':'Modele 3D'
 shortcuts()
}
quick.onchange=()=>{
 if(!quick.value)return
 const [i,j,y]=quick.value.split(',')
 make.value=fleet[i].brand;models(i)
 year.value=y;versions();version.value=j;change()
 document.querySelectorAll('.modes button')[kitsOnly?1:0].click()
 quick.selectedIndex=0
}

if(params.has('variant')){
 const i=Number(params.get('variant')),v=current().versions[i]
 if(v&&validMarket(v)){year.value=+params.get("year")>=v.from&&+params.get("year")<=v.to?params.get("year"):v.to;versions();version.value=i;change()}
}
if(params.get('view')==='hv')document.querySelectorAll('.modes button')[1].click()

initial=false
document.querySelectorAll('.modes button').forEach(b=>b.addEventListener('click',sync))
usa.onchange=()=>{
 const i=model.value,y=year.value,j=version.value
 shortcuts();models(i)
 if(model.value===i&&[...year.options].some(o=>o.value===y)){
 year.value=y;versions()
 if([...version.options].some(o=>o.value===j)){version.value=j;change()}
 }
}
