import {goods,animals,recipes,advancedRecipes} from './model.js';
export const descriptions=[
['Welcome to the farm','Plant grass. Collect eggs. Send selected goods.'],
['Your first bakery','New: Bakery · 1 egg → 1 cake.'],
['Meet the cows','Cow · milk → cheese.'],
['A bigger business','Egg + 20 coins → hen.'],
['Meet the sheep','New: Sheep · wool → cloth.'],
['Advanced recipes','Upgrade bakery · cake + flour → pie.'],
['Fox season','Capture foxes · upgrade dairy for milk → butter.'],
['Farm empire','Final challenge: All advanced recipes.']
];
export function tutorialStep(f,step){if(step===0&&f.water<f.waterMax)return 1;if(step===1&&(f.made.egg||0)>=1)return 2;if(step===2&&f.truck>0)return 3;if(step===3&&f.truck===0)return 4;return step}
export const lessons=['Click an empty patch of dirt to plant grass. Each patch uses one water.','Wait for an egg to appear, then click it to collect it.','Click the truck. Load one egg, then Send truck.','Watch the truck return with your coins.','You are ready! Collect 8 eggs and earn 230 coins to finish.'];
export function recipeText(r){return '1 '+goods[r.input][0]+(r.extra?' + 1 '+goods[r.extra][0]:'')+' → 1 '+goods[r.out][0]}
export function details(f,type,key){switch(type){
case 'goal':{const target=f.spec.goals[key],current=key==='cash'?f.cash:f.made[key]||0;return [key==='cash'?'Coins':goods[key][0],Math.min(current,target)+' / '+target,key==='cash'?'Keep this amount in your balance.':'Collect this many during the mission. Selling does not remove progress.']}
case 'buy':{let a=animals[key];return [a.name,'Price: '+a.cost+' coins · Owned: '+f.animals.filter(v=>v.k===key).length,'Produces '+goods[a.product][0]+' every '+a.period+' farm seconds. Eats grass.']}
case 'animal':{let a=key;return [animals[a.k].name,'Fed: '+Math.max(0,Math.round(a.hunger))+'%',a.activity==='run'?'Running to food':a.activity==='eat'?'Eating grass':a.hunger<72?'Looking for grass':'Walking',a.hunger<=40?'Too hungry to produce. Plant grass.':'Next '+goods[animals[a.k].product][0]+': '+Math.ceil(animals[a.k].period-a.production)+' farm seconds.']}
case 'stock':return [goods[key][0],'In warehouse: '+f.inventory[key]+' · Sell price: '+goods[key][1],'Click the truck to open the warehouse and select quantities.',...(recipes.slice(0,f.spec.unlock).flatMap((r,i)=>[r,...(f.spec.advanced.includes(i)?f.recipeOptions(i).slice(1):[])]).filter(r=>r.input===key||r.extra===key).map(r=>'Ingredient: '+recipeText(r)))];
case 'drop':return [goods[key.k][0],'Sell price: '+goods[key.k][1]+' coins','Click to collect · disappears in '+Math.ceil(key.life)+' farm seconds.'];
case 'output':{const m=f.machines[Number(key)];return m?.ready?[goods[m.output][0],'Ready to collect','Click the product to store it.']:null}
case 'machine':{let i=Number(key),m=f.machines[i],r=f.recipe(i),base=recipes[i];let state=i>=f.spec.unlock?'Locked until a later mission':!m.owned?'Build: '+base.cost+' coins':m.ready?'Ready to collect '+goods[m.output][0]:m.time?'Working: '+Math.ceil(m.time)+' farm seconds remaining':'Available ingredients: '+f.inventory[r.input]+' '+goods[r.input][0]+(r.extra?', '+f.inventory[r.extra]+' '+goods[r.extra][0]:'');return [base.name,recipeText(r),state,'Base production: '+r.period+' farm seconds · Output sells for '+goods[r.out][1]+' coins.']}
case 'upgradeMachine':return [recipes[key].name+' upgrade','Cost: '+f.upgradeCost(Number(key))+' coins',recipeText(f.recipeOptions(Number(key))[1]),'Unlocks a second recipe and reduces production duration by 15%.'];
case 'stage':return ['Switch recipe',recipeText(f.recipe(Number(key))), 'Other recipe: '+recipeText(f.recipeOptions(Number(key))[f.nextStage(Number(key))-1])];
case 'fill':return ['Well','Water: '+f.water+'/'+f.waterMax,'Refill costs 10 coins. Click bare ground to grow grass.'];
case 'sell':return ['Market truck','Capacity: '+f.truckCapacity+' goods · '+f.truckDuration+' farm seconds','Warehouse: '+f.count+'/'+f.capacity,'Opens the warehouse and pauses the farm. Only confirmed quantities are sold.'];
case 'supply':return ['Helicopter','35 coins → 4 flour','Arrives in 6 farm seconds. Flour is required for pie.'];
case 'hatch':return ['Incubator','1 egg + 20 coins → 1 hen','12 farm seconds. Collect the hen when ready.'];
case 'fox':return ['Fox','Capture: '+key.hits+'/'+f.captureHits+' clicks','Click repeatedly before it reaches your animals.'];
default:return null}}
