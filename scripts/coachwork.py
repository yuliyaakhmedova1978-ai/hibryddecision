"""Original illustrative HEV bodies. Dimensions in metres, contours approximated."""
import math
import json
import struct
from pathlib import Path
import numpy as np

OUT=Path(__file__).resolve().parents[1]/'public/models'
DARK='131924'
GLASS='223343'
PAINT='a9b5c3'
SILVER='afb8bf'
RUBBER='14171c'
LIGHT='d2edff'
RED='ed291d'
# Length, width, height, wheelbase, front overhang, tyre radius, belt height,
# hood end, roof start, roof end, hatch glass end, nose height as fraction of length or metres.
CARS={
 'nhw20':(4.45,1.725,1.49,2.70,.89,.316,.87,.198,.490,.605,.941,.62),
 'nhp130':(3.95,1.695,1.51,2.51,.81,.298,.88,.235,.444,.790,.963,.685),
 'ct200':(4.32,1.765,1.43,2.60,.91,.324,.885,.268,.478,.781,.949,.687),
 'auris2':(4.33,1.76,1.46,2.60,.925,.317,.9,.253,.46,.792,.945,.691)}
def mesh(name,config):
 L,W,H,wb,oh,r,belt,base,a,b,tail,nose=config
 lexus=(name.startswith('gen-') and int(name.split('-')[1])>=56) or name=='ct200' or (name.startswith('hd-') and int(name[3:])>=56)
 sport=name in ('hd-0','hd-1','hd-15','hd-62','hd-63','hd-65')
 suv=H>1.55
 R=W/2
 axles=[oh-L/2,oh+wb-L/2]
 parts={}
 def tri(col,p,q,r):
  parts.setdefault(col,[]).extend([p,q,r])
 def quad(col,p,q,r,s):
  tri(col,p,q,r);tri(col,p,r,s)
 def strip(col,pts,dy=.009):
  for p,q in zip(pts,pts[1:]):
   quad(col,p,q,(q[0],q[1]+dy,q[2]),(p[0],p[1]+dy,p[2]))
 def box(col,x,y,z,dx,dy,dz):
  P=[(x+u*dx/2,y+v*dy/2,z+w*dz/2) for u in (-1,1) for v in (-1,1) for w in (-1,1)]
  for face in [(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)]:quad(col,*(P[i] for i in face))
 def height(t):
  return float(np.interp(t,[0,.02,base*.67,base,a-.05,a,(a+b)/2,b,b+.044,tail,1],[nose,nose+.066,belt-.023,belt+.054,H-.071,H-.019,H,H-.015,H-.052,belt+.135,belt+.061]))
 def edge(t):
  return R*(1-.15*max(0,1-t/.1)**2-.116*max(0,1-(1-t)/.097)**2)
 def hip(t):
  return min(height(t)-.028,belt-.01+.115*t)
 def X(t):return (t-.5)*L
 def side(t,f,d):
  return X(t),hip(t)+(height(t)-hip(t))*.963*f,d*edge(t)*(.975-.168*f*min(1,(height(t)-hip(t))/.46))
 def row(t,d):
  x=X(t);width=edge(t)
  dx=min(abs(x-k) for k in axles)
  well=.145 if dx>r+.044 else r+math.sqrt(max(0,(r+.044)**2-dx**2))
  y=hip(t)
  P=[(x,well,d*width*.963)]
  for k,w in [(.09,.976),(.28,.984),(.72,.993),(.91,1),(1,.975)]:
   P.append((x,well+(y-well)*k,d*width*w))
  return P
 samples=sorted(set([i/96 for i in range(97)]+[base,a,b,tail,.512,.54]+[(x+dx)/L+.5 for x in axles for dx in [-r-.045,-r-.044,r+.044,r+.045]]))
 for d in [-1,1]:
  for t,v in zip(samples,samples[1:]):
   m=(v+t)/2
   p,q=row(t,d),row(v,d)
   for i in range(5):quad(DARK if i==0 else PAINT,p[i],q[i],q[i+1],p[i+1])
   windows=base+.025<m<tail-.044 and not .518<m<.538
   for f,g in [(0,.056),(.056,.86),(.86,1)]:
    col=GLASS if windows and f==.056 else PAINT
    quad(col,side(t,f,d),side(v,f,d),side(v,g,d),side(t,g,d))
   def roof(t,f):
    p=side(t,1,d)
    return (p[0],p[1]+.028*(1-f*f),p[2]*f)
   for f,g in [(0,.58),(.58,.93),(.93,1)]:
    col=GLASS if (base<m<a-.018 or b+.026<m<tail) and g<=.93 else PAINT
    quad(col,roof(t,f),roof(v,f),roof(v,g),roof(t,g))
   if base+.025<m<tail-.035:
    strip(SILVER,[(X(o),hip(o),d*edge(o)*.98) for o in (t,v)],.011)
  for t in (base+.048,.527,.735):
   x=X(t)
   for y0,y1,z0,z1 in [(.22,.38,.99,.996),(.38,hip(t)-.06,.996,1.004),(hip(t)-.06,hip(t),1.004,.98)]:
    quad('39414a',(x,y0,d*R*z0),(x+.008,y0,d*R*z0),(x+.008,y1,d*R*z1),(x,y1,d*R*z1))
  for t in (.478,.71):box(SILVER,X(t),hip(t)-.106,d*R,.139,.028,.022)
  box(DARK,X(base+.073),belt+.067,d*(R+.03),.113,.056,.127)
  box(PAINT,X(base+.077),belt+.116,d*(R+.083),.133,.075,.147)
  box(GLASS,X(base+.095),belt+.113,d*(R+.086),.012,.059,.128)
  box(DARK,.025,.174,d*(R-.033),wb-2*r-.06,.063,.046)
  # Multi-spoke wheels and sidewalls.
  for x in axles:
   def at(angle,radius,z):
    return (x+math.cos(angle)*radius,r+math.sin(angle)*radius,d*(R+z))
   for j in range(28):
    f=j*math.tau/28;g=(j+1)*math.tau/28
    for inner,outer,z1,z2,col in [(0,.689,.001,.001,'252c37'),(.689,.735,.001,.01,SILVER),(.735,.96,0,-.01,RUBBER),(.96,1,-.01,-.036,RUBBER),(1,1,-.036,-.205,RUBBER),(0,1,-.205,-.205,DARK),(0,.148,.018,.018,'747f92')]:
     quad(col,at(f,r*inner,z1),at(f,r*outer,z2),at(g,r*outer,z2),at(g,r*inner,z1))
    if j<14:

     quad(DARK,at(f,r,-.024),at(f,r+.047,-.034),at(g,r+.047,-.034),at(g,r,-.024))
   for j in range(7 if sport else 10):
    t=j*math.tau/(7 if sport else 10)
    quad(SILVER,at(t,r*.1,.015),at(t+.032,r*.7,.011),at(t+.194,r*.7,.011),at(t+.38,r*.1,.015))
   for j in range(5):
    u=j*math.tau/5
    box(SILVER,x+.029*math.cos(u),r+.029*math.sin(u),d*(R+.022),.013,.013,.012)
   for j in range(12):
    u=j*math.tau/12
    quad('677280',at(u,r*.49,.004),at(u+.38,r*.49,.004),at(u+.38,r*.56,.004),at(u,r*.56,.004))
   box('e45519',x+.123,r,d*(R+.005),.041,.124,.006)
  if suv:
   for j in range(18):
    t=a+(b-a)*j/18;v=a+(b-a)*(j+1)/18
    strip(SILVER,[(X(o),height(o)+.013,d*R*.68) for o in (t,v)],.021)
  for j in range(30):
   t=.285+j*.014;v=t+.014
   strip(SILVER,[(X(o),.236+.06*(o-.285),d*R*.987) for o in (t,v)],.011)
  # Lamps on curved front corners and tail.
  for k in range(15):
   t=k*.008;v=t+.008
   def lamp(t,f):
    y=hip(t)
    return (X(t)-.003,y-.108*(1-t/.12)+f*.10*(1-t/.128),d*edge(t)*1.006)
   quad(LIGHT,lamp(t,0),lamp(t,1),lamp(v,1),lamp(v,0))
   def stop(t,f):
    return X(1-t),hip(1-t)-.134+f*.115*(1-t/.13),edge(1-t)*d*1.004
   quad(RED,stop(t,0),stop(t,1),stop(v,1),stop(v,0))
 for t,d in [(0,-1),(1,1)]:
  x=X(t);width=edge(t)
  left=row(t,-1)+[side(t,1,-1)];right=row(t,1)+[side(t,1,1)]
  for i in range(len(left)-1):quad(PAINT,left[i],right[i],right[i+1],left[i+1])
  box(PAINT,x,height(t)-.004,0,.012,.046,width*1.74)
  if t==0:
   bottom,upper=(.63,.365) if name=='ct200' else (.52,.45) if name=='nhp130' else (.47,.415)
   h=.545 if name in ['ct200','nhp130'] else .415
   quad(DARK,(x-.01,.18,-bottom),(x-.01,.18,bottom),(x-.01,h,upper),(x-.01,h,-upper))
   for j in range(6):box('374455',x-.016,.2+j*(h-.2)/6,0,.008,.008,upper*1.93)
   box(DARK,x-.014,nose-.068,0,.014,.078,.846)
   if lexus:
    for j in range(22):
     y=.173+j*(nose-.205)/22
     z=.346+.252*abs(j-13)/13
     box(DARK,x-.029,y,0,.014,.033,z*2)
     box('515c6b',x-.038,y,0,.007,.006,z*1.94)
     for sign in (-1,1):box(SILVER,x-.044,y,sign*z,.014,.033,.021)
   elif suv:
    for j in range(9):box(DARK,x-.023,.27+j*.044,0,.018,.032,1.04-j*.017)
   if sport:box(LIGHT,x-.043,nose-.068,0,.008,.016,1.14)
   box(SILVER,x-.054,nose-.065,0,.025,.069,.104)
   for sign in (-1,1):
    quad(LIGHT,(x-.02,nose-.126,sign*.388),(x-.02,nose-.087,sign*.39),(x-.02,nose-.016,sign*width),(x-.02,nose-.125,sign*width))
    box(DARK,x-.012,.299,sign*.584,.02,.133,.105)
    box(LIGHT,x-.025,.31,sign*.584,.02,.052,.054)
  else:
   box(DARK,x+.01,.269,0,.024,.122,width*1.85)
   for sign in (-1,1):
    box(RED,x+.012,belt-.086,sign*.58,.033,.15,.272)
    box(LIGHT,x+.032,belt-.084,sign*.581,.016,.024,.186)
   box('38404d',x+.014,.64,0,.015,.135,.41)
   if lexus or sport:box(RED,x+.024,belt-.061,0,.015,.022,1.36)
   box(PAINT,X(tail),height(tail)+.023,0,.122,.042,width*1.91)
 box(DARK,0,.134,0,L-.14,.035,1.34)
 write(name,parts)
def write(name,parts):
 data=bytearray()
 j=dict(asset={'version':'2.0','generator':'HIBRYD DECISION'},scenes=[{'nodes':[0]}],scene=0,nodes=[{'mesh':0}],meshes=[{'primitives':[]}],accessors=[],bufferViews=[],materials=[])
 for col,points in parts.items():
  p=np.array(points,dtype='<f4').reshape(-1,3,3)
  n=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0])
  n/=np.maximum(1e-8,np.linalg.norm(n,axis=1)[:,None])
  n[(n[:,1]*(p[:,0,1]-.52)+n[:,2]*p[:,0,2]+n[:,0]*p[:,0,0])<0]*=-1
  attrs={}
  for key,arr in [('POSITION',p.reshape(-1,3)),('NORMAL',n.repeat(3,axis=0))]:
   idx=len(j['accessors']);attrs[key]=idx
   j['accessors'].append(dict(bufferView=idx,componentType=5126,count=len(arr),type='VEC3',min=arr.min(0).tolist(),max=arr.max(0).tolist()))
   j['bufferViews'].append(dict(buffer=0,byteOffset=len(data),byteLength=arr.nbytes));data.extend(arr.tobytes())
  j['meshes'][0]['primitives'].append({'attributes':attrs,'material':len(j['materials'])})
  rgb=[(i/255)**2.2 for i in bytes.fromhex(col)]
  j['materials'].append(dict(name=col,doubleSided=True,pbrMetallicRoughness={'baseColorFactor':rgb+[1],'metallicFactor':.35,'roughnessFactor':.34}))
 j['buffers']=[dict(byteLength=len(data))]
 meta=json.dumps(j,separators=(',',':')).encode();meta+=b' '*(-len(meta)%4)
 (OUT/(name+'.glb')).write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(meta)+len(data),len(meta),b'JSON')+meta+struct.pack('<I4s',len(data),b'BIN\0')+data)
if __name__=='__main__':
 for name,config in CARS.items():mesh(name,config)
