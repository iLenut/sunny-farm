export function simulateCampaignLevel(Farm,level,seed,owned={}){
 let n=seed;const random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);const f=new Farm(level,random,owned);const goals=f.spec.goals,advanced=['pie','butter','yarn'];
 for(let ticks=0;ticks<10000&&f.status==='play';ticks++){
 f.tick(.25);for(const fox of [...f.foxes])for(let i=0;i<f.captureHits;i++)f.click(fox.x,fox.y);for(const d of [...f.drops])f.click(d.x,d.y,true);
 for(const a of f.animals)if(a.hunger<78&&f.water&&!f.grass.some(g=>g.hp>0&&Math.hypot(g.x-a.x,g.y-a.y)<35))f.plant(a.x,a.y);if(!f.water)f.fill();
 for(let i=0;i<f.spec.unlock;i++){const m=f.machines[i],base=['cake','cheese','cloth'][i],adv=advanced[i],need=(goals[base]||0)>(f.made[base]||0),advNeed=(goals[adv]||0)>(f.made[adv]||0);if(m.ready){f.machine(i);continue}if(m.time)continue;if(!m.owned){if(need||advNeed)f.machine(i);continue}if(advNeed&&f.spec.advanced.includes(i)&&!m.advanced)f.upgradeMachine(i);if(m.advanced)f.setStage(i,advNeed&&(i!==0||f.inventory.cake>0)?2:1);const r=f.recipe(i);if(advNeed&&i===0&&!f.inventory.flour)f.orderFlour();if((need||advNeed)&&f.inventory[r.input]&&(!r.extra||f.inventory[r.extra]))f.machine(i)}
 if(!f.truck){const req={};for(const [k,v] of Object.entries(f.inventory)){let keep=0;for(let i=0;i<f.spec.unlock;i++){const base=['egg','milk','wool'][i],out=['cake','cheese','cloth'][i],adv=advanced[i];if(k===base&&((goals[out]||0)>(f.made[out]||0)||(goals[adv]||0)>(f.made[adv]||0)))keep=4;if(i===0&&k==='cake'&&(goals.pie||0)>(f.made.pie||0))keep=4;if(k==='flour'&&(goals.pie||0)>(f.made.pie||0))keep=4}if(v>keep)req[k]=v-keep}const count=Object.values(req).reduce((a,b)=>a+b,0);if(count>=3||f.count>f.capacity-4||count>0&&f.cash<80)f.sellCargo(req)}
 f.drainEvents();
 }return f;
}