// The water display is a visual preview of the well's real capacity.
export function waterRatio(f){
 const capacity=Math.max(1,f.waterMax);
 const stored=Math.max(0,Math.min(1,f.water/capacity));
 if(!f.refill)return stored;
 const duration=3-f.upgrades.well*.5;
 return Math.max(stored,Math.min(1,1-f.refill/duration*(1-stored)));
}
export function approachFill(current,target,dt){
 if(Math.abs(target-current)<.002)return target;
 return current+(target-current)*Math.min(1,Math.max(0,dt)*14);
}
