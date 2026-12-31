export function simulateCampaignLevel(Farm,level,seed,owned={}){
 let n=seed;const random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
 const f=new Farm(level,random,owned),goals=f.spec.goals;
 const recipes=Array.from({length:f.spec.unlock},(_,i)=>f.recipeOptions(i).slice(0,f.spec.advanced.includes(i)?undefined:1).map((r,j)=>({...r,i,stage:j+1}))).flat();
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
 for(let i=0;i<f.spec.unlock;i++){
 const m=f.machines[i],options=recipes.filter(r=>r.i===i&&needs[r.out]>0);
 if(m.ready){f.machine(i);continue}if(m.time||!options.length)continue;
 if(!m.owned){if(f.cash>=10+[80,140,160][i])f.machine(i);continue}
 if(!m.advanced&&options.some(r=>r.stage>1)&&f.cash>=f.upgradeCost(i)+10)f.upgradeMachine(i);
 const r=options.filter(r=>(m.advanced||r.stage===1)&&f.inventory[r.input]&&(!r.extra||f.inventory[r.extra])).sort((a,b)=>b.stage-a.stage)[0];
 if(r){if(m.advanced)f.setStage(i,r.stage);f.machine(i)}
 }
 if(!f.truck){
 const req={};for(const [k,v] of Object.entries(f.inventory)){const keep=f.cash<30?0:Math.min(3,needs[k]||0);if(v>keep)req[k]=v-keep}
 const count=Object.values(req).reduce((a,b)=>a+b,0);
 if(count>=3||f.count>f.capacity-4||count>0&&f.cash<80||count>0&&Object.entries(goals).every(([k,v])=>k==='cash'||(f.made[k]||0)>=v))f.sellCargo(req);
 }
 f.drainEvents();
 }return f;
}
