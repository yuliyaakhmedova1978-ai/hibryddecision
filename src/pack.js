// Open housing, orange twin banks and electronics based on HybridServicePL photos.
export function battery({path,line,s,c,scale,focus,kit}){
 const center=focus?0:kit.center,Z=focus?0:.01,Y=focus?.51:(kit.baseY??.48)
 function p(x,y,z){
 const width=kit.key===2?.75:kit.key===6?1.15:1
 return [x+center,Y+y,Z+z*width]
 }
 const sign=c>0?1:-1,end=s>=0?-1:1
 function box(x,y,z,w,h,d,top,face='#5e6975',stroke='#c3d1db'){
 const a=x-end*w/2,b=x+end*w/2,k=z+sign*d/2,l=z-sign*d/2
 path([p(a,y,k),p(b,y,k),p(b,y-h,k),p(a,y-h,k)],face,stroke,.55)
 path([p(b,y,k),p(b,y,l),p(b,y-h,l),p(b,y-h,k)],face,stroke,.55)
 path([p(a,y,k),p(b,y,k),p(b,y,l),p(a,y,l)],top,stroke,.55)
 }
 function wire(points,color,r){
 line(points.map(v=>p(...v)),color,Math.max(1,r*scale))
 }
 box(0,.01,0,.43,.105,1.14,'#555f69','#394452')
 box(0,.025,0,.397,.024,1.1,'#151921')
 for(const d of [-1,1]){
 box(.211*d,.055,0,.014,.06,1.14,'#d7e2ea')
 for(let z of [-.54,-.27,0,.27,.54])box(d*.223,.051,z,.035,.01,.042,'#808b98')
 }
 if(kit.key===7){
 for(let j=0;j<28;j++){
 const z=(j-13.5)*.037
 box(0,.172,z,.36,.15,.035,'#c7cbd0','#71777e','#363e42')
 for(const d of [-1,1])box(.142*d,.189,z,.03,.017,.024,'#373b3e')
 }
 for(const d of [-1,1])box(d*.185,.15,0,.017,.08,1.08,'#878e92')
 return
 }
 if(kit.key===6||kit.key===2){
 const n=kit.key===2?3:2
 const range=n===3?.7:1.01,mid=.52-range/2
 for(let j=0;j<n;j++){
 const x=(j-(n-1)/2)*.389/n
 box(x,.119,mid,.36/n,.095,range,'#232a30','#101315')
 for(let i=0;i<34;i++){
 const z=.52-range*(i+.5)/34
 box(x,.129,z,.24/n,.014,range/42,'#438984','#143f43','#182a2c')
 }
 for(let d of [-1,1])wire([[x+d*.16/n,.14,.52],[x+d*.16/n,.14,.52-range]],'#ff7416',.011)
 }
 if(n===3){
 box(0,.13,-.37,.37,.11,.32,'#25272a')
 box(.07,.18,-.43,.17,.07,.17,'#47484a')
 }
 wire([[-.16,.145,.49],[-.2,.15,.4],[-.2,.15,-.4],[.16,.15,-.4]],'#ff5f0d',.014)
 return
 }
 for(const i of [-sign,sign]){
 const x=.098*i
 box(x,.09,.143,.181,.074,.773,'#262d36')
 for(const j of [-1,1]){
 const z=.14+j*.192
 box(x,.118,z,.174,.059,.37,'#ff7125','#c9440c','#ffab52')
 box(x,.121,z,.042,.005,.356,'#c7c8c0','#8c8f89')
 box(x,.124,z-.075,.037,.005,.081,'#fff5d5')
 for(let k=-3;k<=3;k++)wire([[x-.08,.123,z+k*.05],[x-.027,.123,z+k*.05]],'#cd4e0a',.002)
 for(let r of [-1,1])for(let t of [-1,1])box(x+r*.075,.13,z+t*.166,.013,.012,.013,'#dce4e6')
 }
 }
 box(0,.101,-.4,.344,.076,.24,'#252b32')
 if(kit.key===5||kit.key===3){
 box(0,.154,-.527,.16,.11,.162,'#ede7d7','#bbb9af')
 box(0,.131,.526,.29,.12,.082,'#333b40')
 }
 box(-.076,.164,-.463,.142,.094,.145,'#b3b7be')
 box(.077,.141,-.4,.102,.049,.112,'#14171e')
 for(let i=0;i<5;i++)box(-.13+i*.027,.171,-.46,.01,.011,.13,'#ecf0f3')
 wire([[-.17,.12,-.22],[-.18,.16,-.31],[.05,.17,-.38],[.13,.16,-.37],[.174,.134,-.235]],'#ff6c14',.015)
 wire([[.008,.135,.53],[.006,.138,-.22],[-.1,.16,-.31],[-.12,.176,-.42]],'#161b22',.012)
 wire([[-.17,.13,.51],[0,.14,.56],[.17,.13,.51]],'#f5701f',.009)
}
