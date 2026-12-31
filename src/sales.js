export function cargoPlan(inventory,requested,capacity,goods){let count=0,value=0,items={};for(const k of Object.keys(goods)){let n=requested[k];if(!Number.isSafeInteger(n)||n<=0)continue;let qty=Math.min(n,inventory[k]||0,capacity-count);if(qty<=0)continue;items[k]=qty;count+=qty;value+=qty*goods[k][1]}return {items,count,value}}
export function adjustCargo(inventory,requested,capacity,goods,key,delta){
 if(!Object.hasOwn(goods,key)||!Number.isSafeInteger(delta))return cargoPlan(inventory,requested,capacity,goods).items;
 const plan=cargoPlan(inventory,requested,capacity,goods),old=plan.items[key]||0;
 const next=Math.max(0,Math.min(inventory[key]||0,old+delta,old+capacity-plan.count));
 const result={...plan.items};if(next)result[key]=next;else delete result[key];return result;
}

export function cargoView(inventory,requested,capacity,goods){
 const plan=cargoPlan(inventory,requested,capacity,goods);
 return {...plan,remaining:Object.fromEntries(Object.keys(goods).map(k=>[k,(inventory[k]||0)-(plan.items[k]||0)]))};
}
