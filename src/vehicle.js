import {battery} from './pack.js'
// Orthographic projection. Coordinates: longitudinal, height, lateral.
export function drawCar(g,{w,h,az,el,zoom,paint,shape,layers,info={},xray,alpha,mesh,moving,focus,kit}){
 const c=Math.cos(az),s=Math.sin(az),v=Math.sin(el),u=Math.cos(el)
 const scale=focus?Math.min(w*.69,h*.82)*zoom:Math.min(w*(shape==="p"?.146:.154),h*.28,h*.65/(1.85*u+5.25*v))*zoom
 const tall='svp'.includes(shape),van=shape==='v',pickup=shape==='p',coupe=shape==='c'
 const long='dwpv'.includes(shape),R=tall?.414:.367,H=tall?1.09:coupe?.86:.948
 const top=van?1.92:tall?1.72:coupe?1.27:1.45,L=pickup?2.54:long?2.38:coupe?2.29:2.16
 const z0=.94,base=tall?.25:.16,side=c>0?1:-1,end=s>=0?-1:1
 const cx=w/2,cy=focus?h*.47:h*(.572-.082*v)
 const project=([x,y,z])=>[cx+scale*(c*x+s*z),cy+scale*((z*c-x*s)*v-(y-.66)*u)]
 function grad(y0,y1,...colors){
 const a=g.createLinearGradient(0,cy-y0*scale,0,cy-y1*scale)
 colors.forEach((col,i)=>a.addColorStop(i/(colors.length-1),col))
 return a
 }

 function shade(f){return 'rgb('+paint.slice(1).match(/../g).map(x=>Math.min(255,Math.round(parseInt(x,16)*f))).join(',')+')'}
 function path(points,fill,line,width=1,glow=0){
 g.beginPath()
 points.forEach((a,i)=>{const [x,y]=project(a);if(i)g.lineTo(x,y);else g.moveTo(x,y)})
 if(fill){g.closePath();g.fillStyle=fill;g.fill()}
 if(line){g.lineJoin='round';g.lineCap='round';g.strokeStyle=line;g.lineWidth=width;g.shadowColor=line;g.shadowBlur=glow;g.stroke();g.shadowBlur=0}
 }
 const line=(p,k,t=1,b=0)=>path(p,null,k,t,b)
 const dark='#080e18',glass=grad(-.1,1.05,'#060912','#1c3248','#070d19','#57809d'),rim='#a3afbf'
 const shell=grad(-.7,1.1,shade(.12),shade(.48),shade(.2),shade(.87),shade(1.29),shade(.52),shade(.92),shade(1.4))
 const trim=grad(-.65,.6,'#010204','#495568','#091019','#748192')
 const cap=grad(-.6,.9,shade(.18),shade(.56),shade(1.28),shade(.85))
 const e=L-.16,m=L-.67
 function wheel(x,d){
 const z=.966*d
 function disk(radius,k,depth=0,edge){
 const pts=Array.from({length:48},(_,i)=>[x+radius*Math.cos(i*Math.PI/24),R+radius*Math.sin(i*Math.PI/24),z+depth*d])
 path(pts,k,edge)
 }
 const facing=d===side
 disk(R,'#06080b',-.22)
 for(let i=0;i<32;i++){
 const a=i*Math.PI/16,b=a+Math.PI/16
 const pt=(t,l)=>[x+R*Math.cos(t),R+R*Math.sin(t),z-d*l]
 if(Math.sin(a)*v-Math.cos(a)*s*u>0)path([pt(a,0),pt(a,.22),pt(b,.22),pt(b,0)],'#11141a','#17191d',.7)
 }
 if(!facing)return
 disk(R,'#0c0e12',0,'#262930');disk(R*.87,'#090b0f',.004,'#30343b');disk(R*.76,trim,.008,rim);disk(R*.69,dark,.01)
 disk(R*.51,'#343c49',.012,'#656970')
 path([[x+.1,R-.09,z],[x+.16,R-.07,z],[x+.16,R+.08,z],[x+.1,R+.1,z]],'#f86209')
 for(let i=0;i<10;i++){
 const a=i*Math.PI/5
 const pt=(l,b)=>[x+l*R*Math.cos(a+b),R+l*R*Math.sin(a+b),z+.02*d]
 path([pt(.12,0),pt(.7,.12),pt(.72,.24),pt(.32,.23)],trim,'#bfc9d9',.65)
 }
 disk(.066,'#121721',.026,rim);disk(.027,rim,.03)
 }
 function wheels(d){for(let x of [-m,m])wheel(x,d)}
 const nose=van?-1.49:coupe?-.94:-1.15
 const A=van?-.86:tall?-.58:-.36,B=pickup?.73:van?1.81:shape==='w'||shape==='s'?1.43:coupe?.48:.73
 const tail=pickup?.94:shape==='d'?1.59:coupe?1.54:e-.06
 const roof=(d)=>[[nose,H,.82*d],[A-.09,top-.084,.705*d],[A,top-.03,.68*d],[A+.23,top,.67*d],[B-.23,top,.67*d],[B,top-.03,.685*d],[B+.12,top-.1,.72*d],[tail,H+.04,.84*d]]
 function body(){
 const d=side,t=end
 const panel=(pts,k,edge)=>path(pts.map(([x,y,z=.94])=>[x,y,z*d]),k,edge)
 const mark=(pts,k,width,glow)=>line(pts.map(([x,y,z=.946])=>[x,y,z*d]),k,width,glow)
 const front=(pts,k,edge)=>path(pts.map(([z,y,x=L])=>[t*x,y,z]),k,edge)
 const hood=[[ -L,H-.21,.76],[-e,H-.095,.87],[nose,H,.82],[tail,H+.04,.84],[e,H,.87],[L,H-.1,.76]]
 const roofline=roof(d)
 for(let i=0;i<hood.length-1;i++){
 const [x,y,z]=hood[i],[a,b,f]=hood[i+1]
 path([[x,y,z],[x,y,-z],[a,b,-f],[a,b,f]],cap)
 }
 for(let i=0;i<7;i++){
 const p=roof(1),q=roof(-1)
 path([p[i],q[i],q[i+1],p[i+1]],i===0||i===6?glass:cap,'#728396',.6)
 }
 panel([[-L,base+.12,.76],[-L,H-.21,.76],...hood.slice(1),[L,base+.17,.76],[e,base+.04],[m,base],[-m,base],[-e,base+.01]],shell,'#303a45')
 panel([[-e,base],[-.96,base+.14],[.97,base+.17],[e,base+.07],[e,base-.015],[-e,base-.02]],trim)
 panel([[-e,H-.095,.87],[nose,H,.82],[tail,H+.04,.84],[e,H,.87],[1.5,H-.04],[-1.45,H-.115]],cap)
 panel([[-e,H-.11,.87],[1.63,H-.07],[.88,H-.145],[-1.22,H-.155]],shade(.73))
 mark([[-e,H-.12,.87],[-1.3,H-.133],[1.69,H-.065]],shade(1.4),1.25)
 path(roofline,shell)
 const window=[[nose+.13,H+.017,.826],[A-.015,top-.111,.713],[A+.13,top-.076,.69],[B-.07,top-.088,.69],[B+.045,top-.13,.714],[tail-.19,H+.083,.82]]
 panel(window,glass,'#a2b3c9')
 panel([[.075,H+.04,.84],[.025,top-.074,.7],[.109,top-.074,.7],[.19,H+.045,.84]],dark)
 if(!coupe)mark([[.14,H+.04,.84],[.155,H-.16],[.09,base+.15]],'#181e28',1)
 mark([[nose+.11,H,.82],[-.92,H-.21],[-.87,base+.15],[.88,base+.15],[1.13,H-.18],[tail-.2,H+.06,.84]],'#182330',1)
 for(let x of (coupe?[.46]:[-.12,.91]))mark([[x-.09,H-.195],[x+.08,H-.195]],dark,3)
 panel([[nose+.14,H+.035,.85],[nose+.02,H+.105,1.027],[nose+.21,H+.13,1.09],[nose+.26,H+.056,1.085]],trim,'#8596ae')
 panel([[-L,H-.24,.76],[-e-.01,H-.13,.88],[-m+.09,H-.106],[-e+.12,H-.224]],dark)
 mark([[-L,H-.216,.76],[-e,H-.164,.875],[-m,H-.122]],'#d2f6ff',2,8)
 mark([[L,H-.165,.76],[e,H-.11,.87],[m+.13,H-.077]],'#ff2b17',3,9)
 if(t<0){
 front([[-.76,base+.12],[-.76,H-.21],[.76,H-.21],[.76,base+.12],[.59,base],[-.59,base]],cap)
 front([[-.57,base+.038],[-.42,H-.36],[.42,H-.36],[.57,base+.038]],dark,'#636d79')
 for(let i=1;i<6;i++)line([[-L,base+.043+i*.04,-.41],[-L,base+.043+i*.04,.41]],'#293341',1)
 front([[-.76,H-.21],[.76,H-.21],[.72,H-.315],[.25,H-.34],[-.25,H-.34],[-.72,H-.315]],dark)
 for(let f of [-1,1])line([[-L,H-.245,.75*f],[-L,H-.26,.38*f],[-L,H-.303,.3*f]],'#dcfaff',3,10)
 front([[-.2,base+.07],[.2,base+.07],[.2,base+.155],[-.2,base+.155]],'#192431','#828e98')
 }else{
 front([[-.76,base+.17],[-.76,H-.1],[.76,H-.1],[.76,base+.17],[.53,base+.03],[-.53,base+.03]],shell)
 front([[-.76,H-.14],[.76,H-.14],[.7,H-.245],[-.7,H-.245]],dark)
 line([[L,H-.17,-.76],[L,H-.19,0],[L,H-.17,.76]],'#ff281c',3,10)
 front([[-.24,H-.46],[.24,H-.46],[.24,H-.31],[-.24,H-.31]],dark)
 }
 }
 function block(x,y,z,a,b,f,k){
 const l=x-end*a/2,r=x+end*a/2,t=z+side*f/2,p=z-side*f/2
 path([[l,y,p],[l,y,t],[r,y,t],[r,y,p]],k,'#e1fcff',.7)
 path([[l,y,t],[l,y-b,t],[r,y-b,t],[r,y,t]],'#092333',k,1.5)
 path([[r,y,t],[r,y-b,t],[r,y-b,p],[r,y,p]],'#102030',k,1.5)
 }
 function seats(){
 const seat=(x,z)=>{
 const b=(xx,y,zz,dx,dy,dz)=>block(xx,y,zz,dx,dy,dz,'#56718d')
 b(x,.57,z,.47,.18,.52)
 b(x+.21,1.02,z,.115,.48,.51)
 b(x+.22,1.17,z,.105,.15,.28)
 }
 g.globalAlpha=.31
 for(let x of [1,-.28])for(let z of [-side*.425,side*.425])seat(x,z)
 block(-.91,.86,0,.32,.23,1.5,'#617c99')
 const steering=Array.from({length:41},(_,i)=>[-.67-.055*Math.sin(i*Math.PI/20),.79+.15*Math.sin(i*Math.PI/20),.43+.16*Math.cos(i*Math.PI/20)])
 line(steering,'#d7e8ff',3)
 g.globalAlpha=1
 }
 function inside(){
 seats()
 const center=info.center??kit?.center??.94,sideHV=info.side||0
 const height=info.zone==='rear'?.62:info.zone==='console'?.44:.42
 if(layers[2])for(let f of [-1,1]){
 const z=sideHV+f*.032
 const route=[[-1.42,.8,.24+f*.032],[-1.13,.34,.21+f*.032],[-.84,.245,z],[center-.38,.245,z],[center-.27,height-.04,z],[center,height,z]]
 line(route,'#592505',Math.max(3,scale*.048))
 line(route,'#ff7915',Math.max(2,scale*.027),6)
 }
 if(layers[0]&&kit)battery({path,line,s,c,scale,focus,kit:{...kit,baseY:height}})
 else if(layers[0]){
 const consolePack=info.zone==='console',l=consolePack?.82:.48,b=consolePack?.3:1.12
 block(center,height,0,l,.14,b,'#9babb7')
 for(let j=-5;j<=5;j++)line([[center-l*.42,height+.006,j*b*.08],[center+l*.42,height+.006,j*b*.08]],'#536579',1.45)
 block(center,height+.016,0,.115,.01,.16,'#ff8422')
 }
 if(layers[3]!==false){
 block(-1.38,.81,-.27,.61,.52,.45,'#596778')
 for(let j=0;j<10;j++)line([[-1.62+j*.054,.815,-.46],[-1.62+j*.054,.815,-.086]],'#dadfe4',2)
 for(let j=0;j<4;j++)block(-1.56+j*.118,.84,-.24,.083,.05,.22,'#202937')
 for(let j=0;j<16;j++){
 const ring=(r,z)=>Array.from({length:25},(_,i)=>[-1.38+r*Math.cos(i*Math.PI/12),.47+r*Math.sin(i*Math.PI/12),z])
 line(ring(.215,.015+j*.028),j%4?'#85939c':'#d7e8ef',2)
 }
 for(let r=.11;r<.19;r+=.012)line(Array.from({length:25},(_,i)=>[-1.38+r*Math.cos(i*Math.PI/12),.47+r*Math.sin(i*Math.PI/12),.469]),'#ff832b',2)
 }
 if(layers[1]){
 block(-1.39,.925,.22,.52,.33,.5,'#a4b9c9')
 for(let i=-4;i<=4;i++)line([[-1.61,.93,.22+i*.05],[-1.17,.93,.22+i*.05]],'#17645d',1.8)
 }
 }
 if(focus){battery({path,line,s,c,scale,focus,kit});return}
 const shadow=g.createRadialGradient(0,0,.2,0,0,1)
 shadow.addColorStop(0,'#000');shadow.addColorStop(.7,'#000c');shadow.addColorStop(1,'#0000')
 g.save();g.translate(cx,cy+scale*.66*u);g.scale(scale,scale*(v+.075));g.rotate(-az);g.scale(L*1.25,1.4);g.fillStyle=shadow;g.fillRect(-1,-1,2,2);g.restore()
 if(mesh){
 mesh(g,{w,h,az,el,scale,cy,paint,alpha,xray,moving})
 if(xray)inside()
 }else{
 g.globalAlpha=xray?.32:1
 wheels(-side)
 if(!xray&&Math.abs(c)<.4)wheels(side)
 if(xray){
 g.globalAlpha=alpha*.84
 body()
 g.globalAlpha=1
 inside()
 }else body()
 g.globalAlpha=xray?.39:1
 if(xray||Math.abs(c)>=.4)wheels(side)
 g.globalAlpha=1
 }
 if(xray){
 const label=(point,text,color,dy)=>{
 const [x,y]=project(point)
 if(x<0||x>w||y<0||y>h)return
 g.font='bold 12px sans-serif'
 const size=g.measureText(text).width+18
 const a=Math.max(8,Math.min(w-size-9,x-size/2)),b=Math.max(76,Math.min(h-106,y+dy))
 g.strokeStyle=color;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(a+size/2,b+12);g.stroke()
 g.fillStyle='#061322ee';g.fillRect(a,b,size,24)
 g.fillStyle=color;g.fillText(text,a+9,b+16)
 }
 if(layers[0])label([info.center??kit?.center??.94,.51,0],kit?'HD '+kit.kind:info.zone?'Bateria HV':'Przykład HV',kit?'#ff8b38':'#7ce0ff',-66)
 if(layers[1])label([-1.39,.925,.22],'Falownik','#84ffcd',-70)
 if(layers[2])label([-.4,.245,info.side||0],'Przewody','#ff9141',32)
 }
}
