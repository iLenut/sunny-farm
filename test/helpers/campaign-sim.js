export function simulateCampaignLevel(Farm,level,seed,owned={}){
 let n=seed;const random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
 const f=new Farm(level,random,owned),goals=f.spec.goals;
 const recipes=f.workshops.map((r,i)=>({...r,i}));
 const producers=Object.fromEntries(recipes.map(r=>[r.out,r]));
 function demand(){const needs={};function require(k,q){if(q<=0||k==='cash')return;needs[k]=(needs[k]||0)+q;const r=producers[k];if(r){const missing=q;require(r.input,missing);if(r.extra)require(r.extra,missing)}}for(const [k,v] of Object.entries(goals))require(k,v-(f.made[k]||0));return needs}
 for(let ticks=0;ticks<16000&&f.status==='play';ticks++){
 const needs=demand();
 if(f.incubatorReady)f.hatch();
 if(!f.animals.length&&!f.truck&&!f.incubator){if(f.cash>=65)f.buy('hen');else if(f.inventory.egg&&f.spec.hatch&&f.cash>=20)f.hatch();else if(f.count)f.sellCargo({...f.inventory})}
 if(!f.animals.length){f.tick(.25);f.drainEvents();continue}
 for(const [k,product,cost] of [['hen','egg',65],['cow','milk',180],['sheep','wool',230]])if(needs[product]&&f.spec.animals.includes(k)&&!f.animals.some(a=>a.k===k)&&f.cash>=cost+10)f.buy(k);
 f.tick(.25);
 for(const fox of [...f.foxes])for(let i=0;i<f.captureHits;i++)f.click(fox.x,fox.y);
 for(const d of [...f.drops])f.click(d.x,d.y,true);
 for(const a of f.animals)if(a.hunger<78&&f.water&&!f.grass.some(g=>g.hp>0&&Math.hypot(g.x-a.x,g.y-a.y)<35))f.plant(a.x,a.y);
 if(!f.water&&f.animals.length)f.fill();
 if(needs.flour&&!f.inventory.flour)f.orderFlour();
 for(let i=f.workshops.length-1;i>=0;i--){
 const m=f.machines[i],options=recipes.filter(r=>r.i===i&&needs[r.out]>0);
 if(m.ready){f.machine(i);continue}if(m.time||!options.length)continue;
 if(!m.owned){if(f.cash>=10+f.recipe(i).cost)f.machine(i);continue}
 const r=options.filter(r=>f.inventory[r.input]&&(!r.extra||f.inventory[r.extra]))[0];
 if(r){const downstream=recipes.filter(v=>v.i!==i&&needs[v.out]>0&&(v.input===r.input||v.extra===r.input));if(downstream.some(v=>v.i>i&&f.machines[v.i].owned&&(f.inventory[r.input]||0)<2&&(f.inventory[v.input]||0)>0&&(v.extra===r.input||v.extra&&(f.inventory[v.extra]||0)>0)))continue;f.machine(i)}
 }
 if(!f.truck){
 const req={};for(const [k,v] of Object.entries(f.inventory)){const keep=f.cash<30?0:Math.min(f.count>f.capacity-8?1:3,needs[k]||0);if(v>keep)req[k]=v-keep}
 const count=Object.values(req).reduce((a,b)=>a+b,0);
 if(count>=3||f.count>f.capacity-8||count>0&&f.cash<80||count>0&&Object.entries(goals).every(([k,v])=>k==='cash'||(f.made[k]||0)>=v))f.sellCargo(req);
 }
 f.drainEvents();
 }return f;
}
