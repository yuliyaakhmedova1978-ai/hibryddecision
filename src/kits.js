const kits={
 0:['Prius II',18509836153,4300,['al57_0','hi57_2','hi57_3'],1.32],
 1:['Prius III',18509484912,4300,['al50_0','pack','pack-full','pack-back'],1.29],
 2:['Yaris III',19043844651,4100,['al60_0'],.78],
 3:['CT 200h',19117023668,4300,['al58_0','hi58_2','hi58_3'],1.22],
 5:['Auris II',18502679515,4300,['al59_0','hi59_2','hi59_3','hi59_4'],.84],
 6:['GS 450h III',18509647850,6000,['al63_0','hi63_2','hi63_3'],1.27],
 7:['Kaseta 28 modułów',19117020799,1800,['al47_0'],1.25]
}
export function packFor(f,v){
 let key=v.offer
 if(f.model.startsWith('Auris')&&v.name.startsWith('II '))key='5'
 if(f.model==='GS'&&v.name==='III 450h')key='6'
 return getKit(key)
}
export function getKit(key){
 if(!kits[key])return null
 const [name,id,price,images,center]=kits[key]
 return {key:+key,name,id,price,images,center,kind:+key===7?'NiMH':'Li-ion',alternative:[0,1,3,5].includes(+key)}
}
