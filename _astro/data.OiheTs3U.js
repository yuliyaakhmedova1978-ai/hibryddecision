var e=`0|Prius|h|2000-2003 I NHW11 1.5;2003-2009 II NHW20 1.5~0;2009-2015 III ZVW30 1.8~1;2015-2022 IV 1.8;2023-2026 V 2.0 USA
1|Prius Plug-in|h|2012-2016 III 1.8 PHEV;2016-2022 IV 1.8 PHEV;2023-2026 V 2.0 PHEV
2|Prius+|v|2012-2020 1.8 • 7 miejsc;2012-2017 Prius v • 5 miejsc USA
3|Prius c|h|2012-2019 NHP10 1.5 USA
4|Yaris|h|2012-2020 III NHP130 1.5~2;2020-2026 IV 1.5 Hybrid 115;2024-2026 IV 1.5 Hybrid 130
5|Yaris Cross|s|2020-2026 1.5;2024-2026 1.5 Hybrid 130
6|Auris|h|2010-2012 I 1.8;2012-2018 II 1.8
7|Auris Touring Sports|w|2013-2018 II 1.8
8|Corolla|h|2019-2022 E210 1.8;2019-2022 E210 2.0;2023-2026 1.8 Hybrid 140;2023-2026 2.0 Hybrid 196
9|Corolla Sedan|d|2019-2026 1.8;2023-2026 1.8 AWD USA
10|Corolla Touring Sports|w|2019-2026 1.8;2019-2026 2.0
12|Corolla Cross|s|2023-2026 1.8;2022-2026 2.0
15|C-HR|s|2016-2023 I 1.8;2019-2023 I 2.0;2023-2026 II 1.8;2023-2026 II 2.0;2024-2026 II 2.0 PHEV
16|RAV4|s|2016-2018 IV XA40 2.5;2019-2025 V XA50 2.5;2020-2025 V Plug-in / Prime 2.5 PHEV;2026-2026 VI 2.5;2026-2026 VI 2.5 PHEV
17|Camry|d|2006-2011 XV40 2.4 USA;2011-2017 XV50 2.5 USA;2017-2024 XV70 2.5;2024-2026 XV80 2.5
18|Highlander|s|2005-2007 I 3.3 USA;2007-2010 II 3.3 USA;2010-2013 II 3.5 USA;2013-2019 III 3.5 USA;2019-2026 IV 2.5
20|Avalon|d|2013-2018 IV 2.5;2019-2022 V 2.5
21|Sienna|v|2021-2026 IV 2.5
22|Venza|s|2021-2024 II 2.5
44|Aygo X|h|2025-2026 1.5
56|CT|h|2011-2020 200h~3
57|IS|d|2013-2020 300h
58|ES|d|2012-2018 VI 300h USA;2018-2026 VII 300h;2026-2026 VIII 300h;2026-2026 VIII 350h
59|GS|d|2006-2011 III 450h;2012-2020 IV 450h;2013-2020 IV 300h
60|LS|d|2007-2017 600h;2007-2017 600h L;2017-2026 500h
62|RC|c|2014-2025 300h
63|LC|c|2017-2026 500h
64|LBX|s|2023-2026 1.5 Hybrid
65|UX|s|2018-2024 250h;2024-2026 300h
66|NX|s|2014-2021 I 300h;2021-2026 II 350h;2021-2026 II 450h+ PHEV
67|RX|s|2005-2009 II 400h;2009-2015 III 450h~4;2015-2022 IV 450h;2017-2022 IV 450h L;2022-2026 V 350h;2022-2026 V 450h+ PHEV;2022-2026 V 500h
69|LM|v|2023-2026 350h`.split(`
`).map(e=>{let[t,n,r,i]=e.split(`|`),a=Number(t),o=i.split(`;`).map(e=>{let[t,n]=e.slice(10).split(`~`);return{from:+e.slice(0,4),to:+e.slice(5,9),name:t,offer:n,us:[3,20,21,22].includes(a)||t.endsWith(` USA`)}});return{id:a,brand:a>=56?`Lexus`:`Toyota`,model:n,shape:r,versions:o}}),t={0:[`Prius II`,0x44f45af79,4600,[`al57_0`,`hi57_2`,`hi57_3`],1.32],1:[`Prius III`,0x44f405370,4600,[`al50_0`,`pack`,`pack-full`,`pack-back`],1.29],2:[`Yaris III`,0x46f1a022b,4100,[`al60_0`],.78],3:[`CT 200h`,0x47376a1b4,4600,[`al58_0`,`hi58_2`,`hi58_3`],1.22],5:[`Auris II`,0x44ed87bdb,4600,[`al59_0`,`hi59_2`,`hi59_3`,`hi59_4`],.84],6:[`GS 450h III`,0x44f42cfea,6e3,[`al63_0`,`hi63_2`,`hi63_3`],1.27],7:[`Kaseta 28 modułów`,0x47376967f,1500,[`al47_0`],1.25]};function n(e,t){let n=t.offer;return e.model.startsWith(`Auris`)&&t.name.startsWith(`II `)&&(n=`5`),e.model===`GS`&&t.name===`III 450h`&&(n=`6`),r(n)}function r(e){if(!t[e])return null;let[n,r,i,a,o]=t[e];return{key:+e,name:n,id:r,price:i,images:a,center:o,kind:+e==7?`NiMH`:`Li-ion`,alternative:[0,1,3,5].includes(+e)}}var i={"19117020799":`https://allegro.pl/produkt/kaseta-baterii-hybrydowej-nimh-28-modulow-201-6-v-testowana-8b0c7702-173f-466e-9889-09efa2067a19?offerId=19117020799`,"19117022306":`https://allegro.pl/produkt/2023-toyota-prius-xw60-przekazniki-g384b28010-2228ee4d-f17a-49d8-8c1a-8a187c71a338?offerId=19117022306`,"18509484912":`https://allegro.pl/produkt/toyota-priuss-iii-bateria-g9280-76011-b94fa960-4a25-4323-83db-4171f66e4c9c?offerId=18509484912`,"19117021539":`https://allegro.pl/produkt/modul-baterii-hybrydowej-nimh-7-2-v-prius-auris-lexus-ct200h-4-ah-44c88a95-bd5d-44cb-8a9e-83c7c90d871a?offerId=19117021539`,"18502679515":`https://allegro.pl/produkt/bateria-akumulator-1-8-hybryda-toyota-auris-ii-e18-13-18r-g9280-12020-055791eb-6294-4831-863f-991aac96511c?offerId=18502679515`,"19117023668":`https://allegro.pl/produkt/bateria-hybrydowa-lexus-ct200h-zwa10-li-ion-akumulator-z-montazem-dfbb599c-6908-4c7e-b01b-179d8535b4fc?offerId=19117023668`,"18509647850":`https://allegro.pl/produkt/lexus-gs-iii-450h-bateria-akumulator-g9280-30010-hybryda-15687c76-135e-4117-a324-e0bb2cf75fdd?offerId=18509647850`,"19043844651":`https://allegro.pl/produkt/bateria-litowo-jonowa-toyota-yaris-hybrid-bateria-li-ion-yaris-hybrid-0b160b84-a06d-4b43-8784-1f52f4c957b4?offerId=19043844651`,"18509836153":`https://allegro.pl/produkt/bateria-wysokonapieciowa-hybrydowa-prius-ii-1-5-20ed610e-5afb-45b9-8daa-3ec65b33bf32?offerId=18509836153`,"19117022716":`https://allegro.pl/produkt/modul-sterownik-akumulatora-toyota-yaris-89890-k0010-21dc214a-c7bb-4a66-8d29-84181fb24846?offerId=19117022716`,"19117023028":`https://allegro.pl/produkt/toyota-corolla-e21-lift-23-1-8-hybrid-modul-sterownik-baterii-72f7e561-64af-47b5-8ad8-07d26241d659?offerId=19117023028`},a={module:140,relay:250,yarisECU:250,corollaECU:250},o=[[`garaz`,`Garaż 3D`,`Dobierz auto i części`,`car`],[`market`,`Auto Market`,`Baterie i części HV`,`shopping-bag`],[`diagnostyka`,`Diagnostyka`,`Kody błędów i objawy`,`activity`],[`lab`,`Energy Lab`,`Bateria w 3D`,`box`],[`narzedzia`,`Kalkulatory`,`Koszty jazdy i napraw`,`calculator`],[`news`,`Auto News`,`Aktualności i poradniki`,`newspaper`],[`kontakt`,`Kontakt`,`Serwis i współpraca`,`phone`]];function s(e,t,n){let a=t===null?null:r(t),[o,s,c]=a?[a.price,a.kind,a.id]:n;return[e,String(o).replace(/(\d)(\d{3})$/,`$1 $2`),s,i[c],a]}var c=[s(`Toyota Prius II · NHW20`,0),s(`Toyota Prius III · ZVW30`,1),s(`Toyota Yaris III · NHP130`,2),s(`Lexus CT 200h · ZWA10`,3),s(`Lexus RX 450h`,null,[6500,`Li-ion`]),s(`Toyota Auris II 1.8`,5),s(`Kaseta 28 modułów`,7),s(`Moduł NiMH 7,2 V`,null,[a.module,`NiMH`,0x473769963]),s(`Przekaźniki HV · G384B-28010`,null,[a.relay,`Części`,0x473769c62]),s(`ECU Yaris IV · 89890-K0010`,null,[a.yarisECU,`Części`,0x473769dfc]),s(`Lexus GS III 450h`,6),s(`ECU Corolla E210 · 89890-28041`,null,[a.corollaECU,`Części`,0x473769f34])],l=[`check-hybrid-system`,`p0a80-toyota-hybrid`,`p3000-toyota-hybrid`,`p0a7f-toyota-lexus`,`p0a1f-toyota-hybrid`,`p0afa-toyota-hybrid`,...Array.from({length:14},(e,t)=>`p`+(3011+t)+`-toyota-hybrid`)],u=e=>e.startsWith(`check`)?`Check Hybrid System`:e.split(`-`)[0].toUpperCase(),d=e=>`https://wa.me/48576996964?text=`+encodeURIComponent(`Dzień dobry, proszę o wycenę: `+e+`. Model i rocznik: `);export{o as a,n as c,a as i,e as l,c as n,d as o,u as r,r as s,l as t};