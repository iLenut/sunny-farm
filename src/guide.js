import {goods,animals,recipes,advancedRecipes} from './model.js';
export const descriptions=[
['Welcome to the farm','Learn to grow grass, collect eggs and sell them. No predators in this first mission.'],
['Your first bakery','Build the bakery for 80 coins. Collect an egg, start production, then collect the cake. Cakes sell for 45 coins.'],
['Meet the cows','Cows produce milk. Build a dairy to turn milk into cheese. Keep some eggs for the bakery.'],
['A bigger business','Upgrade a workshop only when it is idle. You can switch back to the basic recipe at any time. The incubator and flour deliveries are now available.'],
['Meet the sheep','Sheep produce wool. The weaver turns wool into cloth. Sell processed goods for a higher price.'],
['Advanced recipes','Upgrade the bakery. Make cake first, order flour by helicopter, then switch to the advanced recipe to make pie.'],
['Fox season','Capture foxes by clicking repeatedly. Keep space in the warehouse for captured animals. Use the upgraded dairy to make butter.'],
['Farm empire','Combine all three advanced production chains. Plan ingredients and sell surplus stock to fund upgrades.']
];
export function tutorialStep(f,step){if(step===0&&f.water<f.waterMax)return 1;if(step===1&&(f.made.egg||0)>=1)return 2;if(step===2&&f.truck>0)return 3;if(step===3&&f.truck===0)return 4;return step}
export const lessons=['Click an empty patch of dirt to plant grass. Each patch uses one water.','Wait for an egg to appear, then click it to collect it.','Click Sell all in the Market panel to send your egg to market.','Watch the truck return with your coins.','You are ready! Collect 8 eggs and earn 230 coins to finish.'];
export function recipeText(r){return '1 '+goods[r.input][0]+(r.extra?' + 1 '+goods[r.extra][0]:'')+' → 1 '+goods[r.out][0]}
export function details(f,type,key){switch(type){
case 'buy':{let a=animals[key];return [a.name,'Price: '+a.cost+' coins','Produces '+goods[a.product][0]+' every '+a.period+' farm seconds. Eats grass.']}
case 'animal':{let a=key;return [animals[a.k].name,'Hunger: '+Math.round(a.hunger)+'%','Next '+goods[animals[a.k].product][0]+': '+Math.ceil(animals[a.k].period-a.production)+' farm seconds.']}
case 'stock':return [goods[key][0],'In warehouse: '+f.inventory[key]+' · Sell price: '+goods[key][1],'Select to sell only this product. Process ingredients in a workshop for more value.'];
case 'drop':return [goods[key.k][0],'Sell price: '+goods[key.k][1]+' coins','Click to collect · disappears in '+Math.ceil(key.life)+' farm seconds.'];
case 'machine':{let i=Number(key),m=f.machines[i],r=f.recipe(i),base=recipes[i];let state=i>=f.spec.unlock?'Locked until a later mission':!m.owned?'Build: '+base.cost+' coins':m.ready?'Ready to collect '+goods[m.output][0]:m.time?'Working: '+Math.ceil(m.time)+' farm seconds remaining':'Available ingredients: '+f.inventory[r.input]+' '+goods[r.input][0]+(r.extra?', '+f.inventory[r.extra]+' '+goods[r.extra][0]:'');return [base.name,recipeText(r),state,'Base production: '+r.period+' farm seconds · Output sells for '+goods[r.out][1]+' coins.']}
case 'upgradeMachine':return [recipes[key].name+' upgrade','Cost: '+f.upgradeCost(Number(key))+' coins',recipeText(advancedRecipes[key]),'Unlocks a second recipe and reduces production duration by 15%.'];
case 'stage':return ['Switch recipe',recipeText(f.recipe(Number(key))), 'Other recipe: '+recipeText(f.machines[key].stage===1?advancedRecipes[key]:recipes[key])];
case 'fill':return ['Well','Water: '+f.water+'/'+f.waterMax,'Refill costs 10 coins. Click bare ground to grow grass.'];
case 'sell':return ['Market truck','Capacity: '+f.truckCapacity+' goods · '+f.truckDuration+' farm seconds','Selected goods are sold at their listed prices. If nothing is selected, sells all up to capacity.'];
case 'supply':return ['Helicopter','35 coins → 4 flour','Arrives in 6 farm seconds. Flour is required for pie.'];
case 'hatch':return ['Incubator','1 egg + 20 coins → 1 hen','12 farm seconds. Collect the hen when ready.'];
case 'fox':return ['Fox','Capture: '+key.hits+'/'+f.captureHits+' clicks','Click repeatedly before it reaches your animals.'];
default:return null}}
