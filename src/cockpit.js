// Parametric exhibition cutaway. Approximate, no OEM geometry.
export async function cockpit(info){
 const {Mesh,Group,MeshStandardMaterial,BoxGeometry,TorusGeometry,CylinderGeometry}=await import('three')
 const {RoundedBoxGeometry}=await import('three/addons/geometries/RoundedBoxGeometry.js')
 const scene=new Group(),lux=info.brand==='Lexus',tall='sv'.includes(info.shape)
 const sport=info.shape==='c',base=tall?.13:0
 const leather=lux?0x9c533e:sport?0x923023:0x35414f,black=0x171d24,grey=0x586673,trim=0xb7c6d0,ice=0x71dfff
 function add(g,color,x,y,z,rz=0){
 const m=new Mesh(g,new MeshStandardMaterial({color}))
 m.position.set(x,y+base,z);m.rotation.z=rz;scene.add(m);return m
 }
 function box(x,y,z,l,h,w,c,r=0,a=0){return add(r?new RoundedBoxGeometry(l,h,w,2,r):new BoxGeometry(l,h,w),c,x,y,z,a)}
 box(0,.1,0,2.52,.1,1.63,black,.046)
 for(const d of [-1,1]){
 const z=d*.434
 box(.83,.31,z,.55,.18,.735,leather,.082)
 box(1.09,.61,z,.18,.67,.734,leather,.08,-.13)
 box(1.14,1,z,.16,.21,.33,black,.058)
 box(-.07,.31,z,.59,.19,.542,leather,.075)
 box(.16,.595,z,.17,.67,.54,leather,.076,-.182)
 for(let k of [-1,1]){
 box(.084,.59,z+k*.22,.204,.64,.117,leather,.055,-.182)
 box(.229,.967,z+k*.071,.02,.17,.02,trim)
 box(-.098,.386,z+k*.21,.48,.088,.09,leather,.043)}
 box(.239,1.06,z,.178,.225,.33,leather,.071,-.145)
 for(let i=0;i<8;i++)box(.048+i*.011,.46+i*.056,z,.012,.007,.302,grey)
 box(.08,.38,d*.8,2.29,.49,.055,black,.02)
 box(.08,.56,d*.768,2.25,.012,.017,ice)
 box(-.32,.42,d*.742,.46,.05,.083,leather,.02)
 }
 box(-.999,.654,0,.49,.34,1.584,black,.11)
 box(-.753,.687,0,.032,.039,1.512,trim,.014)
 box(-.75,.65,0,.016,.009,1.5,ice)
 box(-.81,.847,info.id===0?0:.408,.181,.144,.49,grey,.045)
 box(-.715,.853,info.id===0?0:.408,.013,.082,.406,0x0d3342)
 box(-.719,.721,0,.109,.33,.417,black,.026,-.16)
 box(-.659,.757,0,.012,.195,.369,0x103953,0,-.16)
 for(let i=0;i<5;i++)box(-.638-i*.005,.69+i*.031,-.04,.009,.009,.13+i*.026,i===2?0xff721d:ice)
 box(-.21,.34,0,1.1,.28,.233,black,.065)
 box(.081,.495,0,.45,.087,.22,leather,.028)
 for(let x of [-.24,-.39])add(new CylinderGeometry(.06,.06,.02,24),grey,x,.487,0)
 const wheel=add(new TorusGeometry(.177,.019,10,48),black,-.529,.728,.424)
 wheel.rotation.y=Math.PI/2
 box(-.529,.728,.424,.044,.031,.318,trim)
 box(-.529,.652,.424,.04,.144,.027,trim)
 box(-.522,.728,.424,.078,.115,.143,black,.032)
 return scene
}
