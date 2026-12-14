import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
export function run(view,controls){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.8))
 renderer.toneMapping=T.ACESFilmicToneMapping
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,100)
 const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer)
 scene.environment=pmrem.fromScene(room,.05).texture
 room.dispose();pmrem.dispose()
 const orbit=new OrbitControls(camera,renderer.domElement)
 orbit.enablePan=false;orbit.minDistance=4;orbit.maxDistance=40
 camera.position.set(4,5.5,9)
 for(const [x,y,z,color,power] of [[4,4,3,0xffeee0,2],[-5,1,1,0x369aff,4],[2,2,-6,0xff5605,5]]){
 const key=new T.DirectionalLight(color,power)
 key.position.set(x,y,z);scene.add(key)
 }
 const pack=new T.Group();scene.add(pack)
 const metal=(color,metalness=.7,roughness=.28,emissive=0)=>new T.MeshStandardMaterial({color,metalness,roughness,emissive})
 const dark=metal(0x192331),silver=metal(0xb1c4d5),copper=metal(0xe06924,.8),fire=metal(0xff6909,.42,.3,0x9a2100),ice=metal(0x28baff,.4,.3,0x0052b8)
 const cell=new T.Group()
 function part(geometry,material,x,y,z){
 const m=new T.Mesh(geometry,material)
 m.position.set(x,y,z);cell.add(m);return m
 }
 const box=(dims,...args)=>part(new RoundedBoxGeometry(...dims,1,.018),...args)
 box([.206,1.44,2.7],dark,0,0,0)
 box([.194,1.26,2.74],silver,0,0,0)
 box([.201,.055,2.66],silver,0,.739,0)
 for(let z of [-1,1]){
 box([.197,.12,.038],fire,0,.46,z*1.371)
 box([.19,.075,.36],dark,0,.798,z*1.03)
 part(new T.CylinderGeometry(.076,.076,.085,16),copper,0,.875,z*1.03)
 part(new T.CylinderGeometry(.059,.059,.045,6),silver,0,.936,z*1.03)
 }
 for(let i=0;i<28;i++){
 const c=cell.clone()
 pack.add(c)
 for(let z of [-1,1]){
 const band=new T.Mesh(new T.BoxGeometry(.185,.025,.27),z*(i%2?1:-1)>0?fire:ice)
 band.position.set(0,.777,.64*z);c.add(band)
 }
 }
 const end=new T.Group()
 function endPart(geom,mat,x,y,z){const obj=new T.Mesh(geom,mat);obj.position.set(x,y,z);end.add(obj);return obj}
 endPart(new RoundedBoxGeometry(.13,1.58,2.9,2,.055),dark,0,0,0)
 endPart(new RoundedBoxGeometry(.07,1.34,2.64,2,.035),silver,.07,0,0)
 for(let i=-5;i<=5;i++)endPart(new T.BoxGeometry(.04,1.12,.098),dark,.11,0,i*.197)
 for(let z of [-1,1])for(let y of [-1,1])endPart(new T.CylinderGeometry(.08,.08,.07,6),copper,.12,y*.65,z*1.26).rotation.z=Math.PI/2
 const other=end.clone();other.rotation.y=Math.PI;scene.add(end,other)
 const render=()=>renderer.render(scene,camera)
 orbit.addEventListener('change',render)
 function layout(){
 const step=.222+controls.querySelector('input').value*.00185
 pack.children.forEach((c,i)=>c.position.x=(i-13.5)*step)
 end.position.x=14*step+.09;other.position.x=-end.position.x
 const w=view.clientWidth,h=view.clientHeight
 if(!w||!h)return
 camera.aspect=w/h
 camera.position.setLength(Math.max(8.7,Math.hypot(end.position.x,1.6)*3.58/Math.min(1.48,camera.aspect)))
 camera.updateProjectionMatrix();renderer.setSize(w,h);orbit.update();render()
 }
 view.replaceChildren(renderer.domElement);controls.hidden=false
 controls.oninput=layout
 controls.querySelector('button').onclick=()=>{camera.position.applyAxisAngle(new T.Vector3(0,1,0),Math.PI/4);orbit.update();render()}
 new ResizeObserver(layout).observe(view);layout()
}
