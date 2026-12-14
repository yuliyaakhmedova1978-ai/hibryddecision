from coachwork import mesh, OUT
import subprocess,json
fleet=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {fleet} from './src/fleet.js'; console.log(JSON.stringify(fleet))"]))
# approximate styling envelopes; shared where derivatives have the same silhouette
lengths=[4.60,4.64,4.62,4.06,3.94,4.18,4.22,4.59,4.37,4.63,4.65,4.40,4.46,4.38,4.50,4.36,4.61,4.89,4.96,5.12,4.98,5.17,4.80,4.74,5.03,4.93,4.72,4.93,4.97,5,4.99,4.70,4.69,4.82,4.26,4.61,5.34,5.20,5.94,5.41,5.29,4.95,4.93,5.32,3.78,4.37,4.76,4.00,4.64,4.46,4.67,4.96,5.30,4.72,4.42,4.40,4.32,4.67,4.90,4.85,5.23,4.70,4.70,4.77,4.19,4.50,4.66,4.89,5.16,5.13,5.10]
styles={'h':(1.46,.32,.88,.25,.46,.77,.953,.68),'w':(1.50,.33,.89,.247,.46,.84,.978,.69),'s':(1.68,.37,1,.26,.45,.79,.952,.81),'d':(1.45,.34,.88,.29,.48,.68,.85,.67),'c':(1.34,.35,.84,.34,.509,.66,.872,.64),'v':(1.89,.34,1,.155,.31,.873,.988,.83),'p':(1.89,.411,1.14,.28,.397,.569,.638,.98)}
models={}
for f in fleet:
 i=f['id']
 if i in (7,56,59):continue
 L=lengths[i];s=f['shape']
 H,r,k,q,a,b,t,n=styles[s]
 if i in (0,1,15,25,26,22,23,65):H,a,b,t=1.44 if i<2 else 1.57,.49,.647,.94
 if i in (2,33,34):H,q,a=1.64,.20,.429
 if i in (40,41,42,37):H,b,t,n=1.90,.855,.987,.98
 if i in (44,45,47,5,64):H,r,k=1.55,.325,.906
 W=min(2.07,max(1.68,1.79+(L-4.32)*.19))
 file='hd-'+str(i)
 mesh(file,(L,W,H,L*(.636 if s in 'vp' else .603),L*(.17 if s in 'vp' else .2),r,k,q,a,b,t,n))
 models[f['model']]=[file,L]
(OUT.parent.parent/'src/envelopes.js').write_text('export default '+json.dumps(models,indent=1)+'\n')
