import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
// GLB geometry stays local. Rasterize the orthographic view with a depth buffer
// so phones without WebGL get identical camera controls and HV registration.
export async function loadMesh({file,axes=[1,2,3],length=4.46,light=1,wheels,cockpit}){
 const {scene}=cockpit?{scene:cockpit}:await new GLTFLoader().loadAsync('/models/'+file+'.glb')
 scene.updateMatrixWorld(true)
 const meshes=[],min=[Infinity,Infinity,Infinity],max=min.map(x=>-x),maps=new Map()
 scene.traverse(obj=>{
  if(!obj.isMesh)return
  const g=obj.geometry.applyMatrix4(obj.matrixWorld),m=obj.material
  const p=g.attributes.position.array,n=g.attributes.normal?.array
  const pos=new Float32Array(p.length),norm=new Float32Array(p.length)
  for(let i=0;i<p.length;i+=3)for(let k=0;k<3;k++){
   let axis=axes[k],ix=i+Math.abs(axis)-1,a=p[ix]*Math.sign(axis)
   pos[i+k]=a;norm[i+k]=n?n[ix]*Math.sign(axis):0
   min[k]=Math.min(a,min[k]);max[k]=Math.max(a,max[k])
  }
  const image=m.map?.image
  if(image&&!maps.has(image)){
   const canvas=document.createElement('canvas'),s=Math.min(1,1536/Math.max(image.width,image.height))
   canvas.width=image.width*s;canvas.height=image.height*s
   const c=canvas.getContext('2d');c.drawImage(image,0,0,canvas.width,canvas.height)
   maps.set(image,c.getImageData(0,0,canvas.width,canvas.height))
  }
  let color=m.color.clone().convertLinearToSRGB().toArray().map(x=>255*x)
  if(/glass|windows/i.test(m.name))color=[34,58,77]
  meshes.push({shift:obj.userData.shift,lid:obj.userData.lid,pos,norm,screen:new Float32Array(pos.length),uv:g.attributes.uv?.array,map:maps.get(image),color,indices:g.index?.array||Uint32Array.from({length:p.length/3},(_,i)=>i)})
 })
 if(!meshes.length)throw Error('Missing mesh')
 const factor=length/(max[0]-min[0]),center=min.map((x,k)=>k===1?x:(x+max[k])/2)
 for(let m of meshes)for(let i=0;i<m.pos.length;i++)m.pos[i]=(m.pos[i]-center[i%3])*factor
 if(wheels){
 const [front,rear,radius,offset,lift]=wheels
 for(const m of meshes)for(let i=1;i<m.pos.length;i+=3)m.pos[i]+=lift
 const {CylinderGeometry,BoxGeometry}=await import('three')
 const add=(g,color)=>{
 const pos=g.attributes.position.array
 meshes.push({pos,norm:g.attributes.normal.array,indices:g.index.array,screen:new Float32Array(pos.length),color})
 }
 for(const x of [front,rear])for(const d of [-1,1]){
 const cylinder=(r,width,z,color)=>add(new CylinderGeometry(radius*r,radius*r,width,36).rotateX(Math.PI/2).translate(x,radius,d*(offset+z)),color)
 cylinder(1,.234,0,[21,24,29]);cylinder(.71,.02,.117,[172,181,189]);cylinder(.64,.02,.12,[26,30,38])
 for(let i=0;i<10;i++){
 const a=i*Math.PI/5
 add(new BoxGeometry(.036,radius*.61,.018).rotateZ(-a).translate(x+.34*radius*Math.sin(a),radius+.34*radius*Math.cos(a),d*(offset+.14)),[185,194,204])
 }
 cylinder(.19,.035,.149,[122,135,150])
 }
 }
 const canvas=document.createElement('canvas'),context=canvas.getContext('2d')
 let buf,depth
 return function render(ctx,{w,h,az,el,scale,cy,paint,alpha,xray,moving,spread=0,lid=false}){
 const ratio=Math.min(devicePixelRatio,moving?820/w:1550/w,Math.sqrt(1500000/w/h))
 const W=Math.round(w*ratio),H=Math.round(h*ratio)
 if(W<1||H<1)return
 if(canvas.width!==W||canvas.height!==H||!buf){
 canvas.width=W;canvas.height=H;buf=context.createImageData(W,H);depth=new Float32Array(W*H)
 }
 const pixels=buf.data
 pixels.fill(0);depth.fill(-Infinity)
 const C=Math.cos(az),S=Math.sin(az),U=Math.cos(el),V=Math.sin(el),f=ratio*scale
 const [red,green,blue]=paint.slice(1).match(/../g).map(a=>parseInt(a,16)/195)
 for(const {pos,norm,screen:q,indices:I,uv,map,color,shift,lid:cover} of meshes){
 if(cover&&!lid)continue
 const mx=shift?shift[0]*spread:0,my=shift?shift[1]*spread:0,mz=shift?shift[2]*spread:0
 for(let i=0;i<pos.length;i+=3){
 let x=pos[i]+mx,y=pos[i+1]-.66+my,z=pos[i+2]+mz,z1=z*C-x*S
 q[i]=W*.5+f*(x*C+z*S);q[i+1]=cy*ratio+f*(z1*V-y*U);q[i+2]=y*V+z1*U
 }
 for(let i=0;i<I.length;i+=3){
 const a=3*I[i],b=3*I[i+1],d=3*I[i+2],x=q[a],y=q[a+1]
 const bx=q[b]-x,by=q[b+1]-y,dx=q[d]-x,dy=q[d+1]-y,det=bx*dy-by*dx
 if(Math.abs(det)<.001)continue
 const x0=Math.max(0,Math.ceil(Math.min(x,q[b],q[d]))),x1=Math.min(W-1,Math.floor(Math.max(x,q[b],q[d])))
 const y0=Math.max(0,Math.ceil(Math.min(y,q[b+1],q[d+1]))),y1=Math.min(H-1,Math.floor(Math.max(y,q[b+1],q[d+1])))
 const ua=I[i]*2,ub=I[i+1]*2,ud=I[i+2]*2
 for(let py=y0;py<=y1;py++)for(let px=x0;px<=x1;px++){
 const j=((px-x)*dy-(py-y)*dx)/det,k=((py-y)*bx-(px-x)*by)/det,l=1-j-k
 if(j<-.00001||k<-.00001||l<-.00001)continue
 const pixel=py*W+px,z=q[a+2]*l+q[b+2]*j+q[d+2]*k
 if(z<=depth[pixel])continue
 depth[pixel]=z
 let r=color[0],g=color[1],b0=color[2]
 if(map&&uv){
 const tx=uv[ua]*l+uv[ub]*j+uv[ud]*k,ty=uv[ua+1]*l+uv[ub+1]*j+uv[ud+1]*k
 const ix=4*((((ty-Math.floor(ty))*map.height)|0)*map.width+(((tx-Math.floor(tx))*map.width)|0))
 r=map.data[ix];g=map.data[ix+1];b0=map.data[ix+2]
 }
 const nx=norm[a]*l+norm[b]*j+norm[d]*k,ny=norm[a+1]*l+norm[b+1]*j+norm[d+1]*k,nz=norm[a+2]*l+norm[b+2]*j+norm[d+2]*k
 const side=nx*C+nz*S,toward=nz*C-nx*S
 const reflected=2*(ny*V+toward*U)*ny-V
 const band=Math.exp(-Math.abs(reflected-.44)*32)*68+Math.exp(-Math.abs(reflected-.08)*45)*32
 const gloss=(r>35&&Math.abs(r-g)+Math.abs(g-b0)<72?band:0)+Math.pow(Math.max(0,ny*.68+toward*.73),24)*56
 const lum=(.73+.36*Math.max(-.8,ny)+.16*Math.abs(side)+.16*toward)*light
 if(file==="gs4-opt"&&r>118&&g<60&&b0<60)r=g=b0=68
 if(file==="lm-sm"&&r>120&&b0>120&&g<90)r=g=b0=173
 const mask=pos[a+1]>.32&&Math.abs(r-g)+Math.abs(g-b0)<65&&r>40
 const p=pixel*4
 pixels[p]=r*lum*(mask?red:1)+gloss+Math.max(0,side-.7)*56
 pixels[p+1]=g*lum*(mask?green:1)+gloss
 pixels[p+2]=b0*lum*(mask?blue:1)+gloss+8
 pixels[p+3]=255
 }
 }
 }
 if(xray){
 // Depth and material contours follow the actual projected mesh.
 for(let i=0;i<depth.length;i++){
 const z=depth[i];if(z===-Infinity)continue
 const j=i*4,t=pixels[j]
 const silhouette=depth[i+1]===-Infinity||depth[i+W]===-Infinity||depth[i-1]===-Infinity||depth[i-W]===-Infinity
 const edge=silhouette||Math.abs(depth[i+1]-z)>.033||Math.abs(depth[i+W]-z)>.033||Math.abs(t-pixels[j+4])>36||Math.abs(t-pixels[j+W*4])>36
 pixels[j]=edge?255:Math.min(186,42+t*.54)
 pixels[j+1]=silhouette?168:edge?99:22+t*.16
 pixels[j+2]=edge?25:14+t*.08
 pixels[j+3]=edge?Math.min(255,alpha*1020):alpha*245
 }
 }
 context.putImageData(buf,0,0)
 ctx.globalAlpha=1
 ctx.drawImage(canvas,0,0,w,h)
 ctx.globalAlpha=1
 }
}
