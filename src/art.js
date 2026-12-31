// Illustrated sprite renderer. All world positions use the simulation's 1200×720 coordinate system.
import {animals,recipes} from './model.js';import {truckPose} from './truck-route.js';import {workshopOutput,workProgress} from './workshop.js';import {flightPose} from './flight.js';import {waterRatio,approachFill} from './water-gauge.js';import {outlineMask,sameTarget} from './outline.js';
export const WIDTH=1200,HEIGHT=720;
const images=new Map(),outlines=new Map();let hoverTarget=null,activeTarget=null;
export const asset=key=>new URL('../assets/'+key+'.webp',import.meta.url).href;
const names=['bakery','dairy','weaver'];
const keys=['ui/water','ui/water_fill','goods/coins','ui/hammer','campaign/ui_arrow','campaign/ui_spark','terrain/farm_ground','terrain/tree','terrain/pine','terrain/bush','terrain/flowers','terrain/grass_1','terrain/grass_2','terrain/grass_3','terrain/hay','terrain/rocks','terrain/barrel','buildings/farmhouse','buildings/coop','buildings/barn','buildings/well','buildings/warehouse','buildings/truck','buildings/market',...names.map(k=>'buildings/'+k),...names.flatMap(k=>[2,3].map(n=>'upgrades/'+k+'_'+n)),'upgrades/truck_2','upgrades/helicopter','upgrades/incubator','upgrades/water_tower','upgrades/cage',...['hen','cow','sheep','fox','fox_angry'].map(k=>'animals/'+k),...['egg','milk','wool','cake','cheese','cloth','flour','pie','butter','yarn','festival_cake','scarf'].map(k=>'goods/'+k)];
export async function preload(){await Promise.all(keys.map(key=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>{images.set(key,img);resolve()};img.onerror=()=>reject(new Error('Missing artwork: '+key));img.src=asset(key)})))}
function makeCanvas(w,h){const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv}
function sprite(c,key,x,y,w,maxHeight=Infinity,flip=false,alpha=1,bob=0,target=null,pose=null){const im=images.get(key);if(!im)return;let h=w*im.height/im.width;if(h>maxHeight){w*=maxHeight/h;h=maxHeight}c.save();c.translate(x,y+bob);c.scale(flip?-1:1,1);if(pose){c.rotate(pose.tilt||0);c.scale(1,pose.squash||1)}
 const pressed=sameTarget(target,activeTarget),hovered=sameTarget(target,hoverTarget);
 if(pressed||hovered){
 const thickness=pressed?3:2,cacheKey=[key,w,h,thickness].join(':');
 let outline=outlines.get(cacheKey);if(!outline){outline=outlineMask(im,w,h,thickness,pressed?'#fff5b8':'#ffe6a1',makeCanvas);outlines.set(cacheKey,outline)}
 c.globalAlpha=1;c.drawImage(outline.canvas,-w/2-outline.pad,-h*.93-outline.pad);
 }
 c.globalAlpha=alpha;c.drawImage(im,-w/2,-h*.93,w,h);c.restore()}
function label(c,text,x,y,good=false){c.font='bold 14px system-ui';c.textAlign='center';c.textBaseline='middle';let w=c.measureText(text).width+18;c.fillStyle=good?'#35792a':'#704627';c.strokeStyle='#ffdc86';c.lineWidth=2;c.beginPath();c.roundRect(x-w/2,y-11,w,22,10);c.fill();c.stroke();c.fillStyle='#fff7d9';c.fillText(text,x,y)}
function price(c,x,y,n,build=false){c.save();let g=c.createLinearGradient(0,y-14,0,y+14);g.addColorStop(0,'#e1c59a');g.addColorStop(.38,'#9b7955');g.addColorStop(1,'#59422e');c.fillStyle=g;c.strokeStyle='#ffdfa0';c.lineWidth=2;c.beginPath();c.roundRect(x-40,y-13,80,26,13);c.fill();c.stroke();c.restore();if(build){const im=images.get('ui/hammer');if(im){const scale=Math.min(24/im.width,24/im.height),w=im.width*scale,h=im.height*scale;c.drawImage(im,x-25-w/2,y-h/2,w,h)}}else sprite(c,'goods/coins',x-25,y+9,22,22);c.font='bold 15px system-ui';c.fillStyle='#fff9dc';c.textAlign='center';c.textBaseline='middle';c.fillText(String(n),x+8,y)}
function meter(c,x,y,v){c.fillStyle='#51341f';c.beginPath();c.roundRect(x-23,y,46,6,3);c.fill();if(v>0){c.fillStyle=v<.25?'#ed6540':'#9edf53';c.beginPath();c.roundRect(x-22,y+1,44*Math.min(1,v),4,2);c.fill()}}
let backdrop,backdropExpanded,warehouseFill=0,warehouseLastFarm=null,warehouseLastTime=0;
let wellFill=1,wellFarm=null,wellTime=0;
function wellGauge(c,f,t){
 const ratio=waterRatio(f);
 if(wellFarm!==f){wellFarm=f;wellFill=ratio;wellTime=t}
 wellFill=f.refill?ratio:approachFill(wellFill,ratio,t-wellTime);wellTime=t;
 const x=180,y=482,w=86,h=20;
 c.save();c.beginPath();c.roundRect(x-w/2-3,y-h/2-3,w+6,h+6,10);c.fillStyle='#59422d';c.fill();c.strokeStyle='#e6c58e';c.lineWidth=2;c.stroke();
 c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,7);c.clip();c.fillStyle='#213e45';c.fillRect(x-w/2,y-h/2,w,h);
 if(wellFill>0){
 const left=x-w/2,top=y-h/2,edge=left+w*wellFill;
 c.save();c.beginPath();c.moveTo(left,top);
 for(let i=0;i<=12;i++){const yy=top+i*h/12;const ripple=wellFill>=.999?0:Math.sin(t*5+i*.48)*1.1*Math.min(1,wellFill*5);c.lineTo(edge+ripple,yy)}
 c.lineTo(left,top+h);c.closePath();c.clip();
 const im=images.get('ui/water_fill');
 const offset=((t*5)%w+w)%w;
 c.drawImage(im,left-offset,top,w,h);c.drawImage(im,left-offset+w,top,w,h);
 c.restore();
 }
 c.restore();
}

function warehouseGauge(c,f,t){
 const ratio=Math.max(0,Math.min(1,f.count/f.capacity));
 if(warehouseLastFarm!==f){warehouseLastFarm=f;warehouseFill=ratio;warehouseLastTime=t}
 const dt=Math.max(0,Math.min(.2,t-warehouseLastTime));warehouseLastTime=t;
 warehouseFill+=(ratio-warehouseFill)*Math.min(1,dt*10);
 if(Math.abs(ratio-warehouseFill)<.005||ratio===1)warehouseFill=ratio;
 const full=ratio>=1,near=ratio>=.8,x=1000,y=414,w=112,h=18,left=x-w/2;
 c.save();
 c.fillStyle='#503721';c.strokeStyle=full?'#ffcd85':'#e6c187';c.lineWidth=2;
 c.beginPath();c.roundRect(left-4,y-h/2-4,w+8,h+8,10);c.fill();c.stroke();
 c.fillStyle='#231d16';c.beginPath();c.roundRect(left,y-h/2,w,h,6);c.fill();
 c.save();c.beginPath();c.roundRect(left,y-h/2,w,h,6);c.clip();
 const g=c.createLinearGradient(0,y-h/2,0,y+h/2);
 g.addColorStop(0,full?'#ff9774':near?'#ffe08b':'#c3ee87');
 g.addColorStop(1,full?'#c34731':near?'#d18b29':'#649c37');
 c.fillStyle=g;c.fillRect(left,y-h/2,w*Math.max(0,Math.min(1,warehouseFill)),h);
 c.strokeStyle='#30251577';c.lineWidth=1.5;
 for(let i=1;i<5;i++){const sx=left+i*w/5;c.beginPath();c.moveTo(sx,y-h/2);c.lineTo(sx,y+h/2);c.stroke()}
 c.restore();
 if(full){c.globalAlpha=.6+.4*Math.sin(t*5)**2;c.fillStyle='#fff4c9';c.font='900 15px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('!',x,y+.5)}
 c.restore();
}

function scenery(expanded=false){let cv=document.createElement('canvas');cv.width=WIDTH;cv.height=HEIGHT;let c=cv.getContext('2d');c.fillStyle='#6b9b42';c.fillRect(0,0,WIDTH,HEIGHT);c.drawImage(images.get('terrain/farm_ground'),0,0,WIDTH,HEIGHT);
for(const [k,x,y,w] of [['pine',55,220,140],['tree',140,170,170],['tree',1010,155,170],['pine',1150,210,150],['bush',85,340,125],['flowers',1100,380,100],['rocks',65,560,95],['hay',1120,510,105],['flowers',780,690,130],['bush',70,705,145]])sprite(c,'terrain/'+k,x,y,w,170);
if(!expanded){sprite(c,'buildings/farmhouse',600,172,255,170);sprite(c,'buildings/coop',350,175,145,120);sprite(c,'buildings/barn',850,175,160,130);}sprite(c,'buildings/warehouse',1000,513,155,120);sprite(c,'buildings/market',1090,690,145,110);return cv}

function recipePlaque(c,x,y,r,available){
 const w=r.extra?136:96;
 c.save();c.fillStyle='#59422b';c.strokeStyle=available?'#d9bc7a':'#9e8a68';c.lineWidth=1.5;c.beginPath();c.roundRect(x-w/2,y-14,w,28,9);c.fill();c.stroke();c.restore();
 const left=x-w/2,arrowX=r.extra?x+20:x;
 sprite(c,'goods/'+r.input,left+16,y+10,23,23,false,available?1:.5);
 if(r.extra){sprite(c,'goods/'+r.extra,left+47,y+10,23,23,false,available?1:.5);c.save();c.fillStyle='#ffdf91';c.font='bold 11px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('+',left+32,y);c.restore()}
 c.save();c.translate(arrowX,y);c.fillStyle='#c9ef81';c.strokeStyle='#405d25';c.lineWidth=1;c.lineJoin='round';c.beginPath();c.moveTo(-9,-3);c.lineTo(1,-3);c.lineTo(1,-7);c.lineTo(9,0);c.lineTo(1,7);c.lineTo(1,3);c.lineTo(-9,3);c.closePath();c.fill();c.stroke();c.restore();
 sprite(c,'goods/'+r.out,x+w/2-16,y+11,26,26,false,available?1:.55);
}

function workAnimation(c,i,x,t,progress){
 c.save();c.globalAlpha=.12+.05*Math.sin(t*5);c.fillStyle='#ffcb6f';c.beginPath();c.ellipse(x,555,37,22,0,0,Math.PI*2);c.fill();c.restore();
 for(let j=0;j<4;j++){const p=(t*.75+j*.25)%1;c.save();c.globalAlpha=(1-p)*.58;
 if(i===0){c.fillStyle='#f8efd9';c.beginPath();c.ellipse(x+26+Math.sin(p*5)*9,474-p*48,5+p*10,4+p*7,0,0,Math.PI*2);c.fill()}
 else if(i===1){c.fillStyle='#d5efff';c.beginPath();c.ellipse(x+Math.sin(t*5+j*2)*16,534-p*26,3+p*2,5+p*2,0,0,Math.PI*2);c.fill()}
 else {c.strokeStyle='#e7d79a';c.lineWidth=2;c.beginPath();c.moveTo(x-25+50*p,541);c.lineTo(x-21+50*p,552);c.stroke()}c.restore();}
 const y=600;c.save();c.fillStyle='#4b3320';c.strokeStyle='#d9b677';c.lineWidth=1.5;c.beginPath();c.roundRect(x-42,y-6,84,12,6);c.fill();c.stroke();if(progress>0){c.fillStyle='#a5d363';c.beginPath();c.roundRect(x-39,y-3,78*progress,6,3);c.fill()}c.restore();
}
function readyProduct(c,o,t){
 const bob=Math.sin(t*5)*3;c.save();c.fillStyle='#8c6237';c.strokeStyle='#e8ca85';c.lineWidth=1.5;c.beginPath();c.ellipse(o.x,o.y+20,29,9,0,0,Math.PI*2);c.fill();c.stroke();c.restore();
 sprite(c,'goods/'+o.k,o.x,o.y+19,55,50,false,1,bob,{kind:'output',key:o.key});
 sprite(c,'campaign/ui_spark',o.x+24,o.y-12,18,18,false,.6+.4*Math.sin(t*6)**2);
}
export function draw(c,f,t,hover=null,pressed=null){hoverTarget=hover;activeTarget=pressed;if(!images.size)return;const expanded=!!f&&f.workshops.length>3;if((!backdrop||expanded!==backdropExpanded)&&images.has('terrain/farm_ground')){backdrop=scenery(expanded);backdropExpanded=expanded}if(backdrop)c.drawImage(backdrop,0,0);if(!f)return;
// Warehouse capacity is visible even without opening its menu.
warehouseGauge(c,f,t);
sprite(c,f.upgrades.well===2?'upgrades/water_tower':'buildings/well',180,477,130,135,false,1,0,{kind:'fill'});wellGauge(c,f,t);if(!f.refill&&f.water<f.waterMax)price(c,180,509,10);if(!f.refill&&!f.water&&t<(f.wellHintUntil||0)){sprite(c,'ui/water',180,354,48,48,false,.8+.2*Math.sin(t*5),-Math.abs(Math.sin(t*4))*8);}
for(let i=0;i<f.workshops.length;i++){
 const r=f.recipe(i),x=r.x,m=f.machines[i];c.save();c.translate(x,r.y);c.scale(r.scale,r.scale);c.translate(-x,-588);
 const age=m.buildAt==null?Infinity:f.elapsed-m.buildAt;
 if(age<1.2){
  const p=Math.max(0,age/1.2),rise=1-Math.pow(1-p,3);
  c.save();
  c.fillStyle='#77503455';c.beginPath();c.ellipse(x,586,65,13,0,0,Math.PI*2);c.fill();
  // Reveal the building from its foundation upward, with timber scaffold and dust.
  c.save();c.beginPath();c.rect(x-80,588-135*rise,160,135*rise+2);c.clip();
  sprite(c,r.art,x,588,150,130,false,1,0);c.restore();
  c.globalAlpha=Math.min(1,(1-p)*3);c.strokeStyle='#a26c37';c.lineWidth=4;c.lineCap='round';
  for(const dx of [-60,60]){c.beginPath();c.moveTo(x+dx,588);c.lineTo(x+dx,588-95*rise);c.stroke()}
  c.beginPath();c.moveTo(x-64,588-45*rise);c.lineTo(x+64,588-45*rise);c.moveTo(x-64,588-90*rise);c.lineTo(x+64,588-90*rise);c.stroke();
  c.globalAlpha=1;
  for(let j=0;j<10;j++){const v=(p*2.1+j*.137)%1,dx=Math.sin(j*2.4)* (24+v*47);c.globalAlpha=(1-v)*.55*Math.min(1,(1-p)*4);c.fillStyle=j%2?'#e7c591':'#c6a06b';c.beginPath();c.ellipse(x+dx,583-v*24,5+v*10,3+v*6,0,0,Math.PI*2);c.fill()}
  c.globalAlpha=1;
  c.save();c.translate(x+43,588-105*rise);c.rotate(Math.sin(p*32)*.45);sprite(c,'ui/hammer',0,14,30,30,false,Math.min(1,(1-p)*5));c.restore();
  c.restore();c.restore();continue;
 }
 sprite(c,r.art,x,588,150,130,false,m.owned?1:.48,0,{kind:'machine',key:i});
 if(!m.owned){price(c,x,598,r.cost,true);c.restore();continue}
 if(m.time){workAnimation(c,names.indexOf(r.family),x,t,workProgress(m));c.restore();continue}
 if(!m.ready)recipePlaque(c,x,598,r,!!f.inventory[r.input]&&(!r.extra||!!f.inventory[r.extra]));
 c.restore();
}
const trip=truckPose(f.truck,f.truckDuration),truckKey=f.upgrades.truck?'upgrades/truck_2':'buildings/truck';
 c.save();c.beginPath();c.rect(0,0,WIDTH,HEIGHT);c.clip();
 if(trip.visible){if(f.truck){for(let j=0;j<3;j++){const v=(t*4+j/3)%1;c.save();c.globalAlpha=(1-v)*.28;c.fillStyle='#e2c18b';c.beginPath();c.ellipse(trip.x+(trip.phase==='outbound'?-1:1)*(48+v*34),590,4+v*9,3+v*4,0,0,Math.PI*2);c.fill();c.restore()}}
 sprite(c,truckKey,trip.x,588,145,110,trip.flip,1,f.truck?-Math.abs(Math.sin(t*18))*1.6:0,f.truck?null:{kind:'sell'});}
 c.restore();
 if(!f.truck)sprite(c,'campaign/ui_arrow',1000,615,32,28);
 else{
 const p=trip.progress,outbound=p<.46,returning=p>.54;
 const travel=outbound?p/.46:returning?(1-p)/.46:1;
 const tx=945+110*Math.max(0,Math.min(1,travel));
 c.save();
 c.fillStyle='#59402bee';c.strokeStyle='#f1d49a';c.lineWidth=2;
 c.beginPath();c.roundRect(908,519,184,100,12);c.fill();c.stroke();
 c.fillStyle='#c6a674';c.beginPath();c.roundRect(932,566,136,9,4);c.fill();
 c.strokeStyle='#fff0c1';c.lineWidth=1.5;c.setLineDash([5,5]);c.beginPath();c.moveTo(939,570);c.lineTo(1061,570);c.stroke();c.setLineDash([]);
 sprite(c,'buildings/warehouse',934,551,39,34);
 sprite(c,'buildings/market',1066,551,39,34,false,1,(!outbound&&!returning)?-Math.pow(Math.sin(t*8),2)*2:0);
 sprite(c,truckKey,tx,578,49,38,outbound||!returning,1,(outbound||returning)?-Math.abs(Math.sin(t*18))*1.3:0);
 const value='+'+f.cargo;c.font='bold 17px system-ui';const tw=c.measureText(value).width;
 const left=1000-(tw+30)/2;
 sprite(c,'goods/coins',left+12,607,25,25);
 c.fillStyle='#fff1bc';c.textAlign='left';c.textBaseline='middle';c.fillText(value,left+30,595);
 c.restore();
 }
if(f.spec.hatch){sprite(c,'upgrades/incubator',830,600,115,100,false,1,0,{kind:'hatch'});if(f.incubatorReady)sprite(c,'animals/hen',830,550,48,48,false,1,Math.sin(t*5)*3);else if(f.incubator)meter(c,830,610,1-f.incubator/12);if(f.supply>0)sprite(c,'upgrades/helicopter',1120-((6-f.supply)/6)*330,210,155,100,false,1,Math.sin(t*12)*3)}
for(let g of f.grass){let w=16+Math.min(4.5,g.hp)*19;sprite(c,'terrain/grass_'+(1+Math.floor(g.x+g.y)%3),g.x,g.y+10,w,40)}
const list=[...f.animals.map(a=>({a,isFox:false})),...f.foxes.map(a=>({a,isFox:true}))].sort((p,q)=>p.a.y-q.a.y);
for(let {a,isFox} of list){let moving=isFox?a.hits<f.captureHits-1:a.moving,faceRight=isFox?Math.cos(a.angle??Math.PI)>=0:(a.faceRight??(Math.cos(a.angle||0)>=0));let key='animals/'+(isFox?(a.hits?'fox_angry':'fox'):a.k);let w=a.k==='hen'?68:isFox?100:a.k==='cow'?115:100;const running=isFox?moving:a.activity==='run',eating=!isFox&&a.activity==='eat';const hen=a.k==='hen',cow=a.k==='cow',producing=!isFox&&a.activity==='produce',phase=t*(running?hen?23:cow?12:17:eating?hen?18:cow?5:9:hen?12:cow?5:8)+a.x*.04;
 let bob=running?-Math.abs(Math.sin(phase))*(hen?9:cow?3:6):moving?-Math.abs(Math.sin(phase))*(hen?3:cow?1:2):producing&&hen?-Math.abs(Math.sin(phase))*3:0;
 const nativeFacing=cow&&!isFox?-1:1,pose={tilt:eating?nativeFacing*(hen?.24+.19*Math.sin(phase):cow?.16+.035*Math.sin(phase):.18+.08*Math.sin(phase)):running?nativeFacing*.09:producing&&hen?-.08:0,squash:eating?1-(hen?.13:cow?.055:.085)*(.5+.5*Math.sin(phase)):producing?1-(hen?.16:cow?.035:.09)*Math.min(1,(a.producePose||0)/.4):1};if(running){c.save();c.fillStyle='#c6a67477';for(let j=0;j<3;j++){const p=(t*3+j/3)%1;c.globalAlpha=(1-p)*.6;c.beginPath();c.arc(a.x-Math.cos(a.angle||0)*(12+p*28),a.y-Math.sin(a.angle||0)*(12+p*28)+10,2+p*4,0,Math.PI*2);c.fill()}c.restore()}
const arrival=!isFox&&a.arrivalAt!=null?Math.max(0,Math.min(1,(t-a.arrivalAt)/.65)):1;
 if(arrival<1){const p=arrival,ring=1-Math.pow(1-p,3);c.save();c.globalAlpha=(1-p)*.65;c.strokeStyle='#ffedaa';c.lineWidth=2.5;c.beginPath();c.ellipse(a.x,a.y+10,12+ring*w*.55,5+ring*17,0,0,Math.PI*2);c.stroke();for(let j=0;j<7;j++){const ang=j*Math.PI*2/7;c.fillStyle=j%2?'#fff5cd':'#edc66d';c.globalAlpha=(1-p)*.7;c.beginPath();c.arc(a.x+Math.cos(ang)*(12+ring*w*.53),a.y+9+Math.sin(ang)*(6+ring*16)-p*9,2.4*(1-p)+.7,0,Math.PI*2);c.fill()}c.restore();}
 const arrivalScale=arrival<1?1-Math.pow(1-arrival,3)*.65+Math.sin(arrival*Math.PI*2)*.12:1;
 sprite(c,key,a.x,a.y+14,w*arrivalScale,(a.k==='hen'?68:100)*arrivalScale,a.k==='cow'&&!isFox?faceRight:!faceRight,Math.min(1,.35+arrival*2.7),bob-(arrival<1?Math.sin(arrival*Math.PI)*22:0),{kind:isFox?'fox':'animal',entity:a},pose);
if(isFox){if(a.hits>=f.captureHits-1)sprite(c,'upgrades/cage',a.x,a.y+17,99,90,false,1,0,{kind:'fox',entity:a});label(c,a.hits+'/'+f.captureHits,a.x,a.y-65,true)}else {if(eating){c.save();c.fillStyle='#8cbd42';for(let j=0;j<3;j++){let p=(t*5+j/3)%1;c.globalAlpha=1-p;c.beginPath();c.ellipse(a.x+(faceRight?1:-1)*(12+p*10),a.y-8-p*17,3,1.8,p*3,0,Math.PI*2);c.fill()}c.restore()}if(a.hunger<70)meter(c,a.x,a.y-(a.k==='hen'?53:77),a.hunger/100);if(a.production/animals[a.k].period>.8){c.save();c.fillStyle='#ffe2a1';c.beginPath();c.arc(a.x+20,a.y-25,5,0,Math.PI*2);c.fill();c.restore()}}}
for(let i=0;i<f.workshops.length;i++){const o=workshopOutput(f,i);if(o)readyProduct(c,o,t)}
// Ground pickups render last, matching hit priority.
for(let d of f.drops){let age=Math.max(0,t-(d.born??t-1)),bob=Math.sin(t*5+d.x)*3-Math.sin(Math.min(1,age/.45)*Math.PI)*18,alpha=d.life<5?.6+.4*Math.abs(Math.sin(t*7)):1;sprite(c,'goods/'+d.k,d.x,d.y+12,48,48,false,alpha,bob,{kind:'drop',entity:d})}
}
// No repeated terrain: a quiet, matte olive surround frames the original map.
let surround=null;
export function drawMargins(c,w,h,scale,x,y){
 const key=[w,h,scale,x,y].join(':');
 if(!surround||surround.key!==key){const cv=makeCanvas(Math.max(1,Math.ceil(w)),Math.max(1,Math.ceil(h))),g=cv.getContext('2d');
 const grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#344738');grad.addColorStop(.55,'#26392e');grad.addColorStop(1,'#1d2c24');g.fillStyle=grad;g.fillRect(0,0,w,h);
 const fw=WIDTH*scale,fh=HEIGHT*scale;g.shadowColor='#080e0b99';g.shadowBlur=22;g.fillStyle='#19291e';g.fillRect(x-2,y-2,fw+4,fh+4);g.shadowBlur=0;g.strokeStyle='#a99a6d';g.lineWidth=1;g.strokeRect(x-.5,y-.5,fw+1,fh+1);surround={key,cv}}
 c.drawImage(surround.cv,0,0);
}
// Cursor rendering is handled independently of sprite highlights.

export function drawCollection(c,flights){for(const f of flights){const p=flightPose(f);const key=f.k==='fox'?'animals/fox':'goods/'+f.k;sprite(c,key,p.x,p.y+p.size*.42,p.size,p.size,false,p.alpha)}}
