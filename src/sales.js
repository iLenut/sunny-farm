export const volumes=Object.freeze({egg:1,milk:2,wool:3,cake:2,cheese:2,cloth:3,fox:5,flour:2,pie:3,butter:1,yarn:2,festival_cake:4,scarf:3,animal_hen:3,animal_cow:8,animal_sheep:6});
export const itemVolume=k=>volumes[k]??1;
export const inventoryVolume=items=>Object.entries(items).reduce((n,[k,v])=>n+v*itemVolume(k),0);
export function cargoPlan(inventory,requested,capacity,goods){let count=0,value=0,used=0,items={};for(const k of Object.keys(goods)){let n=requested[k];if(!Number.isSafeInteger(n)||n<=0)continue;let qty=Math.min(n,inventory[k]||0,Math.floor((capacity-used)/itemVolume(k)));if(qty<=0)continue;items[k]=qty;count+=qty;used+=qty*itemVolume(k);value+=qty*goods[k][1]}return {items,count,value,used}}
export function adjustCargo(inventory,requested,capacity,goods,key,delta){
 if(!Object.hasOwn(goods,key)||!Number.isSafeInteger(delta))return cargoPlan(inventory,requested,capacity,goods).items;
 const plan=cargoPlan(inventory,requested,capacity,goods),old=plan.items[key]||0;
 const next=Math.max(0,Math.min(inventory[key]||0,old+delta,old+Math.floor((capacity-plan.used)/itemVolume(key))));
 const result={...plan.items};if(next)result[key]=next;else delete result[key];return result;
}

export function cargoView(inventory,requested,capacity,goods){
 const plan=cargoPlan(inventory,requested,capacity,goods);
 return {...plan,remaining:Object.fromEntries(Object.keys(goods).map(k=>[k,(inventory[k]||0)-(plan.items[k]||0)]))};
}
