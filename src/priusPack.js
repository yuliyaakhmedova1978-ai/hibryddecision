import {Group,Mesh,MeshBasicMaterial,BoxGeometry,CylinderGeometry,TubeGeometry,CatmullRomCurve3,Vector3} from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

export function priusPack(lithium){
 const scene=new Group(), steel=0x9ca5ab, edge=0xc4c9c9, base=0x515969, black=0x1d2126, orange=0xf15b13
 let shift=[0,-.96,0],lid=false
 function add(g,color,x,y,z){
  const m=new Mesh(g,new MeshBasicMaterial({color}))
  m.position.set(x,y,z);m.userData={shift,lid};scene.add(m);return m
 }
 function box(x,y,z,w,h,d,c,r=0){
  return add(r?new RoundedBoxGeometry(w,h,d,1,r):new BoxGeometry(w,h,d),c,x,y,z)
 }
 function bolt(x,y,z,r=.036,c=edge){
  add(new CylinderGeometry(r,r,.044,6),c,x,y,z)
 }
 function tube(points,r,c){
  const line=new CatmullRomCurve3(points.map(p=>new Vector3(...p)))
  add(new TubeGeometry(line,points.length*4,r,8),c,0,0,0)
 }
 box(0,.08,0,6,.16,2.2,steel,.045)
 box(0,.17,0,5.88,.07,2.07,base)
 for(const d of [-1,1]){
  box(0,.29,d*1.065,6,.37,.075,steel)
  box(0,.48,d*1.09,6,.04,.16,edge)
  box(d*2.965,.29,0,.07,.37,2.13,steel)
  for(let i=-3;i<=3;i++)bolt(i*.94,.51,d*1.1,.033,base)
  for(let i=-2;i<=2;i++)box(i*1.1,.02,d*.55,.08,.04,.9,base)
 }
 shift=[-1.08,.22,0]
 box(-2.28,.39,0,1.28,.38,1.97,black,.05)
 box(-2.55,.69,-.45,.65,.36,.83,edge,.035)
 for(let i=0;i<8;i++)box(-2.8+i*.072,.9,-.45,.031,.072,.76,steel)
 for(let i=0;i<3;i++){
  box(-2.43+i*.31,.68,.45,.28,.31,.51,0x303439,.034)
  box(-2.43+i*.31,.84,.45,.18,.01,.23,0xe3dec9)
  bolt(-2.43+i*.31,.86,.27)
 }
 box(-1.85,.68,-.46,.36,.25,.79,base)
 box(-2.71,.69,.8,.42,.24,.21,orange)
 if(lithium){
  for(const d of [-1,1]){
   const z=.513*d
   for(const side of [-1,1]){
    const x=.66+side*1.11
    shift=[.45+side*.28,0,d*.43]
    box(x,.49,z,2.18,.56,.931,black,.042)
    for(let i=0;i<12;i++)box(x-.99+i*.18,.515,z,.163,.49,.95,0x545e68)
    box(x,.76,z,2.14,.048,.90,steel)
    shift=[.45+side*.28,1.16,d*.43]
    box(x,.827,z,2.17,.145,.934,orange,.045)
    box(x,.904,z,1.93,.017,.24,0xbbbab2)
    box(x+.55,.916,z,.42,.01,.18,0xeae5d8)
    for(const t of [-1,1]){
     for(let k=0;k<8;k++)box(x-.92+k*.26,.905,z+t*.335,.018,.014,.206,0xd6460c)
     for(const j of [-1,1])bolt(x+.992*j,.919,z+t*.36)
    }
   }
   shift=[.2,1.52,d*.45]
   tube([[-2.5,.87,d*.13],[-2.08,1.03,d*.68],[-1.58,.95,d*.93],[-.85,.95,d*.95]],.043,d>0?orange:0xc52f16)
   tube([[2.64,.94,z],[2.84,.93,z],[2.84,.92,.16*d],[2.57,.96,.04*d]],.038,black)
  }
  shift=[.14,1.52,0]
  tube([[-2.65,.96,-.73],[-2.08,1.04,-.83],[-1.61,.98,-.28],[-1.36,.96,0],[1,.96,0],[2.59,.96,0]],.04,black)
 }else{
  for(let i=0;i<28;i++){
   const x=.66+(i-13.5)*.154
   shift=[.56+(i-13.5)*.069,.06,0]
   box(x,.567,0,.149,.71,1.91,0x92979a,.014)
   for(let j=-2;j<=2;j++)box(x,.932,j*.352,.086,.022,.298,0x555b60)
   for(let d of [-1,1]){
    box(x,.6,d*.96,.116,.52,.025,0x666d71)
    bolt(x,.967,d*.788,.042,black)
   }
  }
  for(const d of [-1,1]){
   shift=[.56+d*1.18,.06,0]
   box(.66+2.22*d,.59,0,.119,.774,1.98,0xd2c7a6,.035)
   shift=[.56,1.05,d*.26]
   tube([[-1.62,1,.42*d],[2.94,1,.42*d]],.046,black)
   for(const x of [-1.57,2.91])bolt(x,1.043,.42*d)
  }
 }
 lid=true;shift=[0,2.4,0]
 box(.66,1.125,0,4.65,.085,2.18,steel,.04)
 for(let i=-3;i<=3;i++)box(.66+i*.62,1.176,0,.11,.044,1.88,edge,.02)
 for(let d of [-1,1]){
  box(.66,.8,d*1.087,4.65,.64,.04,steel)
  box(.66,.49,d*1.127,4.65,.034,.114,edge)
 }
 box(2.98,.8,0,.04,.64,2.16,steel)
 box(-.84,1.207,-.33,1.09,.025,.75,0xe0ded6)
 box(-.84,1.222,-.6,.98,.014,.07,orange)
 return scene
}
