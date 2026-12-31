const original=[
 {name:'First harvest',time:125,cash:150,herd:['hen','hen'],goals:{egg:8,cash:230},unlock:0,animals:['hen'],intro:'grass'},
 {name:'Fresh baking',time:115,cash:190,herd:['hen','hen'],goals:{cake:6,cash:300},unlock:1,animals:['hen'],intro:'bakery'},
 {name:'Milk valley',time:185,cash:300,herd:['hen','cow'],goals:{milk:6,cheese:4,cash:400},unlock:2,animals:['hen','cow'],intro:'cow'},
 {name:'Country dairy',time:245,cash:320,herd:['hen','hen','cow'],goals:{cheese:8,cake:6,cash:550},unlock:2,animals:['hen','cow'],hatch:true,intro:'incubator'},
 {name:'Golden fleece',time:280,cash:390,herd:['hen','cow','sheep'],goals:{wool:8,cloth:5,cheese:4,cash:650},unlock:3,animals:['hen','cow','sheep'],hatch:true,intro:'sheep'},
 {name:'Village market',time:300,cash:430,herd:['hen','hen','cow','sheep'],goals:{cloth:8,pie:3,cash:800},unlock:3,animals:['hen','cow','sheep'],hatch:true,flour:true,advanced:[0],intro:'pie'},
 {name:'Fox season',time:310,cash:500,herd:['hen','cow','sheep'],goals:{fox:6,butter:6,cloth:9,cash:1200},unlock:3,animals:['hen','cow','sheep'],hatch:true,flour:true,advanced:[0,1],fox:[24,38,48],intro:'fox'},
 {name:'Farm empire',time:380,cash:600,herd:['hen','hen','cow','sheep'],goals:{pie:10,butter:9,yarn:10,cash:2500},unlock:3,animals:['hen','cow','sheep'],hatch:true,flour:true,advanced:[0,1,2],fox:[30,32,45],intro:'yarn'}
];

const mixed={unlock:3,animals:['hen','cow','sheep'],hatch:true};
const advanced={...mixed,flour:true,advanced:[0,1,2]};
const valley=[
 {...mixed,name:'Morning market',time:235,cash:240,herd:['hen','hen','cow'],goals:{egg:16,cheese:9,cash:1050},intro:'cow'},
 {...mixed,name:'Wool and wheels',time:285,cash:300,herd:['hen','cow','sheep','sheep'],goals:{wool:16,cloth:12,cash:1250},intro:'sheep'},
 {...mixed,name:'Butter business',time:300,cash:350,herd:['hen','cow','cow','sheep'],advanced:[1],goals:{butter:14,cake:10,cash:1600},intro:'butter'},
 {...advanced,name:'Village bakery',time:340,cash:330,herd:['hen','hen','hen','cow'],goals:{cake:15,pie:18,cash:2200},intro:'pie'},
 {...mixed,name:'Forest watch',time:310,cash:520,herd:['hen','cow','sheep'],fox:[25,30,40],goals:{fox:7,cheese:6,cash:1000},intro:'fox'},
 {...advanced,name:'Fine textiles',time:350,cash:650,herd:['hen','cow','sheep','sheep'],goals:{cloth:7,yarn:10,cash:1500},intro:'yarn'},
 {...advanced,name:'Market rush',time:400,cash:450,herd:['hen','hen','cow','cow','sheep'],goals:{pie:14,butter:14,cloth:12,cash:3100},intro:'pie'},
 {...advanced,name:'Valley festival',time:490,cash:550,herd:['hen','hen','cow','cow','sheep','sheep'],fox:[35,40,52],goals:{pie:20,butter:18,yarn:18,fox:8,cash:4500},intro:'yarn'}
];
const hills=[
 {...mixed,name:'A fresh start',time:420,cash:95,herd:[],grass:0,water:3,goals:{egg:10,cake:5,cash:400},intro:'grass'},
 {...mixed,name:'Dry pasture',time:340,cash:25,herd:['hen','hen','cow'],grass:0,water:0,goals:{egg:10,milk:8,cash:500},intro:'cow'},
 {...mixed,name:'Trading places',time:400,cash:20,herd:['hen','sheep','sheep'],grass:2,water:2,goals:{cheese:8,cloth:6,cash:850},intro:'sheep'},
 {...mixed,name:'The last coins',time:550,cash:15,herd:[],grass:0,water:0,stock:{egg:5},goals:{egg:12,cake:10,cash:650},intro:'bakery'},
 {...mixed,name:'Foxwood watch',time:410,cash:85,herd:['hen','cow'],grass:1,water:1,fox:[35,24,36],goals:{fox:10,cheese:8,cash:1200},intro:'fox'},
 {...advanced,name:'From flour to fortune',chains:true,time:560,cash:180,herd:['hen','hen'],grass:0,water:2,goals:{cake:8,pie:8,festival_cake:3,cash:1600},intro:'pie'},
 {...advanced,name:'Small farm, big orders',chains:true,time:650,cash:300,herd:['cow','sheep'],grass:2,water:1,goals:{butter:8,yarn:10,scarf:5,cash:2300},intro:'yarn'},
 {...advanced,name:'Harvest summit',chains:true,time:850,cash:180,herd:['hen','cow','sheep'],grass:0,water:0,fox:[45,28,40],goals:{festival_cake:8,scarf:8,fox:10,cash:4000},intro:'yarn'}
];
// Append challenge missions so existing numeric save keys never change.
const meadowChallenges=[
 {...mixed,name:'Bakery on a budget',cash:95,herd:['hen','hen'],grass:0,water:2,unlock:1,animals:['hen'],goals:{cake:8,cash:420},time:135,intro:'bakery'},
 {...mixed,name:'Dairy express',cash:85,herd:['cow','cow'],unlock:2,animals:['hen','cow'],built:['cheese'],grass:4,water:3,goals:{cheese:10,cash:650},time:125,intro:'cow'},
 {...mixed,name:'Little warehouse',cash:220,herd:['hen','cow','sheep'],storage:24,transport:12,goals:{cloth:7,cheese:7,cash:800},time:205,intro:'sheep'},
 {...advanced,name:'Sunday harvest',cash:300,herd:['hen','hen','cow','sheep'],built:['cake','cheese'],stock:{flour:4},goals:{pie:8,butter:6,cloth:6,cash:1500},time:160,intro:'pie'}
];
const valleyChallenges=[
 {...advanced,chains:true,name:'Festival kitchen',cash:190,herd:['hen','hen','cow','cow'],built:['cake','cheese'],stock:{flour:4},goals:{festival_cake:5,cash:1600},time:175,intro:'pie'},
 {...advanced,chains:true,name:'Tailor express',cash:140,herd:['sheep','sheep','sheep'],built:['yarn'],storage:32,transport:16,goals:{scarf:6,cash:1600},time:180,intro:'yarn'},
 {...advanced,chains:true,name:'Butter for the bakery',cash:80,herd:['hen','hen','cow','cow'],built:['cake','cheese','pie'],stock:{flour:4,butter:2},water:2,grass:3,goals:{festival_cake:6,butter:5,cash:2200},time:175,intro:'butter'},
 {...advanced,chains:true,name:'Grand valley fair',cash:350,herd:['hen','hen','cow','cow','sheep','sheep'],built:['cake','cheese','yarn'],storage:40,transport:18,fox:[45,45,65],goals:{festival_cake:6,scarf:6,cash:3500},time:205,intro:'yarn'}
];
const hillsChallenges=[
 {...mixed,name:'Empty barn',cash:15,herd:[],grass:0,water:0,stock:{cheese:3},goals:{cake:6,cloth:5,cash:850},time:430,intro:'grass'},
 {...advanced,chains:true,name:'No room to waste',cash:180,herd:['hen','hen','cow','sheep','sheep'],built:['cake','yarn'],storage:34,transport:14,goals:{scarf:5,pie:6,cash:1800},time:170,intro:'yarn'},
 {...advanced,chains:true,name:'Forest freight',cash:120,herd:['cow','cow','sheep','sheep'],built:['cheese','yarn'],grass:2,water:1,transport:16,fox:[20,24,34],goals:{butter:8,scarf:5,fox:8,cash:2200},time:240,intro:'fox'},
 {...advanced,chains:true,name:'Harvest crown',cash:100,herd:['hen','hen','cow','cow','sheep','sheep'],built:['cake','cheese','yarn'],grass:0,water:0,storage:42,transport:18,fox:[35,30,45],goals:{festival_cake:8,scarf:8,fox:8,cash:4200},time:270,intro:'yarn'}
];
export const levels=[...original,...valley,...hills,...meadowChallenges,...valleyChallenges,...hillsChallenges].map((l,i)=>({...l,id:i+1,advanced:l.advanced||[],hatch:!!l.hatch,flour:!!l.flour}));
export const chapters=[
 {name:'Sunny Meadow',subtitle:'First harvest',icon:'buildings/farmhouse',map:'campaign/sunny_meadow',pins:[[15.7,83],[34.5,84],[40,64],[35.8,46],[52,60],[72,67],[72,39],[85,25],[62,21],[46,24],[25,28],[12,51]],start:0,end:8},
 {name:'Golden Valley',subtitle:'Master the market',icon:'buildings/market',map:'campaign/golden_valley',pins:[[15.7,83],[34.5,84],[28,50],[39,65],[52,60],[72,67],[72,39],[85,25],[62,20],[45,25],[23,29],[12,52]],start:8,end:16},
 {name:'Market Hills',subtitle:'Build from almost nothing',icon:'buildings/warehouse',map:'campaign/market_hills',pins:[[14,82],[23,66],[41,86],[65,76],[86,67],[46,54],[68,33],[88,25],[52,22],[34,29],[15,39],[85,45]],start:16,end:24}
];
export const chapterLevels=c=>[...Array.from({length:8},(_,k)=>c*8+k),...Array.from({length:4},(_,k)=>24+c*4+k)];
export const chapterFor=i=>i>=24?Math.min(2,Math.floor((i-24)/4)):Math.max(0,chapters.findIndex(c=>i>=c.start&&i<c.end));
export const missionOrder=chapters.flatMap((_,i)=>chapterLevels(i));
export const nextMission=i=>missionOrder[missionOrder.indexOf(i)+1]??null;

// Display consecutive campaign numbers while retaining the original save identifiers.
export const missionNumber=i=>missionOrder.indexOf(i)+1;
