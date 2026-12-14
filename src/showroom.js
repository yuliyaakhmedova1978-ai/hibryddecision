import generations from './generations.js'
const models={
 "p4": {
  "file": "prius",
  "author": "Open Robotics / OSRF",
  "title": "Prius • model symulacyjny OSRF",
  "axes": [
   -3,
   2,
   1
  ],
  "length": 4.54
 },
 "p3": {
  "file": "goo-opt",
  "id": "aa599d492d3d4618a1bf5f3786e1bbd9",
  "author": "Isidor Goo",
  "title": "Prius III",
  "length": 4.46,
  "axes": [
   1,
   2,
   3
  ]
 },
 "aur": {
  "file": "aur-opt",
  "id": "21b2d277397049879e2756b63199ded8",
  "author": "Lassi Kaukonen",
  "title": "Auris Touring Sports Hybrid 2017",
  "length": 4.59,
  "axes": [
   -3,
   2,
   1
  ]
 },
 "chr": {
  "file": "chr-sm",
  "id": "312877a5f15e48839c8e7d1476f64850",
  "author": "Mi-tO",
  "title": "C-HR 2016",
  "length": 4.36,
  "axes": [
   -3,
   2,
   1
  ]
 },
 "cam": {
  "file": "cam-cut",
  "id": "5acd78901600494e879fc2008a2cd021",
  "author": "TadenStar",
  "title": "Camry V6 • zbliżone nadwozie",
  "length": 4.81,
  "axes": [
   1,
   2,
   3
  ]
 },
 "rav4": {
  "file": "ravscan-cut",
  "id": "9e04a6a785f54571aec514d4d671d017",
  "author": "zdenek.pelant",
  "title": "RAV4 • skan nadwozia",
  "length": 4.57,
  "axes": [
   1,
   2,
   3
  ],
  "sa": true
 },
 "rav5": {
  "file": "rav-sm",
  "id": "9fd277701a2e43d39525734f4144d23c",
  "author": "@TheNumber1kid",
  "title": "RAV4 • nadwozie z dodanymi kołami",
  "length": 4.61,
  "axes": [
   1,
   2,
   3
  ],
  "wheels": [
   -1.39,
   1.3,
   0.374,
   0.84,
   0.17
  ]
 },
 "rx": {
  "file": "rx-opt",
  "id": "40a8a1c9f57f48059db8c6e3c0c3e65b",
  "author": "David_Holiday",
  "title": "RX 450h",
  "length": 4.77,
  "axes": [
   -3,
   2,
   1
  ]
 },
 "is": {
  "file": "is-cut",
  "id": "8e31ccae701843649ae260b0a637b968",
  "author": "Miguel_Estrada",
  "title": "IS 300 F Sport 2018 • zbliżone nadwozie",
  "length": 4.66,
  "axes": [
   1,
   2,
   3
  ]
 },
 "es": {
  "file": "es-opt",
  "id": "ec3a23f5653d44a68b4b2d5d6c3a582b",
  "author": "David_Holiday",
  "title": "ES 350 F Sport 2021 • zbliżone nadwozie",
  "length": 4.96,
  "axes": [
   -3,
   2,
   1
  ]
 },
 "gs": {
  "file": "gs-opt",
  "id": "0bc00c7cd32c4d6da2098fbc2ab1eff0",
  "author": "David_Holiday",
  "title": "GS 300 • zbliżone nadwozie",
  "length": 4.83,
  "axes": [
   -3,
   2,
   1
  ]
 },
 "gs4": {
  "file": "gs4-opt",
  "id": "54fd179cb30a414f81eceeb854343bf3",
  "author": "David_Holiday",
  "title": "GS 350 F Sport 2013 • zbliżone nadwozie",
  "length": 4.85,
  "axes": [
   1,
   2,
   3
  ]
 },
 "lm": {
  "file": "lm-sm",
  "id": "b9e15c00b66f46019319c533b83e15aa",
  "author": "@TheNumber1kid",
  "title": "LM 2022 • 7 miejsc",
  "length": 5.04,
  "axes": [
   3,
   2,
   -1
  ]
 },
 "lx": {
  "file": "lx-sm",
  "id": "e437fb7a54834451b9de0ab5ce89e43a",
  "author": "@TheNumber1kid",
  "title": "LX 600 • zbliżone nadwozie z dodanymi kołami",
  "length": 5.1,
  "axes": [
   3,
   2,
   -1
  ],
  "wheels": [
   -1.48,
   1.38,
   0.415,
   0.91,
   0.23
  ]
 }
}
function original(file,title,length){
 return {file,title:title+' • rekonstrukcja poglądowa',length,author:'HIBRYD DECISION',original:true}
}
import envelopes from './envelopes.js'
export function identify(f,v,year){
 const variant=generations[f.id+"-"+f.versions.indexOf(v)]
 if(variant)return original(variant[0],f.model+" "+v.name,variant[1])
 const known=sourceModel(f,v,year)
 if(known)return known
 const [file,L]=envelopes[f.model]
 return {...original(file,f.model+' · bryła orientacyjna dla rodziny',L),family:true}
}
function sourceModel(f,v,year){
 const n=v.name
 switch(f.model){
 case 'Yaris':return v.offer==='2'?original('nhp130','Yaris III',3.95):null
 case 'CT':return original('ct200','CT 200h',4.32)
 case 'Auris':return n.startsWith('II ')?original('auris2','Auris II',4.33):null
 case 'Prius':return v.offer==='0'?original('nhw20','Prius II',4.45):v.offer==='1'?models.p3:n.startsWith('IV ')?models.p4:null
 case 'Auris Touring Sports':return models.aur
 case 'C-HR':return n.startsWith('I ')?models.chr:null
 case 'Camry':return n.startsWith('XV40')?models.cam:null
 case 'RX':return v.offer==='4'?models.rx:null
 case 'IS':return year>=2017&&year<=2020?models.is:null
 case 'RAV4':return n.startsWith('V ')?models.rav5:n.startsWith('IV ')?models.rav4:null
 case 'GS':return n.startsWith('III ')?models.gs:models.gs4
 case 'ES':return n.startsWith('VII ')?models.es:null
 case 'LM':return n==='300h'?models.lm:null
 case 'LX':return models.lx
 default:return null
 }
}
export function credit(m){
 const bar=document.getElementById('real')
 bar.hidden=!m
 if(!m)return
 document.getElementById('modelTitle').textContent=m.title
 document.getElementById('by').hidden=!!m.original
 if(m.original)return
 document.getElementById('credit').textContent=m.author
 document.getElementById('source').href=m.id?'https://sketchfab.com/models/'+m.id:'https://github.com/osrf/car_demo/tree/master/prius_description'
 const a=document.getElementById('lic')
 a.textContent=m.sa?'CC BY-SA 4.0':m.id?'CC BY 4.0':'Apache 2.0'
 a.href=m.sa?'https://creativecommons.org/licenses/by-sa/4.0/':m.id?'https://creativecommons.org/licenses/by/4.0/':'/models/apache.txt'
}
