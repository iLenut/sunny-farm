import test from 'node:test';
import assert from 'node:assert/strict';
import {Farm,levels} from '../src/model.js';
import {workshopOutput,outputAt} from '../src/workshop.js';
import {worldTarget} from '../src/interaction.js';
test('all mission workshop footprints and collection targets avoid HUD and each other',()=>{
 for(let i=0;i<levels.length;i++){
  const f=new Farm(i,()=>.5),bounds=[];
  for(const [j,r] of f.workshops.entries()){
   const m=f.machines[j];m.owned=true;m.ready=true;m.output=r.out;
   const o=workshopOutput(f,j),b={left:r.x-75*r.scale,right:r.x+75*r.scale,top:Math.min(r.y-130*r.scale,o.y-40),bottom:Math.max(r.y+28,o.y+30)};
   assert.ok(b.left>=0&&b.right<=1200&&b.top>=(r.y<300?85:110)&&b.bottom<=650,'level '+(i+1)+' workshop '+j);
   assert.ok(!bounds.some(a=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top));
   if(r.y<300)assert.ok(b.bottom<=270);bounds.push(b);assert.equal(outputAt(f,o.x,o.y)?.key,j);assert.equal(worldTarget(f,o.x,o.y)?.kind,'output');
  }
 }
});
