import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
export function run(view,controls){
 const renderer=new T.WebGLRenderer({antialias:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.1,100)
 const orbit=new OrbitControls(camera,renderer.domElement)
 orbit.enablePan=false;orbit.minDistance=5;orbit.maxDistance=30
 scene.background=new T.Color(0x0b1017)
 scene.add(new T.HemisphereLight(0xffffff,0x5778ab,2))
 const light=new T.DirectionalLight(0xffe6cc,3);light.position.set(3,6,5);scene.add(light)
 const pack=new T.Group();scene.add(pack)
 function box(parent,size,color,x,y,z){
 let mesh=new T.Mesh(new T.BoxGeometry(...size),new T.MeshStandardMaterial({color,metalness:.28,roughness:.48}))
 mesh.position.set(x,y,z);parent.add(mesh)
 }
 for(let i=0;i<28;i++){
 let cell=new T.Group();pack.add(cell)
 box(cell,[.19,1.3,2.7],0xb8c5d5,0,0,0)
 for(let z of [-1,1])box(cell,[.14,.16,.22],z*(i%2?1:-1)>0?0xff6500:0x168cff,0,.73,z)
 }
 const render=()=>renderer.render(scene,camera)
 orbit.addEventListener('change',render)
 function layout(){
 const gap=controls.querySelector('input').value/600
 pack.children.forEach((c,i)=>c.position.x=(i-13.5)*(.22+gap))
 camera.aspect=view.clientWidth/view.clientHeight
 camera.position.set(5,6,10).multiplyScalar((1+gap*3)/Math.min(1,camera.aspect))
 camera.updateProjectionMatrix();renderer.setSize(view.clientWidth,view.clientHeight);orbit.update();render()
 }
 view.replaceChildren(renderer.domElement);controls.hidden=false
 controls.oninput=layout;controls.querySelector('button').onclick=()=>{pack.rotation.y+=Math.PI/4;render()}
 new ResizeObserver(layout).observe(view);layout()
}
