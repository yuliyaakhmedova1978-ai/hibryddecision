import assert from 'node:assert/strict'
import {fleet} from '../src/fleet.js'
import {items} from '../src/data.js'
import {drawCar} from '../src/vehicle.js'
const nums=(...a)=>a.forEach(n=>assert.ok(Number.isFinite(n)))
const gradient=()=>({addColorStop(){}})
const ctx=new Proxy({measureText:t=>({width:t.length*7}),moveTo:nums,lineTo:nums,createLinearGradient:gradient,createRadialGradient:gradient},{get:(t,k)=>t[k]??(()=>{})})
let variations=0,frames=0
for(const f of fleet){
 assert.ok(f.model&&f.brand&&f.versions.length)
 for(const v of f.versions){
 assert.ok(v.from>=1997&&v.to<=2026&&v.from<=v.to&&v.name)
 if(v.offer)assert.ok(items[v.offer][1])
 variations++
 }
}
for(const shape of new Set(fleet.map(f=>f.shape)))for(const xray of [true,false])for(let i=0;i<24;i++){
 drawCar(ctx,{shape,xray,az:i*Math.PI/12,el:i/16,zoom:1,paint:'#aabbcc',layers:[true,true,true],w:390,h:380,alpha:.22})
 frames++
}
console.log(fleet.length,variations,frames)
import {readFileSync,existsSync} from 'node:fs'
import {identify} from '../src/showroom.js'
import {packFor,getKit} from '../src/kits.js'
const files=new Set(),offers=new Set()
let supported=0
for(const f of fleet)for(const v of f.versions){
 let found=false
 for(let year=v.from;year<=v.to;year++){
 const m=identify(f,v,year)
 if(!m)continue
 found=true
 if(files.has(m.file))continue
 files.add(m.file)
 const binary=readFileSync('public/models/'+m.file+'.glb')
 assert.equal(binary.toString('utf8',0,4),'glTF')
 assert.equal(binary.length,binary.readUInt32LE(8))
 assert.equal(binary.readUInt32LE(4),2)
 const info=JSON.parse(binary.toString('utf8',20,20+binary.readUInt32LE(12)))
 assert.ok(info.meshes.length&&m.author)
 assert.ok(!info.images?.some(x=>x.uri))
 }
 supported+=Number(found)
 const pack=packFor(f,v)
 if(!pack)continue
 for(const kit of pack.alternative?[pack,getKit(7)]:[pack]){
 offers.add(kit.id)
 for(const photo of kit.images)assert.ok(existsSync('public/models/'+photo+'.webp'))
 for(const focus of [true,false])for(let i=0;i<12;i++)
 drawCar(ctx,{shape:f.shape,xray:true,az:i*.535,el:i*.12,zoom:1,paint:'#aabbcc',layers:[true,true,true],w:390,h:380,alpha:.22,kit,focus})
 }
}
assert.equal(offers.size,7)
import {profile,sources} from '../src/hybrid.js'
assert.equal(supported,variations);assert.equal(fleet.length,32)
for(const f of fleet)for(const v of f.versions){
 const p=profile(f,v)
 assert.ok(p.note&&p.battery&&sources[f.id],f.model)
 assert.ok(!/48V|Mild|Axio/.test(v.name))
 if(p.plug)assert.ok(!p.modular)
}
assert.equal(new Set(fleet.map(f=>f.id)).size,fleet.length)
console.log('Europe',fleet.filter(f=>f.versions.some(v=>!v.us)).length,fleet.flatMap(f=>f.versions.filter(v=>!v.us)).length)
console.log({supported,models:files.size,offers:offers.size})
import {lookup} from '../src/atlas.js'
const photos=JSON.parse(readFileSync('src/photos.json'))
const profiles=fleet.flatMap(f=>f.versions.map(v=>lookup(f,v)))
const used=new Set(profiles.flatMap(p=>[p.body,p.cabin]).filter(id=>id!=null))
for(const id of used){
 const [author,license,,source]=photos[id]
 assert.ok(author&&license&&source.startsWith('https://commons.wikimedia.org/'))
 assert.equal(readFileSync('public/gallery/'+id+'.webp').toString('ascii',8,12),'WEBP')
}
console.log('Photos',used.size,'Unused',Object.keys(photos).filter(x=>!used.has(+x)))
for(const field of ['body','cabin','zone','link'])console.log(field,profiles.filter(p=>p[field]!=null).length)

import {priusPack} from '../src/priusPack.js'
for(const lithium of [true,false]){
 const parts=priusPack(lithium).children
 assert.ok(parts.some(m=>m.userData.lid))
 assert.ok(parts.some(m=>m.userData.shift[1]<0))
 assert.equal(parts.filter(m=>m.geometry.parameters.width===.149).length,lithium?0:28)
 assert.equal(parts.filter(m=>m.geometry.parameters.width===2.17).length,lithium?4:0)
 for(const m of parts){
  assert.ok(m.userData.shift.every(Number.isFinite))
  assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
 }
}
console.log('Prius III Li-ion and NiMH meshes OK')
