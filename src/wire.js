import cache from './headlines.json'
const root=document.querySelector('#wire'),list=root.querySelector('div'),select=root.querySelector('select'),status=root.querySelector('small')
let rows=cache.slice(),count=6,live=[]
function render(){
 const data=rows.filter(x=>!select.value||x[0]===select.value).sort((a,b)=>b[3]-a[3])
 list.replaceChildren(...data.slice(0,count).map(([brand,title,url,date])=>{
 const a=document.createElement('a'),e=document.createElement('em')
 e.textContent=brand+'  /  '+new Date(date).toLocaleDateString('pl-PL')
 a.append(e,document.createTextNode(title+' ↗'));a.href=url;a.target='_blank';a.rel='noopener noreferrer'
 return a
 }))
 root.querySelector('button').hidden=count>=data.length
}
select.onchange=()=>{count=6;render()}
root.querySelector('button').onclick=()=>{count+=6;render()}
render()
async function read(brand){
 const host='https://newsroom.'+brand.toLowerCase()+'.eu/'
 const response=await fetch(host+'feed/',{credentials:'omit',signal:AbortSignal.timeout(10000)})
 if(!response.ok)return
 const xml=new DOMParser().parseFromString(await response.text(),'application/xml')
 const fresh=[...xml.querySelectorAll('item')].map(i=>{
 const get=t=>i.querySelector(t)?.textContent.trim()
 return [brand,get('title'),get('link'),Date.parse(get('pubDate'))]
 }).filter(x=>x[1]&&x[2]?.startsWith(host)&&Number.isFinite(x[3])).slice(0,20)
 if(!fresh.length)return
 rows=rows.filter(x=>x[0]!==brand).concat(fresh);live.push(brand);render()
}
Promise.allSettled(['Toyota','Lexus'].map(read)).then(()=>{
 status.textContent=(live.length?'RSS • '+live.join(' + ')+'. ':'')+'Zapisane wydanie • '+['Toyota','Lexus','Motor1'].filter(b=>!live.includes(b)).join(', ')+'. Nagłówki w języku źródła.'
})
