// Visual only: inventory is credited exactly once by the model.
export const warehouseEntry={x:1000,y:482};
export const flightDuration=.52;
export function flightPose(f){
 const p=Math.max(0,Math.min(1,f.age/flightDuration)),ease=p*p*(3-2*p);
 return {x:f.x+(warehouseEntry.x-f.x)*ease,y:f.y+(warehouseEntry.y-f.y)*ease-52*Math.sin(Math.PI*p),size:48*(1-.82*ease),alpha:Math.max(0,p>.8?1-(p-.8)*5:1)};
}