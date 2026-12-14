export const sections=[
['garaz','Garaż 3D','Dobierz auto i części','car'],
['market','Auto Market','Baterie i części HV','shopping-bag'],
['diagnostyka','Diagnostyka','Kody błędów i objawy','activity'],
['lab','Energy Lab','Bateria w 3D','box'],
['narzedzia','Kalkulatory','Koszty jazdy i napraw','calculator'],
['news','Auto News','Aktualności i poradniki','newspaper'],
['kontakt','Kontakt','Serwis i współpraca','phone']]
export const items=[
['Toyota Prius II · NHW20','4 200–4 300','Li-ion'],
['Toyota Prius III · ZVW30','4 300','Li-ion'],
['Toyota Yaris III · NHP130','4 300','Li-ion'],
['Lexus CT 200h','5 000','Li-ion'],
['Lexus RX 450h','6 500','Li-ion'],
['Toyota Auris II 1.8','', 'Li-ion'],
['Kaseta 28 modułów','1 800','NiMH'],
['Moduł regenerowany','180','NiMH'],
['Przekaźniki HV','250','Części'],
['Sterownik baterii ECU','400','Części'],['Lexus GS III 450h','6 000','Li-ion']]
export const codes=['check-hybrid-system','p0a80-toyota-hybrid','p3000-toyota-hybrid','p0a7f-toyota-lexus','p0a1f-toyota-hybrid','p0afa-toyota-hybrid',...Array.from({length:14},(_,i)=>'p'+(3011+i)+'-toyota-hybrid')]
export const label=s=>s.startsWith('check')?'Check Hybrid System':s.split('-')[0].toUpperCase()
export const wa=s=>'https://wa.me/48576996964?text='+encodeURIComponent('Dzień dobry, proszę o wycenę: '+s+'. Model i rocznik: ')
