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
export const levels=[...original,...valley,...hills].map((l,i)=>({...l,id:i+1,advanced:l.advanced||[],hatch:!!l.hatch,flour:!!l.flour}));
export const chapters=[
 {name:'Sunny Meadow',subtitle:'First harvest',icon:'buildings/farmhouse',map:'campaign/sunny_meadow',pins:[[15.7,83],[34.5,84],[40,64],[35.8,46],[52,60],[72,67],[72,39],[85,25]],start:0,end:8},
 {name:'Golden Valley',subtitle:'Master the market',icon:'buildings/market',map:'campaign/golden_valley',pins:[[15.7,83],[34.5,84],[28,50],[39,65],[52,60],[72,67],[72,39],[85,25]],start:8,end:16},
 {name:'Market Hills',subtitle:'Build from almost nothing',icon:'buildings/warehouse',map:'campaign/market_hills',pins:[[14,82],[23,66],[41,86],[65,76],[86,67],[46,54],[68,33],[88,25]],start:16,end:24}
];
export const chapterFor=i=>Math.max(0,chapters.findIndex(c=>i>=c.start&&i<c.end));
