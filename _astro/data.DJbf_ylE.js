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
`).map(e=>{let[t,n,r,i]=e.split(`|`),a=Number(t),o=i.split(`;`).map(e=>{let[t,n]=e.slice(10).split(`~`);return{from:+e.slice(0,4),to:+e.slice(5,9),name:t,offer:n,us:[3,20,21,22].includes(a)||t.endsWith(` USA`)}});return{id:a,brand:a>=56?`Lexus`:`Toyota`,model:n,shape:r,versions:o}}),t=[[`garaz`,`Garaż 3D`,`Dobierz auto i części`,`car`],[`market`,`Auto Market`,`Baterie i części HV`,`shopping-bag`],[`diagnostyka`,`Diagnostyka`,`Kody błędów i objawy`,`activity`],[`lab`,`Energy Lab`,`Bateria w 3D`,`box`],[`narzedzia`,`Kalkulatory`,`Koszty jazdy i napraw`,`calculator`],[`news`,`Auto News`,`Aktualności i poradniki`,`newspaper`],[`kontakt`,`Kontakt`,`Serwis i współpraca`,`phone`]],n=[[`Toyota Prius II · NHW20`,`4 200–4 300`,`Li-ion`],[`Toyota Prius III · ZVW30`,`4 300`,`Li-ion`],[`Toyota Yaris III · NHP130`,`4 300`,`Li-ion`],[`Lexus CT 200h`,`5 000`,`Li-ion`],[`Lexus RX 450h`,`6 500`,`Li-ion`],[`Toyota Auris II 1.8`,``,`Li-ion`],[`Kaseta 28 modułów`,`1 800`,`NiMH`],[`Moduł regenerowany`,`180`,`NiMH`],[`Przekaźniki HV`,`250`,`Części`],[`Sterownik baterii ECU`,`400`,`Części`],[`Lexus GS III 450h`,`6 000`,`Li-ion`]],r=[`check-hybrid-system`,`p0a80-toyota-hybrid`,`p3000-toyota-hybrid`,`p0a7f-toyota-lexus`,`p0a1f-toyota-hybrid`,`p0afa-toyota-hybrid`,...Array.from({length:14},(e,t)=>`p`+(3011+t)+`-toyota-hybrid`)],i=e=>e.startsWith(`check`)?`Check Hybrid System`:e.split(`-`)[0].toUpperCase(),a=e=>`https://wa.me/48576996964?text=`+encodeURIComponent(`Dzień dobry, proszę o wycenę: `+e+`. Model i rocznik: `);export{a,t as i,n,e as o,i as r,r as t};