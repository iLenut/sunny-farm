// Truck leaves along the road, spends time at the market and returns facing home.
export function truckPose(remaining,duration){
 const p=remaining>0?Math.max(0,Math.min(1,1-remaining/duration)):1;
 if(!remaining)return {x:1000,visible:true,flip:false,progress:1,phase:'parked'};
 const edge=1280,leg=.27;
 if(p<leg)return {x:1000+(edge-1000)*p/leg,visible:true,flip:true,progress:p,phase:'outbound'};
 if(p>1-leg)return {x:edge-(edge-1000)*(p-1+leg)/leg,visible:true,flip:false,progress:p,phase:'returning'};
 return {x:edge,visible:false,flip:false,progress:p,phase:'market'};
}