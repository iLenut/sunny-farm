// Illustrated sprite renderer. All world positions use the simulation's 1200×720 coordinate system.
export const WIDTH=1200,HEIGHT=720;
const images=new Map();
export const asset=key=>new URL('../assets/'+key+'.webp',import.meta.url).href;
const names=['bakery','dairy','weaver'];
const keys=['terrain/farm_ground','terrain/tree','terrain/pine','terrain/bush','terrain/flowers','terrain/grass_1','terrain/grass_2','terrain/grass_3','terrain/hay','terrain/rocks','terrain/barrel','buildings/farmhouse','buildings/coop','buildings/barn','buildings/well','buildings/warehouse','buildings/truck','buildings/market',...names.map(k=>'buildings/'+k),...names.flatMap(k=>[2,3].map(n=>'upgrades/'+k+'_'+n)),'upgrades/truck_2','upgrades/water_tower','upgrades/cage',...['hen','cow','sheep','fox','fox_angry'].map(k=>'animals/'+k),...['egg','milk','wool','cake','cheese','cloth'].map(k=>'goods/'+k)];
export async function preload(){await Promise.all(keys.map(key=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>{images.set(key,img);resolve()};img.onerror=()=>reject(new Error('Missing artwork: '+key));img.src=asset(key)})))}
function sprite(c,key,x,y,w,maxHeight=Infinity,flip=false,alpha=1,bob=0){let im=images.get(key);if(!im)return;let h=w*im.height/im.width;if(h>maxHeight){w*=maxHeight/h;h=maxHeight}c.save();c.translate(x,y+bob);c.scale(flip?-1:1,1);c.globalAlpha=alpha;c.drawImage(im,-w/2,-h*.93,w,h);c.restore()}
function label(c,text,x,y,good=false){c.font='bold 14px system-ui';c.textAlign='center';c.textBaseline='middle';let w=c.measureText(text).width+18;c.fillStyle=good?'#35792a':'#704627';c.strokeStyle='#ffdc86';c.lineWidth=2;c.beginPath();c.roundRect(x-w/2,y-11,w,22,10);c.fill();c.stroke();c.fillStyle='#fff7d9';c.fillText(text,x,y)}
function meter(c,x,y,v){c.fillStyle='#51341f';c.beginPath();c.roundRect(x-23,y,46,6,3);c.fill();if(v>0){c.fillStyle=v<.25?'#ed6540':'#9edf53';c.beginPath();c.roundRect(x-22,y+1,44*Math.min(1,v),4,2);c.fill()}}
let backdrop;
function scenery(){let cv=document.createElement('canvas');cv.width=WIDTH;cv.height=HEIGHT;let c=cv.getContext('2d');c.fillStyle='#6b9b42';c.fillRect(0,0,WIDTH,HEIGHT);c.drawImage(images.get('terrain/farm_ground'),0,0,WIDTH,HEIGHT);
for(const [k,x,y,w] of [['pine',55,220,140],['tree',140,170,170],['tree',1010,155,170],['pine',1150,210,150],['bush',85,340,125],['flowers',1100,380,100],['rocks',65,560,95],['hay',1120,510,105],['flowers',780,690,130],['bush',70,705,145]])sprite(c,'terrain/'+k,x,y,w,170);
sprite(c,'buildings/farmhouse',600,172,255,170);sprite(c,'buildings/coop',350,175,145,120);sprite(c,'buildings/barn',850,175,160,130);sprite(c,'buildings/warehouse',1000,513,155,120);sprite(c,'buildings/market',1090,690,145,110);return cv}
export function draw(c,f,t){if(!images.size)return;if(!backdrop&&images.has('terrain/farm_ground'))backdrop=scenery();if(backdrop)c.drawImage(backdrop,0,0);if(!f)return;
sprite(c,f.upgrades.well===2?'upgrades/water_tower':'buildings/well',180,477,130,135);label(c,f.refill?'Refilling '+Math.ceil(f.refill)+'s':'Water '+f.water+'/'+f.waterMax,180,484);
for(let i=0;i<3;i++){let x=320+160*i,m=f.machines[i],k=names[i],n=f.upgrades[k];sprite(c,m.owned&&n?'upgrades/'+k+'_'+(n+1):'buildings/'+k,x,588,150,130,false,m.owned?1:.48);label(c,i>=f.spec.unlock?'Locked':!m.owned?'Build '+[80,140,160][i]:m.ready?'Collect!':m.time?Math.ceil(m.time)+'s':'Produce',x,598,m.ready);if(m.time)meter(c,x,615,1-m.time/([5,7,7][i]*(1-.2*n)))}
let p=f.truck?1-f.truck/f.truckDuration:0,dx=f.truck?Math.sin(p*Math.PI)*310:0;let truckKey=f.upgrades.truck?'upgrades/truck_2':'buildings/truck';sprite(c,truckKey,1000+dx,588,145,110,p<.5,1);if(!f.truck)label(c,'Market',1000,599);else if(dx<140)label(c,'Returning '+Math.ceil(f.truck)+'s',1000+dx,599);
for(let g of f.grass){let w=38+g.hp*12;sprite(c,'terrain/grass_'+(1+Math.floor(g.x+g.y)%3),g.x,g.y+10,w,40)}
const list=[...f.animals,...f.foxes.map(a=>({...a,k:'fox'}))].sort((a,b)=>a.y-b.y);
for(let a of list){let isFox=a.k==='fox',moving=isFox?a.hits<f.captureHits-1:a.moving,faceRight=Math.cos(a.angle||0)>=0;let key='animals/'+(isFox&&a.hits?'fox_angry':a.k);let w=a.k==='hen'?68:isFox?100:a.k==='cow'?115:100;let bob=moving?-Math.abs(Math.sin(t*9+a.x))*4:a.eating?Math.sin(t*7)*2:Math.sin(t*2+a.x)*.8;
sprite(c,key,a.x,a.y+14,w,a.k==='hen'?68:100,a.k==='cow'||a.k==='sheep'?faceRight:!faceRight,1,bob);
if(isFox){if(a.hits>=f.captureHits-1)sprite(c,'upgrades/cage',a.x,a.y+17,99,90);label(c,a.hits+'/'+f.captureHits,a.x,a.y-65,true)}else {if(a.hunger<70)meter(c,a.x,a.y-(a.k==='hen'?53:77),a.hunger/100);if(a.production/({hen:7,cow:10,sheep:11}[a.k])>.8){c.save();c.fillStyle='#ffe2a1';c.beginPath();c.arc(a.x+20,a.y-25,5,0,Math.PI*2);c.fill();c.restore()}}}
// Pickups are rendered above animals, matching collection priority.
for(let d of f.drops){let bob=Math.sin(t*5+d.x)*3,alpha=d.life<5?.6+.4*Math.abs(Math.sin(t*7)):1;c.save();c.globalAlpha=alpha;c.fillStyle='#fff2a355';c.beginPath();c.ellipse(d.x,d.y+8,23,12,0,0,Math.PI*2);c.fill();c.restore();sprite(c,'goods/'+d.k,d.x,d.y+12,48,48,false,alpha,bob)}
}
export function drawMargins(c,w,h,scale,x,y){const im=images.get('terrain/farm_ground');if(!im)return;c.save();c.drawImage(im,0,0,w,h);c.fillStyle='#25471c44';c.fillRect(0,0,w,h);c.restore()}
