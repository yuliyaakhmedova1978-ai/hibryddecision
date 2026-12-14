const media={
 0:[[76],[0,94],[78,95],[1,96],[null,97]],
 1:[[null,99],[null,100],[57,98]],
 2:[[null,102],[2]],3:[[4,103]],4:[[null,107],[9,108],[81,108]],5:[[10,109]],
 6:[[],[null,59]],7:[[null,114]],8:[[null,115]],12:[[15]],15:[[null,118],[null,118],[null,117],[null,117],[]],
 16:[[60,124],[null,120],[null,120],[],[]],17:[[21],[24],[26,72],[28,128]],18:[[],[],[],[],[31,129]],
 21:[[null,134]],22:[[35,139]],57:[[64,146]],58:[[],[42],[],[]],59:[[],[68,152],[68,152]],60:[[null,161],[null,161],[]],
 63:[[49]],64:[[70]],65:[[null,164],[]],66:[[],[],[82]],67:[[],[],[null,169],[],[],[],[null,165]],69:[[71,170]]
}
const docs={
 '0-1':['2ndprius',7,'rear',-.33],'0-2':['3rdprius',8,'rear',-.28],
 '2-1':['priusv',8,'rear',-.26],'3-0':['priusc',8,'seat',.23],
 '17-0':['camryhv',8,'rear',0],'17-1':['camryhv2nd',8,'rear',-.23],
 '18-1':['hlanderhv2nd',9,'seat',0],'20-0':['avalonhv_erg',8,'rear',-.19],
 '56-0':['ct200h',8,'rear',-.29],'58-0':['es300hdisman',10,'rear',.23],
 '59-0':['gs450h',8,'rear',-.26],'59-1':['gs450h2nd',8,'rear',.32],
 '60-1':['ls600hldisman10',10,'rear',0],
 '67-0':['rx400hdisman',10,'seat',0],'67-1':['rx450h_erg',8,'seat',0]
}
export function lookup(f,v){
 const i=f.versions.indexOf(v),id=f.id,key=id+'-'+i
 const data=media[id]||[],[cabin,body]=data[data.length===1?0:i]||[]
 const doc=docs[key],plug=v.name.includes('PHEV')
 const zone=doc?.[2]||(
 key==='2-0'?'console':
 ['4-0','6-1'].includes(key)||[7,8,9,10].includes(id)||id===15&&i<2?'seat':null)
 const center=zone==='console'?0:zone==='seat'?(f.shape==='s'?.95:.76):zone==='rear'?(f.shape==='d'?1.43:1.28):.94
 const link=doc?'https://techinfo.toyota.com/techInfoPortal/staticcontent/en/techinfo/html/prelogin/docs/'+doc[0]+'.pdf#page='+doc[1]:null
 return {id,key,plug,cabin,body,zone,center,link,side:doc?.[3]??0,brand:f.brand,model:f.model,shape:f.shape}
}
