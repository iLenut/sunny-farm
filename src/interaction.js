import {outputAt} from './workshop.js';
// Shared world hit regions for pointer feedback and interaction.
export function worldTarget(f,x,y){
 const hit=f.target(x,y);if(hit)return {...hit,x:hit.entity.x,y:hit.entity.y,r:hit.kind==='fox'?48:27};
 const output=outputAt(f,x,y);if(output)return output;
 if(x>115&&x<245&&y>345&&y<520)return {kind:'fill',x:180,y:465,r:65};
 const i=Math.round((x-320)/160);
 if(y>460&&y<625&&i>=0&&i<f.spec.unlock&&Math.abs(x-(320+i*160))<65)return {kind:'machine',key:i,x:320+i*160,y:575,r:70};
 if(f.spec.hatch&&x>775&&x<885&&y>515&&y<625)return {kind:'hatch',x:830,y:588,r:60};
 if(x>925&&x<1075&&y>513&&y<615&&!f.truck)return {kind:'sell',x:1000,y:575,r:70};
 const animal=f.animals?.find(a=>Math.abs(x-a.x)<35&&y>a.y-65&&y<a.y+20);if(animal)return {kind:'animal',entity:animal,x:animal.x,y:animal.y};
 if(x>=240&&x<=930&&y>=190&&y<=500)return {kind:'ground',x,y,r:23};
 return null;
}
